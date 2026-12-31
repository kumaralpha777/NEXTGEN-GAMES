# Development Report – ECHOES: LOST PLANET SURVIVAL

**Project:** NEXTGEN GAMES – Project 02  
**Version:** 1.0.0  
**Date:** 2026-12-30  
**Branch:** `freebuff/43012a907b3cf70ced2ac6e9`  
**Folder:** `02-ECHOES-LOST-PLANET-SURVIVAL/`

## 1. Goal

Deliver a complete, offline, single-player Android 3D sci-fi survival game with exploration, crafting, base building, distinct creature AI, scanning/research, a drone companion, ten missions, day/night and weather, cinematic intro, procedural audio, save/load, settings/accessibility, centralised Back handling, and a real installable APK.

Constraint: the build machine had no Unity, Godot or Android Studio. It had Node.js, a JDK 17 download and Android SDK command-line tools.

## 2. Technical approach

**Engine choice:** a Three.js 0.188.0 WebGL 2 game bundled with esbuild into one JavaScript file, hosted inside a native Android WebView shell. This gave:

- a real 3D game with a full custom game loop, terrain, lighting and shaders that runs on every modern Android phone (WebGL 2 is supported since Android 7-era devices);
- a genuine, small, offline APK (254 KB) with no engine licence or runtime download;
- fast, repeatable testing in desktop Chromium, including software-WebGL headless QA;
- direct Android SDK build (`aapt2` → `javac` → `d8` → `zipalign` → `apksigner`) without Gradle or AndroidX.

**Android shell:** `MainActivity.java` (≈170 lines, package `com.nextgengames.echoes`) hosts a full-screen hardware-accelerated WebView (`file:///android_asset/www/index.html`), hides system bars in immersive sticky mode, keeps the screen on, and enables DOM storage for saves. No permissions are requested — the game is fully offline.

**Back handling:** the manifest disables the predictive-back callback, so both the hardware Back button and the back gesture call `onBackPressed()`, which calls `window.NGEchoesBack()` in the game. All Back decisions live in one JavaScript handler (`Game.handleBack`):
- cinematic → skip intro
- any overlay/panel → close top overlay (death screen requires a choice)
- character select → main menu
- gameplay → open Pause Menu
- main menu/splash → first Back shows `Press back again to exit`; a second Back within 2 s calls `window.EchoesNative.exitApp()`, a native bridge injected with `addJavascriptInterface` in `MainActivity` that calls `finish()` on the UI thread and closes the app.

Browser QA stubs `window.EchoesNative.exitApp` and verifies the toast text and that the second Back calls the bridge exactly once.

**Lifecycle:** `onPause` calls `window.NGEchoesLifecycle('pause')` (auto-opens Pause, saves, suspends WebAudio) and `WebView.onPause()`; `onResume` restores the WebView and notifies the game.

## 3. Game architecture

