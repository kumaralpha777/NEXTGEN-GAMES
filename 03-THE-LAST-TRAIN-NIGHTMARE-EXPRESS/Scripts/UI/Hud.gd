class_name Hud
extends CanvasLayer
## Gameplay HUD: vitals, objective, prompts, subtitles, toasts, detection
## feedback, touch controls (joystick + buttons), vignette, hiding overlay,
## cinematic text cards, chapter cards and screen fades.

const JOY_RADIUS := 78.0

var game = null
var panels: GamePanels
var root: Control
var joy_view: JoyView
var fade_rect: ColorRect
var vignette: ColorRect
var vignette_mat: ShaderMaterial
var slats: ColorRect
var slats_mat: ShaderMaterial
var hud_layer: Control
var obj_chapter: Label
var obj_text: Label
var obj_room: Label
var hp_bar: ProgressBar
var st_bar: ProgressBar
var bat_bar: ProgressBar
var prompt_panel: PanelContainer
var prompt_label: Label
var subtitle_panel: PanelContainer
var subtitle_label: Label
var toast_box: VBoxContainer
var tip_panel: PanelContainer
var tip_label: Label
var detect_panel: PanelContainer
var detect_label: Label
var detect_bar: ProgressBar
var interact_btn: Button
var run_btn: Button
var crouch_btn: Button
var light_btn: Button
var bag_btn: Button
var pause_btn: Button
var buttons_box: VBoxContainer

var joy_id := -1
var look_id := -1
var joy_default_center := Vector2(150.0, 570.0)
var _ui_touches: Dictionary = {}
var joy_center := Vector2.ZERO
var joy_vec := Vector2.ZERO
var look_last := Vector2.ZERO
var run_toggle := false
var _subtitle_t := 0.0
var _tip_t := 0.0
var _fade_tween: Tween
var _prompt_text := ""
var _hidden_overlay := 0.0
var _hidden_target := 0.0
var _cine_active := false
var _cine_catch: Control
var _cine_box: VBoxContainer
var _cine_kicker: Label
var _cine_title: Label
var _cine_text: Label
var _cine_hint: Label
var _cine_lines: Array = []
var _cine_index := 0
var _cine_timer := 0.0
var _cine_auto := 0.0
var _cine_cb: Callable = Callable()
var _cine_block := false
var _use_touch := false


class JoyView extends Control:
	var hud = null
	func _draw() -> void:
		if hud == null:
			return
		var center: Vector2 = hud.joy_default_center if hud.joy_id == -1 else hud.joy_center
		draw_circle(center, JOY_RADIUS, Color(1, 1, 1, 0.06))
		draw_arc(center, JOY_RADIUS, 0.0, TAU, 48, Color(0.88, 0.72, 0.4, 0.45), 3.0, true)
		if hud.joy_id != -1:
			var kp: Vector2 = hud.joy_center + hud.joy_vec * JOY_RADIUS
			draw_circle(kp, 34.0, Color(0.88, 0.72, 0.4, 0.5))
			draw_arc(kp, 34.0, 0.0, TAU, 32, Color(1.0, 0.93, 0.78, 0.85), 2.0, true)


func _ready() -> void:
	layer = 10
	process_mode = Node.PROCESS_MODE_ALWAYS
	root = Control.new()
	root.name = "HudRoot"
	root.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	root.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(root)
	_build_vignette()
	_build_hud()
	_build_panels()
	_build_cinematic()
	fade_rect = ColorRect.new()
	fade_rect.color = Color(0, 0, 0, 1)
	fade_rect.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	fade_rect.mouse_filter = Control.MOUSE_FILTER_IGNORE
	fade_rect.z_index = 200
	root.add_child(fade_rect)
	joy_view = JoyView.new()
	joy_view.hud = self
	joy_view.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	joy_view.mouse_filter = Control.MOUSE_FILTER_IGNORE
	joy_view.z_index = 60
	root.add_child(joy_view)
	apply_layout_settings()


func _build_vignette() -> void:
	vignette = ColorRect.new()
	vignette.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	vignette.mouse_filter = Control.MOUSE_FILTER_IGNORE
	vignette_mat = ShaderMaterial.new()
	vignette_mat.shader = load("res://Shaders/vignette.gdshader")
	vignette.material = vignette_mat
	root.add_child(vignette)
	slats = ColorRect.new()
	slats.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	slats.mouse_filter = Control.MOUSE_FILTER_IGNORE
	slats_mat = ShaderMaterial.new()
	slats_mat.shader = load("res://Shaders/hide_slats.gdshader")
	slats.material = slats_mat
	slats.visible = false
	root.add_child(slats)


