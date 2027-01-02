extends Node
## THE LAST TRAIN: NIGHTMARE EXPRESS - main controller.
## Owns the state machine (menu, playing, ending), builds the world, player,
## enemies and UI, routes input/back events and delegates story rules to
## GameLogic. Everything is created in code from Scenes/Main.tscn.

const GameLogicScript = preload("res://Scripts/Core/GameLogic.gd")

const ST_MENU := "MENU"
const ST_LOADING := "LOADING"
const ST_PLAYING := "PLAYING"
const ST_DEAD := "DEAD"
const ST_ENDING := "ENDING"
const ST_CREDITS := "CREDITS"
const ST_BOOT := "BOOT"

var state := ST_BOOT
var logic = null
var player: Player = null
var world: TrainWorld = null
var hud: Hud = null
var menus: Menus = null
var backdrop: MenuBackdrop = null
var enemies: Array = []
var entity_ref: EnemyBase = null
var conductor_ref: EnemyBase = null
var guest_ref: EnemyBase = null
var chapter := 1
var radio_on := false
var radio_t := 0.0
var flashlight_power := 1.0
var target_interactable: Interactable = null
var current_prompt := ""
var objective_text := ""
var _header_key := ""
var _damage_fade := 0.0
var _dying := false
var _transition := false
var _last_room_left_handed := false
var _touch_used := false

var _announce_timer := 0.0
var _tutorial_queue: Array = []
var _tutorial_idx := 0
var _tutorial_t := 0.0
var _sting_cd := 0.0
var _heard_cd := 0.0
var _zap_cd := 0.0
var _hazard_warn_t := 0.0
var _tone_queue: Array = []
var _tone_t := 0.0
var _radio_pulse_t := 0.0
var _ending_kind := ""
var _death_check := false


func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	logic = GameLogicScript.new(self)
	BackManager.fallback = Callable(self, "handle_back")
	GameData.load_game()
	_create_ui()
	GameData.settings_changed.connect(_on_settings_changed)
	_on_settings_changed()
	call_deferred("enter_menu")


func _create_ui() -> void:
	menus = Menus.new()
	menus.name = "Menus"
	menus.game = self
	menus.layer = 20
	add_child(menus)
	menus.action.connect(_on_menu_action)
	hud = Hud.new()
	hud.name = "Hud"
	hud.game = self
	hud.layer = 10
	add_child(hud)
	hud.panels.game = self
	hud.visible = false
	hud.set_fade_instant(0.0)




# ----------------------------------------------------------------------- menu
func enter_menu() -> void:
	get_tree().paused = false
	state = ST_MENU
	_cleanup_world()
	hud.skip_cinematic()
	hud.reset_controls()
	hud.visible = false
	hud.set_fade_instant(0.0)
	Input.mouse_mode = Input.MOUSE_MODE_VISIBLE
	if backdrop == null or not is_instance_valid(backdrop):
		backdrop = MenuBackdrop.new()
		backdrop.name = "MenuBackdrop"
		add_child(backdrop)
	AudioManager.play_music("music_menu_loop", 1.5)
	AudioManager.set_ambience(["train"], 1.5)
	AudioManager.play_rain(true)
	BackManager.reset_debounce()
	menus.show_main()


func _free_backdrop() -> void:
	if backdrop != null and is_instance_valid(backdrop):
		backdrop.queue_free()
	backdrop = null


func _cleanup_world() -> void:
	if hud != null and hud.panels.is_open():
		hud.panels.force_close_silent()
	get_tree().paused = false
	radio_on = false
	if player != null and is_instance_valid(player):
		player.queue_free()
	player = null
	if world != null and is_instance_valid(world):
		world.queue_free()
	world = null
	enemies.clear()
	entity_ref = null
	conductor_ref = null
	guest_ref = null
	target_interactable = null
	current_prompt = ""
	_dying = false
	_transition = false


func start_new_game() -> void:
	if state == ST_LOADING or state == ST_PLAYING:
		return
	state = ST_LOADING
	menus.hide_all()
	hud.visible = true
	hud.set_fade_instant(1.0)
	AudioManager.ui("ui_click")
	AudioManager.stop_music(0.6)
	hud.fade_to(1.0, 0.3, _new_game_after_fade)


