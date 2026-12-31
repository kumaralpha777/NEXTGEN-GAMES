class_name HUD
extends CanvasLayer
## Gameplay HUD: speedometer, gear, fuel, mini-map, mission panel, navigation arrow,
## multi-touch driving controls and quick action buttons.

signal action(name: String)

var root: Control
var minimap: Minimap
var gauge: SpeedGauge
var arrow: NavArrow
var mission_panel: PanelContainer
var mission_title: Label
var mission_objective: Label
var mission_timer: Label
var mission_bar: UIKit.Bar
var money_label: Label
var status_label: Label
var toast_label: Label
var btn_controls: Dictionary = {}
var pointer_map: Dictionary = {}
var touch_enabled := true
var walking := false
var _toast_t := 0.0
var _hint_cooldown := 0.0

const HOLD_BUTTONS := ["left", "right", "throttle", "brake", "reverse", "handbrake"]
const DRIVE_BUTTONS := ["left", "right", "throttle", "brake", "reverse", "handbrake", "horn", "lights", "camera", "reset"]
const WEATHER_NAMES := {"clear": "Clear", "cloudy": "Cloudy", "rain": "Rain", "fog": "Fog"}


func _ready() -> void:
	layer = 5
	process_mode = Node.PROCESS_MODE_ALWAYS
	root = Control.new()
	root.name = "HUDRoot"
	root.theme = UIKit.make_theme()
	root.mouse_filter = Control.MOUSE_FILTER_IGNORE
	UIKit.full_rect(root)
	add_child(root)
	_build_widgets()
	root.visible = false


