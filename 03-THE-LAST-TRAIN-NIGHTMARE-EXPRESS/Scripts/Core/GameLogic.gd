extends RefCounted
## Story rules, pickups, puzzles, chapter triggers, enemy reactions,
## survival damage, endings. Owned by Game and called through Game.

var game

func _init(g):
	game = g

func on_chapter_started(n: int, opening: bool) -> void:
	if n == 1:
		game.hud.set_chapter_header(1, "Wake up. Investigate the carriage.", "PASSENGER CAR")
		game.hud.toast("Move with the left joystick. Drag on the right side to look. (Desktop: WASD + mouse.)")
	# announcements
	game._announce_timer = 3.0 if n == 1 else 18.0
	game._tutorial_queue = [
		"Move with the joystick on the LEFT. Drag on the RIGHT side to look around. (Desktop: WASD + mouse.)",
		"Press LIGHT to switch the flashlight on. It drains the battery.",
		"Walk up to objects and press INTERACT. The gold outline marks usable objects.",
		"BAG opens your inventory and clue log. CROUCH lets you move quietly. RUN drains stamina.",
		"Doors, cupboards and tables can be used. Hiding keeps you safe - if nobody saw you climb in.",
	]
	game._tutorial_idx = 0
	game._tutorial_t = 9.0
	# audio
	var music := "music_ambient_loop"
	if n == 5: music = "music_final_loop"
	if n == 6: music = "music_ending_loop"
	AudioManager.play_music(music, 1.2)
	var amb := ["train"]
	if n == 5: amb = ["train", "dark"]
	if n == 6: amb = ["train", "final"]
	AudioManager.set_ambience(amb, 1.2)
	AudioManager.play_rain(true)
	if n == 5 or n == 6:
		game.world.set_emergency(n == 5)
	refresh_objective()
	game.save_now()


func on_opening_started() -> void:
	AudioManager.play_music("music_ambient_loop", 2.0)
	AudioManager.set_ambience(["train"], 2.0)
	AudioManager.play_rain(true)


func on_card_done(n: int) -> void:
	if n == 1:
		game._announce_timer = 4.0


func _announce_timer_set(t: float) -> void:
	game._announce_timer = t