| Module | Responsibility |
|---|---|
| `src/main.js` (1,150 lines) | `Game` controller: renderer/camera, game loop, input (touch joystick, look drag, keyboard, mouse), third-person camera with terrain/obstacle collision, player movement/jump, survival application, interactions, scanning, drone launch, crafting/building UI flow, save/load, overlays, Back handling, settings, lifecycle. |
| `src/systems.js` | Pure logic separated for unit testing: `createNewState`, inventory, item use, recipes (`startCraft`/`tickCraft`), building costs/placement, `tickSurvival`, `respawn`, `scanTarget`, mission progression (`recordEvent`, `resolveMissions`, `objectiveProgress`), `serializeSave`, `validateSave`. |
| `src/data_items.js` | 22 items in 7 categories, 11 recipes, 8 structures, 4 characters with perks, 3 difficulties. |
| `src/data_world.js` | 7 regions, landmarks, 10 missions with rewards and markers, 6 species, 11 spawn groups (20 creatures), 24 research entries, 3 echo logs, finale text. |
| `src/world_data.js` | 93 hand-placed resource nodes with yields and labels. |
| `src/terrain.js`, `world.js`, `props.js`, `landmarks.js` | Deterministic heightfield terrain (hills, mountains, lake basin, crash site), water, roads, trees/rocks/grass, resource node meshes and glow, landmarks (wreck, beacon, Helios facility, ruins, obelisk, cavern), building meshes, obstacle and collision queries, environment (sun/moon, sky, fog, weather particles). |
| `src/entities.js` | Articulated player rig, drone companion (follow / assist / return, spotlight, battery), 6 creature meshes and the `Creature` AI state machine. |
| `src/audio.js` | Procedural WebAudio music beds and ~30 synthesised sound effects; no audio files. |
| `src/cinematic.js` | 9-scene canvas cinematics with skip/next; original story text. |
| `src/ui.js` + `public/*` | HUD, radar minimap, world map, inventory, crafting, build, journal, research DB, settings, text modal, pause/death/exit/finale overlays, scan card, toasts, portrait overlay. |
| `scripts/build_web.mjs` | Bundles `src/main.js` with esbuild (IIFE, minified, target es2019) to `AndroidApp/app/src/main/assets/www/game.js`, copies `public/*`. |

State is a single plain object (`state`) containing player, vitals, inventory, flags, nodes, research, completed missions, mission index, buildings, discovered regions, stats, weather, day time and play time. It serialises directly to localStorage under `echoes_lps_save_v1`, and `validateSave` clamps and sanitises every field.

## 4. Feature implementation notes

- **Cinematic:** 9 scenes of vector/canvas art (stars, planet, ship, crash, pod, beacon, forest, signal, title), roughly 4 s each, with SKIP INTRO and NEXT.
- **World:** radius 114 m playable terrain; height data baked into a grid with bilinear lookup; lake at (-42, 36); 7 regions with distinct palettes, temperatures and names; day length 540 s; weather cycles automatically and affects temperature, oxygen use and creature detection.
- **Survival:** six vitals with difficulty multipliers and character perks; habitat and oxygen generator restore oxygen, energy generator restores energy/heat, shelter warms; zero oxygen/food/water or extreme temperature causes damage. Death opens a respawn / main menu screen; respawn at habitat or crash camp with partial vitals and 3.2 s grace.
- **Interaction:** context-sensitive `getContext()` picks the best nearby node, interactable or building and updates the `INTERACT` label, hint and sound; 0.35 s cooldown.
- **Scanner:** forward-cone target scoring, range 10.5 m (15.5 m with upgrade), scan card with discovery text, cooldown 0.9 s. Drone launch costs 15% battery, flies to the nearest unscanned target within 27 m, hovers 1.5 s, completes the scan and returns; battery recharges 2.3/s (3.2/s upgraded).
- **Creatures:** 11 spawn groups, 20 creatures, deterministic seeded wandering around a home point with explore/patrol excursions. AI states: idle, patrol, explore, detect, chase, attack, flee, return, plus shade (Glimmer Stalker shadows the player). Passive grazers flee; Warden defends its territory; Sprinter pack-hunts with a leash, flees when below 35% health; Cragmaw is an apex predator; Night Shade is bolder at night; Glimmer Stalker is harmless and curious. Each has distinct low-poly mesh, animation, sounds and scan entry.
- **Missions:** ten ordered missions with rewards and dynamic markers (glimmer stalker, echo logs, build site). Mission 4 requires crafting a habitat panel and placing a habitat. Finale shows mission/research/region/structure stats and unlocks free exploration.
- **Saving:** autosave every 12 s, on mission and scan events, on pause and on lifecycle pause. Save validation rejects corrupt JSON, wrong version, non-finite values, unknown items or recipes, out-of-bounds coordinates and clamps counts.
- **UI/accessibility:** large touch targets, safe-area insets, `prefers-reduced-motion` respected for UI animations where CSS supports it, left-handed layout mirror, adjustable sensitivity, invert-Y, camera distance/shake, quality presets with pixel-ratio caps, 30/60 FPS cap, first-person toggle, flashlight and drone spotlight toggles. Portrait shows a rotate prompt.
- **Optimisation:** merged/instanced foliage and terrain geometry, low-poly models, pixel-ratio caps, 30 FPS option, render skip while paused, fog-limited draw distance, object pooling in weather particles.

