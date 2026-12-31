# ECHOES: LOST PLANET SURVIVAL

**NEXTGEN GAMES – Project 02** · Single-player · Offline · Android 7.0+ (API 24) · Landscape 3D survival / exploration / crafting / base building

You are the only survivor of the colony ship **ISV Ariadne**, downed on the uncharted planet **ECHO-7**. Collect supplies, scan alien life, craft tools, build a habitat, restore a research facility, wake an ancient signal obelisk, and recover three echo logs that reveal what happened to the first expedition.

| | |
|---|---|
| **APK download (GoFile)** | https://gofile.io/d/yWKy0pea |
| **APK in repo** | `release/NEXTGEN_ECHOES_LOST_PLANET_SURVIVAL.apk` (also `Builds/`) |
| **Size / SHA-256** | 254 KB · `d2592e69b8e0436faec0862a322c9e08614008b4b3a89ece07ef095bc888f9d9` |
| **Engine** | Three.js 0.188.0 (WebGL 2) game bundle hosted in a native Android WebView shell |
| **System requirements** | Android 7.0+ with WebGL 2 (all modern phones), ~10 MB free RAM, no network needed |

## Install and play

1. Open the GoFile link (or copy `release/NEXTGEN_ECHOES_LOST_PLANET_SURVIVAL.apk` to your phone).
2. Allow "Install unknown apps" for your browser / file manager.
3. Open the APK and install. Launch **ECHOES: Lost Planet Survival** from the app drawer.
4. Hold the phone in landscape. Choose a survivor and difficulty, or press **CONTINUE** to load your saved expedition.

The app requests **no permissions** (not even INTERNET). All data stays on the device in local WebView storage.

### Controls

| Action | Touch | Keyboard (desktop browser / QA) |
|---|---|---|
| Move | Left virtual stick | `W A S D` |
| Look / camera | Drag on the right half of the screen | Mouse drag on the canvas |
| Sprint | `SPRINT` toggle | `Shift` |
| Crouch | `CROUCH` toggle | `C` |
| Jump | `JUMP` | `Space` |
| Interact / collect / use | Big orange `INTERACT` button | `E` |
| Scan | `SCAN` (drone panel) | `F` |
| Drone assisted scan | `DRONE` | `G` |
| Panels | `INV`, `CRAFT`, `MAP`, `LOG`, `DATA`, `BUILD`, `II` | `I`, `Tab`, `M`, `J`, `B`, `Esc` |
| Back / close / pause | Android Back button or back gesture | `Esc` |

**Back behaviour:** Android hardware Back and back gesture are routed through one handler. In the main menu, the first Back shows exactly `Press back again to exit`; a second Back within 2 seconds exits the app. In gameplay, Back closes the top panel, resumes from pause, or opens the Pause Menu.

## Features

- **9-scene opening cinematic** drawn procedurally on canvas (skip and next controls) + live 3D main menu backdrop.
- **7 world regions**: Crash Landing Zone, Verdant Forest, Obsidian Peaks, Helios Research Facility, Ancient Alien Ruins, Crystal Cavern, and Helix Lake (plus day/night cycle, weather: clear / dust / rain, fog and dynamic lighting).
- **Survival vitals**: health, oxygen, energy, food, water and suit temperature with real environment effects (water, night, storms, shelter, generators).
- **Resources & exploration**: 93 hand-placed resource nodes (iron, copper, rare mineral, energy crystal, alien plant, organic material, berries, water, oxygen canisters, supply crates, salvage), 8 interactable landmarks (wreck zones, ship beacon, lab terminals, resonance conduit, signal obelisk, 3 echo logs).
- **Inventory & crafting**: 22 items, 11 timed recipes, 4 survivors with distinct perks, 3 difficulties. Unique tools and upgrades cannot be crafted twice.
- **Base building**: 8 structures (habitat, storage, oxygen generator, energy generator, crafting station, research station, light, equipment station) with ghost preview, validity checks, rotation and 3D placement.
- **6 creature species with distinct AI** and 20 spawned creatures: passive grazers, territorial Thornback Warden, pack-hunting Sickle Sprinter, apex Cragmaw, night-active Night Shade, and the curious Glimmer Stalker. Behaviour states include patrol, explore, detect, chase, attack, flee, return, and shadowing.
- **Scanner & Research Database**: scan resources, creatures and landmarks for 24 research entries; the drone companion flies to targets for assisted scans, provides light and recharges its battery.
- **10 chained missions** from "Survive the Crash" to "Uncover the Lost Expedition", each with rewards, HUD progress, waypoint tag, minimap and world map markers.
- **Save / load**: validated local save (`echoes_lps_save_v1`), autosave every 12 seconds and on key events, Continue from the main menu, corrupt-save rejection, pause/resume safety.
- **Settings & accessibility**: music, SFX, look sensitivity, invert Y, camera distance, camera shake, quality (low/medium/high), FPS cap (30/60), first-person toggle, left-handed layout, flashlight, drone light.
- **Audio**: fully procedural WebAudio soundtrack and sound effects (no audio assets); UI tap feedback, haptics on supported devices.
- **Touch UI**: virtual joystick, action cluster, HUD, radar minimap, panels, pause/exit/death/finale overlays, portrait "rotate device" overlay, safe-area/notch padding.

