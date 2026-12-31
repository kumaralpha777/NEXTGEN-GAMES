extends Node
## Autoload: player profile, garage, progression, settings and persistent save data.

signal money_changed(amount: int)
signal data_changed
signal settings_changed

const SAVE_PATH := "user://nextgen_carlife_save.json"
const SAVE_BACKUP := "user://nextgen_carlife_save.bak.json"
const SAVE_TMP := "user://nextgen_carlife_save.tmp"
const SAVE_VERSION := 1

const CHARACTERS: Array = [
	{"name": "Alex", "desc": "Street Racer", "shirt": Color(0.90, 0.25, 0.20), "pants": Color(0.15, 0.17, 0.25), "cap": Color(0.95, 0.95, 0.95)},
	{"name": "Maya", "desc": "City Cruiser", "shirt": Color(0.15, 0.55, 0.90), "pants": Color(0.20, 0.22, 0.30), "cap": Color(0.10, 0.10, 0.12)},
	{"name": "Kai", "desc": "Pro Driver", "shirt": Color(0.95, 0.80, 0.15), "pants": Color(0.12, 0.12, 0.14), "cap": Color(0.90, 0.30, 0.10)}
]

const KEY_BINDINGS := {
	"steer_left": [KEY_A, KEY_LEFT],
	"steer_right": [KEY_D, KEY_RIGHT],
	"accel": [KEY_W, KEY_UP],
	"brake": [KEY_S, KEY_DOWN],
	"handbrake": [KEY_SPACE],
	"horn": [KEY_H],
	"camera": [KEY_C],
	"lights": [KEY_L],
	"reset_car": [KEY_R],
	"interact": [KEY_E],
	"indicator_left": [KEY_Q],
	"indicator_right": [KEY_Z]
}

var data: Dictionary = {}
var save_ok := true
var _dirty := false
var _autosave_t := 0.0

## Touch input flags written by the HUD buttons, read by the player vehicle.
var touch := {
	"left": false, "right": false, "throttle": false, "brake": false,
	"reverse": false, "handbrake": false
}


func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	_register_inputs()
	load_save()


func _process(delta: float) -> void:
	if _dirty:
		_autosave_t += delta
		if _autosave_t >= 8.0:
			save_game()


func _notification(what: int) -> void:
	if what == NOTIFICATION_APPLICATION_PAUSED or what == NOTIFICATION_WM_CLOSE_REQUEST or what == NOTIFICATION_APPLICATION_FOCUS_OUT:
		if _dirty:
			save_game()


func _register_inputs() -> void:
	for action in KEY_BINDINGS:
		if not InputMap.has_action(action):
			InputMap.add_action(action)
		for key in KEY_BINDINGS[action]:
			var ev := InputEventKey.new()
			ev.physical_keycode = key
			if not InputMap.action_has_event(action, ev):
				InputMap.action_add_event(action, ev)


# ---------------------------------------------------------------------------
# Defaults and save / load
# ---------------------------------------------------------------------------
func default_data() -> Dictionary:
	return {
		"version": SAVE_VERSION,
		"player": {"name": "Driver", "character": 0, "money": 2500, "xp": 0},
		"garage": {"owned": ["hatch"], "selected": "hatch", "upgrades": {"hatch": {"engine": 0, "handling": 0, "brakes": 0}}},
		"missions": {"completed": {}, "best": {}},
		"stats": {"distance_m": 0.0, "top_speed_kmh": 0.0, "earned": 0, "crashes": 0, "play_time": 0.0, "missions_done": 0, "cars_owned": 1},
		"settings": {"music": 0.65, "engine": 0.8, "sfx": 0.85, "graphics": "medium", "camera_dist": 1.0, "camera_height": 1.0, "fov": 70.0, "show_touch": true, "show_arrow": true},
		"session": {"pos": [-250.0, 0.6, 168.0], "yaw": PI, "fuel": 1.0, "valid": false}
	}


func _deep_merge(base: Dictionary, incoming: Dictionary) -> Dictionary:
	for k in incoming:
		if base.has(k) and base[k] is Dictionary and incoming[k] is Dictionary:
			base[k] = _deep_merge(base[k], incoming[k])
		else:
			base[k] = incoming[k]
	return base


