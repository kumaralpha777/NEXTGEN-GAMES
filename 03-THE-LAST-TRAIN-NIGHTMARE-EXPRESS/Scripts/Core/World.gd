class_name TrainWorld
extends Node3D
## 3D train world: environment, shells, vestibules, doors and shared helpers.
## Carriage interiors are built by WorldCars1.gd (cars 0-4) and WorldCars2.gd
## (cars 5-9). Everything is generated in code from textures in Assets/textures.

const PITCH := 14.0
const CAR_LEN := 12.0
const HALF_W := 1.6
const HEIGHT := 2.8
const DOOR_H := 2.1
const DOOR_HW := 0.75
const OPEN_ANGLE := deg_to_rad(100.0)

var game = null
var mats: Dictionary = {}
var window_mat: ShaderMaterial
var doors: Array = []
var hiding_spots: Array = []
var markers: Array = []
var lamps: Array = []
var car_lights: Dictionary = {}
var rooms_light_on: Dictionary = {}
var hazards: Array = []
var shadow: ShadowPassenger
var world_env: WorldEnvironment
var env: Environment
var moon: DirectionalLight3D
var radio_led: MeshInstance3D = null
var _lightning_t := 7.0
var _flash := 0.0
var _time := 0.0
var _flicker_sfx_t := 0.0
var _rng := RandomNumberGenerator.new()
var emergency := false
var car_root: Node3D
var prop_root: Node3D
var door_root: Node3D
var labels: Array = []


func car_front(i: int) -> float:
	return -PITCH * float(i)


func car_back(i: int) -> float:
	return -PITCH * float(i) - CAR_LEN


func car_center(i: int) -> float:
	return -PITCH * float(i) - CAR_LEN * 0.5


func door_z(i: int) -> float:
	return -PITCH * float(i) - 13.0


func room_at_z(z: float) -> int:
	return clampi(int(floor(-z / PITCH + 0.0001)), 0, 9)


# ----------------------------------------------------------------------- build
func build(game_ref) -> void:
	game = game_ref
	_rng.seed = 1913
	_init_materials()
	car_root = Node3D.new()
	car_root.name = "Carriages"
	add_child(car_root)
	prop_root = Node3D.new()
	prop_root.name = "Props"
	add_child(prop_root)
	door_root = Node3D.new()
	door_root.name = "Doors"
	add_child(door_root)
	_build_environment()
	preload("res://Scripts/Core/WorldCars1.gd").new().build(self)
	preload("res://Scripts/Core/WorldCars2.gd").new().build(self)
	_build_vestibules_and_doors()
	shadow = ShadowPassenger.new()
	shadow.name = "ShadowPassenger"
	add_child(shadow)
	apply_settings()


func set_room_lights_on(room: int, on: bool) -> void:
	rooms_light_on[room] = on
	for l in lamps:
		if int(l.get("room", -1)) == room:
			var li: OmniLight3D = l["light"]
			if not on:
				li.light_energy = 0.0
			if l.get("bulb", null) != null:
				var b: MeshInstance3D = l["bulb"]
				if b.get_surface_override_material(0) != null:
					var m := b.get_surface_override_material(0) as StandardMaterial3D
					m.emission_enabled = on
					m.emission_energy_multiplier = 1.6 if on else 0.0

func car_index_at_z(z: float) -> int:
	return clampi(int(floor((1.0 - z) / 12.0)), 0, 9)

func car_front_z(i: int) -> float:
	return 1.0 - float(i) * 12.0

func car_back_z(i: int) -> float:
	return 1.0 - float(i + 1) * 12.0

func apply_settings() -> void:
	var q: int = int(GameData.settings.get("quality", 1))
	if env != null:
		env.adjustment_brightness = clampf(float(GameData.settings.get("brightness", 1.0)), 0.5, 1.6)
		env.fog_density = 0.006 if q >= 2 else (0.012 if q == 1 else 0.018)
		env.glow_enabled = q >= 1
		env.glow_intensity = 0.8 if q >= 2 else 0.5
		env.glow_bloom = 0.2 if q >= 2 else 0.1
	for l in lamps:
		var light: OmniLight3D = l["light"]
		light.shadow_enabled = false


# ------------------------------------------------------------------- materials
func _tex_mat(file: String, scale: Vector2, rough: float = 0.85, emission: float = 0.0, metallic: float = 0.0) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	var path := "res://Assets/textures/%s.png" % file
	if ResourceLoader.exists(path):
		m.albedo_texture = load(path)
	m.uv1_scale = Vector3(scale.x, scale.y, 1.0)
	m.roughness = rough
	m.metallic = metallic
	if emission > 0.0:
		m.emission_enabled = true
		m.emission_texture = m.albedo_texture
		m.emission_energy_multiplier = emission
	m.texture_filter = BaseMaterial3D.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS
	return m


