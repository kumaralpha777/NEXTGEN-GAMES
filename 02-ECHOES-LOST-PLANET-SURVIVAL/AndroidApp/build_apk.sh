#!/usr/bin/env bash
# Build ECHOES: LOST PLANET SURVIVAL with Android SDK command-line tools (no Gradle needed).
# Requirements: JDK 17, Android SDK platform android-34 and build-tools 34.0.0, Node.js (for the web bundle).
# Environment overrides:
#   ANDROID_SDK_ROOT, JAVA_HOME, ECHOES_KEYSTORE, ECHOES_KS_PASS, ECHOES_KS_ALIAS, ECHOES_BUILD_TAG
set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT="$(cd "$HERE/.." && pwd)"
SDK="${ANDROID_SDK_ROOT:-/tmp/echoes-build/sdk}"
JAVA_HOME="${JAVA_HOME:-/tmp/echoes-build/jdk17}"
BT="$SDK/build-tools/34.0.0"
ANDROID_JAR="$SDK/platforms/android-34/android.jar"
OUT="$HERE/build"
RELEASE_DIR="${ECHOES_RELEASE_DIR:-$PROJECT/release}"
BUILDS_DIR="${ECHOES_BUILDS_DIR:-$PROJECT/Builds}"
NAME="NEXTGEN_ECHOES_LOST_PLANET_SURVIVAL"
KS="${ECHOES_KEYSTORE:-/tmp/echoes-build/echoes-release.keystore}"
KS_PASS="${ECHOES_KS_PASS:-echoes-local-release}"
KS_ALIAS="${ECHOES_KS_ALIAS:-echoes}"

# SDK wrapper scripts (d8, apksigner) call `java` from PATH.
export JAVA_HOME
export PATH="$JAVA_HOME/bin:$PATH"

for f in "$BT/aapt2" "$BT/d8" "$BT/zipalign" "$BT/apksigner" "$JAVA_HOME/bin/javac" "$JAVA_HOME/bin/java" "$JAVA_HOME/bin/keytool" "$ANDROID_JAR"; do
  [ -e "$f" ] || { echo "Missing build dependency: $f" >&2; exit 1; }
done

echo "==> 1/7 Rebuild web bundle (Three.js game)"
(cd "$PROJECT" && node scripts/build_web.mjs)

rm -rf "$OUT"
mkdir -p "$OUT/res" "$OUT/gen" "$OUT/classes" "$OUT/dex" "$RELEASE_DIR" "$BUILDS_DIR"

echo "==> 2/7 Compile resources (aapt2)"
"$BT/aapt2" compile --dir "$HERE/app/src/main/res" -o "$OUT/res.zip"

echo "==> 3/7 Link resources + manifest + assets (aapt2)"
"$BT/aapt2" link \
  -o "$OUT/unsigned.apk" \
  -I "$ANDROID_JAR" \
  --manifest "$HERE/app/src/main/AndroidManifest.xml" \
  -R "$OUT/res.zip" \
  -A "$HERE/app/src/main/assets" \
  --java "$OUT/gen" \
  --min-sdk-version 24 --target-sdk-version 34 \
  --version-code 1 --version-name 1.0.0 \
  --no-version-vectors --auto-add-overlay

echo "==> 4/7 Compile Java (javac)"
find "$OUT/gen" "$HERE/app/src/main/java" -name '*.java' > "$OUT/sources.txt"
"$JAVA_HOME/bin/javac" -encoding UTF-8 -source 8 -target 8 -Xlint:-options \
  -bootclasspath "$ANDROID_JAR" -classpath "$ANDROID_JAR" \
  -d "$OUT/classes" @"$OUT/sources.txt"

echo "==> 5/7 Dex classes + add to APK (d8)"
find "$OUT/classes" -name '*.class' > "$OUT/classes.txt"
"$BT/d8" --release --lib "$ANDROID_JAR" --min-api 24 --output "$OUT/dex" @"$OUT/classes.txt"
cp "$OUT/unsigned.apk" "$OUT/app-unaligned.apk"
python3 - "$OUT/app-unaligned.apk" "$OUT/dex/classes.dex" <<'PY'
import shutil, sys, zipfile
apk, dex = sys.argv[1], sys.argv[2]
tmp = apk + ".tmp"
with zipfile.ZipFile(apk, "r") as zin, zipfile.ZipFile(tmp, "w") as zout:
    for item in zin.infolist():
        if item.filename == "classes.dex":
            continue
        zi = zipfile.ZipInfo(item.filename, date_time=item.date_time)
        zi.compress_type = item.compress_type
        zi.external_attr = item.external_attr
        zout.writestr(zi, zin.read(item.filename))
    zout.write(dex, "classes.dex", compress_type=zipfile.ZIP_DEFLATED)
shutil.move(tmp, apk)
PY

echo "==> 6/7 Align (zipalign)"
"$BT/zipalign" -f -p 4 "$OUT/app-unaligned.apk" "$OUT/app-aligned.apk"

echo "==> 7/7 Sign release APK (apksigner)"
if [ ! -f "$KS" ]; then
  echo "No keystore at $KS - generating a local release keystore (kept outside the repo)."
  "$JAVA_HOME/bin/keytool" -genkeypair -v -keystore "$KS" -storepass "$KS_PASS" -keypass "$KS_PASS" \
    -alias "$KS_ALIAS" -keyalg RSA -keysize 2048 -validity 10000 \
    -dname "CN=NEXTGEN GAMES, OU=Project 02, O=NEXTGEN GAMES, L=Local, C=US" >/dev/null 2>&1
fi
"$BT/apksigner" sign --ks "$KS" --ks-pass "pass:$KS_PASS" --key-pass "pass:$KS_PASS" --ks-key-alias "$KS_ALIAS" \
  --out "$OUT/$NAME.apk" "$OUT/app-aligned.apk"
rm -f "$OUT/$NAME.apk.idsig" "$OUT/app-aligned.apk" "$OUT/app-unaligned.apk" "$OUT/unsigned.apk"

"$BT/apksigner" verify --verbose "$OUT/$NAME.apk"
cp "$OUT/$NAME.apk" "$RELEASE_DIR/$NAME.apk"
cp "$OUT/$NAME.apk" "$BUILDS_DIR/$NAME.apk"
echo "Release APK: $RELEASE_DIR/$NAME.apk"
ls -lh "$RELEASE_DIR/$NAME.apk"
