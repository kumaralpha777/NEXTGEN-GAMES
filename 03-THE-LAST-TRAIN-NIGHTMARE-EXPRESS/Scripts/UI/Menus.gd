class_name Menus
extends CanvasLayer
## Main menu, chapter selection, settings, credits, pause and death screens.
## Emits `action(name, data)`; Game owns all state changes.

signal action(name: String, data)

enum Page { NONE, MAIN, CHAPTERS, SETTINGS, CREDITS, PAUSE, DEATH }

var game = null
var page: int = Page.NONE
var root: Control
var page_root: Control
var settings_back: int = Page.MAIN
var settings_controls: Dictionary = {}
var last_back_ms := -10000
var exit_hint: Label
var exit_hint_t := 0.0
var title_label: Label
var announce_label: Label
var death_reason := ""
var confirm_layer: Control = null
var confirm_ok: Callable = Callable()
var pause_info: Label
var _t := 0.0
var _announce_idx := 0
var _announce_t := 0.0
var first_button: Button = null


func _ready() -> void:
	layer = 20
	process_mode = Node.PROCESS_MODE_ALWAYS
	root = Control.new()
	root.name = "MenuRoot"
	root.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	root.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(root)
	exit_hint = UI.label("Press back again to exit.", 24, "semi", Color(1.0, 0.86, 0.6), HORIZONTAL_ALIGNMENT_CENTER)
	exit_hint.set_anchors_and_offsets_preset(Control.PRESET_CENTER_BOTTOM)
	exit_hint.position = Vector2(-220, -90)
	exit_hint.custom_minimum_size = Vector2(440, 40)
	exit_hint.visible = false
	exit_hint.z_index = 50
	add_child(exit_hint)


func is_at_main() -> bool:
	return page == Page.MAIN


func is_showing() -> bool:
	return page != Page.NONE


# ------------------------------------------------------------------- pages
func show_main() -> void:
	page = Page.MAIN
	settings_back = Page.MAIN
	_rebuild()


func show_pause() -> void:
	page = Page.PAUSE
	_rebuild()


func show_death(reason: String = "") -> void:
	page = Page.DEATH
	death_reason = reason
	_rebuild()


func hide_all() -> void:
	page = Page.NONE
	confirm_layer = null
	_rebuild()


func _rebuild() -> void:
	if page_root != null and is_instance_valid(page_root):
		page_root.queue_free()
	page_root = null
	confirm_layer = null
	first_button = null
	title_label = null
	announce_label = null
	if page == Page.NONE:
		return
	page_root = Control.new()
	page_root.name = "Page"
	page_root.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	page_root.mouse_filter = Control.MOUSE_FILTER_IGNORE
	root.add_child(page_root)
	match page:
		Page.MAIN:
			_build_main()
		Page.CHAPTERS:
			_build_chapters()
		Page.SETTINGS:
			_build_settings()
		Page.CREDITS:
			_build_credits()
		Page.PAUSE:
			_build_pause()
		Page.DEATH:
			_build_death()
	if first_button != null:
		first_button.call_deferred("grab_focus")