## Project layout

```
02-ECHOES-LOST-PLANET-SURVIVAL/
├── AndroidApp/
│   ├── build_apk.sh                  # direct SDK build (aapt2, javac, d8, zipalign, apksigner)
│   └── app/src/main/
│       ├── AndroidManifest.xml
│       ├── java/com/nextgengames/echoes/MainActivity.java   # WebView shell + Back/lifecycle bridge
│       ├── res/                      # strings, colors, theme, launcher icons (mdpi–xxxhdpi)
│       └── assets/www/               # bundled game (generated by scripts/build_web.mjs)
├── src/                              # game source (ES modules)
│   ├── main.js                       # Game controller: loop, input, camera, interactions, save
│   ├── systems.js                    # pure state logic: survival, crafting, building, missions, save validation
│   ├── data_items.js, data_world.js, world_data.js   # items, recipes, buildings, missions, research, nodes
│   ├── world.js, terrain.js, props.js, landmarks.js  # procedural terrain, lake, nodes, landmarks, buildings
│   ├── entities.js                   # player rig, drone, creature AI
│   ├── audio.js, cinematic.js, ui.js # procedural audio, 9-scene intro, HUD/panels/minimap
│   └── public/                       # index.html, style.css, panels.css
├── scripts/build_web.mjs             # esbuild bundle -> AndroidApp assets/www
├── Tests/
│   ├── systems.test.mjs              # 12 Node unit tests
│   └── e2e_browser.mjs               # 53-check Playwright browser QA of the real build
├── Documentation/                    # reports, screenshots, test logs
├── release/                          # signed APK + APK_DOWNLOAD_LINK.txt
└── Builds/                           # copy of the signed APK
```

## Run in a desktop browser (no Android needed)

```bash
cd 02-ECHOES-LOST-PLANET-SURVIVAL
npm ci
npm run build
cd AndroidApp/app/src/main/assets/www
python3 -m http.server 8123
# open http://127.0.0.1:8123/index.html in Chrome / Edge (desktop mode)
```

## Tests

```bash
npm test          # 12 unit tests (node:test) – logic, data integrity, save validation, all 10 missions
```

The browser end-to-end test (`Tests/e2e_browser.mjs`) needs Playwright and a WebGL-capable Chromium; see `Documentation/TESTING_REPORT.md` for the exact environment and results (53/53 checks passed).

## Build the APK

See [Documentation/BUILD_INSTRUCTIONS.md](Documentation/BUILD_INSTRUCTIONS.md).

## Documentation

- [Development Report](Documentation/DEVELOPMENT_REPORT.md)
- [Testing Report](Documentation/TESTING_REPORT.md)
- [Build Instructions](Documentation/BUILD_INSTRUCTIONS.md)
- [Release Notes](Documentation/RELEASE_NOTES.md)

## Verification status (honest summary)

- Unit tests: **12/12 pass**.
- Browser end-to-end QA on the bundled build (headless Chromium, software WebGL): **53/53 checks pass**, no console errors. Screenshots of every major screen are in `Documentation/screenshots/`.
- APK: built, signed (v2 + v3), verified with `apksigner verify` and `aapt2 dump badging`; web bundle and icons confirmed inside the APK.
- **Not verified:** installation and play on a real Android phone or emulator. No device or emulator was available in the build environment. Please install the APK on a device and check touch controls, Back gesture, performance and audio before public release.

---

© NEXTGEN GAMES · Project 02 · Built with Three.js 0.188.0 and the Android SDK command-line tools.
