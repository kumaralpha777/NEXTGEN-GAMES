class_name MenuBackdrop
extends Node3D
## Animated 3D main-menu backdrop: the Nightmare Express on a rainy night
## embankment, rolling fog, flickering carriage windows and lightning.

var env: Environment
var wenv: WorldEnvironment
var window_mat: ShaderMaterial
var cam: Camera3D
var lights: Array = []
var flicker_mats: Array = []
var rain: CPUParticles3D
var sun: DirectionalLight3D
var _t := 0.0
var _flash := 0.0
var _lightning_t := 5.0
var _rng := RandomNumberGenerator.new()
var bg_mat: ShaderMaterial
var fog_mats: Array = []


func _ready() -> void:
	_rng.seed = 1913
	_build()


func _mat(color: Color, rough: float = 0.85, metallic: float = 0.0, em: Color = Color.BLACK, energy: float = 0.0) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.albedo_color = color
	m.roughness = rough
	m.metallic = metallic
	if energy > 0.0:
		m.emission_enabled = true
		m.emission = em
		m.emission_energy_multiplier = energy
	return m


func _box(pos: Vector3, size: Vector3, mat: Material, rot: Vector3 = Vector3.ZERO) -> MeshInstance3D:
	var mi := MeshInstance3D.new()
	var bm := BoxMesh.new()
	bm.size = size
	mi.mesh = bm
	mi.material_override = mat
	mi.position = pos
	mi.rotation = rot
	add_child(mi)
	return mi


func _cyl(pos: Vector3, r: float, h: float, mat: Material, rot: Vector3 = Vector3.ZERO) -> MeshInstance3D:
	var mi := MeshInstance3D.new()
	var cm := CylinderMesh.new()
	cm.top_radius = r
	cm.bottom_radius = r
	cm.height = h
	cm.radial_segments = 14
	mi.mesh = cm
	mi.material_override = mat
	mi.position = pos
	mi.rotation = rot
	add_child(mi)
	return mi