func _plain_mat(key: String, c: Color, rough: float = 0.8, metallic: float = 0.0, em: Color = Color.BLACK, energy: float = 0.0, unshaded: bool = false) -> StandardMaterial3D:
	if mats.has(key):
		return mats[key] as StandardMaterial3D
	var m := StandardMaterial3D.new()
	m.albedo_color = c
	m.roughness = rough
	m.metallic = metallic
	if energy > 0.0:
		m.emission_enabled = true
		m.emission = em
		m.emission_energy_multiplier = energy
	if unshaded:
		m.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mats[key] = m
	return m


func _init_materials() -> void:
	mats["carpet"] = _tex_mat("floor_carpet", Vector2(2, 6), 0.95)
	mats["wood_floor"] = _tex_mat("floor_wood", Vector2(2, 6), 0.8)
	mats["wall_panel"] = _tex_mat("wall_panel", Vector2(3, 1.2), 0.8)
	mats["wall_cream"] = _tex_mat("wall_cream", Vector2(3, 1.2), 0.9)
	mats["wall_final"] = _tex_mat("wall_final", Vector2(3, 1.2), 0.8)
	mats["wall_rust"] = _tex_mat("metal_rust", Vector2(3, 1.2), 0.8, 0.0, 0.3)
	mats["wall_tile"] = _tex_mat("tile_white", Vector2(4, 1.4), 0.5)
	mats["ceiling"] = _tex_mat("ceiling_metal", Vector2(2, 4), 0.8, 0.0, 0.2)
	mats["ceiling_wood"] = _tex_mat("wood_dark", Vector2(2, 4), 0.8)
	mats["metal"] = _tex_mat("metal_dark", Vector2(1.5, 1.5), 0.55, 0.0, 0.5)
	mats["rust"] = _tex_mat("metal_rust", Vector2(1.5, 1.5), 0.8, 0.0, 0.3)
	mats["wood"] = _tex_mat("wood_dark", Vector2(1, 1), 0.75)
	mats["door"] = _tex_mat("door_wood", Vector2(1, 1), 0.7)
	mats["fabric"] = _tex_mat("fabric_seat", Vector2(1, 1), 0.95)
	mats["linen"] = _tex_mat("linen", Vector2(1, 1), 0.95)
	mats["curtain"] = _tex_mat("curtain", Vector2(1, 1), 0.95)
	for p in ["poster_line", "poster_rule", "poster_passengers"]:
		mats[p] = _tex_mat(p, Vector2(1, 1), 0.9)
	_plain_mat("gold", Color(0.72, 0.55, 0.24), 0.35, 0.7)
	_plain_mat("brass_dark", Color(0.34, 0.26, 0.12), 0.5, 0.6)
	_plain_mat("steel", Color(0.44, 0.45, 0.5), 0.4, 0.7)
	_plain_mat("dark", Color(0.035, 0.035, 0.04), 0.9)
	_plain_mat("black", Color(0.012, 0.012, 0.015), 0.95)
	_plain_mat("paper", Color(0.86, 0.80, 0.68), 0.95)
	_plain_mat("pale", Color(0.78, 0.74, 0.66), 0.8)
	_plain_mat("red_cloth", Color(0.36, 0.06, 0.06), 0.9)
	_plain_mat("wax", Color(0.85, 0.8, 0.65), 0.7)
	_plain_mat("glass", Color(0.22, 0.27, 0.32), 0.15, 0.2, Color(0.25, 0.32, 0.4), 0.35)
	_plain_mat("bulb_warm", Color(1, 0.86, 0.62), 0.3, 0.0, Color(1.0, 0.78, 0.48), 3.2, true)
	_plain_mat("bulb_red", Color(1, 0.25, 0.18), 0.3, 0.0, Color(1.0, 0.16, 0.1), 3.2, true)
	_plain_mat("bulb_cold", Color(0.85, 0.93, 1.0), 0.3, 0.0, Color(0.78, 0.9, 1.0), 2.8, true)
	_plain_mat("bulb_dim", Color(0.85, 0.7, 0.5), 0.3, 0.0, Color(0.95, 0.7, 0.42), 1.4, true)
	_plain_mat("ember", Color(1, 0.4, 0.1), 0.3, 0.0, Color(1.0, 0.33, 0.07), 3.4, true)
	_plain_mat("marker", Color(1, 0.86, 0.55), 0.3, 0.0, Color(1.0, 0.82, 0.45), 2.6, true)
	window_mat = ShaderMaterial.new()
	window_mat.shader = load("res://Shaders/window_scenery.gdshader")


