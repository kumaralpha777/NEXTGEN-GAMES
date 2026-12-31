class_name UIManager
extends CanvasLayer
## All menus, sub-screens, pause menu, dialogs and navigation history.
## Android Back is routed here through the BackManager autoload.

enum State { BOOT, SPLASH, LOADING, MENU, PLAYING }

var main = null
var state: int = State.BOOT
var stack: Array = []
var screens: Dictionary = {}
var hud: HUD
var root: Control

# splash / loading
var splash: Control
var loading: Control
var loading_label: Label

# pause / dialogs
var pause_panel: PanelContainer
var pause_open := false
var paused_parent := false
var pause_info: Label
var exit_dialog: PanelContainer
var exit_dialog_open := false
var result_panel: PanelContainer
var result_open := false
var result_title: Label
var result_sub: Label
var result_line1: Label
var result_line2: Label
var toast_panel: PanelContainer
var toast_label: Label
var _toast_t := 0.0

# main screen
var main_name_label: Label
var main_money_label: Label

# garage
var garage_list: VBoxContainer
var garage_view_car := "hatch"
var garage_name: Label
var garage_sub: Label
var garage_desc: Label
var garage_stat_bars: Array = []
var garage_stat_vals: Array = []
var garage_upgrade_rows: Array = []
var garage_upgrade_title: Label
var garage_primary: Button
var garage_second: Button
var garage_money: Label

# missions
var mission_list: VBoxContainer
var mission_selected := "checkpoint"
var mission_title: Label
var mission_cat: Label
var mission_desc: Label
var mission_info: Label
var mission_start_btn: Button

# profile
var profile_name_edit: LineEdit
var profile_char_buttons: Array = []
var profile_stats: Dictionary = {}
var profile_level_label: Label
var profile_xp_bar: UIKit.Bar
var profile_money: Label

# settings
var settings_sliders: Dictionary = {}
var settings_values: Dictionary = {}
var settings_quality_buttons: Dictionary = {}
var settings_show_touch_btn: Button
var settings_money: Label

# map
var map_view: HUD.Minimap
var map_money: Label


func setup(main_ref) -> void:
	main = main_ref
	layer = 10
	process_mode = Node.PROCESS_MODE_ALWAYS
	root = Control.new()
	root.name = "UIRoot"
	root.theme = UIKit.make_theme()
	root.mouse_filter = Control.MOUSE_FILTER_IGNORE
	UIKit.full_rect(root)
	add_child(root)
	_build_splash()
	_build_loading()
	_build_main()
	_build_garage()
	_build_missions()
	_build_profile()
	_build_settings()
	_build_map()
	_build_hud()
	_build_pause()
	_build_exit_dialog()
	_build_result()
	_build_toast()
	if not Back.back_pressed.is_connected(handle_back):
		Back.back_pressed.connect(handle_back)
	if not Back.exit_prompt.is_connected(_on_exit_prompt):
		Back.exit_prompt.connect(_on_exit_prompt)
	if not GameData.money_changed.is_connected(_on_money_changed):
		GameData.money_changed.connect(_on_money_changed)


func _process(delta: float) -> void:
	if _toast_t > 0.0:
		_toast_t -= delta
		if _toast_t <= 0.0:
			toast_panel.visible = false
		elif _toast_t < 0.4:
			toast_panel.modulate.a = _toast_t / 0.4


func _on_money_changed(_amount: int) -> void:
	# refresh money labels of visible screens
	for lbl in [main_money_label, garage_money, profile_money, settings_money, map_money]:
		if lbl != null:
			lbl.text = UIKit.fmt_money(GameData.money())


func _on_exit_prompt() -> void:
	show_toast("Press back again to exit")


func show_toast(text: String, duration: float = 2.2) -> void:
	toast_label.text = text
	toast_panel.visible = true
	toast_panel.modulate.a = 1.0
	_toast_t = duration
	if hud != null and hud.root.visible:
		hud.show_toast(text, duration)


func _screen(sname: String) -> Control:
	var c := Control.new()
	c.name = "Screen_" + sname
	c.mouse_filter = Control.MOUSE_FILTER_STOP
	UIKit.full_rect(c)
	c.visible = false
	root.add_child(c)
	screens[sname] = c
	return c


func _dim(parent: Control, alpha: float = 0.45) -> ColorRect:
	var d := ColorRect.new()
	d.color = Color(0.015, 0.02, 0.045, alpha)
	d.mouse_filter = Control.MOUSE_FILTER_STOP
	UIKit.full_rect(d)
	parent.add_child(d)
	return d


# ===========================================================================
# Splash + loading
# ===========================================================================
func _build_splash() -> void:
	splash = Control.new()
	splash.mouse_filter = Control.MOUSE_FILTER_STOP
	UIKit.full_rect(splash)
	root.add_child(splash)
	var bg := ColorRect.new()
	bg.color = Color(0.02, 0.028, 0.06, 1.0)
	UIKit.full_rect(bg)
	splash.add_child(bg)
	var glow := ColorRect.new()
	glow.color = Color(1.0, 0.5, 0.12, 0.08)
	UIKit.pin(glow, Control.PRESET_CENTER, -420, -2, 420, 2)
	splash.add_child(glow)
	var v := UIKit.vbox(8)
	v.alignment = BoxContainer.ALIGNMENT_CENTER
	UIKit.pin(v, Control.PRESET_CENTER, -460, -190, 460, 190)
	splash.add_child(v)
	var l1 := UIKit.label("NEXTGEN GAMES", 26, UIKit.C_ACCENT2, "title")
	l1.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	v.add_child(l1)
	v.add_child(UIKit.spacer(false, Vector2(0, 26)))
	var l2 := UIKit.label("ULTIMATE", 64, UIKit.C_TEXT, "title")
	l2.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	v.add_child(l2)
	var l3 := UIKit.label("OPEN WORLD CAR LIFE", 44, UIKit.C_ACCENT, "title")
	l3.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	v.add_child(l3)
	v.add_child(UIKit.spacer(false, Vector2(0, 18)))
	var l4 := UIKit.label("GAME 01  -  PRESENTS", 20, UIKit.C_MUTED, "medium")
	l4.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	v.add_child(l4)
	splash.visible = false


