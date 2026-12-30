extends Node
## Main orchestrator for Ultimate Open World Car Life (NEXTGEN GAMES - Game 01).
## Boots the splash / loading flow, builds the world and connects all systems.

var world: World
var traffic: Traffic
var missions: MissionManager
var camera_rig: CameraRig
var ui: UIManager
var car: PlayerCar
var walker: Walker

var walking := false
var showcase_mode := true
var smoke := false

var _refuel_cd := 0.0
var _session_save_t := 0.0
var _map_refresh_t := 0.0
var _boot_done := false


func _ready() -> void:
	process_mode = Node.PROCESS_MODE_PAUSABLE
	_register_extra_actions()
	ui = UIManager.new()
	ui.name = "UI"
	add_child(ui)
	ui.setup(self)
	camera_rig = CameraRig.new()
	camera_rig.name = "CameraRig"
	add_child(camera_rig)
	Audio.play_music("music_menu")
	smoke = OS.get_cmdline_user_args().has("--smoke-test")
	_boot()


func _register_extra_actions() -> void:
	if not InputMap.has_action("pause"):
		InputMap.add_action("pause")
		var ev := InputEventKey.new()
		ev.physical_keycode = KEY_P
		InputMap.action_add_event("pause", ev)


func _boot() -> void:
	await ui.play_splash()
	ui.show_loading("Generating city, highway, river, village and mountains...")
	await get_tree().process_frame
	await get_tree().process_frame
	_build_game()
	ui.loading_label.text = "Spawning traffic and vehicles..."
	await get_tree().process_frame
	await get_tree().process_frame
	_enter_menu()
	_boot_done = true
	if smoke:
		var t = load("res://Scripts/Tools/SmokeTest.gd").new()
		add_child(t)
		t.run(self)


func _build_game() -> void:
	world = World.new()
	world.name = "World"
	add_child(world)
	world.build()
	world.weather_announce.connect(_on_weather_announce)
	world.set_rain_follower(camera_rig)
	traffic = Traffic.new()
	traffic.name = "Traffic"
	add_child(traffic)
	traffic.setup(world)
	missions = MissionManager.new()
	missions.name = "Missions"
	add_child(missions)
	missions.mission_started.connect(_on_mission_started)
	missions.mission_completed.connect(_on_mission_completed)
	missions.mission_failed.connect(_on_mission_failed)
	missions.checkpoint_reached.connect(_on_checkpoint)
	_spawn_car(GameData.selected_car_id(), WorldLayout.SHOWCASE_POS, PI)
	walker = Walker.new()
	walker.name = "Walker"
	add_child(walker)
	walker.setup(GameData.character_def())
	walker.visible = false
	walker.set_physics_process(false)
	walker.input_enabled = false
	camera_rig.set_orbit_mode(WorldLayout.SHOWCASE_POS + Vector3(0, 0.7, 0), 8.6, 2.5, 0.22)
	apply_settings()


func _enter_menu() -> void:
	showcase_mode = true
	walking = false
	if car != null and is_instance_valid(car):
		car.set_driver_active(false)
		car.reset_to(WorldLayout.SHOWCASE_POS, PI)
	if walker != null:
		walker.visible = false
		walker.set_physics_process(false)
		walker.input_enabled = false
	missions.stop()
	ui.show_main_menu()
	Audio.play_music("music_menu")
	Audio.set_skid(0.0)
	camera_rig.set_orbit_mode(WorldLayout.SHOWCASE_POS + Vector3(0, 0.7, 0), 8.6, 2.5, 0.22)


# ===========================================================================
# Vehicle management
# ===========================================================================
func _spawn_car(car_id: String, pos: Vector3, yaw: float) -> void:
	if car != null and is_instance_valid(car):
		car.queue_free()
	var spec: Dictionary = GameData.tuned_spec(car_id)
	var c := PlayerCar.new()
	c.name = "PlayerCar"
	add_child(c)
	car = c
	c.setup(spec, car_id, pos, yaw)
	c.crashed.connect(_on_car_crashed)
	c.hit_water.connect(_on_car_water)
	c.reset_requested.connect(reset_car)
	if traffic != null:
		traffic.player = car