# ----------------------------------------------------------------- tick
func tick(delta: float) -> void:
	if game.state != "PLAYING":
		return
	# timers
	game._damage_fade = maxf(0.0, game._damage_fade - delta * 0.9)
	game._zap_cd = maxf(0.0, game._zap_cd - delta)
	game._hazard_warn_t = maxf(0.0, game._hazard_warn_t - delta)
	game._sting_cd = maxf(0.0, game._sting_cd - delta)
	game._announce_timer -= delta
	game._tone_t -= delta
	game._radio_pulse_t -= delta
	game._tutorial_t -= delta
	game._death_check = false
	var gameplay_active: bool = (not game.get_tree().paused) and not game.hud.is_cinematic() and not game.hud.panels.is_open() and not game.menus.is_showing()
	# tones
	if game._tone_queue.size() > 0 and game._tone_t <= 0.0:
		var key := str(game._tone_queue.pop_front())
		AudioManager.sfx(key, -4.0, 1.0)
		game._tone_t = 0.45
	# radio pulses
	if game.radio_on:
		game.radio_t -= delta
		if game.radio_t <= 0.0:
			game.radio_on = false
			game.hud.toast("The radio falls silent.")
		elif game._radio_pulse_t <= 0.0:
			game.emit_noise(Vector3(-1.2, 0.9, -62.0), 18.0)
			game._radio_pulse_t = 1.6
	# tutorial
	if gameplay_active and game.chapter == 1 and game._tutorial_queue.size() > 0 and game._tutorial_t <= 0.0:
		var t := str(game._tutorial_queue.pop_front())
		game.hud.show_tip(t, 8.0)
		game._tutorial_t = 11.0
	# announcements
	if gameplay_active and game._announce_timer <= 0.0:
		var ann: String = str(StoryData.ANNOUNCEMENTS[randi() % StoryData.ANNOUNCEMENTS.size()])
		game.hud.subtitle("\"" + ann + "\"", 5.5)
		AudioManager.sfx("announcement_chime", -8.0)
		game._announce_timer = randf_range(42.0, 72.0)
	# hazards
	if gameplay_active and game.player != null and not game.player.hidden and game.world != null:
		for h in game.world.hazards:
			if not bool(h.get("active", false)):
				continue
			var pos: Vector3 = h["pos"]
			var dx: float = game.player.global_position.x - pos.x
			var dz: float = game.player.global_position.z - pos.z
			if sqrt(dx * dx + dz * dz) < float(h["radius"]) + 0.24 and game.player.invuln <= 0.0:
				game.player.take_damage(float(h["damage"]), null, "hazard")
				AudioManager.sfx("electric_zap", -3.0)
				if game._hazard_warn_t <= 0.0:
					game.hud.toast(str(h["name"]))
					game._hazard_warn_t = 4.0
	# chapter transitions
	if gameplay_active and game.player != null:
		var z: float = game.player.global_position.z
		if game.chapter == 1 and z < -13.4 and GameData.has_flag("f1_door"):
			_advance_chapter(2)
		elif game.chapter == 2 and z < -41.4 and GameData.has_flag("f2_power"):
			_advance_chapter(3)
		elif game.chapter == 3 and z < -83.4 and GameData.has_flag("f3_gate"):
			_advance_chapter(4)
		elif game.chapter == 4 and z < -111.4 and GameData.has_flag("f4_mystery"):
			_advance_chapter(5)
		elif game.chapter == 5 and z < -125.4 and GameData.has_flag("f5_seal"):
			_advance_chapter(6)
	# shadow triggers
	if gameplay_active and game.player != null:
		var z2: float = game.player.global_position.z
		if game.chapter == 2 and z2 < -31.0 and not GameData.has_flag("ev_shadow_restroom"):
			game.trigger_shadow("shadow_restroom", 3.0)
		if game.chapter == 3 and z2 < -75.0 and not GameData.has_flag("ev_shadow_storage"):
			game.trigger_shadow("shadow_storage", 4.5)
		if game.chapter == 5 and z2 < -115.0 and not GameData.has_flag("ev_shadow_mystery"):
			game.trigger_shadow("shadow_mystery", 4.0)
	# radio auto off visual
	if game.world != null and is_instance_valid(game.world):
		var led: MeshInstance3D = game.world.radio_led
		if led != null:
			var lm := led.material_override as StandardMaterial3D
			if lm != null:
				lm.emission_enabled = true
				lm.emission = Color(0.25, 1.0, 0.4) if game.radio_on else Color(0.05, 0.05, 0.05)
				lm.emission_energy_multiplier = 6.0 if game.radio_on else 0.4
	# enemy detection summary
	var any_chase := false
	var any_detect := false
	var max_alert := 0.0
	var label := ""
	for e in game.enemies:
		if not is_instance_valid(e):
			continue
		if e.state == EnemyBase.State.CHASE or e.state == EnemyBase.State.ATTACK:
			any_chase = true
		if e.state == EnemyBase.State.INVESTIGATE:
			any_detect = true
		max_alert = maxf(max_alert, e.alert_level)
		if e.state == EnemyBase.State.CHASE or e.state == EnemyBase.State.ATTACK:
			label = "DETECTED"
		elif e.state == EnemyBase.State.INVESTIGATE:
			if label == "":
				label = "HEARD"
	var fear := max_alert
	if any_chase: fear = 1.0
	game.hud.set_detection(max_alert, label)
	game.hud.set_vignette(game._damage_fade, fear, 0.0)
	# music
	if gameplay_active:
		var cur: String = AudioManager.current_music
		var want := "music_ambient_loop"
		if game.chapter == 5: want = "music_final_loop"
		if game.chapter == 6: want = "music_ending_loop"
		if any_chase and cur != "music_chase_loop":
			AudioManager.play_music("music_chase_loop", 0.4)
		elif (not any_chase) and cur == "music_chase_loop":
			AudioManager.play_music(want, 1.2)
	# header refresh
	_update_header()
	# entity flash stun check
	for e in game.enemies:
		if is_instance_valid(e) and e.kind == "entity":
			e.check_flash_stun(delta)
	# physics interaction handled in Game


func _advance_chapter(next: int) -> void:
	if game._transition or game.state != "PLAYING":
		return
	game._transition = true
	game.player.input_locked = true
	game.hud.clear_prompt()
	GameData.save["chapter"] = next
	GameData.unlock_chapter(next)
	GameData.set_checkpoint(game.chapter_start_pos(next), 0.0, "chapter_%d" % next)
	if game.player != null:
		GameData.save["health"] = game.player.health
		GameData.save["battery"] = game.player.battery
	GameData.save_game()
	game.hud.fade_to(1.0, 0.7, func(): _after_transition_fade(next))


