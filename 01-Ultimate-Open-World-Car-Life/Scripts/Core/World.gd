class_name World
extends Node3D
## Builds and animates the open world: city, highway, river + bridges, village, mountain,
## props, lighting, day / night cycle and weather.

const SIG_LAMP_COUNT := 3

var mats: Dictionary = {}
var sun: DirectionalLight3D
var env: Environment
var world_env: WorldEnvironment
var sky_mat: ProceduralSkyMaterial

var time_of_day := 8.5
var day_speed := 0.055
var time_running := true
var weather := "clear"
var weather_timer := 70.0
var weather_intensity := 0.0
var wetness := 0.0
var quality := "medium"
var rain_particles: CPUParticles3D
var rain_splashes: CPUParticles3D
var _rain_follow: Node3D = null

var fuel_stations: Array = []
var lamp_positions: Array = []
var lamp_lights: Array = []
var signal_lamp_pos: Array = []
var signal_lamp_mm: MultiMesh
var _static_body: StaticBody3D
var _trees_pine: Array = []
var _trees_round: Array = []
var _rng := RandomNumberGenerator.new()
var _mesh_checks: Array = []
var built := false
var build_time_ms := 0.0


func _ready() -> void:
	# World is built explicitly by Main so the loading screen can be shown.
	pass


func build() -> void:
	var t0 := Time.get_ticks_msec()
	_rng.seed = 424242
	_make_materials()
	_setup_environment()
	_static_body = StaticBody3D.new()
	_static_body.name = "WorldCollision"
	_static_body.collision_layer = 1
	_static_body.collision_mask = 0
	add_child(_static_body)
	_build_static_geometry()
	_build_mountain()
	_build_trees()
	_build_signal_lamps()
	_build_bounds()
	_build_rain()
	_setup_lamp_pool()
	# Reflection probe for wet roads / water / glass
	var rp := ReflectionProbe.new()
	rp.size = Vector3(260, 80, 260)
	rp.origin_offset = Vector3(0, 12, 0)
	rp.intensity = 0.6
	rp.max_distance = 80.0
	rp.mesh_lod_threshold = 1.0
	rp.update_mode = ReflectionProbe.UPDATE_ONCE
	add_child(rp)
	apply_quality(str(GameData.setting("graphics")))
	set_weather("clear", true)
	_update_environment(0.0)
	built = true
	build_time_ms = float(Time.get_ticks_msec() - t0)


# ===========================================================================
# Materials
# ===========================================================================
func _tex(name: String) -> Texture2D:
	return load("res://Assets/textures/%s.png" % name)


func _tex_opt(name: String) -> Texture2D:
	var p := "res://Assets/textures/%s.png" % name
	if not ResourceLoader.exists(p):
		return null
	return load(p)


func _std(tex_name: String, rough: float = 0.9, metallic: float = 0.0, tile: Vector3 = Vector3.ONE) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	if tex_name != "":
		m.albedo_texture = _tex(tex_name)
		var n_tex := _tex_opt(tex_name + "_normal")
		if n_tex != null:
			m.normal_enabled = true
			m.normal_texture = n_tex
			m.normal_scale = 0.85
		var r_tex := _tex_opt(tex_name + "_roughness")
		if r_tex != null:
			m.roughness_texture = r_tex
			m.roughness_texture_channel = BaseMaterial3D.TEXTURE_CHANNEL_RED
	m.roughness = rough
	m.metallic = metallic
	m.uv1_scale = tile
	m.texture_filter = BaseMaterial3D.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS_ANISOTROPIC
	return m


func _facade(tex_name: String, emit_name: String) -> StandardMaterial3D:
	var m := _std(tex_name, 0.75, 0.05)
	m.emission_enabled = true
	m.emission = Color(1, 1, 1)
	m.emission_texture = _tex(emit_name)
	m.emission_energy_multiplier = 0.0
	m.emission_operator = BaseMaterial3D.EMISSION_OP_ADD
	return m


func _make_materials() -> void:
	mats["asphalt"] = _std("asphalt", 0.92)
	mats["concrete"] = _std("concrete", 0.88)
	mats["grass"] = _std("grass", 0.97)
	mats["roof"] = _std("roof", 0.85)
	mats["roof_red"] = _std("roof", 0.85)
	mats["roof_red"].albedo_color = Color(1.35, 0.5, 0.38)
	mats["roof_blue"] = _std("roof", 0.8)
	mats["roof_blue"].albedo_color = Color(0.55, 0.72, 1.25)
	mats["office"] = _facade("facade_office", "facade_office_emit")
	mats["commercial"] = _facade("facade_commercial", "facade_commercial_emit")
	mats["residential"] = _facade("facade_residential", "facade_residential_emit")
	var white := StandardMaterial3D.new()
	white.albedo_color = Color(0.88, 0.88, 0.84)
	white.roughness = 0.8
	mats["white"] = white
	var yellow := StandardMaterial3D.new()
	yellow.albedo_color = Color(0.95, 0.72, 0.12)
	yellow.roughness = 0.8
	mats["yellow"] = yellow
	var metal := StandardMaterial3D.new()
	metal.albedo_color = Color(0.48, 0.51, 0.56)
	metal.metallic = 0.7
	metal.roughness = 0.42
	mats["metal"] = metal
	var dark := StandardMaterial3D.new()
	dark.albedo_color = Color(0.07, 0.08, 0.10)
	dark.roughness = 0.8
	mats["dark"] = dark
	var lamp := StandardMaterial3D.new()
	lamp.albedo_color = Color(1.0, 0.95, 0.82)
	lamp.emission_enabled = true
	lamp.emission = Color(1.0, 0.88, 0.62)
	lamp.emission_energy_multiplier = 0.3
	mats["lamp"] = lamp
	var red := StandardMaterial3D.new()
	red.albedo_color = Color(0.9, 0.12, 0.1)
	red.emission_enabled = true
	red.emission = Color(1.0, 0.15, 0.1)
	red.emission_energy_multiplier = 0.35
	mats["red"] = red
	var water := ShaderMaterial.new()
	water.shader = load("res://Materials/water.gdshader")
	mats["water"] = water
	var terrain := _std("grass", 0.98)
	terrain.vertex_color_use_as_albedo = true
	mats["terrain"] = terrain
	var bark := StandardMaterial3D.new()
	bark.albedo_color = Color(0.30, 0.21, 0.14)
	bark.roughness = 1.0
	mats["trunk"] = bark
	var leaf := StandardMaterial3D.new()
	leaf.albedo_color = Color(1, 1, 1)
	leaf.vertex_color_use_as_albedo = true
	leaf.roughness = 0.95
	mats["leaf"] = leaf


# ===========================================================================
# Environment, sky, sun, weather
# ===========================================================================
func _setup_environment() -> void:
	sky_mat = ProceduralSkyMaterial.new()
	sky_mat.sun_angle_max = 18.0
	sky_mat.sun_curve = 0.12
	var sky := Sky.new()
	sky.sky_material = sky_mat
	sky.radiance_size = Sky.RADIANCE_SIZE_64
	env = Environment.new()
	env.background_mode = Environment.BG_SKY
	env.sky = sky
	env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_color = Color(0.55, 0.62, 0.78)
	env.ambient_light_energy = 0.6
	env.tonemap_mode = Environment.TONE_MAPPER_FILMIC
	env.tonemap_exposure = 1.05
	env.fog_enabled = true
	env.fog_light_color = Color(0.62, 0.72, 0.86)
	env.fog_density = 0.0012
	env.fog_sky_affect = 0.25
	# Volumetric fog (supported where renderer allows)
	env.volumetric_fog_enabled = true
	env.volumetric_fog_density = 0.012
	env.volumetric_fog_albedo = Color(0.72, 0.78, 0.9)
	env.volumetric_fog_emission = Color(0.0, 0.0, 0.0)
	env.volumetric_fog_anisotropy = 0.35
	env.volumetric_fog_length = 120.0
	env.volumetric_fog_detail_spread = 2.0
	# Glow / bloom
	env.glow_enabled = true
	env.glow_intensity = 0.6
	env.glow_strength = 0.9
	env.glow_bloom = 0.12
	env.glow_blend_mode = Environment.GLOW_BLEND_MODE_SOFTLIGHT
	env.glow_hdr_threshold = 0.95
	env.glow_hdr_scale = 2.0
	# Ambient occlusion
	env.ssao_enabled = true
	env.ssao_radius = 1.2
	env.ssao_intensity = 1.1
	env.ssao_power = 1.4
	env.ssao_detail = 0.5
	env.ssao_horizon = 0.06
	env.ssao_sharpness = 0.98
	# Color grading / adjustment
	env.adjustment_enabled = true
	env.adjustment_brightness = 1.02
	env.adjustment_contrast = 1.08
	env.adjustment_saturation = 1.06
	# Reflections: add a reflection probe via a node in build()
	world_env = WorldEnvironment.new()
	world_env.environment = env
	add_child(world_env)
	sun = DirectionalLight3D.new()
	sun.name = "Sun"
	sun.shadow_enabled = true
	sun.directional_shadow_mode = DirectionalLight3D.SHADOW_PARALLEL_4_SPLITS
	sun.directional_shadow_max_distance = 120.0
	sun.shadow_bias = 0.06
	sun.shadow_normal_bias = 1.6
	sun.directional_shadow_fade_start = 0.85
	add_child(sun)


