class_name SettingsPanel
extends RefCounted
## Builds the settings page. Every control writes straight to GameData, so
## changes apply at once and are saved to disk.

static func build(menus) -> Dictionary:
	var controls := {}
	var root := Control.new()
	root.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	root.add_child(UI.dim_layer(0.78))
	var center := CenterContainer.new()
	center.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	center.mouse_filter = Control.MOUSE_FILTER_IGNORE
	root.add_child(center)
	var p := UI.panel(UI.COL_BG, UI.COL_GOLD_DIM, 2, 12)
	p.custom_minimum_size = Vector2(980, 620)
	center.add_child(p)
	var margin := MarginContainer.new()
	margin.add_theme_constant_override("margin_left", 36)
	margin.add_theme_constant_override("margin_right", 36)
	margin.add_theme_constant_override("margin_top", 22)
	margin.add_theme_constant_override("margin_bottom", 22)
	p.add_child(margin)
	var outer := UI.vbox(10)
	margin.add_child(outer)
	outer.add_child(UI.heading("SETTINGS", 36))
	outer.add_child(UI.label("Changes apply immediately and are saved on this device.", 17, "regular", UI.COL_DIM, HORIZONTAL_ALIGNMENT_CENTER))
	var sep := ColorRect.new()
	sep.color = UI.COL_GOLD_DIM
	sep.custom_minimum_size = Vector2(0, 2)
	outer.add_child(sep)
	var scroll := ScrollContainer.new()
	scroll.custom_minimum_size = Vector2(900, 430)
	scroll.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	scroll.size_flags_vertical = Control.SIZE_EXPAND_FILL
	outer.add_child(scroll)
	var list := UI.vbox(12)
	list.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	list.custom_minimum_size.x = 880
	scroll.add_child(list)

	# --- audio
	list.add_child(_section("AUDIO"))
	_add_slider(list, controls, "master", "Master Volume", 0.0, 1.0, 0.05, true)
	_add_slider(list, controls, "music", "Music Volume", 0.0, 1.0, 0.05, true)
	_add_slider(list, controls, "sfx", "Sound Effects Volume", 0.0, 1.0, 0.05, true)
	# --- controls
	list.add_child(_section("CONTROLS"))
	_add_slider(list, controls, "sensitivity", "Camera Sensitivity", 0.4, 2.5, 0.05, false)
	_add_toggle(list, controls, "invert_y", "Invert Camera (Y)")
	_add_toggle(list, controls, "left_handed", "Left-handed Controls (joystick right, look left)")
	_add_toggle(list, controls, "tutorial", "Tutorial Hints")
	# --- accessibility
	list.add_child(_section("ACCESSIBILITY"))
	_add_slider(list, controls, "brightness", "Brightness", 0.6, 1.5, 0.05, true)
	_add_toggle(list, controls, "headbob", "Head Bob")
	_add_toggle(list, controls, "motion_fx", "Motion Effects (bob, camera shake)")
	_add_toggle(list, controls, "subtitles", "Subtitles")
	# --- graphics & gameplay
	list.add_child(_section("GRAPHICS & GAMEPLAY"))
	_add_option(list, controls, "quality", "Graphics Quality", ["LOW", "MEDIUM", "HIGH"])
	_add_slider(list, controls, "res_scale", "Resolution Scale (3D)", 0.6, 1.0, 0.05, true)
	_add_option(list, controls, "difficulty", "Difficulty", ["GENTLE", "STANDARD", "NIGHTMARE"])
	list.add_child(UI.label("Difficulty changes enemy speed, sight, damage and flashlight drain.", 15, "regular", UI.COL_DIM))

	var bottom := UI.hbox(12)
	bottom.alignment = BoxContainer.ALIGNMENT_CENTER
	outer.add_child(bottom)
	var back := UI.button("BACK", 24, Vector2(260, 52), true)
	back.pressed.connect(func(): menus.handle_back())
	bottom.add_child(back)
	controls["_root"] = root
	controls["_back"] = back
	return controls


static func _section(text: String) -> Label:
	var l := UI.label(text, 19, "bold", UI.COL_GOLD)
	return l


static func _row(text: String, control: Control, value_label: Label = null) -> HBoxContainer:
	var h := UI.hbox(16)
	h.custom_minimum_size = Vector2(860, 44)
	var l := UI.label(text, 21, "medium", UI.COL_TEXT)
	l.custom_minimum_size = Vector2(360, 0)
	h.add_child(l)
	h.add_child(control)
	if value_label != null:
		h.add_child(value_label)
	return h


static func _add_slider(list: VBoxContainer, controls: Dictionary, key: String, text: String, min_v: float, max_v: float, step: float, percent: bool) -> void:
	var value_label := UI.label("", 20, "semi", UI.COL_GOLD, HORIZONTAL_ALIGNMENT_RIGHT)
	value_label.custom_minimum_size = Vector2(80, 0)
	var s := UI.slider(min_v, max_v, step, float(GameData.settings.get(key, min_v)))
	s.custom_minimum_size = Vector2(360, 40)
	if percent and max_v <= 1.5:
		value_label.text = "%d%%" % int(round(s.value * 100.0))
	else:
		value_label.text = "%.2fx" % s.value
	s.value_changed.connect(func(v: float):
		var val := snappedf(v, step)
		GameData.set_setting(key, val)
		if percent and max_v <= 1.5:
			value_label.text = "%d%%" % int(round(val * 100.0))
		else:
			value_label.text = "%.2fx" % val)
	list.add_child(_row(text, s, value_label))
	controls[key] = s


static func _add_toggle(list: VBoxContainer, controls: Dictionary, key: String, text: String) -> void:
	var b := UI.small_button("ON" if bool(GameData.settings.get(key, true)) else "OFF", 19, Vector2(110, 42), true)
	b.pressed.connect(func():
		var new_val: bool = not bool(GameData.settings.get(key, true))
		GameData.set_setting(key, new_val)
		b.text = "ON" if new_val else "OFF")
	list.add_child(_row(text, b))
	controls[key] = b


static func _add_option(list: VBoxContainer, controls: Dictionary, key: String, text: String, options: Array) -> void:
	var idx: int = clampi(int(GameData.settings.get(key, 1)), 0, options.size() - 1)
	var b := UI.small_button(str(options[idx]), 19, Vector2(190, 42), true)
	b.pressed.connect(func():
		idx = (idx + 1) % options.size()
		GameData.set_setting(key, idx)
		b.text = str(options[idx]))
	list.add_child(_row(text, b))
	controls[key] = b
