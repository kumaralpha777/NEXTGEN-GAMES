extends RefCounted
## Carriage interiors 5-9: Storage, Engine Room, Conductor's Cabin,
## Mystery Carriage, The Last Carriage.


func build(w) -> void:
	_car5(w)
	_car6(w)
	_car7(w)
	_car8(w)
	_car9(w)


func _crate(w, x: float, z: float, size: Vector3, y_off: float = 0.0) -> void:
	var y := size.y * 0.5 + y_off
	w.add_box(Vector3(x, y, z), size, w.mats["wood"], true)
	for sx in [-1.0, 1.0]:
		w.add_box(Vector3(x + sx * (size.x * 0.5 + 0.01), y, z), Vector3(0.035, size.y, 0.07), w.mats["brass_dark"])
		w.add_box(Vector3(x + sx * (size.x * 0.5 + 0.01), y, z + size.z * 0.5 - 0.02), Vector3(0.035, size.y, 0.06), w.mats["brass_dark"])
	w.add_box(Vector3(x, y + size.y * 0.5 + 0.005, z), Vector3(size.x, 0.03, 0.08), w.mats["brass_dark"])


func _shelf(w, side: float, z: float, width: float = 1.5) -> void:
	for y in [0.5, 1.0, 1.5, 2.0]:
		w.add_box(Vector3(side * 1.4, y, z), Vector3(0.4, 0.045, width), w.mats["wood"])
	for dz in [-width * 0.5 + 0.03, width * 0.5 - 0.03]:
		w.add_box(Vector3(side * 1.56, 1.1, z + dz), Vector3(0.07, 2.2, 0.07), w.mats["rust"])
		w.add_box(Vector3(side * 1.22, 1.1, z + dz), Vector3(0.05, 2.2, 0.05), w.mats["rust"])
	w._solid(Vector3(side * 1.38, 1.05, z), Vector3(0.44, 2.1, width))


# --------------------------------------------------------------- 5: STORAGE CAR
func _car5(w) -> void:
	w.shell(5, "wood_floor", "wall_rust", "ceiling")
	w.add_lamp(5, Vector3(0, 2.58, -73.2), Color(1.0, 0.5, 0.35), 0.42, 6.5, 0.7, "bulb_dim")
	w.add_lamp(5, Vector3(0, 2.58, -79.2), Color(1.0, 0.55, 0.4), 0.38, 6.5, 0.6, "bulb_dim")
	# left side
	_shelf(w, -1.0, -71.7, 1.5)
	_crate(w, -1.15, -71.6, Vector3(0.62, 0.5, 0.7), 1.02)
	w.hiding_cupboard(-1.0, -74.2, "Cupboard")
	_shelf(w, -1.0, -76.8, 1.5)
	for k in 3:
		_crate(w, -1.15 + (k % 2) * 0.3, -79.9 - int(k / 2) * 0.5, Vector3(0.55, 0.48, 0.48), k * 0.0)
	_crate(w, -1.12, -79.9, Vector3(0.6, 0.5, 0.6), 0.98)
	# right side
	_crate(w, 1.15, -71.5, Vector3(0.66, 0.7, 0.8))
	_crate(w, 1.15, -71.5, Vector3(0.5, 0.42, 0.55), 0.71)
	_shelf(w, 1.0, -73.4, 1.4)
	_shelf(w, 1.0, -76.2, 1.4)
	# parts cabinet on the right wall
	var cz := -78.7
	w.add_box(Vector3(1.44, 1.2, cz), Vector3(0.28, 1.62, 1.15), w.mats["wood"], true)
	w.add_box(Vector3(1.29, 1.2, cz), Vector3(0.03, 1.5, 1.02), w.mats["dark"])
	var g_done: bool = GameData.has_flag("p_place_gear")
	var l_done: bool = GameData.has_flag("p_place_lantern")
	var v_done: bool = GameData.has_flag("p_place_lever")
	var slots_y := [1.72, 1.42, 1.12]
	for k in 3:
		w.add_box(Vector3(1.26, slots_y[k] - 0.09, cz), Vector3(0.16, 0.03, 0.3), w.mats["brass_dark"])
	if g_done:
		w.add_cyl(Vector3(1.22, 1.75, cz - 0.3), 0.09, 0.09, 0.05, w.mats["gold"], null, Vector3(0, 0, PI * 0.5), 10)
	if l_done:
		w.add_box(Vector3(1.22, 1.45, cz), Vector3(0.12, 0.2, 0.12), w.mats["brass_dark"])
		w.add_sphere(Vector3(1.19, 1.45, cz), 0.05, w.mats["bulb_warm"], null, -1.0, 6)
	if v_done:
		w.add_box(Vector3(1.22, 1.16, cz + 0.3), Vector3(0.04, 0.26, 0.04), w.mats["steel"])
		w.add_sphere(Vector3(1.22, 1.31, cz + 0.3), 0.04, w.mats["red_cloth"], null, -1.0, 6)
	if GameData.has_flag("f3_cabinet"):
		w.add_box(Vector3(1.1, 0.72, cz), Vector3(0.34, 0.14, 0.5), w.mats["brass_dark"])
		w.label3d(Vector3(1.27, 2.06, cz), "EMPTY", 22, Color(0.8, 0.7, 0.5), -PI * 0.5, "title_reg")
	else:
		w.make_interactable("parts_cabinet", Vector3(1.24, 1.3, cz), Vector3(0.5, 1.7, 1.3),
			func(): return "Parts Cabinet (%d of 3 parts fitted)" % (int(g_done) + int(l_done) + int(v_done)),
			func(_p): w.game.use_parts_cabinet())
		w.label3d(Vector3(1.26, 2.08, cz), "ENGINE PARTS", 22, Color(0.88, 0.72, 0.4), -PI * 0.5, "title_reg")
	w.hiding_cupboard(1.0, -80.75, "Cupboard")
	w.pickup("p_lever", "lever", Vector3(1.34, 1.02, -73.65), "lever", 0.5)
	w.pickup("p_battery3", "battery", Vector3(-1.1, 1.5, -79.9), "battery")
	w.pickup("p_medkit3", "medkit", Vector3(-1.34, 1.02, -76.55), "medkit", 0.2)
	w.light_switch(5, Vector3(1.57, 1.3, -70.9), -PI * 0.5)
	w.label3d(Vector3(1.57, 2.25, -70.8), "STORAGE CAR", 28, Color(0.88, 0.72, 0.4), -PI * 0.5, "title_reg")
	# extra crates on the floor edges for cover
	_crate(w, 1.2, -74.9, Vector3(0.5, 0.45, 0.5))


