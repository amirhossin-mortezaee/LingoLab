# Generates letter-name and phoneme clips with the Windows built-in speech engine
# (SSML <phoneme alphabet="sapi">), trims silence, normalizes loudness with ffmpeg
# and writes small MP3 files:
#   assets/audio/letters/{f|m}-<letter>.mp3     f = Zira (female), m = David (male)
#   assets/audio/phonemes/{f|m}-<sapi-code>.mp3
param(
  [string]$OutDir = (Join-Path (Split-Path $PSScriptRoot -Parent) 'assets\audio'),
  [string]$Ffmpeg = 'ffmpeg',
  [switch]$KeepWav
)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Speech

# Letter names as SAPI phonemes
$letters = [ordered]@{
  a = 'ey'; b = 'b iy'; c = 's iy'; d = 'd iy'; e = 'iy'; f = 'eh f'; g = 'jh iy'; h = 'ey ch'; i = 'ay'
  j = 'jh ey'; k = 'k ey'; l = 'eh l'; m = 'eh m'; n = 'eh n'; o = 'ow'; p = 'p iy'; q = 'k y uw'; r = 'aa r'
  s = 'eh s'; t = 't iy'; u = 'y uw'; v = 'v iy'; w = 'd ah b ax l y uw'; x = 'eh k s'; y = 'w ay'; z = 'z iy'
}
# The 44 English sounds, keyed by SAPI code
$phonemes = [ordered]@{
  ae = 'ae'; eh = 'eh'; ih = 'ih'; aa = 'aa'; ah = 'ah'; ax = 'ax'; uh = 'uh'
  iy = 'iy'; ao = 'ao'; uw = 'uw'; er = 'er'
  ey = 'ey'; ay = 'ay'; oy = 'oy'; aw = 'aw'; ow = 'ow'
  p = 'p'; b = 'b'; t = 't'; d = 'd'; k = 'k'; g = 'g'; ch = 'ch'; jh = 'jh'
  f = 'f'; v = 'v'; th = 'th'; dh = 'dh'; s = 's'; z = 'z'; sh = 'sh'; zh = 'zh'; h = 'h'
  m = 'm'; n = 'n'; ng = 'ng'; l = 'l'; r = 'r'; y = 'y'; w = 'w'
  ihr = 'ih r'; ehr = 'eh r'; uhr = 'uh r'                   # centering diphthongs (ear, hair, tour)
  ar = 'aa r'; er2 = 'ax r'; ir = 'ih r'; or = 'ao r'; ur = 'ah r'   # r-controlled vowels (car, her, bird, horse, nurse)
}
# Stops are nearly silent on their own; fall back to stop + schwa when the clip is too short
$alt = @{ p = 'p ax'; b = 'b ax'; t = 't ax'; d = 'd ax'; k = 'k ax'; g = 'g ax' }
$voices = [ordered]@{ f = 'Microsoft Zira Desktop'; m = 'Microsoft David Desktop' }
$minActiveMs = 45

$trim = 'silenceremove=start_periods=1:start_duration=0.02:start_threshold=-55dB:detection=peak,' +
        'areverse,silenceremove=start_periods=1:start_duration=0.02:start_threshold=-55dB:detection=peak,areverse'

function Get-ActiveMs($path) {
  $bytes = [System.IO.File]::ReadAllBytes($path)
  $i = 12; $dataStart = 0; $dataLen = 0
  while ($i -lt $bytes.Length - 8) {
    $id = [System.Text.Encoding]::ASCII.GetString($bytes, $i, 4)
    $len = [BitConverter]::ToUInt32($bytes, $i + 4)
    if ($id -eq 'data') { $dataStart = $i + 8; $dataLen = $len; break }
    $i += 8 + $len + ($len % 2)
  }
  $n = [int]($dataLen / 2); $first = -1; $last = -1; $thr = 184   # -55 dB of full scale
  for ($j = 0; $j -lt $n; $j++) {
    if ([Math]::Abs([int][BitConverter]::ToInt16($bytes, $dataStart + $j * 2)) -gt $thr) {
      if ($first -lt 0) { $first = $j }; $last = $j
    }
  }
  if ($first -lt 0) { return 0 }
  return [math]::Round(($last - $first) / 22050 * 1000)
}

