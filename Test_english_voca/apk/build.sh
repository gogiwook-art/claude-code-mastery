#!/bin/bash
# 영어 단어 시험 APK 빌드 스크립트 (Gradle 없이 Android SDK 도구만 사용)
# 사용법: bash build.sh   → 결과: voca-test.apk
set -e
cd "$(dirname "$0")"

SDK="${ANDROID_HOME:-$LOCALAPPDATA/Android/Sdk}"
BT="$SDK/build-tools/34.0.0"
JAR="$SDK/platforms/android-34/android.jar"
OUT=build

rm -rf "$OUT" && mkdir -p "$OUT/classes" "$OUT/dex" assets

# 1) 앱 화면 파일을 assets로 복사
cp ../app/index.html assets/index.html

# 2) 리소스 컴파일 + 링크 (매니페스트, 아이콘, assets 포함)
"$BT/aapt2.exe" compile --dir res -o "$OUT/res.zip"
"$BT/aapt2.exe" link -o "$OUT/base.apk" -I "$JAR" \
  --manifest AndroidManifest.xml -A assets \
  --min-sdk-version 29 --target-sdk-version 34 \
  --version-code 1 --version-name 1.0 \
  "$OUT/res.zip"

# 3) 자바 컴파일 → dex
javac -encoding UTF-8 -nowarn -source 8 -target 8 -classpath "$JAR" -d "$OUT/classes" $(find src -name '*.java')
java -cp "$BT/lib/d8.jar" com.android.tools.r8.D8 --min-api 29 --lib "$JAR" \
  --output "$OUT/dex" $(find "$OUT/classes" -name '*.class')

# 4) classes.dex를 APK에 추가 (기존 항목은 건드리지 않음)
python - "$OUT/base.apk" "$OUT/dex/classes.dex" <<'EOF'
import sys, zipfile
with zipfile.ZipFile(sys.argv[1], "a", zipfile.ZIP_DEFLATED) as z:
    z.write(sys.argv[2], "classes.dex")
EOF

# 5) 정렬 + 서명 (키스토어가 없으면 새로 만든다. 업데이트 설치를 위해 이 파일을 보관할 것)
if [ ! -f voca-test.keystore ]; then
  keytool -genkeypair -keystore voca-test.keystore -alias voca -storepass android -keypass android \
    -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=VocaTest"
fi
"$BT/zipalign.exe" -f -p 4 "$OUT/base.apk" "$OUT/aligned.apk"
java -jar "$BT/lib/apksigner.jar" sign --ks voca-test.keystore --ks-pass pass:android --key-pass pass:android \
  --out voca-test.apk "$OUT/aligned.apk"
java -jar "$BT/lib/apksigner.jar" verify --verbose voca-test.apk | head -5
ls -la voca-test.apk
