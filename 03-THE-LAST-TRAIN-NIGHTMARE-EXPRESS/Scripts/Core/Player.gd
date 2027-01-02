class_name Player
extends CharacterBody3D
## First-person passenger controller: movement, look, crouch, sprint, stamina,
## flashlight with battery, footsteps + noise, health, hiding and camera feel.

signal vitals_changed
signal flashlight_changed(on)
signal hidden_changed(hidden)

const WALK_SPEED := 2.7
const RUN_SPEED := 4.55
const CROUCH_SPEED := 1.6
const STAND_HEIGHT := 1.72
const CROUCH_HEIGHT := 1.12
const EYE_STAND := 1.58
const EYE_CROUCH := 0.98
const ACCEL := 16.0
const MOUSE_DEG_PER_PX := 0.115
const TOUCH_DEG_PER_PX := 0.26

var game = null
var head: Node3D
var cam: Camera3D
var flashlight: SpotLight3D
var glow: OmniLight3D
var col: CollisionShape3D
var shape: CapsuleShape3D

var yaw := 0.0
var pitch := 0.0
var health := 100.0
var stamina := 100.0
var battery := 100.0
var flashlight_on := false
var crouching := false
var sprint_toggle := false
var hidden := false
var hide_spot = null
var input_locked := false
var move_input := Vector2.ZERO
var invuln := 0.0
var god_mode := false

var _eye_h := EYE_STAND
var _bob_t := 0.0
var _bob_amt := 0.0
var _step_accum := 0.0
var _stamina_delay := 0.0
var _flicker_t := 0.0
var _shake := 0.0
var _hide_yaw := 0.0
var _foot_index := 0
var _moving := false
var _speed_now := 0.0
var last_noise_at := -1000


func _ready() -> void:
	collision_layer = 1
	collision_mask = 1
	floor_snap_length = 0.2
	shape = CapsuleShape3D.new()
	shape.radius = 0.28
	shape.height = STAND_HEIGHT
	col = CollisionShape3D.new()
	col.shape = shape
	col.position.y = STAND_HEIGHT * 0.5
	add_child(col)
	head = Node3D.new()
	head.name = "Head"
	head.position.y = _eye_h
	add_child(head)
	cam = Camera3D.new()
	cam.name = "Camera"
	cam.fov = 72.0
	cam.near = 0.05
	cam.far = 90.0
	cam.current = true
	head.add_child(cam)
	flashlight = SpotLight3D.new()
	flashlight.name = "Flashlight"
	flashlight.position = Vector3(0.16, -0.12, 0.0)
	flashlight.spot_range = 15.0
	flashlight.spot_angle = 31.0
	flashlight.spot_angle_attenuation = 0.8
	flashlight.spot_attenuation = 1.1
	flashlight.light_energy = 3.6
	flashlight.light_color = Color(1.0, 0.93, 0.80)
	flashlight.shadow_enabled = false
	flashlight.visible = false
	cam.add_child(flashlight)
	glow = OmniLight3D.new()
	glow.position = Vector3(0.0, 0.1, -0.4)
	glow.omni_range = 3.6
	glow.light_energy = 0.35
	glow.light_color = Color(0.95, 0.85, 0.7)
	glow.shadow_enabled = false
	glow.visible = false
	cam.add_child(glow)


# ------------------------------------------------------------------ life cycle
func reset_for_chapter(pos: Vector3, yaw_value: float, hp: float = 100.0, bat: float = 100.0) -> void:
	global_position = pos
	yaw = yaw_value
	pitch = 0.0
	rotation.y = yaw
	head.rotation.x = 0.0
	velocity = Vector3.ZERO
	health = clampf(hp, 1.0, 100.0)
	battery = clampf(bat, 0.0, 100.0)
	stamina = 100.0
	crouching = false
	sprint_toggle = false
	invuln = 0.0
	_shape_stand()
	_eye_h = EYE_STAND
	head.position.y = _eye_h
	exit_hide(true)
	set_flashlight(false, true)
	vitals_changed.emit()