function Convert-Clip($wav, $mp3, $errFile) {
  # ffmpeg writes its normal progress output to stderr; keep PowerShell from treating that as an error
  $ErrorActionPreference = 'Continue'
  & $Ffmpeg -hide_banner -nostats -i $wav -af "$trim,volumedetect" -f null - 2> $errFile | Out-Null
  $log = Get-Content $errFile -Raw
  $mean = [regex]::Match($log, 'mean_volume:\s*(-?[\d.]+) dB').Groups[1].Value
  $max = [regex]::Match($log, 'max_volume:\s*(-?[\d.]+) dB').Groups[1].Value
  if (-not $mean -or -not $max) { throw "volumedetect failed for $wav`n$log" }
  $times = [regex]::Matches($log, 'time=(\d+):(\d+):([\d.]+)')
  $t = $times[$times.Count - 1]
  $ms = [math]::Round(([int]$t.Groups[1].Value * 3600 + [int]$t.Groups[2].Value * 60 + [double]$t.Groups[3].Value) * 1000)
  $gain = [math]::Min(-18.0 - [double]$mean, -1.5 - [double]$max)
  $filters = "$trim,volume=$([math]::Round($gain, 1))dB,alimiter=limit=0.94:level=0,adelay=25,apad=pad_dur=0.05"
  & $Ffmpeg -hide_banner -loglevel error -y -i $wav -af $filters -ar 22050 -ac 1 -codec:a libmp3lame -b:a 64k $mp3 2> $errFile | Out-Null
  if ($LASTEXITCODE -ne 0) { throw "ffmpeg failed for $mp3`n$(Get-Content $errFile -Raw)" }
  return @{ ms = $ms; mean = [double]$mean; max = [double]$max; gain = [math]::Round($gain, 1) }
}

$tmp = Join-Path $env:TEMP 'll_audio'
New-Item -ItemType Directory -Force -Path $tmp | Out-Null
$fmt = New-Object System.Speech.AudioFormat.SpeechAudioFormatInfo(22050, [System.Speech.AudioFormat.AudioBitsPerSample]::Sixteen, [System.Speech.AudioFormat.AudioChannel]::Mono)
$rows = @()

foreach ($v in $voices.Keys) {
  $sp = New-Object System.Speech.Synthesis.SpeechSynthesizer
  $sp.SelectVoice($voices[$v])
  foreach ($kind in @('letters', 'phonemes')) {
    $table = if ($kind -eq 'letters') { $letters } else { $phonemes }
    $dir = Join-Path $OutDir $kind
    New-Item -ItemType Directory -Force -Path $dir | Out-Null
    foreach ($key in $table.Keys) {
      $ph = $table[$key]; $note = ''
      $wav = Join-Path $tmp "$v-$kind-$key.wav"
      $ssml = "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='en-US'><phoneme alphabet='sapi' ph='$ph'>x</phoneme></speak>"
      $sp.SetOutputToWaveFile($wav, $fmt); $sp.SpeakSsml($ssml); $sp.SetOutputToNull()
      if ($alt.ContainsKey($key)) {
        $active = Get-ActiveMs $wav
        if ($active -lt $minActiveMs) {
          $ph = $alt[$key]; $note = "ALT(pure=${active}ms)"
          $ssml = "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='en-US'><phoneme alphabet='sapi' ph='$ph'>x</phoneme></speak>"
          $sp.SetOutputToWaveFile($wav, $fmt); $sp.SpeakSsml($ssml); $sp.SetOutputToNull()
        }
      }
      $mp3 = Join-Path $dir "$v-$key.mp3"
      $info = Convert-Clip $wav $mp3 (Join-Path $tmp 'err.txt')
      $rows += [pscustomobject]@{ voice = $v; kind = $kind; key = $key; ph = $ph; ms = $info.ms; mean = $info.mean; max = $info.max; gain = $info.gain; size = (Get-Item $mp3).Length; note = $note }
    }
  }
  $sp.Dispose()
}
if (-not $KeepWav) { Remove-Item $tmp -Recurse -Force -ErrorAction SilentlyContinue }

$rows | Where-Object { $_.voice -eq 'f' } | Format-Table kind, key, ph, ms, mean, max, gain, size, note -AutoSize | Out-String -Width 200
"total files: $($rows.Count), total KB: $([math]::Round((($rows | Measure-Object size -Sum).Sum) / 1KB))"
