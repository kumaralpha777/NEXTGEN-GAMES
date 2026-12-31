extends RefCounted
## Carriage interiors 0-4: Passenger, Sleeping, Restroom, Dining, Kitchen.
## Each builder receives the TrainWorld (w) and uses its helpers.


func build(w) -> void:
	_car0(w)
	_car1(w)
	_car2(w)
	_car3(w)
	_car4(w)


func _bench(w, pos: Vector3, rot_y: float) -> void:
	var root := Node3D.new()
	root.position = pos
	root.rotation.y = rot_y
	w.prop_root.add_child(root)
	w.add_box(Vector3(0, 0.26, 0.0), Vector3(1.5, 0.42, 0.58), w.mats["fabric"], true, root)
	w.add_box(Vector3(0, 0.82, 0.27), Vector3(1.5, 0.72, 0.14), w.mats["fabric"], false, root)
	w.add_box(Vector3(0, 0.49, 0.0), Vector3(1.56, 0.06, 0.62), w.mats["wood"], false, root)
	w.add_box(Vector3(0, 1.2, 0.29), Vector3(1.56, 0.06, 0.16), w.mats["wood"], false, root)
	for sx in [-0.74, 0.74]:
		w.add_box(Vector3(sx, 0.64, 0.03), Vector3(0.06, 0.34, 0.62), w.mats["wood"], false, root)


# ------------------------------------------------------------ 0: PASSENGER CAR
func _car0(w) -> void:
	w.shell(0, "carpet", "wall_panel", "ceiling")
	for z in [-2.0, -4.6, -7.2, -9.8]:
		w.window(-1.0, z)
		w.window(1.0, z)
	w.add_lamp(0, Vector3(0, 2.58, -3.2), Color(1.0, 0.82, 0.62), 1.3, 8.0, 0.12)
	w.add_lamp(0, Vector3(0, 2.58, -9.0), Color(1.0, 0.8, 0.6), 1.1, 8.0, 0.55, "bulb_dim")
	for z in [-1.6, -4.2, -6.8, -9.4]:
		_bench(w, Vector3(-1.24, 0, z), -PI * 0.5)
		_bench(w, Vector3(1.24, 0, z), PI * 0.5)
	# overhead luggage racks
	for sx in [-1.0, 1.0]:
		w.add_box(Vector3(sx * 1.38, 2.02, -6.0), Vector3(0.42, 0.05, 9.6), w.mats["wood"])
		w.add_box(Vector3(sx * 1.52, 2.12, -6.0), Vector3(0.03, 0.03, 9.6), w.mats["brass_dark"])
		for k in 4:
			w.add_box(Vector3(sx * 1.45, 2.22, -1.8 - k * 2.6), Vector3(0.3, 0.03, 0.03), w.mats["brass_dark"])
	w.pickup("p_ticket", "ticket", Vector3(1.2, 0.62, -4.2), "ticket", 0.3)
	w.pickup("p_wake", "note_wake", Vector3(-1.2, 0.62, -6.8), "note", -0.2)
	w.pickup("p_battery1", "battery", Vector3(-1.3, 2.06, -9.4), "battery")
	if not GameData.has_flag("f1_code"):
		var sx := -1.02
		var sz := -10.9
		w.add_box(Vector3(sx, 0.22, sz), Vector3(0.74, 0.44, 0.5), w.mats["wood"], true)
		w.add_box(Vector3(sx, 0.45, sz), Vector3(0.76, 0.03, 0.52), w.mats["brass_dark"])
		for ox in [-0.2, 0.2]:
			w.add_box(Vector3(sx + ox, 0.45, sz), Vector3(0.07, 0.035, 0.54), w.mats["gold"])
		w.add_box(Vector3(sx, 0.5, sz + 0.26), Vector3(0.2, 0.06, 0.04), w.mats["gold"])
		for k in 4:
			w.add_sphere(Vector3(sx - 0.105 + k * 0.07, 0.46, sz - 0.26), 0.022, w.mats["gold"], null, -1.0, 6)
		w.make_interactable("suitcase", Vector3(sx, 0.28, sz), Vector3(0.8, 0.56, 0.6),
			"Locked Suitcase - 4-digit lock", func(_p): w.game.open_puzzle("suitcase"))
		w.label3d(Vector3(sx, 0.62, sz - 0.2), "EST. YEAR", 20, Color(0.88, 0.72, 0.4), 0.0, "title_reg")
	w.poster("poster_rule", 1.0, -5.9, 1.68)
	w.poster("poster_line", -1.0, -5.9, 1.68)
	w.label3d(Vector3(1.57, 1.95, -10.6), "NIGHTMARE LINE - EST. 1913", 30, Color(0.92, 0.76, 0.42), -PI * 0.5, "title_reg")
	w.label3d(Vector3(1.57, 1.95, -0.8), "ASHGROVE - WREN'S HOLLOW", 26, Color(0.92, 0.76, 0.42), -PI * 0.5, "title_reg")
	w.label3d(Vector3(-1.57, 1.95, -10.6), "NIGHTMARE LINE - EST. 1913", 30, Color(0.92, 0.76, 0.42), PI * 0.5, "title_reg")
	w.hiding_cupboard(-1.0, -11.05, "Cupboard")


