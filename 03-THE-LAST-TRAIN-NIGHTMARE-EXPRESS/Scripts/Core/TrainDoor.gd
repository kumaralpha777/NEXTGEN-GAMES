class_name TrainDoor
extends Interactable
## Sliding-swing carriage door. Blocks movement while closed (layer 1), can be
## locked by a key item or by a story flag, and opens with a short animation.

const OPEN_ANGLE := deg_to_rad(100.0)

var door_name := "Door"
var room_label := ""
var locked := false
var key_id := ""
var consume_key := false
var unlock_flag := ""        # becomes unlocked & open when this flag is set
var locked_prompt := "It is locked."
var wrong_key_prompt := "It is locked."
var jammed_prompt := ""
var jam_key_id := ""         # e.g. crowbar
var is_open := false
var can_close := true
var is_boundary := true
var game = null
var hinge: Node3D
var panel_collider: CollisionShape3D
var body_collider: CollisionShape3D
var _tween: Tween
var locked_visual: MeshInstance3D = null


func _ready() -> void:
	collision_layer = 2
	add_to_group("interactables")
	add_to_group("doors")


func setup_hinge_visual(hinge_node: Node3D, block_shape: CollisionShape3D) -> void:
	hinge = hinge_node
	panel_collider = block_shape


func get_prompt(_player = null) -> String:
	if is_open:
		return "Close %s" % door_name if can_close else ""
	if locked:
		if jam_key_id != "":
			return ("Force %s" % door_name) if jammed_prompt != "" else ("Open %s" % door_name)
		return "Open %s" % door_name
	return "Open %s" % door_name


func interact(player = null) -> void:
	if not enabled:
		return
	if is_open:
		if can_close:
			close_door()
		return
	if locked:
		_try_unlock(player)
		return
	open_door()


func _try_unlock(player) -> void:
	# Gate locked by story progress (no key): just tell the player.
	if key_id == "" and jam_key_id == "":
		AudioManager.sfx("wrong", -6.0)
		if game != null:
			game.toast(locked_prompt)
		return
	var need := jam_key_id if jam_key_id != "" else key_id
	if game != null and game.gd_has_item(need):
		if jam_key_id != "":
			AudioManager.sfx("attack", -4.0, 0.7)
			if game != null:
				game.toast("%s forced open." % door_name)
		else:
			AudioManager.sfx("lock_open", -3.0)
		if consume_key and player != null:
			game.gd_remove_item(need)
		unlock(true, jam_key_id == "" )
		if game != null:
			game.on_door_unlocked(self)
	else:
		AudioManager.sfx("wrong", -6.0)
		if game != null:
			game.toast(locked_prompt if jam_key_id == "" else jammed_prompt)


func unlock(open_now: bool = true, play_creak: bool = true) -> void:
	locked = false
	if locked_visual != null:
		locked_visual.visible = false
	if open_now:
		open_door(play_creak, false)


func set_locked_state(is_locked: bool, reason: String = "") -> void:
	locked = is_locked
	if reason != "":
		locked_prompt = reason
	if locked_visual != null:
		locked_visual.visible = is_locked
	if is_locked and is_open:
		close_door(false)


func open_door(play_creak: bool = true, animate: bool = true) -> void:
	if is_open:
		return
	is_open = true
	if animate:
		AudioManager.sfx("door_creak" if play_creak else "door_slide", -3.0 if play_creak else -6.0)
		_animate(1.0)
	else:
		if hinge != null:
			hinge.rotation.y = OPEN_ANGLE


func close_door(animate: bool = true) -> void:
	if not is_open:
		return
	is_open = false
	if animate:
		_tween = create_tween()
		AudioManager.sfx("door_slide", -5.0)
		_animate(0.0)
	else:
		if hinge != null:
			hinge.rotation.y = 0.0


func _animate(target: float) -> void:
	if hinge == null:
		return
	if _tween != null and _tween.is_valid():
		_tween.kill()
	_tween = create_tween()
	_tween.tween_property(hinge, "rotation:y", OPEN_ANGLE * target, 0.45).set_trans(Tween.TRANS_SINE).set_ease(Tween.EASE_IN_OUT)


func force_open_for_ai() -> bool:
	## Enemies can pass normal and unlocked doors, never locked ones.
	if locked:
		return false
	if not is_open:
		open_door(false, false)
	return true


func is_blocking() -> bool:
	return not is_open and enabled
