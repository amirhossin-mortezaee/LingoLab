# Draws the LingoLab app icon (rounded square, purple gradient, white L + speech bubble dot)
param([string]$OutDir = (Join-Path (Split-Path $PSScriptRoot -Parent) 'icons'))
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

function New-Icon([int]$size, [string]$path) {
  $bmp = New-Object System.Drawing.Bitmap($size, $size)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = 'AntiAlias'
  $g.TextRenderingHint = 'AntiAliasGridFit'
  $g.Clear([System.Drawing.Color]::Transparent)
  $r = [int]($size * 0.22)
  $gp = New-Object System.Drawing.Drawing2D.GraphicsPath
  $d = $r * 2
  $gp.AddArc(0, 0, $d, $d, 180, 90)
  $gp.AddArc($size - $d - 1, 0, $d, $d, 270, 90)
  $gp.AddArc($size - $d - 1, $size - $d - 1, $d, $d, 0, 90)
  $gp.AddArc(0, $size - $d - 1, $d, $d, 90, 90)
  $gp.CloseFigure()
  $c1 = [System.Drawing.Color]::FromArgb(255, 108, 92, 231)
  $c2 = [System.Drawing.Color]::FromArgb(255, 0, 206, 201)
  $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush([System.Drawing.Point]::new(0, 0), [System.Drawing.Point]::new($size, $size), $c1, $c2)
  $g.FillPath($brush, $gp)
  $font = New-Object System.Drawing.Font('Segoe UI Black', [float]($size * 0.56), [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
  $fmt = New-Object System.Drawing.StringFormat
  $fmt.Alignment = 'Center'; $fmt.LineAlignment = 'Center'
  $g.DrawString('L', $font, [System.Drawing.Brushes]::White, ([float]($size * 0.5)), ([float]($size * 0.52)), $fmt)
  $dot = [int]($size * 0.13)
  $g.FillEllipse([System.Drawing.Brushes]::White, [int]($size * 0.68), [int]($size * 0.16), $dot, $dot)
  $g.Dispose()
  $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()
  Write-Host "icon: $path ($size px)"
}

New-Item -ItemType Directory -Force -Path $OutDir | Out-Null
New-Icon 192 (Join-Path $OutDir 'icon-192.png')
New-Icon 512 (Join-Path $OutDir 'icon-512.png')
New-Icon 180 (Join-Path $OutDir 'icon-180.png')
New-Icon 32  (Join-Path $OutDir 'icon-32.png')