func _setup_lamp_pool() -> void:
	for i in 8:
		var l := OmniLight3D.new()
		l.light_color = Color(1.0, 0.82, 0.55)
		l.light_energy = 0.0
		l.omni_range = 20.0
		l.omni_attenuation = 1.4
		l.shadow_enabled = false
		l.visible = false
		add_child(l)
		lamp_lights.append(l)


func _build_rain() -> void:
	rain_particles = CPUParticles3D.new()
	rain_particles.name = "Rain"
	rain_particles.emitting = false
	rain_particles.amount = 500
	rain_particles.lifetime = 0.7
	rain_particles.preprocess = 0.7
	rain_particles.local_coords = false
	rain_particles.emission_shape = CPUParticles3D.EMISSION_SHAPE_BOX
	rain_particles.emission_box_extents = Vector3(20, 1.0, 20)
	rain_particles.direction = Vector3(0.15, -1, 0.05)
	rain_particles.spread = 4.0
	rain_particles.initial_velocity_min = 24.0
	rain_particles.initial_velocity_max = 32.0
	rain_particles.gravity = Vector3(1.5, -8.0, 0.0)
	rain_particles.particle_flag_align_y = true
	var q := QuadMesh.new()
	q.size = Vector2(0.025, 0.65)
	var rm := StandardMaterial3D.new()
	rm.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	rm.albedo_color = Color(0.75, 0.82, 0.95, 0.45)
	rm.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	rm.cull_mode = BaseMaterial3D.CULL_DISABLED
	q.material = rm
	rain_particles.mesh = q
	rain_particles.visibility_aabb = AABB(Vector3(-25, -25, -25), Vector3(50, 50, 50))
	rain_particles.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	add_child(rain_particles)
	# Splash particles on ground
	rain_splashes = CPUParticles3D.new()
	rain_splashes.name = "RainSplashes"
	rain_splashes.emitting = false
	rain_splashes.amount = 220
	rain_splashes.lifetime = 0.35
	rain_splashes.preprocess = 0.35
	rain_splashes.local_coords = false
	rain_splashes.emission_shape = CPUParticles3D.EMISSION_SHAPE_BOX
	rain_splashes.emission_box_extents = Vector3(18, 0.1, 18)
	rain_splashes.direction = Vector3(0, 1, 0)
	rain_splashes.spread = 30.0
	rain_splashes.initial_velocity_min = 1.2
	rain_splashes.initial_velocity_max = 2.6
	rain_splashes.gravity = Vector3(0, -6.0, 0)
	var sq := QuadMesh.new()
	sq.size = Vector2(0.18, 0.18)
	var sm := StandardMaterial3D.new()
	sm.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	sm.albedo_color = Color(0.85, 0.9, 1.0, 0.5)
	sm.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	sm.cull_mode = BaseMaterial3D.CULL_DISABLED
	sq.material = sm
	rain_splashes.mesh = sq
	rain_splashes.visibility_aabb = AABB(Vector3(-25, -25, -25), Vector3(50, 50, 50))
	rain_splashes.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	add_child(rain_splashes)


func set_rain_follower(node: Node3D) -> void:
	_rain_follow = node


func _hour_color(h: float, keys: Array) -> Color:
	# keys: [[hour, Color], ...] sorted by hour
	if h <= keys[0][0]:
		return keys[0][1]
	for i in range(keys.size() - 1):
		var a: Array = keys[i]
		var b: Array = keys[i + 1]
		if h >= a[0] and h <= b[0]:
			var t: float = (h - float(a[0])) / maxf(0.001, float(b[0]) - float(a[0]))
			return (a[1] as Color).lerp(b[1] as Color, t)
	return keys[keys.size() - 1][1]


func _update_environment(delta: float) -> void:
	if time_running:
		time_of_day = fposmod(time_of_day + day_speed * delta, 24.0)
	var h := time_of_day
	var phase := (h - 6.0) / 24.0 * TAU
	var elev := sin(phase) # -1..1
	var is_day := elev > 0.0
	var day_t := clampf(elev, 0.0, 1.0)
	# sun / moon direction
	var yaw := (h / 24.0) * TAU + PI * 0.35
	var elevation := maxf(absf(elev) * 62.0, 6.0)
	var light_dir := Vector3(-sin(yaw) * cos(deg_to_rad(elevation)), -sin(deg_to_rad(elevation)), -cos(yaw) * cos(deg_to_rad(elevation)))
	if not is_day:
		light_dir.y = -maxf(0.35, absf(sin(deg_to_rad(elevation))))
		light_dir = light_dir.normalized()
	sun.global_transform = Transform3D(Basis.looking_at(light_dir, Vector3.UP), Vector3.ZERO)
	if is_day:
		var warm := 1.0 - smoothstep(0.0, 0.35, elev)
		sun.light_color = Color(1.0, 0.92, 0.82).lerp(Color(1.0, 0.55, 0.28), warm)
		sun.light_energy = lerpf(0.15, 1.2, smoothstep(0.0, 0.45, elev))
	else:
		sun.light_color = Color(0.55, 0.66, 1.0)
		sun.light_energy = 0.14
	# sky colors
	var day_cloud := _hour_color(h, [
		[0.0, Color(0.03, 0.04, 0.09)], [4.8, Color(0.05, 0.06, 0.14)], [6.2, Color(0.32, 0.26, 0.42)],
		[8.0, Color(0.28, 0.52, 0.9)], [12.0, Color(0.22, 0.48, 0.92)], [16.5, Color(0.26, 0.5, 0.88)],
		[18.3, Color(0.48, 0.3, 0.46)], [19.6, Color(0.2, 0.14, 0.3)], [21.0, Color(0.04, 0.05, 0.11)], [24.0, Color(0.03, 0.04, 0.09)]
	])
	var day_horizon := _hour_color(h, [
		[0.0, Color(0.06, 0.08, 0.16)], [4.8, Color(0.12, 0.12, 0.22)], [6.2, Color(0.95, 0.55, 0.35)],
		[8.0, Color(0.68, 0.8, 0.95)], [12.0, Color(0.62, 0.78, 0.96)], [16.5, Color(0.66, 0.8, 0.95)],
		[18.3, Color(1.0, 0.55, 0.3)], [19.6, Color(0.55, 0.28, 0.3)], [21.0, Color(0.08, 0.1, 0.18)], [24.0, Color(0.06, 0.08, 0.16)]
	])
	var cloud := 0.0
	if weather == "cloudy":
		cloud = 0.55
	elif weather == "rain":
		cloud = 0.8
	elif weather == "fog":
		cloud = 0.5
	var gray_top := Color(0.36, 0.4, 0.46) * lerpf(0.15, 1.0, day_t) + Color(0.03, 0.035, 0.05)
	var gray_hor := Color(0.52, 0.55, 0.6) * lerpf(0.15, 1.0, day_t) + Color(0.04, 0.045, 0.06)
	sky_mat.sky_top_color = day_cloud.lerp(gray_top, cloud * 0.85)
	sky_mat.sky_horizon_color = day_horizon.lerp(gray_hor, cloud * 0.8)
	sky_mat.ground_bottom_color = Color(0.06, 0.07, 0.09).lerp(Color(0.22, 0.24, 0.26), day_t * 0.5)
	sky_mat.ground_horizon_color = sky_mat.sky_horizon_color
	sky_mat.sun_angle_max = 24.0 if weather != "clear" else 12.0
	sky_mat.sun_curve = 0.1
	# ambient
	var amb_col := Color(0.12, 0.15, 0.26).lerp(Color(0.62, 0.68, 0.8), day_t)
	if cloud > 0.0:
		amb_col = amb_col.lerp(Color(0.42, 0.45, 0.5) * lerpf(0.3, 1.0, day_t) + Color(0.03, 0.04, 0.06), cloud * 0.5)
	env.ambient_light_color = amb_col
	env.ambient_light_energy = lerpf(0.42, 0.72, day_t) + cloud * 0.1
	# fog
	var fog_density := 0.0011
	match weather:
		"cloudy": fog_density = 0.0022
		"rain": fog_density = 0.0052
		"fog": fog_density = 0.011
		"clear":
			fog_density = 0.0011 + 0.0035 * smoothstep(0.3, 0.0, elev)
	env.fog_density = fog_density
	env.fog_light_color = amb_col.lerp(sky_mat.sky_horizon_color, 0.5)
	# artificial lighting at night
	var night := 1.0 - smoothstep(0.0, 0.22, elev)
	var emit := night
	mats["office"].emission_energy_multiplier = 1.15 * emit
	mats["commercial"].emission_energy_multiplier = 1.1 * emit
	mats["residential"].emission_energy_multiplier = 0.9 * emit
	mats["lamp"].emission_energy_multiplier = lerpf(0.25, 3.0, night)
	mats["red"].emission_energy_multiplier = lerpf(0.35, 1.6, night)
	# wet roads
	var wet_target := 1.0 if weather == "rain" else 0.0
	wetness = move_toward(wetness, wet_target, delta * 0.12)
	var asphalt: StandardMaterial3D = mats["asphalt"]
	asphalt.roughness = lerpf(0.92, 0.28, wetness)
	asphalt.metallic = lerpf(0.0, 0.25, wetness)
	var concrete: StandardMaterial3D = mats["concrete"]
	concrete.roughness = lerpf(0.88, 0.4, wetness)
	# rain particles
	var rain_amt := 0.0
	if weather == "rain":
		rain_amt = 1.0
	rain_particles.emitting = rain_amt > 0.1
	if rain_particles.emitting and _rain_follow != null:
		rain_particles.global_position = _rain_follow.global_position + Vector3(0, 16, 0)
		if rain_splashes != null:
			rain_splashes.emitting = true
			rain_splashes.global_position = _rain_follow.global_position + Vector3(0, 0.05, 0)
	else:
		if rain_splashes != null:
			rain_splashes.emitting = false
	Audio.set_rain(rain_amt * 0.9 + weather_intensity * 0.3)
	# lamp pool
	_update_lamp_pool(night)


