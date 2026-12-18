/* =====================================================================
   DANIELA · MIS XV AÑOS — datos editables de la invitación
   Cambia aquí los textos; no hace falta tocar daniela.js ni daniela.css.
   Lo marcado con «PENDIENTE» son datos de ejemplo que hay que confirmar.
   ===================================================================== */
window.DANIELA = {
  nombre: 'Daniela',

  // Fecha de la cuenta regresiva del diseño de Weddit (sábado 11 de diciembre de 2027).
  fechaTexto: 'Sábado 11 de diciembre de 2027',

  // Rasca y revela (los tres sellos de cera debajo de la cuenta regresiva)
  fechaRasca: { dia: '11', mes: 'Diciembre', anio: '2027' },

  // Portada: fotos que se alternan con acercamiento y alejamiento lento
  portadas: ['assets/web/portada.webp', 'assets/web/portada-2.webp', 'assets/web/portada-3.webp', 'assets/web/portada-4.webp'],
  portadaSegundos: 6,

  // WhatsApp que recibe las confirmaciones (Invita Xalapa).
  whatsapp: '529613805924',
  confirmarAntesDe: '',            // p. ej. '20 de noviembre de 2027'; vacío = «lo antes posible»
  maxPersonas: 6,                  // opciones del campo «¿Cuántas personas asistirán?»

  bienvenida: 'Hay sueños que se guardan toda la vida. Hoy celebro uno de los más bonitos y quiero compartirlo contigo.',

  papas: [                                                               // PENDIENTE
    { rol: 'Mi mamá', nombre: 'Nombre de mamá' },
    { rol: 'Mi papá', nombre: 'Nombre de papá' }
  ],
  padrinos: [                                                            // PENDIENTE
    { rol: 'Mi madrina', nombre: 'Nombre de la madrina' },
    { rol: 'Mi padrino', nombre: 'Nombre del padrino' }
  ],

  ceremonia: {                                                           // PENDIENTE
    hora: '5:00 p.m.',
    lugar: 'Parroquia (nombre)',
    direccion: 'Dirección de la iglesia, Xalapa, Ver.',
    mapa: 'https://maps.google.com/?q=Xalapa,+Veracruz'
  },
  recepcion: {                                                           // PENDIENTE
    hora: '8:00 p.m.',
    lugar: 'Salón o jardín (nombre)',
    direccion: 'Dirección del salón, Xalapa, Ver.',
    mapa: 'https://maps.google.com/?q=Xalapa,+Veracruz'
  },

  vestimentaNota: 'El color rosa está reservado para la quinceañera.',  // PENDIENTE (confirmar)

  programa: [                                                            // PENDIENTE (horarios)
    { hora: '5:00 p.m.', titulo: 'Misa', texto: 'Recibiré la bendición de Dios.' },
    { hora: '8:00 p.m.', titulo: 'Recepción', texto: 'Bienvenida a mis invitados.' },
    { hora: '9:00 p.m.', titulo: 'Cena', texto: 'Compartiremos la mesa.' },
    { hora: '10:00 p.m.', titulo: 'Vals', texto: 'El momento más especial de la noche.' },
    { hora: '10:30 p.m.', titulo: 'Brindis', texto: 'Levantemos la copa juntos.' },
    { hora: '11:00 p.m.', titulo: 'Se abre la pista', texto: 'A bailar toda la noche.' },
    { hora: '12:30 a.m.', titulo: 'Pastel', texto: 'Un dulce cierre.' }
  ],

  // Fotos que cambian solas dentro del marco de flores (verticales).
  retratos: ['aha3332', 'dsc01358', 'aha3348', 'dsc01393', 'aha3402', 'dsc01401', 'dsc01431', 'dsc01391', 'dsc01447'],

  // Fotos fijas entre secciones (se quedan quietas mientras la invitación se desplaza).
  ventanas: ['assets/web/foto-pronto.webp?v=2', 'assets/web/foto-regalos.webp', 'assets/web/foto-cierre.webp', 'assets/web/foto-v3.webp', 'assets/web/foto-v4.webp', 'assets/web/foto-v5.webp'],

  // Álbum compartido (Apps Script / carpeta de Drive). Vacío = el botón avisa que abrirá el día de la fiesta.
  albumUrl: '',

  regalosTexto: 'Tu compañía es mi mejor regalo. Si deseas tener un detalle conmigo, aquí están mis mesas de regalos.',
  amazonUrl: 'https://www.amazon.com.mx/wedding/home',                   // PENDIENTE: enlace de la mesa de Daniela
  liverpoolUrl: 'https://mesaderegalos.liverpool.com.mx/',               // PENDIENTE: enlace o número de evento
  lluviaSobres: 'También habrá lluvia de sobres durante la celebración.',

  cierre: 'Te espero para celebrar juntos',

  // Canción de fondo (mp3 dentro de assets/). Vacío = no se muestra el botón de música.
  // Crédito del fotógrafo (última sección)
  fotografo: {
    nombre: 'Alberto Hernández',
    telefono: '+1 (815) 210-8042',
    whatsapp: '18152108042',
    web: 'https://emphotographer.com/#packages',
    instagram: 'https://www.instagram.com/emphotographyil/',
    facebook: 'https://www.facebook.com/quieromisquince/about'
  },

  // Cotizar la invitación digital (Invita Xalapa)
  invitaXalapa: {
    whatsapp: '529613805924',
    web: 'https://invitaxalapa.jorge-arreola-fotografia.com/?categoria=xv-anos#invitaciones'
  },

  musica: 'assets/audio/cancion.mp3'   // Lana Del Rey · Young and Beautiful (vacío = sin música)
};
