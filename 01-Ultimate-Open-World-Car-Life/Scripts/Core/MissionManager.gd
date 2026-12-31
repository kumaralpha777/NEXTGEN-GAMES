class_name MissionManager
extends Node3D
## Mission state machine: checkpoint routes, parking, speed hold, free driving.
## Shows a floating beacon at the active target.

signal mission_started(def: Dictionary)
signal mission_completed(def: Dictionary, elapsed: float, payout: int, first: bool)
signal mission_failed(def: Dictionary, reason: String)
signal checkpoint_reached(index: int, total: int)

var current: Dictionary = {}
var active := false
var elapsed := 0.0
var cp_index := 0
var hold := 0.0
var stop_timer := 0.0
var marker: Node3D
var beam: MeshInstance3D
var ring: MeshInstance3D
var light: OmniLight3D
var target: Vector3 = Vector3.ZERO
var has_target := false
var _pulse := 0.0


func _ready() -> void:
	marker = Node3D.new()
	marker.name = "MissionMarker"
	marker.visible = false
	add_child(marker)
	var cyl := CylinderMesh.new()
	cyl.top_radius = 0.9
	cyl.bottom_radius = 1.4
	cyl.height = 26.0
	cyl.radial_segments = 12
	cyl.rings = 1
	cyl.cap_top = false
	cyl.cap_bottom = false
	var bm := StandardMaterial3D.new()
	bm.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	bm.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	bm.albedo_color = Color(0.15, 0.85, 1.0, 0.28)
	bm.cull_mode = BaseMaterial3D.CULL_DISABLED
	bm.no_depth_test = false
	cyl.material = bm
	beam = MeshInstance3D.new()
	beam.mesh = cyl
	beam.position.y = 13.0
	beam.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	marker.add_child(beam)
	var disc := CylinderMesh.new()
	disc.top_radius = 1.0
	disc.bottom_radius = 1.0
	disc.height = 0.08
	disc.radial_segments = 20
	var rm := StandardMaterial3D.new()
	rm.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	rm.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	rm.albedo_color = Color(1.0, 0.62, 0.12, 0.75)
	rm.cull_mode = BaseMaterial3D.CULL_DISABLED
	disc.material = rm
	ring = MeshInstance3D.new()
	ring.mesh = disc
	ring.position.y = 0.09
	ring.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	marker.add_child(ring)
	light = OmniLight3D.new()
	light.light_color = Color(1.0, 0.65, 0.2)
	light.light_energy = 1.6
	light.omni_range = 12.0
	light.position.y = 2.0
	light.shadow_enabled = false
	marker.add_child(light)


func _process(delta: float) -> void:
	if marker != null and marker.visible:
		_pulse += delta
		var s: float = 1.0 + 0.08 * sin(_pulse * 4.0)
		ring.scale = Vector3(s, 1.0, s)
		beam.rotation.y += delta * 0.6


func checkpoint_pos(entry: Array) -> Vector3:
	var x: float = float(entry[0])
	var z: float = float(entry[1])
	var y := 0.0
	if z < WorldLayout.MT_Z_MAX - 2.0 and x > WorldLayout.MT_X_MIN and x < WorldLayout.MT_X_MAX:
		y = WorldLayout.mountain_height(x, z)
	return Vector3(x, y, z)


func start(def: Dictionary, _car: Node = null) -> void:
	current = def
	active = true
	elapsed = 0.0
	cp_index = 0
	hold = 0.0
	stop_timer = 0.0
	has_target = false
	marker.visible = false
	var cps: Array = def.get("checkpoints", [])
	if def.type == "checkpoints" and cps.size() > 0:
		_set_target(checkpoint_pos(cps[0]), float(def.get("radius", 6.0)))
	elif def.type == "speed_hold":
		has_target = false
	mission_started.emit(def)


func stop() -> void:
	active = false
	current = {}
	has_target = false
	marker.visible = false


func _set_target(pos: Vector3, radius: float) -> void:
	target = pos
	has_target = true
	marker.global_position = pos
	marker.visible = true
	ring.scale = Vector3(radius, 1.0, radius)
	target_radius = radius


