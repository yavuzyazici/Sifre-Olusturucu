# sifreolusturucu.com - FTP ile yayina alma
#
# build/ klasorunun icerigini sunucudaki web kokune yukler. Kullanici adi ve
# sifre calisma aninda sorulur; hicbir yere yazilmaz, komut satirinda da
# gorunmez (curl'e standart girdi uzerinden verilir).
#
# Kullanim (repo kokunde):
#   powershell -ExecutionPolicy Bypass -File scripts\deploy-ftp.ps1
#   ... -DryRun          # baglanmadan yuklenecek dosyalari listeler
#   ... -SkipBuild       # npm run build adimini atlar
#   ... -RemoteRoot ""   # FTP hesabi dogrudan web kokune aciliyorsa
#   ... -SkipCertCheck   # sunucu sertifikasi alan adiyla eslesmiyorsa
#
# Not: Dosyalar ASCII tutuldu; Windows PowerShell 5.1 BOM'suz UTF-8 dosyalardaki
# Turkce karakterleri bozuk okur.

param(
	[string]$FtpHost = 'ftp.sifreolusturucu.com',
	[string]$RemoteRoot = 'httpdocs',
	[switch]$DryRun,
	[switch]$SkipBuild,
	[switch]$SkipCertCheck
)

$ErrorActionPreference = 'Stop'
$repoRoot = Split-Path -Parent $PSScriptRoot
$buildDir = Join-Path $repoRoot 'build'

if (-not $SkipBuild) {
	Write-Host '>> npm run build' -ForegroundColor Yellow
	Push-Location $repoRoot
	try {
		& npm run build
		if ($LASTEXITCODE -ne 0) { throw 'Derleme basarisiz oldu.' }
	} finally {
		Pop-Location
	}
}

if (-not (Test-Path (Join-Path $buildDir 'index.html'))) {
	throw "build\index.html bulunamadi. Once 'npm run build' calistirin."
}

# Her dosya icin uzak adres: ftp://host/<RemoteRoot>/<goreli yol>
$files = Get-ChildItem -Path $buildDir -Recurse -File | Sort-Object FullName
$prefix = if ($RemoteRoot) { $RemoteRoot.Trim('/') + '/' } else { '' }
$uploads = foreach ($file in $files) {
	$relative = $file.FullName.Substring($buildDir.Length).TrimStart('\', '/').Replace('\', '/')
	$encoded = ($relative.Split('/') | ForEach-Object { [Uri]::EscapeDataString($_) }) -join '/'
	[pscustomobject]@{
		Local  = $file.FullName.Replace('\', '/')
		Remote = "ftp://$FtpHost/$prefix$encoded"
	}
}

Write-Host ("{0} dosya -> ftp://{1}/{2}" -f $uploads.Count, $FtpHost, $prefix) -ForegroundColor Cyan

if ($DryRun) {
	$uploads | ForEach-Object { Write-Host "  $($_.Remote)" }
	Write-Host 'DryRun: baglanti kurulmadi.' -ForegroundColor Yellow
	return
}

$credential = Get-Credential -Message "FTP hesabi ($FtpHost)"
if ($null -eq $credential) { throw 'Kimlik bilgisi girilmedi.' }

# curl yapilandirma dosyasindaki tirnakli degerlerde \ ve " kacislanmali
function ConvertTo-CurlValue([string]$value) {
	return '"' + $value.Replace('\', '\\').Replace('"', '\"') + '"'
}

$plainPassword = $credential.GetNetworkCredential().Password
$lines = New-Object System.Collections.Generic.List[string]
$lines.Add('user = ' + (ConvertTo-CurlValue ($credential.UserName + ':' + $plainPassword)))
$lines.Add('ssl-reqd')
$lines.Add('ftp-create-dirs')
$lines.Add('show-error')
$lines.Add('silent')
$lines.Add('connect-timeout = 20')
$lines.Add('write-out = "%{response_code}  %{url}\n"')
if ($SkipCertCheck) { $lines.Add('insecure') }
foreach ($item in $uploads) {
	$lines.Add('upload-file = ' + (ConvertTo-CurlValue $item.Local))
	$lines.Add('url = ' + (ConvertTo-CurlValue $item.Remote))
}

# Tek curl sureci, tek baglanti; yapilandirma standart girdiden okunur.
$previousEncoding = $OutputEncoding
$OutputEncoding = New-Object System.Text.UTF8Encoding($false)
try {
	($lines -join "`n") | & curl.exe --config -
	$exitCode = $LASTEXITCODE
} finally {
	$OutputEncoding = $previousEncoding
	$plainPassword = $null
	$lines.Clear()
}

if ($exitCode -ne 0) {
	Write-Host "curl hata kodu: $exitCode" -ForegroundColor Red
	Write-Host 'Sertifika hatasi (60) icin -SkipCertCheck, yanlis klasor icin -RemoteRoot deneyin.' -ForegroundColor Yellow
	exit $exitCode
}

Write-Host ''
Write-Host 'Yukleme tamamlandi. Simdi Cloudflare onbellegini temizleyin (Caching > Purge Everything).' -ForegroundColor Green
