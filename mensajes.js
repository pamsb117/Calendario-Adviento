/*
 * ============================================================
 *  AQUÍ VA TODO LO QUE ELLA VA A LEER  ✍️
 * ============================================================
 *
 *  Edita solo este archivo para personalizar el calendario.
 *
 *  Cada día puede tener:
 *    titulo  → el encabezado de la sorpresa
 *    texto   → el mensaje (puedes usar saltos de línea con \n)
 *    foto    → (opcional) ruta a una imagen, ej. "fotos/dia5.jpg"
 *              Sube tus fotos a la carpeta /fotos del repositorio.
 *    enlace  → (opcional) un link: canción de Spotify, video, playlist…
 *    textoEnlace → (opcional) el texto del botón del enlace
 *
 *  Los textos de ejemplo son solo ideas: cámbialos por cosas
 *  de ustedes (recuerdos, chistes internos, apodos, planes).
 */

const CONFIG = {
  // Cómo le dices a ella (aparece en el saludo de la portada)
  nombre: "mi amor",

  // Tu firma al final de cada mensaje
  firma: "Con todo mi amor 💗",

  // Año del calendario
  anio: 2026,
};

const MENSAJES = {
  1: {
    titulo: "Empieza la cuenta regresiva",
    texto:
      "Hoy empieza diciembre y con él 24 pequeñas sorpresas para ti.\nCada día se abre una puertita nueva… pero el 24 es el más especial de todos, porque es TU día. 🎂",
  },
  2: {
    titulo: "Vale por…",
    texto: "🎟️ Un desayuno en la cama, el día que tú elijas.\n\nCanjéalo enseñándome esta pantalla.",
  },
  3: {
    titulo: "Nuestra canción",
    texto: "Hoy te dejo una canción que me recuerda a ti. Escúchala pensando en mí.",
    enlace: "https://open.spotify.com/",
    textoEnlace: "▶︎ Escuchar",
  },
  4: {
    titulo: "Un recuerdo",
    texto: "¿Te acuerdas de la primera vez que…? (escribe aquí un recuerdo bonito de ustedes)",
    // foto: "fotos/dia4.jpg",
  },
  5: {
    titulo: "Razón #1 por la que te quiero",
    texto: "Por cómo te ríes cuando algo te da mucha risa y no puedes parar.",
  },
  6: {
    titulo: "Vale por…",
    texto: "🎟️ Una noche de pelis donde TÚ escoges todo (sin quejarme).",
  },
  7: {
    titulo: "Plan sorpresa",
    texto: "Hoy en la noche tengo algo planeado. Ponte cómoda y no hagas planes. 😉",
  },
  8: {
    titulo: "Razón #2 por la que te quiero",
    texto: "Porque contigo hasta los días normales se sienten bonitos.",
  },
  9: {
    titulo: "Un pequeño reto",
    texto: "Mándame una selfie haciendo tu mejor cara navideña. 🎄",
  },
  10: {
    titulo: "Vale por…",
    texto: "🎟️ Un masaje de 20 minutos. Sin prisas.",
  },
  11: {
    titulo: "Una foto nuestra",
    texto: "Esta es una de mis fotos favoritas de nosotros.",
    // foto: "fotos/dia11.jpg",
  },
  12: {
    titulo: "Razón #3 por la que te quiero",
    texto: "Porque me haces querer ser una mejor persona.",
  },
  13: {
    titulo: "Playlist para ti",
    texto: "Te hice una playlist navideña para que la pongas mientras te arreglas.",
    enlace: "https://open.spotify.com/",
    textoEnlace: "▶︎ Abrir playlist",
  },
  14: {
    titulo: "Vale por…",
    texto: "🎟️ Un antojo: tú dices qué y yo voy por él.",
  },
  15: {
    titulo: "Algo que nunca te he dicho",
    texto: "(Escribe aquí algo bonito que nunca le hayas dicho en voz alta.)",
  },
  16: {
    titulo: "Razón #4 por la que te quiero",
    texto: "Por la forma en que me miras cuando crees que no me doy cuenta.",
  },
  17: {
    titulo: "Cita navideña",
    texto: "Hoy vamos por chocolate caliente y a ver luces de Navidad. ✨",
  },
  18: {
    titulo: "Vale por…",
    texto: "🎟️ Ganar automáticamente la próxima discusión. Úsalo con sabiduría.",
  },
  19: {
    titulo: "Un recuerdo",
    texto: "(Escribe aquí otro recuerdo: un viaje, una cena, un momento chistoso.)",
    // foto: "fotos/dia19.jpg",
  },
  20: {
    titulo: "Razón #5 por la que te quiero",
    texto: "Porque eres mi lugar seguro.",
  },
  21: {
    titulo: "Lo que sigue",
    texto: "Cosas que quiero hacer contigo el próximo año:\n• …\n• …\n• …",
  },
  22: {
    titulo: "Vale por…",
    texto: "🎟️ Un día entero sin celulares, solo tú y yo.",
  },
  23: {
    titulo: "Mañana es tu día",
    texto: "Falta solo una puertita… y mañana es el día más importante del año. Duerme bonito. 🌙",
  },

  // 🎂 EL GRAN DÍA — Nochebuena + su cumpleaños
  24: {
    titulo: "¡Feliz cumpleaños, mi amor!",
    texto:
      "Hoy no solo es Nochebuena: hoy es el día en que llegó al mundo la persona que más quiero.\n\n(Escribe aquí tu carta de cumpleaños: todo lo que sientes, lo que admiras de ella, lo que deseas para su nuevo año…)\n\nTe amo. Feliz cumpleaños y feliz Navidad. 🎂🎄",
    // foto: "fotos/cumple.jpg",
  },
};
