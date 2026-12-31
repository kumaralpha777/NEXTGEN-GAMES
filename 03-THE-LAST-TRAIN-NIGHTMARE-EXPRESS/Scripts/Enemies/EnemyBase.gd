class_name EnemyBase
extends CharacterBody3D
## Shared AI for all supernatural threats:
## patrol -> investigate -> search -> chase -> attack -> search -> patrol,
## with sight (FOV + line of sight + light/crouch/flashlight modifiers),
## hearing (noise radius), hiding-spot checks, door handling and a stun state.

enum State { DORMANT, PATROL, INVESTIGATE, SEARCH, CHASE, ATTACK, STUNNED }

signal state_changed(enemy, state)

const STATE_NAMES := ["DORMANT", "PATROL", "INVESTIGATE", "SEARCH", "CHASE", "ATTACK", "STUNNED"]

var kind := "conductor"
var game = null
var player = null
var state: int = State.DORMANT

var zone_min_z := -20.0
var zone_max_z := 10.0
var patrol_points: Array[Vector3] = []
var patrol_index := 0
var patrol_wait := 0.0
var target_pos := Vector3.ZERO
var last_known_pos := Vector3.ZERO

var patrol_speed := 1.5
var chase_speed := 3.5
var sight_range := 12.0
var fov_deg := 75.0
var hearing_mult := 1.0
var damage := 32.0
var lose_time := 4.5
var search_time := 7.0
var attack_range := 1.55
var attack_cooldown := 1.7

var alert_level := 0.0
var state_time := 0.0
var sense_timer := 0.0
var attack_cd := 0.0
var unseen_time := 0.0
var stun_time := 0.0
var seen_timer := 0.0
var flash_stun_charge := 0.0
var can_be_stunned := false
var has_token := true
var _search_point := Vector3.ZERO
var _search_move_t := 0.0

var visual: Node3D
var _col: CollisionShape3D
var _eye_h := 1.75
var _growl_t := 4.0
var _step_t := 0.0
var _home_pos := Vector3.ZERO
var _rng := RandomNumberGenerator.new()
var _lamp: OmniLight3D
var _arms: Array[Node3D] = []
var _anim_t := 0.0
var _last_anim_speed := 0.0


func _ready() -> void:
	collision_layer = 1
	collision_mask = 1
	floor_snap_length = 0.25
	add_to_group("enemies")
	_rng.seed = hash(kind) + 1913
	_col = CollisionShape3D.new()
	var cap := CapsuleShape3D.new()
	cap.radius = 0.32
	cap.height = 1.8
	_col.shape = cap
	_col.position.y = 0.9
	add_child(_col)
	_build_visual()


# --------------------------------------------------------------------- setup
func configure(kind_name: String) -> void:
	kind = kind_name
	match kind:
		"conductor":
			patrol_speed = 1.45
			chase_speed = 3.45
			sight_range = 12.5
			fov_deg = 72.0
			hearing_mult = 1.0
			damage = 34.0
			lose_time = 4.5
			search_time = 8.0
			can_be_stunned = false
		"guest":
			patrol_speed = 1.25
			chase_speed = 3.75
			sight_range = 10.0
			fov_deg = 82.0
			hearing_mult = 1.3
			damage = 27.0
			lose_time = 4.0
			search_time = 6.0
			can_be_stunned = false
		"entity":
			patrol_speed = 1.6
			chase_speed = 4.35
			sight_range = 16.0
			fov_deg = 120.0
			hearing_mult = 1.5
			damage = 46.0
			lose_time = 6.0
			search_time = 9.0
			attack_range = 1.85
			attack_cooldown = 1.9
			can_be_stunned = true


func spawn_at(pos: Vector3, z_min: float, z_max: float, activate_now: bool = true) -> void:
	global_position = pos
	_home_pos = pos
	zone_min_z = z_min
	zone_max_z = z_max
	_build_patrol_points()
	last_known_pos = pos
	target_pos = pos
	patrol_index = 0
	attack_cd = 1.0
	if activate_now:
		activate()


