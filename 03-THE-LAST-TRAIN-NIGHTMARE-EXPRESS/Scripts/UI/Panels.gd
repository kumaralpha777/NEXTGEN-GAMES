class_name GamePanels
extends Control
## Modal gameplay panels: inventory, clue reader, puzzle interfaces, final
## choice, truth text and confirmation prompts. Opening a panel pauses the world.

var hud = null
var game = null
var panel_root: Control = null
var panel_kind := ""
var inv_tab := 0
var inv_selected := ""
var inv_cards: Dictionary = {}
var inv_detail: VBoxContainer = null
var note_return_inventory := false
var puzzle_id := ""
var puzzle_type := ""
var puzzle_value := ""
var puzzle_seq: Array = []
var puzzle_dials: Array = []
var puzzle_slots: Array = []
var puzzle_feedback: Label = null
var puzzle_widgets: VBoxContainer = null
var puzzle_submit: Button = null
var extra_cb: Callable = Callable()
var _note_close_cb: Callable = Callable()


func _ready() -> void:
	set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	if game == null and hud != null:
		game = hud.game


func is_open() -> bool:
	return panel_kind != ""


# ------------------------------------------------------------------ plumbing
func _open(kind: String, width: float = 900.0, dim: float = 0.8) -> VBoxContainer:
	var was_open := is_open()
	if panel_root != null and is_instance_valid(panel_root):
		panel_root.queue_free()
	panel_kind = kind
	panel_root = Control.new()
	panel_root.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	panel_root.mouse_filter = Control.MOUSE_FILTER_STOP
	add_child(panel_root)
	panel_root.add_child(UI.dim_layer(dim))
	var center := CenterContainer.new()
	center.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	center.mouse_filter = Control.MOUSE_FILTER_IGNORE
	panel_root.add_child(center)
	var p := UI.panel(UI.COL_BG, UI.COL_GOLD_DIM, 2, 12)
	p.custom_minimum_size = Vector2(width, 0)
	center.add_child(p)
	var m := MarginContainer.new()
	for s in ["left", "right"]:
		m.add_theme_constant_override("margin_" + s, 30)
	m.add_theme_constant_override("margin_top", 20)
	m.add_theme_constant_override("margin_bottom", 22)
	p.add_child(m)
	var v := UI.vbox(10)
	m.add_child(v)
	if not was_open and game != null:
		game.on_modal_opened()
	return v


func _header(v: VBoxContainer, title: String, close_text: String = "CLOSE") -> void:
	var h := UI.hbox(12)
	v.add_child(h)
	var l := UI.label(title, 30, "title", UI.COL_GOLD)
	l.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	h.add_child(l)
	var b := UI.small_button(close_text, 18, Vector2(130, 44))
	b.pressed.connect(func(): close_panel())
	h.add_child(b)
	var sep := ColorRect.new()
	sep.color = UI.COL_GOLD_DIM
	sep.custom_minimum_size = Vector2(0, 2)
	v.add_child(sep)


func force_close_silent() -> void:
	close_panel()

func close_panel() -> void:
	if panel_root != null and is_instance_valid(panel_root):
		panel_root.queue_free()
	panel_root = null
	panel_kind = ""
	AudioManager.ui("ui_back")
	if game != null:
		game.on_modal_closed()


func handle_back() -> bool:
	if not is_open():
		return false
	if panel_kind == "note" and note_return_inventory:
		open_inventory(1)
		return true
	if panel_kind == "truth":
		close_panel()
		if game != null:
			game.on_truth_closed()
		return true
	close_panel()
	return true


