class_name HidingSpot
extends Interactable
## Cupboard, stall or under-table hiding place. While hidden the player cannot
## be seen or heard unless an enemy watched them climb in.

var spot_name := "Cupboard"
var hide_pos := Vector3.ZERO
var exit_pos := Vector3.ZERO
var exit_yaw := 0.0
var look_yaw := 0.0
var eye_height := 1.35
var occupied := false
var game = null
var suspicion := 0.0   # enemies that saw the player hide know this spot


func _ready() -> void:
	super._ready()
	add_to_group("hiding_spots")


func get_prompt(_player = null) -> String:
	if occupied:
		return "Leave %s" % spot_name
	return "Hide in %s" % spot_name


func interact(player = null) -> void:
	if not enabled:
		return
	if occupied:
		if game != null:
			game.exit_hide()
	elif game != null:
		game.enter_hide(self, player)


func refresh_prompt() -> void:
	pass