func _build_hud() -> void:
	hud_layer = Control.new()
	hud_layer.name = "HudLayer"
	hud_layer.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	hud_layer.mouse_filter = Control.MOUSE_FILTER_IGNORE
	root.add_child(hud_layer)
	# --- objective panel (top-left)
	var obj_panel := UI.panel(Color(0.03, 0.025, 0.03, 0.72), Color(0.5, 0.4, 0.23, 0.75), 1, 8)
	obj_panel.position = Vector2(20, 16)
	obj_panel.custom_minimum_size = Vector2(470, 0)
	obj_panel.mouse_filter = Control.MOUSE_FILTER_IGNORE
	hud_layer.add_child(obj_panel)
	var om := MarginContainer.new()
	for s in ["left", "right"]:
		om.add_theme_constant_override("margin_" + s, 14)
	om.add_theme_constant_override("margin_top", 8)
	om.add_theme_constant_override("margin_bottom", 9)
	obj_panel.add_child(om)
	var ov := UI.vbox(2)
	om.add_child(ov)
	obj_chapter = UI.label("CHAPTER 1 - THE EMPTY COMPARTMENT", 16, "bold", UI.COL_GOLD)
	ov.add_child(obj_chapter)
	obj_text = UI.wrapped_label("", 20, "medium", UI.COL_TEXT, HORIZONTAL_ALIGNMENT_LEFT, 440)
	ov.add_child(obj_text)
	obj_room = UI.label("", 14, "regular", UI.COL_DIM)
	ov.add_child(obj_room)
	# --- vitals (under objective)
	var vit := UI.vbox(5)
	vit.position = Vector2(26, 132)
	hud_layer.add_child(vit)
	hp_bar = _make_bar(Color(0.78, 0.2, 0.17), "HEALTH")
	vit.add_child(hp_bar.get_parent())
	st_bar = _make_bar(Color(0.85, 0.68, 0.32), "STAMINA")
	vit.add_child(st_bar.get_parent())
	bat_bar = _make_bar(Color(0.42, 0.66, 0.9), "LAMP")
	vit.add_child(bat_bar.get_parent())
	# --- pause button (top-right)
	pause_btn = UI.small_button("II", 24, Vector2(64, 54), false)
	pause_btn.set_anchors_and_offsets_preset(Control.PRESET_TOP_RIGHT)
	pause_btn.position = Vector2(-88, 18)
	pause_btn.pressed.connect(func(): if game != null: game.pause_game())
	hud_layer.add_child(pause_btn)
	# --- detection indicator (top-center)
	detect_panel = UI.panel(Color(0.05, 0.02, 0.02, 0.8), Color(0.72, 0.15, 0.13, 0.9), 2, 8)
	detect_panel.set_anchors_and_offsets_preset(Control.PRESET_CENTER_TOP)
	detect_panel.position = Vector2(-150, 18)
	detect_panel.custom_minimum_size = Vector2(300, 46)
	detect_panel.mouse_filter = Control.MOUSE_FILTER_IGNORE
	detect_panel.visible = false
	hud_layer.add_child(detect_panel)
	var dv := UI.vbox(2)
	var dm := MarginContainer.new()
	for s in ["left", "right"]:
		dm.add_theme_constant_override("margin_" + s, 12)
	dm.add_theme_constant_override("margin_top", 4)
	dm.add_theme_constant_override("margin_bottom", 5)
	detect_panel.add_child(dm)
	dm.add_child(dv)
	detect_label = UI.label("", 19, "bold", Color(1.0, 0.72, 0.5), HORIZONTAL_ALIGNMENT_CENTER)
	dv.add_child(detect_label)
	detect_bar = ProgressBar.new()
	detect_bar.show_percentage = false
	detect_bar.custom_minimum_size = Vector2(270, 7)
	detect_bar.max_value = 1.0
	detect_bar.add_theme_stylebox_override("background", UI.flat(Color(0.12, 0.08, 0.08, 1), Color(0, 0, 0, 0), 0, 3))
	detect_bar.add_theme_stylebox_override("fill", UI.flat(Color(0.95, 0.3, 0.22, 1), Color(0, 0, 0, 0), 0, 3))
	dv.add_child(detect_bar)
	# --- toast stack (top-center, lower)
	toast_box = UI.vbox(6)
	toast_box.set_anchors_and_offsets_preset(Control.PRESET_CENTER_TOP)
	toast_box.position = Vector2(-310, 78)
	toast_box.custom_minimum_size = Vector2(620, 0)
	toast_box.alignment = BoxContainer.ALIGNMENT_BEGIN
	toast_box.mouse_filter = Control.MOUSE_FILTER_IGNORE
	hud_layer.add_child(toast_box)
	# --- prompt (bottom center)
	prompt_panel = UI.panel(Color(0.04, 0.03, 0.03, 0.86), UI.COL_GOLD, 2, 8)
	prompt_panel.set_anchors_and_offsets_preset(Control.PRESET_CENTER_BOTTOM)
	prompt_panel.position = Vector2(-280, -132)
	prompt_panel.custom_minimum_size = Vector2(560, 0)
	prompt_panel.mouse_filter = Control.MOUSE_FILTER_IGNORE
	prompt_panel.visible = false
	hud_layer.add_child(prompt_panel)
	var pm := MarginContainer.new()
	for s in ["left", "right"]:
		pm.add_theme_constant_override("margin_" + s, 18)
	pm.add_theme_constant_override("margin_top", 8)
	pm.add_theme_constant_override("margin_bottom", 9)
	prompt_panel.add_child(pm)
	prompt_label = UI.label("", 23, "semi", Color(1.0, 0.92, 0.75), HORIZONTAL_ALIGNMENT_CENTER)
	pm.add_child(prompt_label)
	# --- subtitle (above prompt)
	subtitle_panel = UI.panel(Color(0, 0, 0, 0.72), Color(0, 0, 0, 0), 0, 6)
	subtitle_panel.set_anchors_and_offsets_preset(Control.PRESET_CENTER_BOTTOM)
	subtitle_panel.position = Vector2(-470, -206)
	subtitle_panel.custom_minimum_size = Vector2(940, 0)
	subtitle_panel.mouse_filter = Control.MOUSE_FILTER_IGNORE
	subtitle_panel.visible = false
	hud_layer.add_child(subtitle_panel)
	var sm := MarginContainer.new()
	sm.add_theme_constant_override("margin_left", 16)
	sm.add_theme_constant_override("margin_right", 16)
	sm.add_theme_constant_override("margin_top", 6)
	sm.add_theme_constant_override("margin_bottom", 6)
	subtitle_panel.add_child(sm)
	subtitle_label = UI.label("", 22, "medium", Color(0.96, 0.93, 0.86), HORIZONTAL_ALIGNMENT_CENTER)
	subtitle_label.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	subtitle_label.custom_minimum_size = Vector2(900, 0)
	sm.add_child(subtitle_label)
	# --- tutorial tip (just above subtitles)
	tip_panel = UI.panel(Color(0.05, 0.04, 0.035, 0.88), Color(0.85, 0.68, 0.36, 0.9), 1, 8)
	tip_panel.set_anchors_and_offsets_preset(Control.PRESET_CENTER_BOTTOM)
	tip_panel.position = Vector2(-360, -262)
	tip_panel.custom_minimum_size = Vector2(720, 0)
	tip_panel.mouse_filter = Control.MOUSE_FILTER_IGNORE
	tip_panel.visible = false
	hud_layer.add_child(tip_panel)
	var tm := MarginContainer.new()
	for s in ["left", "right"]:
		tm.add_theme_constant_override("margin_" + s, 16)
	tm.add_theme_constant_override("margin_top", 6)
	tm.add_theme_constant_override("margin_bottom", 7)
	tip_panel.add_child(tm)
	tip_label = UI.label("", 19, "medium", Color(0.95, 0.86, 0.72), HORIZONTAL_ALIGNMENT_CENTER)
	tip_label.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	tip_label.custom_minimum_size = Vector2(680, 0)
	tm.add_child(tip_label)
	# --- action buttons
	buttons_box = UI.vbox(10)
	hud_layer.add_child(buttons_box)
	var row_top := UI.hbox(10)
	row_top.alignment = BoxContainer.ALIGNMENT_END
	buttons_box.add_child(row_top)
	run_btn = UI.small_button("RUN", 20, Vector2(88, 70), false)
	run_btn.button_down.connect(func():
		if game != null and game.player != null:
			game.player.sprint_toggle = true
		run_toggle = true
		run_btn.modulate = Color(1.2, 1.0, 0.7))
	run_btn.button_up.connect(func():
		if game != null and game.player != null:
			game.player.sprint_toggle = false
		run_toggle = false
		run_btn.modulate = Color(1, 1, 1))
	row_top.add_child(run_btn)
	light_btn = UI.small_button("LIGHT", 18, Vector2(88, 70), false)
	light_btn.pressed.connect(func(): if game != null and game.player != null: game.player.toggle_flashlight())
	row_top.add_child(light_btn)
	bag_btn = UI.small_button("BAG", 20, Vector2(88, 70), false)
	bag_btn.pressed.connect(func(): if game != null: game.open_inventory())
	row_top.add_child(bag_btn)
	var row_main := UI.hbox(10)
	row_main.alignment = BoxContainer.ALIGNMENT_END
	buttons_box.add_child(row_main)
	crouch_btn = UI.small_button("CROUCH", 17, Vector2(96, 84), false)
	crouch_btn.pressed.connect(func(): if game != null and game.player != null: game.player.toggle_crouch())
	row_main.add_child(crouch_btn)
	interact_btn = UI.button("INTERACT", 21, Vector2(136, 136), true)
	interact_btn.pressed.connect(func(): if game != null: game.try_interact())
	row_main.add_child(interact_btn)