func _build_main() -> void:
	var margin := MarginContainer.new()
	margin.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	margin.add_theme_constant_override("margin_left", 76)
	margin.add_theme_constant_override("margin_top", 46)
	margin.add_theme_constant_override("margin_right", 40)
	margin.add_theme_constant_override("margin_bottom", 34)
	margin.mouse_filter = Control.MOUSE_FILTER_IGNORE
	page_root.add_child(margin)
	var row := UI.hbox(0)
	margin.add_child(row)
	var col := UI.vbox(8)
	col.size_flags_horizontal = Control.SIZE_SHRINK_BEGIN
	col.custom_minimum_size = Vector2(540, 0)
	row.add_child(col)
	row.add_child(UI.expander())
	title_label = UI.label(StoryData.TITLE, 72, "title", Color(0.93, 0.80, 0.52), HORIZONTAL_ALIGNMENT_LEFT)
	title_label.add_theme_color_override("font_shadow_color", Color(0.45, 0.05, 0.03, 0.9))
	title_label.add_theme_constant_override("shadow_offset_x", 3)
	title_label.add_theme_constant_override("shadow_offset_y", 4)
	col.add_child(title_label)
	col.add_child(UI.label(StoryData.SUBTITLE, 34, "title_reg", Color(0.86, 0.33, 0.26), HORIZONTAL_ALIGNMENT_LEFT))
	var sep := ColorRect.new()
	sep.color = Color(0.72, 0.56, 0.28, 0.9)
	sep.custom_minimum_size = Vector2(470, 2)
	col.add_child(sep)
	col.add_child(UI.label("The last station is not for the living.", 21, "type", Color(0.78, 0.72, 0.62), HORIZONTAL_ALIGNMENT_LEFT))
	col.add_child(UI.spacer(22))
	var b_new := UI.button("NEW GAME", 25, Vector2(430, 56), true)
	b_new.pressed.connect(_on_new_game)
	col.add_child(b_new)
	if first_button == null:
		first_button = b_new
	var b_cont := UI.button("CONTINUE", 25, Vector2(430, 56))
	b_cont.disabled = not GameData.has_save or GameData.save.is_empty()
	b_cont.pressed.connect(func(): _emit("continue"))
	col.add_child(b_cont)
	var b_chap := UI.button("CHAPTERS", 25, Vector2(430, 56))
	b_chap.pressed.connect(func(): _open_page(Page.CHAPTERS))
	col.add_child(b_chap)
	var b_set := UI.button("SETTINGS", 25, Vector2(430, 56))
	b_set.pressed.connect(func(): _open_page(Page.SETTINGS))
	col.add_child(b_set)
	var b_cred := UI.button("CREDITS", 25, Vector2(430, 56))
	b_cred.pressed.connect(func(): _open_page(Page.CREDITS))
	col.add_child(b_cred)
	var b_exit := UI.button("EXIT GAME", 25, Vector2(430, 56))
	b_exit.pressed.connect(func(): _emit("exit"))
	col.add_child(b_exit)
	# footer
	var foot := UI.label("NEXTGEN GAMES  -  GAME 03  -  v1.0.0", 16, "medium", Color(0.62, 0.58, 0.52), HORIZONTAL_ALIGNMENT_LEFT)
	foot.set_anchors_and_offsets_preset(Control.PRESET_BOTTOM_LEFT)
	foot.position = Vector2(78, -44)
	page_root.add_child(foot)
	announce_label = UI.label("", 19, "type", Color(0.8, 0.62, 0.55, 0.72), HORIZONTAL_ALIGNMENT_CENTER)
	announce_label.set_anchors_and_offsets_preset(Control.PRESET_CENTER_BOTTOM)
	announce_label.position = Vector2(-520, -52)
	announce_label.custom_minimum_size = Vector2(1040, 32)
	page_root.add_child(announce_label)
	_announce_idx = randi() % StoryData.ANNOUNCEMENTS.size()
	announce_label.text = "\"%s\"" % StoryData.ANNOUNCEMENTS[_announce_idx]


func _build_chapters() -> void:
	page_root.add_child(UI.dim_layer(0.82))
	var margin := MarginContainer.new()
	margin.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	for side in ["left", "right"]:
		margin.add_theme_constant_override("margin_" + side, 46)
	margin.add_theme_constant_override("margin_top", 26)
	margin.add_theme_constant_override("margin_bottom", 22)
	page_root.add_child(margin)
	var col := UI.vbox(10)
	margin.add_child(col)
	col.add_child(UI.heading("CHAPTER SELECT", 38))
	col.add_child(UI.label("Replay any chapter you have unlocked. Chapters unlock as you reach them.", 18, "regular", UI.COL_DIM, HORIZONTAL_ALIGNMENT_CENTER))
	var grid := GridContainer.new()
	grid.columns = 3
	grid.add_theme_constant_override("h_separation", 16)
	grid.add_theme_constant_override("v_separation", 14)
	grid.size_flags_vertical = Control.SIZE_EXPAND_FILL
	grid.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	col.add_child(grid)
	for n in range(1, 7):
		var ch := StoryData.chapter(n)
		var unlocked: bool = n == 1 or (not GameData.save.is_empty() and GameData.is_chapter_unlocked(n))
		var card := UI.panel(Color(0.06, 0.05, 0.055, 0.97), UI.COL_GOLD_DIM if unlocked else Color(0.22, 0.2, 0.18), 2, 10)
		card.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		card.size_flags_vertical = Control.SIZE_EXPAND_FILL
		grid.add_child(card)
		var m := MarginContainer.new()
		for s in ["left", "right"]:
			m.add_theme_constant_override("margin_" + s, 16)
		m.add_theme_constant_override("margin_top", 12)
		m.add_theme_constant_override("margin_bottom", 12)
		card.add_child(m)
		var v := UI.vbox(5)
		m.add_child(v)
		v.add_child(UI.label("CHAPTER %d" % n, 17, "bold", UI.COL_GOLD if unlocked else UI.COL_DIM))
		v.add_child(UI.wrapped_label(str(ch["title"]), 23, "title_reg", UI.COL_TEXT if unlocked else Color(0.5, 0.47, 0.43), HORIZONTAL_ALIGNMENT_LEFT, 300))
		v.add_child(UI.wrapped_label(str(ch["tagline"]), 16, "regular", UI.COL_DIM, HORIZONTAL_ALIGNMENT_LEFT, 300))
		var b := UI.small_button("PLAY CHAPTER" if unlocked else "LOCKED", 18, Vector2(200, 42), unlocked)
		b.disabled = not unlocked
		var chapter_num := n
		b.pressed.connect(func(): _emit("chapter", chapter_num))
		v.add_child(b)
	var bottom := UI.hbox(12)
	bottom.alignment = BoxContainer.ALIGNMENT_CENTER
	col.add_child(bottom)
	var back := UI.button("BACK", 23, Vector2(240, 50), true)
	back.pressed.connect(func(): handle_back())
	bottom.add_child(back)


