# Lokaal testen (alleen voor ontwikkelen, wordt nooit live gezet).
# Overgenomen uit de KidsTrainer-repositories; voor QFocus serveert hij de gebouwde map dist.
#
# Kleine webserver zonder extra software: draait op de PowerShell die in Windows zit
# (Windows PowerShell 5.1 of PowerShell 7). Start hem via test-lokaal.bat in de hoofdmap.
#
# Wat hij doet:
#  - serveert de publieke map van de app op http://localhost:<poort>/ (alleen deze computer);
#  - stuurt dezelfde beveiligingsheaders mee als live (uit _headers of netlify.toml),
#    zodat een CSP-fout lokaal net zo zichtbaar is als op Netlify;
#  - serveert alleen de bestanden die ook live gaan (tools/deploy-bestanden.txt, als die er is);
#  - zet caching uit (Cache-Control: no-store), zodat je na een wijziging meteen de nieuwe versie ziet.
#
# Gebruik zelf (meestal niet nodig):
#   powershell -NoProfile -ExecutionPolicy Bypass -File tools\test-lokaal.ps1 -Naam "QFocus website" -Map "dist" -Poort 8812

param(
  [string]$Naam = 'KidsTrainer-app',
  [string]$Map = '.',
  [int]$Poort = 8800,
  [switch]$GeenBrowser
)