func _new_game_after_fade() -> void:
	_free_backdrop()
	GameData.new_run()
	GameData.save["chapter"] = 1
	GameData.unlock_chapter(1)
	_begin_chapter(1, true, true)


func continue_game() -> void:
	if not GameData.load_game():
		menus.show_toast_hint("The save could not be loaded (%s)" % GameData.last_load_error)
		return
	state = ST_LOADING
	menus.hide_all()
	hud.visible = true
	hud.set_fade_instant(1.0)
	AudioManager.stop_music(0.6)
	var ch := clampi(int(GameData.save.get("chapter", 1)), 1, 6)
	hud.fade_to(1.0, 0.3, func(): _continue_after_fade(ch))


func _continue_after_fade(ch: int) -> void:
	_free_backdrop()
	GameData.save["health"] = maxf(60.0, float(GameData.save.get("health", 100.0)))
	_begin_chapter(ch, true, false)


func start_preset_chapter(n: int) -> void:
	if state == ST_LOADING:
		return
	state = ST_LOADING
	menus.hide_all()
	hud.visible = true
	hud.set_fade_instant(1.0)
	AudioManager.stop_music(0.6)
	hud.fade_to(1.0, 0.3, func(): _start_preset_after_fade(n))


func _start_preset_after_fade(n: int) -> void:
	_free_backdrop()
	GameData.start_preset(n)
	_begin_chapter(n, true, false)


# ------------------------------------------------------------- chapter start
func _begin_chapter(n: int, show_card: bool = true, opening: bool = false) -> void:
	get_tree().paused = false
	_cleanup_world()
	chapter = clampi(n, 1, 6)
	GameData.save["chapter"] = chapter
	GameData.unlock_chapter(chapter)
	world = TrainWorld.new()
	world.name = "TrainWorld"
	add_child(world)
	world.build(self)
	_create_player()
	_spawn_enemies(chapter)
	logic.on_chapter_started(chapter, opening)
	state = ST_PLAYING
	hud.visible = true
	hud.set_fade_instant(1.0)
	if player != null:
		player.input_locked = true
	get_tree().paused = true
	if opening:
		_play_opening()
	elif show_card:
		_show_chapter_card(chapter)
	else:
		get_tree().paused = false
		if player != null:
			player.input_locked = false
	hud.fade_to(0.0, 1.0)


func _create_player() -> void:
	player = Player.new()
	player.name = "Player"
	player.game = self
	add_child(player)
	if hud != null and is_instance_valid(hud):
		player.vitals_changed.connect(func():
			if player != null and is_instance_valid(player):
				hud.update_vitals(player.health, player.stamina, player.battery, player.flashlight_on, player.hidden))
	var pos := GameData.get_checkpoint_pos()
	pos.y = 0.05
	player.reset_for_chapter(pos, float(GameData.save.get("checkpoint_yaw", 0.0)), float(GameData.save.get("health", 100.0)), float(GameData.save.get("battery", 100.0)))


func _spawn_enemies(n: int) -> void:
	if n == 3:
		guest_ref = _make_enemy("guest", Vector3(0.1, 0.02, -62.5), -80.5, -42.5, true)
	elif n == 4:
		conductor_ref = _make_enemy("conductor", Vector3(-0.1, 0.02, -101.5), -108.5, -85.5, true)
	elif n == 5:
		entity_ref = _make_enemy("entity", Vector3(0.0, 0.02, -122.8), -123.2, -112.8, false)
		if entity_ref != null:
			entity_ref.rotation.y = PI
			entity_ref.visual.visible = false


func _make_enemy(kind: String, pos: Vector3, z_min: float, z_max: float, active: bool) -> EnemyBase:
	var e := EnemyBase.new()
	e.name = "Enemy_" + kind
	e.game = self
	e.player = player
	e.configure(kind)
	add_child(e)
	e.spawn_at(pos, z_min, z_max, active)
	enemies.append(e)
	return e