func _make_bar(color: Color, title: String) -> ProgressBar:
	var h := UI.hbox(8)
	h.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var l := UI.label(title, 15, "bold", Color(0.86, 0.8, 0.7))
	l.custom_minimum_size = Vector2(72, 0)
	h.add_child(l)
	var b := ProgressBar.new()
	b.show_percentage = false
	b.custom_minimum_size = Vector2(190, 12)
	b.max_value = 100.0
	b.size_flags_vertical = Control.SIZE_SHRINK_CENTER
	b.mouse_filter = Control.MOUSE_FILTER_IGNORE
	b.add_theme_stylebox_override("background", UI.flat(Color(0, 0, 0, 0.6), Color(0.3, 0.26, 0.2, 0.7), 1, 4))
	b.add_theme_stylebox_override("fill", UI.flat(color, Color(0, 0, 0, 0), 0, 4))
	h.add_child(b)
	return b


func _build_panels() -> void:
	panels = GamePanels.new()
	panels.name = "Panels"
	panels.hud = self
	root.add_child(panels)


func _build_cinematic() -> void:
	_cine_catch = Control.new()
	_cine_catch.name = "CinematicLayer"
	_cine_catch.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	_cine_catch.mouse_filter = Control.MOUSE_FILTER_STOP
	_cine_catch.visible = false
	_cine_catch.z_index = 150
	_cine_catch.gui_input.connect(_on_cine_input)
	root.add_child(_cine_catch)
	var bg := ColorRect.new()
	bg.color = Color(0.006, 0.005, 0.007, 0.97)
	bg.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	bg.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_cine_catch.add_child(bg)
	var center := CenterContainer.new()
	center.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	center.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_cine_catch.add_child(center)
	_cine_box = UI.vbox(16)
	_cine_box.custom_minimum_size = Vector2(980, 0)
	_cine_box.mouse_filter = Control.MOUSE_FILTER_IGNORE
	center.add_child(_cine_box)
	_cine_kicker = UI.label("", 24, "bold", Color(0.86, 0.4, 0.3), HORIZONTAL_ALIGNMENT_CENTER)
	_cine_box.add_child(_cine_kicker)
	_cine_title = UI.label("", 58, "title", Color(0.93, 0.8, 0.52), HORIZONTAL_ALIGNMENT_CENTER)
	_cine_title.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	_cine_title.custom_minimum_size = Vector2(980, 0)
	_cine_box.add_child(_cine_title)
	var sep := ColorRect.new()
	sep.color = Color(0.72, 0.56, 0.28, 0.85)
	sep.custom_minimum_size = Vector2(320, 2)
	sep.size_flags_horizontal = Control.SIZE_SHRINK_CENTER
	_cine_box.add_child(sep)
	_cine_text = UI.label("", 28, "type", Color(0.9, 0.86, 0.78), HORIZONTAL_ALIGNMENT_CENTER)
	_cine_text.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	_cine_text.custom_minimum_size = Vector2(980, 0)
	_cine_box.add_child(_cine_text)
	_cine_hint = UI.label("TAP TO CONTINUE", 17, "semi", Color(0.62, 0.56, 0.46), HORIZONTAL_ALIGNMENT_CENTER)
	_cine_box.add_child(_cine_hint)


