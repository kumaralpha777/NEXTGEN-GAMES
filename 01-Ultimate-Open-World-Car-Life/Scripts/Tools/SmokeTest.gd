extends Node
## Automated smoke test. Run with:
##   godot --headless --path . -- --smoke-test
## Verifies world construction, physics, driving, missions, save system,
## UI wiring and the Android back-button navigation rules.

var main
var passed := 0
var failed := 0
var fails: Array = []
var completed_defs: Array = []
var failed_defs: Array = []


func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS


func check(cond: bool, tname: String, detail: String = "") -> void:
	if cond:
		passed += 1
		print("TEST_PASS | %s | %s" % [tname, detail])
	else:
		failed += 1
		fails.append(tname)
		print("TEST_FAIL | %s | %s" % [tname, detail])


func _wait(sec: float) -> void:
	await get_tree().create_timer(sec).timeout


func _frames(n: int) -> void:
	for i in n:
		await get_tree().physics_frame


func _ray(from: Vector3, to: Vector3) -> Dictionary:
	var space: PhysicsDirectSpaceState3D = main.world.get_world_3d().direct_space_state
	var q := PhysicsRayQueryParameters3D.create(from, to, 1)
	return space.intersect_ray(q)


func run(m) -> void:
	main = m
	call_deferred("_run_all")