func _play_opening() -> void:
	var ch := StoryData.chapter(1)
	var lines: Array = [
		"\"PLEASE REMAIN INSIDE THE TRAIN. THE LAST STATION IS NOT FOR THE LIVING.\"",
		"The 23:40 from Ashgrove was supposed to take twenty minutes.",
		"You open your eyes. The seat beneath you is cold. The carriage is almost empty.",
		"The train is moving. You do not remember boarding.",
	]
	logic.on_opening_started()
	hud.play_lines("NIGHTMARE LINE  -  23:40", "THE LAST TRAIN", lines, Callable(self, "_on_opening_done"), 0.0, true)


func _on_opening_done() -> void:
	if state != ST_PLAYING:
		return
	_show_chapter_card(1)


func _show_chapter_card(n: int) -> void:
	var ch := StoryData.chapter(n)
	if player != null:
		player.input_locked = true
	get_tree().paused = true
	hud.play_lines("CHAPTER %d" % n, str(ch["title"]), [str(ch["tagline"])], Callable(self, "_on_chapter_card_done"), 4.2, true)


func _on_ending_done() -> void:
	if state != ST_ENDING:
		return
	get_tree().paused = false
	state = ST_CREDITS
	var endings: Array = GameData.save.get("endings", [])
	var lines: Array = [
		"NEXTGEN GAMES  -  GAME 03",
		"THE LAST TRAIN: NIGHTMARE EXPRESS",
		"Endings discovered: %d of 3" % endings.size(),
		"Thank you for riding the Nightmare Express.",
		"Press anywhere to return to the menu.",
	]
	hud.play_lines("CREDITS", "THE LAST TRAIN", lines, Callable(self, "_on_credits_done"), 0.0, true)

func _on_credits_done() -> void:
	enter_menu()

func _on_chapter_card_done() -> void:
	if state != ST_PLAYING:
		return
	get_tree().paused = false
	if player != null:
		player.input_locked = false
	logic.on_card_done(chapter)


# -------------------------------------------------------------- main process
func _process(delta: float) -> void:
	if state == ST_PLAYING or state == ST_DEAD or state == ST_ENDING:
		if logic != null:
			logic.tick(delta)
		_update_interaction_ray()
		if hud != null and is_instance_valid(hud):
			hud.set_prompt(current_prompt)


func _physics_process(_delta: float) -> void:
	pass


# ------------------------------------------------------------------ forwarders
func collect_pickup(flag: String, item_id: String) -> void:
	logic.collect_pickup(flag, item_id)


func open_puzzle(id: String) -> void:
	logic.open_puzzle(id)


func use_fuse_box() -> void:
	logic.use_fuse_box()


func use_parts_cabinet() -> void:
	logic.use_parts_cabinet()


func use_phonograph() -> void:
	logic.use_phonograph()


func toggle_radio() -> void:
	logic.toggle_radio()


func toggle_room_lights(room: int) -> void:
	logic.toggle_room_lights(room)


func use_altar() -> void:
	logic.use_altar()


func on_truth_closed() -> void:
	logic.on_truth_closed()


func request_ending(kind: String) -> void:
	logic.request_ending(kind)


func confirm_ending(kind: String) -> void:
	logic.confirm_ending(kind)


func on_door_unlocked(door: TrainDoor) -> void:
	logic.on_door_unlocked(door)


func on_player_hurt(amount: float, reason: String) -> void:
	logic.on_player_hurt(amount, reason)


func on_player_caught(reason: String) -> void:
	logic.on_player_caught(reason)


func on_enemy_detected(enemy) -> void:
	logic.on_enemy_detected(enemy)


func on_enemy_heard(enemy, pos: Vector3) -> void:
	logic.on_enemy_heard(enemy, pos)


func on_entity_stunned(enemy) -> void:
	logic.on_entity_stunned(enemy)


func on_shadow_vanished(shadow) -> void:
	logic.on_shadow_vanished(shadow)


func enter_hide(spot, p = null) -> void:
	logic.enter_hide(spot, p)


func exit_hide() -> void:
	logic.exit_hide()

