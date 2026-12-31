class_name WorldLayout
extends RefCounted
## Shared world layout knowledge: city grid, highway, river, village, mountain road
## and mission definitions. Used by world generation, traffic, missions and minimap.

# --- City grid ---------------------------------------------------------------
const GRID_STEP := 100.0
const GRID_MIN := -400.0
const GRID_MAX := 400.0
const ROAD_HALF := 6.0
const LANE := 2.7
const SIDEWALK := 3.0
const BLOCK_MARGIN := 9.0 # ROAD_HALF + SIDEWALK
const BLOCK_SIZE := 82.0
const BLOCKS := 8

# --- Highway ring ------------------------------------------------------------
const HW_WEST := -500.0
const HW_EAST := 580.0
const HW_NORTH := -500.0
const HW_SOUTH := 500.0
const HW_RADIUS := 70.0
const HW_HALF := 11.0
const HW_LANE := 5.0

# --- River -------------------------------------------------------------------
const RIVER_X0 := 487.0
const RIVER_X1 := 543.0
const RIVER_Z0 := -520.0
const RIVER_Z1 := 900.0
const WATER_Y := -1.7

# --- Village (east of the river, south of highway) ---------------------------
const VIL_MAIN_Z := 0.0
const VIL_ROADS_X := [650.0, 730.0]
const VIL_ROADS_Z := [-120.0, 130.0, 260.0]
const VIL_HALF := 4.0

# --- World bounds ------------------------------------------------------------
const WORLD_EXTENT := 860.0
const GROUND_TOP := 0.0

# --- Special blocks ----------------------------------------------------------
const SPECIAL_BLOCKS := {
	"1,5": "garage",
	"0,3": "fuel",
	"7,4": "fuel",
	"3,7": "fuel",
	"1,2": "park",
	"6,5": "park",
	"2,6": "park",
	"5,1": "parking",
	"0,1": "parking",
	"7,6": "parking",
	"6,0": "construction",
	"4,1": "construction",
	"0,5": "construction",
}

# --- Garage / showcase -------------------------------------------------------
const GARAGE_BLOCK := Vector2i(1, 5)
const SHOWCASE_POS := Vector3(-250.0, 0.0, 170.0)

# --- Mountain terrain --------------------------------------------------------
const MT_X_MIN := -720.0
const MT_X_MAX := 720.0
const MT_Z_MIN := -813.0
const MT_Z_MAX := -525.0
const MT_CELL := 8.0
const MT_VIEWPOINT := Vector3(-450.0, 70.0, -800.0)

# --- Signalized intersections (grid indices -2..2) ---------------------------
const SIGNAL_RANGE := 2


static func block_type(bi: int, bj: int) -> String:
	var key := "%d,%d" % [bi, bj]
	if SPECIAL_BLOCKS.has(key):
		return SPECIAL_BLOCKS[key]
	var inner_x := bi >= 2 and bi <= 5
	var inner_z := bj >= 2 and bj <= 5
	if inner_x and inner_z:
		return "downtown"
	if bi >= 1 and bi <= 6 and bj >= 1 and bj <= 6:
		return "commercial"
	if (bi == 0 or bi == 7) and (bj == 0 or bj == 7):
		return "residential"
	if bi == 0 or bi == 7 or bj == 0 or bj == 7:
		return "residential"
	return "commercial"


static func block_center(bi: int, bj: int) -> Vector2:
	return Vector2(-350.0 + bi * GRID_STEP, -350.0 + bj * GRID_STEP)


static func block_rect(bi: int, bj: int) -> Rect2:
	var c := block_center(bi, bj)
	return Rect2(c.x - BLOCK_SIZE * 0.5, c.y - BLOCK_SIZE * 0.5, BLOCK_SIZE, BLOCK_SIZE)


static func is_grid_index_signalized(ix: int, iz: int) -> bool:
	return abs(ix) <= SIGNAL_RANGE and abs(iz) <= SIGNAL_RANGE