func _update_lamp_pool(night: float) -> void:
	if lamp_lights.is_empty():
		return
	var center := Vector3.ZERO
	if _rain_follow != null:
		center = _rain_follow.global_position
	if night < 0.05:
		for l in lamp_lights:
			l.visible = false
		return
	# pick nearest lamps to the viewer
	var scored: Array = []
	for p in lamp_positions:
		var d := Vector2(p.x - center.x, p.z - center.z).length_squared()
		if d < 4900.0:
			scored.append([d, p])
	scored.sort_custom(func(a, b): return a[0] < b[0])
	for i in lamp_lights.size():
		var l: OmniLight3D = lamp_lights[i]
		if i < scored.size():
			l.visible = true
			l.global_position = scored[i][1] + Vector3(0, -0.4, 0)
			l.light_energy = night * 1.5
		else:
			l.visible = false


func set_weather(w: String, instant: bool = false) -> void:
	weather = w
	weather_timer = _rng.randf_range(55.0, 100.0)
	if instant:
		weather_intensity = 1.0
		if w == "rain":
			wetness = 1.0


func _process(delta: float) -> void:
	if not built:
		return
	_update_environment(delta)
	weather_timer -= delta
	if weather_timer <= 0.0:
		_cycle_weather()


signal weather_announce(weather: String)


func _cycle_weather() -> void:
	var options := ["clear", "clear", "cloudy", "cloudy", "rain", "fog"]
	var pick: String = options[_rng.randi() % options.size()]
	if pick == weather:
		pick = "clear" if weather != "clear" else "cloudy"
	set_weather(pick)
	weather_announce.emit(weather)


func apply_quality(q: String) -> void:
	quality = q
	var vp := get_viewport()
	if sun != null:
		match q:
			"low":
				sun.shadow_enabled = false
				sun.directional_shadow_max_distance = 75.0
			"medium":
				sun.shadow_enabled = true
				sun.directional_shadow_max_distance = 120.0
			_:
				sun.shadow_enabled = true
				sun.directional_shadow_max_distance = 180.0
	if env != null:
		match q:
			"low":
				env.ssao_enabled = false
				env.volumetric_fog_enabled = false
				env.glow_enabled = true
				env.glow_intensity = 0.35
			"medium":
				env.ssao_enabled = true
				env.volumetric_fog_enabled = true
				env.volumetric_fog_density = 0.010
				env.glow_enabled = true
				env.glow_intensity = 0.5
			_:
				env.ssao_enabled = true
				env.volumetric_fog_enabled = true
				env.volumetric_fog_density = 0.014
				env.glow_enabled = true
				env.glow_intensity = 0.7
	if vp != null:
		match q:
			"low":
				vp.scaling_3d_scale = 0.72
				vp.msaa_3d = Viewport.MSAA_DISABLED
				vp.screen_space_aa = Viewport.SCREEN_SPACE_AA_DISABLED
			"medium":
				vp.scaling_3d_scale = 1.0
				vp.msaa_3d = Viewport.MSAA_DISABLED
				vp.screen_space_aa = Viewport.SCREEN_SPACE_AA_DISABLED
			_:
				vp.scaling_3d_scale = 1.0
				vp.msaa_3d = Viewport.MSAA_2X
				vp.screen_space_aa = Viewport.SCREEN_SPACE_AA_DISABLED
	if rain_particles != null:
		match q:
			"low": rain_particles.amount = 220
			"medium": rain_particles.amount = 450
			_: rain_particles.amount = 700
	if rain_splashes != null:
		match q:
			"low": rain_splashes.amount = 90
			"medium": rain_splashes.amount = 180
			_: rain_splashes.amount = 260


# ===========================================================================
# Static geometry
# ===========================================================================
func _add_collider(x0: float, y0: float, z0: float, x1: float, y1: float, z1: float) -> void:
	var cs := CollisionShape3D.new()
	var shape := BoxShape3D.new()
	shape.size = Vector3(absf(x1 - x0), absf(y1 - y0), absf(z1 - z0))
	cs.shape = shape
	cs.position = Vector3((x0 + x1) * 0.5, (y0 + y1) * 0.5, (z0 + z1) * 0.5)
	_static_body.add_child(cs)


func _add_meshes(b: MeshKit.Builder, shadows: bool = true) -> void:
	var meshes: Dictionary = b.build()
	for key in meshes:
		var mi := MeshInstance3D.new()
		mi.mesh = meshes[key]
		mi.material_override = mats.get(key)
		mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_ON if shadows else GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		mi.name = "Geo_" + str(key)
		add_child(mi)
		_mesh_checks.append({"name": str(key), "mesh": meshes[key]})


func _add_tree(pos: Vector3, kind: String, scale: float = 1.0) -> void:
	if kind == "pine":
		_trees_pine.append({"p": pos, "s": scale})
	else:
		_trees_round.append({"p": pos, "s": scale})


func _build_static_geometry() -> void:
	var b := MeshKit.Builder.new()
	_build_lots_and_sidewalks(b)
	_build_roads(b)
	_build_blocks(b)
	_build_highway(b)
	_build_river(b)
	_build_bridges(b)
	_build_village_roads(b)
	_build_street_lamps(b)
	_build_signals(b)
	_add_meshes(b)


func _build_lots_and_sidewalks(b: MeshKit.Builder) -> void:
	for bi in WorldLayout.BLOCKS:
		for bj in WorldLayout.BLOCKS:
			var r := WorldLayout.block_rect(bi, bj)
			var x0 := r.position.x
			var z0 := r.position.y
			var x1 := r.end.x
			var z1 := r.end.y
			var s := WorldLayout.SIDEWALK
			# sidewalk ring
			b.flat("concrete", x0 - s, z0 - s, x1 + s, z0, 0.03, 6.0)
			b.flat("concrete", x0 - s, z1, x1 + s, z1 + s, 0.03, 6.0)
			b.flat("concrete", x0 - s, z0, x0, z1, 0.03, 6.0)
			b.flat("concrete", x1, z0, x1 + s, z1, 0.03, 6.0)
			var t := WorldLayout.block_type(bi, bj)
			var lot_key := "concrete"
			if t == "park" or t == "residential":
				lot_key = "grass"
			b.flat(lot_key, x0, z0, x1, z1, 0.025, 8.0)


func _build_roads(b: MeshKit.Builder) -> void:
	var gmin := WorldLayout.GRID_MIN
	var gmax := WorldLayout.GRID_MAX
	var rh := WorldLayout.ROAD_HALF
	var x := gmin
	while x <= gmax + 0.01:
		b.flat("asphalt", x - rh, gmin - rh, x + rh, gmax + rh, 0.02, 8.0)
		x += WorldLayout.GRID_STEP
	var z := gmin
	while z <= gmax + 0.01:
		b.flat("asphalt", gmin - rh, z - rh, gmax + rh, z + rh, 0.02, 8.0)
		z += WorldLayout.GRID_STEP
	# connectors from the outer ring road to the highway
	b.flat("asphalt", -rh, -511.0, rh, -394.0, 0.025, 8.0) # north
	b.flat("asphalt", -rh, 394.0, rh, 511.0, 0.025, 8.0) # south
	b.flat("asphalt", -511.0, -rh, -394.0, rh, 0.025, 8.0) # west
	b.flat("asphalt", 394.0, -6.5, 790.0, 6.5, 0.025, 8.0) # east + bridge + village main
	_build_city_markings(b)


func _build_city_markings(b: MeshKit.Builder) -> void:
	var lines: Array = []
	for k in range(-4, 5):
		lines.append(float(k) * WorldLayout.GRID_STEP)
	for lx in lines:
		for k in range(-4, 4):
			var z0: float = float(k) * 100.0 + 9.0
			var z1: float = float(k + 1) * 100.0 - 9.0
			var pts := PackedVector3Array([Vector3(lx, 0, z0), Vector3(lx, 0, z1)])
			_path_stripe(b, "white", pts, 0.0, 0.16, 0.035, 3.0, 4.5)
			b.quad("white", Vector3(lx + 5.35, 0.035, z0), Vector3(lx + 5.47, 0.035, z0), Vector3(lx + 5.47, 0.035, z1), Vector3(lx + 5.35, 0.035, z1), Vector3(0, 1, 0))
			b.quad("white", Vector3(lx - 5.47, 0.035, z0), Vector3(lx - 5.35, 0.035, z0), Vector3(lx - 5.35, 0.035, z1), Vector3(lx - 5.47, 0.035, z1), Vector3(0, 1, 0))
	for lz in lines:
		for k in range(-4, 4):
			var x0: float = float(k) * 100.0 + 9.0
			var x1: float = float(k + 1) * 100.0 - 9.0
			var pts := PackedVector3Array([Vector3(x0, 0, lz), Vector3(x1, 0, lz)])
			_path_stripe(b, "white", pts, 0.0, 0.16, 0.035, 3.0, 4.5)
			b.flat("white", x0, lz + 5.35, x1, lz + 5.47, 0.035, 1.0)
			b.flat("white", x0, lz - 5.47, x1, lz - 5.35, 0.035, 1.0)
	# crosswalks + stop lines at signalized intersections
	for ix in range(-WorldLayout.SIGNAL_RANGE, WorldLayout.SIGNAL_RANGE + 1):
		for iz in range(-WorldLayout.SIGNAL_RANGE, WorldLayout.SIGNAL_RANGE + 1):
			var cx := float(ix) * 100.0
			var cz := float(iz) * 100.0
			for dir in [Vector2(1, 0), Vector2(-1, 0), Vector2(0, 1), Vector2(0, -1)]:
				_crosswalk(b, cx, cz, dir.x, dir.y)