$ErrorActionPreference = 'Stop'
# KidsTrainer-testen.bat start alle apps tegelijk en opent zelf een overzichtspagina.
if ($env:KIDSTRAINER_GEEN_BROWSER -eq '1') { $GeenBrowser = [switch]::Present }
$repo = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$root = [System.IO.Path]::GetFullPath((Join-Path $repo $Map)).TrimEnd('\', '/')
$url = "http://localhost:$Poort/"

function Schrijf([string]$tekst) { Write-Host $tekst }

if (-not (Test-Path $root -PathType Container)) {
  Schrijf "  De map '$Map' bestaat niet. Is de buildstap gelukt?"
  exit 1
}

# ---- Welke bestanden gaan live? (alleen bij apps die vanuit de hoofdmap gepubliceerd worden)
$lijstBestand = Join-Path $repo 'tools/deploy-bestanden.txt'
$publiek = $null
if (Test-Path $lijstBestand) {
  $publiek = @()
  foreach ($regel in [System.IO.File]::ReadAllLines($lijstBestand)) {
    $r = $regel.Trim()
    if ($r -and -not $r.StartsWith('#')) { $publiek += $r.Trim('/') }
  }
}

# ---- Headers inlezen zoals Netlify ze toepast
$regels = New-Object System.Collections.ArrayList
function Voeg-Regel([string]$patroon) {
  $re = '^' + ([regex]::Escape($patroon) -replace '\\\*', '.*' -replace ':[A-Za-z]+', '[^/]+') + '$'
  $regel = @{ Patroon = $patroon; Regex = $re; Headers = New-Object System.Collections.ArrayList }
  [void]$regels.Add($regel)
  return $regel
}

$headersBestand = Join-Path $root '_headers'
$tomlBestand = Join-Path $repo 'netlify.toml'
$bron = 'geen'
if (Test-Path $headersBestand) {
  $bron = '_headers'
  $huidig = $null
  foreach ($regel in [System.IO.File]::ReadAllLines($headersBestand)) {
    if ($regel.Trim() -eq '' -or $regel.Trim().StartsWith('#')) { continue }
    if ($regel -match '^\S') { $huidig = Voeg-Regel $regel.Trim(); continue }
    if ($huidig -and $regel -match '^\s+([^:]+):\s*(.*)$') {
      [void]$huidig.Headers.Add(@($Matches[1].Trim(), $Matches[2].Trim()))
    }
  }
} elseif (Test-Path $tomlBestand) {
  # Eenvoudige lezer voor [[headers]]-blokken in netlify.toml
  $huidig = $null; $inValues = $false
  foreach ($regel in [System.IO.File]::ReadAllLines($tomlBestand)) {
    $t = $regel.Trim()
    if ($t -match '^\[\[headers\]\]$') { $huidig = $null; $inValues = $false; continue }
    if ($t -match '^\[headers\.values\]$') { $inValues = $true; continue }
    if ($t -match '^\[') { $huidig = $null; $inValues = $false; continue }
    if ($t -match '^for\s*=\s*"(.*)"$') { $huidig = Voeg-Regel $Matches[1]; $bron = 'netlify.toml'; continue }
    if ($huidig -and $inValues -and $t -match '^"?([A-Za-z0-9-]+)"?\s*=\s*"(.*)"$') {
      [void]$huidig.Headers.Add(@($Matches[1], ($Matches[2] -replace '\\"', '"')))
    }
  }
}

function Headers-Voor([string]$pad) {
  $uit = [ordered]@{}
  foreach ($r in $regels) {
    if ($pad -match $r.Regex) {
      foreach ($h in $r.Headers) {
        $k = $h[0]
        if ($uit.Contains($k)) { $uit[$k] = $uit[$k] + ', ' + $h[1] } else { $uit[$k] = $h[1] }
      }
    }
  }
  # Lokaal nooit cachen: anders zie je een oude versie na een wijziging.
  $uit['Cache-Control'] = 'no-store'
  # Herkenningsteken, zodat een tweede dubbelklik ziet dat deze app al draait.
  $uit['X-KidsTrainer-Lokaal'] = $Naam
  # Strict-Transport-Security doet niets via http; browsers negeren hem op localhost.
  return $uit
}

$types = @{
  '.html' = 'text/html; charset=utf-8'; '.htm' = 'text/html; charset=utf-8'
  '.js' = 'text/javascript; charset=utf-8'; '.mjs' = 'text/javascript; charset=utf-8'
  '.css' = 'text/css; charset=utf-8'; '.json' = 'application/json; charset=utf-8'
  '.webmanifest' = 'application/manifest+json'; '.txt' = 'text/plain; charset=utf-8'
  '.xml' = 'application/xml; charset=utf-8'; '.svg' = 'image/svg+xml'
  '.png' = 'image/png'; '.jpg' = 'image/jpeg'; '.jpeg' = 'image/jpeg'; '.gif' = 'image/gif'
  '.webp' = 'image/webp'; '.avif' = 'image/avif'; '.ico' = 'image/x-icon'
  '.woff' = 'font/woff'; '.woff2' = 'font/woff2'; '.ttf' = 'font/ttf'; '.otf' = 'font/otf'
  '.mp3' = 'audio/mpeg'; '.wav' = 'audio/wav'; '.ogg' = 'audio/ogg'; '.m4a' = 'audio/mp4'
  '.mp4' = 'video/mp4'; '.webm' = 'video/webm'; '.wasm' = 'application/wasm'
  '.glb' = 'model/gltf-binary'; '.gltf' = 'model/gltf+json'; '.gz' = 'application/gzip'
  '.pdf' = 'application/pdf'
}

function Is-Publiek([string]$relatief) {
  $delen = $relatief.Split('/')
  foreach ($d in $delen) { if ($d.StartsWith('.')) { return $false } }
  if ($delen[-1] -eq '_headers' -or $delen[-1] -eq '_redirects') { return $false }
  if ($null -eq $publiek) { return $true }
  foreach ($p in $publiek) {
    if ($relatief -eq $p -or $relatief.StartsWith($p + '/')) { return $true }
  }
  return $false
}

# Zoekt het bestand bij een webpad, zoals Netlify dat doet. Geeft @(status, bestand, locatie).
function Zoek([string]$pad) {
  $relatief = $pad.TrimStart('/')
  if ($relatief.Contains('\') -or $relatief.Contains('..') -or $relatief.Contains(':')) { return @(404, $null, $null) }
  $kandidaat = if ($relatief) { Join-Path $root $relatief } else { $root }
  $vol = [System.IO.Path]::GetFullPath($kandidaat)
  if (-not ($vol -eq $root -or $vol.StartsWith($root + [System.IO.Path]::DirectorySeparatorChar, [System.StringComparison]::OrdinalIgnoreCase))) { return @(404, $null, $null) }
  if (Test-Path -LiteralPath $vol -PathType Container) {
    # Geen doorverwijzing naar het pad met '/': de browser kan een oude (kapotte) doorverwijzing
    # onthouden. We serveren index.html meteen; de site gebruikt alleen absolute paden.
    $index = Join-Path $vol 'index.html'
    $relIndex = (($relatief.TrimEnd('/') + '/index.html').TrimStart('/'))
    if ((Test-Path -LiteralPath $index -PathType Leaf) -and (Is-Publiek $relIndex)) { return @(200, $index, $null) }
    return @(404, $null, $null)
  }
  if ((Test-Path -LiteralPath $vol -PathType Leaf) -and (Is-Publiek $relatief)) { return @(200, $vol, $null) }
  if ((Test-Path -LiteralPath ($vol + '.html') -PathType Leaf) -and (Is-Publiek ($relatief + '.html'))) { return @(200, ($vol + '.html'), $null) }
  return @(404, $null, $null)
}

# ---- Samen testen: links naar live adressen omzetten naar de lokale apps
# KidsTrainer-testen.bat zet KIDSTRAINER_SAMEN=1. Dan wijzen links tussen portaal en trainers
# naar localhost, zodat je lokaal heen en weer kunt klikken. De bestanden zelf veranderen niet.
$samen = ($env:KIDSTRAINER_SAMEN -eq '1')
$lokaleAdressen = [ordered]@{
  'https://www.kidstrainer.nl' = 'http://localhost:8800'
  'https://kidstrainer.nl' = 'http://localhost:8800'
  'https://topo-trainer.netlify.app' = 'http://localhost:8801'
  'https://tafel-trainer.netlify.app' = 'http://localhost:8802'
  'https://klok-trainer.netlify.app' = 'http://localhost:8803'
  'https://taal-trainer.netlify.app' = 'http://localhost:8804'
  'https://dropblock.netlify.app' = 'http://localhost:8805'
  'https://rekenexpeditie.netlify.app' = 'http://localhost:8806'
}

function Hash-Van([string]$tekst) {
  $sha = [System.Security.Cryptography.SHA256]::Create()
  try { return 'sha256-' + [Convert]::ToBase64String($sha.ComputeHash([System.Text.Encoding]::UTF8.GetBytes($tekst))) }
  finally { $sha.Dispose() }
}

# Zet live adressen om naar lokale. Verandert daardoor een inline script, dan wordt de
# bijbehorende sha256-hash in de CSP meeveranderd, zodat de CSP net zo streng blijft als live.
function Zet-Links-Om([byte[]]$bytes, $headers) {
  $tekst = [System.Text.Encoding]::UTF8.GetString($bytes)
  $nieuw = $tekst
  foreach ($k in $lokaleAdressen.Keys) { $nieuw = $nieuw.Replace($k, $lokaleAdressen[$k]) }
  if ($nieuw -eq $tekst) { return $bytes }
  $csp = $headers['Content-Security-Policy']
  if ($csp) {
    $oud = [regex]::Matches($tekst, '<script>([\s\S]*?)</script>')
    $nw = [regex]::Matches($nieuw, '<script>([\s\S]*?)</script>')
    for ($i = 0; $i -lt [Math]::Min($oud.Count, $nw.Count); $i++) {
      $a = $oud[$i].Groups[1].Value; $b = $nw[$i].Groups[1].Value
      if ($a -ne $b) { $csp = $csp.Replace((Hash-Van $a), (Hash-Van $b)) }
    }
    $headers['Content-Security-Policy'] = $csp
  }
  return [System.Text.Encoding]::UTF8.GetBytes($nieuw)
}

# Welke branch staat er in deze repository? (voor het overzicht: main of een PR-branch)
function Huidige-Branch {
  try {
    $head = ([System.IO.File]::ReadAllText((Join-Path $repo '.git/HEAD'))).Trim()
    if ($head.StartsWith('ref: refs/heads/')) { return $head.Substring(16) }
    return $head.Substring(0, [Math]::Min(7, $head.Length))
  } catch { return '' }
}

# ---- Alles stoppen vanaf de overzichtspagina
# KidsTrainer-testen.bat maakt per keer een geheime sleutel (KIDSTRAINER_TOKEN). Alleen de pagina die
# de portaalserver zelf serveert kent die sleutel; andere websites kunnen hem niet lezen en
# niet meesturen. De stopknop werkt alleen met die sleutel, vanaf deze computer (127.0.0.1).
$token = [string]$env:KIDSTRAINER_TOKEN
$script:stoppen = $false

function Host-Is-Lokaal([string]$verzoek) {
  $m = [regex]::Match($verzoek, "(?im)^Host:\s*([^\r\n]+)")
  if (-not $m.Success) { return $false }
  $h = $m.Groups[1].Value.Trim().ToLower()
  return ($h -eq "localhost:$Poort" -or $h -eq "127.0.0.1:$Poort")
}

function Kop-Waarde([string]$verzoek, [string]$naam) {
  $m = [regex]::Match($verzoek, "(?im)^" + [regex]::Escape($naam) + ":\s*([^\r\n]+)")
  if ($m.Success) { return $m.Groups[1].Value.Trim() }
  return ''
}

# Stopt de andere KidsTrainer-servers (poort 8800-8806, alleen processen met test-lokaal.ps1)
# en het venster van KidsTrainer-testen.bat. Deze server stopt daarna zelf.
function Stop-Andere-Servers {
  if (-not (Get-Command Get-NetTCPConnection -ErrorAction SilentlyContinue)) { return }
  foreach ($p in 8800..8806) {
    if ($p -eq $Poort) { continue }
    foreach ($c in @(Get-NetTCPConnection -LocalPort $p -State Listen -ErrorAction SilentlyContinue)) {
      $proc = Get-CimInstance Win32_Process -Filter ('ProcessId=' + $c.OwningProcess)
      if ($proc -and $proc.CommandLine -like '*test-lokaal.ps1*') { taskkill /T /F /PID $proc.ParentProcessId *> $null }
    }
  }
  foreach ($proc in @(Get-CimInstance Win32_Process -Filter "Name='cmd.exe'" -ErrorAction SilentlyContinue)) {
    if ($proc.CommandLine -like '*KidsTrainer-testen.bat*') { taskkill /T /F /PID $proc.ProcessId *> $null }
  }
}

function Json-Tekst([string]$t) { return '"' + $t.Replace('\', '\\').Replace('"', '\"') + '"' }

$statusTekst = @{ 200 = 'OK'; 301 = 'Moved Permanently'; 400 = 'Bad Request'; 403 = 'Forbidden'; 404 = 'Not Found'; 405 = 'Method Not Allowed' }

function Antwoord($stream, [int]$status, $headers, [byte[]]$body, [bool]$zonderBody) {
  $sb = New-Object System.Text.StringBuilder
  [void]$sb.Append("HTTP/1.1 $status $($statusTekst[$status])`r`n")
  foreach ($k in $headers.Keys) { [void]$sb.Append("${k}: $($headers[$k])`r`n") }
  [void]$sb.Append("Content-Length: $($body.Length)`r`nConnection: close`r`n`r`n")
  $kop = [System.Text.Encoding]::ASCII.GetBytes($sb.ToString())
  $stream.Write($kop, 0, $kop.Length)
  if (-not $zonderBody -and $body.Length -gt 0) { $stream.Write($body, 0, $body.Length) }
  $stream.Flush()
}

function Behandel($client, [string]$verzoek) {
  $stream = $client.GetStream()
  $eerste = ($verzoek -split "`r`n")[0]
  $delen = $eerste -split ' '
  if ($delen.Length -lt 2) { Antwoord $stream 400 ([ordered]@{ 'Content-Type' = 'text/plain' }) ([byte[]]@()) $false; return }
  $methode = $delen[0]
  $pad = ($delen[1] -split '[?#]')[0]
  try { $pad = [System.Uri]::UnescapeDataString($pad) } catch { $pad = '/' }
  if (-not $pad.StartsWith('/')) { $pad = '/' }
  if ($pad -eq '/__kidstrainer-lokaal/overzicht' -and $token -and (Host-Is-Lokaal $verzoek)) {
    # Overzichtspagina van KidsTrainer-testen.bat, met de sleutel voor de stopknop erin.
    $pagina = Join-Path $repo 'tools/alle-apps/overzicht.html'
    if (Test-Path $pagina -PathType Leaf) {
      $html = [System.IO.File]::ReadAllText($pagina).Replace('__KIDSTRAINER_TOKEN__', $token)
      $kop = [ordered]@{
        'Content-Type' = 'text/html; charset=utf-8'; 'Cache-Control' = 'no-store'
        'Content-Security-Policy' = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src http://localhost:8800 http://localhost:8801 http://localhost:8802 http://localhost:8803 http://localhost:8804 http://localhost:8805 http://localhost:8806; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"
        'Referrer-Policy' = 'no-referrer'; 'X-Frame-Options' = 'DENY'; 'X-Content-Type-Options' = 'nosniff'
      }
      Antwoord $stream 200 $kop ([System.Text.Encoding]::UTF8.GetBytes($html)) ($methode -eq 'HEAD')
      return
    }
  }
  if ($pad -eq '/__kidstrainer-lokaal/stop') {
    $kop = [ordered]@{ 'Content-Type' = 'text/plain; charset=utf-8'; 'Cache-Control' = 'no-store' }
    $goed = ($methode -eq 'POST') -and $token -and (Host-Is-Lokaal $verzoek) -and ((Kop-Waarde $verzoek 'X-KidsTrainer-Token') -ceq $token)
    if (-not $goed) {
      Antwoord $stream 403 $kop ([System.Text.Encoding]::UTF8.GetBytes('Niet toegestaan')) $false
      Schrijf ("  {0} {1} -> 403 (geweigerd)" -f $methode, $pad)
      return
    }
    Antwoord $stream 200 $kop ([System.Text.Encoding]::UTF8.GetBytes('Alle apps stoppen')) $false
    Schrijf '  Stopknop op de overzichtspagina: alle apps stoppen.'
    Stop-Andere-Servers
    $script:stoppen = $true
    return
  }
  if ($pad -eq '/__kidstrainer-lokaal') {
    # Statuscheck voor de overzichtspagina van KidsTrainer-testen.bat (bestaat alleen lokaal).
    $ok = [ordered]@{ 'Cache-Control' = 'no-store'; 'Access-Control-Allow-Origin' = '*'; 'X-KidsTrainer-Lokaal' = $Naam }
    $ok['Content-Type'] = 'application/json; charset=utf-8'
    $json = '{"naam":' + (Json-Tekst $Naam) + ',"branch":' + (Json-Tekst (Huidige-Branch)) + ',"samen":' + $(if ($samen) { 'true' } else { 'false' }) + '}'
    Antwoord $stream 200 $ok ([System.Text.Encoding]::UTF8.GetBytes($json)) ($methode -eq 'HEAD')
    return
  }
  $headers = Headers-Voor $pad
  if ($methode -ne 'GET' -and $methode -ne 'HEAD') {
    $headers['Allow'] = 'GET, HEAD'
    Antwoord $stream 405 $headers ([byte[]]@()) $false
    return
  }
  $res = Zoek $pad
  $status = $res[0]
  if ($status -eq 301) {
    $headers['Location'] = $res[2]
    Antwoord $stream 301 $headers ([byte[]]@()) ($methode -eq 'HEAD')
  } elseif ($status -eq 200) {
    $ext = [System.IO.Path]::GetExtension($res[1]).ToLower()
    $type = $types[$ext]; if (-not $type) { $type = 'application/octet-stream' }
    $headers['Content-Type'] = $type
    $body = [System.IO.File]::ReadAllBytes($res[1])
    if ($samen -and ($type -match '^text/|javascript|json|xml|svg')) { $body = Zet-Links-Om $body $headers }
    Antwoord $stream 200 $headers $body ($methode -eq 'HEAD')
  } else {
    $pagina404 = Join-Path $root '404.html'
    if ((Test-Path $pagina404 -PathType Leaf) -and (Is-Publiek '404.html')) {
      $body = [System.IO.File]::ReadAllBytes($pagina404)
      $headers['Content-Type'] = 'text/html; charset=utf-8'
    } else {
      $body = [System.Text.Encoding]::UTF8.GetBytes("Niet gevonden: $pad`n(Dit bestand gaat ook niet live, of bestaat niet.)")
      $headers['Content-Type'] = 'text/plain; charset=utf-8'
    }
    Antwoord $stream 404 $headers $body ($methode -eq 'HEAD')
  }
  Schrijf ("  {0} {1} -> {2}" -f $methode, $pad, $status)
}

# ---- Server starten (alleen bereikbaar vanaf deze computer)
# Oude QFocus-testserver (poort 8810, van een eerdere versie) netjes stoppen, zodat die niet in de weg zit.
if ($Naam -eq 'QFocus website' -and (Get-Command Get-NetTCPConnection -ErrorAction SilentlyContinue)) {
  foreach ($c in @(Get-NetTCPConnection -LocalPort 8810 -State Listen -ErrorAction SilentlyContinue)) {
    $proc = Get-CimInstance Win32_Process -Filter ('ProcessId=' + $c.OwningProcess)
    if ($proc -and $proc.CommandLine -like '*test-lokaal.ps1*') {
      Schrijf '  Oude testserver op poort 8810 gevonden en gestopt.'
      Stop-Process -Id $c.OwningProcess -Force -ErrorAction SilentlyContinue
    }
  }
}
$listener = New-Object System.Net.Sockets.TcpListener([System.Net.IPAddress]::Loopback, $Poort)
try {
  $listener.Start()
} catch {
  # Poort bezet: draait deze app misschien al in een ander venster?
  $draaitAl = $false
  try {
    $wc = New-Object System.Net.WebClient
    [void]$wc.DownloadString($url)
    $draaitAl = ($wc.ResponseHeaders['X-KidsTrainer-Lokaal'] -eq $Naam)
  } catch { }
  if ($draaitAl) {
    Schrijf ''
    Schrijf "  $Naam draait al op $url (in een ander venster)."
    Schrijf '  De browser gaat nu open. Dit venster mag dicht.'
    if (-not $GeenBrowser) { Start-Process $url }
    Start-Sleep -Seconds 3
    exit 0
  }
  Schrijf "  Poort $Poort is bezet door een ander programma. Sluit dat programma en probeer opnieuw."
  exit 1
}

Schrijf ''
Schrijf "  $Naam draait lokaal op:  $url"
Schrijf "  Map: $root"
if ($bron -eq 'geen') {
  Schrijf '  Let op: geen _headers of netlify.toml gevonden, dus geen beveiligingsheaders (zoals live).'
} else {
  Schrijf "  Beveiligingsheaders uit $bron (zelfde als live). Caching staat lokaal uit."
}
if ($samen) { Schrijf '  Samen testen: links naar kidstrainer.nl en de trainers gaan naar de lokale apps.' }
$branch = Huidige-Branch
if ($branch -and $branch -ne 'main') { Schrijf "  Let op: deze app staat op branch '$branch' (testversie), niet op main." }
if ($null -ne $publiek) { Schrijf '  Alleen bestanden uit tools/deploy-bestanden.txt zijn bereikbaar (net als live).' }
Schrijf ''
Schrijf '  Laat dit venster open zolang je test. Stoppen: sluit dit venster of druk op Ctrl+C.'
Schrijf '  Tip: druk in de browser op F12 en kijk bij Console of er rode fouten staan.'
Schrijf ''
if (-not $GeenBrowser) { Start-Process $url }

# Meerdere verbindingen tegelijk bijhouden: browsers openen soms verbindingen die (nog) niets sturen.
$open = New-Object System.Collections.ArrayList
$buffer = New-Object byte[] 65536
try {
  while ($true) {
    $bezig = $false
    while ($listener.Pending()) {
      $c = $listener.AcceptTcpClient()
      $c.NoDelay = $true
      [void]$open.Add(@{ Client = $c; Data = New-Object System.Text.StringBuilder; Start = [DateTime]::UtcNow })
      $bezig = $true
    }
    foreach ($v in @($open)) {
      $klaar = $false
      try {
        $s = $v.Client.GetStream()
        while ($s.DataAvailable) {
          $n = $s.Read($buffer, 0, $buffer.Length)
          if ($n -le 0) { break }
          [void]$v.Data.Append([System.Text.Encoding]::ASCII.GetString($buffer, 0, $n))
          $bezig = $true
        }
        $tekst = $v.Data.ToString()
        if ($tekst.Contains("`r`n`r`n")) {
          Behandel $v.Client $tekst
          $klaar = $true
        } elseif (([DateTime]::UtcNow - $v.Start).TotalSeconds -gt 30 -or $v.Data.Length -gt 65536) {
          $klaar = $true
        }
      } catch {
        $klaar = $true
      }
      if ($klaar) {
        try { $v.Client.Close() } catch { }
        $open.Remove($v)
      }
    }
    if ($script:stoppen) { break }
    if (-not $bezig) { Start-Sleep -Milliseconds 5 }
  }
} finally {
  $listener.Stop()
}