# ------------------------------------------------------------------- layout
func apply_layout_settings() -> void:
	var left_handed: bool = bool(GameData.settings.get("left_handed", false))
	var vs: Vector2 = get_viewport().get_visible_rect().size
	if left_handed:
		buttons_box.set_anchors_and_offsets_preset(Control.PRESET_BOTTOM_LEFT)
		buttons_box.offset_left = 26
		buttons_box.offset_top = -236
		buttons_box.offset_right = 310
		buttons_box.offset_bottom = -20
		joy_default_center = Vector2(vs.x - 150, vs.y - 150)
	else:
		buttons_box.set_anchors_and_offsets_preset(Control.PRESET_BOTTOM_RIGHT)
		buttons_box.offset_left = -310
		buttons_box.offset_top = -236
		buttons_box.offset_right = -26
		buttons_box.offset_bottom = -20
		joy_default_center = Vector2(150, vs.y - 150)
	if joy_view != null:
		joy_view.queue_redraw()


func is_left_handed() -> bool:
	return bool(GameData.settings.get("left_handed", false))


# ------------------------------------------------------------------ updates
func set_chapter_header(chapter: int, objective: String, room: String) -> void:
	var ch := StoryData.chapter(chapter)
	obj_chapter.text = "CHAPTER %d - %s" % [chapter, str(ch["title"])]
	obj_text.text = objective
	obj_room.text = room


