# Maquiplast · Frontend

Sitio web de Maquiplast: mantenimiento y equipo periférico para la industria del plástico.
Página estática (HTML, CSS y JS, sin build ni dependencias), lista para revisar, publicar o portar al
tema de WordPress.

Esta es la versión elegida: tema oscuro con animaciones, comparador antes/después y el esquema
animado de la línea periférica.

## Estructura

```
maquiplastweb/
├── index.html        Página principal
├── styles.css        Sistema visual y responsive
├── script.js         Menú móvil, aparición al scroll, barra de avance, comparador, inclinación
├── assets/           Fotos y logos reales de Maquiplast; Leaflet en assets/vendor
├── docs/             Capturas de referencia (escritorio, móvil, comparador, menú, mapa)
└── README.md
```

## Abrir en local

```bash
python -m http.server 4182 --directory .
```

Abre http://127.0.0.1:4182/

También se puede abrir `index.html` con doble clic; conviene servirlo para que carguen las fuentes
desde Google Fonts.

## Dirección

- **Paleta:** negro de nave (`#07080a`), crema (`#f3f0e8`), rojo eléctrico de marca (`#ff3b2e`) y
  azul de instrumento (`#6b8bff`) en el esquema y los destellos de fondo.
- **Tipografía:** IBM Plex Sans para texto y titulares; IBM Plex Mono para etiquetas, folios y datos.
- **Hero:** titular en tres líneas que entra palabra por palabra, foco de luz que sigue al puntero y
  esquema animado de la línea periférica: silo, secador, mezclador, chiller, molino y máquina de
  inyección, con flujo de material en rojo y agua de enfriamiento en azul.
- **Firma:** etiquetas de equipo y números de sección en mono, como folios de una hoja de servicio.

## Movimiento

- Entrada del titular con recorte y escalonado; el resto del hero entra con un retardo corto.
- Esquema SVG con trazos animados (`stroke-dasharray` + `dashoffset`), sin JavaScript.
- Marquesina de equipo con pausa al pasar el puntero.
- Aparición al hacer scroll con `IntersectionObserver` y retardos por tarjeta.
- Barra de avance de lectura en la parte superior.
- Comparador antes/después del molino: arrastra el control; funciona con teclado y táctil.
- Mapa interactivo en la sección de contacto con Leaflet y OpenStreetMap, sin API key: marcador propio,
  zoom y arrastre; se carga al acercarse a la sección y lleva la atribución visible.
- Botón de volver arriba en la esquina inferior izquierda, con el mismo comportamiento que las burbujas
  de WhatsApp y Telegram: siempre visibles, mismo tamaño, elevación al pasar el puntero y scroll suave.
- Inclinación suave de la tarjeta de refacciones con el puntero; focos de color al pasar sobre
  servicios y botones.
- Todo se apaga con `prefers-reduced-motion: reduce`; las imágenes se cargan en diferido.

## Contenido

Sale del sitio público de Maquiplast: servicios, equipo periférico, refacciones, instalación,
representación de AEC, Eurotherm y Dynisco; soporte a Sterling, Cumberland, AEC y Dynisco; clientes
Whirlpool, Sanko y Renova Industrial; guía de afilado. Se corrigieron erratas del original
(“transpore” → transporte) y se estructuró el texto sin inventar servicios, cifras ni clientes.

Los botones de servicio abren WhatsApp al **81 8029 8606** con un mensaje ya escrito según el tema (servicio, mantenimiento, refacciones, instalación o afilado). Las burbujas flotantes abren WhatsApp o Telegram, y las acciones de contacto y el menú móvil ofrecen ambos canales. También hay llamada (`tel:`) y correo (`mailto:`) como alternativas. No hay formularios falsos ni backend.

## Contacto

- WhatsApp: 81 8029 8606 (botones del sitio y botón flotante).
- Telegram: @MaquiplastComercialBot (burbuja flotante, contacto y menú móvil; https://t.me/MaquiplastComercialBot).
- Teléfono: 81 2110 3298.
- Correo: soporte@maquiplast.com.
- Ubicación: Mariano Matamoros 714, Centro, Apodaca, N.L., C.P. 66600, con mapa interactivo
  (Leaflet + OpenStreetMap) y enlace de “Cómo llegar” a Google Maps.

## Imágenes

Todas las fotos y logos son del sitio actual de Maquiplast, descargados a `assets/`. No se usaron
bancos de imágenes: las fotos de la empresa son la evidencia real del trabajo. Se recortaron para
quitar el degradado quemado del banner y el texto “Before/After” de la comparativa. Los logos se usan
en tamaño nativo dentro de tarjetas claras para conservar color y nitidez.

## Publicar

- **Hosting estático:** subir esta carpeta tal cual (Netlify, Vercel, Cloudflare Pages, S3).
- **WordPress:**
  1. Copiar `assets` a `wp-content/uploads/maquiplast/`.
  2. Llevar el marcado de cada sección a las plantillas del tema o a un bloque HTML.
  3. Encolar `styles.css` y `script.js` en el tema.
  4. Sustituir el menú y los enlaces del tema por los anclajes del menú superior.

## Revisión

- Navegación con anclas, menú móvil, imágenes y consola: sin errores.
- Probado en 390, 768, 1024 y 1440 px, sin desbordes horizontales.
- Movimiento reducido: el contenido se muestra completo y las animaciones se apagan.
