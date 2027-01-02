class_name CarKit
extends RefCounted
## Procedural vehicle visuals: body mesh, glass cabin, lights, wheels and materials.
## Local car space: forward = -Z, ground = y 0, origin at center of the car.

const WHEEL_NAMES := ["WheelFL", "WheelFR", "WheelRL", "WheelRR"]


static func car_materials(spec: Dictionary, unique: bool = true) -> Dictionary:
	var paint := StandardMaterial3D.new()
	var col: Color = spec.color
	paint.albedo_color = col
	paint.metallic = 0.45
	paint.roughness = 0.30
	paint.emission_enabled = true
	paint.emission = col
	paint.emission_energy_multiplier = 0.0
	var dark := StandardMaterial3D.new()
	dark.albedo_color = Color(0.06, 0.065, 0.075)
	dark.roughness = 0.75
	var glass := StandardMaterial3D.new()
	glass.albedo_color = Color(0.07, 0.11, 0.17)
	glass.metallic = 0.55
	glass.roughness = 0.08
	var head := StandardMaterial3D.new()
	head.albedo_color = Color(0.95, 0.95, 0.88)
	head.emission_enabled = true
	head.emission = Color(1.0, 0.95, 0.78)
	head.emission_energy_multiplier = 0.35
	var tail := StandardMaterial3D.new()
	tail.albedo_color = Color(0.45, 0.02, 0.02)
	tail.emission_enabled = true
	tail.emission = Color(1.0, 0.07, 0.04)
	tail.emission_energy_multiplier = 0.45
	var ind := StandardMaterial3D.new()
	ind.albedo_color = Color(0.6, 0.35, 0.02)
	ind.emission_enabled = true
	ind.emission = Color(1.0, 0.55, 0.05)
	ind.emission_energy_multiplier = 0.2
	var rim := StandardMaterial3D.new()
	rim.albedo_color = Color(0.62, 0.64, 0.68)
	rim.metallic = 0.8
	rim.roughness = 0.28
	var tire := StandardMaterial3D.new()
	tire.albedo_color = Color(0.045, 0.047, 0.052)
	tire.roughness = 0.92
	var chrome := StandardMaterial3D.new()
	chrome.albedo_color = Color(0.72, 0.74, 0.78)
	chrome.metallic = 0.85
	chrome.roughness = 0.2
	return {"paint": paint, "dark": dark, "glass": glass, "headlight": head, "taillight": tail, "indicator": ind, "rim": rim, "tire": tire, "chrome": chrome}


static func _box_c(b: MeshKit.Builder, key: String, cx: float, cy: float, cz: float, sx: float, sy: float, sz: float, uv: float = 1.0) -> void:
	b.box(key, cx - sx * 0.5, cy - sy * 0.5, cz - sz * 0.5, cx + sx * 0.5, cy + sy * 0.5, cz + sz * 0.5, uv, uv)


## Tapered rectangular frustum between y0 (rect x0b..x1b, z0b..z1b) and y1 (rect x0t..x1t, z0t..z1t).
static func _frustum(b: MeshKit.Builder, key: String, x0b: float, x1b: float, z0b: float, z1b: float, x0t: float, x1t: float, z0t: float, z1t: float, y0: float, y1: float) -> void:
	var dy := y1 - y0
	# +X
	var nr := Vector3(dy, x1b - x1t, 0.0).normalized()
	b.quad(key, Vector3(x1t, y1, z1t), Vector3(x1t, y1, z0t), Vector3(x1b, y0, z0b), Vector3(x1b, y0, z1b), nr,
		Vector2(z1t, 0), Vector2(z0t, 0), Vector2(z0b, 1), Vector2(z1b, 1))
	# -X
	var nl := Vector3(-dy, x0b - x0t, 0.0).normalized()
	b.quad(key, Vector3(x0t, y1, z0t), Vector3(x0t, y1, z1t), Vector3(x0b, y0, z1b), Vector3(x0b, y0, z0b), nl,
		Vector2(z0t, 0), Vector2(z1t, 0), Vector2(z1b, 1), Vector2(z0b, 1))
	# +Z
	var nb := Vector3(0.0, dy, z1b - z1t).normalized()
	b.quad(key, Vector3(x0t, y1, z1t), Vector3(x1t, y1, z1t), Vector3(x1b, y0, z1b), Vector3(x0b, y0, z1b), nb,
		Vector2(x0t, 0), Vector2(x1t, 0), Vector2(x1b, 1), Vector2(x0b, 1))
	# -Z
	var nf := Vector3(0.0, dy, -(z0b - z0t)).normalized()
	b.quad(key, Vector3(x1t, y1, z0t), Vector3(x0t, y1, z0t), Vector3(x0b, y0, z0b), Vector3(x1b, y0, z0b), nf,
		Vector2(x1t, 0), Vector2(x0t, 0), Vector2(x0b, 1), Vector2(x1b, 1))