## Show a car on the garage showcase pad (used while browsing the garage).
func showcase_car(car_id: String) -> void:
	if ui.state != UIManager.State.MENU:
		return
	var old_fuel := 1.0
	_spawn_car(car_id, WorldLayout.SHOWCASE_POS, PI)
	car.fuel = old_fuel
	car.set_driver_active(false)
	showcase_mode = true
	camera_rig.set_orbit_mode(WorldLayout.SHOWCASE_POS + Vector3(0, 0.7, 0), 8.6, 2.5, 0.22)


func drive_from_menu() -> void:
	var sess: Dictionary = GameData.data.session
	if bool(sess.get("valid", false)) and sess.has("pos"):
		var p: Array = sess.pos
		var pos := Vector3(float(p[0]), float(p[1]), float(p[2]))
		var yaw: float = float(sess.get("yaw", PI))
		car.fuel = float(sess.get("fuel", 1.0))
		_begin_driving(pos, yaw, "free")
	else:
		_begin_driving(WorldLayout.SHOWCASE_POS, PI, "free")


func drive_from_garage() -> void:
	if not GameData.owns(GameData.selected_car_id()):
		return
	_spawn_car(GameData.selected_car_id(), WorldLayout.SHOWCASE_POS, PI)
	_begin_driving(WorldLayout.SHOWCASE_POS, PI, "free")


func _begin_driving(pos: Vector3, yaw: float, mission_id: String) -> void:
	showcase_mode = false
	walking = false
	if walker != null:
		walker.visible = false
		walker.set_physics_process(false)
		walker.input_enabled = false
	car.reset_to(pos, yaw)
	car.set_driver_active(true)
	ui.enter_gameplay()
	camera_rig.set_target(car)
	camera_rig.set_mode(CameraRig.Mode.CHASE_FAR)
	Audio.play_music("music_drive")
	Audio.engine_start()
	if mission_id != "":
		var def := WorldLayout.get_mission(mission_id)
		missions.start(def, car)
		ui.show_toast("Free driving - explore the open world", 2.2)


func start_mission(mission_id: String, teleport: bool = true) -> void:
	var def := WorldLayout.get_mission(mission_id)
	if walking:
		_enter_car()
	if teleport:
		var sx: float = float(def.start[0])
		var sz: float = float(def.start[1])
		if sz < WorldLayout.MT_Z_MAX:
			# not used by any mission start, but keep safe
			pass
		showcase_mode = false
		walking = false
		if walker != null:
			walker.visible = false
			walker.set_physics_process(false)
			walker.input_enabled = false
		car.reset_to(Vector3(sx, 0.0, sz), float(def.yaw))
		car.set_driver_active(true)
		ui.enter_gameplay()
		camera_rig.set_target(car)
		camera_rig.set_mode(CameraRig.Mode.CHASE_FAR)
		Audio.play_music("music_drive")
		Audio.engine_start()
	missions.start(def, car)
	if def.type != "free":
		Audio.play_sfx("ui_open", -6.0)
		ui.hud.show_toast(str(def.title) + "  -  GO!", 2.0)


# ===========================================================================
# Walking mode
# ===========================================================================
func toggle_exit_car() -> void:
	if ui.state != UIManager.State.PLAYING:
		return
	if walking:
		if walker_distance_to_car() < 4.5:
			_enter_car()
		else:
			ui.hud.show_toast("Walk closer to your car", 1.4)
	else:
		if absf(car.speed_kmh) > 10.0:
			ui.hud.show_toast("Slow down before exiting", 1.4)
			return
		_exit_car()


