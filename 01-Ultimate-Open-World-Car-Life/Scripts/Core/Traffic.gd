class_name Traffic
extends Node3D
## Moving traffic, traffic light controller and pedestrians.

const LANE_HALF := 402.0
const LANE_LEN := 804.0
const STATE_GREEN_EW := 0
const STATE_YELLOW_EW := 1
const STATE_GREEN_NS := 2
const STATE_YELLOW_NS := 3
const STATE_DURATION := [9.0, 2.4, 9.0, 2.4]

var world: World
var player: Node3D = null
var lanes: Array = []
var cars: Array = []
var signals: Array = []
var peds: Array = []
var _rng := RandomNumberGenerator.new()
var _ped_mat_cache: Dictionary = {}
var enabled := true
var ai_count := 14
var ped_count := 12


func setup(w: World) -> void:
	world = w
	_rng.seed = 20261230
	_init_signals()
	_init_lanes()
	_init_cars()
	_init_peds()
	_apply_signal_colors()


func _init_signals() -> void:
	signals.clear()
	for i in WorldLayout.signal_count():
		var ix := i % (2 * WorldLayout.SIGNAL_RANGE + 1) - WorldLayout.SIGNAL_RANGE
		var iz := i / (2 * WorldLayout.SIGNAL_RANGE + 1) - WorldLayout.SIGNAL_RANGE
		signals.append({"state": STATE_GREEN_EW, "t": -fposmod(float(ix * 2 + iz * 3), 10.0)})


func _init_lanes() -> void:
	lanes.clear()
	for k in range(-4, 5):
		var line := float(k) * WorldLayout.GRID_STEP
		# horizontal road z = line
		lanes.append({"a": Vector3(-LANE_HALF, 0, line + WorldLayout.LANE), "dir": Vector3(1, 0, 0), "yaw": -PI / 2.0, "horizontal": true, "line": line})
		lanes.append({"a": Vector3(LANE_HALF, 0, line - WorldLayout.LANE), "dir": Vector3(-1, 0, 0), "yaw": PI / 2.0, "horizontal": true, "line": line})
		# vertical road x = line
		lanes.append({"a": Vector3(line - WorldLayout.LANE, 0, -LANE_HALF), "dir": Vector3(0, 0, 1), "yaw": PI, "horizontal": false, "line": line})
		lanes.append({"a": Vector3(line + WorldLayout.LANE, 0, LANE_HALF), "dir": Vector3(0, 0, -1), "yaw": 0.0, "horizontal": false, "line": line})


func _init_cars() -> void:
	var pool := ["compact", "sedan", "suv", "hatch", "pickup", "offroad", "sedan", "hatch"]
	for i in ai_count:
		var spec: Dictionary = CarCatalog.get_car(pool[i % pool.size()]).duplicate()
		# vary paint colors a little
		var base: Color = spec.color
		spec.color = base.lerp(Color(_rng.randf(), _rng.randf(), _rng.randf()), 0.35)
		var body := AnimatableBody3D.new()
		body.name = "AICar%d" % i
		body.sync_to_physics = false
		body.collision_layer = 2
		body.collision_mask = 0
		var cs := CollisionShape3D.new()
		var shape := BoxShape3D.new()
		shape.size = Vector3(float(spec.width) * 0.9, float(spec.height) * 0.85, float(spec.length) * 0.95)
		cs.shape = shape
		cs.position = Vector3(0, float(spec.height) * 0.45, 0)
		body.add_child(cs)
		var vis := CarKit.build_visual(spec, false, true)
		body.add_child(vis.node)
		add_child(body)
		var li: int = (i * 7 + 3) % lanes.size()
		var lane: Dictionary = lanes[li]
		cars.append({
			"body": body, "lane": li, "s": _rng.randf_range(20.0, LANE_LEN - 20.0),
			"speed": _rng.randf_range(10.5, 15.5), "cur": 0.0, "half": float(spec.length) * 0.5, "spec": spec
		})


func _mat(key: String) -> StandardMaterial3D:
	var cols := {"pants": Color(0.16, 0.18, 0.26), "shirt": Color(0.75, 0.3, 0.26), "skin": Color(0.86, 0.68, 0.55), "cap": Color(0.9, 0.9, 0.9)}
	var m := StandardMaterial3D.new()
	m.albedo_color = cols.get(key, Color.WHITE)
	m.roughness = 0.85
	return m


