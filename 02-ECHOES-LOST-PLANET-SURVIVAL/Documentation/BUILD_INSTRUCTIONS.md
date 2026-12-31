# Build Instructions – ECHOES: LOST PLANET SURVIVAL

This project builds without Android Studio or Gradle. It uses Node.js for the game bundle and Android SDK command-line tools (`aapt2`, `javac`, `d8`, `zipalign`, `apksigner`) for the APK.

## 1. Requirements

- Linux (x86_64) or WSL
- Node.js 20+ and npm (tested with Node 24)
- JDK 17 (tested with Eclipse Temurin 17; only `javac`, `java`, `keytool` are needed)
- Android SDK:
  - Platform: `platforms/android-34` (`android.jar`)
  - Build-tools: `34.0.0` (`aapt2`, `d8`, `zipalign`, `apksigner`)
- `python3` (used by the build script to add `classes.dex` to the APK)
- `bash`

No Gradle, AndroidX or emulator is required. Tested SDK/JDK location during development: `/tmp/echoes-build/sdk` and `/tmp/echoes-build/jdk17` (outside the repo — SDKs are never committed).

## 2. One-command APK build

```bash
cd 02-ECHOES-LOST-PLANET-SURVIVAL
ANDROID_SDK_ROOT=/path/to/android-sdk \
JAVA_HOME=/path/to/jdk17 \
bash AndroidApp/build_apk.sh
```

The script:

1. Runs `node scripts/build_web.mjs` → bundles `src/main.js` (Three.js + game code) to `AndroidApp/app/src/main/assets/www/game.js` and copies `index.html`, `style.css`, `panels.css`.
2. `aapt2 compile` → compiles resources (`res/`).
3. `aapt2 link` → links resources, `AndroidManifest.xml`, and the `assets/` folder into an unsigned APK and generates `R.java`.
4. `javac` → compiles `MainActivity.java` and `R.java` (Java 8 bytecode) against `android.jar`.
5. `d8` → converts classes to `classes.dex`; Python `zipfile` adds it to the APK.
6. `zipalign -f -p 4` → aligns the APK.
7. `apksigner sign` → signs, verifies, and copies the result to:
   - `release/NEXTGEN_ECHOES_LOST_PLANET_SURVIVAL.apk`
   - `Builds/NEXTGEN_ECHOES_LOST_PLANET_SURVIVAL.apk`

Output name is fixed: `NEXTGEN_ECHOES_LOST_PLANET_SURVIVAL.apk` (package `com.nextgengames.echoes`, version 1.0.0, minSdk 24, targetSdk 34).

### Signing options

By default the script generates a local release keystore at `/tmp/echoes-build/echoes-release.keystore` if none exists, using a local-only password. The keystore is **not** committed (`.gitignore` blocks `*.keystore`, `*.jks`).

For a production key, pass environment variables:

| Variable | Meaning | Default |
|---|---|---|
| `ANDROID_SDK_ROOT` | Android SDK folder | `/tmp/echoes-build/sdk` |
| `JAVA_HOME` | JDK 17 folder | `/tmp/echoes-build/jdk17` |
| `ECHOES_KEYSTORE` | Path to release keystore | `/tmp/echoes-build/echoes-release.keystore` |
| `ECHOES_KS_PASS` | Keystore and key password | local dev value |
| `ECHOES_KS_ALIAS` | Key alias | `echoes` |
| `ECHOES_RELEASE_DIR` | Output folder for release APK | `../release` |
| `ECHOES_BUILDS_DIR` | Output folder for copy | `../Builds` |

Never commit keystores or passwords. For the Play Store, keep the upload key in a secure vault/CI secret.

## 3. Verify the APK manually

```bash
BT=$ANDROID_SDK_ROOT/build-tools/34.0.0
export PATH=$JAVA_HOME/bin:$PATH
$BT/apksigner verify --verbose --print-certs release/NEXTGEN_ECHOES_LOST_PLANET_SURVIVAL.apk
$BT/aapt2 dump badging release/NEXTGEN_ECHOES_LOST_PLANET_SURVIVAL.apk
unzip -l release/NEXTGEN_ECHOES_LOST_PLANET_SURVIVAL.apk
sha256sum release/NEXTGEN_ECHOES_LOST_PLANET_SURVIVAL.apk
```

Expected highlights: package `com.nextgengames.echoes`, versionName `1.0.0`, sdkVersion 24, targetSdkVersion 34, launchable activity `com.nextgengames.echoes.MainActivity`, no `uses-permission`, `classes.dex`, `assets/www/game.js`, five launcher icon densities, v2 and v3 signatures.

## 4. Run the game without building Android

```bash
cd 02-ECHOES-LOST-PLANET-SURVIVAL
npm ci
npm run build
cd AndroidApp/app/src/main/assets/www
python3 -m http.server 8123
# open http://127.0.0.1:8123/index.html in a desktop browser
```

## 5. Tests

```bash
cd 02-ECHOES-LOST-PLANET-SURVIVAL
npm test
```

Browser end-to-end test: see `Documentation/TESTING_REPORT.md` §2 (needs Playwright + Chromium with WebGL 2).

## 6. Upload to GoFile (as done for this release)

```bash
cd 02-ECHOES-LOST-PLANET-SURVIVAL
curl -sS -F "file=@release/NEXTGEN_ECHOES_LOST_PLANET_SURVIVAL.apk" \
  https://upload.gofile.io/uploadfile -o gofile.json
python3 -c "import json;d=json.load(open('gofile.json'));print(d['status'], d['data']['downloadPage'])"
```

Save the returned `data.downloadPage` in `release/APK_DOWNLOAD_LINK.txt`. If the direct endpoint fails, list servers from `https://api.gofile.io/servers` and upload to `https://{server}.gofile.io/uploadfile` instead.

## 7. Installing on a phone

1. Copy the APK to the device (USB, cloud drive or the GoFile link).
2. Allow "Install unknown apps" for the app that opens the APK.
3. Open the APK → Install → Open.
4. Hold the phone in landscape. First launch shows the splash, then the main menu with the 3D crash-site backdrop.

## 8. Updating the game bundle only

If you change anything in `src/` or `public/`:

```bash
node scripts/build_web.mjs     # rebuilds AndroidApp/app/src/main/assets/www
npm test
```

Then rerun `AndroidApp/build_apk.sh` to produce a new APK.

## 9. Troubleshooting

- `d8: exec: java: not found` → the script exports `JAVA_HOME/bin` to `PATH`; make sure `JAVA_HOME` points to a JDK 17.
- `aapt2: ... android.jar` missing → set `ANDROID_SDK_ROOT` to an SDK with `platforms/android-34` and `build-tools/34.0.0`.
- `apksigner` password failure → set `ECHOES_KS_PASS` / `ECHOES_KS_ALIAS` to match the keystore you pass in `ECHOES_KEYSTORE`.
- App shows black screen on a device → confirm the device supports WebGL 2 (Android 7+ with a modern GPU/WebView); connect `chrome://inspect` to debug (re-enable `WebView.setWebContentsDebuggingEnabled(true)` in `MainActivity.java` for debug builds).