# ----------------------------------------------------------------- environment
func _build_environment() -> void:
	env = Environment.new()
	env.background_mode = Environment.BG_COLOR
	env.background_color = Color(0.008, 0.01, 0.018)
	env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_color = Color(0.20, 0.21, 0.30)
	env.ambient_light_energy = 0.55
	env.fog_enabled = true
	env.fog_light_color = Color(0.045, 0.055, 0.085)
	env.fog_density = 0.012
	env.fog_sky_affect = 0.0
	env.tonemap_mode = Environment.TONE_MAPPER_FILMIC
	env.adjustment_enabled = true
	env.adjustment_brightness = 1.0
	env.adjustment_contrast = 1.06
	env.adjustment_saturation = 1.05
	env.glow_enabled = true
	env.glow_intensity = 0.6
	env.glow_bloom = 0.15
	env.glow_hdr_threshold = 0.9
	world_env = WorldEnvironment.new()
	world_env.environment = env
	add_child(world_env)
	moon = DirectionalLight3D.new()
	moon.light_color = Color(0.55, 0.62, 0.9)
	moon.light_energy = 0.16
	moon.rotation = Vector3(deg_to_rad(-38.0), deg_to_rad(52.0), 0.0)
	moon.shadow_enabled = false
	add_child(moon)


func set_emergency(on: bool) -> void:
	emergency = on
	if env != null:
		env.ambient_light_color = Color(0.32, 0.12, 0.11) if on else Color(0.20, 0.21, 0.30)
		env.fog_light_color = Color(0.10, 0.02, 0.02) if on else Color(0.045, 0.055, 0.085)
	for l in lamps:
		var light: OmniLight3D = l["light"]
		if l.get("keep_color", false):
			continue
		light.light_color = Color(1.0, 0.22, 0.16) if on else l["color"]


# -------------------------------------------------------------------- geometry
func add_box(pos: Vector3, size: Vector3, material: Material, collide: bool = false, parent: Node = null, rot: Vector3 = Vector3.ZERO) -> MeshInstance3D:
	var host: Node = parent if parent != null else prop_root
	var mi := MeshInstance3D.new()
	var bm := BoxMesh.new()
	bm.size = size
	mi.mesh = bm
	mi.material_override = material
	mi.position = pos
	mi.rotation = rot
	host.add_child(mi)
	if collide:
		_solid(pos, size, rot, host)
	return mi


func _solid(pos: Vector3, size: Vector3, rot: Vector3 = Vector3.ZERO, host: Node = null) -> StaticBody3D:
	var body := StaticBody3D.new()
	body.collision_layer = 1
	body.collision_mask = 0
	body.position = pos
	body.rotation = rot
	var cs := CollisionShape3D.new()
	var sh := BoxShape3D.new()
	sh.size = size
	cs.shape = sh
	body.add_child(cs)
	(host if host != null else self).add_child(body)
	return body


func add_cyl(pos: Vector3, r_top: float, r_bottom: float, h: float, material: Material, parent: Node = null, rot: Vector3 = Vector3.ZERO, segs: int = 12) -> MeshInstance3D:
	var mi := MeshInstance3D.new()
	var cm := CylinderMesh.new()
	cm.top_radius = r_top
	cm.bottom_radius = r_bottom
	cm.height = h
	cm.radial_segments = segs
	cm.rings = 2
	mi.mesh = cm
	mi.material_override = material
	mi.position = pos
	mi.rotation = rot
	(parent if parent != null else prop_root).add_child(mi)
	return mi


func add_sphere(pos: Vector3, radius: float, material: Material, parent: Node = null, h: float = -1.0, segs: int = 10) -> MeshInstance3D:
	var mi := MeshInstance3D.new()
	var sm := SphereMesh.new()
	sm.radius = radius
	sm.height = h if h > 0.0 else radius * 2.0
	sm.radial_segments = segs
	sm.rings = maxi(4, segs / 2)
	mi.mesh = sm
	mi.material_override = material
	mi.position = pos
	(parent if parent != null else prop_root).add_child(mi)
	return mi


func add_quad(pos: Vector3, size: Vector2, material: Material, rot: Vector3 = Vector3.ZERO, parent: Node = null) -> MeshInstance3D:
	var mi := MeshInstance3D.new()
	var qm := QuadMesh.new()
	qm.size = size
	mi.mesh = qm
	mi.material_override = material
	mi.position = pos
	mi.rotation = rot
	(parent if parent != null else prop_root).add_child(mi)
	return mi


func label3d(pos: Vector3, text: String, px: int = 44, color: Color = Color(0.88, 0.72, 0.40), rot_y: float = 0.0, kind: String = "title", width: float = 0.0) -> Label3D:
	var l := Label3D.new()
	l.text = text
	l.font = UI.font(kind)
	l.font_size = px
	l.pixel_size = 0.0026
	l.modulate = color
	l.outline_size = 10
	l.outline_modulate = Color(0, 0, 0, 0.85)
	l.position = pos
	l.rotation.y = rot_y
	if width > 0.0:
		l.width = width
		l.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	prop_root.add_child(l)
	labels.append(l)
	return l


