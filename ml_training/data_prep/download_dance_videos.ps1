param(
    [string]$SourcesCsv = ".\dance_video_sources.csv",
    [string]$OutputRoot = "C:\Users\sowmi\Desktop\dance_videos",
    [string]$YtDlpExe = ".\yt-dlp.exe",
    [string]$Resolution = "1080"
)

if (!(Test-Path $SourcesCsv)) {
    Write-Error "Sources CSV not found: $SourcesCsv"
    exit 1
}

# Prefer local yt-dlp.exe; fall back to yt-dlp in PATH.
$ytDlpCmd = $null
if (Test-Path $YtDlpExe) {
    $ytDlpCmd = (Resolve-Path $YtDlpExe).Path
}
else {
    $cmd = Get-Command yt-dlp -ErrorAction SilentlyContinue
    if ($cmd) {
        $ytDlpCmd = $cmd.Source
    }
}

if (-not $ytDlpCmd) {
    Write-Error "yt-dlp not found. Place yt-dlp.exe in this folder or install yt-dlp in PATH."
    exit 1
}

New-Item -ItemType Directory -Path $OutputRoot -Force | Out-Null

$rows = Import-Csv $SourcesCsv
foreach ($row in $rows) {
    $dance = $row.dance.Trim().ToLower()
    $url = $row.url.Trim()

    if ([string]::IsNullOrWhiteSpace($dance) -or [string]::IsNullOrWhiteSpace($url)) {
        continue
    }

    $targetDir = Join-Path $OutputRoot $dance
    New-Item -ItemType Directory -Path $targetDir -Force | Out-Null

    $outTemplate = Join-Path $targetDir "%(title)s [%(id)s].%(ext)s"

    Write-Host "Downloading $dance -> $url"
    & $ytDlpCmd -S "res:$Resolution" --merge-output-format mp4 -o $outTemplate $url
}

Write-Host "Done. Videos saved under: $OutputRoot"