func _after_transition_fade(next: int) -> void:
	game._transition = false
	game._begin_chapter(next, true, false)


func refresh_objective() -> void:
	var steps = StoryData.STEPS.get(game.chapter, [])
	var text := ""
	for s in steps:
		if not GameData.has_flag(s[0]):
			text = s[1]
			break
	if text == "":
		text = str(StoryData.chapter(game.chapter).get("proceed", "Continue."))
	game.objective_text = text


func _update_header() -> void:
	var room := "CAR %d" % game.world.car_index_at_z(game.player.global_position.z) if (game.world != null and game.player != null) else ""
	var key := "%d|%s|%s" % [game.chapter, game.objective_text, room]
	if key == game._header_key:
		return
	game._header_key = key
	var ch := StoryData.chapter(game.chapter)
	game.hud.set_chapter_header(game.chapter, game.objective_text, str(ch["title"]).to_upper() + "  -  " + room)


# ----------------------------------------------------------------- pickups
func collect_pickup(flag: String, item_id: String) -> void:
	if GameData.has_flag(flag):
		return
	AudioManager.sfx("pickup", -4.0)
	GameData.add_item(item_id, 1)
	GameData.set_flag(flag)
	var item = StoryData.get_item(item_id)
	game.hud.toast("Collected: %s" % str(item.get("name", item_id)))
	_on_pickup(flag, item_id)


func _on_pickup(flag: String, item_id: String) -> void:
	match flag:
		"p_wake":
			GameData.set_flag("f1_clue")
		"p_ticket":
			GameData.set_flag("f1_clue")
		"p_manifest":
			GameData.set_flag("f2_manifest")
		"p_diary":
			GameData.set_flag("f2_diary")
		"p_menu":
			GameData.set_flag("f3_dining")
		"p_chef":
			GameData.set_flag("f3_dining")
		"p_gear":
			if GameData.has_flag("p_crowbar"):
				GameData.set_flag("f3_kitchen")
		"p_crowbar":
			if GameData.has_flag("p_gear"):
				GameData.set_flag("f3_kitchen")
		"p_page1", "p_page2", "p_page3":
			if GameData.has_flag("p_page1") and GameData.has_flag("p_page2") and GameData.has_flag("p_page3"):
				GameData.set_flag("f6_pages")
				game.hud.toast("Three Memory Pages collected. Lay them on the altar.")
	refresh_objective()
	game.save_now()
	# auto-open docs
	if item_id in ["note_wake", "note_case", "note_manifest", "note_diary", "note_menu", "note_chef", "note_maintenance", "ledger_page", "note_lullaby", "page1", "page2", "page3", "ticket"]:
		game.open_note(item_id, false)
	# ledger special
	if flag == "p_ledger":
		game.take_ledger()


# ----------------------------------------------------------------- puzzles
func open_puzzle(id: String) -> void:
	if game.state != "PLAYING" or game.get_tree().paused or game.hud.is_cinematic() or game.menus.is_showing():
		return
	if game.hud.panels.is_open():
		return
	game.hud.panels.open_puzzle(id)


func submit_puzzle(id: String, value) -> bool:
	var pz = StoryData.PUZZLES.get(id, {})
	if pz.is_empty():
		return false
	var ok := false
	var t := str(pz.get("type", ""))
	match t:
		"combo":
			ok = str(value).strip_edges() == str(pz.get("code", ""))
		"symbols":
			var sol: Array = pz.get("solution", [])
			ok = str(value) == ",".join(sol)
		"sequence":
			var sol2: Array = pz.get("solution", [])
			ok = str(value) == ",".join(sol2)
		"dials":
			var sol3: Array = pz.get("solution", [])
			var parts := str(value).split(",")
			ok = parts.size() == sol3.size()
			for i in range(sol3.size()):
				if i < parts.size() and int(parts[i]) != int(sol3[i]):
					ok = false
		"tuning":
			var sol4: Array = pz.get("solution", [])
			ok = str(value) == ",".join(sol4)
		_:
			ok = false
	if not ok:
		AudioManager.sfx("wrong", -4.0)
		return false
	AudioManager.sfx("lock_open", -2.0)
	_solve(id)
	return true


