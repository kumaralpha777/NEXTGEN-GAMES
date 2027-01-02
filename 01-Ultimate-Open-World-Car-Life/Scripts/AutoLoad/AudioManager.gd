extends Node
## Autoload: audio buses, music, sound effects, engine / ambient loops.

const SOUNDS := [
	"engine_loop", "horn", "crash", "skid", "rain_loop", "ambient_loop",
	"ui_click", "ui_back", "ui_open", "checkpoint", "cash", "success", "fail",
	"engine_start", "music_menu", "music_drive"
]
const LOOPING := ["engine_loop", "skid", "rain_loop", "ambient_loop", "music_menu", "music_drive"]
const BUSES := ["Music", "Engine", "SFX", "Ambient"]

var _streams: Dictionary = {}
var _sfx: Array = []
var _sfx_next := 0
var _music: AudioStreamPlayer
var _engine: AudioStreamPlayer
var _ambient: AudioStreamPlayer
var _rain: AudioStreamPlayer
var _skid: AudioStreamPlayer
var current_music := ""
var rain_target := 0.0
var rain_level := 0.0
var available := true


func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	_setup_buses()
	_load_streams()
	_make_players()
	if not GameData.settings_changed.is_connected(apply_volumes):
		GameData.settings_changed.connect(apply_volumes)
	apply_volumes()


func _setup_buses() -> void:
	for b in BUSES:
		if AudioServer.get_bus_index(b) == -1:
			AudioServer.add_bus()
			var idx := AudioServer.bus_count - 1
			AudioServer.set_bus_name(idx, b)
			AudioServer.set_bus_send(idx, "Master")


func _load_streams() -> void:
	for n in SOUNDS:
		var path := "res://Audio/%s.wav" % n
		var s = load(path)
		if s == null:
			push_warning("Missing audio: " + path)
			continue
		if s is AudioStreamWAV and LOOPING.has(n):
			s.loop_mode = AudioStreamWAV.LOOP_FORWARD
			s.loop_begin = 0
			s.loop_end = int(round(s.get_length() * s.mix_rate))
		_streams[n] = s


func _make_players() -> void:
	for i in 14:
		var p := AudioStreamPlayer.new()
		p.bus = "SFX"
		add_child(p)
		_sfx.append(p)
	_music = _make_loop_player("Music", "Music")
	_engine = _make_loop_player("Engine", "Engine")
	_ambient = _make_loop_player("Ambient", "Ambient")
	_rain = _make_loop_player("Ambient", "Ambient")
	_skid = _make_loop_player("SFX", "SFX")
	_engine.stream = _streams.get("engine_loop")
	_ambient.stream = _streams.get("ambient_loop")
	_rain.stream = _streams.get("rain_loop")
	_skid.stream = _streams.get("skid")
	if _ambient.stream != null:
		_ambient.volume_db = -10.0
		_ambient.play()
	if _rain.stream != null:
		_rain.volume_db = -80.0
		_rain.play()
	if _skid.stream != null:
		_skid.volume_db = -80.0
		_skid.play()


func _make_loop_player(bus: String, node_name: String) -> AudioStreamPlayer:
	var p := AudioStreamPlayer.new()
	p.name = node_name
	p.bus = bus
	add_child(p)
	return p


func apply_volumes() -> void:
	var map := {"Music": float(GameData.setting("music")), "Engine": float(GameData.setting("engine")), "SFX": float(GameData.setting("sfx")), "Ambient": float(GameData.setting("sfx")) * 0.8}
	for b in map:
		var idx := AudioServer.get_bus_index(b)
		if idx < 0:
			continue
		var v: float = clampf(float(map[b]), 0.0, 1.0)
		AudioServer.set_bus_mute(idx, v <= 0.001)
		AudioServer.set_bus_volume_db(idx, linear_to_db(maxf(v, 0.001)))


# ---------------------------------------------------------------------------
# One shot effects
# ---------------------------------------------------------------------------
func play_sfx(sound: String, vol_db: float = 0.0, pitch: float = 1.0) -> void:
	if not _streams.has(sound):
		return
	var p: AudioStreamPlayer = null
	for i in _sfx.size():
		var cand: AudioStreamPlayer = _sfx[(_sfx_next + i) % _sfx.size()]
		if not cand.playing:
			p = cand
			_sfx_next = (_sfx_next + i + 1) % _sfx.size()
			break
	if p == null:
		p = _sfx[_sfx_next]
		_sfx_next = (_sfx_next + 1) % _sfx.size()
	p.stream = _streams[sound]
	p.volume_db = vol_db
	p.pitch_scale = clampf(pitch, 0.3, 3.0)
	p.play()


# ---------------------------------------------------------------------------
# Music
# ---------------------------------------------------------------------------
func play_music(track: String) -> void:
	if current_music == track and _music.playing:
		return
	var s = _streams.get(track)
	if s == null:
		return
	current_music = track
	_music.stream = s
	_music.volume_db = -30.0
	_music.play()
	var tw := create_tween()
	tw.tween_property(_music, "volume_db", 0.0, 0.9)


func stop_music() -> void:
	if not _music.playing:
		return
	current_music = ""
	var tw := create_tween()
	tw.tween_property(_music, "volume_db", -50.0, 0.5)
	tw.tween_callback(_music.stop)


# ---------------------------------------------------------------------------
# Engine / vehicle loops
# ---------------------------------------------------------------------------
func engine_start() -> void:
	if _engine.stream == null:
		return
	if not _engine.playing:
		_engine.volume_db = -24.0
		_engine.pitch_scale = 0.6
		_engine.play()
	play_sfx("engine_start", -8.0)


func engine_update(rpm: float, throttle: float) -> void:
	if _engine.stream == null:
		return
	_engine.pitch_scale = 0.55 + clampf(rpm, 0.0, 1.2) * 1.35
	_engine.volume_db = lerpf(-22.0, -5.0, clampf(rpm * 0.45 + throttle * 0.55, 0.0, 1.0))


func engine_stop() -> void:
	if _engine.playing:
		_engine.stop()


func set_skid(amount: float) -> void:
	if _skid.stream == null:
		return
	_skid.volume_db = lerpf(-80.0, -8.0, clampf(amount, 0.0, 1.0))
	_skid.pitch_scale = 0.9 + 0.25 * clampf(amount, 0.0, 1.0)


func set_rain(amount: float) -> void:
	rain_target = clampf(amount, 0.0, 1.0)


func _process(delta: float) -> void:
	rain_level = move_toward(rain_level, rain_target, delta * 0.35)
	if _rain.stream != null:
		_rain.volume_db = lerpf(-80.0, -6.0, rain_level)
