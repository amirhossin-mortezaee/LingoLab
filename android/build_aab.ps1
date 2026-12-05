# Builds LingoLab.aab (Android App Bundle) for Google Play, without Gradle.
# Output: ..\dist\LingoLab.aab
#
# Requirements: JDK 17, Android SDK (build-tools + platform) and
# tools\bin\bundletool-all-*.jar (download once from
# https://github.com/google/bundletool/releases).
$ErrorActionPreference = 'Stop'

$root  = Split-Path -Parent $MyInvocation.MyCommand.Path
$app   = Split-Path -Parent $root
$stage = Join-Path $env:TEMP 'lingolab-aab'
$sdk   = if ($env:ANDROID_HOME) { $env:ANDROID_HOME } else { Join-Path $env:LOCALAPPDATA 'Android\Sdk' }
$bt    = (Get-ChildItem (Join-Path $sdk 'build-tools') -Directory | Sort-Object Name -Descending | Select-Object -First 1).FullName
$plat  = (Get-ChildItem (Join-Path $sdk 'platforms') -Directory | Sort-Object Name -Descending | Select-Object -First 1).FullName
$androidJar = Join-Path $plat 'android.jar'
$verCode = 10600
$verName = '1.6.0'
$minSdk  = 23
$targetSdk = 36

Write-Host "SDK: $sdk"
Write-Host "Build tools: $bt"
Write-Host "Platform: $plat"

if (-not (Test-Path $androidJar)) { throw "android.jar not found at $androidJar" }

# 1. Fresh staging copy on an ASCII path (aapt2/java cannot read the Persian path).
if (Test-Path $stage) { Remove-Item $stage -Recurse -Force }
New-Item -ItemType Directory -Force $stage | Out-Null
robocopy $root $stage /E /XD (Join-Path $root 'build') /NFL /NDL /NJH /NJS | Out-Null
if ($LASTEXITCODE -ge 8) { throw "robocopy project failed: $LASTEXITCODE" }

# 2. Stage the web app exactly as it is on disk.
$www = Join-Path $stage 'assets\www'
New-Item -ItemType Directory -Force $www | Out-Null
robocopy $app $www /E /XD (Join-Path $app 'tools') (Join-Path $app 'dist') (Join-Path $app 'android') (Join-Path $app '.zcode') (Join-Path $app '.git') (Join-Path $app 'docs') /XF _bot.js _mobile.html *.cmd README.md .gitignore .nojekyll /NFL /NDL /NJH /NJS | Out-Null
if ($LASTEXITCODE -ge 8) { throw "robocopy assets failed: $LASTEXITCODE" }

# 3. Resources + manifest in protobuf format (what an AAB module needs).
New-Item -ItemType Directory -Force "$stage\build\classes", "$stage\build\dex", "$stage\build\proto" | Out-Null
& "$bt\aapt2.exe" compile --dir "$stage\res" -o "$stage\build\res.zip"
if ($LASTEXITCODE -ne 0) { throw "aapt2 compile failed" }
& "$bt\aapt2.exe" link --proto-format -o "$stage\build\base.apk" -I $androidJar --manifest "$stage\AndroidManifest.xml" -R "$stage\build\res.zip" --min-sdk-version $minSdk --target-sdk-version $targetSdk --version-code $verCode --version-name $verName
if ($LASTEXITCODE -ne 0) { throw "aapt2 link failed" }

# 4. Java -> dex.
$srcs = Get-ChildItem "$stage\src" -Recurse -Filter *.java | ForEach-Object { $_.FullName }
& javac -encoding UTF-8 -source 17 -target 17 -classpath $androidJar -d "$stage\build\classes" @srcs
if ($LASTEXITCODE -ne 0) { throw "javac failed" }
$classes = Get-ChildItem "$stage\build\classes" -Recurse -Filter *.class | ForEach-Object { $_.FullName }
& "$bt\d8.bat" --lib $androidJar --min-api $minSdk --output "$stage\build\dex" @classes
if ($LASTEXITCODE -ne 0) { throw "d8 failed" }