func _build_ped_mesh() -> Dictionary:
	var b := MeshKit.Builder.new()
	# legs
	b.box("pants", -0.19, 0.0, -0.1, -0.03, 0.82, 0.1, 1.0, 1.0, "pants")
	b.box("pants", 0.03, 0.0, -0.1, 0.19, 0.82, 0.1, 1.0, 1.0, "pants")
	# torso
	b.box("shirt", -0.23, 0.80, -0.13, 0.23, 1.46, 0.13, 1.0, 1.0, "shirt")
	# arms
	b.box("shirt", -0.34, 0.86, -0.08, -0.23, 1.42, 0.08, 1.0, 1.0, "shirt")
	b.box("shirt", 0.23, 0.86, -0.08, 0.34, 1.42, 0.08, 1.0, 1.0, "shirt")
	# head
	b.ellipsoid("skin", Vector3(0, 1.63, 0), 0.15, 0.17, 0.15, 8, 4)
	# cap
	b.box("cap", -0.15, 1.74, -0.15, 0.15, 1.82, 0.15, 1.0, 1.0, "cap")
	b.box("cap", -0.13, 1.73, -0.28, 0.13, 1.76, -0.14, 1.0, 1.0, "cap")
	return b.build()


func _init_peds() -> void:
	var meshes := _build_ped_mesh()
	var mats := {}
	for key in ["pants", "shirt", "skin", "cap"]:
		mats[key] = _mat(key)
	for i in ped_count:
		var root := Node3D.new()
		root.name = "Ped%d" % i
		# randomize shirt / pants colours per pedestrian
		for key in ["pants", "shirt", "cap"]:
			var mm: StandardMaterial3D = mats[key].duplicate()
			mm.albedo_color = Color(_rng.randf_range(0.1, 0.9), _rng.randf_range(0.1, 0.9), _rng.randf_range(0.1, 0.9))
			var mi := MeshInstance3D.new()
			mi.mesh = meshes[key]
			mi.material_override = mm
			mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
			root.add_child(mi)
		var mi_skin := MeshInstance3D.new()
		mi_skin.mesh = meshes["skin"]
		mi_skin.material_override = mats["skin"]
		mi_skin.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		root.add_child(mi_skin)
		add_child(root)
		var axis_z := _rng.randf() < 0.5
		var line := float(_rng.randi_range(-3, 3)) * 100.0
		var side := 1.0 if _rng.randf() < 0.5 else -1.0
		var offset := line + side * 7.5
		peds.append({
			"node": root, "axis_z": axis_z, "offset": offset,
			"s": _rng.randf_range(-380.0, 380.0), "dir": 1.0 if _rng.randf() < 0.5 else -1.0,
			"speed": _rng.randf_range(1.1, 1.7), "phase": _rng.randf() * TAU
		})
		_place_ped(peds[i], 0.0)


func _place_ped(p: Dictionary, delta: float) -> void:
	p.s += p.dir * p.speed * delta
	if p.s > 388.0:
		p.s = -388.0
	elif p.s < -388.0:
		p.s = 388.0
	p.phase += delta * 7.0
	var n: Node3D = p.node
	if p.axis_z:
		n.position = Vector3(p.offset, 0.03 + absf(sin(p.phase)) * 0.035, p.s)
		n.rotation.y = 0.0 if p.dir > 0.0 else PI
	else:
		n.position = Vector3(p.s, 0.03 + absf(sin(p.phase)) * 0.035, p.offset)
		n.rotation.y = PI / 2.0 if p.dir > 0.0 else -PI / 2.0


func signal_state(ix: int, iz: int) -> int:
	if abs(ix) > WorldLayout.SIGNAL_RANGE or abs(iz) > WorldLayout.SIGNAL_RANGE:
		return STATE_GREEN_EW
	return int(signals[WorldLayout.signal_index(ix, iz)].state)


## True when vehicles on this axis may cross the signalized intersection.
func signal_allows(ix: int, iz: int, horizontal: bool) -> bool:
	var st := signal_state(ix, iz)
	if horizontal:
		return st == STATE_GREEN_EW
	return st == STATE_GREEN_NS


func _apply_signal_colors() -> void:
	if world == null:
		return
	for i in signals.size():
		var st: int = int(signals[i].state)
		match st:
			STATE_GREEN_EW: world.set_signal_state(i, 2, 0)
			STATE_YELLOW_EW: world.set_signal_state(i, 1, 0)
			STATE_GREEN_NS: world.set_signal_state(i, 0, 2)
			_: world.set_signal_state(i, 0, 1)