# ----------------------------------------------------------------- inventory
func open_inventory(tab: int = 0) -> void:
	inv_tab = tab
	inv_selected = ""
	note_return_inventory = false
	var v := _open("inventory", 1160.0, 0.82)
	_header(v, "INVENTORY")
	# tabs
	var tabs := UI.hbox(10)
	v.add_child(tabs)
	var t_items := UI.small_button("ITEMS", 20, Vector2(170, 44), tab == 0)
	t_items.pressed.connect(func(): open_inventory(0))
	tabs.add_child(t_items)
	var t_clues := UI.small_button("CLUES (%d)" % GameData.save.get("clues", []).size(), 20, Vector2(210, 44), tab == 1)
	t_clues.pressed.connect(func(): open_inventory(1))
	tabs.add_child(t_clues)
	var body := UI.hbox(18)
	body.custom_minimum_size = Vector2(1090, 430)
	v.add_child(body)
	var scroll := ScrollContainer.new()
	scroll.custom_minimum_size = Vector2(610, 430)
	scroll.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	body.add_child(scroll)
	inv_cards.clear()
	if tab == 0:
		var grid := GridContainer.new()
		grid.columns = 3
		grid.add_theme_constant_override("h_separation", 10)
		grid.add_theme_constant_override("v_separation", 10)
		scroll.add_child(grid)
		var ids: Array = GameData.save.get("inventory", {}).keys()
		ids.sort()
		if ids.is_empty():
			scroll.add_child(UI.label("Your pockets are empty.", 21, "regular", UI.COL_DIM))
		for id in ids:
			var item := StoryData.get_item(id)
			var b := Button.new()
			b.custom_minimum_size = Vector2(188, 138)
			b.icon = UI.icon(str(item["icon"]))
			b.expand_icon = true
			b.icon_alignment = HORIZONTAL_ALIGNMENT_CENTER
			b.vertical_icon_alignment = VERTICAL_ALIGNMENT_TOP
			b.text = str(item["name"])
			b.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
			b.add_theme_font_override("font", UI.font("medium"))
			b.add_theme_font_size_override("font_size", 15)
			b.add_theme_color_override("font_color", UI.COL_TEXT)
			b.add_theme_color_override("font_hover_color", Color(1, 0.93, 0.78))
			b.add_theme_stylebox_override("normal", UI.flat(Color(0.09, 0.075, 0.08, 0.95), UI.COL_GOLD_DIM, 1, 8, 6, 4))
			b.add_theme_stylebox_override("hover", UI.flat(Color(0.2, 0.13, 0.1, 0.97), UI.COL_GOLD, 2, 8, 6, 4))
			b.add_theme_stylebox_override("pressed", UI.flat(Color(0.26, 0.17, 0.11, 0.98), UI.COL_GOLD, 2, 8, 6, 4))
			b.add_theme_stylebox_override("focus", UI.flat(Color(0, 0, 0, 0), UI.COL_GOLD, 2, 8, 6, 4))
			var count: int = GameData.item_count(id)
			if count > 1:
				b.text = "%s  x%d" % [str(item["name"]), count]
			var item_id: String = id
			b.pressed.connect(func(): _select_item(item_id))
			b.set_meta("item_id", id)
			grid.add_child(b)
			inv_cards[id] = b
		if ids.size() > 0:
			inv_selected = str(ids[0])
	else:
		var list := UI.vbox(8)
		list.custom_minimum_size.x = 590
		scroll.add_child(list)
		var clues: Array = GameData.save.get("clues", []).duplicate()
		clues.reverse()
		if clues.is_empty():
			list.add_child(UI.label("No clues yet. Search the train.", 21, "regular", UI.COL_DIM))
		for cid in clues:
			if not StoryData.is_doc(cid):
				continue
			var doc: Dictionary = StoryData.DOCS[cid]
			var b := UI.button(str(doc["title"]), 19, Vector2(580, 46))
			b.alignment = HORIZONTAL_ALIGNMENT_LEFT
			var doc_id: String = cid
			b.pressed.connect(func(): open_note(doc_id, true, 1))
			list.add_child(b)
	# detail panel
	var dp := UI.panel(Color(0.055, 0.045, 0.05, 0.96), UI.COL_GOLD_DIM, 1, 10)
	dp.custom_minimum_size = Vector2(450, 430)
	body.add_child(dp)
	var dm := MarginContainer.new()
	for s in ["left", "right"]:
		dm.add_theme_constant_override("margin_" + s, 18)
	dm.add_theme_constant_override("margin_top", 16)
	dm.add_theme_constant_override("margin_bottom", 16)
	dp.add_child(dm)
	inv_detail = UI.vbox(10)
	dm.add_child(inv_detail)
	_header_hint(v, "Use READ on documents to study them again. HEAL and BATTERY items can be used here.")
	_fill_detail()