# 5. Lay the base module out the way bundletool expects it.
Add-Type -AssemblyName System.IO.Compression.FileSystem
Add-Type -AssemblyName System.IO.Compression
[System.IO.Compression.ZipFile]::ExtractToDirectory("$stage\build\base.apk", "$stage\build\proto")
$mod = "$stage\module"
New-Item -ItemType Directory -Force "$mod\manifest", "$mod\dex" | Out-Null
Copy-Item "$stage\build\proto\AndroidManifest.xml" "$mod\manifest\AndroidManifest.xml" -Force
Copy-Item "$stage\build\proto\resources.pb" "$mod\resources.pb" -Force
if (Test-Path "$stage\build\proto\res") { Copy-Item "$stage\build\proto\res" "$mod\res" -Recurse -Force }
Copy-Item "$stage\build\dex\classes.dex" "$mod\dex\classes.dex" -Force
Copy-Item "$stage\assets" "$mod\assets" -Recurse -Force

$zipPath = "$stage\base.zip"
if (Test-Path $zipPath) { Remove-Item $zipPath -Force }
$zip = [System.IO.Compression.ZipFile]::Open($zipPath, [System.IO.Compression.ZipArchiveMode]::Create)
$modRoot = (Get-Item $mod).FullName
Get-ChildItem $modRoot -Recurse -File | ForEach-Object {
    $rel = $_.FullName.Substring($modRoot.Length + 1).Replace('\', '/')
    [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $_.FullName, $rel, [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null
}
$zip.Dispose()

# 6. Bundle config: keep audio/fonts stored (fast random access) and don't split the
#    single-module app by ABI/density/language.
$cfg = @{
  compression = @{ uncompressedGlob = @('assets/www/assets/audio/**', 'assets/www/assets/fonts/**') }
  optimizations = @{
    splitsConfig = @{
      splitDimension = @(
        @{ value = 'ABI'; negate = $true },
        @{ value = 'SCREEN_DENSITY'; negate = $true },
        @{ value = 'LANGUAGE'; negate = $true }
      )
    }
  }
} | ConvertTo-Json -Depth 8
Set-Content -Path "$stage\BundleConfig.json" -Value $cfg -Encoding UTF8

# 7. bundletool (copied to the ASCII stage because java can't open the Persian path).
$jar = Get-ChildItem (Join-Path $app 'tools\bin') -Filter 'bundletool-all-*.jar' -ErrorAction SilentlyContinue | Sort-Object Name -Descending | Select-Object -First 1
if (-not $jar) { throw "bundletool jar not found in tools\bin. Download bundletool-all-*.jar from https://github.com/google/bundletool/releases" }
Copy-Item $jar.FullName "$stage\bundletool.jar" -Force
& java -jar "$stage\bundletool.jar" build-bundle --modules="$zipPath" --output="$stage\LingoLab.aab" --config="$stage\BundleConfig.json"
if ($LASTEXITCODE -ne 0) { throw "bundletool build-bundle failed" }

# 8. Sign with the same upload key used for the APK (Play App Signing re-signs it).
$ksRoot = Join-Path $root 'lingolab-release.keystore'
if (-not (Test-Path $ksRoot)) { throw "keystore not found: $ksRoot" }
Copy-Item $ksRoot "$stage\ks.jks" -Force
& jarsigner -keystore "$stage\ks.jks" -storepass lingolab2026 -keypass lingolab2026 -sigalg SHA256withRSA -digestalg SHA-256 "$stage\LingoLab.aab" lingolab
if ($LASTEXITCODE -ne 0) { throw "jarsigner failed" }
& jarsigner -verify "$stage\LingoLab.aab"
if ($LASTEXITCODE -ne 0) { throw "jarsigner verify failed" }

# 9. Validate the bundle and make a universal APK as a smoke test.
& java -jar "$stage\bundletool.jar" validate --bundle="$stage\LingoLab.aab"
if ($LASTEXITCODE -ne 0) { throw "bundletool validate failed" }
& java -jar "$stage\bundletool.jar" build-apks --bundle="$stage\LingoLab.aab" --output="$stage\universal.apks" --mode=universal
if ($LASTEXITCODE -ne 0) { throw "bundletool build-apks failed" }

$outDir = Join-Path $app 'dist'
New-Item -ItemType Directory -Force $outDir | Out-Null
$out = Join-Path $outDir 'LingoLab.aab'
Copy-Item "$stage\LingoLab.aab" $out -Force
Write-Host ""
Write-Host "AAB ready: $out"
Write-Host ("Size: {0:N0} bytes" -f (Get-Item $out).Length)
Write-Host "Universal APK (test): $stage\universal.apks"