func activate() -> void:
	if state == State.DORMANT:
		_set_state(State.PATROL)


func deactivate() -> void:
	_set_state(State.DORMANT)
	alert_level = 0.0
	velocity = Vector3.ZERO

func provoke(pos: Vector3) -> void:
	last_known_pos = _clamp_zone(pos)
	_set_state(State.CHASE)
	AudioManager.sfx("detected", -2.0)


func _build_patrol_points() -> void:
	patrol_points.clear()
	var length := zone_max_z - zone_min_z
	var n := maxi(2, int(absf(length) / 2.6))
	for i in n + 1:
		var z := zone_min_z + 0.8 + (length - 1.6) * float(i) / float(n)
		var x := 0.0 if i % 2 == 0 else 0.22
		patrol_points.append(Vector3(x, 0.02, z))
	patrol_index = 0


# ------------------------------------------------------------------ animation
func _build_visual() -> void:
	visual = Node3D.new()
	visual.name = "Visual"
	add_child(visual)
	match kind:
		"conductor": _build_conductor()
		"guest": _build_guest()
		_: _build_entity()


func _mat(color: Color, rough: float = 0.85, metallic: float = 0.0, emission: Color = Color.BLACK, energy: float = 0.0) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.albedo_color = color
	m.roughness = rough
	m.metallic = metallic
	if energy > 0.0:
		m.emission_enabled = true
		m.emission = emission
		m.emission_energy_multiplier = energy
	return m


func _part(parent: Node3D, mesh: Mesh, mat: Material, pos: Vector3, rot: Vector3 = Vector3.ZERO) -> MeshInstance3D:
	var mi := MeshInstance3D.new()
	mi.mesh = mesh
	mi.material_override = mat
	mi.position = pos
	mi.rotation = rot
	parent.add_child(mi)
	return mi


func _build_conductor() -> void:
	var coat := _mat(Color(0.055, 0.065, 0.07), 0.8)
	var coat_trim := _mat(Color(0.42, 0.32, 0.14), 0.45, 0.6)
	var skin := _mat(Color(0.78, 0.75, 0.68), 0.7)
	var dark := _mat(Color(0.03, 0.03, 0.035), 0.9)
	var lamp_mat := _mat(Color(1.0, 0.72, 0.35), 0.3, 0.0, Color(1.0, 0.62, 0.25), 2.6)
	_eye_h = 1.9
	var body := CylinderMesh.new()
	body.top_radius = 0.24
	body.bottom_radius = 0.42
	body.height = 1.3
	body.radial_segments = 10
	_part(visual, body, coat, Vector3(0, 0.88, 0))
	var shoulders := BoxMesh.new()
	shoulders.size = Vector3(0.66, 0.28, 0.34)
	_part(visual, shoulders, coat, Vector3(0, 1.58, 0))
	var collar := BoxMesh.new()
	collar.size = Vector3(0.36, 0.1, 0.3)
	_part(visual, collar, coat_trim, Vector3(0, 1.73, 0))
	var head_m := SphereMesh.new()
	head_m.radius = 0.16
	head_m.height = 0.34
	_part(visual, head_m, skin, Vector3(0, 1.92, 0))
	var eye_m := SphereMesh.new()
	eye_m.radius = 0.026
	eye_m.height = 0.052
	eye_m.radial_segments = 6
	eye_m.rings = 3
	var eye_mat := _mat(Color(1.0, 0.7, 0.3), 0.3, 0.0, Color(1.0, 0.55, 0.18), 3.5)
	for sx in [-0.06, 0.06]:
		_part(visual, eye_m, eye_mat, Vector3(sx, 1.95, -0.135))
	var brim := CylinderMesh.new()
	brim.top_radius = 0.44
	brim.bottom_radius = 0.44
	brim.height = 0.045
	brim.radial_segments = 14
	_part(visual, brim, dark, Vector3(0, 2.04, 0))
	var crown := CylinderMesh.new()
	crown.top_radius = 0.16
	crown.bottom_radius = 0.2
	crown.height = 0.24
	crown.radial_segments = 12
	_part(visual, crown, dark, Vector3(0, 2.17, 0))
	for sx in [-0.14, 0.14]:
		var leg := BoxMesh.new()
		leg.size = Vector3(0.15, 0.78, 0.18)
		_part(visual, leg, dark, Vector3(sx, 0.39, 0))
	for sx in [-1.0, 1.0]:
		var arm_pivot := Node3D.new()
		arm_pivot.position = Vector3(0.39 * sx, 1.62, 0)
		visual.add_child(arm_pivot)
		var arm := CylinderMesh.new()
		arm.top_radius = 0.07
		arm.bottom_radius = 0.08
		arm.height = 0.86
		arm.radial_segments = 8
		_part(arm_pivot, arm, coat, Vector3(0, -0.42, 0), Vector3(0, 0, 0))
		_arms.append(arm_pivot)
	# lantern in the right hand
	var lantern := BoxMesh.new()
	lantern.size = Vector3(0.17, 0.26, 0.17)
	_part(visual, lantern, _mat(Color(0.2, 0.16, 0.1), 0.6, 0.5), Vector3(0.44, 0.72, -0.12))
	var flame := SphereMesh.new()
	flame.radius = 0.06
	flame.height = 0.12
	_part(visual, flame, lamp_mat, Vector3(0.44, 0.72, -0.12))
	_lamp = OmniLight3D.new()
	_lamp.position = Vector3(0.44, 0.8, -0.12)
	_lamp.omni_range = 5.5
	_lamp.light_energy = 1.25
	_lamp.light_color = Color(1.0, 0.7, 0.4)
	_lamp.shadow_enabled = false
	visual.add_child(_lamp)


