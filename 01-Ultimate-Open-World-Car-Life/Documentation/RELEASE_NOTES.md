# Release Notes - v1.0.0 (Game 01)

Date: 2026-12-30
Title: Ultimate Open World Car Life
Developer: NEXTGEN GAMES

## Download

Release APK (GoFile.io): **https://gofile.io/d/k5wEJ21W**
(also saved in `release/APK_DOWNLOAD_LINK.txt`)

| File | Size | SHA-256 |
|------|------|---------|
| `NEXTGEN_Ultimate_Open_World_Car_Life.apk` (release, signed) | 53,565,469 bytes (about 51 MB) | `ce42a4ea84748dd09eb947bada57e2fb4205eb2f99b25ac981ad324c5fca0834` |
| `NEXTGEN_Ultimate_Open_World_Car_Life_debug.apk` (debug, local only) | 57,698,814 bytes | `dc9f08c29fe06eafc349f115d295e0a0c1f8035a64cfb6a98f8487406ee42` |

MD5 of release APK: `9e522c0719397d5381486fb2dfab32a3` (matches the MD5 reported by GoFile after upload).

APK facts (from `aapt2` / `apksigner`):

- Package: `com.nextgengames.ultimatecarlife`
- Version: 1.0.0 (versionCode 1)
- Label: Ultimate Car Life
- minSdk 24 (Android 7.0) / targetSdk 36
- Landscape orientation, resizeable
- ABI: arm64-v8a, armeabi-v7a
- Signing: APK Signature Scheme v2 + v3, signer CN=NEXTGEN GAMES
- Renderer: GL Compatibility (OpenGL ES 3.0 / 2.0 fallback)
- No dangerous permissions requested

## What is in v1.0.0

- Procedural 3D open world: 8 x 8 block city, ring highway with 4 splits,
  river with 3 bridges, village, mountain switchback road, parks, parking,
  construction sites, 3 fuel stations, player garage.
- 10 cars with different stats, wheel physics, damage, fuel, lights, indicators,
  horn, 3 upgrade types per car (Engine, Handling, Brakes).
- 14 AI traffic cars with traffic-light behaviour, 12 pedestrians, 25 signals.
- Day / night cycle, clear / cloudy / rain / fog weather, wet road look.
- 5 camera modes.
- 8 missions (free drive, parking, precision, checkpoint rush, delivery,
  highway sprint, bridge time trial, explorer) with money and XP rewards.
- Player profile, level, money, garage, statistics and local save
  (`user://NEXTGEN_GAMES/CarLife/save.json`), saved when the app goes to the
  background and on exit.
- 11 on-screen touch buttons with multi-touch, keyboard support for desktop.
- Sound: 16 original WAV files (2 music tracks, 14 effects), separate buses and
  volume sliders for Music, SFX and Engine.
- Quality presets Low / Medium / High.
- Android Back button / gesture handled centrally with double-back-to-exit on
  the main menu.

## Not tested on hardware

The build machine had no display, GPU, sound device or Android device. The game
logic passed 99 / 99 automated checks in headless mode and the APK is properly
built and signed, but on-screen rendering, real frame rate and installation on
a phone were not observed. Please report anything that looks or feels wrong
after installing on a device.
