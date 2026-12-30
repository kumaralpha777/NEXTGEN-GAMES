class_name PlayerCar
extends VehicleBody3D
## Drivable player vehicle: wheel based physics, lights, fuel, damage, engine audio.

signal crashed(impact: float)
signal hit_water
signal reset_requested

var car_id := "hatch"
var spec: Dictionary = {}
var visual: Dictionary = {}
var mats: Dictionary = {}
var wheel_nodes: Array = []
var wheel_f: Array = []
var input_enabled := false
var audio_enabled := false

# driver inputs (set from keyboard / touch flags every physics frame)
var throttle_in := 0.0
var brake_in := 0.0
var steer_in := 0.0
var reverse_in := 0.0
var handbrake_in := false

# state
var fuel := 1.0
var damage := 0.0
var headlights_on := false
var indicator_left := false
var indicator_right := false
var blinker_t := 0.0
var speed_kmh := 0.0
var forward_speed := 0.0
var gear := 1
var gear_label := "1"
var rpm := 0.15
var braking := false

var _wheel_spin := 0.0
var _last_vel := Vector3.ZERO
var _crash_cd := 0.0
var _spot_l: SpotLight3D
var _spot_r: SpotLight3D
var _horn_cd := 0.0
var _skid := 0.0
var _safe_pos := Vector3.ZERO
var _safe_yaw := 0.0
var _safe_timer := 0.0
var _water_time := 0.0


func _ready() -> void:
	contact_monitor = true
	max_contacts_reported = 8
	continuous_cd = true
	collision_layer = 4
	collision_mask = 1 | 2
	can_sleep = false
	body_entered.connect(_on_body_entered)


## Build the physics body + visuals. Call right after instantiating.
func setup(new_spec: Dictionary, new_id: String, pos: Vector3, yaw: float) -> void:
	car_id = new_id
	spec = new_spec
	mass = float(spec.mass)
	var wr: float = float(spec.wheel_r)
	var wb: float = float(spec.wheelbase)
	var tr: float = float(spec.track)
	var L: float = float(spec.length)
	var W: float = float(spec.width)
	var H: float = float(spec.height)
	var clr: float = float(spec.clearance)
	var travel: float = float(spec.susp_travel)

	center_of_mass_mode = RigidBody3D.CENTER_OF_MASS_MODE_CUSTOM
	center_of_mass = Vector3(0.0, clr + 0.05, 0.02)

	# chassis collision box
	var cs := CollisionShape3D.new()
	var box := BoxShape3D.new()
	box.size = Vector3(W * 0.92, H * 0.52, L * 0.96)
	cs.shape = box
	cs.position = Vector3(0.0, clr + H * 0.28, 0.0)
	add_child(cs)

	# physics wheels (raycast suspension)
	wheel_f.clear()
	wheel_nodes.clear()
	var defs := [
		[Vector3(-tr * 0.5, wr + travel, -wb * 0.5), true],
		[Vector3(tr * 0.5, wr + travel, -wb * 0.5), true],
		[Vector3(-tr * 0.5, wr + travel, wb * 0.5), false],
		[Vector3(tr * 0.5, wr + travel, wb * 0.5), false]
	]
	for d in defs:
		var w := VehicleWheel3D.new()
		w.position = d[0]
		w.wheel_radius = wr
		w.wheel_rest_length = travel
		w.suspension_travel = travel
		w.suspension_stiffness = float(spec.susp_stiff)
		w.suspension_max_force = float(spec.mass) * 30.0 + 8000.0
		w.damping_compression = 0.45
		w.damping_relaxation = 0.75
		w.wheel_friction_slip = float(spec.grip)
		w.wheel_roll_influence = 0.06
		w.use_as_steering = d[1]
		w.use_as_traction = true
		add_child(w)
		wheel_f.append(w)

	# visuals
	visual = CarKit.build_visual(spec, true, true)
	mats = visual.mats
	add_child(visual.node)
	wheel_nodes = visual.wheels

	# headlight spot lights
	_spot_l = _make_spot(Vector3(-W * 0.32, clr + (H - clr) * 0.42, -L * 0.5 - 0.15))
	_spot_r = _make_spot(Vector3(W * 0.32, clr + (H - clr) * 0.42, -L * 0.5 - 0.15))

	reset_to(pos, yaw)


func _make_spot(pos: Vector3) -> SpotLight3D:
	var s := SpotLight3D.new()
	s.position = pos
	s.rotation.x = -0.07
	s.spot_range = 42.0
	s.spot_angle = 30.0
	s.spot_attenuation = 1.1
	s.light_color = Color(1.0, 0.94, 0.8)
	s.light_energy = 2.8
	s.shadow_enabled = false
	s.visible = false
	add_child(s)
	return s