func window(side_x: float, z: float, w: float = 1.5, h: float = 0.95, y: float = 1.55) -> void:
	var x := side_x * (HALF_W - 0.022)
	add_quad(Vector3(x, y, z), Vector2(w, h), window_mat, Vector3(0, -side_x * PI * 0.5, 0))
	var fm: Material = mats["brass_dark"] as Material
	var fx := side_x * (HALF_W - 0.06)
	add_box(Vector3(fx, y + h * 0.5 + 0.035, z), Vector3(0.07, 0.07, w + 0.16), fm)
	add_box(Vector3(fx, y - h * 0.5 - 0.06, z), Vector3(0.13, 0.1, w + 0.2), fm)
	add_box(Vector3(fx, y, z + w * 0.5 + 0.035), Vector3(0.07, h + 0.16, 0.07), fm)
	add_box(Vector3(fx, y, z - w * 0.5 - 0.035), Vector3(0.07, h + 0.16, 0.07), fm)
	add_box(Vector3(fx, y, z), Vector3(0.05, h, 0.035), fm)


func poster(tex_key: String, side_x: float, z: float, y: float = 1.6, w: float = 0.52, h: float = 0.78) -> void:
	var x := side_x * (HALF_W - 0.03)
	add_quad(Vector3(x, y, z), Vector2(w, h), mats[tex_key], Vector3(0, -side_x * PI * 0.5, 0))


func add_lamp(room: int, pos: Vector3, color: Color, energy: float, rng: float = 7.5, flicker: float = 0.0, bulb_key: String = "bulb_warm", fixture: bool = true, keep_color: bool = false) -> OmniLight3D:
	var light := OmniLight3D.new()
	light.light_color = color
	light.light_energy = energy
	light.omni_range = rng
	light.omni_attenuation = 1.2
	light.shadow_enabled = false
	light.position = pos
	prop_root.add_child(light)
	var bulb: MeshInstance3D = null
	if fixture:
		add_box(pos + Vector3(0, 0.14, 0), Vector3(0.5, 0.06, 0.5), mats["brass_dark"])
		add_cyl(pos + Vector3(0, 0.1, 0), 0.2, 0.26, 0.1, mats["brass_dark"])
		bulb = add_sphere(pos, 0.075, mats[bulb_key])
		if bulb != null and flicker <= 0.0:
			bulb.material_override = mats[bulb_key]
	if not car_lights.has(room):
		car_lights[room] = []
		rooms_light_on[room] = true
	var entry := {"light": light, "base": energy, "color": color, "flicker": flicker, "seed": _rng.randf() * 100.0, "room": room, "bulb": bulb, "bulb_key": bulb_key, "keep_color": keep_color}
	lamps.append(entry)
	car_lights[room].append(entry)
	return light


func add_small_bulb(pos: Vector3, key: String = "bulb_dim") -> void:
	add_sphere(pos, 0.045, mats[key], null, -1.0, 6)


# ------------------------------------------------------------------ interactions
func make_interactable(id: String, pos: Vector3, box_size: Vector3, prompt: Variant, cb: Callable) -> Interactable:
	var it := Interactable.new()
	it.id = id
	it.name = "It_" + id
	it.position = pos
	it.prompt = prompt
	it.on_interact = cb
	var cs := CollisionShape3D.new()
	var sh := BoxShape3D.new()
	sh.size = box_size
	cs.shape = sh
	it.add_child(cs)
	prop_root.add_child(it)
	return it


func pickup(flag: String, item_id: String, pos: Vector3, shape: String, yaw: float = 0.0, extra := {}) -> Interactable:
	## Creates a collectible world item unless its flag is already set.
	if GameData.has_flag(flag):
		return null
	var item := StoryData.get_item(item_id)
	var pr := func(): return "Take " + str(item["name"])
	var it := make_interactable("pickup_" + flag, pos, Vector3(0.52, 0.46, 0.52), pr, func(_p): game.collect_pickup(flag, item_id))
	_build_item_visual(shape, pos, yaw, extra)
	_marker(pos + Vector3(0, 0.3, 0))
	return it


func _marker(pos: Vector3) -> void:
	var mi := add_sphere(pos, 0.022, mats["marker"], null, -1.0, 6)
	markers.append({"node": mi, "base_y": pos.y, "phase": _rng.randf() * 6.28})