func _build() -> void:
	env = Environment.new()
	env.background_mode = Environment.BG_COLOR
	env.background_color = Color(0.008, 0.012, 0.03)
	env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_color = Color(0.22, 0.26, 0.4)
	env.ambient_light_energy = 0.55
	env.fog_enabled = true
	env.fog_light_color = Color(0.05, 0.07, 0.12)
	env.fog_density = 0.022
	env.fog_sky_affect = 0.0
	env.tonemap_mode = Environment.TONE_MAPPER_FILMIC
	env.adjustment_enabled = true
	env.adjustment_brightness = 1.05
	env.adjustment_contrast = 1.08
	wenv = WorldEnvironment.new()
	wenv.environment = env
	add_child(wenv)
	sun = DirectionalLight3D.new()
	sun.light_color = Color(0.55, 0.66, 1.0)
	sun.light_energy = 0.35
	sun.rotation = Vector3(deg_to_rad(-42.0), deg_to_rad(-38.0), 0.0)
	sun.shadow_enabled = false
	add_child(sun)
	# far night panorama
	window_mat = ShaderMaterial.new()
	window_mat.shader = load("res://Shaders/window_scenery.gdshader")
	window_mat.set_shader_parameter("speed", 0.035)
	window_mat.set_shader_parameter("haze", 0.5)
	var bg := MeshInstance3D.new()
	var qm := QuadMesh.new()
	qm.size = Vector2(90, 26)
	bg.mesh = qm
	bg.material_override = window_mat
	bg.position = Vector3(0, 9.0, -52.0)
	add_child(bg)
	# ground, ballast, rails and sleepers
	var ground := _mat(Color(0.035, 0.04, 0.045), 0.95)
	_box(Vector3(2, -0.1, -18), Vector3(70, 0.2, 90), ground)
	var ballast := _mat(Color(0.08, 0.075, 0.07), 1.0)
	_box(Vector3(3.3, 0.12, -18), Vector3(5.0, 0.26, 90), ballast)
	var rail := _mat(Color(0.32, 0.3, 0.28), 0.35, 0.8)
	var sleeper := _mat(Color(0.11, 0.08, 0.06), 0.95)
	for z in range(-44, 12, 3):
		_box(Vector3(3.3, 0.27, z), Vector3(3.4, 0.08, 0.28), sleeper)
	for sx in [-1.0, 1.0]:
		_box(Vector3(3.3 + sx * 0.85, 0.38, -18), Vector3(0.1, 0.12, 90), rail)
	# the train: three carriages, engine at the far end
	var body := _mat(Color(0.035, 0.06, 0.075), 0.6, 0.35)
	var roof := _mat(Color(0.025, 0.03, 0.035), 0.7, 0.3)
	var gold := _mat(Color(0.6, 0.46, 0.2), 0.35, 0.7)
	var under := _mat(Color(0.02, 0.02, 0.025), 0.9)
	var win_mat := _mat(Color(1.0, 0.78, 0.45), 0.4, 0.0, Color(1.0, 0.72, 0.38), 2.2)
	var win_dim := _mat(Color(0.85, 0.7, 0.45), 0.4, 0.0, Color(0.9, 0.68, 0.38), 0.9)
	flicker_mats = [win_mat, win_dim]
	for i in 3:
		var zc := 2.0 - i * 12.6
		_box(Vector3(3.3, 2.25, zc), Vector3(3.0, 2.7, 12.0), body)
		_box(Vector3(3.3, 3.72, zc), Vector3(3.2, 0.34, 12.2), roof)
		_box(Vector3(3.3, 1.4, zc), Vector3(3.06, 0.1, 12.04), gold)
		_box(Vector3(3.3, 0.78, zc), Vector3(2.7, 0.4, 11.6), under)
		for w in 4:
			var wz := zc - 4.2 + w * 2.8
			_box(Vector3(1.785, 2.55, wz), Vector3(0.06, 0.95, 1.5), win_mat if (w + i) % 2 == 0 else win_dim)
			_box(Vector3(1.76, 2.55, wz), Vector3(0.05, 1.08, 0.07), gold)
		for wz in [-4.2, 4.2]:
			_cyl(Vector3(2.0, 0.52, zc + wz), 0.5, 0.16, under, Vector3(0, 0, PI * 0.5))
		var warm := OmniLight3D.new()
		warm.light_color = Color(1.0, 0.72, 0.4)
		warm.light_energy = 1.4
		warm.omni_range = 7.5
		warm.position = Vector3(0.6, 2.6, zc + 1.0)
		warm.shadow_enabled = false
		add_child(warm)
		lights.append({"light": warm, "base": 1.4, "seed": _rng.randf() * 20.0, "rate": _rng.randf_range(0.6, 1.8)})
	# locomotive silhouette with a red headlamp
	var zloc := -21.5
	_box(Vector3(3.3, 2.0, zloc), Vector3(3.0, 2.3, 5.5), roof)
	_cyl(Vector3(3.3, 3.0, zloc + 2.0), 0.42, 3.4, roof, Vector3(PI * 0.5, 0, 0))
	_box(Vector3(3.3, 3.6, zloc + 2.4), Vector3(0.8, 0.8, 0.8), roof)
	_cyl(Vector3(3.3, 3.15, zloc - 0.7), 0.25, 0.35, win_mat, Vector3(PI * 0.5, 0, 0))
	var head := OmniLight3D.new()
	head.light_color = Color(1.0, 0.75, 0.4)
	head.light_energy = 2.2
	head.omni_range = 10.0
	head.position = Vector3(3.3, 3.1, zloc - 1.4)
	add_child(head)
	lights.append({"light": head, "base": 2.2, "seed": 4.0, "rate": 0.4})
	# signal post with a red lamp
	_box(Vector3(-0.6, 2.3, -9.5), Vector3(0.12, 4.6, 0.12), under)
	var red := _mat(Color(1.0, 0.2, 0.12), 0.3, 0.0, Color(1.0, 0.15, 0.08), 4.0)
	var red_mat: Material = red
	red_mat = red
	var red_orb := MeshInstance3D.new()
	var sm := SphereMesh.new()
	sm.radius = 0.16
	sm.height = 0.32
	red_orb.mesh = sm
	red_orb.material_override = red_mat
	red_orb.position = Vector3(-0.6, 4.5, -9.5)
	add_child(red_orb)
	var red_l := OmniLight3D.new()
	red_l.light_color = Color(1.0, 0.2, 0.12)
	red_l.light_energy = 1.2
	red_l.omni_range = 6.0
	red_l.position = Vector3(-0.6, 4.5, -9.5)
	add_child(red_l)
	lights.append({"light": red_l, "base": 1.2, "seed": 9.0, "rate": 0.25, "red": true})
	# fog sheets
	var fog_shader: Shader = load("res://Shaders/fog_plane.gdshader")
	for i in 4:
		var fm := ShaderMaterial.new()
		fm.shader = fog_shader
		fm.set_shader_parameter("opacity", 0.3 - i * 0.04)
		fm.set_shader_parameter("speed", 0.02 + i * 0.012)
		fm.set_shader_parameter("tint", Color(0.45, 0.52, 0.66))
		var quad := MeshInstance3D.new()
		var q2 := QuadMesh.new()
		q2.size = Vector2(26, 5.5)
		quad.mesh = q2
		quad.material_override = fm
		quad.position = Vector3(0.5, 1.4 + i * 0.7, -1.0 - i * 4.5)
		add_child(quad)
		fog_mats.append(fm)
	# rain
	rain = CPUParticles3D.new()
	rain.amount = 260 if int(GameData.settings.get("quality", 1)) >= 1 else 90
	rain.lifetime = 1.1
	rain.preprocess = 1.0
	rain.emission_shape = CPUParticles3D.EMISSION_SHAPE_BOX
	rain.emission_box_extents = Vector3(9.0, 0.5, 10.0)
	rain.position = Vector3(1.0, 9.0, 2.0)
	rain.direction = Vector3(0.12, -1, 0)
	rain.spread = 3.0
	rain.gravity = Vector3(0, -14, 0)
	rain.initial_velocity_min = 9.0
	rain.initial_velocity_max = 13.0
	rain.scale_amount_min = 0.5
	rain.scale_amount_max = 1.0
	var drop := BoxMesh.new()
	drop.size = Vector3(0.012, 0.38, 0.012)
	var dm := _mat(Color(0.6, 0.68, 0.82), 0.3, 0.0, Color(0.5, 0.6, 0.8), 0.8)
	dm.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	dm.albedo_color = Color(0.6, 0.68, 0.82, 0.45)
	drop.material = dm
	rain.mesh = drop
	add_child(rain)
	# camera
	cam = Camera3D.new()
	cam.fov = 58.0
	cam.near = 0.05
	cam.far = 120.0
	cam.position = Vector3(-2.2, 1.75, 8.2)
	add_child(cam)
	cam.current = true
	_look_at(Vector3(2.6, 2.5, -6.0))