func _solve(id: String) -> void:
	match id:
		"suitcase":
			GameData.add_item("brass_key", 1)
			GameData.add_item("note_case", 1)
			GameData.set_flag("f1_code")
			game.hud.toast("The suitcase lock clicks open. Brass key found.")
			game.open_note("note_case", false)
		"strongbox":
			GameData.add_item("fuse", 1)
			GameData.add_item("note_maintenance", 1)
			GameData.set_flag("f2_strongbox")
			game.hud.toast("The strongbox opens. A ceramic fuse rests inside.")
			game.open_note("note_maintenance", false)
		"register":
			GameData.add_item("iron_key", 1)
			GameData.add_item("ledger_page", 1)
			GameData.set_flag("f3_register")
			game.hud.toast("The cash register springs open.")
			game.open_note("ledger_page", false)
		"breaker":
			GameData.set_flag("f4_power")
			if game.world != null:
				game.world.open_door_by_flag("f4_power")
				game.world.set_room_lights_on(5, true)
			game.hud.subtitle("\"POWER RESTORED. MAGNETIC LOCK RELEASED.\"", 4.0)
			game.hud.toast("Power hums through the train. Door 6 unlocks.")
			AudioManager.sfx("light_flicker", -4.0)
		"telegraph":
			GameData.set_flag("f4_telegraph")
			GameData.add_item("master_key", 1)
			game.hud.toast("A drawer snaps open. Inside: the Conductor's Master Key.")
		"tuning":
			GameData.set_flag("f5_lullaby")
			GameData.add_item("seal", 1)
			game.hud.toast("The tuning box opens. A red wax seal rests inside.")
			_wake_entity()
	refresh_objective()
	game.save_now()


# ----------------------------------------------------------------- use items
func use_fuse_box() -> void:
	if GameData.has_flag("f2_power"):
		game.hud.toast("The fuse box is already humming.")
		return
	if not GameData.has_item("fuse"):
		game.hud.toast("The F-3 socket is empty. A ceramic fuse is missing.")
		AudioManager.sfx("wrong", -6.0)
		return
	GameData.remove_item("fuse")
	GameData.set_flag("f2_power")
	if game.world != null:
		game.world.open_door_by_flag("f2_power")
		game.world.set_room_lights_on(2, true)
	game.hud.subtitle("\"POWER RESTORED. MAGNETIC LOCK RELEASED.\"", 4.0)
	game.hud.toast("Power returns to the Sleeping Car. The Dining Car door unlocks.")
	AudioManager.sfx("light_flicker", -3.0)
	refresh_objective()
	game.save_now()


func use_parts_cabinet() -> void:
	if not GameData.has_item("crowbar") or not GameData.has_item("gear"):
		game.hud.toast("The cabinet wants a crowbar and a brass gear.")
		AudioManager.sfx("wrong", -6.0)
		return
	GameData.remove_item("crowbar")
	GameData.remove_item("gear")
	GameData.set_flag("f3_kitchen")
	game.hud.toast("The jammed door is forced open. Storage is reachable now.")
	if game.world != null:
		game.world.open_door_by_flag("f3_kitchen")
	refresh_objective()
	game.save_now()


func use_phonograph() -> void:
	if GameData.has_flag("p_phonograph"):
		game.hud.toast("The record has already played.")
		return
	GameData.add_item("note_lullaby", 1)
	GameData.set_flag("p_phonograph")
	# play the four tones
	game._tone_queue = ["gram_high", "gram_low", "gram_mid", "gram_high"]
	game._tone_t = 0.0
	game.hud.toast("The record spins. Four tones echo through the train.")
	game.hud.subtitle("\"HIGH ... LOW ... MID ... HIGH.\"", 4.5)
	game.open_note("note_lullaby", false)
	refresh_objective()
	game.save_now()


func toggle_radio() -> void:
	game.radio_on = not game.radio_on
	if game.radio_on:
		game.radio_t = 10.0
		game._radio_pulse_t = 0.0
		game.hud.toast("The radio crackles. Something will hear it.")
		AudioManager.sfx("radio_noise", -6.0)
	else:
		game.hud.toast("Radio off.")
	AudioManager.sfx("switch_click", -8.0)