func _build_item_visual(shape: String, pos: Vector3, yaw: float, extra: Dictionary) -> Node3D:
	var root := Node3D.new()
	root.position = pos
	root.rotation.y = yaw
	prop_root.add_child(root)
	match shape:
		"note", "page":
			add_box(Vector3(0, 0.012, 0), Vector3(0.21, 0.012, 0.28), mats["paper"], false, root, Vector3(0, 0.2, 0))
			add_box(Vector3(0.02, 0.024, 0.02), Vector3(0.2, 0.012, 0.27), mats["paper"], false, root, Vector3(0, -0.15, 0))
		"photo":
			add_box(Vector3(0, 0.015, 0), Vector3(0.24, 0.014, 0.18), mats["paper"], false, root, Vector3(0, 0.1, 0))
			add_box(Vector3(0, 0.024, 0), Vector3(0.17, 0.012, 0.12), mats["dark"], false, root, Vector3(0, 0.1, 0))
		"ticket":
			add_box(Vector3(0, 0.015, 0), Vector3(0.2, 0.01, 0.09), mats["paper"], false, root, Vector3(0, 0.3, 0))
			add_box(Vector3(0.05, 0.021, 0), Vector3(0.03, 0.01, 0.09), mats["red_cloth"], false, root, Vector3(0, 0.3, 0))
		"book", "ledger":
			add_box(Vector3(0, 0.035, 0), Vector3(0.28, 0.07, 0.36), mats["red_cloth"], false, root, Vector3(0, 0.15, 0))
			add_box(Vector3(0.0, 0.072, 0.005), Vector3(0.25, 0.01, 0.33), mats["paper"], false, root, Vector3(0, 0.15, 0))
			add_box(Vector3(-0.16, 0.036, 0), Vector3(0.04, 0.08, 0.36), mats["gold"], false, root, Vector3(0, 0.15, 0))
		"seal":
			add_cyl(Vector3(0, 0.02, 0), 0.09, 0.09, 0.035, mats["red_cloth"], root)
			add_cyl(Vector3(0, 0.04, 0), 0.05, 0.05, 0.01, mats["gold"], root)
		"battery":
			add_cyl(Vector3(0, 0.06, 0), 0.035, 0.035, 0.13, mats["steel"], root)
			add_cyl(Vector3(0, 0.132, 0), 0.014, 0.014, 0.02, mats["gold"], root)
		"medkit":
			add_box(Vector3(0, 0.07, 0), Vector3(0.26, 0.14, 0.18), mats["pale"], false, root)
			add_box(Vector3(0, 0.142, 0), Vector3(0.05, 0.01, 0.13), mats["red_cloth"], false, root)
			add_box(Vector3(0, 0.142, 0), Vector3(0.13, 0.01, 0.05), mats["red_cloth"], false, root)
		"fuse":
			add_cyl(Vector3(0, 0.05, 0), 0.032, 0.032, 0.11, mats["paper"], root, Vector3(0, 0, PI * 0.5))
			add_cyl(Vector3(-0.07, 0.05, 0), 0.022, 0.022, 0.05, mats["steel"], root, Vector3(0, 0, PI * 0.5))
			add_cyl(Vector3(0.07, 0.05, 0), 0.022, 0.022, 0.05, mats["steel"], root, Vector3(0, 0, PI * 0.5))
		"gear":
			add_cyl(Vector3(0, 0.035, 0), 0.1, 0.1, 0.05, mats["gold"], root)
			add_cyl(Vector3(0, 0.062, 0), 0.035, 0.035, 0.02, mats["black"], root)
		"lantern":
			add_box(Vector3(0, 0.14, 0), Vector3(0.14, 0.22, 0.14), mats["brass_dark"], false, root)
			add_sphere(Vector3(0, 0.14, 0), 0.055, mats["bulb_warm"], root)
			add_box(Vector3(0, 0.27, 0), Vector3(0.16, 0.03, 0.16), mats["brass_dark"], false, root)
			add_cyl(Vector3(0, 0.32, 0), 0.012, 0.012, 0.09, mats["gold"], root)
		"lever":
			add_cyl(Vector3(0, 0.05, 0), 0.03, 0.035, 0.1, mats["steel"], root)
			add_box(Vector3(0, 0.18, 0), Vector3(0.035, 0.24, 0.035), mats["steel"], false, root)
			add_sphere(Vector3(0, 0.31, 0), 0.045, mats["red_cloth"], root)
		"crowbar":
			add_box(Vector3(0, 0.03, 0), Vector3(0.5, 0.035, 0.045), mats["steel"], false, root, Vector3(0, 0.3, 0))
			add_box(Vector3(0.23, 0.03, 0.07), Vector3(0.09, 0.035, 0.12), mats["red_cloth"], false, root, Vector3(0, 0.3, 0))
		"knife":
			add_box(Vector3(0, 0.025, 0), Vector3(0.3, 0.018, 0.045), mats["steel"], false, root, Vector3(0, 0.4, 0))
			add_box(Vector3(-0.11, 0.03, -0.05), Vector3(0.14, 0.035, 0.05), mats["wood"], false, root, Vector3(0, 0.4, 0))
		"key":
			add_cyl(Vector3(0, 0.025, 0), 0.045, 0.045, 0.018, mats["gold"], root)
			add_box(Vector3(0.1, 0.025, 0), Vector3(0.16, 0.02, 0.03), mats["gold"], false, root)
			add_box(Vector3(0.15, 0.025, 0.03), Vector3(0.03, 0.02, 0.05), mats["gold"], false, root)
		_:
			add_box(Vector3(0, 0.04, 0), Vector3(0.2, 0.08, 0.2), mats["brass_dark"], false, root)
	return root