func _crosswalk(b: MeshKit.Builder, cx: float, cz: float, nx: float, nz: float) -> void:
	var n := Vector2(nx, nz)
	var p := Vector2(-nz, nx)
	var c := Vector2(cx, cz) + n * 7.7
	var half_n := 1.1
	var total_w := 5.2
	for i in 6:
		var off := -total_w + (float(i) + 0.5) * (total_w * 2.0 / 6.0)
		var w := 0.48
		var qa := c - n * half_n - p * (off + w)
		var qb := c - n * half_n - p * (off - w)
		var qc := c + n * half_n - p * (off - w)
		var qd := c + n * half_n - p * (off + w)
		# clockwise from above for any direction
		b.quad("white", Vector3(qa.x, 0.036, qa.y), Vector3(qd.x, 0.036, qd.y), Vector3(qc.x, 0.036, qc.y), Vector3(qb.x, 0.036, qb.y), Vector3(0, 1, 0))


## Dashed or solid stripe following a polyline at a lateral offset.
func _path_stripe(b: MeshKit.Builder, key: String, pts: PackedVector3Array, offset: float, width: float, y: float, dash: float, gap: float, y_from_pts: bool = false) -> void:
	var period := dash + gap
	if gap <= 0.0:
		dash = 1.0e9
		period = 1.0e9
	var acc := 0.0
	var hw := width * 0.5
	for i in range(pts.size() - 1):
		var p0 := pts[i]
		var p1 := pts[i + 1]
		var dx := p1.x - p0.x
		var dz := p1.z - p0.z
		var seg_len := sqrt(dx * dx + dz * dz)
		if seg_len < 0.0001:
			continue
		var dir := Vector3(dx / seg_len, 0, dz / seg_len)
		var right := Vector3(-dir.z, 0, dir.x)
		var t := 0.0
		while t < seg_len:
			var s := fposmod(acc + t, period)
			if s < dash:
				var run: float = minf(dash - s, seg_len - t)
				var ya := (p0.y + (p1.y - p0.y) * (t / seg_len) if y_from_pts else 0.0) + y
				var yb := (p0.y + (p1.y - p0.y) * ((t + run) / seg_len) if y_from_pts else 0.0) + y
				var a := p0 + dir * t + right * (offset - hw)
				var bb := p0 + dir * t + right * (offset + hw)
				var c := p0 + dir * (t + run) + right * (offset + hw)
				var d := p0 + dir * (t + run) + right * (offset - hw)
				a.y = ya
				bb.y = ya
				c.y = yb
				d.y = yb
				# clockwise from above: left-start, left-end, right-end, right-start
				b.quad(key, a, d, c, bb, Vector3(0, 1, 0))
				t += run
			else:
				t += minf(period - s, seg_len - t)
		acc += seg_len


# ===========================================================================
# City blocks
# ===========================================================================
func _build_blocks(b: MeshKit.Builder) -> void:
	for bi in WorldLayout.BLOCKS:
		for bj in WorldLayout.BLOCKS:
			var rng := RandomNumberGenerator.new()
			rng.seed = 7919 + bi * 131 + bj * 977
			var r := WorldLayout.block_rect(bi, bj)
			var t := WorldLayout.block_type(bi, bj)
			match t:
				"garage": _block_garage(b, r)
				"fuel": _block_fuel(b, r)
				"park": _block_park(b, r, rng)
				"parking": _block_parking(b, r, rng, 2)
				"construction": _block_construction(b, r, rng)
				"downtown": _block_downtown(b, r, rng)
				"commercial": _block_commercial(b, r, rng)
				_: _block_residential(b, r, rng)


func _add_building(b: MeshKit.Builder, x0: float, z0: float, x1: float, z1: float, y0: float, h: float, wall_key: String, roof_key: String = "roof", uv_w: float = 12.0, uv_h: float = 14.0, v_off: float = 0.0) -> void:
	b.box(wall_key, x0, y0, z0, x1, y0 + h, z1, uv_w, uv_h, roof_key, v_off)
	_add_collider(x0, y0, z0, x1, y0 + h, z1)


func _block_downtown(b: MeshKit.Builder, r: Rect2, rng: RandomNumberGenerator) -> void:
	var c := r.get_center()
	var dist_center := Vector2(c.x, c.y).length()
	var w := rng.randf_range(46.0, 60.0)
	var d := rng.randf_range(46.0, 60.0)
	var max_h := lerpf(105.0, 48.0, clampf(dist_center / 320.0, 0.0, 1.0))
	var h := rng.randf_range(max_h * 0.55, max_h)
	var x0 := c.x - w * 0.5
	var z0 := c.y - d * 0.5
	var x1 := c.x + w * 0.5
	var z1 := c.y + d * 0.5
	# podium
	_add_building(b, x0 - 3.0, z0 - 3.0, x1 + 3.0, z1 + 3.0, 0.0, 7.5, "commercial", "roof", 14.0, 12.0, rng.randf())
	# tower
	var wall := "office" if rng.randf() < 0.75 else "commercial"
	_add_building(b, x0, z0, x1, z1, 7.5, h, wall, "roof", 16.0, 16.0, rng.randf())
	# recessed upper tier
	if h > 40.0:
		var tw := (x1 - x0) * 0.62
		var td := (z1 - z0) * 0.62
		_add_building(b, c.x - tw * 0.5, c.y - td * 0.5, c.x + tw * 0.5, c.y + td * 0.5, 7.5 + h, rng.randf_range(8.0, 18.0), wall, "roof", 14.0, 14.0, rng.randf())
		b.cylinder_y("metal", c.x, c.y, 7.5 + h + 16.0, 7.5 + h + 30.0, 0.25, 6)
	# plaza trees at the corners of the block
	for corner in [Vector2(r.position.x + 5, r.position.y + 5), Vector2(r.end.x - 5, r.position.y + 5), Vector2(r.position.x + 5, r.end.y - 5), Vector2(r.end.x - 5, r.end.y - 5)]:
		_add_tree(Vector3(corner.x, 0.025, corner.y), "round", rng.randf_range(0.75, 1.0))


func _block_commercial(b: MeshKit.Builder, r: Rect2, rng: RandomNumberGenerator) -> void:
	var p := r.position
	var e := r.end
	# two buildings with a small plaza between them
	var h1 := rng.randf_range(12.0, 32.0)
	var h2 := rng.randf_range(10.0, 26.0)
	var wall1 := "office" if rng.randf() < 0.35 else "commercial"
	var wall2 := "commercial" if rng.randf() < 0.7 else "office"
	var w1 := rng.randf_range(26.0, 34.0)
	var w2 := rng.randf_range(24.0, 34.0)
	var z0 := p.y + 7.0
	var z1 := z0 + rng.randf_range(28.0, 44.0)
	_add_building(b, p.x + 6.0, z0, p.x + 6.0 + w1, z1, 0.0, h1, wall1, "roof", 13.0, 13.0, rng.randf())
	var x2b := e.x - 6.0 - w2
	var z2b := p.y + 8.0
	var z2e := z2b + rng.randf_range(26.0, 42.0)
	_add_building(b, x2b, z2b, e.x - 6.0, z2e, 0.0, h2, wall2, "roof", 13.0, 13.0, rng.randf())
	# rooftop details
	for k in 2:
		var rx := p.x + 12.0 + rng.randf() * (w1 - 12.0)
		var rz := z0 + 6.0 + rng.randf() * (z1 - z0 - 12.0)
		b.box("metal", rx - 2.0, h1, rz - 1.5, rx + 2.0, h1 + 1.6, rz + 1.5, 2.0, 2.0, "metal")
	# trees in the plaza and along the back
	for k in 3:
		_add_tree(Vector3(rng.randf_range(p.x + 8.0, e.x - 8.0), 0.025, rng.randf_range(e.y - 12.0, e.y - 5.0)), "round", rng.randf_range(0.7, 1.05))
	if rng.randf() < 0.6:
		_add_tree(Vector3(p.x + 14.0 + rng.randf() * 50.0, 0.025, p.y + 4.0), "round", 0.8)


