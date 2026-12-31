extends Node
## GameData (autoload) - persistent save data, settings, inventory, clues and flags.
## Save files are plain JSON in user:// and work fully offline.

signal settings_changed
signal data_changed

const SAVE_VERSION := 1
const SAVE_PATH := "user://nightmare_express_save.json"
const SETTINGS_PATH := "user://nightmare_express_settings.json"

const DEFAULT_SETTINGS := {
	"master": 1.0,
	"music": 0.8,
	"sfx": 0.9,
	"sensitivity": 1.0,
	"brightness": 1.0,
	"invert_y": false,
	"headbob": true,
	"motion_fx": true,
	"quality": 1,          # 0 = Low, 1 = Medium, 2 = High
	"res_scale": 1.0,      # 0.6 - 1.0 3D render scale
	"difficulty": 1,       # 0 = Gentle, 1 = Standard, 2 = Nightmare
	"subtitles": true,
	"left_handed": false,
	"tutorial": true,
	"language": "en",
}

const MAX_CHAPTER := 6

var settings: Dictionary = {}
var save: Dictionary = {}
var has_save := false
var last_save_error := ""
var last_load_error := ""


func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	settings = DEFAULT_SETTINGS.duplicate(true)
	load_settings()
	has_save = FileAccess.file_exists(SAVE_PATH)


# ------------------------------------------------------------------ settings
func load_settings() -> void:
	if not FileAccess.file_exists(SETTINGS_PATH):
		return
	var f := FileAccess.open(SETTINGS_PATH, FileAccess.READ)
	if f == null:
		return
	var parsed = JSON.parse_string(f.get_as_text())
	if parsed is Dictionary:
		for k in DEFAULT_SETTINGS.keys():
			if parsed.has(k) and _setting_valid(k, parsed[k]):
				settings[k] = parsed[k]


func _setting_valid(key: String, value) -> bool:
	match key:
		"master", "music", "sfx", "brightness":
			return (value is float or value is int) and value >= 0.0 and value <= 1.5
		"sensitivity":
			return (value is float or value is int) and value >= 0.3 and value <= 3.0
		"res_scale":
			return (value is float or value is int) and value >= 0.5 and value <= 1.0
		"quality":
			return (value is float or value is int) and int(value) >= 0 and int(value) <= 2
		"difficulty":
			return (value is float or value is int) and int(value) >= 0 and int(value) <= 2
		"invert_y", "headbob", "motion_fx", "subtitles", "left_handed", "tutorial":
			return value is bool
		"language":
			return value is String
	return false


func set_setting(key: String, value) -> void:
	if not settings.has(key):
		return
	if not _setting_valid(key, value):
		return
	if settings[key] == value:
		return
	settings[key] = value
	save_settings()
	settings_changed.emit()


func save_settings() -> void:
	var f := FileAccess.open(SETTINGS_PATH, FileAccess.WRITE)
	if f != null:
		f.store_string(JSON.stringify(settings, "\t"))


# ---------------------------------------------------------------------- save
func _blank_run() -> Dictionary:
	return {
		"version": SAVE_VERSION,
		"chapter": 1,
		"checkpoint": "start",
		"checkpoint_pos": [0.0, 0.05, -2.4],
		"checkpoint_yaw": 0.0,
		"inventory": {},
		"clues": [],
		"flags": {},
		"unlocked_chapters": [1],
		"health": 100.0,
		"battery": 100.0,
		"playtime": 0.0,
		"completed": false,
		"endings": [],
		"created": Time.get_datetime_string_from_system(),
	}


func new_run() -> Dictionary:
	save = _blank_run()
	has_save = false
	data_changed.emit()
	return save


func start_preset(chapter: int) -> Dictionary:
	## Prepares a run that starts at the beginning of a chapter, with the
	## inventory, clues and world flags that a normal playthrough would have.
	new_run()
	chapter = clampi(chapter, 1, MAX_CHAPTER)
	save["chapter"] = chapter
	var preset: Dictionary = StoryData.preset_for(chapter)
	for flag in preset.get("flags", []):
		save["flags"][flag] = true
	var inv: Dictionary = preset.get("inventory", {})
	for id in inv.keys():
		save["inventory"][id] = int(inv[id])
		if StoryData.is_doc(id) and not (id in save["clues"]):
			save["clues"].append(id)
	for n in range(1, chapter + 1):
		unlock_chapter(n)
	save["checkpoint"] = "chapter_%d" % chapter
	var cp: Array = StoryData.chapter_start_pos(chapter)
	save["checkpoint_pos"] = cp
	save["checkpoint_yaw"] = StoryData.chapter_start_yaw(chapter)
	return save


func save_game() -> bool:
	if save.is_empty():
		return false
	save["version"] = SAVE_VERSION
	var f := FileAccess.open(SAVE_PATH, FileAccess.WRITE)
	if f == null:
		last_save_error = "Cannot open save file for writing."
		return false
	f.store_string(JSON.stringify(save, "\t"))
	f.close()
	has_save = true
	last_save_error = ""
	return true


