class_name UIKit
extends RefCounted
## Shared UI theme, colors and small factory helpers for the premium dark / orange style.

const C_BG := Color(0.035, 0.045, 0.085)
const C_PANEL := Color(0.065, 0.085, 0.14, 0.94)
const C_PANEL_LIGHT := Color(0.10, 0.13, 0.20, 0.96)
const C_ACCENT := Color(1.0, 0.56, 0.12)
const C_ACCENT2 := Color(0.15, 0.82, 1.0)
const C_TEXT := Color(0.95, 0.97, 1.0)
const C_MUTED := Color(0.62, 0.68, 0.80)
const C_GREEN := Color(0.25, 0.90, 0.45)
const C_RED := Color(1.0, 0.32, 0.28)

static var _fonts: Dictionary = {}


static func font(kind: String = "body") -> Font:
	if _fonts.is_empty():
		_fonts["title"] = load("res://Assets/fonts/Orbitron.ttf")
		_fonts["body"] = load("res://Assets/fonts/Rajdhani-SemiBold.ttf")
		_fonts["bold"] = load("res://Assets/fonts/Rajdhani-Bold.ttf")
		_fonts["medium"] = load("res://Assets/fonts/Rajdhani-Medium.ttf")
	return _fonts.get(kind, _fonts["body"])


static func sb(bg: Color, radius: int = 12, border_col: Color = Color(1, 1, 1, 0.08), border: int = 1, pad_h: int = 14, pad_v: int = 8) -> StyleBoxFlat:
	var s := StyleBoxFlat.new()
	s.bg_color = bg
	s.set_corner_radius_all(radius)
	s.set_border_width_all(border)
	s.border_color = border_col
	s.content_margin_left = pad_h
	s.content_margin_right = pad_h
	s.content_margin_top = pad_v
	s.content_margin_bottom = pad_v
	s.anti_aliasing = true
	return s


static func make_theme() -> Theme:
	var t := Theme.new()
	t.default_font = font("body")
	t.default_font_size = 20
	# Button
	t.set_stylebox("normal", "Button", sb(Color(0.10, 0.13, 0.20, 0.95), 10, Color(1, 1, 1, 0.09), 1, 18, 10))
	t.set_stylebox("hover", "Button", sb(Color(0.15, 0.19, 0.28, 0.98), 10, Color(1.0, 0.56, 0.12, 0.9), 1, 18, 10))
	t.set_stylebox("pressed", "Button", sb(Color(1.0, 0.56, 0.12, 0.96), 10, Color(1, 0.8, 0.5, 1.0), 1, 18, 10))
	t.set_stylebox("disabled", "Button", sb(Color(0.09, 0.10, 0.14, 0.7), 10, Color(1, 1, 1, 0.04), 1, 18, 10))
	t.set_stylebox("focus", "Button", StyleBoxEmpty.new())
	t.set_color("font_color", "Button", C_TEXT)
	t.set_color("font_hover_color", "Button", Color(1, 1, 1))
	t.set_color("font_pressed_color", "Button", Color(0.06, 0.05, 0.04))
	t.set_color("font_disabled_color", "Button", Color(0.45, 0.48, 0.55))
	t.set_font("font", "Button", font("bold"))
	t.set_font_size("font_size", "Button", 23)
	# LineEdit
	t.set_stylebox("normal", "LineEdit", sb(Color(0.05, 0.07, 0.12, 0.95), 8, Color(1, 1, 1, 0.12), 1, 12, 8))
	t.set_stylebox("focus", "LineEdit", sb(Color(0.05, 0.07, 0.12, 0.95), 8, Color(1.0, 0.56, 0.12, 0.9), 1, 12, 8))
	t.set_color("font_color", "LineEdit", C_TEXT)
	t.set_color("caret_color", "LineEdit", C_ACCENT)
	t.set_font_size("font_size", "LineEdit", 22)
	# HSlider
	var groove := StyleBoxFlat.new()
	groove.bg_color = Color(0.16, 0.2, 0.28, 0.95)
	groove.set_corner_radius_all(4)
	groove.content_margin_top = 5
	groove.content_margin_bottom = 5
	var fill := StyleBoxFlat.new()
	fill.bg_color = C_ACCENT
	fill.set_corner_radius_all(4)
	fill.content_margin_top = 5
	fill.content_margin_bottom = 5
	t.set_stylebox("slider", "HSlider", groove)
	t.set_stylebox("grabber_area", "HSlider", fill)
	t.set_stylebox("grabber_area_highlight", "HSlider", fill)
	t.set_icon("grabber", "HSlider", _circle_icon(22, C_TEXT))
	t.set_icon("grabber_highlight", "HSlider", _circle_icon(26, C_ACCENT))
	t.set_icon("grabber_disabled", "HSlider", _circle_icon(22, C_MUTED))
	# Scroll
	t.set_stylebox("panel", "ScrollContainer", StyleBoxEmpty.new())
	t.set_stylebox("scroll", "VScrollBar", sb(Color(0.08, 0.1, 0.16, 0.6), 4, Color(0, 0, 0, 0), 0, 2, 2))
	t.set_stylebox("grabber", "VScrollBar", sb(Color(0.35, 0.42, 0.55, 0.9), 4, Color(0, 0, 0, 0), 0, 2, 2))
	t.set_stylebox("grabber_highlight", "VScrollBar", sb(C_ACCENT, 4, Color(0, 0, 0, 0), 0, 2, 2))
	t.set_stylebox("grabber_pressed", "VScrollBar", sb(C_ACCENT, 4, Color(0, 0, 0, 0), 0, 2, 2))
	return t