func _block_residential(b: MeshKit.Builder, r: Rect2, rng: RandomNumberGenerator) -> void:
	var p := r.position
	var e := r.end
	if rng.randf() < 0.35:
		# small apartment blocks
		var h := rng.randf_range(14.0, 24.0)
		_add_building(b, p.x + 8.0, p.y + 8.0, p.x + 38.0, p.y + 36.0, 0.0, h, "commercial", "roof", 12.0, 12.0, rng.randf())
		_add_building(b, e.x - 38.0, e.y - 38.0, e.x - 8.0, e.y - 8.0, 0.0, rng.randf_range(12.0, 22.0), "residential", "roof_red", 12.0, 12.0, rng.randf())
		for k in 4:
			_add_tree(Vector3(rng.randf_range(p.x + 6.0, e.x - 6.0), 0.025, rng.randf_range(p.y + 44.0, e.y - 6.0)), "round", rng.randf_range(0.7, 1.0))
		return
	# houses in a 2x2 arrangement
	var roof_keys := ["roof_red", "roof_blue", "roof"]
	var lots := [
		Vector2(p.x + 5.0, p.y + 6.0), Vector2(e.x - 31.0, p.y + 6.0),
		Vector2(p.x + 5.0, e.y - 30.0), Vector2(e.x - 31.0, e.y - 30.0)
	]
	for i in lots.size():
		if i == 3 and rng.randf() < 0.35:
			# small garden instead of a house
			for k in 2:
				_add_tree(Vector3(e.x - 22.0 + rng.randf() * 14.0, 0.025, e.y - 22.0 + rng.randf() * 14.0), "round", rng.randf_range(0.8, 1.1))
			continue
		var hx: float = lots[i].x
		var hz: float = lots[i].y
		var hw := rng.randf_range(11.0, 14.0)
		var hd := rng.randf_range(9.0, 11.0)
		var wall_h := rng.randf_range(4.2, 5.4)
		var roof_key: String = roof_keys[rng.randi() % roof_keys.size()]
		_add_building(b, hx, hz, hx + hw, hz + hd, 0.0, wall_h, "residential", roof_key, 10.0, 9.0, rng.randf())
		b.gable_roof(roof_key, "residential", hx - 0.4, wall_h, hz - 0.4, hx + hw + 0.4, wall_h + rng.randf_range(2.4, 3.4), hz + hd + 0.4, rng.randf() < 0.5, 6.0)
		# chimney
		b.box("dark", hx + hw * 0.7, wall_h + 1.0, hz + hd * 0.35, hx + hw * 0.7 + 0.7, wall_h + 3.6, hz + hd * 0.35 + 0.7, 1.0, 1.0, "dark")
		# yard tree
		_add_tree(Vector3(hx + hw + 5.0, 0.025, hz + hd + 4.5), "round" if rng.randf() < 0.75 else "pine", rng.randf_range(0.75, 1.15))


func _block_park(b: MeshKit.Builder, r: Rect2, rng: RandomNumberGenerator) -> void:
	var p := r.position
	var e := r.end
	var c := r.get_center()
	# crossing paths
	b.flat("concrete", c.x - 2.5, p.y, c.x + 2.5, e.y, 0.04, 6.0)
	b.flat("concrete", p.x, c.y - 2.5, e.x, c.y + 2.5, 0.041, 6.0)
	for i in 16:
		var tx := rng.randf_range(p.x + 5.0, e.x - 5.0)
		var tz := rng.randf_range(p.y + 5.0, e.y - 5.0)
		if absf(tx - c.x) < 5.0 or absf(tz - c.y) < 5.0:
			continue
		_add_tree(Vector3(tx, 0.025, tz), "round" if rng.randf() < 0.7 else "pine", rng.randf_range(0.8, 1.3))
	# benches
	for k in 4:
		var bx := c.x + (8.0 if k % 2 == 0 else -8.0)
		var bz := c.y + (10.0 if k < 2 else -10.0)
		b.box("dark", bx - 0.9, 0.04, bz - 0.3, bx + 0.9, 0.55, bz + 0.3, 1.0, 1.0, "dark")


func _block_parking(b: MeshKit.Builder, r: Rect2, rng: RandomNumberGenerator, parked: int) -> void:
	var p := r.position
	var e := r.end
	# bay lines along the west edge
	var lx := p.x + 4.0
	while lx < p.x + 26.0:
		b.flat("white", lx - 0.06, p.y + 12.0, lx + 0.06, p.y + 20.0, 0.04, 1.0)
		b.flat("white", lx - 0.06, e.y - 20.0, lx + 0.06, e.y - 12.0, 0.04, 1.0)
		lx += 3.1
	# a few parked cars in the north-west bays
	var specs := CarCatalog.CARS
	for i in parked:
		var spec: Dictionary = specs[(rng.randi() + i) % 5]
		var car := CarKit.build_parked_car(spec)
		add_child(car)
		var px := p.x + 6.2 + i * 3.1
		var pz := p.y + 16.0
		car.position = Vector3(px, 0.0, pz)
		car.rotation.y = PI if i % 2 == 0 else 0.0
		_add_collider(px - 1.0, 0.0, pz - 2.3, px + 1.0, 1.4, pz + 2.3)
	# lamp posts
	for k in 2:
		var lxp: float = p.x + 10.0 + k * 50.0
		b.cylinder_y("metal", lxp, e.y - 8.0, 0.03, 6.0, 0.08, 6)
		b.box("lamp", lxp - 0.3, 5.95, e.y - 8.3, lxp + 0.3, 6.1, e.y - 7.7, 1.0, 1.0, "lamp")


func _block_construction(b: MeshKit.Builder, r: Rect2, rng: RandomNumberGenerator) -> void:
	var p := r.position
	var e := r.end
	var c := r.get_center()
	# half built structure
	_add_building(b, p.x + 8.0, p.y + 8.0, p.x + 34.0, p.y + 30.0, 0.0, 6.0, "commercial", "roof", 12.0, 10.0, rng.randf())
	_add_building(b, p.x + 12.0, p.y + 12.0, p.x + 30.0, p.y + 26.0, 6.0, 4.0, "commercial", "roof", 12.0, 10.0, rng.randf())
	# crane
	var cx := e.x - 16.0
	var cz := e.y - 18.0
	b.box("metal", cx - 0.7, 0.03, cz - 0.7, cx + 0.7, 28.0, cz + 0.7, 2.0, 2.0, "metal")
	b.box("yellow", cx - 14.0, 27.2, cz - 0.45, cx + 20.0, 28.0, cz + 0.45, 2.0, 2.0, "yellow")
	b.box("dark", cx + 16.0, 25.4, cz - 0.8, cx + 19.0, 27.2, cz + 0.8, 1.0, 1.0, "dark")
	_add_collider(cx - 1.0, 0.0, cz - 1.0, cx + 1.0, 28.0, cz + 1.0)
	# material piles
	for k in 3:
		var mx := p.x + 44.0 + rng.randf() * 22.0
		var mz := e.y - 14.0 - rng.randf() * 14.0
		b.box("concrete" if k % 2 == 0 else "yellow", mx - 2.0, 0.03, mz - 1.2, mx + 2.0, 1.2, mz + 1.2, 3.0, 3.0, "dark")
		_add_collider(mx - 2.0, 0.0, mz - 1.2, mx + 2.0, 1.2, mz + 1.2)
	# barriers around
	for k in 5:
		var bx := p.x + 40.0 + k * 7.0
		b.box("yellow", bx, 0.03, e.y - 4.0, bx + 4.0, 0.9, e.y - 3.5, 2.0, 2.0, "yellow")


func _block_fuel(b: MeshKit.Builder, r: Rect2) -> void:
	var p := r.position
	var e := r.end
	var c := r.get_center()
	fuel_stations.append(Vector3(c.x, 0.0, c.y))
	# shop at the back
	_add_building(b, c.x - 9.0, p.y + 4.0, c.x + 9.0, p.y + 15.0, 0.0, 4.6, "commercial", "roof", 10.0, 8.0, 0.1)
	b.box("red", c.x - 3.0, 4.6, p.y + 3.85, c.x + 3.0, 5.6, p.y + 4.05, 1.0, 1.0, "red")
	# canopy
	var cx0 := c.x - 14.0
	var cx1 := c.x + 14.0
	var cz0 := c.y - 8.0
	var cz1 := c.y + 10.0
	for sx in [-1.0, 1.0]:
		for sz in [-1.0, 1.0]:
			var px: float = c.x + sx * 11.0
			var pz: float = c.y + sz * 6.0
			b.box("metal", px - 0.25, 0.03, pz - 0.25, px + 0.25, 5.2, pz + 0.25, 2.0, 2.0, "metal")
			_add_collider(px - 0.3, 0.0, pz - 0.3, px + 0.3, 5.2, pz + 0.3)
	b.box("dark", cx0, 5.2, cz0, cx1, 5.7, cz1, 6.0, 6.0, "red")
	b.box("lamp", cx0 + 1.5, 5.12, cz0 + 1.5, cx1 - 1.5, 5.2, cz1 - 1.5, 3.0, 3.0, "lamp")
	# pumps
	for sx in [-3.6, 3.6]:
		var px: float = c.x + sx
		var pz: float = c.y + 1.0
		b.box("red", px - 0.5, 0.03, pz - 0.35, px + 0.5, 1.75, pz + 0.35, 1.0, 1.0, "dark")
		b.box("white", px - 0.42, 1.2, pz - 0.37, px + 0.42, 1.55, pz + 0.37, 1.0, 1.0, "white")
		_add_collider(px - 0.5, 0.0, pz - 0.35, px + 0.5, 1.75, pz + 0.35)
	# price sign at the road side
	b.box("metal", c.x - 0.12, 0.03, e.y - 2.2, c.x + 0.12, 5.0, e.y - 2.0, 1.0, 1.0, "metal")
	b.box("red", c.x - 1.3, 5.0, e.y - 2.25, c.x + 1.3, 6.4, e.y - 1.95, 1.0, 1.0, "red")