func _build_settings() -> void:
	settings_controls = SettingsPanel.build(self)
	page_root.add_child(settings_controls["_root"])
	first_button = settings_controls.get("_back")


func _build_credits() -> void:
	page_root.add_child(UI.dim_layer(0.82))
	var center := CenterContainer.new()
	center.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	page_root.add_child(center)
	var p := UI.panel(UI.COL_BG, UI.COL_GOLD_DIM, 2, 12)
	p.custom_minimum_size = Vector2(900, 600)
	center.add_child(p)
	var m := MarginContainer.new()
	for s in ["left", "right"]:
		m.add_theme_constant_override("margin_" + s, 40)
	m.add_theme_constant_override("margin_top", 24)
	m.add_theme_constant_override("margin_bottom", 24)
	p.add_child(m)
	var v := UI.vbox(10)
	m.add_child(v)
	v.add_child(UI.heading("CREDITS", 36))
	var scroll := ScrollContainer.new()
	scroll.custom_minimum_size = Vector2(820, 420)
	scroll.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	scroll.size_flags_vertical = Control.SIZE_EXPAND_FILL
	v.add_child(scroll)
	var text := UI.wrapped_label(
		"THE LAST TRAIN: NIGHTMARE EXPRESS\nA NEXTGEN GAMES original production - Game 03\n\n" +
		"DESIGN, CODE, WORLD & SOUND\nCreated for this project. All characters, story, puzzles, music and sound effects are original.\n\n" +
		"ENGINE\nGodot Engine 4.8 (MIT License) - GL Compatibility renderer for Android.\n\n" +
		"TYPEFACES\nCinzel Decorative (SIL Open Font License 1.1)\nBarlow (SIL Open Font License 1.1)\nSpecial Elite (Apache License 2.0)\n\n" +
		"ART & AUDIO\nAll textures, posters, item icons and launcher icons are generated procedurally by Tools/generate_assets.py.\nAll music, ambience and sound effects are synthesised by Tools/generate_audio.py. No third-party audio samples are used.\n\n" +
		"THE STORY\nForty-six passengers boarded the 23:40 from Ashgrove on 12 November 1913. They never reached Wren's Hollow. The Nightmare Express still runs every night at 23:40. This is an original work of fiction.\n\n" +
		"Thank you for riding. Please remain inside the train.",
		19, "regular", UI.COL_TEXT, HORIZONTAL_ALIGNMENT_LEFT, 780)
	scroll.add_child(text)
	var bottom := UI.hbox(12)
	bottom.alignment = BoxContainer.ALIGNMENT_CENTER
	v.add_child(bottom)
	var back := UI.button("BACK", 23, Vector2(240, 50), true)
	back.pressed.connect(func(): handle_back())
	bottom.add_child(back)