# ------------------------------------------------------------- 6: ENGINE ROOM
func _car6(w) -> void:
	w.shell(6, "metal", "wall_rust", "ceiling")
	var powered: bool = GameData.has_flag("f4_power")
	# boiler along the left wall
	w.add_cyl(Vector3(-1.0, 0.98, -89.0), 0.66, 0.66, 2.9, w.mats["rust"], null, Vector3(PI * 0.5, 0, 0), 14)
	for z in [-90.3, -89.0, -87.7]:
		w.add_cyl(Vector3(-1.0, 0.98, z), 0.7, 0.7, 0.1, w.mats["metal"], null, Vector3(PI * 0.5, 0, 0), 14)
	w._solid(Vector3(-1.0, 0.95, -89.0), Vector3(1.36, 1.8, 2.95))
	for k in 3:
		w.add_box(Vector3(-1.0, 0.62 + k * 0.34, -87.5), Vector3(0.3, 0.16, 0.05), w.mats["ember"])
	w.add_cyl(Vector3(-1.2, 2.3, -88.4), 0.15, 0.15, 1.3, w.mats["rust"], null, Vector3.ZERO, 10)
	w.add_cyl(Vector3(-0.6, 1.62, -87.45), 0.17, 0.17, 0.06, w.mats["brass_dark"], null, Vector3(PI * 0.5, 0, 0), 12)
	w.add_cyl(Vector3(-0.6, 1.62, -87.41), 0.14, 0.14, 0.03, w.mats["pale"], null, Vector3(PI * 0.5, 0, 0), 12)
	w.label3d(Vector3(-0.6, 1.62, -87.38), "PSI", 20, Color(0.1, 0.08, 0.06), 0.0, "title_reg")
	# pipes
	for sx in [-1.0, 1.0]:
		w.add_cyl(Vector3(sx * 1.47, 2.42, -90.0), 0.07, 0.07, 10.5, w.mats["steel"], null, Vector3(PI * 0.5, 0, 0), 8)
		w.add_cyl(Vector3(sx * 1.46, 1.3, -85.0), 0.07, 0.07, 2.6, w.mats["rust"], null, Vector3.ZERO, 8)
		w.add_cyl(Vector3(sx * 1.46, 1.3, -95.0), 0.07, 0.07, 2.6, w.mats["rust"], null, Vector3.ZERO, 8)
	# breaker panel on the right wall
	w.add_box(Vector3(1.54, 1.48, -89.5), Vector3(0.1, 0.74, 0.58), w.mats["metal"])
	w.add_box(Vector3(1.48, 1.48, -89.5), Vector3(0.03, 0.6, 0.46), w.mats["brass_dark"])
	for k in 4:
		w.add_sphere(Vector3(1.455, 1.68, -89.7 + k * 0.133), 0.03, w.mats["bulb_cold" if powered else "bulb_red"], null, -1.0, 6)
		w.add_box(Vector3(1.46, 1.55, -89.7 + k * 0.133), Vector3(0.04, 0.1, 0.06), w.mats["pale"])
	w.label3d(Vector3(1.46, 1.94, -89.5), "MAIN BREAKER", 24, Color(0.88, 0.72, 0.4), -PI * 0.5, "title")
	if not powered:
		w.make_interactable("breaker", Vector3(1.42, 1.48, -89.5), Vector3(0.4, 0.86, 0.7),
			"Breaker Panel", func(_p): w.game.open_puzzle("breaker"))
	# workbench (right, rear)
	w.add_box(Vector3(1.12, 0.92, -92.9), Vector3(0.84, 0.08, 1.6), w.mats["steel"])
	w._solid(Vector3(1.12, 0.46, -92.9), Vector3(0.84, 0.92, 1.6))
	w.add_box(Vector3(1.1, 1.08, -93.5), Vector3(0.3, 0.24, 0.2), w.mats["dark"])
	w.add_cyl(Vector3(1.0, 1.05, -92.4), 0.07, 0.08, 0.16, w.mats["rust"], null, Vector3.ZERO, 8)
	w.hiding_cupboard(-1.0, -93.7, "Cupboard")
	w.pickup("p_wiring", "note_wiring", Vector3(1.05, 0.97, -92.7), "note", 0.3)
	# scalding steam leak near the front right corner (only while the power is out)
	if not powered:
		w.add_cyl(Vector3(1.45, 1.75, -85.3), 0.06, 0.06, 0.5, w.mats["rust"], null, Vector3.ZERO, 8)
		w.add_sphere(Vector3(1.3, 1.5, -85.3), 0.12, w.mats["bulb_dim"], null, -1.0, 6)
		w.hazards.append({"pos": Vector3(1.25, 0.9, -85.3), "radius": 0.5, "damage": 10.0, "active": true, "name": "A scalding steam leak blocks the corner."})
	w.add_lamp(6, Vector3(0, 2.58, -86.2), Color(1.0, 0.82, 0.6), 0.62, 7.0, 0.4, "bulb_dim")
	w.add_lamp(6, Vector3(-0.55, 1.3, -87.2), Color(1.0, 0.45, 0.2), 1.0, 5.5, 0.35, "ember", false, true)
	w.light_switch(6, Vector3(1.57, 1.3, -84.9), -PI * 0.5)
	w.label3d(Vector3(-1.57, 2.25, -84.9), "ENGINE ROOM", 28, Color(0.88, 0.72, 0.4), PI * 0.5, "title_reg")