func _block_garage(b: MeshKit.Builder, r: Rect2) -> void:
	var p := r.position
	var e := r.end
	var c := r.get_center()
	# garage building on the north side
	_add_building(b, p.x + 5.0, p.y + 2.0, e.x - 5.0, p.y + 17.0, 0.0, 7.0, "commercial", "roof", 12.0, 10.0, 0.15)
	# big door
	b.box("dark", c.x - 7.0, 0.03, p.y + 16.95, c.x + 7.0, 5.4, p.y + 17.08, 3.0, 3.0, "dark")
	# glowing sign band above the door
	b.box("red", c.x - 9.0, 5.6, p.y + 16.9, c.x + 9.0, 6.7, p.y + 17.1, 1.0, 1.0, "red")
	b.box("lamp", c.x - 0.25, 5.82, p.y + 16.86, c.x + 0.25, 6.48, p.y + 16.9, 1.0, 1.0, "lamp")
	b.box("lamp", c.x - 6.0, 5.82, p.y + 16.86, c.x - 5.5, 6.48, p.y + 16.9, 1.0, 1.0, "lamp")
	b.box("lamp", c.x + 5.5, 5.82, p.y + 16.86, c.x + 6.0, 6.48, p.y + 16.9, 1.0, 1.0, "lamp")
	# showcase pad
	var sp := WorldLayout.SHOWCASE_POS
	b.flat("dark", sp.x - 5.5, sp.z - 8.0, sp.x + 5.5, sp.z + 8.0, 0.045, 4.0)
	b.flat("yellow", sp.x - 5.9, sp.z - 8.4, sp.x + 5.9, sp.z - 8.0, 0.046, 1.0)
	b.flat("yellow", sp.x - 5.9, sp.z + 8.0, sp.x + 5.9, sp.z + 8.4, 0.046, 1.0)
	b.flat("yellow", sp.x - 5.9, sp.z - 8.4, sp.x - 5.5, sp.z + 8.4, 0.046, 1.0)
	b.flat("yellow", sp.x + 5.5, sp.z - 8.4, sp.x + 5.9, sp.z + 8.4, 0.046, 1.0)
	# lamp posts beside the pad
	for sx in [-8.0, 8.0]:
		var lx: float = sp.x + sx
		var lz: float = sp.z + 9.5
		b.cylinder_y("metal", lx, lz, 0.03, 6.2, 0.09, 6)
		b.box("lamp", lx - 0.35, 6.1, lz - 0.35, lx + 0.35, 6.28, lz + 0.35, 1.0, 1.0, "lamp")
		lamp_positions.append(Vector3(lx, 6.2, lz))


# ===========================================================================
# Highway, river, bridges, village
# ===========================================================================
func _build_highway(b: MeshKit.Builder) -> void:
	var path := WorldLayout.highway_path(3.0)
	b.ribbon("asphalt", path, WorldLayout.HW_HALF, 8.0, 0.03)
	_path_stripe(b, "white", path, -5.25, 0.16, 0.045, 4.0, 6.0)
	_path_stripe(b, "white", path, 5.25, 0.16, 0.045, 4.0, 6.0)
	_path_stripe(b, "white", path, -9.4, 0.16, 0.045, 1.0, 0.0)
	_path_stripe(b, "white", path, 9.4, 0.16, 0.045, 1.0, 0.0)
	_path_stripe(b, "yellow", path, -1.7, 0.16, 0.045, 1.0, 0.0)
	_path_stripe(b, "yellow", path, 1.7, 0.16, 0.045, 1.0, 0.0)
	# guard rails on both sides (skip river spans; bridges get concrete parapets)
	var land_pts := PackedVector3Array()
	for p in path:
		if p.x < WorldLayout.RIVER_X0 - 4.0 or p.x > WorldLayout.RIVER_X1 + 4.0:
			land_pts.append(p)
		else:
			if land_pts.size() > 1:
				b.low_wall("metal", land_pts, -WorldLayout.HW_HALF - 0.35, 0.75, 0.18, 4.0)
				b.low_wall("metal", land_pts, WorldLayout.HW_HALF + 0.17, 0.75, 0.18, 4.0)
			land_pts = PackedVector3Array()
	if land_pts.size() > 1:
		b.low_wall("metal", land_pts, -WorldLayout.HW_HALF - 0.35, 0.75, 0.18, 4.0)
		b.low_wall("metal", land_pts, WorldLayout.HW_HALF + 0.17, 0.75, 0.18, 4.0)
	# highway light poles every ~50 m
	var acc := 0.0
	var next_pole := 20.0
	var side := 1.0
	for i in range(path.size() - 1):
		var p0 := path[i]
		var p1 := path[i + 1]
		var seg := Vector2(p1.x - p0.x, p1.z - p0.z).length()
		acc += seg
		if acc >= next_pole:
			next_pole += 55.0
			var d := (p1 - p0)
			d.y = 0.0
			d = d.normalized()
			var right := Vector3(-d.z, 0, d.x)
			var pos := p0 + right * (side * (WorldLayout.HW_HALF + 1.2))
			side = -side
			b.cylinder_y("metal", pos.x, pos.z, 0.0, 9.0, 0.12, 6)
			b.box("metal", minf(pos.x, pos.x - right.x * 3.0 * side) - 0.08, 8.85, minf(pos.z, pos.z - right.z * 3.0 * side) - 0.08,
				maxf(pos.x, pos.x - right.x * 3.0 * side) + 0.08, 9.0, maxf(pos.z, pos.z - right.z * 3.0 * side) + 0.08, 2.0, 2.0, "metal")
			b.box("lamp", pos.x - right.x * 3.0 * side - 0.4, 8.7, pos.z - right.z * 3.0 * side - 0.4,
				pos.x - right.x * 3.0 * side + 0.4, 8.86, pos.z - right.z * 3.0 * side + 0.4, 1.0, 1.0, "lamp")
			if lamp_positions.size() < 900:
				lamp_positions.append(Vector3(pos.x - right.x * 3.0 * side, 8.8, pos.z - right.z * 3.0 * side))


func _build_river(b: MeshKit.Builder) -> void:
	var x0 := WorldLayout.RIVER_X0
	var x1 := WorldLayout.RIVER_X1
	var z0 := WorldLayout.RIVER_Z0
	var z1 := WorldLayout.RIVER_Z1
	var wy := WorldLayout.WATER_Y
	var bottom := -3.0
	# water surface (clockwise from above: TL, TR, BR, BL)
	b.quad("water", Vector3(x0, wy, z0), Vector3(x1, wy, z0), Vector3(x1, wy, z1), Vector3(x0, wy, z1), Vector3(0, 1, 0),
		Vector2(0, 0), Vector2(1, 0), Vector2(1, 1), Vector2(0, 1))
	# channel walls
	b.quad("concrete", Vector3(x0, 0.0, z1), Vector3(x0, 0.0, z0), Vector3(x0, bottom, z0), Vector3(x0, bottom, z1), Vector3(1, 0, 0),
		Vector2(0, 0), Vector2(z1 - z0, 0), Vector2(z1 - z0, 2.0), Vector2(0, 2.0))
	b.quad("concrete", Vector3(x1, 0.0, z0), Vector3(x1, 0.0, z1), Vector3(x1, bottom, z1), Vector3(x1, bottom, z0), Vector3(-1, 0, 0),
		Vector2(0, 0), Vector2(z1 - z0, 0), Vector2(z1 - z0, 2.0), Vector2(0, 2.0))
	b.quad("concrete", Vector3(x0, 0.0, z0), Vector3(x1, 0.0, z0), Vector3(x1, bottom, z0), Vector3(x0, bottom, z0), Vector3(0, 0, 1),
		Vector2(0, 0), Vector2(4.0, 0), Vector2(4.0, 2.0), Vector2(0, 2.0))
	# river bed
	b.quad("dark", Vector3(x0, bottom + 0.1, z0), Vector3(x1, bottom + 0.1, z0), Vector3(x1, bottom + 0.1, z1), Vector3(x0, bottom + 0.1, z1), Vector3(0, 1, 0))
	# grass ground on both river banks (west land + city surroundings)
	b.flat("grass", -960.0, -960.0, x0, 960.0, 0.006, 14.0)
	# ground collision: two land masses at y = 0, the river gap has none
	_add_collider(-960.0, -2.0, -960.0, x0, 0.0, 960.0)
	_add_collider(x1, -2.0, -960.0, 960.0, 0.0, 960.0)