# ------------------------------------------------------------- 1: SLEEPING CAR
func _berth(w, number: int, z: float, symbol: String) -> void:
	var x := -1.1
	for sz in [-0.95, 0.95]:
		w.add_box(Vector3(x - 0.43, 1.08, z + sz), Vector3(0.07, 2.16, 0.07), w.mats["wood"])
	w.add_box(Vector3(x, 0.46, z), Vector3(0.86, 0.14, 1.86), w.mats["linen"], false)
	w.add_box(Vector3(x, 1.5, z), Vector3(0.86, 0.14, 1.86), w.mats["linen"], false)
	w.add_box(Vector3(x - 0.2, 0.6, z + 0.62), Vector3(0.4, 0.12, 0.34), w.mats["pale"], false)
	w.add_box(Vector3(x, 1.6, z - 0.3), Vector3(0.84, 0.08, 1.2), w.mats["red_cloth"], false)
	w.add_box(Vector3(x - 0.02, 1.01, z), Vector3(0.9, 0.06, 1.9), w.mats["wood"], false)
	w.add_box(Vector3(x - 0.02, 0.14, z), Vector3(0.9, 0.12, 1.9), w.mats["wood"], false)
	w.add_box(Vector3(-0.63, 1.05, z + 0.45), Vector3(0.03, 0.95, 0.8), w.mats["curtain"], false)
	w.add_box(Vector3(-0.63, 1.72, z + 0.58), Vector3(0.03, 0.4, 0.55), w.mats["curtain"], false)
	w._solid(Vector3(x - 0.06, 0.95, z), Vector3(1.0, 1.9, 1.95))
	w.label3d(Vector3(-0.84, 2.1, z), "BERTH %d\n%s" % [number, symbol], 26, Color(0.9, 0.78, 0.5), PI * 0.5, "title")