func load_game() -> bool:
	last_load_error = ""
	if not FileAccess.file_exists(SAVE_PATH):
		last_load_error = "No save file."
		return false
	var f := FileAccess.open(SAVE_PATH, FileAccess.READ)
	if f == null:
		last_load_error = "Cannot open save file."
		return false
	var text := f.get_as_text()
	f.close()
	var parsed = JSON.parse_string(text)
	if not (parsed is Dictionary):
		_quarantine_corrupt("Save data is damaged.")
		return false
	if not _validate(parsed):
		_quarantine_corrupt("Save data is incomplete or from an unknown version.")
		return false
	save = _migrate(parsed)
	has_save = true
	return true


func _validate(d: Dictionary) -> bool:
	if not d.has("version"):
		return false
	var v = d.get("version")
	if not (v is float or v is int):
		return false
	if int(v) < 1 or int(v) > SAVE_VERSION:
		return false
	var ch = d.get("chapter", 0)
	if not (ch is float or ch is int) or int(ch) < 1 or int(ch) > MAX_CHAPTER:
		return false
	if not (d.get("inventory") is Dictionary):
		return false
	if not (d.get("flags") is Dictionary):
		return false
	if not (d.get("clues") is Array):
		return false
	if not (d.get("unlocked_chapters") is Array):
		return false
	var pos = d.get("checkpoint_pos", null)
	if not (pos is Array) or pos.size() != 3:
		return false
	return true


func _migrate(d: Dictionary) -> Dictionary:
	var base := _blank_run()
	for k in base.keys():
		if not d.has(k):
			d[k] = base[k]
	d["version"] = SAVE_VERSION
	d["chapter"] = clampi(int(d["chapter"]), 1, MAX_CHAPTER)
	d["health"] = clampf(float(d["health"]), 1.0, 100.0)
	d["battery"] = clampf(float(d["battery"]), 0.0, 100.0)
	d["inventory"] = _int_dict(d["inventory"])
	return d


func _int_dict(src: Dictionary) -> Dictionary:
	var out := {}
	for k in src.keys():
		var n := int(src[k])
		if n > 0:
			out[str(k)] = n
	return out


func _quarantine_corrupt(reason: String) -> void:
	last_load_error = reason
	has_save = false
	var abs_path := ProjectSettings.globalize_path(SAVE_PATH)
	if FileAccess.file_exists(SAVE_PATH):
		var dir := DirAccess.open(ProjectSettings.globalize_path("user://"))
		if dir != null:
			dir.rename(abs_path.get_file(), abs_path.get_file() + ".corrupt")


func delete_save() -> void:
	DirAccess.remove_absolute(ProjectSettings.globalize_path(SAVE_PATH))
	has_save = false
	save = {}


# --------------------------------------------------------------- inventory etc.
func add_item(id: String, count: int = 1) -> void:
	var inv: Dictionary = save["inventory"]
	inv[id] = int(inv.get(id, 0)) + count
	if StoryData.is_doc(id):
		add_clue(id)
	data_changed.emit()


func remove_item(id: String, count: int = 1) -> bool:
	var inv: Dictionary = save["inventory"]
	if not inv.has(id) or int(inv[id]) < count:
		return false
	inv[id] = int(inv[id]) - count
	if int(inv[id]) <= 0:
		inv.erase(id)
	data_changed.emit()
	return true


func has_item(id: String) -> bool:
	return int(save.get("inventory", {}).get(id, 0)) > 0


func item_count(id: String) -> int:
	return int(save.get("inventory", {}).get(id, 0))


func add_clue(id: String) -> void:
	if not StoryData.is_doc(id):
		return
	if not (id in save["clues"]):
		save["clues"].append(id)
		data_changed.emit()


func has_clue(id: String) -> bool:
	return id in save.get("clues", [])


func set_flag(flag: String) -> void:
	if flag == "":
		return
	save["flags"][flag] = true


func clear_flag(flag: String) -> void:
	save["flags"].erase(flag)


func has_flag(flag: String) -> bool:
	return bool(save.get("flags", {}).get(flag, false))


func unlock_chapter(n: int) -> void:
	n = clampi(n, 1, MAX_CHAPTER)
	var arr: Array = save["unlocked_chapters"]
	if not (n in arr):
		arr.append(n)
		arr.sort()


func is_chapter_unlocked(n: int) -> bool:
	return n in save.get("unlocked_chapters", [1])


func add_ending(id: String) -> void:
	var arr: Array = save.get("endings", [])
	if not (id in arr):
		arr.append(id)
	save["endings"] = arr


func set_checkpoint(pos: Vector3, yaw: float, name: String = "auto") -> void:
	save["checkpoint_pos"] = [pos.x, pos.y, pos.z]
	save["checkpoint_yaw"] = yaw
	save["checkpoint"] = name


func get_checkpoint_pos() -> Vector3:
	var p: Array = save.get("checkpoint_pos", [0.0, 0.05, -2.4])
	return Vector3(float(p[0]), float(p[1]), float(p[2]))


func difficulty_mods() -> Dictionary:
	match int(settings.get("difficulty", 1)):
		0:
			return {"speed": 0.85, "sight": 0.85, "damage": 0.7, "battery": 0.85}
		2:
			return {"speed": 1.10, "sight": 1.15, "damage": 1.3, "battery": 1.2}
	return {"speed": 1.0, "sight": 1.0, "damage": 1.0, "battery": 1.0}
