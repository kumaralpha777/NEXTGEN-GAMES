class_name Interactable
extends StaticBody3D
## Generic world object the player can use. Lives on physics layer 2 so the
## player's interaction ray finds it, but it never blocks movement (layer 1).

var id := ""
var prompt: Variant = "Interact"        # String or Callable -> String
var on_interact: Callable = Callable()
var enabled := true
var one_shot := false
var used := false
var visual: Node3D = null
var hide_when_disabled := false
var prompt_max_dist := 2.6


func _ready() -> void:
	collision_layer = 2
	collision_mask = 0
	add_to_group("interactables")


func get_prompt(_player = null) -> String:
	if used and one_shot:
		return ""
	if prompt is Callable:
		return str((prompt as Callable).call())
	return str(prompt)


func can_interact() -> bool:
	return enabled and not (used and one_shot)


func interact(player = null) -> void:
	if not can_interact():
		return
	if one_shot:
		used = true
	if on_interact.is_valid():
		on_interact.call(player)


func set_enabled(value: bool) -> void:
	enabled = value
	collision_layer = 2 if value else 0
	if visual != null and hide_when_disabled:
		visual.visible = value
