# Clima mes por mes de cada ciudad (tarjeta #459), desde la tabla "Climate" (plantilla Weather box) de la Wikipedia en inglés.
# Para cada ciudad baja el texto del artículo (o de "Climate of ...", o de la plantilla "... weatherbox" que use) y saca, por mes:
# máxima y mínima promedio (°C) y lluvia (mm). Las ciudades que usan °F o pulgadas se pasan a °C y mm.
# Se presenta como guia-de-viaje/1.0 y usa curl (viene con Git para Windows).
# Uso, desde app/:  perl ../herramientas/ciudad/clima.pl > /tmp/clima.tsv
# Salida: id, artículo, estación, 12 máximas, 12 mínimas, 12 lluvias (separadas por tabulador). Lo que no encuentra sale con "?".
# El resultado se revisa a mano (hemisferio sur con calor en enero, rangos creíbles) y se copia a data/clima.js.
use strict; use warnings; use utf8;
binmode STDOUT, ':encoding(UTF-8)'; binmode STDERR, ':encoding(UTF-8)';

my @CIUDADES = (
  [caba => "Buenos_Aires"], [berlin => "Berlin"], [paris => "Paris"], [roma => "Rome"], [madrid => "Madrid"], [barcelona => "Barcelona"],
  [amsterdam => "Amsterdam"], [rio => "Rio_de_Janeiro"], [bogota => "Bogotá"], [lisboa => "Lisbon"], [tokio => "Tokyo"], [pekin => "Beijing"],
  [londres => "London"], [bangkok => "Bangkok"], [nuevayork => "Template:New_York_City_weatherbox"], [dubai => "Dubai"], [estambul => "Istanbul"],
  [singapur => "Singapore"], [seul => "Seoul"], [cdmx => "Mexico_City"], [hongkong => "Hong_Kong"], [lima => "Lima"], [montevideo => "Montevideo"],
  [miami => "Miami"], [florencia => "Florence"], [milan => "Milan"], [kualalumpur => "Kuala_Lumpur"], [santiago => "Santiago"], [viena => "Vienna"],
  [praga => "Prague"], [venecia => "Venice"], [atenas => "Athens"], [cancun => "Cancún"], [osaka => "Osaka"], [sanpablo => "São_Paulo"],
  [budapest => "Budapest"], [losangeles => "Los_Angeles"], [shanghai => "Shanghai"], [cusco => "Cusco"], [orlando => "Orlando,_Florida"],
  [sidney => "Sydney"], [cartagena => "Cartagena,_Colombia"], [marrakech => "Marrakesh"], [florianopolis => "Florianópolis"],
  [puntacana => "Punta_Cana"], [bariloche => "San_Carlos_de_Bariloche"], [mendoza => "Mendoza,_Argentina"], [puntadeleste => "Punta_del_Este"],
  [salvador => "Salvador,_Bahia"], [iguazu => "Puerto_Iguazú"], [ushuaia => "Ushuaia"],
);
my %SOLO = map { $_ => 1 } @ARGV;   # opcional: solo algunas ciudades
my @M = qw(Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec);

sub bajar {
  my $t = shift; $t =~ s/ /_/g;
  my $u = $t; utf8::encode($u); $u =~ s/([^A-Za-z0-9_.,:()\-])/sprintf("%%%02X", ord $1)/ge;
  my $s = `curl -s -L -A "guia-de-viaje/1.0" "https://en.wikipedia.org/w/index.php?title=$u&action=raw"`;
  utf8::decode($s); sleep 1; return $s;
}
# Primera plantilla {{Weather box ...}} del texto, con las llaves balanceadas.
sub caja {
  my $s = shift;
  my $i = -1;
  while ($s =~ /\{\{\s*Weather[ _]box/gi) { $i = $-[0]; last; }
  return undef if $i < 0;
  my ($n, $j) = (0, $i);
  while ($j < length $s) {
    my $c2 = substr($s, $j, 2);
    if ($c2 eq "{{") { $n++; $j += 2; next; }
    if ($c2 eq "}}") { $n--; $j += 2; return substr($s, $i, $j - $i) if $n == 0; next; }
    $j++;
  }
  return undef;
}
sub num { my $v = shift; $v =~ s/−/-/g; $v =~ s/,//g; return $v =~ /^\s*(-?\d+(?:\.\d+)?)/ ? $1 + 0 : undef; }
sub leer {
  my $c = shift; my %v;
  while ($c =~ /\|\s*(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+(high|low|precipitation|rain)\s+(C|F|mm|cm|inch)\s*=\s*([^|\n]*)/gi) {
    my ($m, $k, $u, $x) = ($1, lc $2, $3, num($4));
    next unless defined $x;
    $k = "ll" if $k eq "precipitation" || $k eq "rain";
    if ($u eq "F") { $x = ($x - 32) * 5 / 9; }
    if ($u eq "inch") { $x *= 25.4; }
    if ($u eq "cm") { $x *= 10; }
    my $clave = "$k|" . ucfirst(lc $m);
    next if $k eq "ll" && exists $v{$clave} && $v{"$clave|lluvia"};   # "precipitation" gana sobre "rain"
    $v{$clave} = $x; $v{"$clave|lluvia"} = 1 if lc($2) eq "precipitation";
  }
  my $loc = $c =~ /\|\s*location\s*=\s*([^\n|]*(?:\[\[[^\]]*\]\][^\n|]*)*)/ ? $1 : "";
  $loc =~ s/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/$1/g; $loc =~ s/\s+$//;
  return (\%v, $loc);
}

for my $c (@CIUDADES) {
  my ($id, $art) = @$c;
  next if %SOLO && !$SOLO{$id};
  my ($box, $de);
  for my $t ($art, "Climate_of_$art") {
    my $s = bajar($t);
    next unless length $s;
    if ($s =~ /^#REDIRECT\s*\[\[([^\]]+)\]\]/i) { $t = $1; $s = bajar($t); }
    $box = caja($s); if ($box) { $de = $t; last; }
    # Plantilla aparte: {{Rome weatherbox}}, {{Weather box/Tokyo}}, etc.
    if ($s =~ /\{\{\s*([^{}|\n]*weather\s*box[^{}|\n]*)\s*(?:\||\}\})/i) {
      my $tp = "Template:$1"; $tp =~ s/\s+$//;
      my $s2 = bajar($tp); $box = caja($s2); if ($box) { $de = $tp; last; }
    }
  }
  if (!$box) { print STDERR "$id: sin tabla\n"; print "$id\t$art\t?\n"; next; }
  my ($v, $loc) = leer($box);
  my @hi = map { defined $v->{"high|$_"} ? sprintf("%.0f", $v->{"high|$_"}) : "?" } @M;
  my @lo = map { defined $v->{"low|$_"} ? sprintf("%.0f", $v->{"low|$_"}) : "?" } @M;
  my @ll = map { defined $v->{"ll|$_"} ? sprintf("%.0f", $v->{"ll|$_"}) : "?" } @M;
  print join("\t", $id, $de, $loc, @hi, @lo, @ll), "\n";
  print STDERR "$id: $de · $loc\n";
}