func set_prompt(text: String) -> void:
	if text == _prompt_text:
		return
	_prompt_text = text
	if text == "":
		prompt_panel.visible = false
		interact_btn.modulate = Color(1, 1, 1)
		return
	prompt_panel.visible = true
	var suffix := "  [E]" if not _use_touch else ""
	prompt_label.text = text + suffix
	interact_btn.modulate = Color(1.15, 1.0, 0.8)


func clear_prompt() -> void:
	set_prompt("")


func update_vitals(hp: float, stamina: float, battery: float, flashlight_on: bool, hidden: bool) -> void:
	hp_bar.value = clampf(hp, 0.0, 100.0)
	st_bar.value = clampf(stamina, 0.0, 100.0)
	bat_bar.value = clampf(battery, 0.0, 100.0)
	bat_bar.modulate = Color(1.2, 1.15, 1.0) if flashlight_on else Color(0.85, 0.88, 0.95)
	interact_btn.text = "LEAVE" if hidden else "INTERACT"
	crouch_btn.modulate = Color(1.2, 1.0, 0.7) if (game != null and game.player != null and game.player.crouching) else Color(1, 1, 1)
	light_btn.modulate = Color(1.2, 1.05, 0.75) if flashlight_on else Color(1, 1, 1)
	run_btn.modulate = Color(1.2, 1.0, 0.7) if run_toggle else Color(1, 1, 1)


func set_detection(level: float, label: String) -> void:
	if level <= 0.06 and label == "":
		detect_panel.visible = false
		return
	detect_panel.visible = true
	detect_label.text = label
	detect_bar.value = clampf(level, 0.0, 1.0)


func set_vignette(damage: float, fear: float, darkness: float) -> void:
	vignette_mat.set_shader_parameter("damage", clampf(damage, 0.0, 1.0))
	vignette_mat.set_shader_parameter("fear", clampf(fear, 0.0, 1.0))
	vignette_mat.set_shader_parameter("darkness", clampf(darkness, 0.0, 1.0))


func set_hidden_overlay(on: bool) -> void:
	_hidden_target = 1.0 if on else 0.0
	slats.visible = true


func flash_damage() -> void:
	vignette_mat.set_shader_parameter("damage", 1.0)


func subtitle(text: String, dur: float = 4.0) -> void:
	if not bool(GameData.settings.get("subtitles", true)):
		# still show the broadcast announcement in the objective/toast area
		toast("\"%s\"" % text)
		return
	subtitle_label.text = "\"%s\"" % text
	subtitle_panel.visible = true
	_subtitle_t = dur