func _car1(w) -> void:
	w.shell(1, "carpet", "wall_cream", "ceiling")
	for z in [-16.4, -19.0, -21.6, -24.2]:
		w.window(1.0, z)
	w.add_lamp(1, Vector3(0, 2.58, -17.2), Color(1.0, 0.8, 0.6), 1.0, 7.5, 0.22)
	w.add_lamp(1, Vector3(0, 2.58, -23.2), Color(1.0, 0.78, 0.55), 0.62, 7.0, 0.55, "bulb_dim")
	var symbols := ["EYE", "BELL", "MOON", "CROW"]
	for k in 4:
		_berth(w, k + 1, -16.3 - k * 2.2, symbols[k])
	w.pickup("p_manifest", "note_manifest", Vector3(-1.0, 0.62, -20.7), "note", 0.25)
	w.pickup("p_photo", "photo", Vector3(-1.02, 0.64, -16.9), "photo", 0.15)
	# strongbox table (right side)
	var sx := 1.12
	var sz := -20.7
	w.add_box(Vector3(sx, 0.84, sz), Vector3(0.72, 0.07, 0.95), w.mats["wood"], false)
	w.add_box(Vector3(sx, 0.4, sz), Vector3(0.12, 0.8, 0.12), w.mats["wood"], true)
	w._solid(Vector3(sx, 0.42, sz), Vector3(0.72, 0.84, 0.95))
	if not GameData.has_flag("f2_strongbox"):
		w.add_box(Vector3(sx, 1.06, sz), Vector3(0.52, 0.36, 0.44), w.mats["metal"])
		w.add_box(Vector3(sx, 1.25, sz), Vector3(0.54, 0.04, 0.46), w.mats["brass_dark"])
		for ox in [-0.13, 0.13]:
			w.add_box(Vector3(sx + ox, 1.06, sz - 0.23), Vector3(0.07, 0.38, 0.03), w.mats["gold"])
		for k in 4:
			w.add_cyl(Vector3(sx - 0.16 + k * 0.107, 1.06, sz - 0.235), 0.035, 0.035, 0.03, w.mats["gold"], null, Vector3(PI * 0.5, 0, 0), 8)
		w.make_interactable("strongbox", Vector3(sx, 1.08, sz), Vector3(0.66, 0.56, 0.6),
			"Strongbox - 4 symbol buttons", func(_p): w.game.open_puzzle("strongbox"))
	else:
		w.add_box(Vector3(sx, 1.02, sz), Vector3(0.52, 0.28, 0.44), w.mats["metal"])
		w.add_box(Vector3(sx, 1.2, sz + 0.2), Vector3(0.52, 0.3, 0.04), w.mats["metal"], false, null, Vector3(-0.5, 0, 0))
	# fuse box F-3 on the right wall
	var powered: bool = GameData.has_flag("f2_power")
	w.add_box(Vector3(1.53, 1.48, -16.6), Vector3(0.1, 0.6, 0.44), w.mats["metal"])
	w.add_box(Vector3(1.47, 1.48, -16.6), Vector3(0.03, 0.48, 0.34), w.mats["brass_dark"])
	w.add_sphere(Vector3(1.45, 1.68, -16.5), 0.034, w.mats["bulb_cold" if powered else "bulb_red"], null, -1.0, 6)
	w.label3d(Vector3(1.46, 1.36, -16.6), "F-3", 30, Color(0.88, 0.72, 0.4), -PI * 0.5, "title")
	if not powered:
		w.make_interactable("fusebox", Vector3(1.45, 1.48, -16.6), Vector3(0.4, 0.7, 0.56),
			"Fuse Box F-3 - empty socket", func(_p): w.game.use_fuse_box())
	w.poster("poster_passengers", 1.0, -23.0, 1.72)
	w.light_switch(1, Vector3(1.57, 1.3, -14.9), -PI * 0.5)
	w.hiding_cupboard(-1.0, -24.9, "Cupboard")
	w.label3d(Vector3(1.57, 2.15, -14.7), "SLEEPING CAR", 28, Color(0.88, 0.72, 0.4), -PI * 0.5, "title_reg")