func _build_loading() -> void:
	loading = Control.new()
	loading.mouse_filter = Control.MOUSE_FILTER_STOP
	UIKit.full_rect(loading)
	root.add_child(loading)
	var bg := ColorRect.new()
	bg.color = Color(0.02, 0.028, 0.06, 1.0)
	UIKit.full_rect(bg)
	loading.add_child(bg)
	var v := UIKit.vbox(14)
	v.alignment = BoxContainer.ALIGNMENT_CENTER
	UIKit.pin(v, Control.PRESET_CENTER, -380, -130, 380, 130)
	loading.add_child(v)
	var t := UIKit.label("BUILDING THE OPEN WORLD", 34, UIKit.C_TEXT, "title")
	t.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	v.add_child(t)
	loading_label = UIKit.label("Generating city, highway, river, village and mountains...", 22, UIKit.C_MUTED, "medium")
	loading_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	v.add_child(loading_label)
	var bar := UIKit.Bar.new(Vector2(560, 10))
	bar.color = UIKit.C_ACCENT
	v.add_child(bar)
	var tip := UIKit.label("Tip: hold the handbrake button to make sharp turns. Visit fuel stations to refuel.", 19, UIKit.C_MUTED, "medium")
	tip.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	v.add_child(tip)
	loading.visible = false


func play_splash() -> void:
	state = State.SPLASH
	for s in screens.values():
		s.visible = false
	splash.visible = true
	splash.modulate.a = 1.0
	await get_tree().create_timer(1.5).timeout
	var tw := create_tween()
	tw.tween_property(splash, "modulate:a", 0.0, 0.45)
	await tw.finished
	splash.visible = false


func show_loading(text: String = "") -> void:
	state = State.LOADING
	if text != "":
		loading_label.text = text
	loading.visible = true
	loading.modulate.a = 1.0


func _hide_loading() -> void:
	loading.visible = false


# ===========================================================================
# Main menu
# ===========================================================================
func _build_main() -> void:
	var sc := _screen("main")
	_dim(sc, 0.30)
	var side := PanelContainer.new()
	side.add_theme_stylebox_override("panel", UIKit.sb(Color(0.03, 0.045, 0.085, 0.88), 0, Color(1, 1, 1, 0.0), 0, 28, 24))
	UIKit.pin(side, Control.PRESET_LEFT_WIDE, 0, 0, 470, 0)
	sc.add_child(side)
	var v := UIKit.vbox(8)
	side.add_child(v)
	v.add_child(UIKit.label("NEXTGEN GAMES  -  GAME 01", 17, UIKit.C_ACCENT2, "title"))
	var title := UIKit.label("ULTIMATE\nOPEN WORLD\nCAR LIFE", 34, UIKit.C_TEXT, "title")
	title.add_theme_constant_override("line_spacing", 2)
	v.add_child(title)
	var bar := ColorRect.new()
	bar.color = UIKit.C_ACCENT
	bar.custom_minimum_size = Vector2(120, 5)
	bar.size_flags_horizontal = Control.SIZE_SHRINK_BEGIN
	v.add_child(bar)
	v.add_child(UIKit.spacer(false, Vector2(0, 6)))
	v.add_child(UIKit.button("DRIVE", func(): main.drive_from_menu(), Vector2(400, 64), 28, true))
	v.add_child(UIKit.button("GARAGE", func(): open_screen("garage"), Vector2(400, 54)))
	v.add_child(UIKit.button("MISSIONS", func(): open_screen("missions"), Vector2(400, 54)))
	v.add_child(UIKit.button("PROFILE", func(): open_screen("profile"), Vector2(400, 54)))
	v.add_child(UIKit.button("MAP", func(): open_screen("map"), Vector2(400, 54)))
	v.add_child(UIKit.button("SETTINGS", func(): open_screen("settings"), Vector2(400, 54)))
	v.add_child(UIKit.button("EXIT", func(): open_exit_dialog(), Vector2(400, 54), 23, false))
	v.add_child(UIKit.spacer(true))
	var hint := UIKit.label("Press BACK twice to exit", 16, UIKit.C_MUTED, "medium")
	v.add_child(hint)

	# player card top right
	var card := UIKit.panel(Color(0.04, 0.055, 0.10, 0.82), 14, Color(1, 1, 1, 0.08), 14)
	UIKit.pin(card, Control.PRESET_TOP_RIGHT, -330, 20, -20, 130)
	sc.add_child(card)
	var cv := UIKit.vbox(0)
	card.add_child(cv)
	main_money_label = UIKit.label("$0", 30, UIKit.C_GREEN, "bold")
	main_money_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	cv.add_child(main_money_label)
	main_name_label = UIKit.label("Driver  -  Level 1", 19, UIKit.C_MUTED, "medium")
	main_name_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	cv.add_child(main_name_label)


func refresh_main() -> void:
	main_money_label.text = UIKit.fmt_money(GameData.money())
	main_name_label.text = "%s  -  Level %d" % [str(GameData.data.player.name), GameData.level()]