func _build_widgets() -> void:
	# ---- pause button ----
	var pause_btn := UIKit.button("II", func(): action.emit("pause"), Vector2(56, 56), 22)
	UIKit.pin(pause_btn, Control.PRESET_TOP_LEFT, 14, 14, 70, 70)
	root.add_child(pause_btn)

	# ---- mission panel ----
	mission_panel = UIKit.panel(Color(0.04, 0.055, 0.10, 0.82), 14, Color(1, 1, 1, 0.07), 12)
	UIKit.pin(mission_panel, Control.PRESET_TOP_LEFT, 14, 80, 384, 186)
	root.add_child(mission_panel)
	var mv := UIKit.vbox(2)
	mv.mouse_filter = Control.MOUSE_FILTER_IGNORE
	mission_panel.add_child(mv)
	mission_title = UIKit.label("FREE ROAM", 17, UIKit.C_ACCENT, "title")
	mv.add_child(mission_title)
	mission_objective = UIKit.label("", 22, UIKit.C_TEXT, "bold")
	mission_objective.clip_text = true
	mv.add_child(mission_objective)
	var mh := UIKit.hbox(10)
	mv.add_child(mh)
	mission_timer = UIKit.label("", 18, UIKit.C_MUTED, "medium")
	mh.add_child(mission_timer)
	mission_bar = UIKit.Bar.new(Vector2(180, 8))
	mission_bar.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	mission_bar.size_flags_vertical = Control.SIZE_SHRINK_CENTER
	mh.add_child(mission_bar)

	# ---- minimap ----
	minimap = Minimap.new()
	minimap.custom_minimum_size = Vector2(190, 190)
	minimap.clip_contents = true
	UIKit.pin(minimap, Control.PRESET_TOP_RIGHT, -206, 14, -16, 204)
	minimap.size = Vector2(190, 190)
	root.add_child(minimap)

	money_label = UIKit.label("$0", 26, UIKit.C_GREEN, "bold")
	money_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	UIKit.pin(money_label, Control.PRESET_TOP_RIGHT, -300, 208, -18, 240)
	root.add_child(money_label)

	status_label = UIKit.label("", 18, UIKit.C_MUTED, "medium")
	status_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	UIKit.pin(status_label, Control.PRESET_TOP_RIGHT, -400, 240, -18, 266)
	root.add_child(status_label)

	# ---- speedometer ----
	gauge = SpeedGauge.new()
	UIKit.pin(gauge, Control.PRESET_BOTTOM_LEFT, 16, -228, 232, -12)
	root.add_child(gauge)

	# ---- navigation arrow ----
	arrow = NavArrow.new()
	UIKit.pin(arrow, Control.PRESET_CENTER_TOP, -60, 64, 60, 190)
	root.add_child(arrow)

	# ---- toast ----
	toast_label = UIKit.label("", 26, UIKit.C_TEXT, "bold")
	toast_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	toast_label.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	toast_label.add_theme_constant_override("outline_size", 10)
	toast_label.add_theme_color_override("font_outline_color", Color(0.0, 0.0, 0.0, 0.8))
	UIKit.pin(toast_label, Control.PRESET_CENTER_TOP, -420, 196, 420, 244)
	root.add_child(toast_label)

	# ---- touch controls ----
	# steering (bottom left)
	_add_touch_btn("left", "<", Vector2(118, 118), Control.PRESET_BOTTOM_LEFT, 250, -142, 368, -24, Color(0.10, 0.14, 0.22, 0.72), true)
	_add_touch_btn("right", ">", Vector2(118, 118), Control.PRESET_BOTTOM_LEFT, 380, -142, 498, -24, Color(0.10, 0.14, 0.22, 0.72), true)
	# pedals (bottom right)
	_add_touch_btn("throttle", "GO", Vector2(140, 140), Control.PRESET_BOTTOM_RIGHT, -170, -166, -30, -26, Color(0.10, 0.46, 0.22, 0.78), true, 30)
	_add_touch_btn("brake", "STOP", Vector2(112, 112), Control.PRESET_BOTTOM_RIGHT, -300, -142, -188, -30, Color(0.50, 0.14, 0.12, 0.78), true, 22)
	_add_touch_btn("reverse", "REV", Vector2(88, 88), Control.PRESET_BOTTOM_RIGHT, -292, -244, -204, -156, Color(0.20, 0.22, 0.30, 0.74), true, 19)
	# small action column on the right edge
	_add_touch_btn("handbrake", "HB", Vector2(70, 70), Control.PRESET_BOTTOM_RIGHT, -92, -200, -22, -130, Color(0.30, 0.24, 0.10, 0.74), true, 19)
	_add_touch_btn("horn", "HORN", Vector2(70, 70), Control.PRESET_BOTTOM_RIGHT, -92, -278, -22, -208, Color(0.14, 0.18, 0.28, 0.72), false, 16)
	_add_touch_btn("lights", "LAMP", Vector2(70, 70), Control.PRESET_BOTTOM_RIGHT, -92, -356, -22, -286, Color(0.14, 0.18, 0.28, 0.72), false, 16)
	_add_touch_btn("camera", "CAM", Vector2(70, 70), Control.PRESET_BOTTOM_RIGHT, -92, -434, -22, -364, Color(0.14, 0.18, 0.28, 0.72), false, 16)
	_add_touch_btn("reset", "RESET", Vector2(70, 70), Control.PRESET_BOTTOM_RIGHT, -92, -512, -22, -442, Color(0.14, 0.18, 0.28, 0.72), false, 16)
	# exit / enter car (bottom centre)
	_add_touch_btn("exit_car", "EXIT CAR", Vector2(124, 62), Control.PRESET_CENTER_BOTTOM, -62, -78, 62, -16, Color(0.14, 0.18, 0.28, 0.78), false, 18)


