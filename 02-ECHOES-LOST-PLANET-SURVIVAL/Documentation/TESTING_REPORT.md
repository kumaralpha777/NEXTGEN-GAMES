# Testing Report – ECHOES: LOST PLANET SURVIVAL v1.0.0

Date: 2026-12-30  
Tested build: web bundle `AndroidApp/app/src/main/assets/www/game.js` (727.5 KB) and signed APK `NEXTGEN_ECHOES_LOST_PLANET_SURVIVAL.apk` (259,117 bytes, SHA-256 `d2592e69b8e0436faec0862a322c9e08614008b4b3a89ece07ef095bc888f9d9`).

## Summary

| Check | Result | Notes |
|---|---|---|
| Unit tests (`npm test`, node:test) | **PASS – 12/12** | Pure game logic, data integrity, save validation, full 10-mission chain |
| Browser end-to-end QA (Playwright, real headless Chrome + WebGL) | **PASS – 53/53 checks, 0 FAIL, 0 console errors** | Boots the actual bundled game from the Android assets folder over HTTP |
| Web bundle build (`node scripts/build_web.mjs`) | **PASS** | esbuild bundle + public assets copied |
| APK build (`AndroidApp/build_apk.sh`) | **PASS** | aapt2 compile/link, javac, d8, zipalign, apksigner all exit 0 |
| APK signature (`apksigner verify --verbose`) | **PASS** | Verified with APK Signature Scheme v2 and v3; 1 signer |
| APK manifest/contents (`aapt2 dump badging`, `unzip -l`) | **PASS** | package `com.nextgengames.echoes`, 1.0.0 (1), minSdk 24, targetSdk 34, label, launcher activity, icons, `classes.dex`, `assets/www/*` present; **no permissions requested** |
| GoFile upload | **PASS** | status `ok`, download page https://gofile.io/d/yWKy0pea (259,117 bytes) |
| Install + play on real Android device / emulator | **NOT PERFORMED** | No device or emulator was available in the build environment |

## 1. Unit tests

Command: `npm test` → `node --test Tests/*.test.mjs`  
Log: `Documentation/test_logs/unit_tests.log`  
Result: tests 12, pass 12, fail 0.

Coverage:
1. New state starts at the crash site with basic survival and mission 1.
2. Inventory add, remove and use consumables.
3. Survival drains, refills at oxygen and can kill the player.
4. Sprinting costs energy and energy regenerates at rest.
5. Respawn puts the player at the habitat if one exists.
6. Crafting validates materials, takes time and grants the result.
7. Unique equipment cannot be crafted twice.
8. Building placement checks materials, overlap and deducts cost.
9. Scanning saves research and is idempotent.
10. All ten missions can be completed in order with rewards.
11. Save round trip preserves progress and rejects corrupt data.
12. Data integrity: every node yield, recipe, building, mission, research entry and creature is valid.

## 2. Browser end-to-end QA

Script: `Tests/e2e_browser.mjs` (kept in the repo; run notes below).  
Log: `Documentation/test_logs/e2e_browser_headless.log`.  
Result: **53 PASS, 0 FAIL, `LOGS []`** (no captured console errors or warnings).

Environment:
- Full Chromium binary from Playwright cache, headless, viewport 1280×720, arguments `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader` (software WebGL 2).
- Game served from `AndroidApp/app/src/main/assets/www` via `python3 -m http.server 8123`.
- Because software WebGL renders far below real time, the script pauses 3D drawing for most logic steps (`window.__echoes.skipRender = true`, a QA-only hook) and resumes it briefly for gameplay screenshots. It also advances fixed 1/30 s steps through `window.__echoes.simulate(seconds)` for time-dependent checks (drone flight, crafting timer, jump arc, cooldown clearing). Keyboard, button clicks, panel clicks and Back calls are real DOM input. These hooks do not change game rules and are not bound to any UI control.