func hiding_cupboard(face_x: float, z: float, spot_name: String = "Cupboard", on_car: bool = true) -> HidingSpot:
	## Wardrobe against a side wall. face_x = -1 (left wall) or +1 (right wall).
	var bx := face_x * (HALF_W - 0.28)
	add_box(Vector3(bx, 1.05, z), Vector3(0.56, 2.1, 1.28), mats["wood"], true)
	add_box(Vector3(bx - face_x * 0.27, 1.05, z), Vector3(0.06, 1.9, 1.12), mats["door"])
	for i in 5:
		add_box(Vector3(bx - face_x * 0.31, 0.55 + i * 0.26, z), Vector3(0.02, 0.05, 0.9), mats["black"])
	add_sphere(Vector3(bx - face_x * 0.31, 1.05, z + 0.4), 0.03, mats["gold"])
	var look_yaw := -face_x * PI * 0.5
	var spot := HidingSpot.new()
	spot.id = "hide_" + str(int(z * 10.0)) + ("_L" if face_x < 0.0 else "_R")
	spot.name = "Hide_" + spot.id
	spot.spot_name = spot_name
	spot.game = game
	spot.position = Vector3(face_x * 0.92, 1.12, z)
	spot.hide_pos = Vector3(face_x * 1.20, 0.02, z)
	spot.exit_pos = Vector3(face_x * 0.42, 0.02, z)
	spot.exit_yaw = look_yaw
	spot.look_yaw = look_yaw
	spot.eye_height = 1.42
	var cs := CollisionShape3D.new()
	var sh := BoxShape3D.new()
	sh.size = Vector3(0.6, 1.8, 1.3)
	cs.shape = sh
	spot.add_child(cs)
	prop_root.add_child(spot)
	hiding_spots.append(spot)
	return spot


func light_switch(room: int, pos: Vector3, rot_y: float) -> Interactable:
	var plate := add_box(pos, Vector3(0.16, 0.24, 0.04), mats["brass_dark"], false, prop_root, Vector3(0, rot_y, 0))
	add_box(pos + Vector3(0, 0.0, 0), Vector3(0.05, 0.11, 0.06), mats["pale"], false, plate)
	var pr := func(): return "Light Switch (%s)" % ("ON" if rooms_light_on.get(room, true) else "OFF")
	return make_interactable("switch_%d" % room, pos + Vector3(sin(rot_y) * 0.0, 0.0, 0), Vector3(0.3, 0.36, 0.3), pr, func(_p): game.toggle_room_lights(room))


func open_door_by_flag(flag: String) -> void:
	for d in doors:
		if d.unlock_flag == flag and not d.is_open:
			d.unlock(true, false)
			return


func find_door(id: String) -> TrainDoor:
	for d in doors:
		if d.id == id:
			return d
	return null


func ai_open_doors_near(z: float, radius: float) -> void:
	for d in doors:
		if absf(d.global_position.z - z) < radius and not d.is_open:
			d.force_open_for_ai()


func light_factor_at(pos: Vector3) -> float:
	var room := room_at_z(pos.z)
	var f := 0.78
	if rooms_light_on.get(room, true):
		f = 1.0
	elif emergency:
		f = 0.85
	if room == 5 or room == 8:
		f *= 0.8
	elif room == 9:
		f = 1.1
	if pos.distance_to(Vector3(0.0, 1.6, 0.0)) < 0.0:
		f *= 0.8
	return maxf(0.35, f)


# -------------------------------------------------------- shells, vestibules, doors
func shell(i: int, floor_key: String, wall_key: String, ceil_key: String, back_open: bool = true, front_open: bool = true) -> void:
	## Builds floor, ceiling, side walls and both end walls (with doorways).
	var zf := car_front(i)
	var zb := car_back(i)
	var zc := car_center(i)
	var root := car_root
	add_box(Vector3(0, -0.08, zc), Vector3(3.8, 0.16, CAR_LEN + 0.4), mats[floor_key], true, root)
	add_box(Vector3(0, HEIGHT + 0.08, zc), Vector3(3.8, 0.16, CAR_LEN + 0.4), mats[ceil_key], true, root)
	add_box(Vector3(-(HALF_W + 0.1), HEIGHT * 0.5, zc), Vector3(0.2, HEIGHT + 0.2, CAR_LEN), mats[wall_key], true, root)
	add_box(Vector3(HALF_W + 0.1, HEIGHT * 0.5, zc), Vector3(0.2, HEIGHT + 0.2, CAR_LEN), mats[wall_key], true, root)
	# end walls with a doorway
	_end_wall(zf + 0.1, wall_key, i, not front_open, root)
	_end_wall(zb - 0.1, wall_key, i, not back_open, root)
	# skirting
	add_box(Vector3(-(HALF_W - 0.03), 0.1, zc), Vector3(0.06, 0.2, CAR_LEN), mats["wood"], false, root)
	add_box(Vector3(HALF_W - 0.03, 0.1, zc), Vector3(0.06, 0.2, CAR_LEN), mats["wood"], false, root)