func _header_hint(v: VBoxContainer, text: String) -> void:
	v.add_child(UI.label(text, 16, "regular", UI.COL_DIM, HORIZONTAL_ALIGNMENT_CENTER))


func _select_item(id: String) -> void:
	inv_selected = id
	AudioManager.ui("ui_click")
	_fill_detail()


func _fill_detail() -> void:
	if inv_detail == null or not is_instance_valid(inv_detail):
		return
	for c in inv_detail.get_children():
		c.queue_free()
	for id in inv_cards.keys():
		var b: Button = inv_cards[id]
		b.modulate = Color(1.25, 1.05, 0.75) if id == inv_selected else Color(1, 1, 1)
	if inv_selected == "" or not GameData.has_item(inv_selected):
		inv_detail.add_child(UI.label("Select an item.", 21, "regular", UI.COL_DIM))
		return
	var item := StoryData.get_item(inv_selected)
	var top := UI.hbox(12)
	inv_detail.add_child(top)
	var ic := TextureRect.new()
	ic.texture = UI.icon(str(item["icon"]))
	ic.custom_minimum_size = Vector2(112, 112)
	ic.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	ic.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED
	top.add_child(ic)
	var tv := UI.vbox(4)
	top.add_child(tv)
	tv.add_child(UI.wrapped_label(str(item["name"]), 23, "semi", UI.COL_GOLD, HORIZONTAL_ALIGNMENT_LEFT, 280))
	var kind: String = str(item["kind"])
	tv.add_child(UI.label(kind.capitalize() + ("  x%d" % GameData.item_count(inv_selected) if GameData.item_count(inv_selected) > 1 else ""), 16, "regular", UI.COL_DIM))
	inv_detail.add_child(UI.wrapped_label(str(item["desc"]), 18, "regular", UI.COL_TEXT, HORIZONTAL_ALIGNMENT_LEFT, 400))
	inv_detail.add_child(UI.expander())
	var id := inv_selected
	if kind == "clue":
		var rb := UI.button("READ", 21, Vector2(190, 48), true)
		rb.pressed.connect(func(): open_note(id, true, inv_tab))
		inv_detail.add_child(rb)
	elif id == "medkit":
		var hb := UI.button("USE  (Heal 50)", 21, Vector2(260, 48), true)
		hb.pressed.connect(func():
			game.use_item("medkit")
			open_inventory(0))
		inv_detail.add_child(hb)
	elif id == "battery":
		var bb := UI.button("USE  (Restore 45% lamp)", 21, Vector2(300, 48), true)
		bb.pressed.connect(func():
			game.use_item("battery")
			open_inventory(0))
		inv_detail.add_child(bb)


