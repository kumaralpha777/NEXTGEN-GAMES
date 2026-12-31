class_name Walker
extends CharacterBody3D
## On-foot character mode. Walk up to your car and press Interact to drive again.

var char_def: Dictionary = {}
var input_enabled := false
var walk_speed := 4.2
var run_speed := 7.2
var model: Node3D
var _legs: Array = []
var _arms: Array = []
var _phase := 0.0
var _gravity := 18.0


func setup(character: Dictionary) -> void:
	char_def = character
	collision_layer = 8
	collision_mask = 1 | 2
	var cs := CollisionShape3D.new()
	var cap := CapsuleShape3D.new()
	cap.radius = 0.32
	cap.height = 1.75
	cs.shape = cap
	cs.position = Vector3(0, 0.9, 0)
	add_child(cs)
	_build_model()


func _mat(col: Color) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.albedo_color = col
	m.roughness = 0.75
	return m


func _part(parent: Node3D, mesh: Mesh, col: Color, pos: Vector3) -> MeshInstance3D:
	var mi := MeshInstance3D.new()
	mi.mesh = mesh
	mi.material_override = _mat(col)
	mi.position = pos
	mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_ON
	parent.add_child(mi)
	return mi


func _build_model() -> void:
	model = Node3D.new()
	model.name = "WalkerModel"
	add_child(model)
	var shirt: Color = char_def.get("shirt", Color(0.2, 0.5, 0.9))
	var pants: Color = char_def.get("pants", Color(0.15, 0.17, 0.25))
	var capc: Color = char_def.get("cap", Color(0.9, 0.9, 0.9))
	var skin := Color(0.86, 0.68, 0.55)
	# torso
	var torso := CapsuleMesh.new()
	torso.radius = 0.24
	torso.height = 0.72
	_part(model, torso, shirt, Vector3(0, 1.18, 0))
	# head
	var head := SphereMesh.new()
	head.radius = 0.15
	head.height = 0.30
	_part(model, head, skin, Vector3(0, 1.68, 0))
	# cap
	var cap := CylinderMesh.new()
	cap.top_radius = 0.15
	cap.bottom_radius = 0.17
	cap.height = 0.1
	_part(model, cap, capc, Vector3(0, 1.80, 0))
	var brim := BoxMesh.new()
	brim.size = Vector3(0.22, 0.03, 0.16)
	_part(model, brim, capc, Vector3(0, 1.76, -0.17))
	# legs
	var leg_mesh := CapsuleMesh.new()
	leg_mesh.radius = 0.1
	leg_mesh.height = 0.82
	for sx in [-0.12, 0.12]:
		var pivot := Node3D.new()
		pivot.position = Vector3(sx, 0.82, 0)
		model.add_child(pivot)
		_part(pivot, leg_mesh, pants, Vector3(0, -0.41, 0))
		_legs.append(pivot)
	# arms
	var arm_mesh := CapsuleMesh.new()
	arm_mesh.radius = 0.075
	arm_mesh.height = 0.62
	for sx in [-0.33, 0.33]:
		var pivot := Node3D.new()
		pivot.position = Vector3(sx, 1.42, 0)
		model.add_child(pivot)
		_part(pivot, arm_mesh, shirt, Vector3(0, -0.28, 0))
		_arms.append(pivot)


func set_character(character: Dictionary) -> void:
	char_def = character
	if model != null:
		model.queue_free()
		_legs.clear()
		_arms.clear()
		_build_model()


func place(pos: Vector3, yaw: float) -> void:
	global_position = pos
	rotation.y = yaw
	velocity = Vector3.ZERO


func _physics_process(delta: float) -> void:
	var move := Vector2.ZERO
	var running := false
	if input_enabled:
		if Input.is_action_pressed("accel") or GameData.touch.throttle:
			move.y -= 1.0
		if Input.is_action_pressed("brake") or GameData.touch.reverse:
			move.y += 1.0
		if Input.is_action_pressed("steer_left") or GameData.touch.left:
			move.x -= 1.0
		if Input.is_action_pressed("steer_right") or GameData.touch.right:
			move.x += 1.0
		running = Input.is_action_pressed("handbrake") or Input.is_action_pressed("reset_car")
	if move.length() > 0.01:
		move = move.normalized()
		# camera relative movement: rig yaw is roughly the character yaw
		var dir := Vector3(move.x, 0, move.y).rotated(Vector3.UP, rotation.y)
		var sp := run_speed if running else walk_speed
		velocity.x = dir.x * sp
		velocity.z = dir.z * sp
		var target_yaw := atan2(-dir.x, -dir.z)
		rotation.y = lerp_angle(rotation.y, target_yaw, 1.0 - exp(-10.0 * delta))
		_phase += delta * (10.0 if running else 7.0)
		var swing := sin(_phase) * (0.75 if running else 0.5)
		if _legs.size() == 2:
			_legs[0].rotation.x = swing
			_legs[1].rotation.x = -swing
		if _arms.size() == 2:
			_arms[0].rotation.x = -swing * 0.8
			_arms[1].rotation.x = swing * 0.8
	else:
		velocity.x = move_toward(velocity.x, 0.0, delta * 30.0)
		velocity.z = move_toward(velocity.z, 0.0, delta * 30.0)
		for l in _legs:
			l.rotation.x = lerpf(l.rotation.x, 0.0, 1.0 - exp(-8.0 * delta))
		for a in _arms:
			a.rotation.x = lerpf(a.rotation.x, 0.0, 1.0 - exp(-8.0 * delta))
	if not is_on_floor():
		velocity.y -= _gravity * delta
	else:
		velocity.y = -0.5
	move_and_slide()
