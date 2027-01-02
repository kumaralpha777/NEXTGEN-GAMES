class_name ShadowPassenger
extends Node3D
## The Shadow Passenger: a silent figure that appears in dark places, watches
## the player, and is gone when approached. Pure psychological horror.

var game = null
var player = null
var active := false
var timer := 0.0
var lifetime := 7.0
var vanish_distance := 2.7
var visual: Node3D
var shape_body: StaticBody3D
var _whisper_t := 1.2
var _spawn_scale := 0.0
var _yaw := 0.0


func _ready() -> void:
	visible = false
	visual = Node3D.new()
	add_child(visual)
	var shadow := _mat(Color(0.015, 0.015, 0.02), 0.95)
	var pale := _mat(Color(0.78, 0.78, 0.74), 0.6, 0.0, Color(0.5, 0.52, 0.55), 0.6)
	var dark := _mat(Color(0.0, 0.0, 0.005), 0.95)
	var body := CylinderMesh.new()
	body.top_radius = 0.18
	body.bottom_radius = 0.34
	body.height = 1.5
	body.radial_segments = 9
	_mesh(body, shadow, Vector3(0, 1.0, 0))
	var shoulders := BoxMesh.new()
	shoulders.size = Vector3(0.52, 0.16, 0.26)
	_mesh(shoulders, shadow, Vector3(0, 1.72, 0))
	var head_m := SphereMesh.new()
	head_m.radius = 0.15
	head_m.height = 0.32
	_mesh(head_m, pale, Vector3(0, 1.86, 0))
	var eye_m := SphereMesh.new()
	eye_m.radius = 0.028
	eye_m.height = 0.07
	eye_m.radial_segments = 6
	eye_m.rings = 3
	_mesh(eye_m, dark, Vector3(-0.055, 1.88, -0.13))
	_mesh(eye_m, dark, Vector3(0.055, 1.88, -0.13))
	# a faint smear of light where a mouth should be
	var mouth := BoxMesh.new()
	mouth.size = Vector3(0.09, 0.012, 0.02)
	_mesh(mouth, dark, Vector3(0, 1.8, -0.145))
	for sx in [-1.0, 1.0]:
		var arm := CylinderMesh.new()
		arm.top_radius = 0.05
		arm.bottom_radius = 0.035
		arm.height = 1.1
		arm.radial_segments = 7
		_mesh(arm, shadow, Vector3(0.3 * sx, 1.15, 0), Vector3(0, 0, 0.1 * sx))


func _mat(color: Color, rough: float, metallic: float = 0.0, emission: Color = Color.BLACK, energy: float = 0.0) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.albedo_color = color
	m.roughness = rough
	m.metallic = metallic
	if energy > 0.0:
		m.emission_enabled = true
		m.emission = emission
		m.emission_energy_multiplier = energy
	return m


func _mesh(mesh: Mesh, mat: Material, pos: Vector3, rot: Vector3 = Vector3.ZERO) -> void:
	var mi := MeshInstance3D.new()
	mi.mesh = mesh
	mi.material_override = mat
	mi.position = pos
	mi.rotation = rot
	visual.add_child(mi)


func appear_at(pos: Vector3, face_yaw: float, game_ref, player_ref) -> void:
	game = game_ref
	player = player_ref
	global_position = Vector3(pos.x, 0.02, pos.z)
	_yaw = face_yaw
	rotation.y = _yaw
	active = true
	visible = true
	timer = 0.0
	_whisper_t = 0.9
	_spawn_scale = 0.05
	scale = Vector3(0.05, 0.05, 0.05)
	AudioManager.sfx3d("shadow_sting", global_position, 0.0, 1.0, 30.0)
	var tw := create_tween()
	tw.tween_property(self, "scale", Vector3.ONE, 0.35).set_trans(Tween.TRANS_SINE).set_ease(Tween.EASE_OUT)


func _process(delta: float) -> void:
	if not active or player == null:
		return
	timer += delta
	# always face the player, head tilted slightly
	var to: Vector3 = player.get_head_pos() - (global_position + Vector3(0, 1.86, 0))
	if Vector2(to.x, to.z).length() > 0.05:
		var want := atan2(-to.x, -to.z)
		rotation.y = lerp_angle(rotation.y, want, clampf(delta * 5.0, 0.0, 1.0))
	visual.rotation.z = sin(timer * 2.3) * 0.035
	_whisper_t -= delta
	if _whisper_t <= 0.0:
		_whisper_t = randf_range(1.6, 2.6)
		AudioManager.sfx3d("whisper_%d" % (1 if randf() < 0.5 else 2), global_position + Vector3(0, 1.4, 0), -3.0, randf_range(0.9, 1.1), 16.0)
	var d: float = Vector2(player.global_position.x - global_position.x, player.global_position.z - global_position.z).length()
	if d < vanish_distance or timer > lifetime or player.hidden:
		vanish()


func vanish() -> void:
	if not active:
		return
	active = false
	visible = false
	AudioManager.sfx("whisper_2", -4.0, 0.8)
	if game != null:
		game.on_shadow_vanished(self)
