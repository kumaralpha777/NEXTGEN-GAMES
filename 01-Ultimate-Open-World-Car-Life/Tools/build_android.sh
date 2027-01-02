#!/usr/bin/env bash
# Build the Android debug + release APK for Ultimate Open World Car Life.
#
# Required tools (not in the repo):
#   GODOT         path to the Godot 4.8 editor binary
#   JAVA_HOME     JDK 17
#   ANDROID_SDK   Android SDK (platform-tools, build-tools 36.1.0, platforms 35 + 36)
#   Godot Android export templates installed for 4.8.stable
#
# Optional release signing (kept out of the repository):
#   KEYSTORE_FILE, KEYSTORE_USER, KEYSTORE_PASS
# Without them Godot signs the release build with the local debug keystore.
set -euo pipefail
cd "$(dirname "$0")/.."

GODOT="${GODOT:-godot}"
OUT="release/build"
mkdir -p "$OUT"
APK_RELEASE="$OUT/NEXTGEN_Ultimate_Open_World_Car_Life.apk"
APK_DEBUG="$OUT/NEXTGEN_Ultimate_Open_World_Car_Life_debug.apk"
PRESETS="export_presets.cfg"
BACKUP="$(mktemp)"
cp "$PRESETS" "$BACKUP"

restore() { cp "$BACKUP" "$PRESETS"; rm -f "$BACKUP"; }
trap restore EXIT

if [ -n "${KEYSTORE_FILE:-}" ]; then
  cat >> "$PRESETS" <<EOF
keystore/release="$KEYSTORE_FILE"
keystore/release_user="$KEYSTORE_USER"
keystore/release_password="$KEYSTORE_PASS"
EOF
fi

echo "== import =="
"$GODOT" --headless --path . --import > /dev/null 2>&1 || true

echo "== debug APK =="
"$GODOT" --headless --path . --export-debug "Android" "$APK_DEBUG"

echo "== release APK =="
"$GODOT" --headless --path . --export-release "Android" "$APK_RELEASE"

restore
trap - EXIT

ls -la "$OUT"