func _build_guest() -> void:
	var suit := _mat(Color(0.34, 0.32, 0.31), 0.9)
	var shirt := _mat(Color(0.72, 0.68, 0.58), 0.85)
	var skin := _mat(Color(0.84, 0.82, 0.76), 0.65, 0.0, Color(0.55, 0.55, 0.5), 0.22)
	var dark := _mat(Color(0.02, 0.02, 0.025), 0.95)
	_eye_h = 1.68
	var torso := CylinderMesh.new()
	torso.top_radius = 0.2
	torso.bottom_radius = 0.3
	torso.height = 1.1
	torso.radial_segments = 9
	_part(visual, torso, suit, Vector3(0, 0.82, 0))
	var front := BoxMesh.new()
	front.size = Vector3(0.2, 0.55, 0.06)
	_part(visual, front, shirt, Vector3(0, 1.25, -0.2))
	var head_m := SphereMesh.new()
	head_m.radius = 0.155
	head_m.height = 0.34
	_part(visual, head_m, skin, Vector3(0.03, 1.66, -0.05), Vector3(0.12, 0, 0.16))
	var hair := SphereMesh.new()
	hair.radius = 0.165
	hair.height = 0.22
	hair.is_hemisphere = true
	_part(visual, hair, _mat(Color(0.08, 0.06, 0.05), 0.95), Vector3(0.03, 1.73, -0.04), Vector3(0.12, 0, 0.16))
	var eye_m := SphereMesh.new()
	eye_m.radius = 0.03
	eye_m.height = 0.06
	eye_m.radial_segments = 6
	eye_m.rings = 3
	_part(visual, eye_m, dark, Vector3(-0.035, 1.68, -0.19))
	_part(visual, eye_m, dark, Vector3(0.085, 1.67, -0.185))
	for sx in [-0.13, 0.13]:
		var leg := BoxMesh.new()
		leg.size = Vector3(0.13, 0.62, 0.16)
		_part(visual, leg, suit, Vector3(sx, 0.31, 0))
	for sx in [-1.0, 1.0]:
		var arm_pivot := Node3D.new()
		arm_pivot.position = Vector3(0.33 * sx, 1.5, 0)
		arm_pivot.rotation.z = 0.12 * sx
		visual.add_child(arm_pivot)
		var arm := CylinderMesh.new()
		arm.top_radius = 0.055
		arm.bottom_radius = 0.05
		arm.height = 1.05
		arm.radial_segments = 7
		_part(arm_pivot, arm, suit, Vector3(0, -0.52, 0))
		var hand_m := SphereMesh.new()
		hand_m.radius = 0.055
		hand_m.height = 0.13
		_part(arm_pivot, hand_m, skin, Vector3(0, -1.06, 0))
		_arms.append(arm_pivot)


