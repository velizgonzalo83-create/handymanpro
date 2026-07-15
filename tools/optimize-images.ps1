param(
  [string]$InputDir = "assets/raw",
  [string]$OutputDir = "assets/img",
  [int]$MaxWidth = 1600,
  [int]$Quality = 82
)

$magick = Get-Command magick -ErrorAction SilentlyContinue
if (-not $magick) {
  Write-Error "ImageMagick no esta instalado. Instala https://imagemagick.org y vuelve a ejecutar este script."
  exit 1
}

if (-not (Test-Path $InputDir)) {
  Write-Error "No existe la carpeta de entrada: $InputDir"
  exit 1
}

if (-not (Test-Path $OutputDir)) {
  New-Item -Path $OutputDir -ItemType Directory | Out-Null
}

$extensions = @("*.jpg", "*.jpeg", "*.png", "*.webp")
$files = Get-ChildItem -Path $InputDir -File -Include $extensions

if (-not $files) {
  Write-Output "No se encontraron imagenes en $InputDir"
  exit 0
}

foreach ($file in $files) {
  $name = [System.IO.Path]::GetFileNameWithoutExtension($file.Name)
  $outFile = Join-Path $OutputDir ("$name.webp")

  magick "$($file.FullName)" -strip -resize "${MaxWidth}x>" -quality $Quality "$outFile"

  if ($LASTEXITCODE -eq 0) {
    Write-Output "OK: $($file.Name) -> $outFile"
  } else {
    Write-Warning "Fallo al optimizar: $($file.Name)"
  }
}
