extends Node
## AudioManager (autoload) - music, ambience layers, pooled 2D/3D one-shots.
## Uses buses Master -> Music / SFX. Volumes follow GameData.settings.

const DIR := "res://Audio/"
const SFX_POOL := 10
const SFX3D_POOL := 8

var streams: Dictionary = {}
var music_player: AudioStreamPlayer
var amb_players: Dictionary = {}
var _amb_target: Dictionary = {}
var current_music := ""
var current_ambience := ""
var sfx_played := 0

var _sfx_pool: Array[AudioStreamPlayer] = []
var _pool_index := 0
var _pool3d: Array[AudioStreamPlayer3D] = []
var _pool3d_index := 0
var _last_ui_ms := 0


func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	_setup_buses()
	_load_streams()
	music_player = _make_player("Music")
	for name in ["train", "dark", "final"]:
		var p := _make_player("SFX")
		amb_players[name] = p
		_amb_target[name] = 0.0
		p.volume_db = -80.0
	for i in SFX_POOL:
		_sfx_pool.append(_make_player("SFX"))
	for i in SFX3D_POOL:
		var p3 := AudioStreamPlayer3D.new()
		p3.bus = "SFX"
		p3.max_distance = 26.0
		p3.unit_size = 4.0
		p3.attenuation_model = AudioStreamPlayer3D.ATTENUATION_INVERSE_DISTANCE
		add_child(p3)
		_pool3d.append(p3)
	GameData.settings_changed.connect(apply_volumes)
	apply_volumes()


func _setup_buses() -> void:
	for bus_name in ["Music", "SFX"]:
		if AudioServer.get_bus_index(bus_name) == -1:
			AudioServer.add_bus()
			var idx := AudioServer.bus_count - 1
			AudioServer.set_bus_name(idx, bus_name)
			AudioServer.set_bus_send(idx, "Master")


func _make_player(bus: String) -> AudioStreamPlayer:
	var p := AudioStreamPlayer.new()
	p.bus = bus
	add_child(p)
	return p


func _load_streams() -> void:
	var dir := DirAccess.open(DIR)
	if dir == null:
		return
	for f in dir.get_files():
		if f.ends_with(".wav") or f.ends_with(".wav.import"):
			var name := f.trim_suffix(".import").trim_suffix(".wav")
			var path := DIR + name + ".wav"
			if streams.has(name) or not ResourceLoader.exists(path):
				continue
			var s = load(path)
			if s is AudioStream:
				streams[name] = s


func apply_volumes() -> void:
	var s: Dictionary = GameData.settings
	_set_bus("Master", float(s.get("master", 1.0)))
	_set_bus("Music", float(s.get("music", 0.8)))
	_set_bus("SFX", float(s.get("sfx", 0.9)))


func _set_bus(bus_name: String, linear: float) -> void:
	var idx := AudioServer.get_bus_index(bus_name)
	if idx < 0:
		return
	AudioServer.set_bus_mute(idx, linear <= 0.001)
	AudioServer.set_bus_volume_db(idx, linear_to_db(maxf(linear, 0.001)))


# -------------------------------------------------------------------- music
func play_music(name: String, fade: float = 1.2) -> void:
	if name == current_music:
		return
	current_music = name
	var s: AudioStream = streams.get(name)
	if s == null:
		music_player.stop()
		return
	music_player.stream = s
	music_player.volume_db = -40.0
	music_player.play()
	_fade_player(music_player, -7.0, fade)


func stop_music(fade: float = 1.0) -> void:
	current_music = ""
	var tw := create_tween()
	tw.tween_property(music_player, "volume_db", -50.0, fade)
	tw.tween_callback(music_player.stop)


func _fade_player(p: AudioStreamPlayer, target_db: float, fade: float) -> void:
	var tw := create_tween()
	tw.tween_property(p, "volume_db", target_db, maxf(fade, 0.05))


# ----------------------------------------------------------------- ambience
func set_ambience(layers: Array, fade: float = 1.5) -> void:
	current_ambience = ",".join(layers)
	for name in amb_players.keys():
		_amb_target[name] = 1.0 if (name in layers) else 0.0
		var p: AudioStreamPlayer = amb_players[name]
		if _amb_target[name] > 0.0 and p.stream == null:
			var s: AudioStream = streams.get("amb_%s_loop" % name)
			if s != null:
				p.stream = s
				p.volume_db = -50.0
				p.play()
		var tw := create_tween()
		tw.tween_property(p, "volume_db", -12.0 if _amb_target[name] > 0.0 else -60.0, maxf(fade, 0.05))
		if _amb_target[name] <= 0.0:
			tw.tween_callback(p.stop)


func play_rain(on: bool) -> void:
	if on and current_rain:
		return
	current_rain = on
	var p := _rain_player
	if p == null:
		p = _make_player("SFX")
		p.stream = streams.get("amb_rain_loop")
		_rain_player = p
	if on:
		p.volume_db = -50.0
		p.play()
		_fade_player(p, -9.0, 1.5)
	else:
		_fade_player(p, -60.0, 1.2)
		var tw := create_tween()
		tw.tween_interval(1.3)
		tw.tween_callback(p.stop)

var current_rain := false
var _rain_player: AudioStreamPlayer


# ----------------------------------------------------------------- one-shots
func sfx(name: String, volume_db: float = 0.0, pitch: float = 1.0) -> void:
	var s: AudioStream = streams.get(name)
	if s == null:
		return
	var p := _sfx_pool[_pool_index]
	_pool_index = (_pool_index + 1) % _sfx_pool.size()
	p.stream = s
	p.volume_db = volume_db
	p.pitch_scale = pitch
	p.play()
	sfx_played += 1


func ui(name: String = "ui_click") -> void:
	var now := Time.get_ticks_msec()
	if now - _last_ui_ms < 40:
		return
	_last_ui_ms = now
	sfx(name, -4.0)


func sfx3d(name: String, pos: Vector3, volume_db: float = 0.0, pitch: float = 1.0, max_dist: float = 22.0) -> void:
	var s: AudioStream = streams.get(name)
	if s == null:
		return
	if not is_inside_tree():
		return
	var p := _pool3d[_pool3d_index]
	_pool3d_index = (_pool3d_index + 1) % _pool3d.size()
	p.stream = s
	p.global_position = pos
	p.volume_db = volume_db
	p.pitch_scale = pitch
	p.max_distance = max_dist
	p.play()
	sfx_played += 1


func make_3d_player(name: String, parent: Node, pos: Vector3, volume_db: float = 0.0, loop: bool = true, max_dist: float = 18.0) -> AudioStreamPlayer3D:
	var p := AudioStreamPlayer3D.new()
	p.bus = "SFX"
	p.stream = streams.get(name)
	p.volume_db = volume_db
	p.max_distance = max_dist
	p.unit_size = 3.0
	p.global_position = pos
	parent.add_child(p)
	p.global_position = pos
	if loop and p.stream != null:
		p.finished.connect(func(): if p.stream != null: p.play())
	p.play()
	return p


func has_stream(name: String) -> bool:
	return streams.has(name)