func _build_entity() -> void:
	var shadow := _mat(Color(0.012, 0.01, 0.014), 0.95)
	var shadow2 := _mat(Color(0.03, 0.015, 0.02), 0.9, 0.0, Color(0.35, 0.02, 0.02), 0.5)
	var eye_mat := _mat(Color(1.0, 0.15, 0.08), 0.3, 0.0, Color(1.0, 0.12, 0.05), 5.0)
	_eye_h = 2.3
	var body := CylinderMesh.new()
	body.top_radius = 0.26
	body.bottom_radius = 0.62
	body.height = 2.25
	body.radial_segments = 12
	_part(visual, body, shadow, Vector3(0, 1.12, 0))
	var shroud := BoxMesh.new()
	shroud.size = Vector3(1.0, 0.34, 0.44)
	_part(visual, shroud, shadow2, Vector3(0, 2.0, 0))
	var head_m := SphereMesh.new()
	head_m.radius = 0.21
	head_m.height = 0.46
	_part(visual, head_m, shadow, Vector3(0, 2.3, 0), Vector3(0.1, 0, 0))
	var eye_m := SphereMesh.new()
	eye_m.radius = 0.038
	eye_m.height = 0.076
	eye_m.radial_segments = 6
	eye_m.rings = 3
	_part(visual, eye_m, eye_mat, Vector3(-0.075, 2.34, -0.17))
	_part(visual, eye_m, eye_mat, Vector3(0.075, 2.34, -0.17))
	for sx in [-1.0, 1.0]:
		var arm_pivot := Node3D.new()
		arm_pivot.position = Vector3(0.48 * sx, 2.0, 0)
		arm_pivot.rotation.z = 0.14 * sx
		visual.add_child(arm_pivot)
		var arm := CylinderMesh.new()
		arm.top_radius = 0.075
		arm.bottom_radius = 0.035
		arm.height = 1.6
		arm.radial_segments = 8
		_part(arm_pivot, arm, shadow, Vector3(0, -0.8, 0))
		var claw_m := SphereMesh.new()
		claw_m.radius = 0.075
		claw_m.height = 0.2
		_part(arm_pivot, claw_m, shadow, Vector3(0, -1.62, 0))
		_arms.append(arm_pivot)
	for sx in [-0.2, 0.2]:
		var leg := BoxMesh.new()
		leg.size = Vector3(0.2, 0.4, 0.24)
		_part(visual, leg, shadow, Vector3(sx, 0.2, 0))
	_lamp = OmniLight3D.new()
	_lamp.position = Vector3(0, 1.9, -0.3)
	_lamp.omni_range = 5.0
	_lamp.light_energy = 0.9
	_lamp.light_color = Color(0.9, 0.15, 0.1)
	_lamp.shadow_enabled = false
	visual.add_child(_lamp)
	if int(GameData.settings.get("quality", 1)) >= 1:
		var smoke := CPUParticles3D.new()
		smoke.amount = 14
		smoke.lifetime = 1.4
		smoke.position = Vector3(0, 0.25, 0)
		smoke.emission_shape = CPUParticles3D.EMISSION_SHAPE_SPHERE
		smoke.emission_sphere_radius = 0.45
		smoke.direction = Vector3(0, 1, 0)
		smoke.spread = 30.0
		smoke.gravity = Vector3(0, 0.25, 0)
		smoke.initial_velocity_min = 0.1
		smoke.initial_velocity_max = 0.5
		smoke.scale_amount_min = 0.25
		smoke.scale_amount_max = 0.6
		var puff := SphereMesh.new()
		puff.radius = 0.2
		puff.height = 0.4
		puff.radial_segments = 6
		puff.rings = 3
		var pm := _mat(Color(0.02, 0.015, 0.02), 1.0)
		pm.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
		pm.albedo_color = Color(0.02, 0.015, 0.02, 0.5)
		pm.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
		puff.material = pm
		smoke.mesh = puff
		visual.add_child(smoke)