# ===========================================================================
# Garage
# ===========================================================================
func _build_garage() -> void:
	var sc := _screen("garage")
	_dim(sc, 0.25)
	# list panel
	var left := PanelContainer.new()
	left.add_theme_stylebox_override("panel", UIKit.sb(Color(0.03, 0.045, 0.085, 0.90), 0, Color(1, 1, 1, 0.0), 0, 20, 20))
	UIKit.pin(left, Control.PRESET_LEFT_WIDE, 0, 0, 440, 0)
	sc.add_child(left)
	var lv := UIKit.vbox(10)
	left.add_child(lv)
	var lh := UIKit.hbox(12)
	lv.add_child(lh)
	lh.add_child(UIKit.button("BACK", func(): _back_from_screen(), Vector2(110, 48), 19))
	lh.add_child(UIKit.label("GARAGE", 30, UIKit.C_TEXT, "title"))
	lh.add_child(UIKit.spacer(true))
	garage_money = UIKit.label("$0", 26, UIKit.C_GREEN, "bold")
	lh.add_child(garage_money)
	var scroll := ScrollContainer.new()
	scroll.size_flags_vertical = Control.SIZE_EXPAND_FILL
	scroll.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	lv.add_child(scroll)
	garage_list = UIKit.vbox(8)
	garage_list.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	scroll.add_child(garage_list)

	# details panel
	var right := PanelContainer.new()
	right.add_theme_stylebox_override("panel", UIKit.sb(Color(0.03, 0.045, 0.085, 0.90), 0, Color(1, 1, 1, 0.0), 0, 22, 20))
	UIKit.pin(right, Control.PRESET_RIGHT_WIDE, -450, 0, 0, 0)
	sc.add_child(right)
	var rv := UIKit.vbox(8)
	right.add_child(rv)
	garage_name = UIKit.label("", 32, UIKit.C_TEXT, "title")
	rv.add_child(garage_name)
	garage_sub = UIKit.label("", 20, UIKit.C_ACCENT2, "bold")
	rv.add_child(garage_sub)
	garage_desc = UIKit.rich_label("", 19, UIKit.C_MUTED, "medium")
	garage_desc.custom_minimum_size = Vector2(380, 56)
	rv.add_child(garage_desc)
	rv.add_child(UIKit.spacer(false, Vector2(0, 4)))
	# stat bars
	for st in [["Power", "hp"], ["Acceleration", ""], ["Top Speed", "km/h"], ["Handling", ""]]:
		var row := UIKit.hbox(10)
		var nl := UIKit.label(st[0], 18, UIKit.C_MUTED, "bold")
		nl.custom_minimum_size = Vector2(116, 0)
		row.add_child(nl)
		var bar := UIKit.Bar.new(Vector2(150, 10))
		bar.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		bar.size_flags_vertical = Control.SIZE_SHRINK_CENTER
		row.add_child(bar)
		var vl := UIKit.label("", 18, UIKit.C_TEXT, "bold")
		vl.custom_minimum_size = Vector2(74, 0)
		vl.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
		row.add_child(vl)
		rv.add_child(row)
		garage_stat_bars.append(bar)
		garage_stat_vals.append(vl)
	rv.add_child(UIKit.spacer(false, Vector2(0, 2)))
	garage_upgrade_title = UIKit.label("UPGRADES", 18, UIKit.C_ACCENT, "title")
	rv.add_child(garage_upgrade_title)
	for t in CarCatalog.UPGRADE_TYPES:
		var row := UIKit.hbox(8)
		var nl := UIKit.label(str(CarCatalog.UPGRADE_NAMES[t]), 19, UIKit.C_TEXT, "bold")
		nl.custom_minimum_size = Vector2(104, 0)
		row.add_child(nl)
		var lvl := UIKit.label("Lv 0/3", 17, UIKit.C_MUTED, "medium")
		lvl.custom_minimum_size = Vector2(74, 0)
		row.add_child(lvl)
		row.add_child(UIKit.spacer(true))
		var buy := UIKit.button("BUY", func(): _garage_buy_upgrade(t), Vector2(150, 40), 17)
		row.add_child(buy)
		rv.add_child(row)
		garage_upgrade_rows.append({"type": t, "level": lvl, "buy": buy})
	rv.add_child(UIKit.spacer(true))
	garage_primary = UIKit.button("SELECT", func(): _garage_primary(), Vector2(380, 58), 24, true)
	rv.add_child(garage_primary)
	garage_second = UIKit.button("SELECT & DRIVE", func(): _garage_second(), Vector2(380, 50), 21)
	rv.add_child(garage_second)


func _style_card(b: Button, selected: bool) -> void:
	var border := Color(1.0, 0.56, 0.12, 0.95) if selected else Color(1, 1, 1, 0.08)
	var bg := Color(0.15, 0.14, 0.12, 0.98) if selected else Color(0.09, 0.12, 0.19, 0.95)
	b.add_theme_stylebox_override("normal", UIKit.sb(bg, 10, border, 2 if selected else 1, 14, 8))
	b.add_theme_stylebox_override("hover", UIKit.sb(Color(0.14, 0.17, 0.25, 0.98), 10, Color(1.0, 0.56, 0.12, 0.7), 1, 14, 8))
	b.add_theme_stylebox_override("pressed", UIKit.sb(Color(0.35, 0.24, 0.10, 0.98), 10, UIKit.C_ACCENT, 2, 14, 8))


func refresh_garage() -> void:
	garage_money.text = UIKit.fmt_money(GameData.money())
	for c in garage_list.get_children():
		c.queue_free()
	for car in CarCatalog.CARS:
		var owned: bool = GameData.owns(car.id)
		var selected: bool = GameData.selected_car_id() == car.id
		var status := ""
		if selected:
			status = "  -  SELECTED"
		elif owned:
			status = "  -  OWNED"
		else:
			status = "  -  " + UIKit.fmt_money(int(car.price))
		var b := Button.new()
		b.text = "%s\n%s%s" % [car.name, car.cat, status] if selected or owned else "%s\n%s  -  %s" % [car.name, car.cat, UIKit.fmt_money(int(car.price))]
		b.alignment = HORIZONTAL_ALIGNMENT_LEFT
		b.focus_mode = Control.FOCUS_NONE
		b.custom_minimum_size = Vector2(380, 70)
		b.add_theme_font_size_override("font_size", 19)
		b.add_theme_font_override("font", UIKit.font("bold"))
		_style_card(b, garage_view_car == car.id)
		var cid: String = car.id
		b.pressed.connect(func():
			Audio.play_sfx("ui_click", -8.0)
			garage_view_car = cid
			main.showcase_car(cid)
			refresh_garage()
		)
		garage_list.add_child(b)
	_refresh_garage_details()