func reset_to(pos: Vector3, yaw: float) -> void:
	global_transform = Transform3D(Basis(Vector3.UP, yaw), pos + Vector3(0, 0.35, 0))
	linear_velocity = Vector3.ZERO
	angular_velocity = Vector3.ZERO
	steering = 0.0
	engine_force = 0.0
	brake = 0.0
	_wheel_spin = 0.0
	_safe_pos = pos
	_safe_yaw = yaw
	_safe_timer = 0.0
	_water_time = 0.0


func set_driver_active(on: bool) -> void:
	input_enabled = on
	audio_enabled = on
	if not on:
		engine_force = 0.0
		brake = 0.0
		steering = 0.0
		input_zero()
	else:
		Audio.engine_start()


func input_zero() -> void:
	throttle_in = 0.0
	brake_in = 0.0
	steer_in = 0.0
	reverse_in = 0.0
	handbrake_in = false


func repair() -> void:
	damage = 0.0
	fuel = 1.0


func refuel() -> void:
	fuel = 1.0


func toggle_headlights() -> void:
	headlights_on = not headlights_on


func _read_inputs() -> void:
	throttle_in = 0.0
	brake_in = 0.0
	reverse_in = 0.0
	steer_in = 0.0
	handbrake_in = false
	if not input_enabled:
		return
	var acc: bool = Input.is_action_pressed("accel") or bool(GameData.touch.throttle)
	var brk: bool = Input.is_action_pressed("brake") or bool(GameData.touch.brake)
	var rev: bool = bool(GameData.touch.reverse)
	var left: bool = Input.is_action_pressed("steer_left") or bool(GameData.touch.left)
	var right: bool = Input.is_action_pressed("steer_right") or bool(GameData.touch.right)
	handbrake_in = Input.is_action_pressed("handbrake") or bool(GameData.touch.handbrake)
	if acc:
		throttle_in = 1.0
	if brk:
		if forward_speed >= 1.0:
			brake_in = 1.0
		else:
			reverse_in = 1.0
	if rev:
		brake_in = 1.0
	steer_in = (1.0 if left else 0.0) - (1.0 if right else 0.0)


func _physics_process(delta: float) -> void:
	_last_vel = linear_velocity
	_crash_cd = maxf(0.0, _crash_cd - delta)
	var fwd := -global_transform.basis.z
	forward_speed = linear_velocity.dot(fwd)
	speed_kmh = forward_speed * 3.6
	_read_inputs()

	var power: float = float(spec.engine) * (1.0 - damage * 0.45)
	var top_mps: float = float(spec.top) / 3.6
	var fwd_ratio: float = clampf(forward_speed / top_mps, 0.0, 1.0)
	var force := 0.0
	braking = false
	if fuel > 0.0:
		if throttle_in > 0.0:
			force = throttle_in * power * (1.0 - pow(fwd_ratio, 3.0))
			if handbrake_in:
				force *= 0.35
			fuel = maxf(0.0, fuel - delta * 0.0016 * (0.35 + throttle_in) * (0.6 + 0.5 * fwd_ratio))
		elif reverse_in > 0.0 and forward_speed < 2.0:
			# reverse is limited to about a third of the top speed
			var rev_ratio: float = clampf(-forward_speed / (top_mps * 0.32), 0.0, 1.0)
			force = -reverse_in * power * 0.55 * (1.0 - pow(rev_ratio, 2.0))
			fuel = maxf(0.0, fuel - delta * 0.0012)
	elif throttle_in > 0.0 or reverse_in > 0.0:
		fuel = 0.0
	# Godot wheels push toward +Z for positive engine force, so negate for forward (-Z) drive.
	engine_force = -force
	var brake_force: float = float(spec.brake) * 230.0
	brake = 0.0
	if brake_in > 0.0:
		brake = brake_in * brake_force
		braking = true
	if handbrake_in:
		brake = maxf(brake, brake_force * 1.25)
		braking = true
	if input_enabled and throttle_in <= 0.0 and reverse_in <= 0.0 and not handbrake_in and absf(forward_speed) > 0.8:
		# engine braking / rolling resistance while coasting (off near standstill to avoid jitter)
		brake = maxf(brake, brake_force * 0.06)
	if not input_enabled:
		# parked car: hold still with the hand brake
		brake = brake_force * 0.6
		engine_force = 0.0

	var speed_factor: float = lerpf(1.0, 0.32, clampf(absf(speed_kmh) / 150.0, 0.0, 1.0))
	var steer_target: float = steer_in * float(spec.steer) * speed_factor
	steering = move_toward(steering, steer_target, delta * 2.8)

	# ---- transmission display / engine sound ----
	_shift_logic(delta)
	if audio_enabled:
		Audio.engine_update(rpm, throttle_in if throttle_in > 0.0 else 0.1)

	# ---- wheel visuals ----
	var wr: float = float(spec.wheel_r)
	_wheel_spin = fposmod(_wheel_spin + forward_speed / wr * delta, TAU * 100.0)
	for i in wheel_nodes.size():
		var wn: Node3D = wheel_nodes[i]
		var yaw_v := steering if i < 2 else 0.0
		wn.rotation = Vector3(-_wheel_spin, yaw_v, 0.0)

	# ---- lateral slip (skid sound) ----
	var lat_v := linear_velocity - fwd * forward_speed
	var slip := lat_v.length()
	var target_skid := 0.0
	if absf(speed_kmh) > 18.0 and (slip > 4.0 or (handbrake_in and absf(speed_kmh) > 25.0)):
		target_skid = clampf(slip / 9.0, 0.35, 1.0)
	_skid = move_toward(_skid, target_skid, delta * 4.0)
	if audio_enabled:
		Audio.set_skid(_skid)
	else:
		Audio.set_skid(0.0)

	# ---- safe position tracking / water check ----
	_safe_timer += delta
	if _safe_timer > 0.4:
		_safe_timer = 0.0
		if global_position.y > -0.3 and global_position.y < 90.0:
			_safe_pos = Vector3(global_position.x, global_position.y - 0.35, global_position.z)
			_safe_yaw = rotation.y
	if global_position.y < -2.2:
		_water_time += delta
		if _water_time > 0.6:
			_water_time = 0.0
			hit_water.emit()
	else:
		_water_time = 0.0