func _build_bridges(b: MeshKit.Builder) -> void:
	# East connector road bridge (z = 0)
	var bx0 := 476.0
	var bx1 := 556.0
	var hw := 7.4
	b.box("concrete", bx0, -0.9, -hw, bx1, 0.012, hw, 6.0, 6.0, "concrete")
	for sz in [-1.0, 1.0]:
		var z: float = sz * hw
		b.box("concrete", bx0, 0.01, z - 0.22, bx1, 0.95, z + 0.22, 4.0, 4.0, "concrete")
		b.box("metal", bx0, 0.95, z - 0.07, bx1, 1.08, z + 0.07, 2.0, 2.0, "metal")
	for px in [498.0, 515.0, 532.0]:
		b.box("concrete", px - 0.7, -3.0, -hw + 0.4, px + 0.7, -0.05, hw - 0.4, 5.0, 5.0, "concrete")
	_add_collider(bx0, -0.9, -hw, bx1, 0.0, hw)
	# Highway bridges where the ring crosses the river
	var path := WorldLayout.highway_path(3.0)
	var runs: Array = []
	var run := PackedVector3Array()
	for p in path:
		if p.x > WorldLayout.RIVER_X0 - 8.0 and p.x < WorldLayout.RIVER_X1 + 8.0:
			run.append(p)
		else:
			if run.size() > 1:
				runs.append(run)
			run = PackedVector3Array()
	if run.size() > 1:
		runs.append(run)
	for r in runs:
		b.low_wall("concrete", r, -WorldLayout.HW_HALF - 0.5, 1.0, 0.45, 4.0)
		b.low_wall("concrete", r, WorldLayout.HW_HALF + 0.05, 1.0, 0.45, 4.0)
		# piers + collision per segment
		for i in range(r.size() - 1):
			var p0: Vector3 = r[i]
			var p1: Vector3 = r[i + 1]
			var d := (p1 - p0)
			d.y = 0.0
			if d.length() < 0.001:
				continue
			d = d.normalized()
			var right := Vector3(-d.z, 0, d.x)
			var l0 := p0 - right * WorldLayout.HW_HALF
			var r0 := p0 + right * WorldLayout.HW_HALF
			var l1 := p1 - right * WorldLayout.HW_HALF
			var r1 := p1 + right * WorldLayout.HW_HALF
			_add_collider(minf(l0.x, l1.x), -0.5, minf(l0.z, r0.z), maxf(l0.x, l1.x), 0.0, maxf(l0.z, r0.z))
			if i % 9 == 4:
				b.box("concrete", p0.x - 0.8, -3.0, p0.z - 0.8, p0.x + 0.8, -0.05, p0.z + 0.8, 5.0, 5.0, "concrete")
		# deck underside strip
		b.ribbon("concrete", r, WorldLayout.HW_HALF, 6.0, -0.25)


func _build_village_roads(b: MeshKit.Builder) -> void:
	for vx in WorldLayout.VIL_ROADS_X:
		b.flat("asphalt", vx - 4.0, -126.0, vx + 4.0, 266.0, 0.02, 8.0)
		var pts := PackedVector3Array([Vector3(vx, 0, -122.0), Vector3(vx, 0, 262.0)])
		_path_stripe(b, "white", pts, 0.0, 0.14, 0.032, 2.5, 4.0)
	for vz in WorldLayout.VIL_ROADS_Z:
		b.flat("asphalt", 556.0, vz - 4.0, 792.0, vz + 4.0, 0.02, 8.0)
		var pts := PackedVector3Array([Vector3(560.0, 0, vz), Vector3(788.0, 0, vz)])
		_path_stripe(b, "white", pts, 0.0, 0.14, 0.032, 2.5, 4.0)
	# village ground (grass) on the east bank
	b.flat("grass", WorldLayout.RIVER_X1, -960.0, 960.0, 960.0, 0.004, 14.0)


# ===========================================================================
# Street lamps + traffic signals
# ===========================================================================
func _build_street_lamps(b: MeshKit.Builder) -> void:
	var side := 1.0
	for k in range(-4, 5):
		var lx := float(k) * 100.0
		var z := -396.0
		while z <= 396.0:
			if absf(z - roundf(z / 100.0) * 100.0) > 9.0:
				var px := lx + side * 7.4
				b.cylinder_y("metal", px, z, 0.03, 6.6, 0.09, 6)
				var dirx := -side
				b.box("metal", minf(px, px + dirx * 2.2) - 0.06, 6.5, z - 0.06, maxf(px, px + dirx * 2.2) + 0.06, 6.66, z + 0.06, 2.0, 2.0, "metal")
				b.box("lamp", px + dirx * 2.2 - 0.32, 6.38, z - 0.16, px + dirx * 2.2 + 0.32, 6.52, z + 0.16, 1.0, 1.0, "lamp")
				lamp_positions.append(Vector3(px + dirx * 2.2, 6.4, z))
				side = -side
			z += 31.0
	for k in range(-4, 5):
		var lz := float(k) * 100.0
		var x := -396.0
		while x <= 396.0:
			if absf(x - roundf(x / 100.0) * 100.0) > 9.0:
				var pz := lz + side * 7.4
				b.cylinder_y("metal", x, pz, 0.03, 6.6, 0.09, 6)
				var dirz := -side
				b.box("metal", x - 0.06, 6.5, minf(pz, pz + dirz * 2.2) - 0.06, x + 0.06, 6.66, maxf(pz, pz + dirz * 2.2) + 0.06, 2.0, 2.0, "metal")
				b.box("lamp", x - 0.16, 6.38, pz + dirz * 2.2 - 0.32, x + 0.16, 6.52, pz + dirz * 2.2 + 0.32, 1.0, 1.0, "lamp")
				lamp_positions.append(Vector3(x, 6.4, pz + dirz * 2.2))
				side = -side
			x += 31.0
	# village lamps
	for vx in WorldLayout.VIL_ROADS_X:
		for i in 6:
			var vz := -110.0 + i * 70.0
			b.cylinder_y("metal", vx + 5.0, vz, 0.03, 6.2, 0.09, 6)
			b.box("lamp", vx + 4.7, 6.05, vz - 0.3, vx + 5.3, 6.2, vz + 0.3, 1.0, 1.0, "lamp")
			lamp_positions.append(Vector3(vx + 4.7, 6.1, vz))


func _build_signals(b: MeshKit.Builder) -> void:
	signal_lamp_pos.clear()
	for ix in range(-WorldLayout.SIGNAL_RANGE, WorldLayout.SIGNAL_RANGE + 1):
		for iz in range(-WorldLayout.SIGNAL_RANGE, WorldLayout.SIGNAL_RANGE + 1):
			var cx := float(ix) * 100.0
			var cz := float(iz) * 100.0
			for corner in [Vector2(-7.6, -7.6), Vector2(7.6, -7.6), Vector2(-7.6, 7.6), Vector2(7.6, 7.6)]:
				var px: float = cx + corner.x
				var pz: float = cz + corner.y
				var to_c := Vector2(cx - px, cz - pz).normalized()
				b.cylinder_y("metal", px, pz, 0.03, 5.9, 0.11, 6)
				var ax := px + to_c.x * 1.3
				var az := pz + to_c.y * 1.3
				b.box("metal", minf(px, ax) - 0.07, 5.72, minf(pz, az) - 0.07, maxf(px, ax) + 0.07, 5.88, maxf(pz, az) + 0.07, 2.0, 2.0, "metal")
				var hx := px + to_c.x * 2.4
				var hz := pz + to_c.y * 2.4
				b.box("dark", hx - 0.22, 4.55, hz - 0.22, hx + 0.22, 5.65, hz + 0.22, 1.0, 1.0, "dark")
				_add_collider(px - 0.2, 0.0, pz - 0.2, px + 0.2, 5.9, pz + 0.2)
				for lamp_i in 3:
					signal_lamp_pos.append(Vector3(hx + to_c.x * 0.26, 5.46 - lamp_i * 0.32, hz + to_c.y * 0.26))


func _build_signal_lamps() -> void:
	var sphere := SphereMesh.new()
	sphere.radius = 0.15
	sphere.height = 0.30
	sphere.radial_segments = 8
	sphere.rings = 4
	var m := StandardMaterial3D.new()
	m.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	m.vertex_color_use_as_albedo = true
	sphere.material = m
	var mm := MultiMesh.new()
	mm.transform_format = MultiMesh.TRANSFORM_3D
	mm.use_colors = true
	mm.mesh = sphere
	mm.instance_count = maxi(1, signal_lamp_pos.size())
	for i in signal_lamp_pos.size():
		mm.set_instance_transform(i, Transform3D(Basis(), signal_lamp_pos[i]))
		mm.set_instance_color(i, Color(0.08, 0.08, 0.08))
	signal_lamp_mm = mm
	var mmi := MultiMeshInstance3D.new()
	mmi.multimesh = mm
	mmi.name = "SignalLamps"
	mmi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	add_child(mmi)


## Set colors of one signal. Poles 0/1 face east-west traffic, poles 2/3 face north-south.
## Light state: 0 red, 1 yellow, 2 green, -1 off.
func set_signal_state(s: int, ew_state: int, ns_state: int) -> void:
	if signal_lamp_mm == null:
		return
	for pole in 4:
		var state: int = ew_state if pole < 2 else ns_state
		for lamp in 3:
			var idx := s * 12 + pole * 3 + lamp
			if idx >= signal_lamp_pos.size():
				continue
			var col := Color(0.06, 0.06, 0.06)
			if state == 0 and lamp == 0:
				col = Color(1.0, 0.12, 0.08)
			elif state == 1 and lamp == 1:
				col = Color(1.0, 0.72, 0.08)
			elif state == 2 and lamp == 2:
				col = Color(0.12, 1.0, 0.35)
			signal_lamp_mm.set_instance_color(idx, col)