func load_save() -> bool:
	data = default_data()
	var loaded := false
	for path in [SAVE_PATH, SAVE_BACKUP]:
		if not FileAccess.file_exists(path):
			continue
		var f := FileAccess.open(path, FileAccess.READ)
		if f == null:
			continue
		var txt := f.get_as_text()
		f.close()
		var parsed = JSON.parse_string(txt)
		if parsed is Dictionary:
			_sanitize(parsed)
			data = _deep_merge(default_data(), parsed)
			loaded = true
			break
	# Make sure owned cars are valid ids and the selected car is owned.
	var owned: Array = []
	for id in data.garage.owned:
		if CarCatalog.ids().has(id) and not owned.has(id):
			owned.append(id)
	if owned.is_empty():
		owned = ["hatch"]
	data.garage.owned = owned
	if not owned.has(data.garage.selected):
		data.garage.selected = owned[0]
	for id in owned:
		if not data.garage.upgrades.has(id):
			data.garage.upgrades[id] = {"engine": 0, "handling": 0, "brakes": 0}
	data.player.money = int(data.player.money)
	data.player.xp = int(data.player.xp)
	save_ok = true
	return loaded


func _sanitize(d: Dictionary) -> void:
	# Guard against out-of-range values in hand edited save files.
	if d.has("player") and d.player is Dictionary:
		if d.player.has("character"):
			d.player.character = clampi(int(d.player.character), 0, CHARACTERS.size() - 1)
		if d.player.has("money"):
			d.player.money = maxi(0, int(d.player.money))
	if d.has("settings") and d.settings is Dictionary:
		var s: Dictionary = d.settings
		for k in ["music", "engine", "sfx"]:
			if s.has(k):
				s[k] = clampf(float(s[k]), 0.0, 1.0)
		if s.has("fov"):
			s.fov = clampf(float(s.fov), 55.0, 95.0)
		if s.has("camera_dist"):
			s.camera_dist = clampf(float(s.camera_dist), 0.6, 1.6)
		if s.has("camera_height"):
			s.camera_height = clampf(float(s.camera_height), 0.6, 1.6)
		if s.has("graphics") and not ["low", "medium", "high"].has(s.graphics):
			s.graphics = "medium"


func save_game() -> bool:
	var f := FileAccess.open(SAVE_TMP, FileAccess.WRITE)
	if f == null:
		save_ok = false
		push_warning("Save failed: cannot open temp file")
		return false
	f.store_string(JSON.stringify(data, "  "))
	f.close()
	var abs_save := ProjectSettings.globalize_path(SAVE_PATH)
	var abs_tmp := ProjectSettings.globalize_path(SAVE_TMP)
	var abs_bak := ProjectSettings.globalize_path(SAVE_BACKUP)
	var dir := DirAccess.open("user://")
	if dir == null:
		save_ok = false
		return false
	if FileAccess.file_exists(SAVE_PATH):
		if FileAccess.file_exists(SAVE_BACKUP):
			dir.remove(SAVE_BACKUP)
		dir.copy(abs_save, abs_bak)
		dir.remove(abs_save)
	var err := dir.rename(abs_tmp, abs_save)
	if err != OK:
		save_ok = false
		push_warning("Save failed: rename error %d" % err)
		return false
	save_ok = true
	_dirty = false
	_autosave_t = 0.0
	return true


func mark_dirty() -> void:
	_dirty = true


func save_now() -> bool:
	return save_game()


func reset_progress() -> void:
	data = default_data()
	save_game()
	data_changed.emit()
	money_changed.emit(int(data.player.money))


# ---------------------------------------------------------------------------
# Player / money / progression
# ---------------------------------------------------------------------------
func money() -> int:
	return int(data.player.money)


func add_money(amount: int, emit := true) -> void:
	data.player.money = maxi(0, int(data.player.money) + amount)
	mark_dirty()
	if emit:
		money_changed.emit(int(data.player.money))
		data_changed.emit()


func spend(amount: int) -> bool:
	if int(data.player.money) < amount:
		return false
	data.player.money = int(data.player.money) - amount
	mark_dirty()
	money_changed.emit(int(data.player.money))
	data_changed.emit()
	return true


func level() -> int:
	return 1 + int(data.player.xp) / 1000


func add_xp(amount: int) -> void:
	data.player.xp = int(data.player.xp) + amount
	mark_dirty()
	data_changed.emit()


func character_def() -> Dictionary:
	return CHARACTERS[clampi(int(data.player.character), 0, CHARACTERS.size() - 1)]


func set_character(idx: int) -> void:
	data.player.character = clampi(idx, 0, CHARACTERS.size() - 1)
	mark_dirty()
	data_changed.emit()