func toggle_room_lights(room: int) -> void:
	if game.world == null:
		return
	var cur: bool = bool(game.world.rooms_light_on.get(room, true))
	game.world.rooms_light_on[room] = not cur
	AudioManager.sfx("switch_click", -6.0)
	game.hud.toast("Lights %s." % ("on" if not cur else "off"))
	game.save_now()


func use_altar() -> void:
	if not (GameData.has_flag("p_page1") and GameData.has_flag("p_page2") and GameData.has_flag("p_page3")):
		game.hud.toast("Three Memory Pages are needed.")
		return
	GameData.set_flag("f6_truth")
	game.hud.subtitle("\"THE TRAIN DOES NOT GO TO A STATION. IT GOES TO A MEMORY.\"", 5.5)
	game.open_note("truth", false)
	refresh_objective()
	game.save_now()


func on_truth_closed() -> void:
	if GameData.has_flag("f6_truth") and not GameData.has_flag("f6_ending"):
		game.hud.toast("The altar waits. Make your choice.")


func request_ending(kind: String) -> void:
	game.confirm_ending(kind)


func confirm_ending(kind: String) -> void:
	if game.state != "PLAYING":
		return
	game._ending_kind = kind
	GameData.add_ending(kind)
	GameData.save["completed"] = true
	GameData.save["chapter"] = 6
	game.save_now()
	game.state = "ENDING"
	game.player.input_locked = true
	game.get_tree().paused = true
	game.hud.panels.force_close_silent()
	game.hud.clear_prompt()
	var title := ""
	var lines: Array = []
	var music := "music_ending_loop"
	match kind:
		"stay":
			title = "THE STAYING"
			lines = [
				"You do not reach for the door.",
				"The train slows. The lights warm. The passengers turn to look at you, and for the first time they look like people.",
				"You sit down. The train does not stop. It does not need to.",
				"Some journeys are not meant to end. Some are meant to be remembered.",
			]
		"leave":
			title = "THE LEAVING"
			lines = [
				"You take the Conductor's hand. The door opens onto a platform that should not exist.",
				"Behind you the train folds into light. The passengers wave, slowly, like people seen from a departing platform.",
				"You step onto stone. The air is cold and real.",
				"The last train is gone. You are not.",
			]
		"break":
			title = "THE BREAKING"
			lines = [
				"You raise the crowbar. The coupling between the last two carriages splits with a sound like a bone breaking.",
				"The train screams. The passengers fade. The windows go black.",
				"You fall. You wake. You are on a platform at 23:40, ticket in hand, the train already gone.",
				"You do not remember any of it. You keep the ticket anyway.",
			]
	AudioManager.play_music(music, 1.5)
	game.hud.play_lines("THE LAST STATION", title, lines, Callable(game, "_on_ending_done"), 0.0, true)


# ----------------------------------------------------------------- doors
func on_door_unlocked(door) -> void:
	var mapping := {
		"door_0": "f1_door",
		"door_3": "f3_staff",
		"door_4": "f3_storage",
		"door_5": "f3_gate",
		"door_7": "f4_mystery",
		"door_8": "f5_seal",
	}
	if mapping.has(door.door_id):
		var flag := str(mapping[door.door_id])
		GameData.set_flag(flag)
		refresh_objective()
		game.save_now()
	if door.door_id == "door_8":
		game.hud.toast("The seal fits. The Final Carriage opens.")


# ----------------------------------------------------------------- enemy reactions
func on_enemy_detected(enemy) -> void:
	if game._sting_cd > 0.0:
		return
	game._sting_cd = 3.5
	AudioManager.sfx("detected", -2.0)
	game.hud.subtitle("\"IT HAS SEEN YOU.\"", 2.5)
	game.player.add_shake(0.35)
	game._damage_fade = maxf(game._damage_fade, 0.55)


func on_enemy_heard(enemy, pos: Vector3) -> void:
	if game._heard_cd > 0.0:
		return
	game._heard_cd = 6.0
	game.hud.toast("Something heard that.")


func on_entity_stunned(enemy) -> void:
	AudioManager.sfx("monster_growl_2", -2.0)
	game.hud.toast("The Entity recoils from the light.")
	game.player.add_shake(0.4)


func on_shadow_vanished(shadow) -> void:
	pass


func take_ledger() -> void:
	GameData.add_item("ledger", 1)
	GameData.set_flag("p_ledger")
	GameData.set_flag("f4_ledger")
	game.world.set_emergency(true)
	game._start_conductor_hunt()
	game.hud.subtitle("\"YOU SHOULD NOT HAVE READ THAT.\"", 3.5)
	game.open_note("ledger", false)
	game.save_now()