# ===========================================================================
# Mountain terrain
# ===========================================================================
func _build_mountain() -> void:
	var w := int(round((WorldLayout.MT_X_MAX - WorldLayout.MT_X_MIN) / WorldLayout.MT_CELL)) + 1
	var d := int(round((WorldLayout.MT_Z_MAX - WorldLayout.MT_Z_MIN) / WorldLayout.MT_CELL)) + 1
	var heights := PackedFloat32Array()
	heights.resize(w * d)
	for j in d:
		var z := WorldLayout.MT_Z_MIN + j * WorldLayout.MT_CELL
		for i in w:
			var x := WorldLayout.MT_X_MIN + i * WorldLayout.MT_CELL
			heights[j * w + i] = WorldLayout.mountain_height(x, z)
	# collision heightmap
	var shape := HeightMapShape3D.new()
	shape.map_width = w
	shape.map_depth = d
	shape.map_data = heights
	var cs := CollisionShape3D.new()
	cs.shape = shape
	cs.scale = Vector3(WorldLayout.MT_CELL, 1.0, WorldLayout.MT_CELL)
	cs.position = Vector3((WorldLayout.MT_X_MIN + WorldLayout.MT_X_MAX) * 0.5, 0.0, (WorldLayout.MT_Z_MIN + WorldLayout.MT_Z_MAX) * 0.5)
	_static_body.add_child(cs)
	# visual mesh with vertex colors
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	st.set_color(Color(1, 1, 1))
	for j in range(d - 1):
		for i in range(w - 1):
			var i00 := j * w + i
			var i10 := i00 + 1
			var i01 := (j + 1) * w + i
			var i11 := i01 + 1
			var x0 := WorldLayout.MT_X_MIN + i * WorldLayout.MT_CELL
			var x1 := x0 + WorldLayout.MT_CELL
			var z0 := WorldLayout.MT_Z_MIN + j * WorldLayout.MT_CELL
			var z1 := z0 + WorldLayout.MT_CELL
			var p00 := Vector3(x0, heights[i00], z0)
			var p10 := Vector3(x1, heights[i10], z0)
			var p11 := Vector3(x1, heights[i11], z1)
			var p01 := Vector3(x0, heights[i01], z1)
			var n00 := _terrain_normal(heights, w, d, i, j)
			var n10 := _terrain_normal(heights, w, d, i + 1, j)
			var n11 := _terrain_normal(heights, w, d, i + 1, j + 1)
			var n01 := _terrain_normal(heights, w, d, i, j + 1)
			_terrain_tri(st, p00, n00, p10, n10, p11, n11)
			_terrain_tri(st, p00, n00, p11, n11, p01, n01)
	var arr_mesh: ArrayMesh = st.commit()
	arr_mesh.surface_set_material(0, mats["terrain"])
	var mi := MeshInstance3D.new()
	mi.mesh = arr_mesh
	mi.name = "MountainTerrain"
	mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_ON
	add_child(mi)
	_mesh_checks.append({"name": "terrain", "mesh": arr_mesh})
	# mountain road ribbon + edge posts + viewpoint barrier
	var b := MeshKit.Builder.new()
	var road_pts := PackedVector3Array()
	for i in 61:
		var u := float(i) / 60.0
		var p := WorldLayout.mountain_road_point(u)
		road_pts.append(Vector3(p.x, p.y + 0.06, p.z))
	b.ribbon("asphalt", road_pts, 5.0, 8.0)
	_path_stripe(b, "yellow", road_pts, 0.0, 0.15, 0.07, 3.0, 4.5, true)
	b.low_wall("concrete", road_pts, -5.45, 0.55, 0.35, 4.0)
	b.low_wall("concrete", road_pts, 5.1, 0.55, 0.35, 4.0)
	# barrier at the viewpoint end
	var endp := WorldLayout.mountain_road_point(1.0)
	b.box("concrete", endp.x - 5.6, endp.y, endp.z - 0.4, endp.x + 5.6, endp.y + 1.1, endp.z + 0.05, 3.0, 3.0, "yellow")
	_add_collider(endp.x - 5.6, endp.y - 0.5, endp.z - 0.6, endp.x + 5.6, endp.y + 3.0, endp.z + 0.3)
	_add_meshes(b)
	# trees on the mountain flanks
	var rng := RandomNumberGenerator.new()
	rng.seed = 9911
	for i in 90:
		var x := rng.randf_range(WorldLayout.MT_X_MIN + 20.0, WorldLayout.MT_X_MAX - 20.0)
		var z := rng.randf_range(WorldLayout.MT_Z_MIN + 10.0, WorldLayout.MT_Z_MAX - 12.0)
		# keep clear of the road
		var near := false
		for k in 25:
			var p := WorldLayout.mountain_road_point(float(k) / 24.0)
			if Vector2(p.x - x, p.z - z).length() < 13.0:
				near = true
				break
		if near:
			continue
		var h := WorldLayout.mountain_height(x, z)
		if h > 82.0:
			continue
		_add_tree(Vector3(x, h, z), "pine" if rng.randf() < 0.8 else "round", rng.randf_range(0.9, 1.5))


func _terrain_normal(h: PackedFloat32Array, w: int, d: int, i: int, j: int) -> Vector3:
	var hl := h[j * w + maxi(0, i - 1)]
	var hr := h[j * w + mini(w - 1, i + 1)]
	var hu := h[maxi(0, j - 1) * w + i]
	var hd := h[mini(d - 1, j + 1) * w + i]
	var dx := (hr - hl) / (WorldLayout.MT_CELL * 2.0)
	var dz := (hd - hu) / (WorldLayout.MT_CELL * 2.0)
	return Vector3(-dx, 1.0, -dz).normalized()


func _terrain_color(h: float) -> Color:
	if h < 4.0:
		return Color(0.95, 1.0, 0.9)
	if h < 45.0:
		return Color(0.85, 0.95, 0.8).lerp(Color(0.75, 0.82, 0.72), (h - 4.0) / 41.0)
	if h < 72.0:
		return Color(0.78, 0.8, 0.74).lerp(Color(0.95, 0.92, 0.88), (h - 45.0) / 27.0)
	return Color(1.0, 1.0, 1.0)


func _terrain_tri(st: SurfaceTool, a: Vector3, na: Vector3, b: Vector3, nb: Vector3, c: Vector3, nc: Vector3) -> void:
	st.set_color(_terrain_color(a.y))
	st.set_normal(na)
	st.set_uv(Vector2(a.x, a.z) / 12.0)
	st.add_vertex(a)
	st.set_color(_terrain_color(b.y))
	st.set_normal(nb)
	st.set_uv(Vector2(b.x, b.z) / 12.0)
	st.add_vertex(b)
	st.set_color(_terrain_color(c.y))
	st.set_normal(nc)
	st.set_uv(Vector2(c.x, c.z) / 12.0)
	st.add_vertex(c)


# ===========================================================================
# Trees (MultiMesh) + world bounds
# ===========================================================================
func _make_tree_mesh(kind: String) -> ArrayMesh:
	var b := MeshKit.Builder.new()
	if kind == "pine":
		b.cylinder_y("trunk", 0.0, 0.0, -0.3, 2.0, 0.24, 6)
		b.cylinder_y("leaf", 0.0, 0.0, 1.6, 5.2, 2.3, 7, "", 0.05)
		b.cylinder_y("leaf", 0.0, 0.0, 3.8, 7.2, 1.75, 7, "", 0.05)
		b.cylinder_y("leaf", 0.0, 0.0, 5.8, 9.0, 1.2, 7, "", 0.05)
	else:
		b.cylinder_y("trunk", 0.0, 0.0, -0.3, 3.0, 0.26, 6)
		b.ellipsoid("leaf", Vector3(0, 4.4, 0), 2.5, 2.3, 2.5, 8, 5)
		b.ellipsoid("leaf", Vector3(1.2, 3.4, 0.6), 1.5, 1.4, 1.5, 7, 4)
	var meshes: Dictionary = b.build()
	var arr := ArrayMesh.new()
	for key in ["trunk", "leaf"]:
		if meshes.has(key):
			var m: ArrayMesh = meshes[key]
			arr.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, m.surface_get_arrays(0))
			arr.surface_set_material(arr.get_surface_count() - 1, mats[key])
	return arr


func _build_trees() -> void:
	for kind in ["pine", "round"]:
		var list: Array = _trees_pine if kind == "pine" else _trees_round
		if list.is_empty():
			continue
		var mesh := _make_tree_mesh(kind)
		var mm := MultiMesh.new()
		mm.transform_format = MultiMesh.TRANSFORM_3D
		mm.use_colors = true
		mm.mesh = mesh
		mm.instance_count = list.size()
		var rng := RandomNumberGenerator.new()
		rng.seed = 31337 if kind == "pine" else 4711
		for i in list.size():
			var e: Dictionary = list[i]
			var s: float = float(e.s)
			var basis := Basis(Vector3.UP, rng.randf() * TAU).scaled(Vector3(s, s * rng.randf_range(0.9, 1.15), s))
			mm.set_instance_transform(i, Transform3D(basis, e.p))
			var g := rng.randf_range(0.75, 1.1)
			mm.set_instance_color(i, Color(0.35 * g, 0.72 * g, 0.32 * g))
		var mmi := MultiMeshInstance3D.new()
		mmi.multimesh = mm
		mmi.name = "Trees_" + kind
		mmi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_ON
		add_child(mmi)


func _build_bounds() -> void:
	var ext := WorldLayout.WORLD_EXTENT
	_add_collider(-ext - 4.0, -2.0, -ext, -ext, 22.0, ext)
	_add_collider(ext, -2.0, -ext, ext + 4.0, 22.0, ext)
	_add_collider(-ext, -2.0, -ext - 4.0, ext, 22.0, -ext)
	_add_collider(-ext, -2.0, ext, ext, 22.0, ext + 4.0)