# ------------------------------------------------------ 7: CONDUCTOR'S CABIN
func _car7(w) -> void:
	w.shell(7, "wood_floor", "wall_panel", "ceiling_wood")
	w.window(-1.0, -101.4)
	w.window(-1.0, -105.9)
	# rug
	w.add_box(Vector3(0, 0.012, -104.6), Vector3(1.25, 0.024, 3.4), w.mats["carpet"])
	# desk (right, rear)
	w.add_box(Vector3(1.05, 0.85, -108.3), Vector3(0.95, 0.08, 1.9), w.mats["wood"])
	w._solid(Vector3(1.05, 0.43, -108.3), Vector3(0.95, 0.86, 1.9))
	for dz in [-0.85, 0.85]:
		w.add_box(Vector3(1.35, 0.42, -108.3 + dz), Vector3(0.34, 0.8, 0.08), w.mats["wood"])
	w.add_box(Vector3(0.72, 0.5, -108.3), Vector3(0.5, 0.6, 0.06), w.mats["wood"])
	# desk chair
	w.add_box(Vector3(1.45, 0.5, -108.3), Vector3(0.42, 0.08, 0.44), w.mats["fabric"])
	w.add_box(Vector3(1.45, 0.86, -108.55), Vector3(0.42, 0.7, 0.07), w.mats["wood"])
	# desk lamp
	w.add_cyl(Vector3(1.3, 0.91, -107.6), 0.09, 0.11, 0.04, w.mats["brass_dark"], null, Vector3.ZERO, 10)
	w.add_cyl(Vector3(1.3, 1.12, -107.6), 0.018, 0.018, 0.42, w.mats["brass_dark"], null, Vector3.ZERO, 6)
	w.add_cyl(Vector3(1.22, 1.34, -107.66), 0.05, 0.15, 0.16, w.mats["brass_dark"], null, Vector3(0, 0, 0.35), 10)
	w.add_sphere(Vector3(1.2, 1.28, -107.7), 0.05, w.mats["bulb_warm"], null, -1.0, 6)
	# ledger + telegraph card on the desk
	w.pickup("p_ledger", "ledger", Vector3(0.82, 0.9, -108.7), "book", 0.15)
	w.pickup("p_telegraph", "note_telegraph", Vector3(1.02, 0.9, -108.05), "note", -0.25)
	# telegraph machine on a pedestal (left)
	w.add_box(Vector3(-1.1, 0.45, -106.0), Vector3(0.62, 0.9, 0.92), w.mats["wood"], true)
	w.add_box(Vector3(-1.1, 1.06, -106.0), Vector3(0.52, 0.3, 0.74), w.mats["brass_dark"])
	var set_done: bool = GameData.has_flag("f4_telegraph")
	for k in 3:
		var lz := -106.24 + k * 0.24
		var tilt: float = -0.5 if set_done else 0.35
		w.add_box(Vector3(-1.05, 1.32, lz), Vector3(0.04, 0.34, 0.04), w.mats["steel"], false, null, Vector3(tilt, 0, 0))
		w.add_sphere(Vector3(-1.05, 1.48, lz - (0.13 if set_done else 0.07)), 0.045, w.mats["red_cloth"], null, -1.0, 6)
	w.label3d(Vector3(-1.57, 2.25, -105.0), "ENGINE TELEGRAPH", 24, Color(0.88, 0.72, 0.4), PI * 0.5, "title")
	if not set_done:
		w.make_interactable("telegraph", Vector3(-1.0, 1.22, -106.0), Vector3(0.8, 0.7, 1.0),
			"Engine Telegraph", func(_p): w.game.open_puzzle("telegraph"))
	# wall safe (left, rear)
	w.add_box(Vector3(-1.5, 1.3, -109.0), Vector3(0.2, 0.62, 0.62), w.mats["metal"])
	w.add_box(Vector3(-1.38, 1.3, -109.0), Vector3(0.04, 0.52, 0.52), w.mats["brass_dark"], false, null, Vector3(0, 0.7 if set_done else 0.0, 0))
	w.add_sphere(Vector3(-1.36, 1.3, -109.0), 0.05, w.mats["gold"], null, -1.0, 6)
	# cot along the left wall
	w.add_box(Vector3(-1.15, 0.24, -102.9), Vector3(0.84, 0.36, 2.0), w.mats["wood"], true)
	w.add_box(Vector3(-1.13, 0.47, -102.9), Vector3(0.76, 0.12, 1.9), w.mats["linen"])
	w.add_box(Vector3(-1.1, 0.55, -102.2), Vector3(0.5, 0.09, 0.34), w.mats["pale"])
	w.add_box(Vector3(-1.1, 0.56, -103.35), Vector3(0.78, 0.08, 0.95), w.mats["red_cloth"])
	# wardrobe
	w.hiding_cupboard(-1.0, -100.0, "Wardrobe")
	# coat rack
	w.add_cyl(Vector3(1.38, 0.95, -99.7), 0.035, 0.05, 1.9, w.mats["wood"], null, Vector3.ZERO, 8)
	w.add_box(Vector3(1.36, 1.28, -99.7), Vector3(0.3, 1.05, 0.24), w.mats["dark"])
	w.add_cyl(Vector3(1.36, 1.92, -99.7), 0.24, 0.24, 0.04, w.mats["black"], null, Vector3.ZERO, 14)
	w.add_cyl(Vector3(1.36, 2.03, -99.7), 0.1, 0.12, 0.2, w.mats["black"], null, Vector3.ZERO, 12)
	w.poster("poster_rule", 1.0, -102.2, 1.75)
	w.add_lamp(7, Vector3(0, 2.55, -104.0), Color(1.0, 0.8, 0.56), 0.95, 7.5, 0.22)
	w.add_lamp(7, Vector3(1.1, 1.34, -107.8), Color(1.0, 0.74, 0.45), 0.85, 4.6, 0.06, "bulb_warm", false)
	w.light_switch(7, Vector3(1.57, 1.3, -98.9), -PI * 0.5)
	w.label3d(Vector3(-1.57, 2.25, -98.9), "CONDUCTOR'S CABIN", 26, Color(0.88, 0.72, 0.4), PI * 0.5, "title_reg")