func _end_wall(z: float, wall_key: String, _i: int, _solid_wall: bool, root: Node) -> void:
	var side_w := (HALF_W * 2.0 + 0.4 - DOOR_HW * 2.0) * 0.5
	for sx in [-1.0, 1.0]:
		add_box(Vector3(sx * (DOOR_HW + side_w * 0.5), HEIGHT * 0.5, z), Vector3(side_w, HEIGHT + 0.2, 0.2), mats[wall_key], true, root)
	add_box(Vector3(0, (DOOR_H + HEIGHT + 0.2) * 0.5, z), Vector3(DOOR_HW * 2.0, HEIGHT + 0.2 - DOOR_H, 0.2), mats[wall_key], true, root)
	# brass doorway trim
	var trim: Material = mats["brass_dark"] as Material
	for sx in [-1.0, 1.0]:
		add_box(Vector3(sx * (DOOR_HW + 0.04), DOOR_H * 0.5, z), Vector3(0.09, DOOR_H, 0.3), trim, false, root)
	add_box(Vector3(0, DOOR_H + 0.045, z), Vector3(DOOR_HW * 2.0 + 0.18, 0.09, 0.3), trim, false, root)


func _build_vestibules_and_doors() -> void:
	for i in 9:
		var zc := door_z(i)
		# enclosed vestibule between carriage i and i+1
		add_box(Vector3(0, -0.07, zc), Vector3(2.1, 0.14, 2.3), mats["metal"], true, door_root)
		add_box(Vector3(0, 2.44, zc), Vector3(2.1, 0.12, 2.3), mats["ceiling"], true, door_root)
		for sx in [-1.0, 1.0]:
			add_box(Vector3(sx * 0.96, 1.2, zc), Vector3(0.14, 2.5, 2.3), mats["wall_panel"], true, door_root)
		add_small_bulb(Vector3(0, 2.3, zc), "bulb_red" if i in [4, 7, 8] else "bulb_dim")
		_build_door(i)


func _door_config(i: int) -> Dictionary:
	match i:
		0:
			return {"name": "Sleeping Car Door", "key": "brass_key", "consume": true, "unlock_flag": "f1_door",
				"locked": true, "prompt": "A brass lock. It needs a brass key.", "visual": "door", "num": "02"}
		1:
			return {"name": "Restroom Door", "locked": false, "unlock_flag": "", "visual": "metal", "num": "WC"}
		2:
			return {"name": "Dining Car Door", "key": "", "locked": true, "unlock_flag": "f2_power",
				"prompt": "The door is dead. No power.", "visual": "metal", "num": "DINING"}
		3:
			return {"name": "STAFF Door", "key": "iron_key", "consume": false, "unlock_flag": "f3_staff",
				"locked": true, "prompt": "STAFF ONLY. It needs the Staff Key.", "visual": "door", "num": "STAFF"}
		4:
			return {"name": "Storage Door", "jam_key": "crowbar", "unlock_flag": "f3_storage",
				"locked": true, "prompt": "", "jammed": "The door is jammed. Something metal could force it.", "visual": "rust", "num": "STORAGE"}
		5:
			return {"name": "Engine Gate", "key": "crank", "consume": true, "unlock_flag": "f3_gate",
				"locked": true, "prompt": "A heavy gate with a crank socket. It needs the Engine Crank.", "visual": "rust", "num": "ENGINE"}
		6:
			return {"name": "Cabin Door", "key": "", "locked": true, "unlock_flag": "f4_power",
				"prompt": "A magnetic lock. It has no power.", "visual": "metal", "num": "CONDUCTOR"}
		7:
			return {"name": "Mystery Carriage Door", "key": "master_key", "consume": false, "unlock_flag": "f4_mystery",
				"locked": true, "prompt": "A black iron lock. The Conductor's Master Key would open it.", "visual": "door", "num": "09"}
		_:
			return {"name": "Final Carriage Door", "key": "seal", "consume": true, "unlock_flag": "f5_seal",
				"locked": true, "prompt": "A wax seal is pressed into the lock. Something is missing.", "visual": "door", "num": "10"}