func _add_touch_btn(btn_name: String, text: String, size_px: Vector2, preset: int, l: float, t: float, r: float, b: float, bg: Color, hold: bool, font_size: int = 22) -> void:
	var p := Panel.new()
	p.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var sb := UIKit.sb(bg, int(size_px.x * 0.5), Color(1, 1, 1, 0.22), 2, 0, 0)
	p.add_theme_stylebox_override("panel", sb)
	UIKit.pin(p, preset, l, t, r, b)
	root.add_child(p)
	var lbl := UIKit.label(text, font_size, Color(1, 1, 1, 0.95), "bold")
	UIKit.full_rect(lbl)
	lbl.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	lbl.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	p.add_child(lbl)
	btn_controls[btn_name] = {"ctrl": p, "hold": hold, "label": lbl}


func _apply_btn_visibility() -> void:
	for btn_name in btn_controls:
		var show := true
		if DRIVE_BUTTONS.has(btn_name):
			show = not walking
		btn_controls[btn_name].ctrl.visible = show and touch_enabled


func set_touch_enabled(v: bool) -> void:
	touch_enabled = v
	if not v:
		_release_all()
	_apply_btn_visibility()


func set_walking(w: bool) -> void:
	walking = w
	_apply_btn_visibility()
	_release_all()


func set_hud_visible(v: bool) -> void:
	root.visible = v
	if not v:
		_release_all()


func _release_all() -> void:
	for idx in pointer_map.keys():
		var btn_name: String = pointer_map[idx]
		_set_btn_released(btn_name)
	pointer_map.clear()
	for k in GameData.touch:
		GameData.touch[k] = false


func _input(event: InputEvent) -> void:
	if not root.visible or not touch_enabled:
		return
	if event is InputEventScreenTouch:
		if event.pressed:
			_pointer_down(event.index, event.position)
		else:
			_pointer_up(event.index)
	elif event is InputEventMouseButton and event.button_index == MOUSE_BUTTON_LEFT:
		if event.pressed:
			_pointer_down(1000, event.position)
		else:
			_pointer_up(1000)


func _pointer_down(idx: int, pos: Vector2) -> void:
	if pointer_map.has(idx):
		_pointer_up(idx)
	for btn_name in btn_controls:
		var b: Dictionary = btn_controls[btn_name]
		var ctrl: Control = b.ctrl
		if not ctrl.is_visible_in_tree():
			continue
		if ctrl.get_global_rect().grow(6.0).has_point(pos):
			pointer_map[idx] = btn_name
			ctrl.modulate = Color(1.45, 1.3, 1.05)
			if b.hold:
				GameData.touch[btn_name] = true
				if btn_name == "handbrake":
					Audio.play_sfx("ui_click", -12.0)
			else:
				Audio.play_sfx("ui_click", -10.0)
				action.emit(btn_name)
			return


func _pointer_up(idx: int) -> void:
	if not pointer_map.has(idx):
		return
	var btn_name: String = pointer_map[idx]
	pointer_map.erase(idx)
	for other in pointer_map.values():
		if other == btn_name:
			return
	_set_btn_released(btn_name)


func _set_btn_released(btn_name: String) -> void:
	if btn_controls.has(btn_name):
		var b: Dictionary = btn_controls[btn_name]
		b.ctrl.modulate = Color(1, 1, 1)
		if b.hold:
			GameData.touch[btn_name] = false


func show_toast(text: String, duration: float = 2.4) -> void:
	toast_label.text = text
	_toast_t = duration
	toast_label.modulate.a = 1.0


func set_exit_button(walking_mode: bool, near_car: bool) -> void:
	if not btn_controls.has("exit_car"):
		return
	var b: Dictionary = btn_controls["exit_car"]
	var lbl: Label = b.label
	if walking_mode:
		lbl.text = "ENTER CAR" if near_car else "WALK TO CAR"
	else:
		lbl.text = "EXIT CAR"
	b.ctrl.visible = touch_enabled
	b.ctrl.modulate.a = 1.0 if (not walking_mode or near_car) else 0.45


func _process(delta: float) -> void:
	if _toast_t > 0.0:
		_toast_t -= delta
		if _toast_t <= 0.0:
			toast_label.text = ""
		elif _toast_t < 0.5:
			toast_label.modulate.a = _toast_t / 0.5