func _physics_process(delta: float) -> void:
	if not enabled or world == null:
		return
	# --- traffic lights ---
	var changed := false
	for s in signals:
		s.t += delta
		if s.t >= float(STATE_DURATION[int(s.state)]):
			s.t = 0.0
			s.state = (int(s.state) + 1) % 4
			changed = true
	if changed:
		_apply_signal_colors()
	# --- AI cars ---
	for i in cars.size():
		var c: Dictionary = cars[i]
		var lane: Dictionary = lanes[int(c.lane)]
		var pos: Vector3 = lane.a + lane.dir * float(c.s)
		var desired: float = float(c.speed)
		# follow other cars in the same lane
		for j in cars.size():
			if j == i:
				continue
			var o: Dictionary = cars[j]
			if int(o.lane) != int(c.lane):
				continue
			var gap: float = float(o.s) - float(c.s)
			if gap > 0.0 and gap < 18.0:
				desired = minf(desired, maxf(0.0, float(o.cur) * 0.9 * (gap - 6.0) / 10.0))
		# react to the player's car if it is in this lane
		if player != null and is_instance_valid(player):
			var rel: Vector3 = player.global_position - lane.a
			var along: float = rel.x * lane.dir.x + rel.z * lane.dir.z
			var lateral: float = absf(rel.x * -lane.dir.z + rel.z * lane.dir.x)
			var gap_p: float = along - float(c.s)
			if gap_p > -1.0 and gap_p < 16.0 and lateral < 2.6:
				desired = minf(desired, maxf(0.0, (gap_p - 6.5) * 0.9))
		# traffic lights
		if lane.horizontal:
			var nxt: float
			if lane.dir.x > 0.0:
				nxt = ceilf((pos.x + 7.0) / 100.0) * 100.0
				var dist_l: float = nxt - pos.x
				if dist_l < 24.0:
					var ix := int(roundf(nxt / 100.0))
					var iz := int(roundf(lane.line / 100.0))
					if not signal_allows(ix, iz, true):
						desired = minf(desired, maxf(0.0, (dist_l - 8.5) * 0.7))
			else:
				nxt = floorf((pos.x - 7.0) / 100.0) * 100.0
				var dist_l: float = pos.x - nxt
				if dist_l < 24.0:
					var ix := int(roundf(nxt / 100.0))
					var iz := int(roundf(lane.line / 100.0))
					if not signal_allows(ix, iz, true):
						desired = minf(desired, maxf(0.0, (dist_l - 8.5) * 0.7))
		else:
			var nxt2: float
			if lane.dir.z > 0.0:
				nxt2 = ceilf((pos.z + 7.0) / 100.0) * 100.0
				var dist_l2: float = nxt2 - pos.z
				if dist_l2 < 24.0:
					var ix2 := int(roundf(lane.line / 100.0))
					var iz2 := int(roundf(nxt2 / 100.0))
					if not signal_allows(ix2, iz2, false):
						desired = minf(desired, maxf(0.0, (dist_l2 - 8.5) * 0.7))
			else:
				nxt2 = floorf((pos.z - 7.0) / 100.0) * 100.0
				var dist_l2: float = pos.z - nxt2
				if dist_l2 < 24.0:
					var ix2 := int(roundf(lane.line / 100.0))
					var iz2 := int(roundf(nxt2 / 100.0))
					if not signal_allows(ix2, iz2, false):
						desired = minf(desired, maxf(0.0, (dist_l2 - 8.5) * 0.7))
		var cur: float = float(c.cur)
		if desired > cur:
			cur = move_toward(cur, desired, delta * 3.5)
		else:
			cur = move_toward(cur, desired, delta * 9.0)
		c.cur = cur
		c.s = float(c.s) + cur * delta
		if float(c.s) > LANE_LEN:
			c.s = 0.0
			# do not wrap onto another car
			var tries := 0
			while _lane_occupied(int(c.lane), float(c.s), 14.0, i) and tries < 20:
				c.s = float(c.s) + 6.0
				tries += 1
		var body: AnimatableBody3D = c.body
		body.global_position = lane.a + lane.dir * float(c.s)
		body.global_rotation = Vector3(0, float(lane.yaw), 0)
	# --- pedestrians ---
	for p in peds:
		_place_ped(p, delta)


func _lane_occupied(lane_i: int, s: float, dist: float, skip: int) -> bool:
	for j in cars.size():
		if j == skip:
			continue
		var o: Dictionary = cars[j]
		if int(o.lane) == lane_i and absf(float(o.s) - s) < dist:
			return true
	return false


func count_cars_near(pos: Vector3, radius: float) -> int:
	var n := 0
	for c in cars:
		var b: AnimatableBody3D = c.body
		if b.global_position.distance_to(pos) < radius:
			n += 1
	return n