func chapter_start_pos(n: int) -> Vector3:
	return logic.chapter_start_pos(n)


func emit_noise(pos: Vector3, radius: float) -> void:
	for e in enemies:
		if is_instance_valid(e):
			e.hear_noise(pos, radius)


func ai_open_doors_near(z: float, radius: float) -> void:
	if world != null and is_instance_valid(world):
		world.ai_open_doors_near(z, radius)


func light_factor_at(pos: Vector3) -> float:
	if world != null and is_instance_valid(world):
		return world.light_factor_at(pos)
	return 1.0


func on_modal_opened() -> void:
	get_tree().paused = true
	Input.mouse_mode = Input.MOUSE_MODE_VISIBLE
	hud.reset_controls()
	target_interactable = null
	current_prompt = ""


func on_modal_closed() -> void:
	if state == ST_PLAYING and not menus.is_showing():
		get_tree().paused = false
		if player != null and not hud.is_cinematic():
			Input.mouse_mode = Input.MOUSE_MODE_CAPTURED


func gd_has_item(id: String) -> bool:
	return GameData.has_item(id)


func gd_remove_item(id: String) -> bool:
	return GameData.remove_item(id)


func toast(text: String) -> void:
	hud.toast(text)


func subtitle(text: String, dur: float = 4.0) -> void:
	hud.subtitle(text, dur)


func save_now() -> bool:
	if player != null and is_instance_valid(player):
		GameData.save["health"] = player.health
		GameData.save["battery"] = player.battery
	return GameData.save_game()


# ------------------------------------------------------------------- actions
func open_inventory() -> void:
	if state != ST_PLAYING or get_tree().paused or hud.is_cinematic() or menus.is_showing():
		return
	hud.panels.open_inventory(0)


func open_note(doc_id: String, from_inventory: bool = false) -> void:
	if state != ST_PLAYING:
		return
	hud.panels.open_note(doc_id, from_inventory)


func pause_game() -> void:
	if state != ST_PLAYING or menus.is_showing() or hud.panels.is_open() or hud.is_cinematic():
		return
	get_tree().paused = true
	Input.mouse_mode = Input.MOUSE_MODE_VISIBLE
	hud.reset_controls()
	hud.clear_prompt()
	var ch := StoryData.chapter(chapter)
	menus.set_pause_info("Chapter %d - %s" % [chapter, str(ch["title"])])
	menus.show_pause()
	AudioManager.ui("ui_click")


func resume_game() -> void:
	menus.hide_all()
	if state == ST_PLAYING:
		get_tree().paused = false
		Input.mouse_mode = Input.MOUSE_MODE_CAPTURED
	AudioManager.ui("ui_back")


func _on_menu_action(name: String, data = null) -> void:
	match name:
		"new_game":
			start_new_game()
		"continue":
			continue_game()
		"chapter":
			var n := int(data)
			var in_progress: bool = GameData.has_save and not GameData.save.is_empty() and not bool(GameData.save.get("completed", false))
			if in_progress:
				menus.open_confirm("REPLAY CHAPTER %d?" % n, "This starts the chapter with the items and clues you would normally have at that point. Your current saved journey will be overwritten.", "START CHAPTER", func(): start_preset_chapter(n))
			else:
				start_preset_chapter(n)
		"exit":
			quit_app()
		"resume":
			resume_game()
		"save":
			if save_now():
				menus.show_toast_hint("Game saved to this device.")
			else:
				menus.show_toast_hint("Could not save: " + GameData.last_save_error)
		"to_menu":
			if state == ST_PLAYING:
				save_now()
			menus.hide_all()
			enter_menu()
		"retry":
			menus.hide_all()
			_retry_from_checkpoint()


func _retry_from_checkpoint() -> void:
	if not GameData.load_game():
		enter_menu()
		return
	state = ST_LOADING
	hud.visible = true
	hud.set_fade_instant(1.0)
	var ch := clampi(int(GameData.save.get("chapter", 1)), 1, 6)
	hud.fade_to(1.0, 0.25, func(): _retry_after_fade(ch))


func _retry_after_fade(ch: int) -> void:
	GameData.save["health"] = 100.0
	_begin_chapter(ch, true, false)


