class_name CarCatalog
extends RefCounted
## All vehicle definitions for Ultimate Open World Car Life.
## engine = engine force (N), brake = brake force, steer = max steering angle (rad),
## grip = tire friction slip, top = top speed (km/h).

const CARS: Array = [
	{
		"id": "hatch", "name": "Nova Hatch", "brand": "Nova", "cat": "Hatchback", "price": 0,
		"mass": 1150.0, "engine": 5600.0, "brake": 34.0, "steer": 0.56, "grip": 2.7, "top": 175.0,
		"style": "hatch", "length": 3.95, "width": 1.76, "height": 1.50, "wheelbase": 2.50, "track": 1.54,
		"wheel_r": 0.32, "wheel_w": 0.22, "clearance": 0.22, "susp_stiff": 34.0, "susp_travel": 0.20,
		"color": Color(0.93, 0.35, 0.12), "desc": "Agile city starter. Easy to drive and park."
	},
	{
		"id": "compact", "name": "Pico City", "brand": "Pico", "cat": "Hatchback", "price": 6500,
		"mass": 1020.0, "engine": 5500.0, "brake": 34.0, "steer": 0.58, "grip": 2.8, "top": 170.0,
		"style": "hatch", "length": 3.70, "width": 1.68, "height": 1.52, "wheelbase": 2.40, "track": 1.46,
		"wheel_r": 0.30, "wheel_w": 0.20, "clearance": 0.22, "susp_stiff": 34.0, "susp_travel": 0.20,
		"color": Color(0.10, 0.65, 0.68), "desc": "Tiny, light and quick to turn. Great for tight streets."
	},
	{
		"id": "sedan", "name": "Aurora S4", "brand": "Aurora", "cat": "Sedan", "price": 9500,
		"mass": 1400.0, "engine": 7400.0, "brake": 38.0, "steer": 0.52, "grip": 2.85, "top": 205.0,
		"style": "sedan", "length": 4.65, "width": 1.84, "height": 1.46, "wheelbase": 2.80, "track": 1.60,
		"wheel_r": 0.33, "wheel_w": 0.23, "clearance": 0.22, "susp_stiff": 32.0, "susp_travel": 0.20,
		"color": Color(0.72, 0.75, 0.80), "desc": "Balanced family sedan with smooth highway manners."
	},
	{
		"id": "suv", "name": "Titan X7", "brand": "Titan", "cat": "SUV", "price": 17000,
		"mass": 2100.0, "engine": 9200.0, "brake": 40.0, "steer": 0.46, "grip": 3.0, "top": 195.0,
		"style": "suv", "length": 4.80, "width": 1.96, "height": 1.80, "wheelbase": 2.90, "track": 1.68,
		"wheel_r": 0.38, "wheel_w": 0.27, "clearance": 0.32, "susp_stiff": 38.0, "susp_travel": 0.24,
		"color": Color(0.12, 0.28, 0.20), "desc": "Heavy and stable. Comfortable on any road."
	},
	{
		"id": "pickup", "name": "Ranger 150", "brand": "Ranger", "cat": "Pickup", "price": 20000,
		"mass": 2000.0, "engine": 8800.0, "brake": 40.0, "steer": 0.48, "grip": 2.95, "top": 185.0,
		"style": "pickup", "length": 5.30, "width": 2.00, "height": 1.85, "wheelbase": 3.30, "track": 1.70,
		"wheel_r": 0.38, "wheel_w": 0.27, "clearance": 0.34, "susp_stiff": 38.0, "susp_travel": 0.26,
		"color": Color(0.15, 0.32, 0.62), "desc": "Long wheelbase work truck with an open bed."
	},
	{
		"id": "offroad", "name": "Trail 4x4", "brand": "Trail", "cat": "Off-road", "price": 23000,
		"mass": 1950.0, "engine": 9800.0, "brake": 42.0, "steer": 0.50, "grip": 3.1, "top": 180.0,
		"style": "offroad", "length": 4.50, "width": 1.95, "height": 1.90, "wheelbase": 2.70, "track": 1.66,
		"wheel_r": 0.40, "wheel_w": 0.28, "clearance": 0.46, "susp_stiff": 42.0, "susp_travel": 0.30,
		"color": Color(0.88, 0.72, 0.12), "desc": "High ground clearance and long travel for mountain roads."
	},
	{
		"id": "muscle", "name": "Venom V8", "brand": "Venom", "cat": "Muscle", "price": 36000,
		"mass": 1620.0, "engine": 12800.0, "brake": 46.0, "steer": 0.50, "grip": 2.9, "top": 250.0,
		"style": "muscle", "length": 4.85, "width": 1.95, "height": 1.36, "wheelbase": 2.85, "track": 1.64,
		"wheel_r": 0.35, "wheel_w": 0.27, "clearance": 0.20, "susp_stiff": 34.0, "susp_travel": 0.18,
		"color": Color(0.08, 0.08, 0.10), "desc": "Long hood, loud V8 and strong straight-line pull."
	},
	{
		"id": "sports", "name": "Apex RS", "brand": "Apex", "cat": "Sports", "price": 52000,
		"mass": 1380.0, "engine": 13800.0, "brake": 48.0, "steer": 0.50, "grip": 3.2, "top": 280.0,
		"style": "sports", "length": 4.45, "width": 1.92, "height": 1.22, "wheelbase": 2.60, "track": 1.64,
		"wheel_r": 0.34, "wheel_w": 0.27, "clearance": 0.17, "susp_stiff": 40.0, "susp_travel": 0.15,
		"color": Color(0.05, 0.60, 0.85), "desc": "Sharp coupe with a rear wing and race-ready grip."
	},
	{
		"id": "supercar", "name": "Vortex GT", "brand": "Vortex", "cat": "Supercar", "price": 125000,
		"mass": 1450.0, "engine": 16200.0, "brake": 52.0, "steer": 0.48, "grip": 3.4, "top": 320.0,
		"style": "super", "length": 4.60, "width": 2.02, "height": 1.15, "wheelbase": 2.70, "track": 1.70,
		"wheel_r": 0.35, "wheel_w": 0.29, "clearance": 0.14, "susp_stiff": 44.0, "susp_travel": 0.13,
		"color": Color(0.85, 0.10, 0.10), "desc": "Low, wide supercar with a huge rear wing."
	},
	{
		"id": "hyper", "name": "Solaris One", "brand": "Solaris", "cat": "Hypercar", "price": 250000,
		"mass": 1350.0, "engine": 18500.0, "brake": 56.0, "steer": 0.48, "grip": 3.5, "top": 350.0,
		"style": "hyper", "length": 4.70, "width": 2.05, "height": 1.10, "wheelbase": 2.75, "track": 1.72,
		"wheel_r": 0.36, "wheel_w": 0.30, "clearance": 0.13, "susp_stiff": 46.0, "susp_travel": 0.12,
		"color": Color(0.45, 0.20, 0.80), "desc": "The fastest hypercar in the collection. Pure speed."
	}
]