func _refresh_garage_details() -> void:
	var car: Dictionary = CarCatalog.get_car(garage_view_car)
	var owned: bool = GameData.owns(garage_view_car)
	var selected: bool = GameData.selected_car_id() == garage_view_car
	garage_name.text = str(car.name).to_upper()
	garage_sub.text = "%s  -  %s" % [car.brand, car.cat]
	garage_desc.text = str(car.desc)
	var hp := CarCatalog.display_hp(car)
	garage_stat_bars[0].set_value(clampf(float(hp) / 480.0, 0.0, 1.0))
	garage_stat_vals[0].text = "%d hp" % hp
	garage_stat_bars[1].set_value(CarCatalog.accel_rating(car))
	garage_stat_vals[1].text = "%.1f / 10" % (CarCatalog.accel_rating(car) * 10.0)
	garage_stat_bars[2].set_value(CarCatalog.speed_rating(car))
	garage_stat_vals[2].text = "%d km/h" % int(car.top)
	garage_stat_bars[3].set_value(CarCatalog.handling_rating(car))
	garage_stat_vals[3].text = "%.1f / 10" % (CarCatalog.handling_rating(car) * 10.0)
	# upgrades
	garage_upgrade_title.visible = owned
	for row in garage_upgrade_rows:
		var t: String = row.type
		row.level.get_parent().visible = owned
		if not owned:
			continue
		var lvl: int = GameData.upgrade_level(garage_view_car, t)
		row.level.text = "Lv %d/%d" % [lvl, CarCatalog.UPGRADE_MAX]
		var buy: Button = row.buy
		if lvl >= CarCatalog.UPGRADE_MAX:
			buy.text = "MAX"
			buy.disabled = true
		else:
			var cost: int = GameData.upgrade_cost(garage_view_car, t)
			buy.text = UIKit.fmt_money(cost)
			buy.disabled = false
	# buttons
	if not owned:
		garage_primary.text = "BUY  " + UIKit.fmt_money(int(car.price))
		garage_primary.disabled = false
		garage_second.visible = false
	elif not selected:
		garage_primary.text = "SELECT"
		garage_primary.disabled = false
		garage_second.visible = true
	else:
		garage_primary.text = "DRIVE"
		garage_primary.disabled = false
		garage_second.visible = false


func _garage_primary() -> void:
	var id := garage_view_car
	var car: Dictionary = CarCatalog.get_car(id)
	if not GameData.owns(id):
		if GameData.buy_car(id):
			Audio.play_sfx("cash")
			GameData.select_car(id)
			show_toast("Purchased " + str(car.name))
			main.showcase_car(id)
			refresh_garage()
		else:
			Audio.play_sfx("fail")
			show_toast("Not enough money for " + str(car.name))
	elif GameData.selected_car_id() != id:
		GameData.select_car(id)
		main.showcase_car(id)
		refresh_garage()
	else:
		main.drive_from_garage()


func _garage_second() -> void:
	if GameData.owns(garage_view_car):
		GameData.select_car(garage_view_car)
		main.showcase_car(garage_view_car)
		main.drive_from_garage()


func _garage_buy_upgrade(t: String) -> void:
	if GameData.buy_upgrade(garage_view_car, t):
		Audio.play_sfx("cash")
		show_toast("%s upgraded to Lv %d" % [str(CarCatalog.UPGRADE_NAMES[t]), GameData.upgrade_level(garage_view_car, t)])
		main.showcase_car(garage_view_car)
	else:
		Audio.play_sfx("fail")
		show_toast("Not enough money")
	refresh_garage()


# ===========================================================================
# Missions
# ===========================================================================
func _build_missions() -> void:
	var sc := _screen("missions")
	_dim(sc, 0.25)
	var left := PanelContainer.new()
	left.add_theme_stylebox_override("panel", UIKit.sb(Color(0.03, 0.045, 0.085, 0.90), 0, Color(1, 1, 1, 0.0), 0, 20, 20))
	UIKit.pin(left, Control.PRESET_LEFT_WIDE, 0, 0, 520, 0)
	sc.add_child(left)
	var lv := UIKit.vbox(10)
	left.add_child(lv)
	var lh := UIKit.hbox(12)
	lv.add_child(lh)
	lh.add_child(UIKit.button("BACK", func(): _back_from_screen(), Vector2(110, 48), 19))
	lh.add_child(UIKit.label("MISSIONS", 30, UIKit.C_TEXT, "title"))
	var scroll := ScrollContainer.new()
	scroll.size_flags_vertical = Control.SIZE_EXPAND_FILL
	scroll.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	lv.add_child(scroll)
	mission_list = UIKit.vbox(8)
	mission_list.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	scroll.add_child(mission_list)

	var right := PanelContainer.new()
	right.add_theme_stylebox_override("panel", UIKit.sb(Color(0.03, 0.045, 0.085, 0.90), 0, Color(1, 1, 1, 0.0), 0, 22, 20))
	UIKit.pin(right, Control.PRESET_RIGHT_WIDE, -520, 0, 0, 0)
	sc.add_child(right)
	var rv := UIKit.vbox(10)
	right.add_child(rv)
	mission_cat = UIKit.label("", 18, UIKit.C_ACCENT2, "title")
	rv.add_child(mission_cat)
	mission_title = UIKit.label("", 30, UIKit.C_TEXT, "title")
	rv.add_child(mission_title)
	mission_desc = UIKit.rich_label("", 21, UIKit.C_TEXT, "medium")
	mission_desc.custom_minimum_size = Vector2(440, 80)
	rv.add_child(mission_desc)
	mission_info = UIKit.label("", 20, UIKit.C_MUTED, "bold")
	mission_info.add_theme_constant_override("line_spacing", 6)
	rv.add_child(mission_info)
	rv.add_child(UIKit.spacer(true))
	mission_start_btn = UIKit.button("START MISSION", func(): _mission_start(), Vector2(440, 60), 25, true)
	rv.add_child(mission_start_btn)


func refresh_missions() -> void:
	for c in mission_list.get_children():
		c.queue_free()
	for def in WorldLayout.missions():
		var done: bool = GameData.mission_completed(def.id)
		var tag := "DONE" if done else ("+" + UIKit.fmt_money(int(def.reward)) if int(def.reward) > 0 else "FREE")
		var b := Button.new()
		b.text = "%s\n%s  -  %s" % [def.title, def.cat, tag]
		b.alignment = HORIZONTAL_ALIGNMENT_LEFT
		b.focus_mode = Control.FOCUS_NONE
		b.custom_minimum_size = Vector2(460, 70)
		b.add_theme_font_size_override("font_size", 19)
		b.add_theme_font_override("font", UIKit.font("bold"))
		_style_card(b, mission_selected == def.id)
		var mid: String = def.id
		b.pressed.connect(func():
			Audio.play_sfx("ui_click", -8.0)
			mission_selected = mid
			refresh_missions()
		)
		mission_list.add_child(b)
	_refresh_mission_details()