func _shift_logic(delta: float) -> void:
	var bounds := [0.0, 28.0, 52.0, 82.0, 118.0, 158.0, 215.0, 500.0]
	var v: float = absf(speed_kmh)
	if forward_speed < -0.4:
		gear = -1
		gear_label = "R"
		rpm = clampf(0.25 + v / 40.0, 0.2, 1.0)
		return
	var g := 1
	for i in range(1, bounds.size()):
		if v >= float(bounds[i - 1]):
			g = i
	gear = g
	gear_label = str(g)
	var lo: float = float(bounds[g - 1])
	var hi: float = float(bounds[g])
	var frac := clampf((v - lo) / maxf(1.0, hi - lo), 0.0, 1.0)
	rpm = 0.18 + 0.78 * frac + 0.12 * throttle_in
	if v < 2.0:
		rpm = 0.15 + 0.45 * throttle_in
	rpm = clampf(rpm, 0.1, 1.15)


func _process(delta: float) -> void:
	# lights and blinkers (visual only)
	blinker_t += delta
	var blink_on: bool = fposmod(blinker_t, 0.72) < 0.36
	if mats.is_empty():
		return
	var night := 1.0
	if _spot_l != null:
		_spot_l.visible = headlights_on
		_spot_r.visible = headlights_on
	var head: StandardMaterial3D = mats["headlight"]
	head.emission_energy_multiplier = 3.6 if headlights_on else 0.35
	var tail: StandardMaterial3D = mats["taillight"]
	tail.emission_energy_multiplier = 2.8 if (braking or handbrake_in) else 0.5
	var ind: StandardMaterial3D = mats["indicator"]
	var ind_on := (indicator_left or indicator_right) and blink_on
	ind.emission_energy_multiplier = 3.2 if ind_on else 0.2
	var paint: StandardMaterial3D = mats["paint"]
	paint.emission_energy_multiplier = 0.12 * night if headlights_on else 0.0

	if input_enabled and audio_enabled:
		_horn_cd = maxf(0.0, _horn_cd - delta)
		if Input.is_action_just_pressed("lights"):
			toggle_headlights()
			Audio.play_sfx("ui_click", -8.0)
		if Input.is_action_just_pressed("indicator_left"):
			indicator_left = not indicator_left
			Audio.play_sfx("ui_click", -10.0)
		elif Input.is_action_just_pressed("indicator_right"):
			indicator_right = not indicator_right
			Audio.play_sfx("ui_click", -10.0)
		if Input.is_action_pressed("horn") and _horn_cd <= 0.0:
			_horn_cd = 0.46
			Audio.play_sfx("horn", -3.0)
		if Input.is_action_just_pressed("reset_car"):
			reset_requested.emit()


func horn_once() -> void:
	Audio.play_sfx("horn", -3.0)


func _on_body_entered(body: Node) -> void:
	if _crash_cd > 0.0:
		return
	var impact := _last_vel.length()
	if impact > 3.5:
		_crash_cd = 0.45
		damage = clampf(damage + impact * 0.0032, 0.0, 1.0)
		crashed.emit(impact)