var target_radius := 6.0


func update(delta: float, car: PlayerCar) -> void:
	if not active or current.is_empty():
		return
	if current.type == "free":
		return
	elapsed += delta
	var limit: float = float(current.get("time", 0.0))
	if limit > 0.0 and elapsed > limit:
		_fail("Out of time")
		return
	match current.type:
		"checkpoints":
			_update_checkpoints(delta, car)
		"speed_hold":
			_update_speed(delta, car)


func _update_checkpoints(delta: float, car: PlayerCar) -> void:
	var cps: Array = current.checkpoints
	if cp_index >= cps.size():
		return
	var entry: Array = cps[cp_index]
	var tp: Vector3 = checkpoint_pos(entry)
	var want_stop: bool = entry.size() > 2 and bool(entry[2])
	var dxz := Vector2(car.global_position.x - tp.x, car.global_position.z - tp.z).length()
	var dy := absf(car.global_position.y - tp.y)
	if dxz < target_radius and dy < 7.0:
		if want_stop:
			var planar: float = Vector2(car.linear_velocity.x, car.linear_velocity.z).length()
			if absf(car.speed_kmh) < 2.0 or planar < 0.7:
				stop_timer += delta
				if stop_timer >= 1.2:
					_advance()
			else:
				stop_timer = 0.0
		else:
			_advance()
	else:
		stop_timer = 0.0


func _advance() -> void:
	stop_timer = 0.0
	cp_index += 1
	checkpoint_reached.emit(cp_index, current.checkpoints.size())
	var cps: Array = current.checkpoints
	if cp_index >= cps.size():
		_complete()
	else:
		_set_target(checkpoint_pos(cps[cp_index]), float(current.get("radius", 6.0)))


func _update_speed(delta: float, car: PlayerCar) -> void:
	var need: float = float(current.get("speed_target", 100.0))
	var hold_need: float = float(current.get("hold_time", 10.0))
	if car.speed_kmh >= need:
		hold += delta
	else:
		hold = maxf(0.0, hold - delta * 1.5)
	if hold >= hold_need:
		_complete()


func _complete() -> void:
	var def := current
	var first: bool = not GameData.mission_completed(def.id)
	var reward: int = int(def.get("reward", 0))
	var payout: int = reward if first else int(round(reward * 0.35))
	active = false
	has_target = false
	marker.visible = false
	if reward > 0:
		GameData.complete_mission(def.id, reward, elapsed)
	mission_completed.emit(def, elapsed, payout, first)
	current = {}


func _fail(reason: String) -> void:
	var def := current
	active = false
	has_target = false
	marker.visible = false
	mission_failed.emit(def, reason)
	current = {}


func objective_text(car: PlayerCar) -> String:
	if not active or current.is_empty():
		return "Free roam"
	var def := current
	match def.type:
		"checkpoints":
			var cps: Array = def.checkpoints
			if cp_index >= cps.size():
				return "Finish!"
			var entry: Array = cps[cp_index]
			var tp := checkpoint_pos(entry)
			var d := int(round(Vector3(car.global_position.x - tp.x, 0, car.global_position.z - tp.z).length()))
			var want_stop: bool = entry.size() > 2 and bool(entry[2])
			if want_stop:
				return "Park in the zone and stop (%d m)" % d
			return "Checkpoint %d/%d  -  %d m" % [cp_index + 1, cps.size(), d]
		"speed_hold":
			return "Hold %d+ km/h for %d s  (%d / %d s)" % [int(def.speed_target), int(def.hold_time), int(hold), int(def.hold_time)]
		_:
			return "Free roam"


func progress_ratio() -> float:
	if not active or current.is_empty():
		return 0.0
	match current.type:
		"checkpoints":
			var cps: Array = current.checkpoints
			return float(cp_index) / float(maxi(1, cps.size()))
		"speed_hold":
			return clampf(hold / maxf(0.1, float(current.hold_time)), 0.0, 1.0)
	return 0.0


func distance_to_target(from: Vector3) -> float:
	if not has_target:
		return -1.0
	return Vector2(from.x - target.x, from.z - target.z).length()