# -------------------------------------------------------- 8: MYSTERY CARRIAGE
func _car8(w) -> void:
	w.shell(8, "wood_floor", "wall_final", "ceiling")
	# draped shapes (furniture under sheets)
	var drapes := [
		[Vector3(-1.14, 0.38, -114.3), Vector3(0.72, 0.76, 1.3)],
		[Vector3(-1.08, 0.5, -118.8), Vector3(0.76, 1.0, 1.4)],
		[Vector3(1.1, 0.44, -122.2), Vector3(0.62, 0.88, 1.3)],
	]
	for d in drapes:
		w.add_box(d[0], d[1], w.mats["linen"], false, null, Vector3(0, 0.04, 0.05))
		w.add_box(d[0] + Vector3(0, d[1].y * 0.5 + 0.01, 0), Vector3(0.3, 0.02, 0.34), w.mats["red_cloth"])
	# phonograph on a table (right)
	w.add_box(Vector3(1.05, 0.41, -114.6), Vector3(0.72, 0.82, 0.82), w.mats["wood"], true)
	w.add_box(Vector3(1.05, 0.87, -114.6), Vector3(0.46, 0.1, 0.46), w.mats["wood"])
	w.add_cyl(Vector3(1.05, 0.94, -114.6), 0.2, 0.2, 0.025, w.mats["black"], null, Vector3.ZERO, 16)
	w.add_cyl(Vector3(1.05, 0.96, -114.6), 0.06, 0.06, 0.02, w.mats["red_cloth"], null, Vector3.ZERO, 10)
	w.add_box(Vector3(0.82, 0.95, -114.45), Vector3(0.03, 0.03, 0.16), w.mats["gold"])
	w.add_cyl(Vector3(1.05, 1.2, -114.6), 0.3, 0.045, 0.42, w.mats["brass_dark"], null, Vector3(0.55, 0, 0.5), 14)
	w.label3d(Vector3(1.05, 1.56, -114.9), "ASHGROVE LULLABY", 20, Color(0.9, 0.75, 0.45), 0.3, "title_reg")
	w.make_interactable("phonograph", Vector3(1.05, 1.1, -114.6), Vector3(0.86, 1.0, 0.9),
		func(): return "Play the Phonograph" if not GameData.has_flag("p_phonograph") else "Replay the Phonograph",
		func(_p): w.game.use_phonograph())
	# tuning box on a pedestal (left)
	w.add_box(Vector3(-1.05, 0.46, -116.4), Vector3(0.62, 0.92, 0.84), w.mats["wood"], true)
	w.add_box(Vector3(-1.05, 1.1, -116.4), Vector3(0.52, 0.34, 0.7), w.mats["brass_dark"])
	var tuned: bool = GameData.has_flag("f5_lullaby")
	for k in 4:
		w.add_cyl(Vector3(-0.775, 1.12, -116.66 + k * 0.173), 0.045, 0.045, 0.05, w.mats["gold"], null, Vector3(0, 0, PI * 0.5), 10)
	if tuned:
		w.add_box(Vector3(-1.05, 1.32, -116.72), Vector3(0.52, 0.05, 0.36), w.mats["brass_dark"], false, null, Vector3(-0.9, 0, 0))
	else:
		w.add_box(Vector3(-1.05, 1.29, -116.4), Vector3(0.52, 0.04, 0.7), w.mats["brass_dark"])
		w.make_interactable("tuning", Vector3(-1.0, 1.16, -116.4), Vector3(0.84, 0.7, 0.96),
			"Tuning Box", func(_p): w.game.open_puzzle("tuning"))
	w.label3d(Vector3(-1.57, 2.2, -116.0), "ASHGROVE LULLABY", 22, Color(0.9, 0.75, 0.45), PI * 0.5, "title_reg")
	# wall note
	w.pickup("p_entity", "note_entity", Vector3(-1.3, 1.25, -121.5), "note", 0.4)
	# wardrobes
	w.hiding_cupboard(-1.0, -119.9, "Cupboard")
	w.hiding_cupboard(1.0, -120.6, "Cupboard")
	# red emergency lighting
	w.add_small_bulb(Vector3(-1.4, 2.2, -112.9), "bulb_red")
	w.add_small_bulb(Vector3(1.4, 2.2, -112.9), "bulb_red")
	w.add_small_bulb(Vector3(-1.4, 2.2, -117.3), "bulb_red")
	w.add_small_bulb(Vector3(1.4, 2.2, -123.6), "bulb_red")
	w.add_lamp(8, Vector3(-1.25, 2.12, -113.9), Color(1.0, 0.2, 0.15), 0.6, 5.5, 0.5, "bulb_red", false)
	w.add_lamp(8, Vector3(1.25, 2.12, -117.6), Color(1.0, 0.2, 0.15), 0.55, 5.5, 0.45, "bulb_red", false)
	w.add_lamp(8, Vector3(0, 2.55, -121.2), Color(1.0, 0.28, 0.2), 0.42, 7.0, 0.8, "bulb_dim")
	w.label3d(Vector3(-1.57, 2.2, -112.8), "MYSTERY CARRIAGE", 26, Color(0.8, 0.25, 0.2), PI * 0.5, "title_reg")