func _refresh_mission_details() -> void:
	var def := WorldLayout.get_mission(mission_selected)
	mission_cat.text = str(def.cat).to_upper()
	mission_title.text = str(def.title)
	mission_desc.text = str(def.desc)
	var lines := "REWARD:  %s" % (UIKit.fmt_money(int(def.reward)) if int(def.reward) > 0 else "None")
	if float(def.time) > 0.0:
		lines += "\nTIME LIMIT:  %s" % UIKit.fmt_time(float(def.time))
	var best: float = GameData.mission_best_time(def.id)
	if best > 0.0:
		lines += "\nBEST TIME:  %s" % UIKit.fmt_time(best)
	if GameData.mission_completed(def.id):
		lines += "\nSTATUS:  Completed  (repeat pays 35%)"
	else:
		lines += "\nSTATUS:  Not completed"
	mission_info.text = lines
	if def.type == "free":
		mission_start_btn.text = "START FREE DRIVING"
	else:
		mission_start_btn.text = "START MISSION"


func _mission_start() -> void:
	main.start_mission(mission_selected)


# ===========================================================================
# Profile
# ===========================================================================
func _build_profile() -> void:
	var sc := _screen("profile")
	_dim(sc, 0.25)
	var left := PanelContainer.new()
	left.add_theme_stylebox_override("panel", UIKit.sb(Color(0.03, 0.045, 0.085, 0.90), 0, Color(1, 1, 1, 0.0), 0, 24, 20))
	UIKit.pin(left, Control.PRESET_LEFT_WIDE, 0, 0, 620, 0)
	sc.add_child(left)
	var v := UIKit.vbox(10)
	left.add_child(v)
	var h := UIKit.hbox(12)
	v.add_child(h)
	h.add_child(UIKit.button("BACK", func(): _back_from_screen(), Vector2(110, 48), 19))
	h.add_child(UIKit.label("PROFILE", 30, UIKit.C_TEXT, "title"))
	h.add_child(UIKit.spacer(true))
	profile_money = UIKit.label("$0", 26, UIKit.C_GREEN, "bold")
	h.add_child(profile_money)

	# name row
	var nh := UIKit.hbox(10)
	v.add_child(nh)
	nh.add_child(UIKit.label("DRIVER NAME", 18, UIKit.C_MUTED, "bold"))
	profile_name_edit = LineEdit.new()
	profile_name_edit.custom_minimum_size = Vector2(240, 44)
	profile_name_edit.max_length = 16
	nh.add_child(profile_name_edit)
	nh.add_child(UIKit.button("APPLY", func(): _apply_name(), Vector2(100, 44), 18))

	# character row
	v.add_child(UIKit.label("CHARACTER", 18, UIKit.C_MUTED, "bold"))
	var ch := UIKit.hbox(8)
	v.add_child(ch)
	for i in GameData.CHARACTERS.size():
		var chd: Dictionary = GameData.CHARACTERS[i]
		var b := UIKit.button("%s\n%s" % [chd.name, chd.desc], func(): _select_character(i), Vector2(184, 62), 18)
		ch.add_child(b)
		profile_char_buttons.append(b)

	# level
	var lh := UIKit.hbox(10)
	v.add_child(lh)
	profile_level_label = UIKit.label("LEVEL 1", 20, UIKit.C_ACCENT, "title")
	lh.add_child(profile_level_label)
	profile_xp_bar = UIKit.Bar.new(Vector2(320, 10))
	profile_xp_bar.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	profile_xp_bar.size_flags_vertical = Control.SIZE_SHRINK_CENTER
	profile_xp_bar.color = UIKit.C_ACCENT2
	lh.add_child(profile_xp_bar)

	# stats grid
	var grid := GridContainer.new()
	grid.columns = 2
	grid.add_theme_constant_override("h_separation", 26)
	grid.add_theme_constant_override("v_separation", 8)
	v.add_child(grid)
	for key in ["missions_done", "distance_m", "top_speed_kmh", "earned", "cars_owned", "crashes", "play_time", "level"]:
		var row := UIKit.hbox(8)
		var nl := UIKit.label(_stat_name(key), 19, UIKit.C_MUTED, "bold")
		nl.custom_minimum_size = Vector2(180, 0)
		row.add_child(nl)
		var vl := UIKit.label("-", 21, UIKit.C_TEXT, "bold")
		row.add_child(vl)
		grid.add_child(row)
		profile_stats[key] = vl
	v.add_child(UIKit.spacer(true))
	var note := UIKit.label("Progress is saved automatically on this device.", 17, UIKit.C_MUTED, "medium")
	v.add_child(note)


func _stat_name(key: String) -> String:
	var names := {"missions_done": "Missions done", "distance_m": "Distance driven", "top_speed_kmh": "Top speed", "earned": "Total earned", "cars_owned": "Cars owned", "crashes": "Crashes", "play_time": "Play time", "level": "Experience"}
	return names.get(key, key)


func refresh_profile() -> void:
	profile_money.text = UIKit.fmt_money(GameData.money())
	profile_name_edit.text = str(GameData.data.player.name)
	for i in profile_char_buttons.size():
		_style_card(profile_char_buttons[i], int(GameData.data.player.character) == i)
	var lv: int = GameData.level()
	var xp: int = int(GameData.data.player.xp)
	profile_level_label.text = "LEVEL %d" % lv
	profile_xp_bar.set_value(float(xp % 1000) / 1000.0)
	var st: Dictionary = GameData.data.stats
	profile_stats["missions_done"].text = str(int(st.get("missions_done", 0)))
	profile_stats["distance_m"].text = UIKit.fmt_dist(float(st.get("distance_m", 0.0)))
	profile_stats["top_speed_kmh"].text = "%d km/h" % int(round(float(st.get("top_speed_kmh", 0.0))))
	profile_stats["earned"].text = UIKit.fmt_money(int(st.get("earned", 0)))
	profile_stats["cars_owned"].text = str(GameData.data.garage.owned.size())
	profile_stats["crashes"].text = str(int(st.get("crashes", 0.0)))
	var pt := float(st.get("play_time", 0.0))
	profile_stats["play_time"].text = "%d:%02d:%02d" % [int(pt) / 3600, (int(pt) / 60) % 60, int(pt) % 60]
	profile_stats["level"].text = "%d XP" % xp


func _apply_name() -> void:
	GameData.set_player_name(profile_name_edit.text)
	profile_name_edit.text = str(GameData.data.player.name)
	show_toast("Name saved: " + str(GameData.data.player.name))
	refresh_profile()


func _select_character(i: int) -> void:
	GameData.set_character(i)
	main.update_character()
	refresh_profile()
	show_toast("Character: " + str(GameData.CHARACTERS[i].name))