func toast(text: String) -> void:
	if toast_box.get_child_count() >= 4:
		var first := toast_box.get_child(0)
		toast_box.remove_child(first)
		first.queue_free()
	var l := UI.label(text, 21, "semi", Color(1.0, 0.9, 0.72), HORIZONTAL_ALIGNMENT_CENTER)
	l.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	l.custom_minimum_size = Vector2(600, 0)
	var sb := UI.panel(Color(0.04, 0.035, 0.03, 0.86), Color(0.6, 0.48, 0.26, 0.8), 1, 8)
	sb.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var m := MarginContainer.new()
	m.add_theme_constant_override("margin_left", 16)
	m.add_theme_constant_override("margin_right", 16)
	m.add_theme_constant_override("margin_top", 6)
	m.add_theme_constant_override("margin_bottom", 7)
	sb.add_child(m)
	m.add_child(l)
	toast_box.add_child(sb)
	var tw := create_tween()
	tw.tween_interval(3.0)
	tw.tween_property(sb, "modulate:a", 0.0, 0.6)
	tw.tween_callback(sb.queue_free)


func show_tip(text: String, dur: float = 7.0) -> void:
	if not bool(GameData.settings.get("tutorial", true)):
		return
	tip_label.text = text
	tip_panel.visible = true
	_tip_t = dur


# -------------------------------------------------------------------- fades
func fade_to(alpha: float, time: float = 0.6, on_done: Callable = Callable()) -> void:
	if _fade_tween != null and _fade_tween.is_valid():
		_fade_tween.kill()
	_fade_tween = create_tween()
	_fade_tween.tween_property(fade_rect, "color:a", clampf(alpha, 0.0, 1.0), maxf(time, 0.01))
	if on_done.is_valid():
		_fade_tween.tween_callback(on_done)


func set_fade_instant(alpha: float) -> void:
	if _fade_tween != null and _fade_tween.is_valid():
		_fade_tween.kill()
	fade_rect.color.a = clampf(alpha, 0.0, 1.0)


# --------------------------------------------------------------- cinematic
func play_lines(kicker: String, title: String, lines: Array, on_done: Callable, auto_sec: float = 0.0, block_tap: bool = true) -> void:
	_cine_active = true
	_cine_lines = lines
	_cine_index = 0
	_cine_auto = auto_sec
	_cine_cb = on_done
	_cine_block = block_tap
	_cine_kicker.text = kicker
	_cine_title.text = title
	_cine_title.visible = title != ""
	_cine_catch.visible = true
	_cine_hint.text = "TAP TO CONTINUE" if auto_sec <= 0.0 else ""
	_show_cine_line()


func _show_cine_line() -> void:
	if _cine_index >= _cine_lines.size():
		_finish_cine()
		return
	# lines can be a plain String or [text, hold_seconds]
	var entry = _cine_lines[_cine_index]
	if entry is Array:
		_cine_text.text = str(entry[0])
		_cine_timer = float(entry[1]) if _cine_auto <= 0.0 else _cine_auto
		_cine_auto = maxf(_cine_auto, 0.0)
	else:
		_cine_text.text = str(entry)
		_cine_timer = _cine_auto


func _cine_next() -> void:
	if not _cine_active:
		return
	_cine_index += 1
	AudioManager.ui("ui_click")
	_show_cine_line()


func _finish_cine() -> void:
	if not _cine_active:
		return
	_cine_active = false
	_cine_catch.visible = false
	var cb := _cine_cb
	_cine_cb = Callable()
	if cb.is_valid():
		cb.call()


func skip_cinematic() -> void:
	_finish_cine()


func is_cinematic() -> bool:
	return _cine_active


func _on_cine_input(event: InputEvent) -> void:
	if not _cine_block:
		return
	var pressed := false
	if event is InputEventScreenTouch and (event as InputEventScreenTouch).pressed:
		pressed = true
	elif event is InputEventMouseButton and (event as InputEventMouseButton).pressed and (event as InputEventMouseButton).button_index == MOUSE_BUTTON_LEFT:
		pressed = true
	if pressed:
		# small guard so one tap does not skip two cards
		if _cine_timer > -900.0:
			_cine_next()


# ------------------------------------------------------------------- input
func _allowed() -> bool:
	return game != null and game.state == "PLAYING" and not game.get_tree().paused and not panels.is_open() and not _cine_active