func refresh(main_ref) -> void:
	if not root.visible:
		return
	var car: PlayerCar = main_ref.car
	var pl: Vector3 = main_ref.player_position()
	var pyaw: float = main_ref.player_yaw()
	gauge.speed = car.speed_kmh
	gauge.gear = car.gear_label
	gauge.fuel = car.fuel
	gauge.damage = car.damage
	gauge.queue_redraw()
	money_label.text = UIKit.fmt_money(GameData.money())
	var h := int(main_ref.world.time_of_day) % 24
	var m := int((main_ref.world.time_of_day - floor(main_ref.world.time_of_day)) * 60.0)
	var wname: String = WEATHER_NAMES.get(main_ref.world.weather, "Clear")
	status_label.text = "%02d:%02d   %s" % [h, m, wname]
	# mission panel
	var mis: MissionManager = main_ref.missions
	var def := mis.current
	if mis.active and not def.is_empty():
		if def.type == "free":
			mission_title.text = "FREE ROAM"
			mission_objective.text = "Explore the open world"
			mission_timer.text = ""
			mission_bar.set_value(0.0)
		else:
			mission_title.text = str(def.title).to_upper()
			mission_objective.text = mis.objective_text(car)
			mission_timer.text = "TIME  " + UIKit.fmt_time(maxf(0.0, float(def.get("time", 0.0)) - mis.elapsed))
			mission_bar.set_value(mis.progress_ratio())
	else:
		mission_title.text = "FREE ROAM"
		mission_objective.text = "Explore the open world"
		mission_timer.text = ""
		mission_bar.set_value(0.0)
	# minimap
	minimap.player_pos = pl
	minimap.player_yaw = pyaw
	minimap.has_target = mis.has_target
	if mis.has_target:
		minimap.target_pos = mis.target
		minimap.target_radius = mis.target_radius
		minimap.fuel_positions = main_ref.world.fuel_stations
	minimap.queue_redraw()
	# navigation arrow
	if mis.has_target:
		arrow.set_target(pl, pyaw, mis.target)
	else:
		arrow.set_target(pl, pyaw, Vector3.ZERO)
		arrow.has_target = false
	var near: bool = true
	if walking:
		near = main_ref.walker_distance_to_car() < 4.5
	set_exit_button(walking, near)