# ----------------------------------------------------------------------- look
func add_look(dx: float, dy: float, touch: bool = false) -> void:
	if input_locked:
		return
	var sens: float = MOUSE_DEG_PER_PX if not touch else TOUCH_DEG_PER_PX
	sens *= float(GameData.settings.get("sensitivity", 1.0))
	var inv: float = -1.0 if bool(GameData.settings.get("invert_y", false)) else 1.0
	yaw -= deg_to_rad(dx * sens)
	pitch -= deg_to_rad(dy * sens) * inv
	pitch = clampf(pitch, deg_to_rad(-78.0), deg_to_rad(78.0))
	if hidden and hide_spot != null:
		yaw = clampf(yaw, _hide_yaw - 0.55, _hide_yaw + 0.55)
		pitch = clampf(pitch, -0.35, 0.25)
	rotation.y = yaw
	head.rotation.x = pitch


func set_look(new_yaw: float, new_pitch: float) -> void:
	yaw = new_yaw
	pitch = clampf(new_pitch, deg_to_rad(-78.0), deg_to_rad(78.0))
	rotation.y = yaw
	head.rotation.x = pitch


# ------------------------------------------------------------------- movement
func _physics_process(delta: float) -> void:
	invuln = maxf(0.0, invuln - delta)
	if hidden:
		velocity = Vector3.ZERO
		_update_flashlight(delta)
		vitals_changed.emit()
		return
	var can_control := not input_locked
	var iv := Vector2.ZERO
	if can_control:
		iv = move_input + _keyboard_input()
		if move_input.length() > 1.0:
			move_input = move_input.normalized()
		if iv.length() > 1.0:
			iv = iv.normalized()
	var want_sprint := can_control and iv.length() > 0.25 and not crouching and stamina > 1.0 \
		and (sprint_toggle or Input.is_key_pressed(KEY_SHIFT))
	var speed := WALK_SPEED
	if crouching:
		speed = CROUCH_SPEED
	elif want_sprint:
		speed = RUN_SPEED
	_moving = iv.length() > 0.1
	_speed_now = speed if _moving else 0.0
	var dir := Vector3.ZERO
	if _moving:
		dir = (transform.basis * Vector3(iv.x, 0.0, iv.y))
		dir.y = 0.0
		dir = dir.normalized()
	# stamina
	if want_sprint and _moving:
		stamina = maxf(0.0, stamina - 15.0 * delta)
		_stamina_delay = 1.1
		if stamina <= 0.0:
			sprint_toggle = false
	else:
		_stamina_delay = maxf(0.0, _stamina_delay - delta)
		if _stamina_delay <= 0.0:
			stamina = minf(100.0, stamina + 11.0 * delta)
	# horizontal velocity
	var target := dir * speed
	velocity.x = move_toward(velocity.x, target.x, ACCEL * delta * (speed / 2.7))
	velocity.z = move_toward(velocity.z, target.z, ACCEL * delta * (speed / 2.7))
	# gravity
	if not is_on_floor():
		velocity.y -= 9.8 * delta
	else:
		velocity.y = -0.5
	move_and_slide()
	# stay inside the train length as a safety net
	if global_position.z > 12.5:
		global_position.z = 12.5
	if global_position.z < -137.0:
		global_position.z = -137.0
	_footsteps(delta, speed)
	_update_flashlight(delta)
	_bob_amt = move_toward(_bob_amt, 1.0 if (_moving and is_on_floor()) else 0.0, delta * 4.0)
	vitals_changed.emit()


