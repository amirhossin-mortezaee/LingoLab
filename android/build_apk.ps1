# Builds LingoLab.apk without Gradle, using only the Android SDK build tools + JDK.
# Output: ..\dist\LingoLab.apk
$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$app  = Split-Path -Parent $root
$stage = Join-Path $env:TEMP 'lingolab-android'
$sdk = if ($env:ANDROID_HOME) { $env:ANDROID_HOME } else { Join-Path $env:LOCALAPPDATA 'Android\Sdk' }
$bt = Get-ChildItem (Join-Path $sdk 'build-tools') -Directory | Sort-Object Name -Descending | Select-Object -First 1
$bt = $bt.FullName
$plat = Get-ChildItem (Join-Path $sdk 'platforms') -Directory | Sort-Object Name -Descending | Select-Object -First 1
$androidJar = Join-Path $plat.FullName 'android.jar'
$btDir = $bt

Write-Host "SDK: $sdk"
Write-Host "Build tools: $btDir"
Write-Host "Platform: $($plat.Name)"

if (-not (Test-Path $androidJar)) { throw "android.jar not found at $androidJar" }
if (-not (Test-Path (Join-Path $btDir 'aapt2.exe'))) { throw "aapt2 not found in $btDir" }

# 1. Fresh staging copy on an ASCII path (aapt2 cannot handle the Persian path).
if (Test-Path $stage) { Remove-Item $stage -Recurse -Force }
New-Item -ItemType Directory -Force $stage | Out-Null
robocopy $root $stage /E /XD (Join-Path $root 'build') (Join-Path $root 'assets') /NFL /NDL /NJH /NJS | Out-Null
if ($LASTEXITCODE -ge 8) { throw "robocopy project failed: $LASTEXITCODE" }

# 2. Stage the web app exactly as it is on disk.
$www = Join-Path $stage 'assets\www'
New-Item -ItemType Directory -Force $www | Out-Null
robocopy $app $www /E /XD (Join-Path $app 'tools') (Join-Path $app 'dist') (Join-Path $app 'android') (Join-Path $app '.zcode') (Join-Path $app '.git') (Join-Path $app 'docs') /XF _bot.js _mobile.html *.cmd README.md .gitignore .nojekyll /NFL /NDL /NJH /NJS | Out-Null
if ($LASTEXITCODE -ge 8) { throw "robocopy assets failed: $LASTEXITCODE" }

# 3. Resources + manifest.
New-Item -ItemType Directory -Force "$stage\build\classes", "$stage\build\dex" | Out-Null
& "$btDir\aapt2.exe" compile --dir "$stage\res" -o "$stage\build\res.zip"
if ($LASTEXITCODE -ne 0) { throw "aapt2 compile failed" }
& "$btDir\aapt2.exe" link -o "$stage\build\app-unsigned.apk" -I $androidJar --manifest "$stage\AndroidManifest.xml" -R "$stage\build\res.zip" --min-sdk-version 23 --target-sdk-version 36 --version-code 10501 --version-name 1.5.1
if ($LASTEXITCODE -ne 0) { throw "aapt2 link failed" }

# 4. Java -> dex.
$srcs = Get-ChildItem "$stage\src" -Recurse -Filter *.java | ForEach-Object { $_.FullName }
& javac -encoding UTF-8 -source 17 -target 17 -classpath $androidJar -d "$stage\build\classes" @srcs
if ($LASTEXITCODE -ne 0) { throw "javac failed" }
$classes = Get-ChildItem "$stage\build\classes" -Recurse -Filter *.class | ForEach-Object { $_.FullName }
& "$btDir\d8.bat" --lib $androidJar --min-api 23 --output "$stage\build\dex" @classes
if ($LASTEXITCODE -ne 0) { throw "d8 failed" }

# 5. Package assets with forward slashes (aapt2 on Windows writes backslashes).
Add-Type -AssemblyName System.IO.Compression.FileSystem
Add-Type -AssemblyName System.IO.Compression
$apk = "$stage\build\app-unsigned.apk"
$zip = [System.IO.Compression.ZipFile]::Open($apk, [System.IO.Compression.ZipArchiveMode]::Update)
$assetRoot = (Get-Item "$stage\assets").FullName
Get-ChildItem $assetRoot -Recurse -File -Name | ForEach-Object {
    $rel = $_.Replace('\', '/')
    $name = 'assets/' + $rel
    $old = $zip.GetEntry($name)
    if ($old) { $old.Delete() }
    [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, (Join-Path $assetRoot $_), $name, [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null
}
$dexOld = $zip.GetEntry('classes.dex')
if ($dexOld) { $dexOld.Delete() }
[System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, "$stage\build\dex\classes.dex", 'classes.dex', [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null
$zip.Dispose()

# 6. Keystore: kept in the project so future builds can update the app.
$ksRoot = Join-Path $root 'lingolab-release.keystore'
$ks = "$stage\lingolab-release.keystore"
if (Test-Path $ksRoot) { Copy-Item $ksRoot $ks -Force }
if (-not (Test-Path $ks)) {
    & keytool -genkeypair -noprompt -keystore $ks -alias lingolab -keyalg RSA -keysize 2048 -validity 10000 -storepass lingolab2026 -keypass lingolab2026 -dname "CN=LingoLab, OU=Mobile, O=LingoLab, L=Tehran, ST=Tehran, C=IR"
    if ($LASTEXITCODE -ne 0) { throw "keytool failed" }
    Copy-Item $ks $ksRoot -Force
}

# 7. Align + sign.
& "$btDir\zipalign.exe" -f 4 $apk "$stage\build\app-aligned.apk"
if ($LASTEXITCODE -ne 0) { throw "zipalign failed" }
& "$btDir\apksigner.bat" sign --ks $ks --ks-key-alias lingolab --ks-pass pass:lingolab2026 --key-pass pass:lingolab2026 --out "$stage\LingoLab.apk" "$stage\build\app-aligned.apk"
if ($LASTEXITCODE -ne 0) { throw "apksigner failed" }
& "$btDir\apksigner.bat" verify "$stage\LingoLab.apk"
if ($LASTEXITCODE -ne 0) { throw "apksigner verify failed" }

# 8. Sanity checks on the finished APK.
$z = [System.IO.Compression.ZipFile]::OpenRead("$stage\LingoLab.apk")
$index = ($z.Entries | Where-Object { $_.FullName -eq 'assets/www/index.html' }).Count
$audio = ($z.Entries | Where-Object { $_.FullName -like 'assets/www/assets/audio/*' }).Count
$dex = ($z.Entries | Where-Object { $_.FullName -eq 'classes.dex' }).Count
$z.Dispose()
if ($index -ne 1 -or $dex -ne 1 -or $audio -lt 100) { throw "APK contents look wrong (index=$index dex=$dex audio=$audio)" }

$outDir = Join-Path $app 'dist'
New-Item -ItemType Directory -Force $outDir | Out-Null
$out = Join-Path $outDir 'LingoLab.apk'
Copy-Item "$stage\LingoLab.apk" $out -Force
Write-Host ""
Write-Host "APK ready: $out"
Write-Host ("Size: {0:N0} bytes" -f (Get-Item $out).Length)
Write-Host "Audio clips in APK: $audio"