# ===========================================================================
# Mini-map / full map drawing
# ===========================================================================
class Minimap extends Control:
	var world_ref: World
	var player_pos := Vector3.ZERO
	var player_yaw := 0.0
	var has_target := false
	var target_pos := Vector3.ZERO
	var target_radius := 6.0
	var fuel_positions: Array = []
	var full_map := false
	var _hw_pts := PackedVector2Array()

	func _ready() -> void:
		mouse_filter = Control.MOUSE_FILTER_IGNORE

	func _map_center() -> Vector2:
		if full_map:
			return Vector2(40.0, -15.0)
		return Vector2(player_pos.x, player_pos.z)

	func _radius_m() -> float:
		return 760.0 if full_map else 235.0

	func _p(wx: float, wz: float) -> Vector2:
		var c := _map_center()
		var s: float = size.x / (2.0 * _radius_m())
		return Vector2((wx - c.x) * s + size.x * 0.5, (wz - c.y) * s + size.y * 0.5)

	func _draw() -> void:
		var bg := Color(0.035, 0.055, 0.10, 0.9) if not full_map else Color(0.03, 0.045, 0.085, 0.96)
		draw_rect(Rect2(Vector2.ZERO, size), bg)
		var s: float = size.x / (2.0 * _radius_m())
		var line_w: float = 2.0 if not full_map else 2.5
		# land / city area tint
		draw_rect(Rect2(_p(-410.0, -410.0), _p(410.0, 410.0) - _p(-410.0, -410.0)), Color(0.10, 0.13, 0.20, 0.55))
		# river
		var r0 := _p(WorldLayout.RIVER_X0, WorldLayout.RIVER_Z0)
		var r1 := _p(WorldLayout.RIVER_X1, WorldLayout.RIVER_Z1)
		draw_rect(Rect2(r0, r1 - r0), Color(0.10, 0.36, 0.58, 0.95))
		# highway loop
		if _hw_pts.is_empty():
			var path := WorldLayout.highway_path(30.0)
			for p in path:
				_hw_pts.append(Vector2(p.x, p.z))
		var poly := PackedVector2Array()
		for v in _hw_pts:
			poly.append(_p(v.x, v.y))
		if poly.size() > 1:
			draw_polyline(poly, Color(0.95, 0.66, 0.22), line_w + 1.5, true)
		# connectors
		for seg in [[Vector2(0, -400), Vector2(0, -500)], [Vector2(0, 400), Vector2(0, 500)], [Vector2(-400, 0), Vector2(-500, 0)], [Vector2(400, 0), Vector2(790, 0)]]:
			draw_line(_p(seg[0].x, seg[0].y), _p(seg[1].x, seg[1].y), Color(0.80, 0.84, 0.92, 0.85), line_w + 0.5, true)
		# city grid roads
		for k in range(-4, 5):
			var c := float(k) * 100.0
			draw_line(_p(c, -406.0), _p(c, 406.0), Color(0.62, 0.68, 0.80, 0.85), line_w, true)
			draw_line(_p(-406.0, c), _p(406.0, c), Color(0.62, 0.68, 0.80, 0.85), line_w, true)
		# village roads
		for vx in WorldLayout.VIL_ROADS_X:
			draw_line(_p(vx, -124.0), _p(vx, 264.0), Color(0.55, 0.6, 0.7, 0.8), line_w * 0.8, true)
		for vz in WorldLayout.VIL_ROADS_Z:
			draw_line(_p(556.0, vz), _p(792.0, vz), Color(0.55, 0.6, 0.7, 0.8), line_w * 0.8, true)
		# mountain road
		var mpts := PackedVector2Array()
		for i in 13:
			var p := WorldLayout.mountain_road_point(float(i) / 12.0)
			mpts.append(_p(p.x, p.z))
		draw_polyline(mpts, Color(0.75, 0.62, 0.4, 0.9), line_w, true)
		# POIs
		var poi_size: float = 7.0 if not full_map else 10.0
		_draw_square(_p(WorldLayout.SHOWCASE_POS.x, WorldLayout.SHOWCASE_POS.z), poi_size + 1.0, Color(0.15, 0.82, 1.0))
		if world_ref != null:
			for f in world_ref.fuel_stations:
				_draw_square(_p(f.x, f.z), poi_size * 0.7, Color(0.25, 0.9, 0.45))
		else:
			for f in fuel_positions:
				_draw_square(_p(f.x, f.z), poi_size * 0.7, Color(0.25, 0.9, 0.45))
		# mission target
		if has_target:
			var tp := _p(target_pos.x, target_pos.z)
			var rr: float = maxf(5.0, target_radius * s)
			draw_circle(tp, rr + 3.0, Color(1.0, 0.56, 0.12, 0.30))
			draw_arc(tp, rr + 3.0, 0.0, TAU, 24, Color(1.0, 0.60, 0.15), 2.5, true)
			draw_circle(tp, 3.0, Color(1, 1, 1))
		# player arrow
		var cpos := _p(player_pos.x, player_pos.z)
		var f := Vector2(-sin(player_yaw), -cos(player_yaw))
		var r := Vector2(-f.y, f.x)
		var sz: float = 9.0 if not full_map else 13.0
		var tri := PackedVector2Array([cpos + f * sz, cpos - f * sz * 0.6 + r * sz * 0.6, cpos - f * sz * 0.25, cpos - f * sz * 0.6 - r * sz * 0.6])
		draw_colored_polygon(tri, Color(1.0, 0.62, 0.15))
		draw_arc(cpos, sz + 3.0, 0.0, TAU, 20, Color(1, 1, 1, 0.35), 1.5, true)
		if not full_map:
			draw_rect(Rect2(Vector2(0.5, 0.5), size - Vector2(1, 1)), Color(1, 1, 1, 0.18), false, 2.0)

	func _draw_square(p: Vector2, half: float, col: Color) -> void:
		draw_rect(Rect2(p - Vector2(half, half), Vector2(half * 2.0, half * 2.0)), col)
		draw_rect(Rect2(p - Vector2(half, half), Vector2(half * 2.0, half * 2.0)), Color(0, 0, 0, 0.5), false, 1.0)