func quit_app() -> void:
	get_tree().quit()


# ------------------------------------------------------------------ settings
func _on_settings_changed() -> void:
	var q: int = int(GameData.settings.get("quality", 1))
	var base_scales := [0.7, 0.85, 1.0]
	var vp := get_viewport()
	if vp != null:
		vp.scaling_3d_mode = Viewport.SCALING_3D_MODE_BILINEAR
		vp.scaling_3d_scale = clampf(float(base_scales[clampi(q, 0, 2)]) * float(GameData.settings.get("res_scale", 1.0)), 0.5, 1.0)
	Engine.max_fps = 30 if q == 0 else 60
	if world != null and is_instance_valid(world):
		world.apply_settings()
	if hud != null and is_instance_valid(hud):
		hud.apply_layout_settings()


# --------------------------------------------------------------------- input
func try_interact() -> void:
	if state != ST_PLAYING or get_tree().paused or hud.is_cinematic() or menus.is_showing() or hud.panels.is_open():
		return
	if player == null:
		return
	if player.hidden:
		exit_hide()
		return
	if target_interactable != null and is_instance_valid(target_interactable) and target_interactable.can_interact():
		var it := target_interactable
		if it.get_prompt() != "":
			it.interact(player)


func handle_back() -> void:
	match state:
		ST_MENU:
			if menus.is_showing():
				menus.handle_back()
			else:
				enter_menu()
		ST_PLAYING:
			if hud.is_cinematic():
				return
			if hud.panels.is_open():
				hud.panels.handle_back()
			elif menus.is_showing():
				menus.handle_back()
			else:
				pause_game()
		ST_DEAD:
			menus.handle_back()
		ST_ENDING, ST_CREDITS:
			if hud.is_cinematic():
				return
		ST_LOADING:
			return


func _unhandled_input(event: InputEvent) -> void:
	if event is InputEventScreenTouch or event is InputEventScreenDrag or event is InputEventMouseMotion:
		_touch_used = true
	if event is InputEventKey:
		var k := event as InputEventKey
		if not k.pressed or k.echo:
			return
		if hud.is_cinematic():
			if k.keycode in [KEY_SPACE, KEY_ENTER, KEY_E, KEY_KP_ENTER]:
				hud._cine_next()
				get_viewport().set_input_as_handled()
			return
		if state != ST_PLAYING or get_tree().paused or menus.is_showing() or hud.panels.is_open():
			return
		match k.keycode:
			KEY_E, KEY_ENTER:
				try_interact()
				get_viewport().set_input_as_handled()
			KEY_F:
				if player != null:
					player.toggle_flashlight()
			KEY_C, KEY_CTRL:
				if player != null:
					player.toggle_crouch()
			KEY_TAB, KEY_I:
				open_inventory()
				get_viewport().set_input_as_handled()
			KEY_Q:
				if player != null:
					player.sprint_toggle = not player.sprint_toggle
					hud.run_toggle = player.sprint_toggle
			_:
				pass

func _update_interaction_ray() -> void:
	target_interactable = null
	current_prompt = ""
	if player == null or not is_instance_valid(player):
		return
	if state != ST_PLAYING or get_tree().paused or hud.is_cinematic() or menus.is_showing() or hud.panels.is_open():
		return
	if player.hidden:
		if player.hide_spot != null:
			current_prompt = "Leave %s" % str(player.hide_spot.spot_name)
		return
	var from := player.cam.global_position
	var fwd := -player.cam.global_transform.basis.z
	var to := from + fwd * 2.7
	var q := PhysicsRayQueryParameters3D.create(from, to, 3)
	q.exclude = [player.get_rid()]
	var space: PhysicsDirectSpaceState3D = get_viewport().get_world_3d().direct_space_state
	var hit: Dictionary = space.intersect_ray(q)
	if not hit.is_empty():
		var col = hit.get("collider")
		if col is Interactable:
			var it := col as Interactable
			if it.can_interact() and it.get_prompt() != "":
				target_interactable = it
				current_prompt = it.get_prompt()