static func signal_index(ix: int, iz: int) -> int:
	var r := SIGNAL_RANGE
	return (iz + r) * (2 * r + 1) + (ix + r)


static func signal_count() -> int:
	return (2 * SIGNAL_RANGE + 1) * (2 * SIGNAL_RANGE + 1)


# --- Mountain road -----------------------------------------------------------
static func mountain_road_point(u: float) -> Vector3:
	var x := -300.0 + 150.0 * sin(u * PI * 1.5) * u
	var z := -505.0 - 295.0 * u
	var y := 70.0 * smoothstep(0.0, 1.0, u)
	return Vector3(x, y, z)


static func mountain_height(x: float, z: float) -> float:
	if z > MT_Z_MAX:
		return 0.0
	var t := clampf((MT_Z_MAX - z) / 270.0, 0.0, 1.0)
	var base := 95.0 * t * t
	var hills := (sin(x * 0.012 + 1.3) * cos(z * 0.011) * 0.5 + 0.5) * 20.0 * t
	hills += sin(x * 0.035 + 0.5) * cos(z * 0.03) * 4.0 * t
	var h := base + hills
	# Carve the mountain road into the terrain.
	var best_d2 := 1.0e12
	var best_y := 0.0
	for i in 41:
		var u := float(i) / 40.0
		var p := mountain_road_point(u)
		var dx := x - p.x
		var dz := z - p.z
		var d2 := dx * dx + dz * dz
		if d2 < best_d2:
			best_d2 = d2
			best_y = p.y
	var d := sqrt(best_d2)
	if d < 32.0:
		var k := smoothstep(32.0, 11.0, d)
		h = lerpf(h, best_y, k)
	return h


# --- Highway path ------------------------------------------------------------
static func highway_path(step: float = 3.0) -> PackedVector3Array:
	var pts := PackedVector3Array()
	var x0 := HW_WEST
	var x1 := HW_EAST
	var z0 := HW_NORTH
	var z1 := HW_SOUTH
	var r := HW_RADIUS
	# Start at west straight (going north from south-west corner up to north-west corner)
	_strip_line(pts, Vector3(x0, 0, z1 - r), Vector3(x0, 0, z0 + r), step)
	_strip_arc(pts, Vector2(x0 + r, z0 + r), r, PI, PI * 1.5, step)
	_strip_line(pts, Vector3(x0 + r, 0, z0), Vector3(x1 - r, 0, z0), step)
	_strip_arc(pts, Vector2(x1 - r, z0 + r), r, PI * 1.5, TAU, step)
	_strip_line(pts, Vector3(x1, 0, z0 + r), Vector3(x1, 0, z1 - r), step)
	_strip_arc(pts, Vector2(x1 - r, z1 - r), r, 0.0, PI * 0.5, step)
	_strip_line(pts, Vector3(x1 - r, 0, z1), Vector3(x0 + r, 0, z1), step)
	_strip_arc(pts, Vector2(x0 + r, z1 - r), r, PI * 0.5, PI, step)
	pts.append(pts[0])
	return pts


static func _strip_line(pts: PackedVector3Array, a: Vector3, b: Vector3, step: float) -> void:
	var d := a.distance_to(b)
	var n := maxi(1, int(ceil(d / step)))
	for i in n:
		pts.append(a.lerp(b, float(i) / float(n)))


static func _strip_arc(pts: PackedVector3Array, center: Vector2, r: float, a0: float, a1: float, step: float) -> void:
	var arc_len := absf(a1 - a0) * r
	var n := maxi(2, int(ceil(arc_len / step)))
	for i in range(1, n + 1):
		var a := lerpf(a0, a1, float(i) / float(n))
		pts.append(Vector3(center.x + cos(a) * r, 0.0, center.y + sin(a) * r))


