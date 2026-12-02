# Syncs the workspace copy of wordpress-client-dev into global Antigravity plugins
$ErrorActionPreference = "Stop"
$Source = Join-Path $PSScriptRoot "wordpress-client-dev"
$Dest   = Join-Path $HOME ".gemini\config\plugins\wordpress-client-dev"

if (-not (Test-Path $Source)) {
    throw "Source plugin directory not found: $Source"
}

New-Item -ItemType Directory -Force -Path $Dest | Out-Null
Copy-Item -Path (Join-Path $Source "*") -Destination $Dest -Recurse -Force
Write-Host "Synced wordpress-client-dev -> $Dest" -ForegroundColor Green