Checks performed (in order):
- Splash auto-advances to main menu; Continue disabled without a save.
- Settings opens from the menu; sensitivity slider updates and persists; Back closes settings and stays on the menu.
- Character select opens; cinematic starts; NEXT and SKIP INTRO work; game starts with Idris + Explore difficulty, mission 1, full health.
- Keyboard `W` moves the player; Space jump lifts the player (+1.17 m) and lands.
- Back in gameplay opens the Pause Menu (visible); second Back resumes; Back is consumed by the game.
- HUD Inventory button opens inventory; crafting opens above inventory; Back closes crafting → inventory → gameplay in order.
- Context button shows `COLLECT EMERGENCY SUPPLY CRATE`; clicking INTERACT collects it; missions 1–3 complete in sequence via real collection logic and direct node collections (supplies, oxygen, raw resources).
- Scanning an Energy Crystal with the real SCAN button adds research; scan card appears.
- Drone launch spends battery, flies, scans an Iron Ore Deposit and returns; research 1 → 2.
- Crafting via the real panel: habitat panel recipe starts, timer finishes, item appears.
- Build via the real panel: select habitat → placement ghost valid → PLACE builds it, Mission 4 completes.
- Craft Energy Cell and Repair Tool (timed), activate Ship Beacon consuming one Energy Cell → Mission 5.
- Restore two Lab Terminals with Repair Tool → Mission 6.
- Scan Glimmer Stalker → Mission 7.
- Examine Resonance Conduit → Mission 8; touch Signal Obelisk → Mission 9.
- Recover three Echo Logs (lab, cavern, ruins) via INTERACT; text modal opens for each; after the third, Mission 10 completes and the finale overlay is **visible** with stats (10/10 missions).
- FINALE "CONTINUE EXPLORING" closes into free exploration with `gameComplete = true`.
- Map opens and Back closes only the map; journal and research panels open.
- Save → page reload → Continue enabled → loaded state matches saved inventory, mission, buildings, research and player position.
- Pause → Save & Main Menu → exit confirmation visible → confirm returns to main menu.
- Main menu first Back shows toast exactly `Press back again to exit`; second Back within 2 s calls the stubbed `window.EchoesNative.exitApp` exactly once.

Defects found and fixed during QA (details in `DEVELOPMENT_REPORT.md` §5): settings blank from menu; hidden pause/death/finale overlays caused by id mismatch; creatures at negative-X spawns had NaN positions and killed the player at spawn; Sickle Sprinter pack moved away from the crash site; missing favicon 404; electronic component item; creature explore timer; node yield placeholders.

Screenshots (1280×720) in `Documentation/screenshots/`:
`01_menu`, `02_settings`, `03_charselect`, `04_cinematic`, `05_game_start`, `06_pause`, `07_inventory`, `08_gameplay_collect`, `09_scan_card`, `10_crafting`, `11_build_panel`, `12_build_preview`, `13_habitat_built`, `14_facility`, `15_ruins`, `16_echo_log`, `17_finale`, `18_map`, `19_journal`, `20_research`, `21_loaded_game`.

Visual review: the screenshots were reviewed. Menu, pause, HUD, scan card, build preview, placed habitat, ruins, finale overlay and panels render correctly with the intended sci-fi style. The review covered desktop 1280×720 only; portrait rotate overlay and phone aspect ratios were not visually checked.

### Reproducing the browser test

```bash
cd 02-ECHOES-LOST-PLANET-SURVIVAL
npm ci
npm run build
cd AndroidApp/app/src/main/assets/www && python3 -m http.server 8123 &
cd /path/to/playwright/project   # needs the `playwright` package and a Chromium with WebGL 2
cp 02-ECHOES-LOST-PLANET-SURVIVAL/Tests/e2e_browser.mjs e2e.mjs
CHROME_PATH=/path/to/chrome node e2e.mjs
```

On a machine with a real GPU, the original real-time script version can be used; on software GL expect slow frames and allow the documented hooks.

## 3. APK static verification

Log: `Documentation/test_logs/apk_verification.txt`.

- `aapt2 dump badging`: package `com.nextgengames.echoes`, versionCode 1, versionName 1.0.0, compileSdk 34, minSdk 24, targetSdk 34, label `ECHOES: Lost Planet Survival`, launchable activity `com.nextgengames.echoes.MainActivity`, no `uses-permission` lines.
- `unzip -l`: `AndroidManifest.xml`, `classes.dex` (7,512 bytes, includes MainActivity + `EchoesNative` bridge), `resources.arsc`, five launcher icon densities, `assets/www/game.js` (745,011 bytes), `index.html`, `style.css`, `panels.css`, v1 signature files.
- `apksigner verify --verbose`: Verifies; v2 true, v3 true; 1 signer; certificate `CN=NEXTGEN GAMES, OU=Project 02, O=NEXTGEN GAMES, L=Local, C=US`.
- SHA-256: `d2592e69b8e0436faec0862a322c9e08614008b4b3a89ece07ef095bc888f9d9`; size 259,117 bytes.
- GoFile upload: `status: ok`, `downloadPage: https://gofile.io/d/yWKy0pea`, server-side size and MD5 match local file.

## 4. Not tested (explicit)

- Installing the APK on a physical Android phone or emulator.
- Real Android WebView behaviour: first-load time, localStorage persistence across app restarts, audio unlock after first touch, touch joystick feel, multi-touch look, notches/cutouts, Android 13+ back gesture, immersive mode, and the native `EchoesNative.exitApp()` bridge.
- Real-device performance and battery use (only software-WebGL rendering in headless Chromium was observed).
- On-device screenshot or screen recording.

These items remain for a device smoke test; no claim is made that they were verified.