# --- Missions ----------------------------------------------------------------
## Checkpoint entry: [x, z, must_stop(bool, optional)]
static func missions() -> Array:
	return [
		{
			"id": "free", "title": "Free Driving", "cat": "Cruise", "type": "free",
			"desc": "Explore the open world. No timer, no limits.",
			"reward": 0, "time": 0.0, "radius": 0.0,
			"start": [-250.0, 166.0], "yaw": PI,
			"checkpoints": []
		},
		{
			"id": "parking", "title": "Parking Challenge", "cat": "Skill", "type": "checkpoints",
			"desc": "Park inside the marked bay and come to a full stop.",
			"reward": 600, "time": 75.0, "radius": 2.9,
			"start": [166.0, -218.0], "yaw": 0.0,
			"checkpoints": [[128.0, -272.0, true]]
		},
		{
			"id": "skill", "title": "Precision Test", "cat": "Skill", "type": "checkpoints",
			"desc": "Thread five tight gates in the parking lot.",
			"reward": 1000, "time": 55.0, "radius": 3.3,
			"start": [170.0, -214.0], "yaw": 0.0,
			"checkpoints": [[120.0, -216.0], [115.0, -268.0], [148.0, -282.0], [181.0, -268.0], [181.0, -220.0]]
		},
		{
			"id": "checkpoint", "title": "City Checkpoint Rush", "cat": "Race", "type": "checkpoints",
			"desc": "Hit all ten checkpoints around downtown before time runs out.",
			"reward": 900, "time": 125.0, "radius": 8.5,
			"start": [-200.0, 2.7], "yaw": -PI / 2.0,
			"checkpoints": [[-100.0, 0.0], [0.0, 0.0], [100.0, 0.0], [200.0, 0.0], [200.0, -100.0], [200.0, -200.0], [100.0, -200.0], [0.0, -200.0], [-100.0, -200.0], [-200.0, -100.0]]
		},
		{
			"id": "delivery", "title": "City Delivery Run", "cat": "Job", "type": "checkpoints",
			"desc": "Deliver four packages across the city and return to the garage.",
			"reward": 1000, "time": 175.0, "radius": 7.0,
			"start": [-300.0, -297.3], "yaw": -PI / 2.0,
			"checkpoints": [[-100.0, -300.0], [200.0, -300.0], [200.0, -100.0], [0.0, -100.0], [-250.0, 148.0]]
		},
		{
			"id": "highway", "title": "Highway Sprint", "cat": "Speed", "type": "speed_hold",
			"desc": "Reach 110 km/h on the ring highway and hold it for 10 seconds.",
			"reward": 800, "time": 70.0, "radius": 0.0,
			"speed_target": 110.0, "hold_time": 10.0,
			"start": [585.0, 300.0], "yaw": 0.0,
			"checkpoints": []
		},
		{
			"id": "timetrial", "title": "Bridge Time Trial", "cat": "Race", "type": "checkpoints",
			"desc": "Cross the river bridge into the village and beat the clock.",
			"reward": 1500, "time": 95.0, "radius": 8.0,
			"start": [340.0, 2.7], "yaw": -PI / 2.0,
			"checkpoints": [[450.0, 0.0], [540.0, 0.0], [640.0, 0.0], [650.0, 80.0], [650.0, 130.0], [650.0, 200.0], [650.0, 260.0], [600.0, 260.0], [560.0, 260.0]]
		},
		{
			"id": "explore", "title": "Landmark Explorer", "cat": "Explore", "type": "checkpoints",
			"desc": "Visit the river bridge, the village and the mountain viewpoint.",
			"reward": 1200, "time": 380.0, "radius": 15.0,
			"start": [-250.0, 166.0], "yaw": PI,
			"checkpoints": [[515.0, 0.0], [700.0, 130.0], [-450.0, -800.0]]
		}
	]


static func get_mission(id: String) -> Dictionary:
	for m in missions():
		if m.id == id:
			return m
	return missions()[0]