static func _circle_icon(size: int, col: Color) -> ImageTexture:
	var img := Image.create(size, size, false, Image.FORMAT_RGBA8)
	var c := Vector2(size * 0.5, size * 0.5)
	var r := size * 0.42
	for y in size:
		for x in size:
			var d := Vector2(x + 0.5, y + 0.5).distance_to(c)
			var a := clampf(r - d + 0.5, 0.0, 1.0)
			img.set_pixel(x, y, Color(col.r, col.g, col.b, a))
	return ImageTexture.create_from_image(img)


static func label(text: String, size: int = 22, color: Color = C_TEXT, kind: String = "body") -> Label:
	var l := Label.new()
	l.text = text
	l.add_theme_font_override("font", font(kind))
	l.add_theme_font_size_override("font_size", size)
	l.add_theme_color_override("font_color", color)
	l.mouse_filter = Control.MOUSE_FILTER_IGNORE
	return l


static func rich_label(text: String, size: int = 20, color: Color = C_MUTED, kind: String = "medium") -> Label:
	var l := label(text, size, color, kind)
	l.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	return l


static func button(text: String, cb: Callable, min_size: Vector2 = Vector2(320, 58), font_size: int = 24, accent: bool = false) -> Button:
	var b := Button.new()
	b.text = text
	b.custom_minimum_size = min_size
	b.focus_mode = Control.FOCUS_NONE
	b.add_theme_font_size_override("font_size", font_size)
	b.mouse_default_cursor_shape = Control.CURSOR_POINTING_HAND
	if accent:
		b.add_theme_stylebox_override("normal", sb(Color(1.0, 0.56, 0.12, 0.96), 10, Color(1, 0.85, 0.6, 0.8), 1, 18, 10))
		b.add_theme_stylebox_override("hover", sb(Color(1.0, 0.66, 0.25, 1.0), 10, Color(1, 1, 1, 0.9), 1, 18, 10))
		b.add_theme_stylebox_override("pressed", sb(Color(0.9, 0.45, 0.08, 1.0), 10, Color(1, 1, 1, 0.9), 1, 18, 10))
		b.add_theme_color_override("font_color", Color(0.06, 0.05, 0.04))
		b.add_theme_color_override("font_hover_color", Color(0.06, 0.05, 0.04))
		b.add_theme_color_override("font_pressed_color", Color(0.06, 0.05, 0.04))
	b.pressed.connect(func():
		Audio.play_sfx("ui_click", -8.0)
		if cb.is_valid():
			cb.call()
	)
	return b


static func panel(color: Color = C_PANEL, radius: int = 16, border_col: Color = Color(1, 1, 1, 0.08), pad: int = 18) -> PanelContainer:
	var p := PanelContainer.new()
	p.add_theme_stylebox_override("panel", sb(color, radius, border_col, 1, pad, pad))
	p.mouse_filter = Control.MOUSE_FILTER_STOP
	return p


static func vbox(sep: int = 10) -> VBoxContainer:
	var v := VBoxContainer.new()
	v.add_theme_constant_override("separation", sep)
	return v


static func hbox(sep: int = 10) -> HBoxContainer:
	var h := HBoxContainer.new()
	h.add_theme_constant_override("separation", sep)
	return h


static func spacer(expand: bool = true, min_size: Vector2 = Vector2.ZERO) -> Control:
	var c := Control.new()
	c.custom_minimum_size = min_size
	if expand:
		c.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		c.size_flags_vertical = Control.SIZE_EXPAND_FILL
	c.mouse_filter = Control.MOUSE_FILTER_IGNORE
	return c


## Pin a control to an anchor preset using explicit offsets (relative to that anchor).
static func pin(c: Control, preset: int, l: float, t: float, r: float, b: float) -> void:
	c.set_anchors_preset(preset)
	c.offset_left = l
	c.offset_top = t
	c.offset_right = r
	c.offset_bottom = b


static func full_rect(c: Control) -> void:
	c.set_anchors_preset(Control.PRESET_FULL_RECT)
	c.offset_left = 0
	c.offset_top = 0
	c.offset_right = 0
	c.offset_bottom = 0


static func fmt_time(seconds: float) -> String:
	var s := int(round(seconds))
	return "%d:%02d" % [s / 60, s % 60]


static func fmt_money(v: int) -> String:
	var s := str(absi(v))
	var out := ""
	while s.length() > 3:
		out = "," + s.substr(s.length() - 3) + out
		s = s.substr(0, s.length() - 3)
	out = s + out
	return ("-$" if v < 0 else "$") + out


static func fmt_dist(m: float) -> String:
	if m >= 1000.0:
		return "%.1f km" % (m / 1000.0)
	return "%d m" % int(round(m))


## Simple rounded value bar drawn in code.
class Bar extends Control:
	var value := 0.0
	var color := Color(1.0, 0.56, 0.12)
	var bg := Color(0.14, 0.18, 0.26, 0.95)
	var radius := 6.0

	func _init(min_size: Vector2 = Vector2(120, 10)) -> void:
		custom_minimum_size = min_size
		mouse_filter = Control.MOUSE_FILTER_IGNORE

	func set_value(v: float) -> void:
		value = clampf(v, 0.0, 1.0)
		queue_redraw()

	func _draw() -> void:
		var r := size
		draw_style_box(UIKit.sb(bg, int(minf(radius, r.y * 0.5)), Color(0, 0, 0, 0), 0, 0, 0), Rect2(Vector2.ZERO, r))
		if value > 0.001:
			var w: float = maxf(r.y, r.x * value)
			w = minf(w, r.x)
			draw_style_box(UIKit.sb(color, int(minf(radius, r.y * 0.5)), Color(0, 0, 0, 0), 0, 0, 0), Rect2(Vector2.ZERO, Vector2(w, r.y)))