static func build_body(spec: Dictionary) -> MeshKit.Builder:
	var b := MeshKit.Builder.new()
	var L: float = float(spec.length)
	var W: float = float(spec.width)
	var H: float = float(spec.height)
	var clr: float = float(spec.clearance)
	var wb: float = float(spec.wheelbase)
	var track: float = float(spec.track)
	var style: String = spec.style
	var half := L * 0.5
	var hw := W * 0.5
	var belt := clr + (H - clr) * 0.52
	var roof := clr + (H - clr) - 0.02

	# --- style specific cabin layout ---
	var cz0 := -0.40
	var cz1 := half - 0.30
	var in_f := 0.45
	var in_r := 0.20
	var in_x := 0.16
	var wing_h := 0.0
	var scoop := false
	var rack := false
	var bed := false
	var bull := false
	var splitter := false
	match style:
		"hatch":
			cz0 = -0.42; cz1 = half - 0.10; in_f = 0.44; in_r = 0.16; in_x = 0.17
		"sedan":
			cz0 = -0.55; cz1 = half - 0.78; in_f = 0.48; in_r = 0.42; in_x = 0.18
		"suv":
			cz0 = -0.68; cz1 = half - 0.08; in_f = 0.36; in_r = 0.10; in_x = 0.12
		"pickup":
			cz0 = -0.38; cz1 = 0.78; in_f = 0.40; in_r = 0.10; in_x = 0.12; bed = true
		"offroad":
			cz0 = -0.55; cz1 = half - 0.42; in_f = 0.36; in_r = 0.10; in_x = 0.12; rack = true; bull = true
		"muscle":
			cz0 = 0.12; cz1 = half - 0.52; in_f = 0.46; in_r = 0.50; in_x = 0.18; scoop = true
		"sports":
			cz0 = -0.18; cz1 = half - 0.80; in_f = 0.55; in_r = 0.50; in_x = 0.20; wing_h = 0.16; splitter = true
		"super":
			cz0 = 0.02; cz1 = half - 0.86; in_f = 0.58; in_r = 0.55; in_x = 0.22; wing_h = 0.22; splitter = true
		"hyper":
			cz0 = 0.02; cz1 = half - 0.90; in_f = 0.60; in_r = 0.60; in_x = 0.23; wing_h = 0.26; splitter = true

	# --- lower body ---
	_box_c(b, "paint", 0.0, (clr + belt) * 0.5, 0.0, W, belt - clr, L)
	# dark sill / skirt
	_box_c(b, "dark", 0.0, clr + 0.07, 0.0, W + 0.03, 0.14, L - 0.10)
	# front & rear bumpers
	_box_c(b, "dark", 0.0, clr + 0.10, -half - 0.02, W * 0.94, 0.20, 0.10)
	_box_c(b, "dark", 0.0, clr + 0.10, half + 0.02, W * 0.94, 0.20, 0.10)

	# --- glass cabin (tapered glasshouse) + painted roof ---
	var cx0b := -hw + 0.06
	var cx1b := hw - 0.06
	var cx0t := cx0b + in_x
	var cx1t := cx1b - in_x
	var top_z0 := cz0 + in_f
	var top_z1 := cz1 - in_r
	_frustum(b, "glass", cx0b, cx1b, cz0, cz1, cx0t, cx1t, top_z0, top_z1, belt, roof - 0.04)
	_box_c(b, "paint", 0.0, roof - 0.01, (top_z0 + top_z1) * 0.5, (cx1t - cx0t) + 0.04, 0.06, (top_z1 - top_z0) + 0.04)
	# painted pillars (thin boxes at the cabin corners)
	for sx in [-1.0, 1.0]:
		# mirrors
		_box_c(b, "paint", sx * (hw + 0.09), belt + 0.07, cz0 + 0.22, 0.16, 0.09, 0.10)

	# --- lights ---
	for sx in [-1.0, 1.0]:
		# headlight
		_box_c(b, "headlight", sx * hw * 0.64, belt - 0.11, -half - 0.035, W * 0.20, 0.10, 0.07)
		# tail light
		_box_c(b, "taillight", sx * hw * 0.62, belt - 0.10, half + 0.035, W * 0.22, 0.10, 0.07)
		# indicators (front & rear corners)
		_box_c(b, "indicator", sx * (hw - 0.05), belt - 0.11, -half + 0.12, 0.05, 0.07, 0.16)
		_box_c(b, "indicator", sx * (hw - 0.05), belt - 0.10, half - 0.12, 0.05, 0.07, 0.16)
	# grille
	_box_c(b, "dark", 0.0, clr + 0.10 + (belt - clr) * 0.42, -half - 0.03, W * 0.46, (belt - clr) * 0.36, 0.05)
	# chrome strip on grille for premium cars
	if style in ["sports", "super", "hyper", "muscle"]:
		_box_c(b, "chrome", 0.0, belt - 0.20, -half - 0.035, W * 0.40, 0.025, 0.035)
	# exhaust
	_box_c(b, "chrome", hw * 0.45, clr + 0.05, half + 0.05, 0.12, 0.07, 0.08)
	_box_c(b, "chrome", hw * 0.45 - 0.18, clr + 0.05, half + 0.05, 0.12, 0.07, 0.08)

	# --- style extras ---
	if wing_h > 0.0:
		# rear wing on two posts
		for sx in [-1.0, 1.0]:
			_box_c(b, "dark", sx * W * 0.30, roof + wing_h * 0.5, half - 0.20, 0.07, wing_h, 0.14)
		_box_c(b, "paint", 0.0, roof + wing_h + 0.02, half - 0.20, W * 0.88, 0.05, 0.30)
	if scoop:
		_box_c(b, "dark", 0.0, belt + 0.045, -half + 0.85, 0.42, 0.09, 0.70)
	if rack:
		# roof rack + bull bar
		for sx in [-1.0, 1.0]:
			_box_c(b, "dark", sx * (cx1t - 0.02), roof + 0.07, (top_z0 + top_z1) * 0.5, 0.05, 0.05, (top_z1 - top_z0) * 0.9)
			_box_c(b, "dark", sx * W * 0.30, clr + 0.24, -half - 0.09, 0.06, 0.36, 0.06)
		_box_c(b, "dark", 0.0, roof + 0.11, top_z0 + 0.10, (cx1t - cx0t) * 0.96, 0.04, 0.05)
		_box_c(b, "dark", 0.0, roof + 0.11, top_z1 - 0.10, (cx1t - cx0t) * 0.96, 0.04, 0.05)
		_box_c(b, "dark", 0.0, clr + 0.36, -half - 0.09, W * 0.72, 0.06, 0.06)
	if bed:
		# open pickup bed
		_box_c(b, "dark", 0.0, belt + 0.015, (0.86 + half) * 0.5, W - 0.16, 0.04, half - 0.90)
		for sx in [-1.0, 1.0]:
			_box_c(b, "paint", sx * (hw - 0.05), belt + 0.11, (0.84 + half - 0.04) * 0.5, 0.10, 0.22, half - 0.84)
		_box_c(b, "paint", 0.0, belt + 0.11, half - 0.03, W, 0.22, 0.08)
		_box_c(b, "paint", 0.0, belt + 0.11, 0.82, W, 0.24, 0.07)
	if splitter:
		_box_c(b, "dark", 0.0, clr + 0.02, -half - 0.06, W * 0.92, 0.06, 0.16)
		# side intakes
		for sx in [-1.0, 1.0]:
			_box_c(b, "dark", sx * (hw + 0.005), belt - 0.12, 0.35, 0.03, 0.16, 0.50)
	# wheel arches (dark) for a sculpted look
	for sz in [-1.0, 1.0]:
		for sx in [-1.0, 1.0]:
			_box_c(b, "dark", sx * (hw + 0.004), float(spec.wheel_r) + 0.03, sz * wb * 0.5, 0.03, float(spec.wheel_r) * 1.25, float(spec.wheel_r) * 2.5)
	return b