func _keyboard_input() -> Vector2:
	var v := Vector2.ZERO
	if Input.is_key_pressed(KEY_A) or Input.is_key_pressed(KEY_LEFT):
		v.x -= 1.0
	if Input.is_key_pressed(KEY_D) or Input.is_key_pressed(KEY_RIGHT):
		v.x += 1.0
	if Input.is_key_pressed(KEY_W) or Input.is_key_pressed(KEY_UP):
		v.y -= 1.0
	if Input.is_key_pressed(KEY_S) or Input.is_key_pressed(KEY_DOWN):
		v.y += 1.0
	return v


func _footsteps(delta: float, speed: float) -> void:
	if not _moving or not is_on_floor() or input_locked:
		return
	_step_accum += speed * delta
	var thresh := 1.55
	var noise_r := 3.6
	if crouching:
		thresh = 1.2
		noise_r = 1.1
	elif _speed_now >= RUN_SPEED - 0.1:
		thresh = 2.05
		noise_r = 8.5
	if _step_accum >= thresh:
		_step_accum = 0.0
		_foot_index = (_foot_index + 1) % 4
		AudioManager.sfx("footstep_%d" % (_foot_index + 1), -19.0 if crouching else (-9.0 if noise_r > 5.0 else -13.0), randf_range(0.9, 1.08))
		emit_noise(noise_r)


func emit_noise(radius: float) -> void:
	last_noise_at = Time.get_ticks_msec()
	if game != null:
		game.emit_noise(global_position, radius)


# ----------------------------------------------------------------- flashlight
func toggle_flashlight() -> void:
	set_flashlight(not flashlight_on)


func set_flashlight(on: bool, silent: bool = false) -> void:
	if on and battery <= 0.0:
		if game != null:
			game.toast("The flashlight is dead. Find a battery cell.")
		if not silent:
			AudioManager.sfx("wrong", -8.0)
		on = false
	if on == flashlight_on and not silent:
		return
	flashlight_on = on
	flashlight.visible = on
	glow.visible = on
	if on and game != null:
		GameData.set_flag("f1_flash")
		if game.logic != null:
			game.logic.refresh_objective()
		game.save_now()
	if not silent:
		AudioManager.sfx("switch_click", -8.0, 1.2 if on else 0.9)
	flashlight_changed.emit(on)


func _update_flashlight(delta: float) -> void:
	if flashlight_on:
		var mods: Dictionary = GameData.difficulty_mods()
		battery = maxf(0.0, battery - 0.5 * float(mods.get("battery", 1.0)) * delta)
		if battery <= 0.0:
			set_flashlight(false)
			if game != null:
				game.toast("The flashlight dies with a dry click.")
		else:
			_flicker_t += delta
			var e := 3.6
			if battery < 18.0:
				var k := 0.55 + 0.45 * sin(_flicker_t * 31.0) * sin(_flicker_t * 7.3)
				e *= clampf(k + 0.35, 0.25, 1.0)
			flashlight.light_energy = e * (1.0 if game == null else game.flashlight_power)
			glow.light_energy = 0.35 * flashlight.light_energy / 3.6


func add_battery(amount: float) -> void:
	battery = clampf(battery + amount, 0.0, 100.0)
	vitals_changed.emit()


# ---------------------------------------------------------------------- vitals
func take_damage(amount: float, _source = null, reason: String = "") -> void:
	if god_mode or invuln > 0.0:
		return
	invuln = 1.25
	health = maxf(0.0, health - amount)
	_shake = maxf(_shake, 0.9)
	AudioManager.sfx("attack", -2.0)
	if game != null:
		game.on_player_hurt(amount, reason)
	vitals_changed.emit()
	if health <= 0.0 and game != null:
		game.on_player_caught(reason)


func heal(amount: float) -> void:
	health = clampf(health + amount, 0.0, 100.0)
	vitals_changed.emit()


func add_shake(amount: float) -> void:
	_shake = maxf(_shake, amount)


# ---------------------------------------------------------------------- crouch
func toggle_crouch() -> void:
	if hidden or input_locked:
		return
	if crouching:
		if _can_stand():
			crouching = false
			_shape_stand()
	else:
		crouching = true
		_shape_crouch()
	AudioManager.sfx("footstep_2", -20.0, 0.8)