func _exit_car() -> void:
	if missions.active and not missions.current.is_empty() and int(missions.current.get("time", 0)) > 0:
		ui.hud.show_toast("Finish the mission first", 1.5)
		return
	walking = true
	car.set_driver_active(false)
	var left: Vector3 = -car.global_transform.basis.x
	var p: Vector3 = car.global_position + left * 2.3 + Vector3(0, 0.5, 0)
	walker.visible = true
	walker.set_physics_process(true)
	walker.input_enabled = true
	walker.place(p, car.rotation.y)
	camera_rig.set_target(walker)
	camera_rig.set_mode(CameraRig.Mode.CHASE_NEAR)
	ui.set_hud_walking(true)
	Audio.engine_stop()
	Audio.set_skid(0.0)
	ui.hud.show_toast("On foot - walk back to the car and press ENTER CAR", 2.4)


func _enter_car() -> void:
	walking = false
	walker.visible = false
	walker.set_physics_process(false)
	walker.input_enabled = false
	camera_rig.set_target(car)
	camera_rig.set_mode(CameraRig.Mode.CHASE_FAR)
	ui.set_hud_walking(false)
	car.set_driver_active(true)
	Audio.engine_start()


func walker_distance_to_car() -> float:
	if walker == null or car == null:
		return 999.0
	return Vector2(walker.global_position.x - car.global_position.x, walker.global_position.z - car.global_position.z).length()


func update_character() -> void:
	if walker != null:
		walker.set_character(GameData.character_def())


# ===========================================================================
# Car actions
# ===========================================================================
func cycle_camera() -> void:
	camera_rig.cycle_mode()


func horn() -> void:
	if car != null:
		car.horn_once()


func toggle_lights() -> void:
	if car != null:
		car.toggle_headlights()
		Audio.play_sfx("ui_click", -10.0)


func reset_car() -> void:
	if car == null:
		return
	if walking:
		walker.place(car.global_position + Vector3(2.2, 0.6, 0), car.rotation.y)
		return
	car.reset_to(car._safe_pos + Vector3(0, 0.1, 0), car._safe_yaw)
	ui.hud.show_toast("Car reset to the road", 1.4)


func player_position() -> Vector3:
	if walking and walker != null:
		return walker.global_position
	return car.global_position


func player_yaw() -> float:
	if walking and walker != null:
		return walker.rotation.y
	return car.rotation.y


func pause_subtitle() -> String:
	if missions.active and not missions.current.is_empty():
		var def := missions.current
		if def.type == "free":
			return "Free driving  -  " + str(GameData.selected_car().name)
		return "%s  -  %s" % [str(def.title), missions.objective_text(car)]
	return "Free driving"


# ===========================================================================
# Settings
# ===========================================================================
func apply_settings() -> void:
	if world != null:
		world.apply_quality(str(GameData.setting("graphics")))
	if ui != null and ui.hud != null:
		ui.hud.set_touch_enabled(bool(GameData.setting("show_touch")))


# ===========================================================================
# Signal handlers
# ===========================================================================
func _on_car_crashed(impact: float) -> void:
	Audio.play_sfx("crash", clampf(-8.0 + impact * 0.5, -8.0, 3.0), 1.0)
	GameData.add_stat("crashes", 1.0)
	if impact > 9.0 and ui.state == UIManager.State.PLAYING:
		ui.hud.show_toast("CRASH!  Body condition %d%%" % int(round((1.0 - car.damage) * 100.0)), 1.4)


func _on_car_water() -> void:
	car.reset_to(car._safe_pos + Vector3(0, 0.1, 0), car._safe_yaw)
	ui.show_toast("Car recovered from the river", 1.8)


func _on_weather_announce(w: String) -> void:
	if ui.state == UIManager.State.PLAYING:
		ui.hud.show_toast("Weather changes: " + w.capitalize(), 2.0)
	else:
		ui.show_toast("Weather: " + w.capitalize(), 1.8)