# ===========================================================================
# Speedometer gauge
# ===========================================================================
class SpeedGauge extends Control:
	var speed := 0.0
	var gear := "1"
	var fuel := 1.0
	var damage := 0.0
	var _fbold: Font
	var _ftitle: Font
	var _fmedium: Font

	func _ready() -> void:
		mouse_filter = Control.MOUSE_FILTER_IGNORE
		_fbold = UIKit.font("bold")
		_ftitle = UIKit.font("title")
		_fmedium = UIKit.font("medium")

	func _draw() -> void:
		if _fbold == null:
			_fbold = UIKit.font("bold")
			_ftitle = UIKit.font("title")
			_fmedium = UIKit.font("medium")
		var c := size * 0.5
		var rad: float = minf(size.x, size.y) * 0.5 - 4.0
		draw_circle(c, rad, Color(0.03, 0.05, 0.09, 0.80))
		draw_arc(c, rad - 1.0, 0.0, TAU, 48, Color(1, 1, 1, 0.12), 2.0, true)
		var a0 := deg_to_rad(135.0)
		var a1 := deg_to_rad(405.0)
		var arc_r := rad - 16.0
		draw_arc(c, arc_r, a0, a1, 56, Color(0.18, 0.23, 0.33, 0.95), 10.0, true)
		var max_speed := 280.0
		var frac := clampf(absf(speed) / max_speed, 0.0, 1.0)
		if frac > 0.004:
			var col := Color(1.0, 0.56, 0.12).lerp(Color(1.0, 0.2, 0.15), clampf((frac - 0.65) / 0.35, 0.0, 1.0))
			draw_arc(c, arc_r, a0, a0 + (a1 - a0) * frac, 56, col, 10.0, true)
		# ticks
		for i in 15:
			var ang := a0 + (a1 - a0) * float(i) / 14.0
			var d := Vector2(cos(ang), sin(ang))
			var major := i % 2 == 0
			draw_line(c + d * (arc_r - (12.0 if major else 8.0)), c + d * (arc_r - 7.0), Color(0.65, 0.72, 0.85, 0.9 if major else 0.5), 2.0, true)
		var nang := a0 + (a1 - a0) * frac
		var nd := Vector2(cos(nang), sin(nang))
		draw_line(c + nd * 14.0, c + nd * (arc_r - 12.0), Color(1.0, 0.36, 0.24), 4.0, true)
		draw_circle(c, 7.0, Color(0.92, 0.94, 0.98))
		# digital speed
		var sp_txt := str(int(round(absf(speed))))
		draw_string(_fbold, Vector2(c.x - 70, c.y + 52), sp_txt, HORIZONTAL_ALIGNMENT_CENTER, 140, 42, Color(0.96, 0.97, 1.0))
		draw_string(_fmedium, Vector2(c.x - 40, c.y + 72), "km/h", HORIZONTAL_ALIGNMENT_CENTER, 80, 15, UIKit.C_MUTED)
		# gear badge
		var gr := Rect2(c.x + 30, c.y - 54, 34, 34)
		draw_style_box(UIKit.sb(Color(0.10, 0.13, 0.2, 0.95), 8, Color(1.0, 0.56, 0.12, 0.8), 1, 0, 0), gr)
		draw_string(_ftitle, Vector2(gr.position.x, gr.position.y + 25), gear, HORIZONTAL_ALIGNMENT_CENTER, 34, 18, UIKit.C_ACCENT)
		# fuel bar
		var fy := c.y + 86.0
		var bw := 116.0
		var bx := c.x - bw * 0.5
		draw_string(_fmedium, Vector2(bx - 2, fy - 4), "FUEL", HORIZONTAL_ALIGNMENT_LEFT, 60, 13, UIKit.C_MUTED)
		draw_string(_fmedium, Vector2(bx + bw - 60, fy - 4), "%d%%" % int(round(fuel * 100.0)), HORIZONTAL_ALIGNMENT_RIGHT, 62, 13, UIKit.C_MUTED)
		_round_bar(Rect2(bx, fy, bw, 8), fuel, UIKit.C_GREEN if fuel > 0.2 else UIKit.C_RED)
		draw_string(_fmedium, Vector2(bx - 2, fy + 24), "BODY", HORIZONTAL_ALIGNMENT_LEFT, 60, 13, UIKit.C_MUTED)
		draw_string(_fmedium, Vector2(bx + bw - 60, fy + 24), "%d%%" % int(round((1.0 - damage) * 100.0)), HORIZONTAL_ALIGNMENT_RIGHT, 62, 13, UIKit.C_MUTED)
		_round_bar(Rect2(bx, fy + 28, bw, 8), 1.0 - damage, UIKit.C_ACCENT2)

	func _round_bar(r: Rect2, v: float, col: Color) -> void:
		draw_style_box(UIKit.sb(Color(0.14, 0.18, 0.26, 0.95), 4, Color(0, 0, 0, 0), 0, 0, 0), r)
		var w: float = maxf(r.size.y, r.size.x * clampf(v, 0.0, 1.0))
		if v > 0.002:
			draw_style_box(UIKit.sb(col, 4, Color(0, 0, 0, 0), 0, 0, 0), Rect2(r.position, Vector2(w, r.size.y)))