# -------------------------------------------------------------------- helpers
func _set_state(new_state: int) -> void:
	if state == new_state:
		return
	state = new_state
	state_time = 0.0
	if new_state == State.CHASE:
		unseen_time = 0.0
		alert_level = 1.0
	elif new_state == State.PATROL:
		alert_level = 0.0
		unseen_time = 0.0
		_pick_patrol_point()
	elif new_state == State.SEARCH:
		_search_move_t = 0.0
		_search_point = last_known_pos
	state_changed.emit(self, new_state)


func state_name() -> String:
	return STATE_NAMES[state]


func _difficulty() -> Dictionary:
	return GameData.difficulty_mods()


func _can_see_player() -> bool:
	if player == null or player.hidden or not has_token:
		return false
	if not is_instance_valid(player):
		return false
	var eye := global_position + Vector3(0, _eye_h, 0)
	var target: Vector3 = player.get_head_pos()
	var to := target - eye
	var dist := to.length()
	var mods := _difficulty()
	var rng: float = sight_range * float(mods.sight)
	if player.flashlight_on:
		rng *= 1.2
	if player.crouching:
		rng *= 0.62
	if game != null:
		rng *= game.light_factor_at(player.global_position)
	if dist > rng:
		return false
	if dist > 1.7 and state != State.CHASE and state != State.ATTACK:
		var fwd := -global_transform.basis.z
		fwd.y = 0.0
		var flat := Vector3(to.x, 0.0, to.z)
		if flat.length() > 0.01 and fwd.normalized().dot(flat.normalized()) < cos(deg_to_rad(fov_deg * 0.5)):
			return false
	var space := get_world_3d().direct_space_state
	if space == null:
		return true
	var q := PhysicsRayQueryParameters3D.create(eye, target, 1)
	q.exclude = [get_rid(), player.get_rid()]
	var hit := space.intersect_ray(q)
	return hit.is_empty()


func _sense() -> void:
	if player == null or not has_token:
		return
	var seeing := _can_see_player()
	if seeing:
		last_known_pos = player.global_position
		unseen_time = 0.0
		seen_timer = 0.6
		var close: bool = global_position.distance_to(player.global_position) < 2.6
		if state == State.CHASE or state == State.ATTACK:
			alert_level = 1.0
		else:
			alert_level = minf(1.0, alert_level + (0.5 if close else 0.36))
			if alert_level >= 1.0:
				if game != null:
					game.on_enemy_detected(self)
				AudioManager.sfx3d("detected", global_position, 0.0, 1.0, 26.0)
				_set_state(State.CHASE)
			elif state == State.PATROL or state == State.SEARCH:
				target_pos = last_known_pos
				_set_state(State.INVESTIGATE)
	else:
		if state == State.CHASE or state == State.ATTACK:
			unseen_time += 0.18
		else:
			alert_level = maxf(0.0, alert_level - 0.22)