# ===========================================================================
# Settings
# ===========================================================================
func _build_settings() -> void:
	var sc := _screen("settings")
	_dim(sc, 0.25)
	var left := PanelContainer.new()
	left.add_theme_stylebox_override("panel", UIKit.sb(Color(0.03, 0.045, 0.085, 0.92), 0, Color(1, 1, 1, 0.0), 0, 24, 20))
	UIKit.pin(left, Control.PRESET_LEFT_WIDE, 0, 0, 640, 0)
	sc.add_child(left)
	var v := UIKit.vbox(8)
	left.add_child(v)
	var h := UIKit.hbox(12)
	v.add_child(h)
	h.add_child(UIKit.button("BACK", func(): _back_from_screen(), Vector2(110, 48), 19))
	h.add_child(UIKit.label("SETTINGS", 30, UIKit.C_TEXT, "title"))
	h.add_child(UIKit.spacer(true))
	settings_money = UIKit.label("$0", 24, UIKit.C_GREEN, "bold")
	h.add_child(settings_money)
	for item in [["music", "Music Volume", 0.0, 1.0], ["engine", "Engine Volume", 0.0, 1.0], ["sfx", "Effects Volume", 0.0, 1.0], ["camera_dist", "Camera Distance", 0.6, 1.6], ["camera_height", "Camera Height", 0.6, 1.6], ["fov", "Field of View", 55.0, 95.0]]:
		v.add_child(_settings_slider_row(item[0], item[1], item[2], item[3]))
	# graphics quality
	var qrow := UIKit.hbox(10)
	qrow.add_child(_fixed_label("Graphics Quality", 19, UIKit.C_TEXT, 170))
	for q in ["low", "medium", "high"]:
		var qb := UIKit.button(q.to_upper(), func(): _set_quality(q), Vector2(120, 46), 19)
		qrow.add_child(qb)
		settings_quality_buttons[q] = qb
	v.add_child(qrow)
	# touch controls toggle
	var trow := UIKit.hbox(10)
	trow.add_child(_fixed_label("Touch Controls", 19, UIKit.C_TEXT, 170))
	settings_show_touch_btn = UIKit.button("ON", func(): _toggle_touch(), Vector2(120, 46), 19)
	trow.add_child(settings_show_touch_btn)
	v.add_child(trow)
	v.add_child(UIKit.spacer(true))
	var note := UIKit.label("Changes apply immediately and are saved.", 17, UIKit.C_MUTED, "medium")
	v.add_child(note)


func _fixed_label(text: String, size: int, color: Color, width: float) -> Label:
	var l := UIKit.label(text, size, color, "bold")
	l.custom_minimum_size = Vector2(width, 0)
	return l


func _settings_slider_row(key: String, title: String, minv: float, maxv: float) -> HBoxContainer:
	var row := UIKit.hbox(10)
	row.add_child(_fixed_label(title, 19, UIKit.C_TEXT, 170))
	var sl := HSlider.new()
	sl.min_value = minv
	sl.max_value = maxv
	sl.step = 0.05 if maxv <= 2.0 else 1.0
	sl.custom_minimum_size = Vector2(300, 34)
	sl.size_flags_vertical = Control.SIZE_SHRINK_CENTER
	sl.focus_mode = Control.FOCUS_NONE
	sl.value_changed.connect(func(v: float):
		GameData.set_setting(key, v)
		_update_setting_label(key, v)
		main.apply_settings()
		Audio.play_sfx("ui_click", -14.0, 1.4)
	)
	row.add_child(sl)
	var vl := UIKit.label("", 19, UIKit.C_ACCENT, "bold")
	vl.custom_minimum_size = Vector2(70, 0)
	vl.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	row.add_child(vl)
	settings_sliders[key] = sl
	settings_values[key] = vl
	return row


func _update_setting_label(key: String, v: float) -> void:
	if not settings_values.has(key):
		return
	var lbl: Label = settings_values[key]
	if key in ["music", "engine", "sfx"]:
		lbl.text = "%d%%" % int(round(v * 100.0))
	elif key == "fov":
		lbl.text = "%d" % int(round(v))
	else:
		lbl.text = "%.2f" % v


func refresh_settings() -> void:
	settings_money.text = UIKit.fmt_money(GameData.money())
	for key in settings_sliders:
		var sl: HSlider = settings_sliders[key]
		sl.set_value_no_signal(float(GameData.setting(key)))
		_update_setting_label(key, float(GameData.setting(key)))
	var gq: String = str(GameData.setting("graphics"))
	for q in settings_quality_buttons:
		_style_card(settings_quality_buttons[q], q == gq)
	settings_show_touch_btn.text = "ON" if bool(GameData.setting("show_touch")) else "OFF"


func _set_quality(q: String) -> void:
	GameData.set_setting("graphics", q)
	main.apply_settings()
	refresh_settings()
	show_toast("Graphics: " + q.to_upper())


func _toggle_touch() -> void:
	GameData.set_setting("show_touch", not bool(GameData.setting("show_touch")))
	main.apply_settings()
	refresh_settings()


