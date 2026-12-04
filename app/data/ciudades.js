/* Lista de ciudades de la guía (tarjeta #98).

   Cada fila: id (el mismo de sus archivos en data/), nombre, país, bandera y los archivos de datos que hay que cargar, en orden.
   "letra" es la letra de los títulos de esa ciudad (familia de Google Fonts); sus colores están en css/temas.css (tarjeta #207).
   La primera de la lista es la que se abre si la persona todavía no eligió ninguna.
   Solo se cargan los archivos de la ciudad elegida (lo hace js/ciudad.js).

   Para sumar una ciudad: armar sus archivos (ver NUEVA-CIUDAD.md) y agregar acá su fila. */
window.GUIA_CIUDADES = [
  { id: "caba", name: "Buenos Aires", country: "Argentina", flag: "🇦🇷", letra: "Abril+Fatface",
    files: ["caba", "caba-coords", "caba-extra", "caba-zones", "caba-mas", "caba-boliches", "caba-hoy", "caba-local"] },
  { id: "berlin", name: "Berlín", country: "Alemania", flag: "🇩🇪", letra: "Archivo+Narrow:wght@600;700",
    files: ["berlin", "berlin-coords", "berlin-extra", "berlin-zones", "berlin-lugares", "berlin-mas", "berlin-hoy", "berlin-local"] },
  { id: "paris", name: "París", country: "Francia", flag: "🇫🇷", letra: "Cormorant:wght@600;700",
    files: ["paris", "paris-coords", "paris-extra", "paris-zones", "paris-lugares", "paris-hoy", "paris-local"] },
  { id: "roma", name: "Roma", country: "Italia", flag: "🇮🇹", letra: "Cinzel:wght@600;700",
    files: ["roma", "roma-coords", "roma-extra", "roma-zones", "roma-lugares", "roma-hoy", "roma-local"] },
  { id: "madrid", name: "Madrid", country: "España", flag: "🇪🇸", letra: "Bodoni+Moda:opsz,wght@6..96,600;6..96,700",
    files: ["madrid", "madrid-coords", "madrid-extra", "madrid-zones", "madrid-lugares", "madrid-hoy", "madrid-local"] },
  { id: "barcelona", name: "Barcelona", country: "España", flag: "🇪🇸", letra: "Josefin+Sans:wght@600;700",
    files: ["barcelona", "barcelona-coords", "barcelona-extra", "barcelona-zones", "barcelona-lugares", "barcelona-hoy", "barcelona-local"] },
  { id: "amsterdam", name: "Ámsterdam", country: "Países Bajos", flag: "🇳🇱", letra: "Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700",
    files: ["amsterdam", "amsterdam-coords", "amsterdam-extra", "amsterdam-zones", "amsterdam-lugares", "amsterdam-hoy", "amsterdam-local"] },
  { id: "rio", name: "Río de Janeiro", country: "Brasil", flag: "🇧🇷", letra: "Lexend:wght@600;700",
    files: ["rio", "rio-coords", "rio-extra", "rio-zones", "rio-lugares", "rio-hoy", "rio-local"] },
  { id: "bogota", name: "Bogotá", country: "Colombia", flag: "🇨🇴", letra: "Alegreya:wght@600;700",
    files: ["bogota", "bogota-coords", "bogota-extra", "bogota-zones", "bogota-lugares", "bogota-hoy", "bogota-local"] },
  { id: "lisboa", name: "Lisboa", country: "Portugal", flag: "🇵🇹", letra: "Young+Serif",
    files: ["lisboa", "lisboa-coords", "lisboa-extra", "lisboa-zones", "lisboa-lugares", "lisboa-hoy", "lisboa-local"] },
  { id: "tokio", name: "Tokio", country: "Japón", flag: "🇯🇵", letra: "Shippori+Mincho+B1:wght@700;800",
    files: ["tokio", "tokio-coords", "tokio-extra", "tokio-zones", "tokio-lugares", "tokio-hoy", "tokio-local"] },
  { id: "pekin", name: "Pekín", country: "China", flag: "🇨🇳", letra: "Noto+Serif+SC:wght@600;700",
    files: ["pekin", "pekin-coords", "pekin-extra", "pekin-zones", "pekin-lugares", "pekin-hoy", "pekin-local"] },
  { id: "londres", name: "Londres", country: "Reino Unido", flag: "🇬🇧", letra: "Libre+Caslon+Text:wght@700",
    files: ["londres", "londres-coords", "londres-extra", "londres-zones", "londres-lugares", "londres-hoy", "londres-local"] },
  { id: "bangkok", name: "Bangkok", country: "Tailandia", flag: "🇹🇭", letra: "Prompt:wght@600;700",
    files: ["bangkok", "bangkok-coords", "bangkok-extra", "bangkok-zones", "bangkok-lugares", "bangkok-hoy", "bangkok-local"] },
  { id: "nuevayork", name: "Nueva York", country: "Estados Unidos", flag: "🇺🇸", letra: "Oswald:wght@500;600",
    files: ["nuevayork", "nuevayork-coords", "nuevayork-extra", "nuevayork-zones", "nuevayork-lugares", "nuevayork-hoy", "nuevayork-local"] },
  { id: "estambul", name: "Estambul", country: "Turquía", flag: "🇹🇷", letra: "Alegreya:wght@600;700",
    files: ["estambul", "estambul-coords", "estambul-extra", "estambul-zones", "estambul-lugares", "estambul-hoy", "estambul-local"] },
  { id: "dubai", name: "Dubái", country: "Emiratos Árabes Unidos", flag: "🇦🇪", letra: "Almarai:wght@700;800",
    files: ["dubai", "dubai-coords", "dubai-extra", "dubai-zones", "dubai-lugares", "dubai-hoy", "dubai-local"] },
  { id: "singapur", name: "Singapur", country: "Singapur", flag: "🇸🇬", letra: "Sora:wght@600;700",
    files: ["singapur", "singapur-coords", "singapur-extra", "singapur-zones", "singapur-lugares", "singapur-hoy", "singapur-local"] },
  { id: "seul", name: "Seúl", country: "Corea del Sur", flag: "🇰🇷", letra: "Gowun Batang:wght@700",
    files: ["seul", "seul-coords", "seul-extra", "seul-zones", "seul-lugares", "seul-hoy", "seul-local"] },
  { id: "cdmx", name: "Ciudad de México", country: "México", flag: "🇲🇽", letra: "Bree Serif",
    files: ["cdmx", "cdmx-coords", "cdmx-extra", "cdmx-zones", "cdmx-lugares", "cdmx-hoy", "cdmx-local"] },
  { id: "hongkong", name: "Hong Kong", country: "China", flag: "🇭🇰", letra: "Zilla+Slab:wght@600;700",
    files: ["hongkong", "hongkong-coords", "hongkong-extra", "hongkong-zones", "hongkong-lugares", "hongkong-hoy", "hongkong-local"] },
  { id: "milan", name: "Milán", country: "Italia", flag: "🇮🇹", letra: "Josefin+Sans:wght@600;700",
    files: ["milan", "milan-coords", "milan-extra", "milan-zones", "milan-lugares", "milan-hoy", "milan-local"] },
  { id: "kualalumpur", name: "Kuala Lumpur", country: "Malasia", flag: "🇲🇾", letra: "Outfit:wght@600;700",
    files: ["kualalumpur", "kualalumpur-coords", "kualalumpur-extra", "kualalumpur-zones", "kualalumpur-lugares", "kualalumpur-hoy", "kualalumpur-local"] },
  { id: "praga", name: "Praga", country: "República Checa", flag: "🇨🇿", letra: "Cormorant+Garamond:wght@600;700",
    files: ["praga", "praga-coords", "praga-extra", "praga-zones", "praga-lugares", "praga-hoy", "praga-local"] }
];
