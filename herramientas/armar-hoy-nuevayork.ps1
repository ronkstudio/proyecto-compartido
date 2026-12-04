# Baja los eventos públicos de los parques de Nueva York (NYC Parks, datos abiertos de data.cityofnewyork.us, "Upcoming 14 Days")
# y arma data/hoy-nuevayork.json para la sección "Hoy en Nueva York" (tarjeta #304, plan #299). Mismo formato que data/hoy-madrid.json.
#
# Lo corre "Publicar la guía" cada hora. Funciona en Windows PowerShell 5.1 y en PowerShell 7 (el de GitHub Actions).
#   powershell -ExecutionPolicy Bypass -File herramientas/armar-hoy-nuevayork.ps1 -out app/data/hoy-nuevayork.json
#
# Qué deja afuera: clases de gimnasia, deportes, voluntariado, reuniones vecinales y actividades virtuales (no sirven a un turista).
# Qué guarda de cada evento: título (en inglés, como viene), fecha y hora, lugar, distrito, si es gratis y el enlace. No guarda descripciones.
param([string]$out = "app/data/hoy-nuevayork.json", [int]$dias = 2, [int]$max = 300)
$ErrorActionPreference = "Stop"
try { [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12 } catch {}
$url = "https://data.cityofnewyork.us/resource/w3wp-dpdi.json?`$limit=5000"
$r = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 90 -UserAgent "guia-de-viaje/1.0" -Headers @{ Accept = "application/json" }
$crudo = [Text.Encoding]::UTF8.GetString($r.RawContentStream.ToArray()) | ConvertFrom-Json
$eventos = @($crudo | ForEach-Object { $_ })   # en PowerShell 5.1 la lista llega como un solo elemento
if ($eventos.Count -eq 0) { throw "La agenda no devolvió eventos." }

$tz = $null
foreach ($n in @("America/New_York", "Eastern Standard Time")) { try { $tz = [TimeZoneInfo]::FindSystemTimeZoneById($n); break } catch {} }
if (-not $tz) { throw "No se encontró la zona horaria de Nueva York." }
$ahora = [DateTime]::UtcNow
$hoyLocal = [TimeZoneInfo]::ConvertTimeFromUtc($ahora, $tz).Date
$desde = $ahora.AddHours(-3)
$inv = [Globalization.CultureInfo]::InvariantCulture
# PowerShell 7 (GitHub Actions) ya convierte las fechas al leer el JSON; PowerShell 5.1 las deja como texto.
function Hora($v) { if ($v -is [DateTime]) { return [DateTime]::SpecifyKind($v, [DateTimeKind]::Unspecified) }; return [DateTime]::ParseExact(([string]$v).Substring(0, 16), "yyyy-MM-ddTHH:mm", $inv) }

$sirven = @("Art", "Arts & Crafts", "History", "Tours", "Waterfront", "Nature", "Best for Kids", "Urban Park Rangers", "Winter Holidays", "Wildlife",
  "Markets", "Arts, Culture & Fun Series", "Talks", "Birding", "Festivals", "Food", "Theater", "Film", "Concerts", "Music", "Dance", "Holiday Events",
  "Walking", "Hiking", "Gardening", "Games")
$noSirven = @("Fitness", "Exercise Classes", "Shape Up NYC", "Recreation Center Programming", "Volunteer", "Dance Classes", "Yoga & Pilates Classes",
  "Community Input Meetings", "STEM Classes", "Virtual/Online Events", "Running/Jogging", "Strength Training/Weightlifting", "Swimming/Aquatics",
  "Basketball/Netball", "Sports", "Seniors", "Outdoor Fitness", "Education", "Workshops")
$distritos = @{ "M" = "Manhattan"; "B" = "Brooklyn"; "X" = "Bronx"; "Q" = "Queens"; "R" = "Staten Island" }

$lista = New-Object System.Collections.ArrayList
$vistos = @{}
foreach ($e in $eventos) {
  $cats = @(([string]$e.categories).Split("|") | ForEach-Object { $_.Trim() } | Where-Object { $_ })
  if (-not ($cats | Where-Object { $sirven -contains $_ })) { continue }
  if ($cats | Where-Object { $noSirven -contains $_ }) { continue }
  $web = [string]$e.link.url
  if ($web -notmatch "^https?://") { continue }
  $web = $web -replace "^http://", "https://"
  $titulo = ([string]$e.title).Trim()
  if (-not $titulo -or -not $e.starttime) { continue }
  if ($titulo -match "(?i)open call|registration|meeting|volunteer|audition|hearing") { continue }   # convocatorias y reuniones
  $local = Hora $e.starttime
  if ($local.Date -gt $hoyLocal.AddDays($dias)) { continue }
  if ($local.Hour -eq 0 -and $local.Minute -eq 0) { continue }   # sin horario
  $utc = [TimeZoneInfo]::ConvertTimeToUtc([DateTime]::SpecifyKind($local, [DateTimeKind]::Unspecified), $tz)
  if ($utc -lt $desde) { continue }
  $fin = ""
  if ($e.endtime) {
    $finLocal = Hora $e.endtime
    if ($finLocal -gt $local -and ($finLocal - $local).TotalMinutes -le 720) { $fin = [TimeZoneInfo]::ConvertTimeToUtc([DateTime]::SpecifyKind($finLocal, [DateTimeKind]::Unspecified), $tz).ToString("yyyy-MM-ddTHH:mm:ssZ") }
  }
  $clave = $web + "|" + $utc.ToString("o")
  if ($vistos.ContainsKey($clave)) { continue }
  $vistos[$clave] = $true
  $barrio = ""; $p = [string]$e.parkids; if ($p) { $barrio = $distritos[$p.Substring(0, 1)] }
  $lugar = ([string]$e.location).Trim(); if (-not $lugar) { $lugar = ([string]$e.parknames).Trim() }
  $texto = ([string]$e.description) + " " + ([string]$e.cost_free)
  [void]$lista.Add([ordered]@{
    t = $titulo
    ini = $utc.ToString("yyyy-MM-ddTHH:mm:ssZ")
    lugar = $lugar
    dir = ""
    barrio = $barrio
    url = $web
    gratis = ($texto -match "(?i)\bfree\b")
    fin = $fin
    serie = ($titulo -match "^(?i)ongoing")
  })
}
$orden = @($lista | Sort-Object { $_.ini } | Select-Object -First $max)
$doc = [ordered]@{
  actualizado = $ahora.ToString("yyyy-MM-ddTHH:mm:ssZ")
  fuente = "Eventos públicos de los parques de Nueva York (NYC Parks, datos abiertos de la Ciudad). Cada evento enlaza a su página en nycgovparks.org."
  eventos = $orden
}
$json = $doc | ConvertTo-Json -Depth 6 -Compress
$dirOut = Split-Path -Parent $out
if ($dirOut -and -not (Test-Path $dirOut)) { New-Item -ItemType Directory -Path $dirOut | Out-Null }
[IO.File]::WriteAllText($ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($out), $json, (New-Object Text.UTF8Encoding($false)))
Write-Host ("Listo: " + $orden.Count + " eventos con horario entre hoy y los próximos " + $dias + " días, de " + $eventos.Count + " de la agenda.")