func hear_noise(pos: Vector3, radius: float) -> void:
	if state == State.DORMANT or state == State.CHASE or state == State.ATTACK or state == State.STUNNED:
		return
	if not has_token or player == null:
		return
	var mods := _difficulty()
	if global_position.distance_to(pos) > radius * hearing_mult * float(mods.sight):
		return
	last_known_pos = pos
	target_pos = pos
	alert_level = maxf(alert_level, 0.4)
	if state == State.PATROL or state == State.SEARCH or state == State.INVESTIGATE:
		if game != null:
			game.on_enemy_heard(self, pos)
		_set_state(State.INVESTIGATE)


func stun(duration: float) -> void:
	if not can_be_stunned or stun_time > 0.0:
		return
	stun_time = duration
	alert_level = 0.0
	AudioManager.sfx3d("entity_roar", global_position, 0.0, 1.35, 28.0)
	_set_state(State.STUNNED)
	if _lamp != null:
		_lamp.light_energy = 0.25


func check_flash_stun(delta: float) -> void:
	## The Final Entity recoils when the flashlight beam is held on it.
	if not can_be_stunned or player == null or state == State.DORMANT or state == State.STUNNED:
		flash_stun_charge = 0.0
		return
	if not player.flashlight_on or player.hidden:
		flash_stun_charge = maxf(0.0, flash_stun_charge - delta * 0.8)
		return
	var eye: Vector3 = player.get_head_pos()
	var target := global_position + Vector3(0, 1.7, 0)
	var to := target - eye
	var dist := to.length()
	if dist > 8.5:
		flash_stun_charge = maxf(0.0, flash_stun_charge - delta * 0.8)
		return
	var fwd: Vector3 = -player.cam.global_transform.basis.z
	if fwd.dot(to.normalized()) < cos(deg_to_rad(17.0)) or state == State.PATROL:
		flash_stun_charge = maxf(0.0, flash_stun_charge - delta * 0.5)
		return
	var q := PhysicsRayQueryParameters3D.create(eye, target, 1)
	q.exclude = [player.get_rid(), get_rid()]
	var hit := get_world_3d().direct_space_state.intersect_ray(q)
	if not hit.is_empty():
		flash_stun_charge = 0.0
		return
	flash_stun_charge += delta
	if flash_stun_charge >= 0.75:
		flash_stun_charge = 0.0
		player.battery = maxf(0.0, player.battery - 7.0)
		stun(3.6)
		if game != null:
			game.on_entity_stunned(self)


# -------------------------------------------------------------------- movement
func _pick_patrol_point() -> void:
	if patrol_points.is_empty():
		return
	patrol_index = (patrol_index + 1 + _rng.randi_range(0, maxi(0, patrol_points.size() - 2))) % patrol_points.size()
	target_pos = patrol_points[patrol_index]
	patrol_wait = _rng.randf_range(0.3, 1.1)


func _clamp_zone(p: Vector3) -> Vector3:
	return Vector3(p.x, 0.02, clampf(p.z, zone_min_z, zone_max_z))


func _steer_to(target: Vector3, speed: float, delta: float) -> bool:
	## Moves along the centre aisle first, then fans out in X near the target.
	## Returns true when the target is reached.
	var pos := global_position
	var aim := Vector3(0.0, pos.y, target.z)
	var dz := target.z - pos.z
	if absf(dz) <= 1.15:
		aim.x = clampf(target.x, -1.15, 1.15)
	var to := aim - pos
	to.y = 0.0
	var dist_flat := Vector2(target.x - pos.x, target.z - pos.z).length()
	if absf(dz) <= 1.15 and dist_flat < 0.45:
		velocity.x = move_toward(velocity.x, 0, 14.0 * delta)
		velocity.z = move_toward(velocity.z, 0, 14.0 * delta)
		velocity.y = -0.5
		move_and_slide()
		return true
	var dirn := to.normalized() if to.length() > 0.02 else Vector3.ZERO
	velocity.x = move_toward(velocity.x, dirn.x * speed, 12.0 * delta)
	velocity.z = move_toward(velocity.z, dirn.z * speed, 12.0 * delta)
	velocity.y = -0.5
	if dirn.length() > 0.1:
		var want := atan2(-dirn.x, -dirn.z)
		rotation.y = lerp_angle(rotation.y, want, clampf(delta * 7.0, 0.0, 1.0))
	move_and_slide()
	if game != null:
		game.ai_open_doors_near(pos.z, 1.9)
	_last_anim_speed = speed
	_footsteps(delta)
	return false