# ---------------------------------------------------------------- note reader
func open_note(doc_id: String, from_inventory: bool = false, return_tab: int = 1, on_close_cb: Callable = Callable()) -> void:
	if not StoryData.is_doc(doc_id):
		return
	note_return_inventory = from_inventory
	_note_close_cb = on_close_cb
	inv_tab = return_tab
	var doc: Dictionary = StoryData.DOCS[doc_id]
	var v := _open("note", 900.0, 0.84)
	var top := UI.hbox(14)
	v.add_child(top)
	var ic := TextureRect.new()
	ic.texture = UI.icon(str(doc["icon"]))
	ic.custom_minimum_size = Vector2(74, 74)
	ic.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	ic.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED
	top.add_child(ic)
	var tv := UI.vbox(2)
	tv.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	top.add_child(tv)
	tv.add_child(UI.label("DOCUMENT", 15, "bold", UI.COL_GOLD))
	tv.add_child(UI.wrapped_label(str(doc["title"]), 27, "title_reg", UI.COL_TEXT, HORIZONTAL_ALIGNMENT_LEFT, 680))
	var sep := ColorRect.new()
	sep.color = UI.COL_GOLD_DIM
	sep.custom_minimum_size = Vector2(0, 2)
	v.add_child(sep)
	var paper := UI.panel(Color(0.80, 0.75, 0.64, 1.0), Color(0.35, 0.28, 0.16, 1.0), 2, 4)
	paper.custom_minimum_size = Vector2(820, 0)
	v.add_child(paper)
	var pm := MarginContainer.new()
	for s in ["left", "right"]:
		pm.add_theme_constant_override("margin_" + s, 28)
	pm.add_theme_constant_override("margin_top", 20)
	pm.add_theme_constant_override("margin_bottom", 20)
	paper.add_child(pm)
	var body := UI.label(str(doc["text"]), 22, "type", Color(0.10, 0.07, 0.05), HORIZONTAL_ALIGNMENT_LEFT)
	body.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	body.custom_minimum_size = Vector2(760, 0)
	body.add_theme_color_override("font_shadow_color", Color(0, 0, 0, 0))
	pm.add_child(body)
	var row := UI.hbox(12)
	row.alignment = BoxContainer.ALIGNMENT_CENTER
	v.add_child(row)
	var back := UI.button("CLOSE", 21, Vector2(220, 48), true)
	back.pressed.connect(func():
		var cb := _note_close_cb
		_note_close_cb = Callable()
		if from_inventory:
			open_inventory(return_tab)
			AudioManager.ui("ui_back")
		else:
			close_panel()
		if cb.is_valid():
			cb.call())
	row.add_child(back)
	AudioManager.sfx("page", -3.0)


# ------------------------------------------------------------------- puzzles
func open_puzzle(id: String) -> void:
	if not StoryData.PUZZLES.has(id):
		return
	puzzle_id = id
	var pz: Dictionary = StoryData.PUZZLES[id]
	puzzle_type = str(pz["type"])
	puzzle_value = ""
	puzzle_seq = []
	puzzle_slots = []
	puzzle_dials = []
	if puzzle_type == "dials":
		for k in (pz["solution"] as Array).size():
			puzzle_dials.append(0)
	if puzzle_type == "tuning":
		for k in int(pz["slots"]):
			puzzle_slots.append(0)
	var v := _open("puzzle", 760.0, 0.84)
	_header(v, str(pz["title"]))
	v.add_child(UI.wrapped_label(str(pz.get("hint", "")), 20, "medium", Color(0.95, 0.86, 0.68), HORIZONTAL_ALIGNMENT_CENTER, 690))
	if puzzle_type == "combo" and pz.has("help"):
		v.add_child(UI.wrapped_label(str(pz["help"]), 17, "regular", UI.COL_DIM, HORIZONTAL_ALIGNMENT_CENTER, 690))
	puzzle_widgets = UI.vbox(12)
	puzzle_widgets.custom_minimum_size = Vector2(690, 0)
	v.add_child(puzzle_widgets)
	puzzle_feedback = UI.label("", 19, "semi", UI.COL_RED_BRIGHT, HORIZONTAL_ALIGNMENT_CENTER)
	v.add_child(puzzle_feedback)
	var row := UI.hbox(12)
	row.alignment = BoxContainer.ALIGNMENT_CENTER
	v.add_child(row)
	var reset := UI.button("RESET", 21, Vector2(170, 50))
	reset.pressed.connect(_puzzle_reset)
	row.add_child(reset)
	puzzle_submit = UI.button("CONFIRM", 21, Vector2(230, 50), true)
	puzzle_submit.pressed.connect(_puzzle_submit)
	row.add_child(puzzle_submit)
	AudioManager.sfx("combo_beep", -6.0)
	_puzzle_refresh()


