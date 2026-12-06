# Arma app/data/avisos-auto.json con avisos que la guía muestra sola en Inicio e Info (tarjeta #302, plan #299).
# Lo corre "Publicar la guía" cada hora. No cambia nada en el repositorio: el archivo va solo a la copia publicada.
# Los avisos cargados a mano siguen en app/data/avisos.json; la app junta los dos.
#
#   powershell -ExecutionPolicy Bypass -File herramientas/armar-avisos.ps1 -out app/data/avisos-auto.json
#
# Fuentes (todas oficiales o abiertas, sin claves; el pedido se presenta como guia-de-viaje/1.0):
#   1. Open-Meteo: pronóstico de hoy y mañana para todas las ciudades (calor o frío extremo, lluvia fuerte, viento, nieve, granizo).
#   2. MeteoAlarm: alertas oficiales naranja y roja de los servicios meteorológicos de Europa (solo la zona de cada ciudad).
#   3. Servicio meteorológico de EE. UU. (api.weather.gov): alertas graves para Nueva York.
#   4. TfL: líneas del metro de Londres cortadas, con demoras importantes o cerradas.
#   5. MTA: líneas del metro de Nueva York cortadas o con demoras, ahora mismo.
#   6. NYC Open Data: desfiles y carreras de hoy que cortan calles en Manhattan o Brooklyn.
# Si una fuente falla, no aporta avisos (las otras siguen). Cada aviso vence hoy o mañana: si este paso deja de correr, no quedan avisos viejos.
#
# El archivo NO lleva textos: lleva claves ("t" título, "x" texto, frases de cada línea) que la app convierte en frases ya traducidas
# a los 8 idiomas (AV_AUTO en js/app.js). Nombres de líneas van tal cual. Así ningún aviso sale en inglés o sin traducir.
param([string]$out = "app/data/avisos-auto.json", [string]$datos = "app/data", [string]$niveles = "Orange|Red")
$ErrorActionPreference = "Stop"
try { [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12 } catch {}
$UA = "guia-de-viaje/1.0"
function Bajar($url, $accept = "application/json") {
  $r = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 60 -UserAgent $UA -Headers @{ Accept = $accept }
  return [Text.Encoding]::UTF8.GetString($r.RawContentStream.ToArray())
}

# Ciudades: salen solas de app/data/<id>-local.js (coordCentro), así una ciudad nueva entra sin tocar este archivo.
$ciudades = @()
foreach ($f in Get-ChildItem (Join-Path $datos "*-local.js")) {
  $t = [IO.File]::ReadAllText($f.FullName)
  $id = [regex]::Match($t, "CITY_EXTRA\.([a-z]+)").Groups[1].Value
  $c = [regex]::Match($t, "coordCentro:\s*\[\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)")
  if ($id -and $c.Success) { $ciudades += [pscustomobject]@{ id = $id; lat = $c.Groups[1].Value; lon = $c.Groups[2].Value; off = 0 } }
}
$avisos = [ordered]@{}
foreach ($c in $ciudades) { $avisos[$c.id] = New-Object System.Collections.ArrayList }
function Fecha($v) { if ($v -is [DateTime]) { return $v.ToUniversalTime() }; return ([DateTime]::Parse([string]$v, [Globalization.CultureInfo]::InvariantCulture)).ToUniversalTime() }
function Dia($dt) { return $dt.ToString("yyyy-MM-dd") }
function Sumar($id, $a) { if ($avisos.Contains($id)) { [void]$avisos[$id].Add($a) } }

# 1. Open-Meteo: un solo pedido para todas las ciudades. Da también la diferencia horaria de cada una.
# Umbrales altos a propósito: el cartel sale solo para días fuera de lo común. Dubái y Bangkok tienen calor alto todo el verano.
$calorPorCiudad = @{ dubai = 46; bangkok = 41 }
try {
  $lat = ($ciudades | ForEach-Object { $_.lat }) -join ","; $lon = ($ciudades | ForEach-Object { $_.lon }) -join ","
  $u = "https://api.open-meteo.com/v1/forecast?latitude=$lat&longitude=$lon&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,snowfall_sum,wind_gusts_10m_max,weather_code&timezone=auto&forecast_days=2"
  $r = Bajar $u | ConvertFrom-Json
  if ($r -isnot [array]) { $r = @($r) }
  for ($i = 0; $i -lt $ciudades.Count; $i++) {
    $c = $ciudades[$i]; $d = $r[$i].daily; $c.off = [int]$r[$i].utc_offset_seconds
    for ($k = 0; $k -lt 2; $k++) {
      $cuando = @("hoy", "manana")[$k]; $dia = $d.time[$k]; $desde = $d.time[0]
      $tope = 40; if ($calorPorCiudad.ContainsKey($c.id)) { $tope = $calorPorCiudad[$c.id] }
      $hay = @()
      if ($d.temperature_2m_max[$k] -ne $null -and $d.temperature_2m_max[$k] -ge $tope) { $hay += "calor" }
      if ($d.temperature_2m_min[$k] -ne $null -and $d.temperature_2m_min[$k] -le -10) { $hay += "frio" }
      if ($d.snowfall_sum[$k] -ne $null -and $d.snowfall_sum[$k] -ge 5) { $hay += "nieve" }
      elseif ($d.precipitation_sum[$k] -ne $null -and $d.precipitation_sum[$k] -ge 40) { $hay += "lluvia" }
      if ($d.wind_gusts_10m_max[$k] -ne $null -and $d.wind_gusts_10m_max[$k] -ge 80) { $hay += "viento" }
      if (@(96, 99) -contains [int]$d.weather_code[$k]) { $hay += "tormenta" }
      foreach ($h in $hay) {
        # El aviso de mañana ya se ve hoy (para planear); el de hoy, solo hoy.
        Sumar $c.id ([ordered]@{ tipo = "clima"; t = "$h-$cuando"; x = $h; desde = $desde; hasta = $dia; fuente = "Open-Meteo"; link = "https://open-meteo.com/" })
      }
    }
  }
  Write-Host "Open-Meteo: listo ($($ciudades.Count) ciudades)."
} catch { Write-Host "Open-Meteo falló: $($_.Exception.Message)" }

function Local($id) { $c = $ciudades | Where-Object { $_.id -eq $id } | Select-Object -First 1; return [DateTime]::UtcNow.AddSeconds($c.off) }
function Hasta($id, $fin) {
  # Nunca más allá de mañana (día de la ciudad).
  $man = (Local $id).Date.AddDays(1)
  if (-not $fin -or $fin -gt $man) { return Dia $man }
  if ($fin -lt (Local $id).Date) { return Dia (Local $id).Date }
  return Dia $fin
}

# 2. MeteoAlarm: zonas de cada ciudad por su código oficial (EMMA_ID) y, de respaldo, por nombre.
$tiposMA = @{ "wind" = "viento"; "snow-ice" = "nieve"; "snow" = "nieve"; "thunderstorm" = "tormenta"; "fog" = "niebla"; "high-temperature" = "calor";
  "low-temperature" = "frio"; "coastalevent" = "costa"; "forest-fire" = "incendio"; "rain" = "lluvia"; "flood" = "inundacion"; "rain-flood" = "inundacion"; "flooding" = "inundacion"; "thunderstorms" = "tormenta"; "coastal-event" = "costa"; "avalanches" = "nieve" }
$zonasMA = @(
  @{ id = "madrid"; pais = "spain"; cod = @("ES219"); nom = "^Metropolitana y Henares$" },
  @{ id = "barcelona"; pais = "spain"; cod = @("ES181", "ES869"); nom = "Litoral (sur )?de Barcelona$" },
  @{ id = "berlin"; pais = "germany"; cod = @("DE202"); nom = "^(Stadt )?Berlin$" },
  @{ id = "paris"; pais = "france"; cod = @("FR101", "FR067"); nom = "^Paris" },
  @{ id = "roma"; pais = "italy"; cod = @("IT012"); nom = "^(Roma|Lazio)$" },
  @{ id = "milan"; pais = "italy"; cod = @("IT003"); nom = "^Lombardia$" },
  @{ id = "florencia"; pais = "italy"; cod = @("IT009"); nom = "^Toscana$" },
  @{ id = "venecia"; pais = "italy"; cod = @("IT006"); nom = "^Veneto$" },
  @{ id = "atenas"; pais = "greece"; cod = @(); nom = "(Attik|Attica)" },
  @{ id = "praga"; pais = "czechia"; cod = @(); nom = "(m.sto Praha|^Praha$)" },
  @{ id = "viena"; pais = "austria"; cod = @(); nom = "^(Wien|Vienna)$" },
  @{ id = "lisboa"; pais = "portugal"; cod = @(); nom = "^Lisboa$" },
  @{ id = "amsterdam"; pais = "netherlands"; cod = @("NL011"); nom = "^Noord-Holland$" },
  @{ id = "londres"; pais = "united-kingdom"; cod = @("UK258"); nom = "London" }
)
$cachePais = @{}
foreach ($z in $zonasMA) {
  if (-not $avisos.Contains($z.id)) { continue }
  try {
    if (-not $cachePais.ContainsKey($z.pais)) { $cachePais[$z.pais] = Bajar "https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-$($z.pais)" "*/*" }
    $xml = $cachePais[$z.pais]
    $ahora = [DateTime]::UtcNow; $vistos = @{}
    foreach ($m in [regex]::Matches($xml, "(?s)<entry>(.*?)</entry>")) {
      $e = $m.Groups[1].Value
      $tit = [regex]::Match($e, "<title>($niveles) (.+?) [Ww]arning").Groups
      if (-not $tit[0].Success) { continue }
      $cod = [regex]::Match($e, "<valueName>EMMA_ID</valueName>\s*<value>([^<]+)").Groups[1].Value
      $area = [regex]::Match($e, "<cap:areaDesc>([^<]+)").Groups[1].Value
      if (-not (($z.cod -contains $cod) -or ($area -match $z.nom))) { continue }
      $tipo = $tiposMA[($tit[2].Value.ToLower() -replace "[ /]+", "-")]; if (-not $tipo) { continue }
      $onset = (Fecha ([regex]::Match($e, "<cap:onset>([^<]+)").Groups[1].Value))
      $exp = (Fecha ([regex]::Match($e, "<cap:expires>([^<]+)").Groups[1].Value))
      $loc = Local $z.id
      if ($exp -lt $ahora -or $onset.AddSeconds(($loc - $ahora).TotalSeconds).Date -gt $loc.Date.AddDays(1)) { continue }
      $nivel = $tit[1].Value.ToLower() -replace "orange", "naranja" -replace "red", "roja" -replace "yellow", "amarilla"
      $clave = "$nivel-$tipo"; if ($vistos[$clave]) { continue }; $vistos[$clave] = 1
      $link = [regex]::Match($e, 'href="(https://meteoalarm\.org\?geocode=[^"]+)"').Groups[1].Value; if (-not $link) { $link = "https://meteoalarm.org/" }
      $ini = $onset.AddSeconds(($loc - $ahora).TotalSeconds); if ($ini -lt $loc) { $ini = $loc }
      Sumar $z.id ([ordered]@{ tipo = "clima"; t = "oficial-$nivel"; x = $tipo; desde = Dia $loc.Date; hasta = Hasta $z.id $exp.AddSeconds(($loc - $ahora).TotalSeconds).Date; fuente = "MeteoAlarm"; link = $link })
    }
    Write-Host "MeteoAlarm $($z.id): listo."
  } catch { Write-Host "MeteoAlarm $($z.id) falló: $($_.Exception.Message)" }
}

# 3. Alertas graves del servicio meteorológico de EE. UU. para Nueva York.
$tiposNWS = @(@("Heat", "calor"), @("Cold|Freeze|Wind Chill", "frio"), @("Winter|Blizzard|Snow|Ice", "nieve"), @("Flood", "inundacion"),
  @("Hurricane|Tropical Storm", "viento"), @("Wind", "viento"), @("Thunderstorm|Tornado", "tormenta"), @("Fog", "niebla"), @("Coastal|Surf", "costa"), @("Air Quality|Smoke", "aire"))
if ($avisos.Contains("nuevayork")) {
  try {
    $r = Bajar "https://api.weather.gov/alerts/active?point=40.7580,-73.9855" "application/geo+json" | ConvertFrom-Json
    $vistos = @{}
    foreach ($f in @($r.features)) {
      $p = $f.properties
      if (@("Severe", "Extreme") -notcontains $p.severity -and $p.event -notmatch "Warning$") { continue }
      $tipo = $null; foreach ($x in $tiposNWS) { if ($p.event -match $x[0]) { $tipo = $x[1]; break } }
      if (-not $tipo -or $vistos[$tipo]) { continue }; $vistos[$tipo] = 1
      $loc = Local "nuevayork"; $fin = $null
      foreach ($k in @("ends", "expires")) { if ($p.$k) { $fin = (Fecha $p.$k).AddSeconds(($loc - [DateTime]::UtcNow).TotalSeconds).Date; break } }
      Sumar "nuevayork" ([ordered]@{ tipo = "clima"; t = "oficial-eeuu"; x = $tipo; desde = Dia $loc.Date; hasta = Hasta "nuevayork" $fin; fuente = "National Weather Service"; link = "https://forecast.weather.gov/MapClick.php?lat=40.758&lon=-73.9855" })
    }
    Write-Host "NWS: listo."
  } catch { Write-Host "NWS falló: $($_.Exception.Message)" }
}

# 4. Metro de Londres (TfL): solo cortes, cierres y demoras importantes. Las demoras menores no se avisan.
$frasesTfL = @{ "Suspended" = "cortada"; "Part Suspended" = "cortada-tramo"; "Severe Delays" = "demoras"; "Closed" = "cerrada"; "Part Closure" = "cerrada-tramo"; "Planned Closure" = "cerrada-obras" }
if ($avisos.Contains("londres")) {
  try {
    $r = Bajar "https://api.tfl.gov.uk/Line/Mode/tube,elizabeth-line,overground,dlr/Status" | ConvertFrom-Json
    $items = @()
    foreach ($l in @($r)) {
      foreach ($s in @($l.lineStatuses)) {
        $fr = $frasesTfL[$s.statusSeverityDescription]
        if ($fr) { $items += , @($l.name, $fr); break }
      }
    }
    if ($items.Count) {
      $hoy = Dia (Local "londres").Date
      Sumar "londres" ([ordered]@{ tipo = "transporte"; t = "metro-londres"; items = $items; desde = $hoy; hasta = $hoy; fuente = "TfL"; link = "https://tfl.gov.uk/tube-dlr-overground/status/" })
    }
    Write-Host "TfL: $($items.Count) líneas con problemas."
  } catch { Write-Host "TfL falló: $($_.Exception.Message)" }
}

# 5. Metro de Nueva York (MTA): alertas vigentes ahora de líneas cortadas o con demoras. Las obras programadas de un tramo no se avisan.
$frasesMTA = [ordered]@{ "Suspended" = "cortada"; "Part Suspended" = "cortada-tramo"; "Severe Delays" = "demoras"; "Delays" = "demoras" }
if ($avisos.Contains("nuevayork")) {
  try {
    $r = Bajar "https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/camsys%2Fsubway-alerts.json" | ConvertFrom-Json
    $now = [DateTimeOffset]::UtcNow.ToUnixTimeSeconds(); $porLinea = [ordered]@{}
    foreach ($en in @($r.entity)) {
      $a = $en.alert; $tipo = $a.'transit_realtime.mercury_alert'.alert_type
      $fr = $frasesMTA[$tipo]; if (-not $fr) { continue }
      $vig = $false
      foreach ($p in @($a.active_period)) { if ([int64]$p.start -le $now -and (-not $p.end -or [int64]$p.end -ge $now)) { $vig = $true } }
      if (-not $vig) { continue }
      foreach ($ie in @($a.informed_entity)) {
        $ln = $ie.route_id; if (-not $ln -or $ln -match "X$") { continue }
        if (-not $porLinea.Contains($ln) -or $fr -ne "demoras") { $porLinea[$ln] = $fr }
      }
    }
    $items = @(); foreach ($k in $porLinea.Keys) { $items += , @($k, $porLinea[$k]) }
    if ($items.Count) {
      $hoy = Dia (Local "nuevayork").Date
      Sumar "nuevayork" ([ordered]@{ tipo = "transporte"; t = "metro-nuevayork"; items = $items; desde = $hoy; hasta = $hoy; fuente = "MTA"; link = "https://new.mta.info/alerts" })
    }
    Write-Host "MTA: $($items.Count) líneas con problemas."
  } catch { Write-Host "MTA falló: $($_.Exception.Message)" }
}

# 6. Nueva York: desfiles y carreras de hoy que cortan calles enteras en Manhattan o Brooklyn (NYC Permitted Events, datos abiertos de la Ciudad).
if ($avisos.Contains("nuevayork")) {
  try {
    $loc = Local "nuevayork"; $d0 = $loc.Date.ToString("yyyy-MM-ddT00:00:00"); $d1 = $loc.Date.ToString("yyyy-MM-ddT23:59:59")
    $w = "start_date_time between '$d0' and '$d1' AND street_closure_type='Full Street Closure' AND event_type in ('Parade','Athletic Race / Tour') AND event_borough in ('Manhattan','Brooklyn')"
    $r = Bajar ("https://data.cityofnewyork.us/resource/tvpp-9vvx.json?`$limit=50&`$where=" + [Uri]::EscapeDataString($w))
    $crudo = $r | ConvertFrom-Json; $items = @(); $vistos = @{}
    foreach ($e in @($crudo | ForEach-Object { $_ })) {
      $nom = ([string]$e.event_name).Trim(); if (-not $nom -or $vistos[$nom]) { continue }; $vistos[$nom] = 1
      $items += , @("$nom ($($e.event_borough))", "calles-cortadas")
    }
    if ($items.Count) {
      $hoy = Dia $loc.Date
      Sumar "nuevayork" ([ordered]@{ tipo = "corte"; t = "desfiles-nuevayork"; items = @($items | Select-Object -First 6); desde = $hoy; hasta = $hoy; fuente = "NYC Open Data"; link = "https://data.cityofnewyork.us/City-Government/NYC-Permitted-Event-Information/tvpp-9vvx" })
    }
    Write-Host "Desfiles Nueva York: $($items.Count)."
  } catch { Write-Host "Desfiles Nueva York falló: $($_.Exception.Message)" }
}

$res = [ordered]@{ _leeme = "Lo arma herramientas/armar-avisos.ps1 al publicar (tarjeta #302). No editar a mano: los avisos a mano van en avisos.json."; armado = [DateTime]::UtcNow.ToString("yyyy-MM-ddTHH:mm:ssZ") }
foreach ($k in $avisos.Keys) { if ($avisos[$k].Count) { $res[$k] = @($avisos[$k]) } }
$json = $res | ConvertTo-Json -Depth 8 -Compress
[IO.File]::WriteAllText($ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($out), $json, (New-Object Text.UTF8Encoding $false))
$n = 0; foreach ($k in $avisos.Keys) { $n += $avisos[$k].Count }
Write-Host "Listo: $n avisos en $out"
