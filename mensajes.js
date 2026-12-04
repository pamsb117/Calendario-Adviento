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
      "Hoy empieza diciembre y con él 24 puertitas solo para ti.\n\nCasi todas esconden un regalito o un vale para canjear conmigo, así que guárdalos bien. 😉\n\nY la última… la del 24, es la más especial de todas, porque ese día es TU día. 🎂",
  },
  2: {
    titulo: "Algo dulce para alguien dulce",
    texto: "Hoy te toca tu dulce favorito. 🍬\n\nPídemelo y es tuyo. (Sí, solo uno… bueno, ya veremos.)\n\n🎟️ Válido: cuando tú quieras\nCanjéalo enseñándome esta pantalla.",
  },
  3: {
    titulo: "Noche de peli",
    texto: "Vale por una noche de película donde TÚ eliges todo: la peli, el lugar en el sillón y la cobija.\n\nY yo prometo no quejarme ni dormirme a la mitad. 🎬\n\n🎟️ Válido: cuando tú quieras\nCanjéalo enseñándome esta pantalla.",
  },
  4: {
    titulo: "Vale por un antojo",
    texto: "¿Se te antojó algo? Tú dices qué y yo voy por él. 🍟🍩🌮\n\nSin preguntas, sin \"¿segura?\".\n\n🎟️ Válido: cuando tú quieras\nCanjéalo enseñándome esta pantalla.",
  },
  5: {
    titulo: "Razón #1 por la que te quiero",
    texto: "Porque contigo hasta los días más normales se vuelven bonitos.\n\nNo necesito un plan increíble: si estás tú, ya es un buen día. 💗",
  },
  6: {
    titulo: "Vale por un postre",
    texto: "Pastel, crepas, churros, pay… el que tú quieras. 🍰\n\nEl postre lo escoges tú; yo nada más pago y te robo una probadita.\n\n🎟️ Válido: cuando tú quieras\nCanjéalo enseñándome esta pantalla.",
  },
  7: {
    titulo: "Vale por un masaje",
    texto: "Un masaje de 20 minutos, sin prisas y sin quejarme de que me cansé de las manos. 💆‍♀️\n\nTú nada más relájate.\n\n🎟️ Válido: cuando tú quieras\nCanjéalo enseñándome esta pantalla.",
  },
  8: {
    titulo: "Tú eliges, yo invito",
    texto: "Vale por una salida al restaurante que tú quieras. 🍽️\n\nTú escoges el lugar, pides lo que se te antoje y yo invito. Así de fácil.\n\n🎟️ Válido: cuando tú quieras\nCanjéalo enseñándome esta pantalla.",
  },
  9: {
    titulo: "Un cafecito",
    texto: "Vale por tu café (o bebida) favorito de tu lugar favorito. ☕\n\nPara que lo disfrutes calientito mientras platicamos.\n\n🎟️ Válido: cuando tú quieras\nCanjéalo enseñándome esta pantalla.",
  },
  10: {
    titulo: "Un recuerdo",
    texto:
      "Hoy no hay vale, hoy hay un recuerdo.\n\nA veces me pongo a pensar en todo lo que hemos vivido juntos: las risas, las pláticas que se nos van sin darnos cuenta, los momentos tontos que terminan siendo los mejores.\n\nGracias por cada uno de ellos. Quiero muchos más contigo. 💗",
  },
  11: {
    titulo: "Día de comer rico",
    texto: "Vale por un día de tacos, pizza o sushi: tú decides. 🌮🍕🍣\n\n(O los tres, no te voy a juzgar.)\n\n🎟️ Válido: cuando tú quieras\nCanjéalo enseñándome esta pantalla.",
  },
  12: {
    titulo: "Vamos al cine",
    texto: "Vale por ir al cine a ver la película que tú quieras. 🍿\n\nIncluye palomitas grandes y que me agarres la mano en las partes de miedo.\n\n🎟️ Válido: cuando tú quieras\nCanjéalo enseñándome esta pantalla.",
  },
  13: {
    titulo: "Vamos a desayunar",
    texto: "Vale por salir a desayunar a donde tú quieras. 🥞\n\nHotcakes, chilaquiles, pan dulce… tú escoges el lugar y yo invito.\n\n🎟️ Válido: cuando tú quieras\nCanjéalo enseñándome esta pantalla.",
  },
  14: {
    titulo: "Chef por un día",
    texto: "Vale por tu comida favorita, cocinada por mí. 👨‍🍳\n\nNo prometo que quede como en restaurante, pero sí que va a llevar mucho amor (y que yo lavo los trastes).\n\n🎟️ Válido: cuando tú quieras\nCanjéalo enseñándome esta pantalla.",
  },
  15: {
    titulo: "Razón #2 por la que te quiero",
    texto: "Por cómo te ríes cuando algo te da mucha risa y ya no puedes parar.\n\nEs de mis cosas favoritas en el mundo. 💗",
    // enlace: "https://open.spotify.com/track/...",
    // textoEnlace: "▶︎ Nuestra canción",
  },
  16: {
    titulo: "Picnic",
    texto: "Vale por un picnic o un día de parque, solo tú y yo. 🧺\n\nYo llevo la comida y la cobija; tú nada más llevas tu sonrisa.\n\n🎟️ Válido: cuando tú quieras\nCanjéalo enseñándome esta pantalla.",
  },
  17: {
    titulo: "Kit de noche de pelis",
    texto: "Hoy te toca tu kit de pelis: palomitas, dulces y refresco. 🍿🍫🥤\n\nAhora solo falta escoger la película… y el lugarcito junto a mí.\n\n🎟️ Válido: cuando tú quieras\nCanjéalo enseñándome esta pantalla.",
  },
  18: {
    titulo: "A donde tú quieras",
    texto: "Vale por un día para ir a donde tú quieras. 🚗✨\n\nTú escoges el plan y yo te sigo, sin preguntas y sin peros.\n\n🎟️ Válido: cuando tú quieras\nCanjéalo enseñándome esta pantalla.",
  },
  19: {
    titulo: "Vale por un helado",
    texto: "Aunque haga frío, un helado nunca está de más. 🍦\n\nDel sabor que quieras y con todos los toppings.\n\n🎟️ Válido: cuando tú quieras\nCanjéalo enseñándome esta pantalla.",
  },
  20: {
    titulo: "Siesta juntos",
    texto: "Vale por una siesta juntos, sin alarma y sin prisas. 😴\n\nAbrazaditos hasta que nos despertemos solos.\n\n🎟️ Válido: cuando tú quieras\nCanjéalo enseñándome esta pantalla.",
  },
  21: {
    titulo: "Cena romántica",
    texto: "Vale por una cena romántica, solo tú y yo. 🕯️🍷\n\nPonte bonita (aunque siempre lo estás) y yo me encargo de todo lo demás.\n\n🎟️ Válido: cuando tú quieras\nCanjéalo enseñándome esta pantalla.",
  },
  22: {
    titulo: "Vale por un \"sí\"",
    texto: "Con este vale, lo que me pidas, la respuesta es SÍ. ✅\n\n(Dentro de lo razonable… úsalo con sabiduría 😅)\n\n🎟️ Válido: cuando tú quieras\nCanjéalo enseñándome esta pantalla.",
  },
  23: {
    titulo: "Mañana es tu día",
    texto:
      "Esta es la última puertita antes del gran día.\n\nMañana es Nochebuena, pero sobre todo es tu cumpleaños, y quiero que sea un día tan bonito como tú.\n\nDuerme rico, que mañana te espera la puerta más especial. 🌙✨",
  },

  // 🎂 EL GRAN DÍA — Nochebuena + su cumpleaños
  24: {
    titulo: "¡Feliz cumpleaños, mi amor!",
    texto:
      "Hoy no solo es Nochebuena: hoy es el día en que llegó al mundo la persona que más quiero.\n\nGracias por existir, por tu forma de ser, por cuidarme, por hacerme reír y por elegirme cada día. Admiro muchísimo la persona que eres y todo lo que logras.\n\nTe deseo un año lleno de cosas bonitas, de sueños cumplidos y de muchas risas. Y quiero estar ahí para verlo y celebrarlo contigo.\n\nTe amo. Feliz cumpleaños y feliz Navidad. 🎂🎄",
    // foto: "fotos/cumple.jpg",
  },
};
