extends Node
## Autoload: central Android Back button / Back gesture manager.
## All back events (hardware button, system gesture, Escape key) go through here exactly once.

signal back_pressed
signal exit_prompt

const DEBOUNCE_MS := 280
const DOUBLE_BACK_MS := 2000

var _last_event_ms := -100000
var _last_root_back_ms := -100000
var _handling := false


func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS


func _notification(what: int) -> void:
	if what == NOTIFICATION_WM_GO_BACK_REQUEST:
		request_back()


func _input(event: InputEvent) -> void:
	if event is InputEventKey and event.pressed and not event.echo:
		if event.keycode == KEY_ESCAPE or event.keycode == KEY_BACK:
			if get_viewport() != null:
				get_viewport().set_input_as_handled()
			request_back()


## Entry point for every back request. Debounces duplicate OS events.
func request_back() -> void:
	var now := Time.get_ticks_msec()
	if now - _last_event_ms < DEBOUNCE_MS:
		return
	_last_event_ms = now
	_handling = true
	back_pressed.emit()
	_handling = false


## Called by the UI when back is pressed on the main menu root.
## First press only shows the prompt; a second press within 2 seconds exits.
func root_back_requested() -> bool:
	var now := Time.get_ticks_msec()
	if now - _last_root_back_ms <= DOUBLE_BACK_MS:
		_last_root_back_ms = -100000
		return true
	_last_root_back_ms = now
	exit_prompt.emit()
	return false


func cancel_pending_exit() -> void:
	_last_root_back_ms = -100000


func _process(_delta: float) -> void:
	if _last_root_back_ms > 0 and Time.get_ticks_msec() - _last_root_back_ms > DOUBLE_BACK_MS:
		_last_root_back_ms = -100000
