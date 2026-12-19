$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $Root

function Write-Step {
    param([string]$Message)
    Write-Host "`n== $Message ==" -ForegroundColor Cyan
}

function Refresh-Path {
    $machinePath = [Environment]::GetEnvironmentVariable('Path', 'Machine')
    $userPath = [Environment]::GetEnvironmentVariable('Path', 'User')
    if ($machinePath) { $env:Path = "$machinePath;$env:Path" }
    if ($userPath) { $env:Path = "$userPath;$env:Path" }
    $wingetLinks = Join-Path $env:LOCALAPPDATA 'Microsoft\WinGet\Links'
    if (Test-Path $wingetLinks) { $env:Path = "$wingetLinks;$env:Path" }
}

function Test-Node {
    return ($null -ne (Get-Command node -ErrorAction SilentlyContinue)) -and ($null -ne (Get-Command npm -ErrorAction SilentlyContinue))
}

if (-not (Test-Node)) {
    Write-Host "Node.js est necessaire pour lancer ARSENAL FORGE." -ForegroundColor Yellow
    $winget = Get-Command winget -ErrorAction SilentlyContinue
    if ($null -eq $winget) {
        Start-Process 'https://nodejs.org/'
        throw "Node.js est absent et winget est introuvable. Installe Node.js LTS depuis la page ouverte, puis relance ce fichier."
    }
    $answer = Read-Host "Installer Node.js LTS avec winget ? (O/N)"
    if ($answer -notmatch '^[Oo]') {
        throw "Installation annulee."
    }
    Write-Step "Installation de Node.js LTS"
    & winget install --id OpenJS.NodeJS.LTS --exact --silent --accept-package-agreements --accept-source-agreements
    if ($LASTEXITCODE -ne 0) {
        throw "winget a echoue avec le code $LASTEXITCODE."
    }
    Start-Sleep -Seconds 3
    Refresh-Path
    $nodeKey = Get-ItemProperty -Path 'HKLM:\SOFTWARE\Node.js' -Name InstallPath -ErrorAction SilentlyContinue
    if ($nodeKey -and $nodeKey.InstallPath) {
        $env:Path = "$($nodeKey.InstallPath);$env:Path"
    }
}

if (-not (Test-Node)) {
    throw "Node.js est installe mais introuvable. Redemarre Windows puis relance le lanceur."
}

Write-Step "Verification des dependances"
& npm install --no-audit --no-fund --loglevel=error
if ($LASTEXITCODE -ne 0) {
    throw "npm install a echoue avec le code $LASTEXITCODE."
}

$Url = 'http://127.0.0.1:5173'
Write-Step "Demarrage du serveur ARSENAL FORGE"
$server = Start-Process -FilePath 'cmd.exe' -ArgumentList '/c', 'npm run dev -- --host 127.0.0.1 --port 5173 --strictPort' -WorkingDirectory $Root -NoNewWindow -PassThru

try {
    $ready = $false
    for ($i = 0; $i -lt 30; $i++) {
        if ($server.HasExited) {
            throw "Le serveur Vite s'est arrete. Verifie que le port 5173 est libre."
        }
        try {
            $response = Invoke-WebRequest -Uri $Url -UseBasicParsing -TimeoutSec 2 -ErrorAction Stop
            if ($response.StatusCode -eq 200) {
                $ready = $true
                break
            }
        } catch {
        }
        Start-Sleep -Seconds 1
    }

    if (-not $ready) {
        throw "Le serveur n'a pas repondu sur $Url."
    }

    Start-Process $Url
    Write-Host "`nARSENAL FORGE est ouvert dans ton navigateur." -ForegroundColor Green
    Write-Host "Laisse cette fenetre ouverte. Ferme-la pour arreter le serveur.`n" -ForegroundColor DarkGray
    $server.WaitForExit()
} catch {
    if (-not $server.HasExited) {
        & taskkill /PID $server.Id /T /F | Out-Null
    }
    throw
}
