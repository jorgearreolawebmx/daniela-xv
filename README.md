# Daniela · Mis XV años

Invitación digital hecha sobre la exportación de Weddit Studio 0.14.3.

Referencias:
- **Estructura:** la de las invitaciones de Nicole y de Abril y Ricardo.
- **Fotos:** se mueven como en la referencia «Romina». De Romina solo se toma cómo se mueven las fotos, no su diseño.

## Cómo verla
Abre `index.html` con un servidor local o súbela a GitHub Pages.
- `index.html?vista=invitacion` entra directo, sin el sobre.
- `index.html?invitado=Nombre` solo llena por adelantado el nombre en el formulario de confirmación; no se muestra en la invitación.

## Qué es de Weddit y qué es nuevo
- **De Weddit:** el sobre con el sello D, el video de fondo, la foto de portada, el logo y la cuenta regresiva (`design.js`, `script.js`, `styles.css`).
  - Sobre de entrada: se abre **tocando el sello** (con un latido suave). Debajo, centrados, van «Toca el sello para abrir» y «Saltar intro». El video viene en coral y se lleva al rosa del vestido con un filtro CSS.
  - El sello del final regresa al sobre cerrado.
  - Portada: alterna 4 fotos (`portadas` en la config, cada `portadaSegundos`) con acercamiento y alejamiento lento.
  - El título «Daniela · Mis XV años» va justo arriba de la cuenta regresiva, sobre un desvanecido rosa largo. Sin negro.
  - Cuenta regresiva en Cormorant Garamond seminegrita, más grande y oscura.
  - El lienzo termina justo debajo de la cuenta regresiva.
- **Nuevo:**
  - `daniela-config.js`: todos los textos y datos. Edita aquí.
  - `daniela.js`: arma las secciones y el movimiento de las fotos.
  - `daniela.css`: los estilos.
  - `assets/web/`: fotos y recursos en WebP ligero.

## Secciones
El video de fondo de Weddit (Daniela entre los árboles) se ve detrás de todo. Encima flotan tarjetas rosa claro translúcidas, con espacio entre ellas.

Las secciones van en este orden:
0. Descubre la fecha: tres sellos de cera para raspar con el dedo (día, mes y año, como Abril y Ricardo). Al descubrir los tres aparece la fecha completa. Se edita en `fechaRasca`.
1. Carta de bienvenida escrita dentro del sobre rosa (como Abril y Ricardo).
2. Familia: mis papás y mis padrinos (como Nicole).
3. Foto fija.
4. La celebración: ceremonia y recepción, con su botón «Ver ubicación».
5. Programa: línea central con sellos.
6. Foto fija.
7. Código de vestimenta: la tarjeta sola, con la nota debajo.
8. Mi galería dentro del marco de flores, casi a todo el ancho: las fotos cambian solas cada 4 s, se pueden deslizar y, al tocarlas, se abren en grande. Las fotos se eligen en `retratos`. La foto se recorta con `recursos/marco-mascara.webp`, sacada del hueco exacto del marco.
9. Mesa de regalos: Amazon, Liverpool y lluvia de sobres.
10. Confirma tu asistencia: la perilla blanca sobre la barra rosa (derecha = sí, izquierda = no). Pide el nombre y abre WhatsApp 529613805924.
11. Las fotos de la fiesta: con la cámara rosa y el botón para subir fotos.
12. Foto fija.
13. Cierre con el logo y el sello que regresa al sobre cerrado.
14. Crédito del fotógrafo (Alberto Hernández): «¿Te gustó esta invitación y las fotos?» con botón desplegable «Cotizar». Dentro: Cotizar fotos (teléfono, WhatsApp, web, Instagram, Facebook) y Cotizar invitación (Invita Xalapa). Datos en `fotografo` e `invitaXalapa` de la config.
   El botón de música ahora es un círculo rosa estilo Spotify con barras que se mueven al sonar.

## Música
- `assets/audio/cancion.mp3` (Lana Del Rey · Young and Beautiful), definida en `musica` de la config.
- Suena al abrir el sobre o al saltar la intro. Si se entra directo con `?vista=invitacion`, suena con el primer toque, porque el navegador lo exige.
- El botón redondo de abajo a la derecha la pausa y la reanuda. Se pausa sola si se cambia de app.

## Movimiento de las fotos (como Romina)
- **Fotos fijas:** la foto se queda quieta en pantalla mientras la invitación se desliza encima. Se hace solo con CSS (`clip-path` + `position: fixed`), igual que Romina, para que no tiemble.
- **Al desplazar:** las ilustraciones (iglesia, salón, papás, regalo, cámara) crecen suavemente (CSS `animation-timeline: view()`).
- **Galería del marco:** cada foto entra con un acercamiento lento.
- **Aparición:** las tarjetas aparecen al bajar y al subir.

## Colores y letras
- Todo va en el rosa empolvado del vestido de Daniela, medido en la foto del kiosco (DSC01393): tono 340°–350°.
  - Textos: `--dx-tinta` #9e3d54, `--dx-rosa` #a1455a y `--dx-texto` #6a3e47. Título de portada #c25b75. Todos cumplen el contraste.
  - Los recursos coral se pasaron a 343° sin perder intensidad. Los originales están en `../recursos-originales-coral/`.
  - Al marco se le rellenó la ranura semitransparente del borde para que no se asome el fondo.
- Recursos en `assets/web/recursos/`. Si cambias una imagen, sube `RV` en `daniela.js` (línea 14).
- Títulos en Cormorant Garamond seminegrita; textos en Montserrat.

## Pendiente de datos reales (marcado `PENDIENTE` en daniela-config.js)
- Nombres de los papás y de los padrinos.
- Iglesia y salón: nombre, dirección, enlace de Google Maps y horarios.
- Horarios del programa.
- Enlaces de la mesa de regalos de Amazon y de Liverpool.
- Confirmar si el rosa queda reservado para la quinceañera.
- Canción (mp3): mientras `musica` esté vacío, no aparece el botón de música.
- Enlace del álbum compartido (`albumUrl`).

## Cada cambio
En `index.html`, sube el número `?v=` de `design.js`, `daniela.css`, `daniela-config.js` y `daniela.js`.