## 5. Defects found and fixed during this build

| # | Defect | Impact | Fix |
|---|---|---|---|
| 1 | `electronic_component` item missing from `ITEMS` | Mission 4 reward and electronics recipes were invalid | Added the item to `data_items.js` |
| 2 | `makeRng` produced negative seeds for spawns with negative coordinates | All creatures at negative X (grazers, sprinters, nightshade, glimmer stalker) had `NaN` positions and could attack from spawn | Seed is now `(abs(floor(seed)) % 2147483646) + 1` in `entities.js` |
| 3 | Sickle Sprinter pack spawned close enough to reach the first supply crate | New players were killed while idle near the crash site | Moved the pack spawn to (-38, -10) r=8 |
| 4 | `syncOverlays()` compared element ids (`pauseMenu`, `deathOverlay`, `finaleOverlay`) with overlay names (`pause`, `death`, `finale`) | Pause, death and finale overlays existed in state but stayed visually hidden | Added an explicit overlay-name → element-id map |
| 5 | Settings panel could not render from the main menu because `renderPanelTop()` required game state | Menu Settings was blank | Allow `settings` when no game state exists |
| 6 | Wild creature `explore` timer bug (reset or ignored duration) | Creatures could get stuck exploring or return to idle immediately | Patched state timer assignment in `Creature.update` |
| 7 | Placeholder/mismatched `NODE_YIELDS` entries | Wrong yields for a few nodes | Removed placeholders; unit data-integrity test checks all node yields |
| 8 | Missing favicon caused a 404 console error | Noise in QA logs | Added inline SVG favicon |
| 9 | No native exit bridge for the main-menu double Back | Second Back could not close the Android activity | Added `EchoesNative.exitApp()` JavaScript interface in `MainActivity` (`finish()` on the UI thread) |

## 6. Security and privacy

- No INTERNET, location, storage, camera or microphone permission.
- No third-party SDKs, trackers, ads or network calls in the game bundle.
- Save data is validated on load; no `eval` of save data; text is rendered via `textContent` except controlled static templates.
- Release keystore is generated locally under `/tmp/echoes-build` and is **not** in the repository; `.gitignore` blocks keystores and build output. The upload was done over HTTPS to GoFile.

## 7. Artifacts

| Artifact | Location |
|---|---|
| Signed release APK (254 KB, v2+v3 signed) | `release/NEXTGEN_ECHOES_LOST_PLANET_SURVIVAL.apk`, `Builds/…` |
| GoFile URL | `release/APK_DOWNLOAD_LINK.txt` → https://gofile.io/d/yWKy0pea |
| Web bundle | `AndroidApp/app/src/main/assets/www/` (`game.js` 727.5 KB) |
| Screenshots (21) | `Documentation/screenshots/` |
| Test logs | `Documentation/test_logs/` |

## 8. Known limitations / next steps

1. **No on-device test:** the APK was not installed on a phone or emulator. Touch feel, frame rate on real GPUs, WebView localStorage persistence, audio unlock, notches, the Back gesture and the native exit bridge need a quick device pass.
2. **Gradle files are not included:** the release is built by `AndroidApp/build_apk.sh` using SDK tools directly. Android Studio users can import the `app/src/main` sources into a new Gradle project if preferred.
3. **No cloud saves or multiplayer** by design (single-player offline game).
4. **Creature/NPC models are stylised low-poly** and animations are procedural rather than skeletal clips.