# -------------------------------------------------------------- 2: RESTROOM
func _stall(w, side: float, z: float, hiding: bool, with_toilet: bool = true) -> void:
	var m: Material = w.mats["metal"] as Material
	for dz in [-0.72, 0.72]:
		w.add_box(Vector3(side * 1.07, 1.08, z + dz), Vector3(1.06, 2.14, 0.06), m, true)
	if hiding:
		var spot := HidingSpot.new()
		spot.id = "hide_stall_%d" % int(-z * 10.0)
		spot.name = "Hide_" + spot.id
		spot.spot_name = "Stall"
		spot.game = w.game
		spot.position = Vector3(side * 0.5, 1.1, z)
		spot.hide_pos = Vector3(side * 1.05, 0.02, z)
		spot.exit_pos = Vector3(side * 0.2, 0.02, z)
		spot.exit_yaw = -side * PI * 0.5
		spot.look_yaw = -side * PI * 0.5
		spot.eye_height = 1.38
		var cs := CollisionShape3D.new()
		var sh := BoxShape3D.new()
		sh.size = Vector3(0.56, 1.8, 1.3)
		cs.shape = sh
		spot.add_child(cs)
		w.prop_root.add_child(spot)
		w.hiding_spots.append(spot)
		w.add_box(Vector3(side * 0.56, 1.3, z + 0.5), Vector3(0.05, 1.5, 0.4), w.mats["door"], false)
	else:
		w.add_box(Vector3(side * 0.56, 1.08, z), Vector3(0.05, 2.05, 1.36), w.mats["door"], true)
		w.add_sphere(Vector3(side * 0.52, 1.05, z - 0.45), 0.035, w.mats["gold"], null, -1.0, 6)
	if with_toilet:
		w.add_cyl(Vector3(side * 1.28, 0.24, z + 0.25), 0.2, 0.16, 0.46, w.mats["pale"], null, Vector3.ZERO, 10)
		w.add_box(Vector3(side * 1.42, 0.62, z + 0.25), Vector3(0.22, 0.5, 0.5), w.mats["pale"], true)


func _car2(w) -> void:
	w.shell(2, "wall_tile", "wall_tile", "ceiling")
	# sink counter and mirrors on the right wall
	w.add_box(Vector3(1.3, 0.88, -31.4), Vector3(0.56, 0.1, 4.2), w.mats["pale"])
	w._solid(Vector3(1.3, 0.46, -31.4), Vector3(0.56, 0.92, 4.2))
	for z in [-29.8, -31.4, -33.0]:
		w.add_cyl(Vector3(1.3, 0.95, z), 0.19, 0.15, 0.08, w.mats["glass"], null, Vector3.ZERO, 12)
		w.add_cyl(Vector3(1.5, 1.06, z), 0.02, 0.02, 0.16, w.mats["steel"], null, Vector3.ZERO, 6)
		w.add_box(Vector3(1.48, 1.13, z), Vector3(0.12, 0.025, 0.025), w.mats["steel"])
		w.add_quad(Vector3(1.565, 1.62, z), Vector2(0.5, 0.66), w.mats["glass"], Vector3(0, -PI * 0.5, 0))
		w.add_box(Vector3(1.575, 1.97, z), Vector3(0.04, 0.05, 0.6), w.mats["gold"])
		w.add_box(Vector3(1.575, 1.27, z), Vector3(0.04, 0.05, 0.6), w.mats["gold"])
		for dz in [-0.38, 0.38]:
			w.add_box(Vector3(1.575, 1.62, z + dz), Vector3(0.04, 0.72, 0.04), w.mats["gold"])
	w.add_lamp(2, Vector3(0.9, 2.52, -31.0), Color(0.85, 0.93, 1.0), 0.72, 6.0, 0.5, "bulb_cold", false)
	w.add_box(Vector3(0.9, 2.63, -31.0), Vector3(1.5, 0.05, 0.14), w.mats["bulb_cold"])
	w.add_lamp(2, Vector3(-0.4, 2.5, -37.0), Color(0.62, 0.8, 0.7), 0.32, 5.0, 0.8, "bulb_dim", false)
	_stall(w, -1.0, -35.9, true, true)
	_stall(w, -1.0, -38.1, false, true)
	_stall(w, 1.0, -37.2, false, true)
	# tiled partition wall
	w.add_box(Vector3(0, 1.3, -34.6), Vector3(3.2, 2.6, 0.08), w.mats["wall_tile"], false)
	w.add_box(Vector3(0, 1.05, -34.6), Vector3(0.7, 2.1, 0.1), w.mats["wood"], true)
	w.add_sphere(Vector3(0.26, 1.02, -34.53), 0.04, w.mats["gold"], null, -1.0, 6)
	w.pickup("p_diary", "note_diary", Vector3(1.25, 0.96, -33.0), "note", 0.4)
	w.pickup("p_medkit1", "medkit", Vector3(1.25, 0.96, -29.8), "medkit", 0.1)
	w.pickup("p_battery2", "battery", Vector3(1.28, 0.48, -37.2), "battery")
	w.window(-1.0, -31.8, 0.9, 0.55, 1.95)
	w.label3d(Vector3(1.57, 2.2, -28.9), "RESTROOM", 26, Color(0.88, 0.72, 0.4), -PI * 0.5, "title_reg")
	w.label3d(Vector3(-1.57, 2.2, -28.9), "RESTROOM", 26, Color(0.88, 0.72, 0.4), PI * 0.5, "title_reg")