static func build_wheel_builder(spec: Dictionary) -> MeshKit.Builder:
	var b := MeshKit.Builder.new()
	var r: float = float(spec.wheel_r)
	var hw: float = float(spec.wheel_w) * 0.5
	var rim_r := r * 0.62
	var segs := 12
	for i in segs:
		var a0 := TAU * float(i) / float(segs)
		var a1 := TAU * float(i + 1) / float(segs)
		var d0 := Vector2(cos(a0), sin(a0))
		var d1 := Vector2(cos(a1), sin(a1))
		var nm := Vector3(0, d0.x + d1.x, d0.y + d1.y).normalized()
		# tread
		var t_l0 := Vector3(-hw, d0.x * r, d0.y * r)
		var t_r0 := Vector3(hw, d0.x * r, d0.y * r)
		var t_l1 := Vector3(-hw, d1.x * r, d1.y * r)
		var t_r1 := Vector3(hw, d1.x * r, d1.y * r)
		b.quad("tire", t_l0, t_r0, t_r1, t_l1, nm, Vector2(0, 0), Vector2(1, 0), Vector2(1, 1), Vector2(0, 1))
		# side rings
		var r_r0 := Vector3(hw, d0.x * rim_r, d0.y * rim_r)
		var r_r1 := Vector3(hw, d1.x * rim_r, d1.y * rim_r)
		var r_l0 := Vector3(-hw, d0.x * rim_r, d0.y * rim_r)
		var r_l1 := Vector3(-hw, d1.x * rim_r, d1.y * rim_r)
		b.quad("tire", t_r0, t_r1, r_r1, r_r0, Vector3(1, 0, 0), Vector2(0, 0), Vector2(1, 0), Vector2(1, 1), Vector2(0, 1))
		b.quad("tire", t_l0, r_l0, r_l1, t_l1, Vector3(-1, 0, 0), Vector2(0, 0), Vector2(1, 0), Vector2(1, 1), Vector2(0, 1))
		# rim cap (+X and -X slightly recessed)
		var cx := hw * 0.86
		var c_r := Vector3(cx, 0, 0)
		var p_r0 := Vector3(cx, d0.x * rim_r, d0.y * rim_r)
		var p_r1 := Vector3(cx, d1.x * rim_r, d1.y * rim_r)
		b.tri("rim", c_r, p_r1, p_r0, Vector3(1, 0, 0), Vector2(0.5, 0.5), Vector2(0.5 + 0.5 * d1.x, 0.5 + 0.5 * d1.y), Vector2(0.5 + 0.5 * d0.x, 0.5 + 0.5 * d0.y))
		var c_l := Vector3(-cx, 0, 0)
		var p_l0 := Vector3(-cx, d0.x * rim_r, d0.y * rim_r)
		var p_l1 := Vector3(-cx, d1.x * rim_r, d1.y * rim_r)
		b.tri("rim", c_l, p_l0, p_l1, Vector3(-1, 0, 0), Vector2(0.5, 0.5), Vector2(0.5 + 0.5 * d0.x, 0.5 + 0.5 * d0.y), Vector2(0.5 + 0.5 * d1.x, 0.5 + 0.5 * d1.y))
	return b