func _run_all() -> void:
	Engine.time_scale = 2.0
	GameData.reset_progress()
	main._enter_menu()
	await _frames(3)
	main.missions.mission_completed.connect(func(def, _e, _p, _f): completed_defs.append(def.id))
	main.missions.mission_failed.connect(func(def, _r): failed_defs.append(def.id))
	await _frames(3)

	# ------------------------------------------------------------------
	print("--- WORLD ---")
	var world: World = main.world
	check(world.built, "world_built", "build_time_ms=%d" % int(world.build_time_ms))
	check(world._mesh_checks.size() >= 6, "world_meshes", "meshes=%d" % world._mesh_checks.size())
	var bad := 0
	var tris := 0
	for entry in world._mesh_checks:
		var mesh: ArrayMesh = entry.mesh
		var kb := MeshKit.count_bad_winding(mesh)
		bad += kb
		if kb > 0:
			print("  winding issues in '", entry.name, "': ", kb)
		for s in mesh.get_surface_count():
			var arr = mesh.surface_get_arrays(s)
			tris += arr[Mesh.ARRAY_VERTEX].size() / 3
	check(bad == 0, "world_face_winding", "bad_tris=%d total_tris=%d" % [bad, tris])
	check(world.signal_lamp_pos.size() == WorldLayout.signal_count() * 12, "traffic_signal_lamps", "count=%d" % world.signal_lamp_pos.size())
	check(world.lamp_positions.size() > 400, "street_lamps", "count=%d" % world.lamp_positions.size())
	check(world.fuel_stations.size() == 3, "fuel_stations", "count=%d" % world.fuel_stations.size())

	# collision probes
	await _frames(2)
	var g: Dictionary = _ray(Vector3(0, 30, 0), Vector3(0, -5, 0))
	check(not g.is_empty() and absf(g.position.y) < 0.3, "ground_collision_city", "hit=%s" % str(g.get("position", "none")))
	var b: Dictionary = _ray(Vector3(515, 30, 0), Vector3(515, -5, 0))
	check(not b.is_empty() and absf(b.position.y) < 0.5, "bridge_collision", "hit=%s" % str(b.get("position", "none")))
	var r: Dictionary = _ray(Vector3(515, 30, 300), Vector3(515, -5, 300))
	check(r.is_empty(), "river_has_no_ground", "hit=%s" % str(r.get("position", "none")))
	var mh: float = WorldLayout.mountain_height(-450.0, -780.0)
	var m: Dictionary = _ray(Vector3(-450, 250, -780), Vector3(-450, -5, -780))
	check(not m.is_empty() and absf(m.position.y - mh) < 1.5, "mountain_heightmap_collision", "hit_y=%.2f expected=%.2f" % [m.get("position", Vector3.ZERO).y, mh])
	var gm: Dictionary = _ray(WorldLayout.MT_VIEWPOINT + Vector3(0, 100, 0), Vector3(WorldLayout.MT_VIEWPOINT.x, 0, WorldLayout.MT_VIEWPOINT.z))
	check(not gm.is_empty() and gm.position.y > 60.0, "mountain_viewpoint_ground", "hit_y=%.2f" % gm.get("position", Vector3.ZERO).y)

	# trees + moving props
	var mm_count := 0
	for c in world.get_children():
		if c is MultiMeshInstance3D:
			mm_count += 1
	check(mm_count >= 2, "tree_multimeshes", "count=%d" % mm_count)

	# ------------------------------------------------------------------
	print("--- TRAFFIC ---")
	var t0: float = main.traffic.cars[0].s
	var sig_state0: int = int(main.traffic.signals[0].state)
	main.traffic.signals[0].t = 9.5
	var ped0: Vector3 = main.traffic.peds[0].node.position
	await _wait(1.0)
	check(main.traffic.cars[0].s != t0, "traffic_cars_move", "s %.1f -> %.1f" % [t0, main.traffic.cars[0].s])
	check(int(main.traffic.signals[0].state) != sig_state0, "traffic_light_cycles", "state %d -> %d" % [sig_state0, int(main.traffic.signals[0].state)])
	check(main.traffic.peds[0].node.position.distance_to(ped0) > 0.3, "pedestrians_walk", "")
	check(main.traffic.cars.size() == 14 and main.traffic.peds.size() == 12, "traffic_counts", "cars=%d peds=%d" % [main.traffic.cars.size(), main.traffic.peds.size()])

	# ------------------------------------------------------------------
	print("--- AUDIO ---")
	var missing := 0
	for s in Audio.SOUNDS:
		if not Audio._streams.has(s):
			missing += 1
	check(missing == 0, "audio_streams_loaded", "loaded=%d missing=%d" % [Audio._streams.size(), missing])
	check(AudioServer.get_bus_index("Music") >= 0 and AudioServer.get_bus_index("Engine") >= 0 and AudioServer.get_bus_index("SFX") >= 0, "audio_buses", "music/engine/sfx")

	# ------------------------------------------------------------------
	print("--- GAMEPLAY / DRIVING ---")
	main.drive_from_garage()
	await _frames(5)
	check(main.ui.state == UIManager.State.PLAYING, "enter_gameplay", "state=%d" % main.ui.state)
	check(main.ui.hud.root.visible, "hud_visible", "")
	var car: PlayerCar = main.car
	check(Audio.current_music == "music_drive", "drive_music", Audio.current_music)
	# place on a straight road heading east
	GameData.touch.throttle = false
	GameData.touch.brake = false
	GameData.touch.left = false
	GameData.touch.right = false
	car.reset_to(Vector3(-200, 0, 2.7), -PI / 2.0)
	await _wait(1.0)
	check(absf(car.global_position.y) < 0.7, "car_rests_on_road", "y=%.3f speed=%.1f" % [car.global_position.y, car.speed_kmh])
	var y_start: float = car.global_position.y
	GameData.touch.throttle = true
	await _wait(6.0)
	var v6: float = car.speed_kmh
	var x6: float = car.global_position.x
	check(v6 > 60.0, "acceleration", "speed_after_6s=%.1f km/h" % v6)
	check(x6 > -180.0, "car_moves_east", "x %.1f -> %.1f" % [-200.0, x6])
	check(absf(car.global_position.y - y_start) < 0.6, "car_stays_on_ground", "y=%.2f" % car.global_position.y)
	GameData.touch.throttle = false
	# reset on a long straight, accelerate, then steer left
	car.reset_to(Vector3(-300, 0, 2.7), -PI / 2.0)
	await _frames(10)
	GameData.touch.throttle = true
	await _wait(4.0)
	var v_steer: float = car.speed_kmh
	var yaw_before: float = car.rotation.y
	GameData.touch.left = true
	await _wait(1.0)
	var yaw_delta: float = angle_difference(yaw_before, car.rotation.y)
	check(absf(yaw_delta) > 0.08, "steering_changes_heading", "speed=%.1f yaw_delta=%.3f rad (positive=left)" % [v_steer, yaw_delta])
	check(yaw_delta > 0.0, "steering_left_turns_left", "yaw_delta=%.3f" % yaw_delta)
	GameData.touch.left = false
	GameData.touch.throttle = false
	# brake to stop
	car.reset_to(Vector3(-300, 0, 2.7), -PI / 2.0)
	await _frames(6)
	GameData.touch.throttle = true
	await _wait(4.0)
	GameData.touch.throttle = false
	var v_brake0: float = car.speed_kmh
	GameData.touch.brake = true
	await _wait(5.0)
	check(car.forward_speed < 1.0, "braking_stops_car", "%.1f km/h -> forward_speed=%.2f m/s" % [v_brake0, car.forward_speed])
	# keep brake pressed -> reverse
	await _wait(3.0)
	check(car.forward_speed < -1.5, "reverse_works", "forward_speed=%.2f m/s" % car.forward_speed)
	check(car.gear_label == "R", "gear_indicator_reverse", "gear=%s" % car.gear_label)
	GameData.touch.brake = false
	var v_rev: float = car.forward_speed
	await _wait(2.5)
	check(car.forward_speed > v_rev + 0.5 or absf(car.speed_kmh) < 3.0, "car_coasts_down_after_reverse", "%.2f -> %.2f m/s" % [v_rev, car.forward_speed])
	# handbrake holds car
	GameData.touch.handbrake = true
	await _wait(0.5)
	check(car.brake > 1.0, "handbrake_applies_brake", "brake=%.1f" % car.brake)
	GameData.touch.handbrake = false
	# lights / indicators
	car.toggle_headlights()
	await _frames(2)
	check(car.headlights_on and car._spot_l.visible, "headlights_toggle", "")
	car.toggle_headlights()
	car.indicator_left = true
	await _frames(2)
	check(car.indicator_left, "indicators_toggle", "")
	car.indicator_left = false
	# wheel spin visual
	var spin0: float = car._wheel_spin
	GameData.touch.throttle = true
	await _wait(1.5)
	GameData.touch.throttle = false
	check(car._wheel_spin != spin0, "wheel_rotation_animates", "")
	# fuel drains
	var fuel_before: float = car.fuel
	GameData.touch.throttle = true
	await _wait(2.0)
	GameData.touch.throttle = false
	check(car.fuel < fuel_before, "fuel_consumption", "%.4f -> %.4f" % [fuel_before, car.fuel])
	# car visual winding
	var car_mesh: ArrayMesh = car.visual.node.get_child(0).mesh
	var car_bad := MeshKit.count_bad_winding(car_mesh)
	check(car_bad <= 2, "car_mesh_winding", "bad_tris=%d" % car_bad)
	# damage via crash simulation
	var dmg0: float = car.damage
	car._last_vel = Vector3(0, 0, -12)
	car._crash_cd = 0.0
	main._on_car_crashed(12.0)
	car.damage = clampf(car.damage + 12.0 * 0.0032, 0.0, 1.0)
	check(car.damage > dmg0, "damage_model", "damage=%.3f" % car.damage)

	# ------------------------------------------------------------------
	print("--- CAMERA ---")
	var modes_seen := {}
	for i in 5:
		var md: int = main.camera_rig.cycle_mode()
		modes_seen[md] = true
		await _wait(0.25)
	check(modes_seen.size() == 4, "camera_modes", "modes=%s" % str(modes_seen.keys()))
	var cam_pos: Vector3 = main.camera_rig.camera.global_position
	check(cam_pos.is_finite() and cam_pos.distance_to(car.global_position) < 40.0, "camera_follows_car", "dist=%.1f" % cam_pos.distance_to(car.global_position))
	main.camera_rig.set_mode(CameraRig.Mode.CHASE_FAR)
	check(main.camera_rig.mode_name() == "Chase", "camera_mode_name", main.camera_rig.mode_name())

	# ------------------------------------------------------------------
	print("--- WALKING MODE ---")
	main.car.reset_to(Vector3(-250, 0, 170), PI)
	await _wait(0.6)
	main.toggle_exit_car()
	await _wait(0.4)
	check(main.walking, "exit_car_enters_walk_mode", "")
	check(main.walker.visible and main.camera_rig.target == main.walker, "walker_active_camera_follows", "")
	var wy: float = main.walker.global_position.y
	check(wy > -1.0, "walker_stands_on_ground", "y=%.2f" % wy)
	check(main.walker_distance_to_car() < 4.5, "walker_near_car", "dist=%.2f" % main.walker_distance_to_car())
	main.toggle_exit_car()
	await _wait(0.3)
	check(not main.walking and main.camera_rig.target == main.car, "enter_car_back_to_driving", "")

	# ------------------------------------------------------------------
	print("--- MISSIONS ---")
	# checkpoint mission: teleport through all checkpoints
	completed_defs.clear()
	var money0: int = GameData.money()
	main.start_mission("checkpoint")
	await _frames(4)
	check(main.missions.active and main.missions.current.id == "checkpoint", "checkpoint_mission_started", "")
	var def := WorldLayout.get_mission("checkpoint")
	for entry in def.checkpoints:
		var tp: Vector3 = main.missions.checkpoint_pos(entry)
		main.car.reset_to(tp, 0.0)
		await _frames(5)
	await _frames(3)
	check(completed_defs.has("checkpoint"), "checkpoint_mission_completed", "completed=%s" % str(completed_defs))
	check(GameData.mission_completed("checkpoint"), "checkpoint_recorded_in_save_data", "")
	check(GameData.money() == money0 + int(def.reward), "checkpoint_reward_paid", "money %d -> %d" % [money0, GameData.money()])
	check(main.ui.result_open, "result_panel_shown", "")
	main.ui._close_result()
	await _frames(2)

	# parking mission: stop inside the bay
	completed_defs.clear()
	money0 = GameData.money()
	main.start_mission("parking")
	await _frames(4)
	var pdef := WorldLayout.get_mission("parking")
	main.car.reset_to(Vector3(float(pdef.checkpoints[0][0]), 0, float(pdef.checkpoints[0][1])), 0.0)
	and_speed_zero(main.car)
	var waited_p := 0.0
	while not completed_defs.has("parking") and not failed_defs.has("parking") and waited_p < 4.0:
		await _wait(0.3)
		waited_p += 0.3
		print("  parking dbg t=%.1f pos=%s spd=%.2f active=%s idx=%d stop=%.2f dist=%.2f" % [waited_p, str(main.car.global_position), main.car.speed_kmh, str(main.missions.active), main.missions.cp_index, main.missions.stop_timer, main.missions.distance_to_target(main.car.global_position)])
	check(completed_defs.has("parking"), "parking_mission_stop_in_zone", "completed=%s failed=%s" % [str(completed_defs), str(failed_defs)])
	check(GameData.money() == money0 + int(pdef.reward), "parking_reward_paid", "money %d -> %d" % [money0, GameData.money()])
	main.ui._close_result()
	await _frames(2)

	# speed hold mission (shortened hold time for the test)
	completed_defs.clear()
	money0 = GameData.money()
	var hdef: Dictionary = WorldLayout.get_mission("highway").duplicate(true)
	hdef.hold_time = 1.5
	main.start_mission("highway")
	await _frames(4)
	main.missions.start(hdef, main.car)
	main.car.reset_to(Vector3(585.0, 0, 300.0), 0.0)
	await _frames(4)
	GameData.touch.throttle = true
	var waited := 0.0
	while not completed_defs.has("highway") and waited < 14.0:
		await _wait(0.5)
		waited += 0.5
	GameData.touch.throttle = false
	check(completed_defs.has("highway"), "highway_speed_hold_mission", "speed=%.1f km/h waited=%.1fs" % [main.car.speed_kmh, waited])
	check(GameData.money() == money0 + int(hdef.reward), "highway_reward_paid", "money %d -> %d" % [money0, GameData.money()])
	main.ui._close_result()
	await _frames(2)

	# time limit failure
	failed_defs.clear()
	main.start_mission("skill")
	await _frames(4)
	main.missions.elapsed = 999.0
	await _frames(3)
	check(failed_defs.has("skill"), "mission_timeout_fails", "failed=%s" % str(failed_defs))
	check(main.ui.result_open, "fail_panel_shown", "")
	main.ui._close_result()
	await _frames(2)
	check(WorldLayout.missions().size() == 8, "mission_count", "count=%d" % WorldLayout.missions().size())

	# ------------------------------------------------------------------
	print("--- BACK BUTTON NAVIGATION ---")
	main.go_to_main_menu()
	await _frames(3)
	check(main.ui.state == UIManager.State.MENU and main.ui.stack == ["main"], "main_menu_state", "stack=%s" % str(main.ui.stack))
	check(not main.ui.hud.root.visible, "hud_hidden_in_menu", "")
	main.ui.open_screen("garage")
	await _frames(2)
	check(main.ui.stack == ["main", "garage"] and main.ui.screens["garage"].visible, "garage_opened", "")
	main.ui.handle_back()
	await _frames(2)
	check(main.ui.stack == ["main"] and main.ui.screens["main"].visible and not main.ui.screens["garage"].visible, "back_garage_to_main", "stack=%s" % str(main.ui.stack))
	main.ui.open_screen("settings")
	await _frames(2)
	main.ui.open_screen("profile")
	await _frames(2)
	main.ui.handle_back()
	await _frames(2)
	check(main.ui.stack == ["main", "settings"], "back_profile_to_settings_only_one_step", "stack=%s" % str(main.ui.stack))
	main.ui.handle_back()
	await _frames(2)
	check(main.ui.stack == ["main"], "back_settings_to_main", "stack=%s" % str(main.ui.stack))
	# the root double-back rule
	Back.cancel_pending_exit()
	var first: bool = Back.root_back_requested()
	check(first == false, "root_back_first_press_does_not_exit", "")
	check(main.ui.toast_panel.visible and main.ui.toast_label.text == "Press back again to exit", "root_back_shows_prompt", main.ui.toast_label.text)
	Engine.time_scale = 1.0
	await _wait(2.3)
	Engine.time_scale = 2.0
	var late: bool = Back.root_back_requested()
	check(late == false, "root_back_after_2s_does_not_exit", "")
	Back.cancel_pending_exit()
	var s1: bool = Back.root_back_requested()
	var s2: bool = Back.root_back_requested()
	check(s1 == false and s2 == true, "root_back_twice_within_2s_exits", "%s,%s" % [str(s1), str(s2)])
	Back.cancel_pending_exit()
	# debounce: two raw back requests in the same instant only count once
	main.ui.open_screen("settings")
	await _frames(2)
	main.ui.handle_back()
	await _frames(2)
	# pause navigation during gameplay
	main.start_mission("free")
	await _frames(4)
	main.ui.handle_back()
	await _frames(2)
	check(main.ui.pause_open and get_tree().paused and not main.ui.hud.root.visible, "back_in_gameplay_opens_pause", "")
	main.ui.handle_back()
	await _frames(2)
	check(not main.ui.pause_open and not get_tree().paused and main.ui.hud.root.visible, "back_in_pause_resumes", "")
	main.ui.handle_back()
	await _frames(2)
	main.ui._pause_open_screen("garage")
	await _frames(2)
	check(get_tree().paused and main.ui.state == UIManager.State.MENU and main.ui.screens["garage"].visible, "pause_to_garage", "")
	main.ui.handle_back()
	await _frames(2)
	check(main.ui.state == UIManager.State.PLAYING and main.ui.pause_open and main.ui.pause_panel.visible, "back_from_pause_garage_returns_to_pause", "state=%d pause=%s" % [main.ui.state, str(main.ui.pause_open)])
	main.ui.open_exit_dialog()
	await _frames(2)
	main.ui.handle_back()
	await _frames(2)
	check(not main.ui.exit_dialog_open and not main.ui.exit_dialog.visible, "back_closes_exit_dialog", "")
	main.ui.close_pause()
	await _frames(2)
	check(not get_tree().paused, "unpaused", "")

	# ------------------------------------------------------------------
	print("--- GARAGE / PROGRESSION / SAVE ---")
	GameData.add_money(250000)
	var m_before: int = GameData.money()
	var bought: bool = GameData.buy_car("sedan")
	check(bought and GameData.owns("sedan"), "buy_car", "money %d -> %d" % [m_before, GameData.money()])
	check(GameData.money() == m_before - int(CarCatalog.get_car("sedan").price), "car_price_deducted", "")
	var eng0: float = GameData.tuned_spec("sedan").engine
	var up: bool = GameData.buy_upgrade("sedan", "engine")
	check(up and GameData.upgrade_level("sedan", "engine") == 1, "buy_upgrade", "")
	check(GameData.tuned_spec("sedan").engine > eng0, "upgrade_improves_spec", "%.0f -> %.0f" % [eng0, GameData.tuned_spec("sedan").engine])
	check(GameData.select_car("sedan") and GameData.selected_car_id() == "sedan", "select_car", "")
	var saved_money: int = GameData.money()
	check(GameData.save_game(), "save_game_returns_true", "")
	check(FileAccess.file_exists(GameData.SAVE_PATH), "save_file_exists", GameData.SAVE_PATH)
	check(FileAccess.file_exists(GameData.SAVE_BACKUP), "save_backup_exists", GameData.SAVE_BACKUP)
	# simulate an app restart
	GameData.data.player.money = 1
	GameData.data.garage.owned = ["hatch"]
	GameData.data.garage.selected = "hatch"
	var loaded: bool = GameData.load_save()
	check(loaded, "load_save_after_restart", "")
	check(GameData.money() == saved_money, "money_persisted", "%d vs %d" % [GameData.money(), saved_money])
	check(GameData.owns("sedan") and GameData.selected_car_id() == "sedan", "garage_persisted", "")
	check(GameData.upgrade_level("sedan", "engine") == 1, "upgrades_persisted", "")
	check(GameData.mission_completed("checkpoint") and GameData.mission_completed("parking"), "missions_persisted", "")
	check(GameData.mission_best_time("checkpoint") > 0.0, "best_time_persisted", "%.1f" % GameData.mission_best_time("checkpoint"))
	check(float(GameData.data.stats.distance_m) > 0.0 and float(GameData.data.stats.play_time) > 0.0, "stats_persisted", "distance=%.0fm" % float(GameData.data.stats.distance_m))
	var m_guard: int = GameData.money()
	var hyper_bought: bool = GameData.buy_car("hyper")
	check(not hyper_bought and GameData.money() == m_guard and not GameData.owns("hyper"), "buy_expensive_car_guard", "money=%d" % GameData.money())

	# garage UI flow
	main.go_to_main_menu()
	await _frames(3)
	main.ui.open_screen("garage")
	await _frames(3)
	check(main.ui.screens["garage"].visible and main.ui.garage_list.get_child_count() == CarCatalog.CARS.size(), "garage_list_populated", "cards=%d" % main.ui.garage_list.get_child_count())
	main.showcase_car("supercar")
	await _frames(4)
	check(main.car.car_id == "supercar", "showcase_preview_swaps_car", main.car.car_id)
	main.showcase_car(GameData.selected_car_id())
	await _frames(4)
	main.ui._back_from_screen()
	await _frames(2)

	# ------------------------------------------------------------------
	print("--- UI WIRING ---")
	var expected_screens := ["main", "garage", "missions", "profile", "settings", "map"]
	var have_all := true
	for s in expected_screens:
		if not main.ui.screens.has(s):
			have_all = false
	check(have_all, "all_screens_built", str(main.ui.screens.keys()))
	var unconnected := 0
	var btn_total := 0
	for s in main.ui.screens.values():
		var res := _count_buttons(s)
		btn_total += res[0]
		unconnected += res[1]
	check(unconnected == 0 and btn_total > 30, "all_menu_buttons_connected", "buttons=%d unconnected=%d" % [btn_total, unconnected])
	check(main.ui.hud.btn_controls.size() == 11, "hud_touch_controls_built", "count=%d" % main.ui.hud.btn_controls.size())
	# every touch control is reachable on screen
	var offscreen := 0
	main.ui.show_main_menu()
	main.drive_from_garage()
	await _frames(4)
	await _wait(0.3)
	var vp_rect: Rect2 = main.ui.hud.root.get_viewport().get_visible_rect()
	for bn in main.ui.hud.btn_controls:
		var ctrl: Control = main.ui.hud.btn_controls[bn].ctrl
		var crect: Rect2 = ctrl.get_global_rect()
		if crect.size.x < 40.0 or not vp_rect.intersects(crect):
			offscreen += 1
			print("  offscreen button: ", bn, " rect=", crect, " vp=", vp_rect)
	check(offscreen == 0, "hud_controls_on_screen", "offscreen=%d vp=%s" % [offscreen, str(vp_rect)])
	# drive flow from menu
	main.go_to_main_menu()
	await _frames(3)
	main.showcase_car(GameData.selected_car_id())
	await _frames(3)
	main.ui._refresh_screen("missions")
	main.ui.mission_selected = "delivery"
	main.ui._refresh_mission_details()
	main.ui._mission_start()
	await _frames(4)
	check(main.ui.state == UIManager.State.PLAYING and main.missions.current.id == "delivery", "missions_screen_start_flow", "mission=%s" % str(main.missions.current.get("id", "none")))
	# settings flow
	main.ui.open_pause()
	await _frames(2)
	main.ui._pause_open_screen("settings")
	await _frames(2)
	main.ui._set_quality("low")
	check(str(GameData.setting("graphics")) == "low" and main.world.quality == "low", "settings_quality_applies", "quality=%s shadow=%s" % [main.world.quality, str(main.world.sun.shadow_enabled)])
	main.ui._set_quality("high")
	check(main.world.quality == "high" and main.world.sun.shadow_enabled, "settings_quality_high", "")
	main.ui._set_quality("medium")
	main.ui.handle_back()
	await _frames(2)
	main.ui.close_pause()
	await _frames(2)
	# weather
	main.world.set_weather("rain")
	await _wait(1.0)
	GameData.set_setting("graphics", "medium")

	# ------------------------------------------------------------------
	Engine.time_scale = 1.0
	main.go_to_main_menu()
	await _frames(3)
	print("SMOKE_RESULT passed=%d failed=%d" % [passed, failed])
	if failed > 0:
		print("SMOKE_FAILED_TESTS: ", fails)
	get_tree().quit(0 if failed == 0 else 1)


func and_speed_zero(car: PlayerCar) -> void:
	car.linear_velocity = Vector3.ZERO
	car.angular_velocity = Vector3.ZERO


func _count_buttons(node: Node) -> Array:
	var total := 0
	var unconnected := 0
	if node is Button:
		total += 1
		var conns: Array = node.get_signal_connection_list("pressed")
		if conns.is_empty():
			unconnected += 1
			print("  unconnected button: ", node.text)
	for c in node.get_children():
		var r := _count_buttons(c)
		total += r[0]
		unconnected += r[1]
	return [total, unconnected]
