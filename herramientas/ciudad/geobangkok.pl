# Ubicación para Bangkok (tarjeta #258): busca cada lugar en OpenStreetMap (Nominatim) por su nombre en tailandés, que va al final
# de la dirección ("Calle, Distrito · ชื่อไทย"), y lo da por bueno si cae en el distrito (khet) de la dirección. Si el nombre en
# tailandés no aparece, prueba con el nombre de la ficha y después con "nombre + calle". Mismo formato de salida que geopekin.pl.
# Uso: perl geobangkok.pl data/bangkok-lugares.js [ids,separados,por,coma] > geo.tsv  (después, coordsciudad.pl).
# Estado: ok (en su distrito), otro (otro distrito), fuera (lugar de fuera de la ciudad), nada.
use strict; use warnings; use utf8; use HTTP::Tiny; use JSON::PP; use URI::Escape qw(uri_escape_utf8); use Unicode::Normalize;
binmode STDOUT, ':encoding(UTF-8)'; $| = 1;
my $http = HTTP::Tiny->new(agent => "guia-de-viaje/1.0", timeout => 60);
sub getj { my $u = shift; my $r; for my $i (1..3) { $r = $http->get($u); last if $r->{success}; sleep 5 * $i; } sleep 1.1; return [] unless $r->{success}; return eval { decode_json($r->{content}) } || []; }
sub slug { my $s = NFD(shift); $s =~ s/\p{Mn}//g; $s = lc $s; $s =~ s/[^a-z0-9]+/-/g; $s =~ s/^-|-$//g; return $s; }
sub norm { my $s = lc shift; $s =~ s/district|khet|[^a-z]//g; return $s; }
my $src = do { open my $h, "<:encoding(UTF-8)", $ARGV[0] or die; local $/; <$h> };
my $only = $ARGV[1] ? { map { $_ => 1 } split /,/, $ARGV[1] } : undef;
while ($src =~ /^\s*\["(\w+)", "((?:[^"\\]|\\.)*)", "((?:[^"\\]|\\.)*)", (F|"(?:[^"\\]|\\.)*"), "((?:[^"\\]|\\.)*)"/mg) {
  my ($cat, $sub, $name, $barrio, $addr) = ($1, $2, $3, $4, $5);
  my $id = slug($name); my $fuera = $barrio eq "F";
  next if $only && !$only->{$id};
  my ($lat, $th) = split / · /, $addr, 2;
  my @parts = split /, /, $lat; my $dist = norm($parts[-1]); my $calle = $parts[0];
  my $n2 = $name; $n2 =~ s/\s*\(.*?\)//g;
  my ($best, $st, $otro) = (undef, "nada", undef);
  for my $q (grep { defined && length } $th, $n2, "$n2, $calle") {
    my $u = "https://nominatim.openstreetmap.org/search?format=json&limit=8&accept-language=en&q=" . uri_escape_utf8($q)
      . ($fuera ? "&countrycodes=th" : "&viewbox=100.30,13.95,100.75,13.55&bounded=1");
    my $r = getj($u);
    for my $c (@$r) { my $dn = norm($c->{display_name}); if (!$fuera && $dist && index($dn, $dist) >= 0) { $best = $c; $st = "ok"; last } }
    last if $best;
    if (@$r && $fuera) { $best = $r->[0]; $st = "fuera"; last; }
    $otro ||= $r->[0] if @$r;
  }
  ($best, $st) = ($otro, "otro") if !$best && $otro;
  printf "%s\t%s\t%s\t%s\t%s\t%s\n", $id, $st, $best ? ($best->{lat}, $best->{lon}) : ("", ""), "$name | $addr", $best ? substr($best->{display_name}, 0, 110) : "";
}