func _footsteps(delta: float) -> void:
	_step_t -= delta
	if _step_t <= 0.0 and state != State.STUNNED:
		_step_t = 0.46 if state != State.CHASE else 0.34
		var rng := global_position
		var sfx_name := "footstep_%d" % _rng.randi_range(1, 4)
		AudioManager.sfx3d(sfx_name, rng, -3.0 if state == State.CHASE else -9.0, _rng.randf_range(0.55, 0.7), 20.0)


func _physics_process(delta: float) -> void:
	if state == State.DORMANT:
		return
	_anim_t += delta
	state_time += delta
	attack_cd = maxf(0.0, attack_cd - delta)
	seen_timer = maxf(0.0, seen_timer - delta)
	_growl_t -= delta
	if _growl_t <= 0.0:
		_growl_t = _rng.randf_range(5.0, 10.0)
		var g := "monster_growl_%d" % _rng.randi_range(1, 2)
		AudioManager.sfx3d(g, global_position, -6.0 if state != State.CHASE else 0.0, _rng.randf_range(0.8, 1.05), 22.0)
	if state == State.STUNNED:
		stun_time -= delta
		velocity.x = move_toward(velocity.x, 0.0, 20.0 * delta)
		velocity.z = move_toward(velocity.z, 0.0, 20.0 * delta)
		velocity.y = -0.5
		move_and_slide()
		alert_level = 0.0
		_animate(delta)
		if stun_time <= 0.0:
			if _lamp != null:
				_lamp.light_energy = 0.9 if kind == "entity" else 1.25
			search_time = 6.0
			last_known_pos = _clamp_zone(player.global_position) if player != null else global_position
			_set_state(State.SEARCH)
		return
	sense_timer -= delta
	if sense_timer <= 0.0:
		sense_timer = 0.18
		_sense()
	var mods := _difficulty()
	var spd_mult: float = float(mods.speed)
	match state:
		State.PATROL:
			if patrol_wait > 0.0:
				patrol_wait -= delta
				velocity.x = move_toward(velocity.x, 0.0, 16.0 * delta)
				velocity.z = move_toward(velocity.z, 0.0, 16.0 * delta)
				velocity.y = -0.5
				move_and_slide()
				rotation.y += sin(_anim_t * 0.7) * delta * 0.6
			else:
				var reached := _steer_to(target_pos, patrol_speed * spd_mult, delta)
				if reached or state_time > 35.0:
					_pick_patrol_point()
		State.INVESTIGATE:
			var reached2 := _steer_to(_clamp_zone(target_pos), patrol_speed * 1.25 * spd_mult, delta)
			if reached2 or state_time > 14.0 or global_position.distance_to(_clamp_zone(target_pos)) < 0.9:
				_set_state(State.SEARCH)
		State.SEARCH:
			_search_move_t -= delta
			if _search_move_t <= 0.0:
				_search_move_t = _rng.randf_range(1.8, 2.8)
				var off := Vector3(_rng.randf_range(-0.5, 0.5), 0.0, _rng.randf_range(-2.2, 2.2))
				_search_point = _clamp_zone(last_known_pos + off)
			_steer_to(_search_point, patrol_speed * 1.1 * spd_mult, delta)
			if state_time > search_time:
				_set_state(State.PATROL)
		State.CHASE:
			var chase_target := last_known_pos
			if player != null:
				if not player.hidden and seen_timer > 0.0:
					chase_target = player.global_position
				elif player.hidden and player.hide_spot != null and player.hide_spot.suspicion > 0.0:
					chase_target = player.hide_spot.exit_pos
			chase_target = _clamp_zone(chase_target)
			_steer_to(chase_target, chase_speed * spd_mult, delta)
			if player != null and not player.hidden:
				var d: float = global_position.distance_to(player.global_position)
				if d <= attack_range and attack_cd <= 0.0 and absf(player.global_position.z - global_position.z) < 2.2:
					_attack()
			elif player != null and player.hidden and player.hide_spot != null and player.hide_spot.suspicion > 0.0:
				var d2: float = global_position.distance_to(player.hide_spot.exit_pos)
				if d2 < 1.4 and attack_cd <= 0.0:
					player.hide_spot.suspicion = 0.0
					_attack()
			if unseen_time > lose_time and state == State.CHASE:
				search_time = 8.0
				_set_state(State.SEARCH)
			elif state_time > 60.0 and state == State.CHASE and seen_timer <= 0.0:
				_set_state(State.SEARCH)
		State.ATTACK:
			velocity.x = move_toward(velocity.x, 0.0, 20.0 * delta)
			velocity.z = move_toward(velocity.z, 0.0, 20.0 * delta)
			velocity.y = -0.5
			move_and_slide()
			if state_time > 0.45:
				unseen_time = 0.0
				_set_state(State.CHASE)
	_animate(delta)


