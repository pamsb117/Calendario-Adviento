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
 *    posicionFoto → (opcional) qué parte de la foto se ve si se recorta,
 *              ej. "center 70%" (más abajo) o "center top"
 *              Sube tus fotos a la carpeta /fotos del repositorio.
 *    enlace  → (opcional) un link: canción de Spotify, video, playlist…
 *    textoEnlace → (opcional) el texto del botón del enlace
 *    vale    → true si es un cupón canjeable (sale con diseño de
 *              ticket y botón "Canjear")
 *    nombreVale → (opcional) nombre del vale en "Mis vales" si es
 *              distinto del título
 *    imagen  → (opcional) ilustración, ej. "img/dia2.webp"
 *
 *  Los textos de ejemplo son solo ideas: cámbialos por cosas
 *  de ustedes (recuerdos, chistes internos, apodos, planes).
 */

const CONFIG = {
  // Cómo le dices a ella (aparece en el saludo de la portada)
  nombre: "Dianita nena",

  // Tu firma al final de cada mensaje
  firma: "Con todo mi amor de nenes 💗\nAngelito nene",

  // Año del calendario
  anio: 2026,
};

const MENSAJES = {
  1: {
    imagen: "img/dia01.jpg",
    titulo: "Empieza la cuenta regresiva",
    texto:
      "Hoy empieza diciembre y con él 24 puertitas solo para ti.\n\nCasi todas esconden un regalito o un vale para canjear conmigo, así que guárdalos bien. 😉\n\nY la última… la del 24, es la más especial de todas, porque ese día es TU día. 🎂",
  },
  2: {
    imagen: "img/dia02.jpg",
    vale: true,
    titulo: "Algo dulce para alguien dulce",
    texto: "Vale por el dulce o chocolate que se te antoje. 🍫\n\nTú me dices cuál y te lo llevo.",
  },
  3: {
    imagen: "img/dia03.jpg",
    vale: true,
    titulo: "Noche de peli",
    texto: "Vale por una noche de película donde TÚ eliges todo: la peli, el lugar en el sillón y la cobija.\n\nY yo prometo no quejarme ni dormirme a la mitad. 🎬",
  },
  4: {
    imagen: "img/dia04.jpg",
    vale: true,
    titulo: "Vale por un antojo",
    texto: "¿Se te antojó algo? Tú dices qué y yo voy por él. 🍟🍩🌮\n\nSin preguntas, sin \"¿segura?\".",
  },
  5: {
    imagen: "img/dia05.jpg",
    titulo: "Razón #1 por la que te amo",
    texto: "Por tus ojitos.\n\nPorque cuando me miras se me olvida todo lo demás, y podría quedarme viéndolos toda la vida.\n\nAunque, siendo honesto, la lista es larguísima: me gusta todo de ti. Pero tus ojitos van primero. 💗",
  },
  6: {
    imagen: "img/dia06.jpg",
    vale: true,
    titulo: "Vale por un postre",
    texto: "Pastel, crepas, churros, pay… el que tú quieras. 🍰\n\nEl postre lo escoges tú; yo nada más pago y te robo una probadita.",
  },
  7: {
    titulo: "Nuestra primera Navidad",
    texto:
      "¿Te acuerdas de esta noche? Fue nuestra primera Navidad juntos, en 2024.\n\n" +
      "Todo lleno de luces, gente por todos lados… y yo solo podía verte a ti. Ese abrazo debajo del árbol gigante es de mis recuerdos favoritos.\n\n" +
      "Y también fue tu primer cumpleaños que me tocó celebrar contigo. Desde ahí diciembre es mi mes favorito, porque es tuyo.\n\n" +
      "Este año ya es nuestra tercera Navidad juntos, y quiero que sean muchísimas más. 🎄💗",
    foto: "fotos/navidad2024.jpg",
    posicionFoto: "center 72%",
  },
  8: {
    imagen: "img/dia08.jpg",
    vale: true,
    titulo: "Tú eliges, yo invito",
    texto: "Vale por una salida al restaurante que tú quieras. 🍽️\n\nTú escoges el lugar, pides lo que se te antoje y yo invito. Así de fácil.",
  },
  9: {
    imagen: "img/dia09.jpg",
    vale: true,
    titulo: "Una bebida rica",
    texto: "Vale por la bebida que tú quieras, de donde tú quieras. ☕🧋\n\nCafecito, frappé, chocolate caliente… tú escoges y yo invito, para tomárnoslo juntos mientras platicamos.",
  },
  10: {
    titulo: "Cómo empezó todo",
    texto:
      "¿Te acuerdas? Todo empezó con una simple respuesta a tu nota de Instagram.\n\nY tú, que según tú nunca contestabas los mensajes… me contestaste a mí. 🙈 Desde ahí supe que tenía suerte.\n\nY luego vino nuestro primer viaje solitos a CDMX: caminar juntos, perdernos, comer rico y darme cuenta de que contigo cualquier lugar se siente como casa.\n\nGracias por contestar ese mensaje. Es lo mejor que me ha pasado. 💗",
    foto: "fotos/cdmx.jpg",
  },
  11: {
    imagen: "img/dia11.jpg",
    vale: true,
    titulo: "Día de comer rico",
    texto: "Vale por un día de tacos, pizza o sushi: tú decides. 🌮🍕🍣\n\n(O los tres, no te voy a juzgar.)",
  },
  12: {
    imagen: "img/dia12.jpg",
    vale: true,
    titulo: "Drinks juntos",
    texto: "Vale por una tarde o noche de drinks, solo tú y yo. 🍹🥂\n\nTú escoges el lugar y lo que quieras tomar; yo invito y me encargo de que lleguemos bien a casa.",
  },
  13: {
    imagen: "img/dia13.jpg",
    vale: true,
    titulo: "Vamos a desayunar",
    texto: "Vale por salir a desayunar a donde tú quieras. 🥞\n\nHotcakes, chilaquiles, pan dulce… tú escoges el lugar y yo invito.",
  },
  14: {
    imagen: "img/dia14.jpg",
    vale: true,
    titulo: "Chef por un día",
    texto: "Vale por lo que tú quieras que te cocine. 👨‍🍳\n\nTú escoges el platillo y yo me pongo el mandil. No prometo que quede como en restaurante, pero sí que va a llevar mucho amor (y que yo lavo los trastes).",
  },
  15: {
    titulo: "Razón #2 por la que te amo",
    texto:
      "Por cómo te ríes cuando algo te da mucha risa y ya no puedes parar. Es de mis cosas favoritas en el mundo. 💗\n\n" +
      "Como en Puerto Escondido, nuestro segundo viaje juntos, el que hicimos por nuestro aniversario: tú, yo, el mar… y tu risa. No necesito nada más para ser feliz.\n\n" +
      "Y hoy te dejo nuestra canción, para que la escuches pensando en nosotros. 🎶",
    foto: "fotos/puerto-escondido.jpg",
    posicionFoto: "center 55%",
    enlace: "https://youtu.be/Or3vOfxRcr4",
    textoEnlace: "▶︎ Nuestra canción",
  },
  16: {
    imagen: "img/dia16.jpg",
    vale: true,
    titulo: "Picnic",
    texto: "Vale por un picnic o un día de parque, solo tú y yo. 🧺\n\nYo llevo la comida y la cobija; tú nada más llevas tu sonrisa.",
  },
  17: {
    imagen: "img/dia17.jpg",
    vale: true,
    titulo: "Un lugar nuevo",
    texto: "Vale por conocer juntos un lugar al que nunca hayamos ido. 🗺️\n\nUn museo, un pueblito, una feria o un café nuevo: tú escoges y vamos a estrenarlo juntos.",
  },
  18: {
    imagen: "img/dia18.jpg",
    vale: true,
    titulo: "A donde tú quieras",
    texto: "Vale por un día para ir a donde tú quieras. 🚗✨\n\nTú escoges el plan y yo te sigo, sin preguntas y sin peros.",
  },
  19: {
    imagen: "img/dia19.jpg",
    vale: true,
    titulo: "Vale por un helado",
    texto: "Aunque haga frío, un helado nunca está de más. 🍦\n\nDel sabor que quieras y con todos los toppings.",
  },
  20: {
    imagen: "img/dia20.jpg",
    vale: true,
    titulo: "¡Feliz mes, mi amor!",
    nombreVale: "Siesta juntos",
    texto:
      "Hoy cumplimos un mes más juntos 💗 y para celebrarlo te hice un ramo de gerberas hecho con \"nena\", \"bebé\" y \"chiquita\" en un montón de idiomas. Ábrelo aquí abajo. 🌸\n\n" +
      "Y de regalo extra, este vale: una siesta juntos, sin alarma y sin prisas. 😴 Abrazaditos hasta que nos despertemos solos.",
    enlace: "flor.html?v=mes&r=10",
    textoEnlace: "🌸 Abre tu ramo",
  },
  21: {
    imagen: "img/dia21.jpg",
    vale: true,
    titulo: "Cena romántica",
    texto: "Vale por una cena romántica, solo tú y yo. 🕯️🍷\n\nPonte bonita (aunque siempre lo estás) y yo me encargo de todo lo demás.",
  },
  22: {
    imagen: "img/dia22.jpg",
    vale: true,
    titulo: "Vale por un \"sí\"",
    texto: "Con este vale, lo que me pidas, la respuesta es SÍ. ✅\n\n(Dentro de lo razonable… úsalo con sabiduría 😅)",
  },
  23: {
    titulo: "Nuestra segunda Navidad",
    texto:
      "Esta fue nuestra segunda Navidad juntos, en 2025.\n\n" +
      "Mírate: con esa sonrisa y yo dándote un beso frente al árbol. Cada diciembre contigo es más bonito que el anterior.\n\n" +
      "Y mañana empieza nuestra tercera Navidad… y también tu cumpleaños. 🎂\n\n" +
      "Esta es la última puertita antes del gran día. Duerme rico, que mañana te espera la más especial de todas. 🌙✨",
    foto: "fotos/navidad2025.jpg",
    posicionFoto: "center 75%",
  },

  // 🎂 EL GRAN DÍA — Nochebuena + su cumpleaños
  24: {
    imagen: "img/dia24.jpg",
    titulo: "¡Feliz cumpleaños, mi amor!",
    texto:
      "Hoy no solo es Nochebuena: hoy es el día en que llegó al mundo la persona que más quiero.\n\n" +
      "Admiro muchísimo tu forma de ser: lo bonita que eres por dentro y lo hermosa que estás por fuera. Tienes un corazón enorme, y yo tengo la suerte de que me hayas dejado un lugarcito en él. Siempre, siempre de nenes chititititos, mi Dianita bebé hermosa. 💗\n\n" +
      "Deseo que este nuevo año de tu vida sea muy, muy feliz. Que se te cumpla todo lo que sueñas, que te rías mucho, y que siempre, siempre te sientas feliz conmigo.\n\n" +
      "Y te prometo algo: te amo con todo mi corazón, y te voy a amar muchísimo más cada día que pase.\n\n" +
      "Feliz cumpleaños y feliz Navidad, Dianita nena. 🎂🎄\n\n" +
      "P.D. Hoy te toca tu regalo 🎁 y nos vamos a comer algo rico, aunque sea rapidito. Y el 26 lo festejamos como te mereces. 🥳💗",
    enlace: "flor.html?v=cumple&r=10",
    textoEnlace: "🌷 Abre tu ramo de cumpleaños",
    // foto: "fotos/cumple.jpg",
  },
};