# --------------------------------------------------------------- 3: DINING CAR
func _chandelier(w, pos: Vector3) -> void:
	w.add_cyl(pos + Vector3(0, 0.06, 0), 0.48, 0.48, 0.05, w.mats["brass_dark"])
	w.add_cyl(pos + Vector3(0, 0.2, 0), 0.02, 0.02, 0.3, w.mats["brass_dark"])
	for k in 4:
		var a := k * PI * 0.5 + 0.4
		w.add_sphere(pos + Vector3(cos(a) * 0.42, 0.03, sin(a) * 0.42), 0.055, w.mats["bulb_warm"], null, -1.0, 6)


func _dining_table(w, x: float, z: float, settings: int = 2) -> void:
	w.add_cyl(Vector3(x, 0.78, z), 0.45, 0.45, 0.05, w.mats["wood"], null, Vector3.ZERO, 14)
	w.add_cyl(Vector3(x, 0.78, z), 0.47, 0.5, 0.03, w.mats["linen"], null, Vector3.ZERO, 14)
	w.add_cyl(Vector3(x, 0.5, z), 0.46, 0.5, 0.52, w.mats["linen"], null, Vector3.ZERO, 14)
	w.add_cyl(Vector3(x, 0.13, z), 0.07, 0.11, 0.26, w.mats["wood"], null, Vector3.ZERO, 10)
	w.add_cyl(Vector3(x, 0.025, z), 0.28, 0.3, 0.05, w.mats["wood"], null, Vector3.ZERO, 12)
	w._solid(Vector3(x, 0.42, z), Vector3(0.84, 0.84, 0.84))
	for k in settings:
		var dz := -0.2 + k * 0.4
		w.add_cyl(Vector3(x, 0.81, z + dz), 0.115, 0.1, 0.02, w.mats["pale"], null, Vector3.ZERO, 10)
		w.add_cyl(Vector3(x + 0.26, 0.86, z + dz), 0.03, 0.025, 0.1, w.mats["glass"], null, Vector3.ZERO, 8)
	w.add_cyl(Vector3(x, 0.88, z), 0.022, 0.03, 0.14, w.mats["wax"], null, Vector3.ZERO, 8)
	w.add_sphere(Vector3(x, 0.97, z), 0.026, w.mats["bulb_warm"], null, -1.0, 6)
	for dz in [-0.63, 0.63]:
		w.add_cyl(Vector3(x, 0.46, z + dz), 0.17, 0.17, 0.05, w.mats["wood"], null, Vector3.ZERO, 10)
		w.add_cyl(Vector3(x, 0.23, z + dz), 0.045, 0.05, 0.44, w.mats["wood"], null, Vector3.ZERO, 8)