# ===========================================================================
# Map screen
# ===========================================================================
func _build_map() -> void:
	var sc := _screen("map")
	_dim(sc, 0.5)
	var panel := UIKit.panel(Color(0.04, 0.055, 0.10, 0.96), 18, Color(1, 1, 1, 0.1), 18)
	UIKit.pin(panel, Control.PRESET_CENTER, -520, -340, 520, 340)
	sc.add_child(panel)
	var v := UIKit.vbox(10)
	panel.add_child(v)
	var h := UIKit.hbox(12)
	v.add_child(h)
	h.add_child(UIKit.button("BACK", func(): _back_from_screen(), Vector2(110, 48), 19))
	h.add_child(UIKit.label("WORLD MAP", 30, UIKit.C_TEXT, "title"))
	h.add_child(UIKit.spacer(true))
	map_money = UIKit.label("$0", 24, UIKit.C_GREEN, "bold")
	h.add_child(map_money)
	var body := UIKit.hbox(16)
	body.size_flags_vertical = Control.SIZE_EXPAND_FILL
	v.add_child(body)
	map_view = HUD.Minimap.new()
	map_view.full_map = true
	map_view.custom_minimum_size = Vector2(700, 520)
	map_view.clip_contents = true
	body.add_child(map_view)
	var legend := UIKit.vbox(10)
	legend.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	body.add_child(legend)
	legend.add_child(UIKit.label("LEGEND", 19, UIKit.C_ACCENT, "title"))
	for item in [["You", UIKit.C_ACCENT], ["Garage", UIKit.C_ACCENT2], ["Fuel station", UIKit.C_GREEN], ["Mission target", Color(1.0, 0.7, 0.25)], ["Highway loop", Color(0.95, 0.66, 0.22)], ["River + bridges", Color(0.10, 0.45, 0.7)]]:
		var r := UIKit.hbox(8)
		var sw := ColorRect.new()
		sw.color = item[1]
		sw.custom_minimum_size = Vector2(18, 18)
		sw.size_flags_vertical = Control.SIZE_SHRINK_CENTER
		r.add_child(sw)
		r.add_child(UIKit.label(item[0], 19, UIKit.C_TEXT, "body"))
		legend.add_child(r)
	legend.add_child(UIKit.spacer(false, Vector2(0, 8)))
	var info := UIKit.rich_label("City grid: 8 x 8 blocks. The ring highway circles the city and crosses the river on bridges. Cross the east bridge to reach the village. Take the north highway exit to reach the mountain road.", 18, UIKit.C_MUTED, "medium")
	info.custom_minimum_size = Vector2(260, 0)
	legend.add_child(info)


func refresh_map() -> void:
	map_money.text = UIKit.fmt_money(GameData.money())
	map_view.player_pos = main.player_position()
	map_view.player_yaw = main.player_yaw()
	map_view.world_ref = main.world
	map_view.has_target = main.missions.has_target
	if main.missions.has_target:
		map_view.target_pos = main.missions.target
		map_view.target_radius = main.missions.target_radius
	map_view.queue_redraw()


# ===========================================================================
# HUD + pause + dialogs
# ===========================================================================
func _build_hud() -> void:
	hud = HUD.new()
	hud.name = "HUD"
	add_child(hud)
	hud.action.connect(_on_hud_action)


func _on_hud_action(action_name: String) -> void:
	match action_name:
		"pause": open_pause()
		"camera":
			main.cycle_camera()
			if hud != null:
				hud.show_toast("Camera: " + main.camera_rig.mode_name(), 1.2)
		"horn": main.horn()
		"lights": main.toggle_lights()
		"reset": main.reset_car()
		"exit_car": main.toggle_exit_car()
		"enter_car": main.toggle_exit_car()


func _build_pause() -> void:
	pause_panel = PanelContainer.new()
	pause_panel.add_theme_stylebox_override("panel", UIKit.sb(Color(0.04, 0.055, 0.10, 0.97), 18, Color(1.0, 0.56, 0.12, 0.45), 1, 26, 22))
	UIKit.pin(pause_panel, Control.PRESET_CENTER, -210, -270, 210, 270)
	pause_panel.visible = false
	root.add_child(pause_panel)
	var v := UIKit.vbox(9)
	pause_panel.add_child(v)
	var t := UIKit.label("PAUSED", 34, UIKit.C_TEXT, "title")
	t.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	v.add_child(t)
	pause_info = UIKit.label("", 19, UIKit.C_MUTED, "medium")
	pause_info.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	v.add_child(pause_info)
	v.add_child(UIKit.spacer(false, Vector2(0, 4)))
	v.add_child(UIKit.button("RESUME", func(): close_pause(), Vector2(370, 56), 25, true))
	v.add_child(UIKit.button("MISSIONS", func(): _pause_open_screen("missions"), Vector2(370, 50), 22))
	v.add_child(UIKit.button("GARAGE", func(): _pause_open_screen("garage"), Vector2(370, 50), 22))
	v.add_child(UIKit.button("SETTINGS", func(): _pause_open_screen("settings"), Vector2(370, 50), 22))
	v.add_child(UIKit.button("RESET CAR", func(): _pause_reset(), Vector2(370, 50), 22))
	v.add_child(UIKit.button("MAIN MENU", func(): _pause_main_menu(), Vector2(370, 50), 22))
	v.add_child(UIKit.button("EXIT GAME", func(): open_exit_dialog(), Vector2(370, 50), 22))


func _build_exit_dialog() -> void:
	exit_dialog = PanelContainer.new()
	exit_dialog.add_theme_stylebox_override("panel", UIKit.sb(Color(0.05, 0.06, 0.11, 0.98), 18, Color(1.0, 0.4, 0.3, 0.6), 1, 26, 22))
	UIKit.pin(exit_dialog, Control.PRESET_CENTER, -250, -130, 250, 130)
	exit_dialog.visible = false
	root.add_child(exit_dialog)
	var v := UIKit.vbox(12)
	exit_dialog.add_child(v)
	var t := UIKit.label("EXIT GAME?", 30, UIKit.C_TEXT, "title")
	t.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	v.add_child(t)
	var m := UIKit.label("Your progress is saved before the game closes.", 20, UIKit.C_MUTED, "medium")
	m.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	m.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	v.add_child(m)
	v.add_child(UIKit.spacer(true))
	var h := UIKit.hbox(14)
	h.alignment = BoxContainer.ALIGNMENT_CENTER
	v.add_child(h)
	h.add_child(UIKit.button("EXIT", func(): _confirm_exit(), Vector2(200, 54), 23, true))
	h.add_child(UIKit.button("CANCEL", func(): _close_exit_dialog(), Vector2(200, 54), 23))


func _build_result() -> void:
	result_panel = PanelContainer.new()
	result_panel.add_theme_stylebox_override("panel", UIKit.sb(Color(0.04, 0.055, 0.10, 0.97), 18, Color(1.0, 0.56, 0.12, 0.55), 1, 28, 24))
	UIKit.pin(result_panel, Control.PRESET_CENTER, -280, -190, 280, 190)
	result_panel.visible = false
	root.add_child(result_panel)
	var v := UIKit.vbox(10)
	result_panel.add_child(v)
	result_title = UIKit.label("MISSION COMPLETE", 32, UIKit.C_ACCENT, "title")
	result_title.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	v.add_child(result_title)
	result_sub = UIKit.label("", 22, UIKit.C_TEXT, "bold")
	result_sub.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	v.add_child(result_sub)
	result_line1 = UIKit.label("", 21, UIKit.C_MUTED, "bold")
	result_line1.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	v.add_child(result_line1)
	result_line2 = UIKit.label("", 24, UIKit.C_GREEN, "bold")
	result_line2.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	v.add_child(result_line2)
	v.add_child(UIKit.spacer(true))
	var h := UIKit.hbox(12)
	h.alignment = BoxContainer.ALIGNMENT_CENTER
	v.add_child(h)
	h.add_child(UIKit.button("CONTINUE", func(): _close_result(), Vector2(180, 52), 22, true))
	h.add_child(UIKit.button("MISSIONS", func(): _result_to_missions(), Vector2(180, 52), 22))