func _build_pause() -> void:
	page_root.add_child(UI.dim_layer(0.74))
	var center := CenterContainer.new()
	center.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	page_root.add_child(center)
	var p := UI.panel(UI.COL_BG, UI.COL_GOLD_DIM, 2, 12)
	p.custom_minimum_size = Vector2(560, 0)
	center.add_child(p)
	var m := MarginContainer.new()
	for s in ["left", "right"]:
		m.add_theme_constant_override("margin_" + s, 36)
	m.add_theme_constant_override("margin_top", 22)
	m.add_theme_constant_override("margin_bottom", 26)
	p.add_child(m)
	var v := UI.vbox(10)
	m.add_child(v)
	v.add_child(UI.heading("PAUSED", 38))
	pause_info = UI.label("", 18, "regular", UI.COL_DIM, HORIZONTAL_ALIGNMENT_CENTER)
	v.add_child(pause_info)
	v.add_child(UI.spacer(4))
	var items := [
		["RESUME", func(): _emit("resume")],
		["SAVE GAME", func(): _emit("save")],
		["SETTINGS", func(): _open_page(Page.SETTINGS, Page.PAUSE)],
		["RETURN TO MAIN MENU", func(): _emit("to_menu")],
		["EXIT GAME", func(): _emit("exit")],
	]
	for it in items:
		var b := UI.button(it[0], 23, Vector2(460, 52), it[0] == "RESUME")
		b.pressed.connect(it[1])
		v.add_child(b)
		if first_button == null:
			first_button = b
	v.add_child(UI.spacer(4))
	v.add_child(UI.label("Progress is saved automatically. Back closes this menu.", 15, "regular", UI.COL_DIM, HORIZONTAL_ALIGNMENT_CENTER))


func _build_death() -> void:
	var dim := UI.dim_layer(0.86)
	dim.color = Color(0.06, 0.005, 0.005, 0.86)
	page_root.add_child(dim)
	var center := CenterContainer.new()
	center.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	page_root.add_child(center)
	var p := UI.panel(Color(0.05, 0.025, 0.025, 0.97), Color(0.55, 0.12, 0.1), 2, 12)
	p.custom_minimum_size = Vector2(700, 0)
	center.add_child(p)
	var m := MarginContainer.new()
	for s in ["left", "right"]:
		m.add_theme_constant_override("margin_" + s, 36)
	m.add_theme_constant_override("margin_top", 26)
	m.add_theme_constant_override("margin_bottom", 28)
	p.add_child(m)
	var v := UI.vbox(12)
	m.add_child(v)
	v.add_child(UI.heading("THE TRAIN HAS TAKEN YOU", 38, UI.COL_RED_BRIGHT))
	v.add_child(UI.wrapped_label(death_reason if death_reason != "" else "The dark closed over you like a door. The Nightmare Express rolls on without you - for now.", 20, "regular", UI.COL_TEXT, HORIZONTAL_ALIGNMENT_CENTER, 600))
	v.add_child(UI.spacer(6))
	var b_retry := UI.button("RETRY FROM CHECKPOINT", 24, Vector2(480, 54), true)
	b_retry.pressed.connect(func(): _emit("retry"))
	v.add_child(b_retry)
	if first_button == null:
		first_button = b_retry
	var b_menu := UI.button("RETURN TO MAIN MENU", 23, Vector2(480, 52))
	b_menu.pressed.connect(func(): _emit("to_menu"))
	v.add_child(b_menu)


func _open_page(new_page: int, back_to: int = -1) -> void:
	if new_page == Page.SETTINGS and back_to != -1:
		settings_back = back_to
	page = new_page
	_rebuild()


# ------------------------------------------------------------------ actions
func _emit(name: String, data = null) -> void:
	action.emit(name, data)


func _on_new_game() -> void:
	var in_progress: bool = GameData.has_save and not GameData.save.is_empty() and not bool(GameData.save.get("completed", false))
	if in_progress:
		open_confirm("BEGIN AGAIN?", "A journey is already in progress. Starting a new game will overwrite the saved checkpoints, inventory and chapter progress.", "START NEW GAME", func(): _emit("new_game"))
	else:
		_emit("new_game")