func _build_door(i: int) -> void:
	var cfg := _door_config(i)
	var z := door_z(i)
	var d := TrainDoor.new()
	d.id = "door_%d" % i
	d.name = "Door_%d" % i
	d.game = game
	d.door_name = cfg["name"]
	d.room_label = cfg["num"]
	d.key_id = cfg.get("key", "")
	d.jam_key_id = cfg.get("jam_key", "")
	d.consume_key = cfg.get("consume", false)
	d.unlock_flag = cfg.get("unlock_flag", "")
	d.locked_prompt = cfg.get("prompt", "It is locked.")
	d.jammed_prompt = cfg.get("jammed", "")
	d.can_close = cfg.get("can_close", true)
	d.locked = cfg.get("locked", false)
	d.position = Vector3(0, 0, z)
	door_root.add_child(d)
	var vmat: Material = mats[cfg.get("visual", "door")] as Material
	var hinge := Node3D.new()
	hinge.position = Vector3(-DOOR_HW + 0.03, 0.0, 0.0)
	d.add_child(hinge)
	# door leaf
	add_box(Vector3(DOOR_HW - 0.03, DOOR_H * 0.5 + 0.02, 0), Vector3(DOOR_HW * 2.0 - 0.06, DOOR_H, 0.07), vmat, false, hinge)
	add_box(Vector3(DOOR_HW - 0.03, 1.05, -0.045), Vector3(DOOR_HW * 2.0 - 0.3, 1.5, 0.02), mats["wood"], false, hinge)
	add_sphere(Vector3(DOOR_HW * 2.0 - 0.2, 1.02, -0.08), 0.045, mats["gold"], hinge)
	add_sphere(Vector3(DOOR_HW * 2.0 - 0.2, 1.02, 0.08), 0.045, mats["gold"], hinge)
	var num := Label3D.new()
	num.text = cfg["num"]
	num.font = UI.font("title")
	num.font_size = 34
	num.pixel_size = 0.0022
	num.modulate = Color(0.88, 0.72, 0.40)
	num.outline_size = 8
	num.position = Vector3(DOOR_HW - 0.03, 1.78, -0.075)
	hinge.add_child(num)
	# blocking collider follows the hinge; interaction collider stays on the door node
	var block := CollisionShape3D.new()
	var bsh := BoxShape3D.new()
	bsh.size = Vector3(DOOR_HW * 2.0, DOOR_H + 0.05, 0.14)
	block.shape = bsh
	block.position = Vector3(DOOR_HW - 0.03, DOOR_H * 0.5, 0)
	hinge.add_child(block)
	var body := StaticBody3D.new()
	body.collision_layer = 1
	body.collision_mask = 0
	body.position = Vector3(0, 0, z)
	var bcs := CollisionShape3D.new()
	var bshape := BoxShape3D.new()
	bshape.size = Vector3(DOOR_HW * 2.0, DOOR_H, 0.16)
	bcs.shape = bshape
	bcs.position = Vector3(0, DOOR_H * 0.5, 0)
	body.add_child(bcs)
	door_root.add_child(body)
	d.tree_exited.connect(func(): if is_instance_valid(body): body.queue_free())
	# interaction collider on layer 2 (part of the TrainDoor body)
	var cs := CollisionShape3D.new()
	var sh := BoxShape3D.new()
	sh.size = Vector3(DOOR_HW * 2.0, DOOR_H, 0.26)
	cs.shape = sh
	cs.position = Vector3(0, DOOR_H * 0.5, 0)
	d.add_child(cs)
	d.setup_hinge_visual(hinge, block)
	# lock visual
	if d.locked:
		var lock := add_sphere(Vector3(DOOR_HW - 0.03, 1.18, -0.08), 0.07, mats["gold"], hinge)
		d.locked_visual = lock
	# apply saved progress
	var unlocked: bool = d.unlock_flag != "" and GameData.has_flag(d.unlock_flag)
	if unlocked:
		d.locked = false
		d.is_open = true
		hinge.rotation.y = OPEN_ANGLE
		if d.locked_visual != null:
			d.locked_visual.visible = false
	doors.append(d)


# ------------------------------------------------------------------- per frame
func _process(delta: float) -> void:
	_time += delta
	# lamp flicker
	for l in lamps:
		var room: int = l["room"]
		if not rooms_light_on.get(room, true):
			continue
		var light: OmniLight3D = l["light"]
		var base: float = l["base"]
		var fl: float = l["flicker"]
		if fl > 0.0:
			var s: float = l["seed"]
			var k := 0.72 + 0.28 * sin(_time * 11.0 + s) * sin(_time * 6.3 + s * 1.7)
			var drop := sin(_time * 1.7 + s) * sin(_time * 0.9 + s * 3.0)
			if drop > 0.72:
				k *= 0.25
			light.light_energy = base * lerpf(1.0, k, fl)
		else:
			light.light_energy = base
	# pickup marker bob
	for m in markers:
		var node: Node3D = m["node"]
		if is_instance_valid(node):
			node.position.y = m["base_y"] + sin(_time * 2.4 + m["phase"]) * 0.035
			node.rotation.y = _time * 1.8 + m["phase"]
	# lightning + window flash
	_lightning_t -= delta
	if _lightning_t <= 0.0:
		_lightning_t = _rng.randf_range(9.0, 22.0)
		_flash = 1.0
		var pl = game.player if game != null else null
		if pl != null and game != null and game.state == "PLAYING":
			AudioManager.sfx("thunder_%d" % (1 + _rng.randi_range(0, 1)), -8.0, _rng.randf_range(0.85, 1.05))
			pl.add_shake(0.18)
	_flash = maxf(0.0, _flash - delta * 2.6)
	if window_mat != null:
		window_mat.set_shader_parameter("flash", _flash)
	if moon != null:
		moon.light_energy = 0.16 + _flash * 0.9