func _shape_crouch() -> void:
	shape.height = CROUCH_HEIGHT
	col.position.y = CROUCH_HEIGHT * 0.5


func _shape_stand() -> void:
	shape.height = STAND_HEIGHT
	col.position.y = STAND_HEIGHT * 0.5


func _can_stand() -> bool:
	var space := get_world_3d().direct_space_state
	if space == null:
		return true
	var q := PhysicsRayQueryParameters3D.create(global_position + Vector3(0, 0.4, 0), global_position + Vector3(0, STAND_HEIGHT + 0.12, 0), 1)
	q.exclude = [get_rid()]
	var hit := space.intersect_ray(q)
	return hit.is_empty()


# ----------------------------------------------------------------------- hiding
func enter_hide(spot) -> void:
	if hidden or spot == null:
		return
	hide_spot = spot
	hidden = true
	spot.occupied = true
	crouching = false
	velocity = Vector3.ZERO
	collision_layer = 0
	collision_mask = 0
	col.disabled = true
	global_position = spot.hide_pos
	_hide_yaw = spot.look_yaw
	yaw = _hide_yaw
	pitch = 0.0
	rotation.y = yaw
	head.rotation.x = 0.0
	set_flashlight(false)
	AudioManager.sfx("door_slide", -14.0, 1.3)
	hidden_changed.emit(true)
	if game != null:
		game.on_player_hid(true, spot)


func exit_hide(silent: bool = false) -> void:
	if not hidden:
		return
	var spot = hide_spot
	hidden = false
	hide_spot = null
	collision_layer = 1
	collision_mask = 1
	col.disabled = false
	if spot != null:
		spot.occupied = false
		if not silent:
			global_position = spot.exit_pos
			yaw = spot.exit_yaw
			pitch = 0.0
			rotation.y = yaw
			head.rotation.x = 0.0
	if not silent:
		AudioManager.sfx("door_slide", -12.0, 0.9)
	hidden_changed.emit(false)
	if game != null:
		game.on_player_hid(false, spot)


func is_hidden() -> bool:
	return hidden


# ------------------------------------------------------------------- per-frame
func _process(delta: float) -> void:
	# camera height follows crouch smoothly; bob and shake only with motion FX on
	var target_eye: float = EYE_CROUCH if (crouching and not hidden) else EYE_STAND
	if hidden and hide_spot != null:
		target_eye = hide_spot.eye_height
	_eye_h = lerpf(_eye_h, target_eye, clampf(delta * 10.0, 0.0, 1.0))
	var fx: bool = bool(GameData.settings.get("motion_fx", true))
	var bob_on: bool = bool(GameData.settings.get("headbob", true)) and fx
	if _moving and is_on_floor():
		_bob_t += delta * (7.2 if _speed_now < RUN_SPEED - 0.2 else 9.4)
	var bob_y := sin(_bob_t * 2.0) * 0.032 * _bob_amt if bob_on else 0.0
	var bob_x := cos(_bob_t) * 0.018 * _bob_amt if bob_on else 0.0
	head.position.y = _eye_h + bob_y
	cam.position.x = lerpf(cam.position.x, bob_x, clampf(delta * 8.0, 0.0, 1.0))
	var roll := sin(_bob_t) * 0.006 * _bob_amt if bob_on else 0.0
	_shake = maxf(0.0, _shake - delta * 2.2)
	if _shake > 0.001 and fx:
		cam.rotation.z = roll + sin(Time.get_ticks_msec() * 0.07) * 0.03 * _shake
		cam.position.y = cos(Time.get_ticks_msec() * 0.083) * 0.035 * _shake
	else:
		cam.rotation.z = roll
		cam.position.y = 0.0


func get_head_pos() -> Vector3:
	return global_position + Vector3(0, _eye_h, 0)


func get_eye_height() -> float:
	return _eye_h
