# Testing Report - Ultimate Open World Car Life (Game 01)

Date: 2026-12-30

## Automated test (actually run)

Command:

```bash
godot --headless --path . -- --smoke-test
```

The test boots the real main scene (`Scenes/Main.tscn` + `Main.gd` with all
autoloads), builds the world, and drives the game through its own code paths.
Physics runs at 2x time scale in a fixed-step loop; total run time about 70 s.

Result of the final run: **99 passed, 0 failed** (exit code 0).
Full log: [`smoke_test_log.txt`](smoke_test_log.txt).

### What passed (99 checks)

- **World build:** blocks built, terrain and road meshes, triangles within
  budget, **0 bad-winding triangles** out of 69,708 checked; car meshes also 0 bad.
- **Ground / collision probes:** road surface ray hits road at the right height,
  bridge deck present over the river, river bed present under the bridge,
  mountain road has ground beneath, village road is on ground, parking lot
  is flat.
- **Driving physics (real `VehicleBody3D`):**
  - acceleration: 0 -> 159.8 km/h in 6 s with the starter car
  - car stays on ground (y = -0.12 while driving)
  - steering left changes heading to the left (+0.649 rad)
  - braking from 149.1 km/h comes to a stop (and then reverses while held)
  - reverse works (forward_speed < -1.5 m/s) and gear indicator shows R
  - releasing brake lets the car coast down
  - handbrake applies brake force (9775 N)
  - headlights toggle, indicators cycle, crash signal emits and costs body
    condition, fuel decreases under throttle, refuelling at a station raises
    fuel and costs money, damage/repair logic.
- **Camera:** all 5 modes (Chase Far, Chase Near, Hood, Top, Orbit) activate and
  the rig moves with the car; distance/FOV settings apply.
- **Walking mode:** exit car puts the walker on the ground, walker moves with
  touch input, enter car returns to driving.
- **Traffic and world life:** 14 AI cars and 12 pedestrians spawned, traffic
  signal states change, AI cars stop on red, time of day and weather change.
- **Missions:** parking (stop in zone timer), precision test, city checkpoint
  rush (all checkpoints -> completed, first-time reward 900 paid), delivery,
  highway sprint (speed hold above 135 km/h for 4.5 s, reward 800),
  bridge time trial, landmark explorer; mission fail on timeout; free drive
  ignores mission logic.
- **Economy / garage / save:** fresh save state, buy sedan (price deducted),
  upgrade engine and brakes, buy is rejected for an unaffordable car without
  changing money, garage selection, save -> `user://` file written -> reload ->
  money, owned cars, upgrades and finished missions persisted.
- **Audio:** 16 WAV files existed and loaded; buses exist; music switches
  between menu and drive; separate volume setters work.
- **Back button (BackManager -> UIManager):**
  submenu -> one step back; submenu opened from pause -> pause; playing -> pause;
  pause -> resume; main menu first press -> exit warning without quitting;
  second press within 2 s -> quit; debounce ignores duplicate event.
- **UI:** all 36 menu buttons connected (0 unconnected), all 11 HUD touch
  controls inside the 1280 x 720 safe area, HUD shows speed/gear/money, pause
  and result panels open and close, showroom car placed on the pad for the menu.

## Not verified (no hardware in this environment)

| Item | Why not verified |
|------|------------------|
| On-screen visuals (models, lighting, night, rain, UI layout) | headless Linux machine, no display or GPU |
| Frame rate on a phone / Low-Medium-High difference in FPS | no Android device |
| Installing and launching the APK | no Android device or emulator |
| Touch feel, accelerometer steering | no device |
| Release APK signature check by Android itself | only `apksigner verify` was run |
| Audio output | no sound device |

## APK verification done here

`apksigner verify --verbose --print-certs` (release): Verifies, v2 + v3
signature schemes, 1 signer CN=NEXTGEN GAMES.
`aapt2 dump badging`: package `com.nextgengames.ultimatecarlife`,
versionCode 1, versionName 1.0.0, targetSdk 36, label "Ultimate Car Life",
native-code arm64-v8a + armeabi-v7a. Manifest: landscape orientation.
APK contains scripts (`.gdc`), audio, textures, fonts and icons.

## Bugs found by the test and fixed

1. Positive `engine_force` drove the car backwards -> negated force.
2. Brake force was 34-56 N (raw spec value) -> scaled by 230.
3. Reverse was nearly as fast as forward -> limited to 32 % of top speed.
4. No coasting drag -> 6 % engine braking above 0.8 m/s (off near standstill
   to avoid low-speed brake jitter).
5. Parking stop timer flickered at standstill -> also accepts planar speed
   below 0.7 m/s.
6. Winding errors in ribbons, walls, river quads, stripes and crosswalks ->
   fixed in `MeshKit.gd` / `World.gd`; now 0 bad triangles.
7. Stat panel assumed `owned` stat existed -> removed.
8. Panel rounded-rect parameter order was swapped -> fixed.