func _car3(w) -> void:
	w.shell(3, "wood_floor", "wall_panel", "ceiling")
	for z in [-44.8, -48.2, -51.6]:
		w.window(-1.0, z)
		w.window(1.0, z)
	w.add_lamp(3, Vector3(0, 2.48, -45.4), Color(1.0, 0.8, 0.58), 1.0, 8.0, 0.15)
	w.add_lamp(3, Vector3(0, 2.48, -50.4), Color(1.0, 0.78, 0.55), 0.78, 7.5, 0.45, "bulb_dim")
	_chandelier(w, Vector3(0, 2.42, -45.4))
	_chandelier(w, Vector3(0, 2.42, -50.4))
	for z in [-44.4, -47.0, -49.6, -52.0]:
		_dining_table(w, 1.05, z)
		_dining_table(w, -1.05, z)
	# cash register on a sideboard (left wall, front)
	w.add_box(Vector3(-1.3, 0.5, -43.2), Vector3(0.5, 1.0, 1.0), w.mats["wood"], true)
	w.add_box(Vector3(-1.3, 1.02, -43.2), Vector3(0.56, 0.05, 1.06), w.mats["brass_dark"])
	var paid: bool = GameData.has_flag("f3_register")
	w.add_box(Vector3(-1.28, 1.22, -43.2), Vector3(0.42, 0.34, 0.42), w.mats["brass_dark"])
	w.add_box(Vector3(-1.06, 1.16, -43.2), Vector3(0.02, 0.2, 0.34), w.mats["gold"])
	for k in 3:
		for j in 3:
			w.add_box(Vector3(-1.02 if paid else -1.065, 1.34 - j * 0.05, -43.33 + k * 0.13), Vector3(0.03, 0.03, 0.06), w.mats["pale"])
	if paid:
		w.add_box(Vector3(-1.05, 1.08, -43.2), Vector3(0.28, 0.04, 0.34), w.mats["wood"])
		w.label3d(Vector3(-1.04, 1.0, -43.2), "EMPTY", 22, Color(0.8, 0.7, 0.5), PI * 0.5, "title_reg")
	else:
		w.make_interactable("register", Vector3(-1.22, 1.25, -43.2), Vector3(0.6, 0.6, 0.62),
			"Cash Register - 3-digit code", func(_p): w.game.open_puzzle("register"))
	# wall clock frozen at 11:40
	w.add_cyl(Vector3(-1.56, 2.05, -46.5), 0.27, 0.27, 0.05, w.mats["brass_dark"], null, Vector3(0, 0, PI * 0.5), 16)
	w.add_cyl(Vector3(-1.52, 2.05, -46.5), 0.22, 0.22, 0.03, w.mats["pale"], null, Vector3(0, 0, PI * 0.5), 16)
	w.label3d(Vector3(-1.49, 2.05, -46.5), "11:40", 44, Color(0.12, 0.08, 0.06), PI * 0.5, "title")
	w.pickup("p_menu", "note_menu", Vector3(1.2, 0.9, -44.3), "note", 0.3)
	w.pickup("p_chef", "note_chef", Vector3(-1.25, 0.9, -49.5), "note", -0.25)
	w.pickup("p_lantern", "lantern", Vector3(1.05, 0.06, -52.0), "lantern", 0.4)
	w.poster("poster_rule", 1.0, -43.1, 1.78)
	w.light_switch(3, Vector3(1.57, 1.3, -42.9), -PI * 0.5)
	# hiding under the table
	var spot := HidingSpot.new()
	spot.id = "hide_table_dining"
	spot.name = "Hide_table_dining"
	spot.spot_name = "Table"
	spot.game = w.game
	spot.position = Vector3(-1.05, 0.45, -47.0)
	spot.hide_pos = Vector3(-1.05, 0.02, -47.0)
	spot.exit_pos = Vector3(-0.22, 0.02, -47.0)
	spot.exit_yaw = -PI * 0.5
	spot.look_yaw = -PI * 0.5
	spot.eye_height = 0.62
	spot.prompt = "Hide under the table"
	var cs := CollisionShape3D.new()
	var sh := BoxShape3D.new()
	sh.size = Vector3(0.9, 0.9, 0.9)
	cs.shape = sh
	spot.add_child(cs)
	w.prop_root.add_child(spot)
	w.hiding_spots.append(spot)
	w.label3d(Vector3(1.57, 1.95, -42.8), "DINING CAR", 28, Color(0.88, 0.72, 0.4), -PI * 0.5, "title_reg")