static func _attach_meshes(parent: Node3D, builder: MeshKit.Builder, mats: Dictionary, shadows: bool = true) -> void:
	var meshes: Dictionary = builder.build()
	for key in meshes:
		var mi := MeshInstance3D.new()
		mi.mesh = meshes[key]
		mi.material_override = mats.get(key)
		mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_ON if shadows else GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		mi.name = "Mesh_" + str(key)
		parent.add_child(mi)


## Returns {"node": Node3D, "mats": Dictionary, "wheels": Array, "body_meshes": Array, "tris": int}
static func build_visual(spec: Dictionary, unique: bool = true, shadows: bool = true) -> Dictionary:
	var root := Node3D.new()
	root.name = "CarVisual"
	var mats := car_materials(spec, unique)
	var body := build_body(spec)
	_attach_meshes(root, body, mats, shadows)
	var wheel_b := build_wheel_builder(spec)
	var wheel_meshes := wheel_b.build()
	var wb: float = float(spec.wheelbase)
	var tr: float = float(spec.track)
	var wr: float = float(spec.wheel_r)
	var wheels: Array = []
	var positions := [Vector3(-tr * 0.5, wr, -wb * 0.5), Vector3(tr * 0.5, wr, -wb * 0.5), Vector3(-tr * 0.5, wr, wb * 0.5), Vector3(tr * 0.5, wr, wb * 0.5)]
	for i in 4:
		var wn := Node3D.new()
		wn.name = WHEEL_NAMES[i]
		wn.position = positions[i]
		root.add_child(wn)
		for key in wheel_meshes:
			var mi := MeshInstance3D.new()
			mi.mesh = wheel_meshes[key]
			mi.material_override = mats.get(key)
			mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_ON if shadows else GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
			wn.add_child(mi)
		wheels.append(wn)
	return {"node": root, "mats": mats, "wheels": wheels}


## Static (non drivable) decorative car mesh used for parked cars.
static func build_parked_car(spec: Dictionary) -> Node3D:
	var vis := build_visual(spec, false, true)
	var n: Node3D = vis.node
	for w in vis.wheels:
		w.position.y = float(spec.wheel_r)
	return n