func _puzzle_reset() -> void:
	puzzle_value = ""
	puzzle_seq = []
	for k in puzzle_dials.size():
		puzzle_dials[k] = 0
	for k in puzzle_slots.size():
		puzzle_slots[k] = 0
	if puzzle_feedback != null:
		puzzle_feedback.text = ""
	AudioManager.sfx("combo_beep", -8.0, 0.8)
	_puzzle_refresh()


func _puzzle_refresh() -> void:
	if puzzle_widgets == null or not is_instance_valid(puzzle_widgets):
		return
	for c in puzzle_widgets.get_children():
		c.queue_free()
	var pz: Dictionary = StoryData.PUZZLES[puzzle_id]
	match puzzle_type:
		"combo":
			var disp := UI.hbox(14)
			disp.alignment = BoxContainer.ALIGNMENT_CENTER
			puzzle_widgets.add_child(disp)
			var n: int = int(pz["length"])
			for k in n:
				var ch := puzzle_value[k] if k < puzzle_value.length() else "_"
				var slot := UI.panel(Color(0.1, 0.085, 0.08, 1), UI.COL_GOLD_DIM, 2, 8)
				slot.custom_minimum_size = Vector2(86, 96)
				var l := UI.label(ch, 46, "title", UI.COL_GOLD, HORIZONTAL_ALIGNMENT_CENTER)
				l.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
				slot.add_child(l)
				disp.add_child(slot)
			var pad := GridContainer.new()
			pad.columns = 5
			pad.add_theme_constant_override("h_separation", 8)
			pad.add_theme_constant_override("v_separation", 8)
			pad.size_flags_horizontal = Control.SIZE_SHRINK_CENTER
			puzzle_widgets.add_child(pad)
			for d in [1, 2, 3, 4, 5, 6, 7, 8, 9, 0]:
				var b := UI.button(str(d), 28, Vector2(96, 60))
				var digit := str(d)
				b.pressed.connect(func(): _combo_press(digit))
				pad.add_child(b)
			var del := UI.button("DELETE", 19, Vector2(148, 60))
			del.pressed.connect(func():
				if puzzle_value.length() > 0:
					puzzle_value = puzzle_value.substr(0, puzzle_value.length() - 1)
					AudioManager.sfx("combo_beep", -10.0, 0.8)
					_puzzle_refresh())
			pad.add_child(del)
		"symbols", "sequence":
			var disp2 := UI.hbox(10)
			disp2.alignment = BoxContainer.ALIGNMENT_CENTER
			puzzle_widgets.add_child(disp2)
			var need := (pz["solution"] as Array).size() if puzzle_type == "symbols" else maxi(1, puzzle_seq.size())
			for k in need:
				var txt := ""
				if k < puzzle_seq.size():
					txt = str(pz["labels"][(pz["options"] as Array).find(puzzle_seq[k])])
				var slot2 := UI.panel(Color(0.1, 0.085, 0.08, 1), UI.COL_GOLD_DIM, 2, 8)
				slot2.custom_minimum_size = Vector2(148, 64)
				slot2.add_child(UI.label(txt, 24, "bold", UI.COL_GOLD, HORIZONTAL_ALIGNMENT_CENTER))
				disp2.add_child(slot2)
			var opts := UI.hbox(10)
			opts.alignment = BoxContainer.ALIGNMENT_CENTER
			puzzle_widgets.add_child(opts)
			var options: Array = pz["options"]
			var labels: Array = pz["labels"]
			for k in options.size():
				var opt: String = str(options[k])
				var lb: String = str(labels[k])
				var b2 := UI.button(lb, 21, Vector2(160, 58), opt == "boiler")
				b2.disabled = puzzle_type == "sequence" and (opt in puzzle_seq)
				b2.pressed.connect(func(): _seq_press(opt))
				opts.add_child(b2)
		"dials":
			var labels3: Array = pz["labels"]
			for k in labels3.size():
				var row3 := UI.hbox(14)
				row3.alignment = BoxContainer.ALIGNMENT_CENTER
				puzzle_widgets.add_child(row3)
				var minus := UI.button("-", 30, Vector2(64, 56))
				var kk := k
				minus.pressed.connect(func():
					puzzle_dials[kk] = maxi(0, int(puzzle_dials[kk]) - 1)
					AudioManager.sfx("switch_click", -8.0)
					_puzzle_refresh())
				row3.add_child(minus)
				var nm := UI.label(str(labels3[k]), 22, "bold", UI.COL_TEXT, HORIZONTAL_ALIGNMENT_CENTER)
				nm.custom_minimum_size = Vector2(240, 0)
				row3.add_child(nm)
				var val := UI.label(str(puzzle_dials[k]), 36, "title", UI.COL_GOLD, HORIZONTAL_ALIGNMENT_CENTER)
				val.custom_minimum_size = Vector2(80, 0)
				row3.add_child(val)
				var plus := UI.button("+", 30, Vector2(64, 56))
				plus.pressed.connect(func():
					puzzle_dials[kk] = mini(int(pz["max"]), int(puzzle_dials[kk]) + 1)
					AudioManager.sfx("switch_click", -8.0)
					_puzzle_refresh())
				row3.add_child(plus)
		"tuning":
			var disp4 := UI.hbox(12)
			disp4.alignment = BoxContainer.ALIGNMENT_CENTER
			puzzle_widgets.add_child(disp4)
			var values: Array = pz["values"]
			var vlabels: Array = pz["value_labels"]
			for k in puzzle_slots.size():
				var kk := k
				var val_idx: int = int(puzzle_slots[k])
				var b4 := UI.button("%d\n%s" % [k + 1, str(vlabels[val_idx])], 22, Vector2(150, 86), true)
				b4.pressed.connect(func():
					puzzle_slots[kk] = (int(puzzle_slots[kk]) + 1) % values.size()
					AudioManager.sfx("gram_" + str(values[int(puzzle_slots[kk])]), -6.0)
					AudioManager.sfx("combo_beep", -14.0)
					_puzzle_refresh())
				disp4.add_child(b4)
			puzzle_widgets.add_child(UI.label("Tap a slot to change its tone, then CONFIRM to play the lullaby.", 17, "regular", UI.COL_DIM, HORIZONTAL_ALIGNMENT_CENTER))