# ---------------------------------------------------------------- 4: KITCHEN
func _car4(w) -> void:
	w.shell(4, "metal", "wall_tile", "ceiling")
	# left counter run
	w.add_box(Vector3(-1.28, 0.45, -59.7), Vector3(0.6, 0.9, 6.6), w.mats["steel"], true)
	w.add_box(Vector3(-1.25, 0.93, -59.7), Vector3(0.7, 0.06, 6.8), w.mats["pale"])
	# stove
	w.add_box(Vector3(-1.27, 0.46, -60.4), Vector3(0.64, 0.92, 1.25), w.mats["dark"], true)
	w.add_box(Vector3(-1.25, 0.94, -60.4), Vector3(0.66, 0.04, 1.25), w.mats["metal"])
	for dz in [-0.28, 0.28]:
		w.add_cyl(Vector3(-1.25, 0.965, -60.4 + dz), 0.17, 0.17, 0.02, w.mats["ember"], null, Vector3.ZERO, 12)
	w.add_cyl(Vector3(-1.25, 1.12, -60.68), 0.17, 0.18, 0.26, w.mats["steel"], null, Vector3.ZERO, 12)
	w.add_cyl(Vector3(-1.25, 1.26, -60.68), 0.19, 0.19, 0.03, w.mats["steel"], null, Vector3.ZERO, 12)
	w.add_cyl(Vector3(-1.25, 1.05, -60.1), 0.14, 0.15, 0.16, w.mats["rust"], null, Vector3.ZERO, 12)
	w.add_box(Vector3(-1.25, 2.42, -60.4), Vector3(0.72, 0.36, 1.45), w.mats["steel"])
	w.add_box(Vector3(-1.15, 2.6, -60.4), Vector3(0.16, 0.16, 1.5), w.mats["metal"])
	# live cable hazard on the counter edge (off after chapter 3)
	if not GameData.has_flag("f3_storage"):
		w.add_box(Vector3(-0.98, 0.97, -58.5), Vector3(0.05, 0.03, 0.9), w.mats["black"], false, null, Vector3(0, 0.25, 0))
		w.add_sphere(Vector3(-0.93, 1.0, -58.25), 0.04, w.mats["ember"], null, -1.0, 6)
		w.hazards.append({"pos": Vector3(-0.95, 0.95, -58.35), "radius": 0.5, "damage": 12.0, "active": true, "name": "A live cable spits sparks by the stove."})
	# prep table (right)
	w.add_box(Vector3(1.12, 0.9, -58.2), Vector3(0.78, 0.06, 1.7), w.mats["steel"])
	w._solid(Vector3(1.12, 0.46, -58.2), Vector3(0.78, 0.92, 1.7))
	for dz in [-0.72, 0.72]:
		w.add_box(Vector3(1.12, 0.45, -58.2 + dz), Vector3(0.66, 0.86, 0.07), w.mats["metal"])
	# sink unit
	w.add_box(Vector3(1.25, 0.45, -61.0), Vector3(0.62, 0.9, 1.4), w.mats["steel"], true)
	w.add_box(Vector3(1.25, 0.91, -61.0), Vector3(0.58, 0.04, 1.32), w.mats["glass"])
	w.add_cyl(Vector3(1.48, 1.08, -61.0), 0.025, 0.025, 0.34, w.mats["steel"], null, Vector3.ZERO, 6)
	w.add_box(Vector3(1.38, 1.24, -61.0), Vector3(0.2, 0.03, 0.03), w.mats["steel"])
	# freezer
	w.add_box(Vector3(1.12, 1.02, -66.4), Vector3(0.86, 2.04, 1.6), w.mats["metal"], true)
	w.add_box(Vector3(0.67, 1.05, -66.85), Vector3(0.05, 0.5, 0.06), w.mats["gold"])
	w.add_box(Vector3(0.67, 1.05, -65.95), Vector3(0.05, 0.5, 0.06), w.mats["gold"])
	w.label3d(Vector3(0.685, 1.82, -66.4), "FREEZER", 26, Color(0.75, 0.85, 0.9), -PI * 0.5, "title_reg")
	# shelf left (beyond the counter) and shelf right
	for y in [1.3, 1.72]:
		w.add_box(Vector3(-1.42, y, -65.4), Vector3(0.34, 0.04, 1.7), w.mats["wood"])
		w.add_box(Vector3(1.4, y, -63.7), Vector3(0.34, 0.04, 1.7), w.mats["wood"])
	for z in [-66.1, -64.7]:
		w.add_box(Vector3(-1.52, 1.52, z), Vector3(0.06, 0.9, 0.06), w.mats["steel"])
	for z in [-64.4, -63.0]:
		w.add_box(Vector3(1.5, 1.52, z), Vector3(0.06, 0.9, 0.06), w.mats["steel"])
	w.pickup("p_gear", "gear", Vector3(-1.38, 1.32, -65.5), "gear", 0.4)
	w.pickup("p_medkit2", "medkit", Vector3(1.36, 1.32, -63.8), "medkit", 0.2)
	w.pickup("p_crowbar", "crowbar", Vector3(1.48, 1.5, -64.0), "crowbar", PI * 0.5)
	w.pickup("p_knife", "knife", Vector3(1.08, 0.94, -57.8), "knife", 0.5)
	# hanging pots
	for z in [-62.4, -62.9, -64.6]:
		w.add_cyl(Vector3(0.9, 2.15, z), 0.005, 0.005, 0.6, w.mats["steel"], null, Vector3.ZERO, 4)
		w.add_cyl(Vector3(0.9, 1.82, z), 0.12, 0.12, 0.12, w.mats["steel"], null, Vector3.ZERO, 10)
	# radio (distraction)
	w.add_box(Vector3(-1.25, 1.07, -56.9), Vector3(0.36, 0.2, 0.24), w.mats["wood"])
	w.add_box(Vector3(-1.06, 1.07, -56.9), Vector3(0.02, 0.16, 0.2), w.mats["brass_dark"])
	w.radio_led = w.add_sphere(Vector3(-1.04, 1.12, -56.95), 0.025, w.mats["dark"], null, -1.0, 6)
	if w.radio_led != null:
		var _lm := (w.mats["dark"] as StandardMaterial3D).duplicate()
		w.radio_led.material_override = _lm
	w.make_interactable("radio", Vector3(-1.2, 1.1, -56.9), Vector3(0.5, 0.4, 0.42),
		func(): return "Radio (%s)" % ("ON - noisy" if w.game.radio_on else "OFF"),
		func(_p): w.game.toggle_radio())
	w.add_lamp(4, Vector3(0, 2.58, -59.5), Color(0.82, 0.9, 1.0), 0.85, 7.0, 0.35, "bulb_cold")
	w.add_lamp(4, Vector3(-1.1, 2.24, -60.4), Color(1.0, 0.55, 0.3), 0.45, 3.6, 0.3, "bulb_dim", false)
	w.hiding_cupboard(-1.0, -66.2, "Cupboard")
	w.light_switch(4, Vector3(1.57, 1.3, -56.8), -PI * 0.5)
	w.label3d(Vector3(1.57, 2.2, -56.7), "KITCHEN", 28, Color(0.88, 0.72, 0.4), -PI * 0.5, "title_reg")