func _attack() -> void:
	attack_cd = attack_cooldown
	AudioManager.sfx3d("attack", global_position, 3.0, 0.9, 28.0)
	if player != null:
		var mods := _difficulty()
		player.take_damage(damage * float(mods.damage), self, "enemy")
	_set_state(State.ATTACK)


func _animate(delta: float) -> void:
	if visual == null:
		return
	# swaying gait and twitching arms (cheap, no skeletal animation needed)
	var moving := Vector2(velocity.x, velocity.z).length() > 0.25
	var freq := 5.5 if state == State.CHASE else 3.4
	var sway := sin(_anim_t * freq) * (0.06 if moving else 0.02)
	visual.rotation.z = sway if kind != "guest" else 0.0
	if kind == "guest":
		visual.rotation.z = sway * 1.6 + sin(_anim_t * 13.0) * 0.015
		visual.position.y = sin(_anim_t * 2.2) * 0.015
	elif kind == "entity":
		visual.position.y = sin(_anim_t * 1.6) * 0.06
		visual.rotation.x = 0.0
	if _arms.size() >= 2:
		var swing := sin(_anim_t * freq) * (0.5 if moving else 0.08)
		if state == State.CHASE or state == State.ATTACK:
			_arms[0].rotation.x = -0.9 + swing * 0.4
			_arms[1].rotation.x = -0.9 - swing * 0.4
		else:
			_arms[0].rotation.x = swing * 0.6
			_arms[1].rotation.x = -swing * 0.6
	if state == State.STUNNED and visual != null:
		visual.rotation.x = sin(_anim_t * 18.0) * 0.06
	else:
		visual.rotation.x = 0.0


func on_saw_player_hide(spot) -> void:
	## Called by the game when the player hides while this enemy is watching.
	if spot == null or state == State.DORMANT or state == State.STUNNED:
		return
	spot.suspicion = 1.0
	last_known_pos = spot.exit_pos
	if state == State.CHASE or state == State.INVESTIGATE or state == State.SEARCH:
		target_pos = spot.exit_pos
	elif state == State.PATROL:
		alert_level = maxf(alert_level, 0.5)
		target_pos = spot.exit_pos
		_set_state(State.INVESTIGATE)


func distance_to_player() -> float:
	if player == null:
		return 999.0
	return global_position.distance_to(player.global_position)


func reset_for_reload() -> void:
	## Puts the enemy back on patrol after the player reloads a checkpoint.
	global_position = _home_pos
	velocity = Vector3.ZERO
	alert_level = 0.0
	stun_time = 0.0
	seen_timer = 0.0
	unseen_time = 0.0
	_set_state(State.PATROL)