func set_player_name(new_name: String) -> void:
	var n := new_name.strip_edges()
	if n.length() > 16:
		n = n.substr(0, 16)
	if n == "":
		n = "Driver"
	data.player.name = n
	mark_dirty()
	data_changed.emit()


# ---------------------------------------------------------------------------
# Garage
# ---------------------------------------------------------------------------
func owns(car_id: String) -> bool:
	return data.garage.owned.has(car_id)


func buy_car(car_id: String) -> bool:
	if owns(car_id):
		return false
	var car := CarCatalog.get_car(car_id)
	if not spend(int(car.price)):
		return false
	data.garage.owned.append(car_id)
	data.garage.upgrades[car_id] = {"engine": 0, "handling": 0, "brakes": 0}
	data.stats.cars_owned = data.garage.owned.size()
	mark_dirty()
	data_changed.emit()
	return true


func select_car(car_id: String) -> bool:
	if not owns(car_id):
		return false
	data.garage.selected = car_id
	mark_dirty()
	data_changed.emit()
	return true


func selected_car_id() -> String:
	var id: String = data.garage.selected
	if not owns(id):
		id = data.garage.owned[0]
		data.garage.selected = id
	return id


func selected_car() -> Dictionary:
	return CarCatalog.get_car(selected_car_id())


func upgrade_level(car_id: String, type: String) -> int:
	if data.garage.upgrades.has(car_id):
		return int(data.garage.upgrades[car_id].get(type, 0))
	return 0


func upgrade_cost(car_id: String, type: String) -> int:
	return CarCatalog.upgrade_cost(car_id, type, upgrade_level(car_id, type))


func buy_upgrade(car_id: String, type: String) -> bool:
	if not owns(car_id):
		return false
	var lvl := upgrade_level(car_id, type)
	if lvl >= CarCatalog.UPGRADE_MAX:
		return false
	var cost := CarCatalog.upgrade_cost(car_id, type, lvl)
	if not spend(cost):
		return false
	if not data.garage.upgrades.has(car_id):
		data.garage.upgrades[car_id] = {"engine": 0, "handling": 0, "brakes": 0}
	data.garage.upgrades[car_id][type] = lvl + 1
	mark_dirty()
	data_changed.emit()
	return true


## Returns a copy of the car spec with upgrade multipliers and physics tuned for gameplay.
func tuned_spec(car_id: String) -> Dictionary:
	var car: Dictionary = CarCatalog.get_car(car_id).duplicate()
	car["engine"] = float(car.engine) * (1.0 + 0.09 * upgrade_level(car_id, "engine"))
	car["grip"] = float(car.grip) * (1.0 + 0.07 * upgrade_level(car_id, "handling"))
	car["steer"] = float(car.steer) * (1.0 + 0.03 * upgrade_level(car_id, "handling"))
	car["brake"] = float(car.brake) * (1.0 + 0.12 * upgrade_level(car_id, "brakes"))
	return car


# ---------------------------------------------------------------------------
# Missions & stats
# ---------------------------------------------------------------------------
func mission_completed(id: String) -> bool:
	return data.missions.completed.has(id)


func mission_best_time(id: String) -> float:
	return float(data.missions.best.get(id, 0.0))


func complete_mission(id: String, reward: int, elapsed: float) -> void:
	var first: bool = not data.missions.completed.has(id)
	data.missions.completed[id] = true
	var best := float(data.missions.best.get(id, 0.0))
	if best <= 0.0 or elapsed < best:
		data.missions.best[id] = elapsed
	data.stats.missions_done = int(data.stats.missions_done) + 1
	var payout := reward if first else int(round(reward * 0.35))
	data.player.money = int(data.player.money) + payout
	data.stats.earned = int(data.stats.earned) + payout
	data.player.xp = int(data.player.xp) + int(round(payout * 0.35))
	mark_dirty()
	save_game()
	money_changed.emit(int(data.player.money))
	data_changed.emit()


func add_stat(key: String, amount: float) -> void:
	data.stats[key] = float(data.stats.get(key, 0.0)) + amount
	mark_dirty()


func max_stat(key: String, value: float) -> void:
	if value > float(data.stats.get(key, 0.0)):
		data.stats[key] = value
		mark_dirty()


# ---------------------------------------------------------------------------
# Settings
# ---------------------------------------------------------------------------
func setting(key: String) -> Variant:
	return data.settings.get(key)


func set_setting(key: String, value: Variant) -> void:
	data.settings[key] = value
	mark_dirty()
	settings_changed.emit()
	data_changed.emit()