func _combo_press(digit: String) -> void:
	var n: int = int(StoryData.PUZZLES[puzzle_id]["length"])
	if puzzle_value.length() >= n:
		return
	puzzle_value += digit
	AudioManager.sfx("combo_beep", -8.0, 1.0 + 0.06 * puzzle_value.length())
	_puzzle_refresh()


func _seq_press(opt: String) -> void:
	var pz: Dictionary = StoryData.PUZZLES[puzzle_id]
	if puzzle_type == "symbols":
		if puzzle_seq.size() >= (pz["solution"] as Array).size():
			return
		puzzle_seq.append(opt)
	elif puzzle_type == "sequence":
		if puzzle_seq.size() >= (pz["options"] as Array).size() or (opt in puzzle_seq):
			return
		puzzle_seq.append(opt)
	AudioManager.sfx("switch_click", -6.0, 0.9 + 0.1 * puzzle_seq.size())
	_puzzle_refresh()


func _puzzle_build_value() -> String:
	match puzzle_type:
		"combo":
			return puzzle_value
		"symbols", "sequence":
			var parts: PackedStringArray = []
			for s in puzzle_seq:
				parts.append(str(s))
			return ",".join(parts)
		"dials":
			var dparts: PackedStringArray = []
			for v in puzzle_dials:
				dparts.append(str(int(v)))
			return ",".join(dparts)
		"tuning":
			var vals: Array = StoryData.PUZZLES[puzzle_id]["values"]
			var tparts: PackedStringArray = []
			for v in puzzle_slots:
				tparts.append(str(vals[int(v)]))
			return ",".join(tparts)
	return ""