func _is_over_ui(pos: Vector2) -> bool:
	if pause_btn != null and is_instance_valid(pause_btn) and pause_btn.get_global_rect().has_point(pos):
		return true
	if buttons_box != null and is_instance_valid(buttons_box) and buttons_box.get_global_rect().has_point(pos):
		return true
	if panels != null and is_instance_valid(panels) and panels.is_open():
		return true
	return false


func _unhandled_input(event: InputEvent) -> void:
	if not _allowed():
		return
	if event is InputEventScreenTouch:
		var t := event as InputEventScreenTouch
		_use_touch = true
		var vs := get_viewport().get_visible_rect().size
		if t.pressed:
			if _is_over_ui(t.position):
				_ui_touches[t.index] = true
				return
			var left_zone: bool = (t.position.x < vs.x * 0.46) != is_left_handed()
			if left_zone and t.position.y > vs.y * 0.22 and joy_id == -1:
				joy_id = t.index
				joy_center = Vector2(clampf(t.position.x, JOY_RADIUS + 16.0, vs.x - JOY_RADIUS - 16.0), clampf(t.position.y, JOY_RADIUS + 16.0, vs.y - JOY_RADIUS - 16.0))
				joy_vec = Vector2.ZERO
				joy_view.queue_redraw()
			elif look_id == -1:
				look_id = t.index
				look_last = t.position
			get_viewport().set_input_as_handled()
		else:
			_ui_touches.erase(t.index)
			if t.index == joy_id:
				joy_id = -1
				joy_vec = Vector2.ZERO
				joy_view.queue_redraw()
			elif t.index == look_id:
				look_id = -1
	elif event is InputEventScreenDrag:
		var d := event as InputEventScreenDrag
		if _ui_touches.has(d.index):
			return
		if d.index == joy_id:
			var v := (d.position - joy_center) / JOY_RADIUS
			if v.length() > 1.0:
				v = v.normalized()
			joy_vec = v
			joy_view.queue_redraw()
			get_viewport().set_input_as_handled()
		elif d.index == look_id:
			var delta := d.position - look_last
			look_last = d.position
			if game != null and game.player != null:
				game.player.add_look(delta.x, delta.y, true)
			get_viewport().set_input_as_handled()
	elif event is InputEventMouseMotion:
		if Input.mouse_mode == Input.MOUSE_MODE_CAPTURED and game != null and game.player != null:
			var mm := event as InputEventMouseMotion
			game.player.add_look(mm.relative.x, mm.relative.y, false)


func get_move_vector() -> Vector2:
	if joy_id == -1 or not _allowed():
		return Vector2.ZERO
	return joy_vec


func reset_controls() -> void:
	joy_id = -1
	look_id = -1
	joy_vec = Vector2.ZERO
	run_toggle = false
	if joy_view != null:
		joy_view.queue_redraw()
	set_prompt("")


func _on_run() -> void:
	run_toggle = not run_toggle
	if game != null and game.player != null:
		game.player.sprint_toggle = run_toggle


# ------------------------------------------------------------------ process
func _process(delta: float) -> void:
	# touch movement -> player
	if game != null and game.player != null:
		if _allowed():
			game.player.move_input = get_move_vector()
		else:
			game.player.move_input = Vector2.ZERO
	# interact button availability
	if interact_btn != null and is_instance_valid(interact_btn):
		var has_target := game != null and game.target_interactable != null and is_instance_valid(game.target_interactable)
		var can_interact: bool = has_target or (game != null and game.player != null and game.player.hidden)
		interact_btn.disabled = not can_interact
		interact_btn.modulate.a = 1.0 if can_interact else 0.4
	# subtitles
	if _subtitle_t > 0.0:
		_subtitle_t -= delta
		if _subtitle_t <= 0.0:
			subtitle_panel.visible = false
	if _tip_t > 0.0:
		_tip_t -= delta
		if _tip_t <= 0.0:
			tip_panel.visible = false
	# hiding overlay fade + light flicker
	_hidden_overlay = move_toward(_hidden_overlay, _hidden_target, delta * 4.0)
	if slats.visible:
		slats_mat.set_shader_parameter("amount", _hidden_overlay)
		if _hidden_overlay <= 0.001 and _hidden_target <= 0.0:
			slats.visible = false
	if _cine_active and _cine_auto > 0.0:
		_cine_timer -= delta
		if _cine_timer <= 0.0:
			_cine_next()
