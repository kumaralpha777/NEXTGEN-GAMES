extends Node
## BackManager (autoload) - one place for Android Back button / back gesture
## and the desktop Escape key. Every Back event is forwarded to the current
## fallback handler (Game.handle_back). Duplicate events are filtered.

signal back_pressed

var fallback: Callable = Callable()
var _last_ms := -1000
var _debounce_ms := 220
var handled_count := 0
var ignored_count := 0


func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS


func _notification(what: int) -> void:
	if what == NOTIFICATION_WM_GO_BACK_REQUEST:
		trigger()


func _unhandled_input(event: InputEvent) -> void:
	if event is InputEventKey:
		var k := event as InputEventKey
		if k.pressed and not k.echo and (k.keycode == KEY_ESCAPE or k.keycode == KEY_BACK):
			trigger()
			get_viewport().set_input_as_handled()


func trigger() -> void:
	## Handles one Back request. Returns true when the event was dispatched.
	var now := Time.get_ticks_msec()
	if now - _last_ms < _debounce_ms:
		ignored_count += 1
		return
	_last_ms = now
	handled_count += 1
	if fallback.is_valid():
		fallback.call()
	back_pressed.emit()


func reset_debounce() -> void:
	_last_ms = -1000