# ===========================================================================
# Navigation arrow pointing at the active mission target
# ===========================================================================
class NavArrow extends Control:
	var has_target := false
	var angle := 0.0
	var dist := 0.0
	var _font: Font

	func _ready() -> void:
		mouse_filter = Control.MOUSE_FILTER_IGNORE

	func set_target(player_pos: Vector3, player_yaw: float, target: Vector3) -> void:
		var dx := target.x - player_pos.x
		var dz := target.z - player_pos.z
		dist = sqrt(dx * dx + dz * dz)
		has_target = true
		var fwd := Vector2(-sin(player_yaw), -cos(player_yaw))
		var d := Vector2(dx, dz)
		angle = atan2(fwd.x * d.y - fwd.y * d.x, fwd.x * d.x + fwd.y * d.y)
		queue_redraw()

	func _draw() -> void:
		if not has_target:
			return
		if _font == null:
			_font = UIKit.font("bold")
		var c := Vector2(size.x * 0.5, 44.0)
		draw_circle(c, 34.0, Color(0.03, 0.05, 0.09, 0.72))
		draw_arc(c, 34.0, 0.0, TAU, 32, Color(1, 1, 1, 0.16), 2.0, true)
		var ca := cos(angle)
		var sa := sin(angle)
		var pts := [Vector2(0, -24), Vector2(14, 12), Vector2(0, 4), Vector2(-14, 12)]
		var out := PackedVector2Array()
		for p in pts:
			out.append(c + Vector2(p.x * ca - p.y * sa, p.x * sa + p.y * ca))
		draw_colored_polygon(out, UIKit.C_ACCENT)
		var txt := UIKit.fmt_dist(dist)
		draw_string(_font, Vector2(0, 96), txt, HORIZONTAL_ALIGNMENT_CENTER, size.x, 20, Color(1, 1, 1, 0.95))