func _look_at(target: Vector3) -> void:
	if cam != null:
		cam.look_at(target, Vector3.UP)


func _process(delta: float) -> void:
	_t += delta
	# slow camera drift
	if cam != null:
		var px := -2.2 + sin(_t * 0.13) * 0.35
		var py := 1.75 + sin(_t * 0.21 + 0.6) * 0.12
		cam.position = Vector3(px, py, 8.2 + sin(_t * 0.09) * 0.3)
		_look_at(Vector3(2.6 + sin(_t * 0.1) * 0.4, 2.5 + sin(_t * 0.17) * 0.15, -6.0))
	# flickering carriage lights
	for l in lights:
		var light: OmniLight3D = l["light"]
		var s: float = l["seed"]
		var rate: float = l["rate"]
		var k := 0.75 + 0.25 * sin(_t * 7.0 * rate + s) * sin(_t * 3.1 * rate + s * 1.7)
		if sin(_t * 1.3 * rate + s) * sin(_t * 0.7 * rate + s * 2.0) > 0.74:
			k *= 0.2
		light.light_energy = l["base"] * lerpf(1.0, k, 0.75 if not l.get("red", false) else 0.35)
	if flicker_mats.size() == 2:
		var e := 2.2 * (0.82 + 0.18 * sin(_t * 9.0) * sin(_t * 4.1 + 1.0))
		if sin(_t * 0.9) > 0.93:
			e *= 0.3
		(flicker_mats[0] as StandardMaterial3D).emission_energy_multiplier = maxf(0.3, e)
	# lightning
	_lightning_t -= delta
	if _lightning_t <= 0.0:
		_lightning_t = _rng.randf_range(6.5, 15.0)
		_flash = 1.0
		AudioManager.sfx("thunder_%d" % (1 + _rng.randi_range(0, 1)), -9.0, _rng.randf_range(0.8, 1.0))
	_flash = maxf(0.0, _flash - delta * 2.2)
	window_mat.set_shader_parameter("flash", _flash)
	sun.light_energy = 0.35 + _flash * 1.6
	env.ambient_light_energy = 0.55 + _flash * 0.5
