class_name UI
extends RefCounted
## Shared UI look and widget factory for THE LAST TRAIN: NIGHTMARE EXPRESS.

const COL_BG := Color(0.035, 0.03, 0.035, 0.95)
const COL_PANEL := Color(0.075, 0.062, 0.068, 0.96)
const COL_PANEL_LIGHT := Color(0.13, 0.11, 0.11, 0.96)
const COL_GOLD := Color(0.88, 0.72, 0.40)
const COL_GOLD_DIM := Color(0.50, 0.40, 0.23)
const COL_TEXT := Color(0.92, 0.88, 0.80)
const COL_DIM := Color(0.64, 0.59, 0.52)
const COL_RED := Color(0.72, 0.15, 0.13)
const COL_RED_BRIGHT := Color(0.95, 0.30, 0.24)
const COL_GREEN := Color(0.45, 0.72, 0.45)

static var _fonts: Dictionary = {}
static var _icon_cache: Dictionary = {}


static func font(kind: String = "regular") -> Font:
	if _fonts.has(kind):
		return _fonts[kind]
	var path := "res://Assets/fonts/Barlow-Regular.ttf"
	match kind:
		"title": path = "res://Assets/fonts/CinzelDecorative-Bold.ttf"
		"title_reg": path = "res://Assets/fonts/CinzelDecorative-Regular.ttf"
		"type": path = "res://Assets/fonts/SpecialElite-Regular.ttf"
		"bold": path = "res://Assets/fonts/Barlow-Bold.ttf"
		"semi": path = "res://Assets/fonts/Barlow-SemiBold.ttf"
		"medium": path = "res://Assets/fonts/Barlow-Medium.ttf"
	var f: Font = load(path)
	if f == null:
		f = ThemeDB.fallback_font
	_fonts[kind] = f
	return f


static func icon(name: String) -> Texture2D:
	if _icon_cache.has(name):
		return _icon_cache[name]
	var path := "res://Assets/icons/%s.png" % name
	var tex: Texture2D = null
	if ResourceLoader.exists(path):
		tex = load(path)
	_icon_cache[name] = tex
	return tex


static func flat(bg: Color, border: Color = Color(0, 0, 0, 0), border_w: int = 0, radius: int = 8, pad_h: int = 0, pad_v: int = 0) -> StyleBoxFlat:
	var sb := StyleBoxFlat.new()
	sb.bg_color = bg
	sb.border_color = border
	sb.set_border_width_all(border_w)
	sb.set_corner_radius_all(radius)
	sb.content_margin_left = pad_h
	sb.content_margin_right = pad_h
	sb.content_margin_top = pad_v
	sb.content_margin_bottom = pad_v
	return sb


static func label(text: String, size: int = 22, kind: String = "regular", color: Color = COL_TEXT, align: int = HORIZONTAL_ALIGNMENT_LEFT) -> Label:
	var l := Label.new()
	l.text = text
	l.add_theme_font_override("font", font(kind))
	l.add_theme_font_size_override("font_size", size)
	l.add_theme_color_override("font_color", color)
	l.add_theme_color_override("font_shadow_color", Color(0, 0, 0, 0.75))
	l.add_theme_constant_override("shadow_offset_x", 1)
	l.add_theme_constant_override("shadow_offset_y", 2)
	l.horizontal_alignment = align
	l.mouse_filter = Control.MOUSE_FILTER_IGNORE
	return l


static func wrapped_label(text: String, size: int = 22, kind: String = "regular", color: Color = COL_TEXT, align: int = HORIZONTAL_ALIGNMENT_LEFT, min_width: float = 0.0) -> Label:
	var l := label(text, size, kind, color, align)
	l.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	if min_width > 0.0:
		l.custom_minimum_size.x = min_width
	l.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	return l


static func button(text: String, size: int = 24, min_size: Vector2 = Vector2(300, 58), accent: bool = false) -> Button:
	var b := Button.new()
	b.text = text
	b.custom_minimum_size = min_size
	b.focus_mode = Control.FOCUS_ALL
	b.add_theme_font_override("font", font("semi"))
	b.add_theme_font_size_override("font_size", size)
	var normal_bg := Color(0.10, 0.085, 0.09, 0.94)
	var hover_bg := Color(0.24, 0.15, 0.11, 0.97)
	var border := COL_GOLD if accent else COL_GOLD_DIM
	b.add_theme_stylebox_override("normal", flat(normal_bg, border, 2, 8, 18, 10))
	b.add_theme_stylebox_override("hover", flat(hover_bg, COL_GOLD, 2, 8, 18, 10))
	b.add_theme_stylebox_override("pressed", flat(COL_GOLD, COL_GOLD, 2, 8, 18, 10))
	b.add_theme_stylebox_override("focus", flat(Color(0, 0, 0, 0), COL_GOLD, 2, 8, 18, 10))
	b.add_theme_stylebox_override("disabled", flat(Color(0.06, 0.055, 0.06, 0.8), Color(0.25, 0.22, 0.2, 0.8), 1, 8, 18, 10))
	b.add_theme_color_override("font_color", COL_TEXT)
	b.add_theme_color_override("font_hover_color", Color(1.0, 0.93, 0.78))
	b.add_theme_color_override("font_pressed_color", Color(0.1, 0.07, 0.05))
	b.add_theme_color_override("font_focus_color", Color(1.0, 0.93, 0.78))
	b.add_theme_color_override("font_disabled_color", Color(0.42, 0.38, 0.34))
	b.mouse_default_cursor_shape = Control.CURSOR_POINTING_HAND
	b.pressed.connect(func(): AudioManager.ui("ui_click"))
	return b