func open_confirm(title: String, text: String, ok_text: String, on_ok: Callable) -> void:
	if confirm_layer != null and is_instance_valid(confirm_layer):
		confirm_layer.queue_free()
	confirm_ok = on_ok
	confirm_layer = Control.new()
	confirm_layer.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	page_root.add_child(confirm_layer)
	confirm_layer.add_child(UI.dim_layer(0.6))
	var center := CenterContainer.new()
	center.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	confirm_layer.add_child(center)
	var p := UI.panel(UI.COL_BG, UI.COL_GOLD, 2, 12)
	p.custom_minimum_size = Vector2(680, 0)
	center.add_child(p)
	var m := MarginContainer.new()
	for s in ["left", "right"]:
		m.add_theme_constant_override("margin_" + s, 32)
	m.add_theme_constant_override("margin_top", 24)
	m.add_theme_constant_override("margin_bottom", 26)
	p.add_child(m)
	var v := UI.vbox(14)
	m.add_child(v)
	v.add_child(UI.heading(title, 32))
	v.add_child(UI.wrapped_label(text, 20, "regular", UI.COL_TEXT, HORIZONTAL_ALIGNMENT_CENTER, 600))
	var h := UI.hbox(16)
	h.alignment = BoxContainer.ALIGNMENT_CENTER
	v.add_child(h)
	var ok := UI.button(ok_text, 21, Vector2(280, 50), true)
	ok.pressed.connect(func():
		var cb := confirm_ok
		_close_confirm()
		if cb.is_valid():
			cb.call())
	h.add_child(ok)
	var cancel := UI.button("CANCEL", 21, Vector2(200, 50))
	cancel.pressed.connect(func(): _close_confirm())
	h.add_child(cancel)
	ok.call_deferred("grab_focus")


func _close_confirm() -> void:
	if confirm_layer != null and is_instance_valid(confirm_layer):
		confirm_layer.queue_free()
	confirm_layer = null


func set_pause_info(text: String) -> void:
	if pause_info != null and is_instance_valid(pause_info):
		pause_info.text = text


func show_exit_hint() -> void:
	exit_hint.text = "Press back again to exit."
	exit_hint.visible = true
	exit_hint_t = 2.0


func show_toast_hint(text: String) -> void:
	exit_hint.text = text
	exit_hint.visible = true
	exit_hint_t = 2.0


# ------------------------------------------------------------------- back key
func handle_back() -> bool:
	if page == Page.NONE:
		return false
	if confirm_layer != null and is_instance_valid(confirm_layer):
		_close_confirm()
		AudioManager.ui("ui_back")
		return true
	match page:
		Page.MAIN:
			var now := Time.get_ticks_msec()
			if now - last_back_ms <= 2000:
				last_back_ms = -10000
				exit_hint.visible = false
				_emit("exit")
			else:
				last_back_ms = now
				show_exit_hint()
				AudioManager.ui("ui_back")
			return true
		Page.CHAPTERS, Page.CREDITS:
			AudioManager.ui("ui_back")
			page = Page.MAIN
			_rebuild()
			return true
		Page.SETTINGS:
			AudioManager.ui("ui_back")
			if settings_back == Page.PAUSE:
				show_pause()
			else:
				show_main()
			return true
		Page.PAUSE:
			_emit("resume")
			return true
		Page.DEATH:
			return true
	return false


# ------------------------------------------------------------------ animation
func _process(delta: float) -> void:
	_t += delta
	if exit_hint.visible:
		exit_hint_t -= delta
		if exit_hint_t <= 0.0:
			exit_hint.visible = false
	if page == Page.MAIN and page_root != null and is_instance_valid(page_root):
		if title_label != null and is_instance_valid(title_label):
			var a := 1.0
			if sin(_t * 13.0) * sin(_t * 5.3) > 0.86:
				a = 0.62
			elif sin(_t * 0.7) > 0.97:
				a = 0.35
			title_label.modulate.a = lerpf(title_label.modulate.a, a, clampf(delta * 18.0, 0.0, 1.0))
		if announce_label != null and is_instance_valid(announce_label):
			announce_label.modulate.a = 0.55 + 0.25 * sin(_t * 1.4)
			_announce_t += delta
			if _announce_t > 7.0:
				_announce_t = 0.0
				_announce_idx = (_announce_idx + 1) % StoryData.ANNOUNCEMENTS.size()
				announce_label.text = "\"%s\"" % StoryData.ANNOUNCEMENTS[_announce_idx]