func _start_conductor_hunt() -> void:
	if game.conductor_ref != null and is_instance_valid(game.conductor_ref):
		game.conductor_ref.provoke(game.player.global_position)
	AudioManager.sfx("monster_growl_2", -1.0)
	AudioManager.sfx("detected", -2.0)


func _wake_entity() -> void:
	if game.entity_ref != null and is_instance_valid(game.entity_ref):
		game.entity_ref.visual.visible = true
		game.entity_ref.activate()
	AudioManager.sfx("entity_roar", -1.0)
	game.player.add_shake(0.7)
	game.hud.subtitle("\"IT HAS NO FACE. USE YOUR LIGHT. REACH THE FINAL CARRIAGE.\"", 5.0)


# ----------------------------------------------------------------- hiding
func enter_hide(spot, p) -> void:
	if game.player == null or game.player.hidden:
		return
	var saw := false
	for e in game.enemies:
		if not is_instance_valid(e):
			continue
		if e.state in [EnemyBase.State.CHASE, EnemyBase.State.ATTACK, EnemyBase.State.INVESTIGATE]:
			if e._can_see_player() and e.global_position.distance_to(spot.global_position) < 9.0:
				saw = true
				e.on_saw_player_hide(spot)
	if saw:
		spot.suspicion = 1.0
		game.hud.toast("It saw you climb in. Stay quiet.")
	else:
		game.hud.toast("Hidden. Stay quiet.")
	game.player.enter_hide(spot)
	game.hud.set_hidden_overlay(true)
	game.save_now()


func exit_hide() -> void:
	if game.player == null or not game.player.hidden:
		return
	game.player.exit_hide()
	game.hud.set_hidden_overlay(false)


# ----------------------------------------------------------------- damage / death
func on_player_hurt(amount: float, reason: String) -> void:
	game._damage_fade = clampf(game._damage_fade + amount / 100.0 * 1.2, 0.0, 1.0)
	if amount >= 25.0:
		AudioManager.sfx("hurt", -2.0)
		game.player.add_shake(0.5)


func on_player_caught(reason: String) -> void:
	if game._dying or game.state != "PLAYING":
		return
	game._dying = true
	game.state = "DEAD"
	game.get_tree().paused = true
	game.hud.clear_prompt()
	Input.mouse_mode = Input.MOUSE_MODE_VISIBLE
	game.hud.reset_controls()
	var text := "Cold hands closed around you. The passengers make room on the bench. You are one of them now."
	if reason == "hazard":
		text = "The current seized your heart. When you woke, the train was still moving."
	AudioManager.play_music("", 0.6)
	AudioManager.sfx("entity_roar", -1.0)
	game.hud.fade_to(1.0, 0.9, func(): game.menus.show_death(text))


func trigger_shadow(trigger_id: String, offset_dist: float = 4.0, explicit_pos = null) -> void:
	if GameData.has_flag("ev_" + trigger_id):
		return
	if game.world == null or game.world.shadow == null:
		return
	if game.world.shadow.active:
		return
	var pos: Vector3
	if explicit_pos != null:
		pos = explicit_pos
	else:
		var fwd: Vector3 = -game.player.cam.global_transform.basis.z
		pos = game.player.global_position + fwd * offset_dist
		var car: int = game.world.car_index_at_z(game.player.global_position.z)
		var front: float = game.world.car_front_z(car)
		var back: float = game.world.car_back_z(car)
		pos.x = clampf(pos.x, -1.0, 1.0)
		pos.z = clampf(pos.z, back + 0.6, front - 0.6)
		if absf(pos.z - game.player.global_position.z) < 1.5:
			pos.z = game.player.global_position.z + signf(fwd.z) * 3.0
			pos.z = clampf(pos.z, back + 0.6, front - 0.6)
	GameData.set_flag("ev_" + trigger_id)
	game.world.shadow.appear_at(pos, 0.0, game, game.player)
	AudioManager.sfx("light_flicker", -6.0)
	game.player.add_shake(0.25)


# ----------------------------------------------------------------- chapter helpers
func chapter_start_pos(n: int) -> Vector3:
	var a: Array = StoryData.chapter_start_pos(n)
	return Vector3(float(a[0]), float(a[1]), float(a[2]))
