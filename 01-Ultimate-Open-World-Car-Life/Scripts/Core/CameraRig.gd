class_name CameraRig
extends Node3D
## Camera system: chase far/near, hood / cockpit, top-down and menu orbit.
## Uses a SpringArm3D so the camera never clips into buildings.

enum Mode { CHASE_FAR, CHASE_NEAR, HOOD, TOP, ORBIT }

const MODE_NAMES := ["Chase", "Close", "Hood", "Top"]

var mode: int = Mode.CHASE_FAR
var target: Node3D = null
var camera: Camera3D
var arm: SpringArm3D
var _yaw := 0.0
var _pos := Vector3.ZERO
var _dist := 8.5
var _height := 3.0
var _pitch := 0.26
var _snap := true
var orbit_angle := 0.0
var orbit_center := Vector3.ZERO
var orbit_radius := 8.5
var orbit_height := 2.4
var orbit_speed := 0.22
var orbit_look_height := 0.8


func _ready() -> void:
	arm = SpringArm3D.new()
	arm.name = "SpringArm"
	var sphere := SphereShape3D.new()
	sphere.radius = 0.32
	arm.shape = sphere
	arm.collision_mask = 1
	arm.margin = 0.25
	arm.spring_length = 8.5
	add_child(arm)
	camera = Camera3D.new()
	camera.name = "Camera"
	camera.fov = 70.0
	camera.near = 0.08
	camera.far = 1400.0
	camera.current = true
	arm.add_child(camera)


func set_target(t: Node3D) -> void:
	target = t
	_snap = true


func set_orbit_mode(center: Vector3, radius: float = 8.5, height: float = 2.4, speed: float = 0.22) -> void:
	mode = Mode.ORBIT
	orbit_center = center
	orbit_radius = radius
	orbit_height = height
	orbit_speed = speed
	target = null


func set_mode(m: int) -> void:
	mode = m
	_snap = true


func cycle_mode() -> int:
	var order := [Mode.CHASE_FAR, Mode.CHASE_NEAR, Mode.HOOD, Mode.TOP]
	var idx := order.find(mode)
	mode = order[(idx + 1) % order.size()]
	_snap = true
	return mode


func mode_name() -> String:
	if mode == Mode.ORBIT:
		return "Orbit"
	return MODE_NAMES[clampi(mode, 0, MODE_NAMES.size() - 1)]


func _process(delta: float) -> void:
	camera.fov = float(GameData.setting("fov"))
	if mode == Mode.ORBIT:
		orbit_angle += orbit_speed * delta
		var osp := orbit_center + Vector3(sin(orbit_angle) * orbit_radius, orbit_height, cos(orbit_angle) * orbit_radius)
		global_position = osp
		look_at(orbit_center + Vector3(0, orbit_look_height, 0), Vector3.UP)
		arm.position = Vector3.ZERO
		arm.rotation = Vector3.ZERO
		arm.spring_length = 0.02
		return
	if target == null or not is_instance_valid(target):
		return
	var dist_mult := float(GameData.setting("camera_dist"))
	var height_mult := float(GameData.setting("camera_height"))
	var t_dist := 8.5 * dist_mult
	var t_height := 3.0 * height_mult
	var t_pitch := 0.26
	var t_offset_z := 0.0
	var follow_speed := 7.0
	match mode:
		Mode.CHASE_FAR:
			t_dist = 8.5 * dist_mult
			t_height = 3.0 * height_mult
			t_pitch = 0.26
		Mode.CHASE_NEAR:
			t_dist = 5.6 * dist_mult
			t_height = 2.05 * height_mult
			t_pitch = 0.2
		Mode.HOOD:
			var h: float = 1.32
			if "spec" in target and target.spec is Dictionary and not target.spec.is_empty():
				h = float(target.spec.clearance) + (float(target.spec.height) - float(target.spec.clearance)) * 0.62
			t_dist = 0.02
			t_height = h
			t_pitch = 0.015
			t_offset_z = -0.25
			follow_speed = 14.0
		Mode.TOP:
			t_dist = 7.5 * dist_mult
			t_height = 15.0 * height_mult
			t_pitch = 1.05
	var k := 1.0 - exp(-8.0 * delta)
	if _snap:
		_dist = t_dist
		_height = t_height
		_pitch = t_pitch
		_yaw = target.rotation.y
		_pos = target.global_position
		_snap = false
	else:
		_dist = lerpf(_dist, t_dist, k)
		_height = lerpf(_height, t_height, k)
		_pitch = lerpf(_pitch, t_pitch, k)
		_yaw = lerp_angle(_yaw, target.rotation.y, 1.0 - exp(-follow_speed * delta))
		_pos = _pos.lerp(target.global_position, 1.0 - exp(-16.0 * delta))
	global_position = _pos
	rotation.y = _yaw
	arm.position = Vector3(0.0, _height, t_offset_z)
	arm.rotation.x = -_pitch
	arm.spring_length = _dist