func _build_toast() -> void:
	toast_panel = PanelContainer.new()
	toast_panel.add_theme_stylebox_override("panel", UIKit.sb(Color(0.04, 0.055, 0.10, 0.92), 12, Color(1.0, 0.56, 0.12, 0.6), 1, 22, 10))
	UIKit.pin(toast_panel, Control.PRESET_CENTER_TOP, -320, 18, 320, 70)
	toast_panel.mouse_filter = Control.MOUSE_FILTER_IGNORE
	toast_panel.visible = false
	root.add_child(toast_panel)
	toast_label = UIKit.label("", 24, UIKit.C_TEXT, "bold")
	toast_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	toast_panel.add_child(toast_label)


# ===========================================================================
# Navigation
# ===========================================================================
func show_main_menu() -> void:
	state = State.MENU
	stack = ["main"]
	for s in screens.values():
		s.visible = false
	pause_panel.visible = false
	pause_open = false
	paused_parent = false
	exit_dialog.visible = false
	exit_dialog_open = false
	result_panel.visible = false
	result_open = false
	hud.set_hud_visible(false)
	loading.visible = false
	get_tree().paused = false
	screens["main"].visible = true
	refresh_main()


func open_screen(sname: String) -> void:
	if state != State.MENU:
		return
	if screens.has(sname):
		screens[stack.back()].visible = false
		stack.append(sname)
		screens[sname].visible = true
		_refresh_screen(sname)
		Audio.play_sfx("ui_open", -10.0)


func _refresh_screen(sname: String) -> void:
	match sname:
		"main": refresh_main()
		"garage": refresh_garage()
		"missions": refresh_missions()
		"profile": refresh_profile()
		"settings": refresh_settings()
		"map": refresh_map()


func _back_from_screen() -> void:
	if state != State.MENU:
		return
	if stack.size() > 1:
		Audio.play_sfx("ui_back", -8.0)
		_close_top()


func _close_top() -> void:
	if stack.size() <= 1:
		return
	var top: String = stack.pop_back()
	screens[top].visible = false
	var prev: String = stack.back()
	if paused_parent and prev == "main" and pause_open:
		# submenu was opened from the pause menu: return to the pause menu
		paused_parent = false
		state = State.PLAYING
		pause_panel.visible = true
		GameData.save_game()
		return
	screens[prev].visible = true
	_refresh_screen(prev)


func handle_back() -> void:
	if state == State.BOOT or state == State.SPLASH or state == State.LOADING:
		return
	if exit_dialog_open:
		_close_exit_dialog()
		return
	if result_open:
		_close_result()
		return
	if state == State.PLAYING:
		if pause_open:
			close_pause()
		else:
			open_pause()
		return
	# MENU
	if stack.size() > 1:
		Audio.play_sfx("ui_back", -8.0)
		_close_top()
	elif stack.size() == 1 and stack[0] == "main":
		var quit_now: bool = Back.root_back_requested()
		if quit_now:
			main.quit_game()


func open_pause() -> void:
	if state != State.PLAYING or pause_open:
		return
	pause_open = true
	paused_parent = false
	pause_panel.visible = true
	hud.set_hud_visible(false)
	pause_info.text = str(main.pause_subtitle())
	get_tree().paused = true
	Audio.play_sfx("ui_open", -8.0)
	Audio.set_skid(0.0)
	main.on_pause_changed(true)


func close_pause() -> void:
	if not pause_open:
		return
	pause_open = false
	pause_panel.visible = false
	get_tree().paused = false
	hud.set_hud_visible(true)
	main.on_pause_changed(false)


func _pause_open_screen(sname: String) -> void:
	if not pause_open:
		return
	pause_panel.visible = false
	paused_parent = true
	stack = ["main", sname]
	state = State.MENU
	screens[sname].visible = true
	_refresh_screen(sname)


func _pause_reset() -> void:
	close_pause()
	main.reset_car()


func _pause_main_menu() -> void:
	close_pause()
	main.go_to_main_menu()


func open_exit_dialog() -> void:
	exit_dialog_open = true
	exit_dialog.visible = true
	Audio.play_sfx("ui_open", -10.0)


func _close_exit_dialog() -> void:
	exit_dialog_open = false
	exit_dialog.visible = false
	Audio.play_sfx("ui_back", -10.0)


func _confirm_exit() -> void:
	exit_dialog_open = false
	exit_dialog.visible = false
	main.quit_game()


func show_result(title_text: String, sub: String, line1: String, line2: String, success: bool) -> void:
	result_title.text = title_text
	result_title.add_theme_color_override("font_color", UIKit.C_ACCENT if success else UIKit.C_RED)
	result_sub.text = sub
	result_line1.text = line1
	result_line2.text = line2
	result_line2.add_theme_color_override("font_color", UIKit.C_GREEN if success else UIKit.C_MUTED)
	result_panel.visible = true
	result_open = true
	hud.set_hud_visible(false)


func _close_result() -> void:
	result_open = false
	result_panel.visible = false
	hud.set_hud_visible(true)


func _result_to_missions() -> void:
	_close_result()
	if state == State.PLAYING:
		open_pause()
		_pause_open_screen("missions")


func enter_gameplay() -> void:
	state = State.PLAYING
	stack = ["main"]
	for s in screens.values():
		s.visible = false
	splash.visible = false
	loading.visible = false
	pause_panel.visible = false
	pause_open = false
	paused_parent = false
	result_panel.visible = false
	result_open = false
	exit_dialog.visible = false
	exit_dialog_open = false
	get_tree().paused = false
	hud.set_hud_visible(true)
	hud.set_walking(not main.walking)


func set_hud_walking(w: bool) -> void:
	hud.set_walking(w)
