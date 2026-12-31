# NEXTGEN GAMES - Game 01 - Ultimate Open World Car Life

A 3D open world driving and virtual car-life game for Android (landscape).
Built with **Godot 4.8** (GL Compatibility renderer, GDScript only, no external plugins).

## Highlights

- **Open world:** 8 x 8 block modern city (downtown towers, commercial, residential),
  ring highway with 4 splits, river with 3 bridges, village east of the river,
  mountain road with switchbacks to a viewpoint, parks, parking lots, construction
  sites, 3 fuel stations and a player garage.
- **Traffic and life:** 14 AI vehicles that obey traffic lights, 25 signalized
  intersections with live red / yellow / green lamps, 12 pedestrians, day / night
  cycle, clear / cloudy / rain / fog weather with wet roads, rain particles,
  headlights and pooled street lights.
- **Vehicles:** 10 drivable cars in 8 categories (Hatchback, Sedan, SUV, Pickup,
  Off-road, Muscle, Sports, Supercar, Hypercar) with wheel based physics
  (`VehicleBody3D` + `VehicleWheel3D`), different mass, power, grip and steering,
  3 upgrade types per car (Engine, Handling, Brakes).
- **Driving:** acceleration, braking, reverse, automatic gears, wheel rotation,
  suspension, engine braking, handbrake, damage, fuel + refuelling, headlights,
  brake lights, indicators, horn, crash effects.
- **Car life:** player profile, name, 3 characters, on-foot walking mode, money,
  XP / level, 10-car garage, ownership, upgrades, statistics, local save.
- **8 missions:** Free Driving, Parking Challenge, Precision Test, City Checkpoint
  Rush, City Delivery Run, Highway Sprint, Bridge Time Trial, Landmark Explorer.
- **Camera:** Chase Far, Chase Near, Hood / cockpit, Top down and menu orbit,
  with SpringArm collision and adjustable distance / height / FOV.
- **UI / UX:** splash, loading, main menu, garage, missions, profile, map, settings,
  pause, exit dialog, result panel, HUD with speedometer, gear, fuel, body
  condition, mission panel, mini-map and navigation arrow, multi-touch controls.
- **Android Back:** one central manager for hardware Back and Back gesture (see below).
- **Performance:** quality presets Low / Medium / High, merged static geometry,
  MultiMesh trees / signal lamps, pooled lights, pooled AI, low-poly vehicles.

## Controls

| Action | Touch | Keyboard |
|--------|-------|----------|
| Accelerate | GO | W / Up |
| Brake then reverse | STOP | S / Down |
| Steer | `<` `>` | A / D or Left / Right |
| Reverse | REV (while stopped) | S / Down (while stopped) |
| Handbrake | HB | Space |
| Camera | CAM | C |
| Horn | HORN | H |
| Lights | LAMP | L |
| Indicators | - | Q / Z |
| Reset car to road | RESET | R |
| Exit / enter car | EXIT CAR / ENTER CAR | - |
| Pause | II | Esc |

Touch layout: steering on the bottom left, pedals on the bottom right, quick
actions in a column on the right edge. All touch targets are at least 70 px.

## Android Back button

Handled in one place (`Scripts/AutoLoad/BackManager.gd` -> `UIManager.handle_back()`):

1. In a submenu (Garage, Missions, Profile, Settings, Map): returns exactly one screen.
2. In a submenu opened from the pause menu: returns to the pause menu.
3. While playing: opens the pause menu. In pause: resumes.
4. In the exit dialog or mission result: closes the dialog.
5. On the main menu: first press shows "Press back again to exit"; a second press
   within 2 seconds saves and exits.
6. Duplicate OS back events are debounced (280 ms).

## Project Structure

```
01-Ultimate-Open-World-Car-Life/
├── project.godot               Godot project (autoloads, landscape, GL Compatibility)
├── export_presets.cfg          Android export preset (no secrets inside)
├── Scenes/Main.tscn            Entry scene (root node with Main.gd)
├── Scripts/
│   ├── AutoLoad/               GameData (save), AudioManager, BackManager
│   ├── Core/                   Main, World, WorldLayout, MeshKit, CarKit, CarCatalog,
│   │                           PlayerCar, Walker, CameraRig, Traffic, MissionManager
│   ├── UI/                     UIKit (theme), HUD, UIManager
│   └── Tools/SmokeTest.gd      Automated headless test (99 checks)
├── Assets/                     icon, launcher icons, textures, fonts (OFL)
├── Audio/                      Original synthesized WAV sounds and music (16 files)
├── Materials/water.gdshader    River water shader
├── UI/, Prefabs/, Settings/    Reserved for future UI scenes / prefabs / presets
├── Tools/generate_assets.py    Regenerates textures, icons and audio
├── Documentation/              Build instructions, test report, release notes
└── release/                    Build output and APK download link
```

The world, city blocks, buildings, cars, trees and props are generated in code at
load time (about 0.3 - 0.5 s on a desktop class CPU), so there are no huge model
files in the repository.

## Build Instructions

Requirements: Godot 4.8 (standard build), JDK 17, Android SDK with
platform-tools, build-tools 36.1.0, platforms android-35 and android-36,
Godot 4.8 Android export templates (`android_debug.apk`, `android_release.apk`,
`android_source.zip`).

```bash
# 1. import assets (creates .godot cache)
godot --headless --path . --import

# 2. automated test (headless, no device needed)
godot --headless --path . -- --smoke-test

# 3. Android builds
godot --headless --path . --export-debug "Android" release/build/NEXTGEN_Ultimate_Open_World_Car_Life_debug.apk
godot --headless --path . --export-release "Android" release/build/NEXTGEN_Ultimate_Open_World_Car_Life.apk
```

Release signing: add `keystore/release`, `keystore/release_user` and
`keystore/release_password` to the Android preset **locally** (never commit them).
Without them Godot signs with the local debug keystore.

Details: [`Documentation/BUILD_INSTRUCTIONS.md`](Documentation/BUILD_INSTRUCTIONS.md).

## Tests

`godot --headless --path . -- --smoke-test` runs 99 automated checks:
world construction and triangle winding, collision probes (city, bridge, river,
mountain), traffic and signals, audio loading, driving physics (acceleration,
steering, braking, reverse, handbrake, lights, damage, fuel), camera modes,
walking mode, missions (complete, reward, timeout), back-button navigation,
garage / upgrades / save-load persistence and UI wiring.

Result: **99 passed, 0 failed** (see `Documentation/TESTING_REPORT.md`).

Not verified: on-screen rendering quality, FPS on a real Android device and
APK installation, because this build environment has no display, GPU or Android
device. Check those items on your phone.

## APK Download

After the release build, the GoFile.io link is saved in
[`release/APK_DOWNLOAD_LINK.txt`](release/APK_DOWNLOAD_LINK.txt).

## Credits and Licenses

- Fonts: **Orbitron** and **Rajdhani** (SIL Open Font License 1.1), see `Assets/fonts/OFL-*.txt`.
- Textures, icons, sounds and music: generated by `Tools/generate_assets.py`
  (original work, no third-party samples).
- Engine: Godot Engine 4.8 (MIT license).
