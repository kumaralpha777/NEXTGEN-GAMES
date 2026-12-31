# Release Notes – ECHOES: LOST PLANET SURVIVAL v1.0.0

**Release date:** 2026-12-30  
**Project:** NEXTGEN GAMES – Project 02  
**Package:** `com.nextgengames.echoes` · versionName `1.0.0` · versionCode `1`  
**Platform:** Android 7.0+ (API 24), target SDK 34 (Android 14), landscape, offline, single-player

## Download

- **GoFile:** https://gofile.io/d/yWKy0pea
- **Repo:** `release/NEXTGEN_ECHOES_LOST_PLANET_SURVIVAL.apk` (copy in `Builds/`)
- **File:** `NEXTGEN_ECHOES_LOST_PLANET_SURVIVAL.apk`
- **Size:** 259,117 bytes (254 KB)
- **SHA-256:** `d2592e69b8e0436faec0862a322c9e08614008b4b3a89ece07ef095bc888f9d9`
- **Signing:** APK Signature Scheme v2 + v3 verified; signer `CN=NEXTGEN GAMES, OU=Project 02`

## What's in this release

### Story and world
- Original 9-scene opening cinematic (canvas animation, skippable) with two playable survivor profiles plus two more (4 characters total), each with a unique perk, and 3 difficulties (Explore, Survival, Hardcore-style challenge).
- 7 explorable regions on planet ECHO-7: Crash Landing Zone, Verdant Forest, Obsidian Peaks, Helios Research Facility, Ancient Alien Ruins, Crystal Cavern and Helix Lake.
- Full day/night cycle (540 s day) and dynamic weather (clear, dust storm, rain) with fog, sky tint, storm particles and gameplay effects.
- 93 resource nodes, 8 landmark interactables (Ariadne wreck zones, ship beacon, 2 lab terminals, resonance conduit, signal obelisk, 3 echo logs).
- 6 creature species / 20 creatures with distinct AI: grazers (passive), Thornback Warden (defensive), Sickle Sprinter (pack hunter), Cragmaw (apex predator), Night Shade (night hunter), Glimmer Stalker (curious, non-hostile).

### Survival, crafting, building
- Six vitals: health, oxygen, energy, food, water and suit temperature, driven by region, night, weather, water and shelter.
- 22 items, 11 recipes, 8 buildable structures: habitat, storage, oxygen generator, energy generator, crafting station, research station, light and equipment station.
- Third-person camera with collision, sprint, crouch, jump, first-person option, flashlight, touch joystick, action buttons and full keyboard shortcuts for desktop testing.
- Save/load with schema validation, autosave every 12 s and on key events, Continue from main menu, death/respawn flow.

### Scanner, drone, missions
- Scanner with forward-cone targeting and 24-entry Research Database; scan card for resources, creatures and landmarks.
- Drone companion with spotlight, battery recharge and assisted scan (flies to target, hovers and scans).
- 10 chained missions with rewards, progress HUD, waypoint marker, minimap and world map, ending in a finale overlay and free exploration.

### Interface, audio, platform
- Futuristic HUD, minimap, inventory, crafting, build, map, journal, research, settings, scan card, pause, exit confirm, death and finale screens.
- Procedural WebAudio soundtrack and sound effects — no audio files, no network.
- Settings: music, SFX, sensitivity, invert Y, camera distance, camera shake, quality, FPS cap, first-person, left-handed layout, flashlight, drone light.
- Centralised Android Back handling: panels → pause → main menu; first Back on main menu shows exactly `Press back again to exit`; second Back within 2 s closes the app through the `EchoesNative.exitApp()` bridge.
- Zero Android permissions requested; fully offline; no ads, no trackers, no third-party SDKs.

## Fixed during development (highlights)

- Fixed negative random seeds for creatures at negative X coordinates, which produced NaN positions and spawn-kills at the crash site.
- Moved the Sickle Sprinter pack farther from the first supply crate to give new players a safe start area.
- Fixed pause, death and finale overlays that were present in state but hidden due to an element-id mismatch.
- Fixed the Settings panel not rendering from the main menu.
- Added a native `EchoesNative.exitApp()` bridge so the second Back in the main menu closes the Android activity.
- Fixed missing `electronic_component` item, creature explore timer, node yield placeholders, and favicon 404.

## Verification

- Unit tests: 12/12 pass.
- Browser end-to-end QA on the bundled build: 53/53 checks pass, no console errors. 21 screenshots included in `Documentation/screenshots/`.
- APK: builds cleanly with the SDK tools; signature, badging and contents verified; GoFile upload returned `ok`.
- **Not verified:** installation and play on a physical Android device or emulator (none was available in the build environment). Touch controls, performance on real GPUs, audio unlock, notch handling, back gesture and the native exit bridge should be checked on a device before public release.

## Known limitations

- Android Gradle project files are not included; build uses `AndroidApp/build_apk.sh` with SDK command-line tools.
- Creature and player models are stylised low-poly with procedural animation.
- Only English is available (language setting is reserved).
- No cloud saves, multiplayer or controller mapping.

## Upgrade / save compatibility

First public release. Save key `echoes_lps_save_v1`, save version 1. Future versions should migrate or reject older data via `validateSave`.

---

© NEXTGEN GAMES · Project 02 · ECHOES: LOST PLANET SURVIVAL