func _puzzle_submit() -> void:
	var value := _puzzle_build_value()
	var ok: bool = game.submit_puzzle(puzzle_id, value)
	if ok:
		puzzle_feedback.text = ""
	else:
		puzzle_feedback.text = "Nothing happens. Check the clues and try again."
		_puzzle_reset()
		puzzle_feedback.text = "Nothing happens. Check the clues and try again."


# ---------------------------------------------------------- choice / truth
func open_choice(kind: String) -> void:
	var is_brake := kind == "brake"
	var v := _open("choice", 720.0, 0.86)
	_header(v, "PULL THE BRAKE?" if is_brake else "SIGN THE LEDGER?")
	var text := ""
	if is_brake:
		text = "The brake handle is cold and heavier than it looks. If you pull it, the Nightmare Express will stop for the first time in a hundred years.\n\nThe lantern on the altar will go dark. Forty-six souls will be free.\n\nThere is no way back from this choice."
	else:
		text = "The ledger lies open at a page with your name already written in fading ink. If you sign it, you take the Conductor's post.\n\nThe dead will keep their seats. The train will keep running.\n\nThere is no way back from this choice."
	v.add_child(UI.wrapped_label(text, 22, "regular", UI.COL_TEXT, HORIZONTAL_ALIGNMENT_CENTER, 640))
	v.add_child(UI.spacer(8))
	var row := UI.hbox(16)
	row.alignment = BoxContainer.ALIGNMENT_CENTER
	v.add_child(row)
	var ok := UI.button("PULL THE BRAKE" if is_brake else "SIGN THE LEDGER", 22, Vector2(300, 54), true)
	ok.pressed.connect(func():
		AudioManager.ui("ui_click")
		game.confirm_ending(kind))
	row.add_child(ok)
	var no := UI.button("NOT YET", 22, Vector2(200, 54))
	no.pressed.connect(func(): close_panel())
	row.add_child(no)


func open_truth(lines: Array) -> void:
	var v := _open("truth", 980.0, 0.88)
	_header(v, "THE TRUTH")
	for i in lines.size():
		var l := UI.label(str(lines[i]), 23, "type", Color(0.92, 0.86, 0.74), HORIZONTAL_ALIGNMENT_LEFT)
		l.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
		l.custom_minimum_size = Vector2(900, 0)
		v.add_child(l)
		if i < lines.size() - 1:
			var sep := ColorRect.new()
			sep.color = Color(0.5, 0.4, 0.23, 0.5)
			sep.custom_minimum_size = Vector2(0, 1)
			v.add_child(sep)
	var row := UI.hbox(12)
	row.alignment = BoxContainer.ALIGNMENT_CENTER
	v.add_child(row)
	var ok := UI.button("CLOSE", 22, Vector2(240, 50), true)
	ok.pressed.connect(func():
		close_panel()
		game.on_truth_closed())
	row.add_child(ok)
	AudioManager.sfx("stinger_reveal", -3.0)


func open_confirm(title: String, text: String, ok_text: String, cb: Callable) -> void:
	extra_cb = cb
	var v := _open("confirm", 680.0, 0.82)
	_header(v, title)
	v.add_child(UI.wrapped_label(text, 21, "regular", UI.COL_TEXT, HORIZONTAL_ALIGNMENT_CENTER, 600))
	var row := UI.hbox(14)
	row.alignment = BoxContainer.ALIGNMENT_CENTER
	v.add_child(row)
	var ok := UI.button(ok_text, 21, Vector2(260, 50), true)
	ok.pressed.connect(func():
		var c := extra_cb
		extra_cb = Callable()
		close_panel()
		if c.is_valid():
			c.call())
	row.add_child(ok)
	var no := UI.button("CANCEL", 21, Vector2(180, 50))
	no.pressed.connect(func(): close_panel())
	row.add_child(no)