const UPGRADE_TYPES := ["engine", "handling", "brakes"]
const UPGRADE_NAMES := {"engine": "Engine", "handling": "Handling", "brakes": "Brakes"}
const UPGRADE_MAX := 3
const UPGRADE_BASE_COST := {"engine": 1800, "handling": 1400, "brakes": 1000}


static func ids() -> Array:
	var out: Array = []
	for c in CARS:
		out.append(c.id)
	return out


static func get_car(id: String) -> Dictionary:
	for c in CARS:
		if c.id == id:
			return c
	return CARS[0]


static func upgrade_cost(car_id: String, type: String, level: int) -> int:
	var base: int = int(UPGRADE_BASE_COST.get(type, 1000))
	var price_mult := 1.0 + float(get_car(car_id).price) / 200000.0
	return int(round(base * (level + 1) * price_mult))


static func display_hp(car: Dictionary) -> int:
	return int(round(float(car.engine) / 40.0))


static func accel_rating(car: Dictionary) -> float:
	return clampf((float(car.engine) / float(car.mass)) / 12.0, 0.0, 1.0)


static func handling_rating(car: Dictionary) -> float:
	return clampf((float(car.grip) * float(car.steer)) / 1.8, 0.0, 1.0)


static func speed_rating(car: Dictionary) -> float:
	return clampf(float(car.top) / 350.0, 0.0, 1.0)