static func small_button(text: String, size: int = 20, min_size: Vector2 = Vector2(120, 46), accent: bool = false) -> Button:
	return button(text, size, min_size, accent)


static func panel_style(bg: Color = COL_BG, border: Color = COL_GOLD_DIM, border_w: int = 2, radius: int = 10, pad: int = 0) -> PanelContainer:
	var p := PanelContainer.new()
	p.add_theme_stylebox_override("panel", flat(bg, border, border_w, radius, pad, pad))
	return p


static func panel(bg: Color = COL_BG, border: Color = COL_GOLD_DIM, border_w: int = 2, radius: int = 12) -> PanelContainer:
	return panel_style(bg, border, border_w, radius, 0)


static func slider(min_v: float, max_v: float, step: float, value: float) -> HSlider:
	var s := HSlider.new()
	s.min_value = min_v
	s.max_value = max_v
	s.step = step
	s.value = value
	s.custom_minimum_size = Vector2(280, 40)
	s.add_theme_stylebox_override("slider", flat(Color(0.16, 0.14, 0.13, 1), Color(0, 0, 0, 0), 0, 4, 0, 6))
	s.add_theme_stylebox_override("grabber_area", flat(COL_GOLD_DIM, Color(0, 0, 0, 0), 0, 4, 0, 6))
	s.add_theme_stylebox_override("grabber_area_highlight", flat(COL_GOLD, Color(0, 0, 0, 0), 0, 4, 0, 6))
	return s


static func margin(child: Control, l: int, t: int, r: int, b: int) -> MarginContainer:
	var m := MarginContainer.new()
	m.add_theme_constant_override("margin_left", l)
	m.add_theme_constant_override("margin_top", t)
	m.add_theme_constant_override("margin_right", r)
	m.add_theme_constant_override("margin_bottom", b)
	m.add_child(child)
	return m


static func vbox(sep: int = 10) -> VBoxContainer:
	var v := VBoxContainer.new()
	v.add_theme_constant_override("separation", sep)
	return v


static func hbox(sep: int = 10) -> HBoxContainer:
	var h := HBoxContainer.new()
	h.add_theme_constant_override("separation", sep)
	return h


static func spacer(h: float = 12.0, w: float = 0.0) -> Control:
	var c := Control.new()
	c.custom_minimum_size = Vector2(w, h)
	c.mouse_filter = Control.MOUSE_FILTER_IGNORE
	return c


static func expander() -> Control:
	var c := Control.new()
	c.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	c.size_flags_vertical = Control.SIZE_EXPAND_FILL
	c.mouse_filter = Control.MOUSE_FILTER_IGNORE
	return c


static func full_rect(c: Control) -> Control:
	c.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	return c


static func dim_layer(alpha: float = 0.72) -> ColorRect:
	var r := ColorRect.new()
	r.color = Color(0.01, 0.008, 0.01, alpha)
	r.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	r.mouse_filter = Control.MOUSE_FILTER_STOP
	return r


static func center_panel(child: Control, width: float = 720.0, dim_alpha: float = 0.72) -> Control:
	## Returns a full-rect root with a dim layer and a centered bordered panel.
	var root := Control.new()
	root.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	root.add_child(dim_layer(dim_alpha))
	var center := CenterContainer.new()
	center.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	center.mouse_filter = Control.MOUSE_FILTER_IGNORE
	root.add_child(center)
	var p := panel(COL_BG, COL_GOLD_DIM, 2, 12)
	p.custom_minimum_size = Vector2(width, 0)
	center.add_child(p)
	var m := MarginContainer.new()
	m.add_theme_constant_override("margin_left", 34)
	m.add_theme_constant_override("margin_right", 34)
	m.add_theme_constant_override("margin_top", 26)
	m.add_theme_constant_override("margin_bottom", 26)
	p.add_child(m)
	m.add_child(child)
	return root


static func heading(text: String, size: int = 38, color: Color = COL_GOLD) -> Label:
	return label(text, size, "title", color, HORIZONTAL_ALIGNMENT_CENTER)