func _on_mission_started(_def: Dictionary) -> void:
	pass


func _on_checkpoint(_index: int, _total: int) -> void:
	Audio.play_sfx("checkpoint", -3.0)


func _on_mission_completed(def: Dictionary, elapsed: float, payout: int, first: bool) -> void:
	Audio.play_sfx("success", -2.0)
	if payout > 0:
		Audio.play_sfx("cash", -4.0)
	var best_note := ""
	if float(def.get("time", 0.0)) > 0.0:
		best_note = "  |  Limit %s" % UIKit.fmt_time(float(def.time))
	var l1 := "Time: %s%s" % [UIKit.fmt_time(elapsed), best_note]
	var l2 := ("+ " + UIKit.fmt_money(payout) + ("  (first clear bonus)" if first else "  (repeat reward)")) if payout > 0 else "No cash reward"
	ui.show_result("MISSION COMPLETE", str(def.title), l1, l2, true)


func _on_mission_failed(def: Dictionary, reason: String) -> void:
	Audio.play_sfx("fail", -2.0)
	ui.show_result("MISSION FAILED", str(def.title), reason, "No reward this time", false)


func on_pause_changed(paused_now: bool) -> void:
	if paused_now:
		save_session()
		GameData.save_game()
		if car != null:
			Audio.engine_update(0.1, 0.0)


func save_session() -> void:
	if car == null or not is_instance_valid(car):
		return
	GameData.data.session = {
		"pos": [car.global_position.x, maxf(0.0, car.global_position.y - 0.35), car.global_position.z],
		"yaw": car.rotation.y,
		"fuel": car.fuel,
		"valid": not showcase_mode
	}
	GameData.mark_dirty()


func go_to_main_menu() -> void:
	save_session()
	GameData.save_game()
	_enter_menu()


func quit_game() -> void:
	save_session()
	GameData.save_game()
	Audio.stop_music()
	Audio.engine_stop()
	get_tree().quit()


# ===========================================================================
# Frame updates
# ===========================================================================
func _process(delta: float) -> void:
	if not _boot_done:
		return
	if ui.state == UIManager.State.PLAYING:
		if not get_tree().paused:
			ui.hud.refresh(self)
			GameData.add_stat("play_time", delta)
			_session_save_t += delta
			if _session_save_t > 10.0:
				_session_save_t = 0.0
				save_session()
			if Input.is_action_just_pressed("camera"):
				cycle_camera()
				ui.hud.show_toast("Camera: " + camera_rig.mode_name(), 1.2)
	elif ui.state == UIManager.State.MENU and not ui.stack.is_empty() and ui.stack.back() == "map":
		_map_refresh_t += delta
		if _map_refresh_t > 0.15:
			_map_refresh_t = 0.0
			ui.refresh_map()


func _physics_process(delta: float) -> void:
	if not _boot_done or ui == null or ui.state != UIManager.State.PLAYING:
		return
	if get_tree().paused:
		return
	if walking:
		if walker.global_position.y < -2.0:
			walker.place(car.global_position + Vector3(2.2, 0.6, 0), car.rotation.y)
	missions.update(delta, car)
	if car.input_enabled:
		GameData.add_stat("distance_m", absf(car.forward_speed) * delta)
		GameData.max_stat("top_speed_kmh", absf(car.speed_kmh))
		_refuel_cd -= delta
		if _refuel_cd <= 0.0 and car.fuel < 0.995:
			for f in world.fuel_stations:
				if Vector2(car.global_position.x - f.x, car.global_position.z - f.z).length() < 15.0 and absf(car.speed_kmh) < 3.0:
					car.fuel = minf(1.0, car.fuel + delta * 0.3)
					ui.hud.show_toast("Refueling...  %d%%" % int(round(car.fuel * 100.0)), 0.5)
					_refuel_cd = 0.35
					break