# ---------------------------------------------------- 9: THE LAST CARRIAGE
func _car9(w) -> void:
	w.shell(9, "wood_floor", "wall_final", "ceiling_wood")
	for z in [-129.0, -132.0, -135.0]:
		w.window(-1.0, z, 1.3, 1.15, 1.6)
		w.window(1.0, z, 1.3, 1.15, 1.6)
	w.add_lamp(9, Vector3(0, 2.5, -130.8), Color(1.0, 0.8, 0.55), 1.15, 9.0, 0.04, "bulb_warm")
	w.add_lamp(9, Vector3(0, 2.1, -135.6), Color(1.0, 0.72, 0.45), 1.0, 6.8, 0.06, "bulb_warm", false)
	# pews along both walls
	for z in [-129.7, -132.5]:
		for sx in [-1.0, 1.0]:
			w.add_box(Vector3(sx * 1.12, 0.24, z), Vector3(0.86, 0.46, 1.7), w.mats["wood"], true)
			w.add_box(Vector3(sx * 1.12, 0.5, z), Vector3(0.76, 0.06, 1.6), w.mats["red_cloth"])
			w.add_box(Vector3(sx * 1.4, 0.78, z), Vector3(0.1, 0.7, 1.7), w.mats["wood"])
	# memory pages
	w.pickup("p_page1", "page_1", Vector3(-1.1, 0.55, -129.7), "page", 0.25)
	w.pickup("p_page2", "page_2", Vector3(1.1, 0.55, -132.5), "page", -0.2)
	# page 3 on a small pedestal
	w.add_box(Vector3(-1.3, 0.45, -134.7), Vector3(0.42, 0.9, 0.42), w.mats["wood"], true)
	w.add_box(Vector3(-1.3, 0.92, -134.7), Vector3(0.48, 0.05, 0.48), w.mats["brass_dark"])
	w.pickup("p_page3", "page_3", Vector3(-1.3, 0.94, -134.7), "page", 0.5)
	# altar
	w.add_box(Vector3(0, 0.42, -137.0), Vector3(2.1, 0.84, 0.72), w.mats["pale"], true)
	w.add_box(Vector3(0, 0.87, -137.0), Vector3(2.2, 0.05, 0.82), w.mats["linen"])
	var truth: bool = GameData.has_flag("f6_truth")
	var page_flags := ["p_page1", "p_page2", "p_page3"]
	for k in 3:
		var px := -0.44 + k * 0.44
		if truth or GameData.has_flag(page_flags[k]):
			w.add_box(Vector3(px, 0.92, -137.0), Vector3(0.28, 0.02, 0.38), w.mats["paper"], false, null, Vector3(0, 0.12 * (k - 1), 0))
		else:
			w.add_box(Vector3(px, 0.9, -137.0), Vector3(0.28, 0.012, 0.38), w.mats["dark"])
		if truth:
			w.add_sphere(Vector3(px, 1.08, -137.0), 0.03, w.mats["bulb_warm"], null, -1.0, 6)
	# the lantern on the altar
	w.add_box(Vector3(0, 1.02, -137.05), Vector3(0.15, 0.24, 0.15), w.mats["brass_dark"])
	w.add_sphere(Vector3(0, 1.02, -137.05), 0.06, w.mats["bulb_warm"], null, -1.0, 8)
	w.add_box(Vector3(0, 1.16, -137.05), Vector3(0.17, 0.03, 0.17), w.mats["brass_dark"])
	w.make_interactable("altar", Vector3(0, 1.05, -136.5), Vector3(2.1, 1.0, 0.9),
		func(): return "Read the Truth" if GameData.has_flag("f6_pages") else "Altar of the Last Carriage",
		func(_p): w.game.use_altar())
	# brake handle (left) and lectern with the ledger (right)
	w.add_box(Vector3(-1.15, 0.45, -136.3), Vector3(0.44, 0.9, 0.5), w.mats["metal"], true)
	w.add_box(Vector3(-1.15, 1.12, -136.3), Vector3(0.055, 0.52, 0.055), w.mats["red_cloth"], false, null, Vector3(0.4, 0, 0))
	w.add_sphere(Vector3(-1.15, 1.36, -136.42), 0.065, w.mats["red_cloth"], null, -1.0, 8)
	w.make_interactable("brake", Vector3(-1.15, 1.12, -136.3), Vector3(0.7, 1.05, 0.7),
		"Pull the Brake", func(_p): w.game.request_ending("brake"))
	w.add_box(Vector3(1.15, 0.5, -136.3), Vector3(0.42, 1.0, 0.48), w.mats["wood"], true)
	w.add_box(Vector3(1.15, 1.06, -136.3), Vector3(0.56, 0.06, 0.5), w.mats["brass_dark"], false, null, Vector3(-0.42, 0, 0))
	w.add_box(Vector3(1.06, 1.13, -136.26), Vector3(0.2, 0.03, 0.32), w.mats["paper"], false, null, Vector3(-0.42, 0, 0))
	w.add_box(Vector3(1.24, 1.13, -136.26), Vector3(0.2, 0.03, 0.32), w.mats["paper"], false, null, Vector3(-0.42, 0, 0))
	w.add_box(Vector3(1.15, 1.1, -136.26), Vector3(0.5, 0.025, 0.36), w.mats["red_cloth"], false, null, Vector3(-0.42, 0, 0))
	w.make_interactable("ledger_book", Vector3(1.15, 1.15, -136.3), Vector3(0.7, 0.85, 0.7),
		"Sign the Ledger", func(_p): w.game.request_ending("conductor"))
	# candle stands
	for sx in [-1.0, 1.0]:
		w.add_cyl(Vector3(sx * 1.4, 0.7, -136.9), 0.035, 0.07, 1.4, w.mats["brass_dark"], null, Vector3.ZERO, 8)
		w.add_box(Vector3(sx * 1.4, 1.42, -136.9), Vector3(0.42, 0.04, 0.08), w.mats["brass_dark"])
		for k in 3:
			var cx: float = sx * 1.4 + (k - 1) * 0.17
			w.add_cyl(Vector3(cx, 1.52, -136.9), 0.025, 0.03, 0.16, w.mats["wax"], null, Vector3.ZERO, 8)
			w.add_sphere(Vector3(cx, 1.63, -136.9), 0.028, w.mats["bulb_warm"], null, -1.0, 6)
	# low fog sheet near the altar
	var fog_mat := ShaderMaterial.new()
	fog_mat.shader = load("res://Shaders/fog_plane.gdshader")
	fog_mat.set_shader_parameter("opacity", 0.22)
	fog_mat.set_shader_parameter("tint", Color(0.75, 0.62, 0.42))
	w.add_quad(Vector3(0, 0.42, -135.6), Vector2(3.0, 2.6), fog_mat, Vector3(-PI * 0.5, 0, 0))
	w.label3d(Vector3(-1.57, 2.25, -126.8), "THE LAST CARRIAGE", 26, Color(0.9, 0.78, 0.5), PI * 0.5, "title_reg")
