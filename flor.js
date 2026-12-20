/*
 * Ramos en 3D hechos de palabras en muchos idiomas:
 *   el del 20 con "nena", "bebé" y "chiquita"; el del 24 con "te amo".
 *   flor.html?v=mes    → 20 de diciembre (su mes): ramo de gerberas
 *   flor.html?v=cumple → 24 de diciembre (su cumpleaños): ramo de tulipanes
 * Fases: botón → tallo → flor → te amo.
 */
(() => {
  "use strict";

  // ---------- "Te amo" en muchos idiomas ----------
  const TE_AMO = [
    ["Español", "Te amo"], ["English", "I love you"], ["Français", "Je t'aime"], ["Italiano", "Ti amo"],
    ["Português", "Eu te amo"], ["Deutsch", "Ich liebe dich"], ["Nederlands", "Ik hou van jou"],
    ["Русский", "Я тебя люблю"], ["Українська", "Я тебе кохаю"], ["Polski", "Kocham cię"],
    ["Čeština", "Miluji tě"], ["Slovenčina", "Ľúbim ťa"], ["Magyar", "Szeretlek"], ["Română", "Te iubesc"],
    ["Svenska", "Jag älskar dig"], ["Norsk", "Jeg elsker deg"], ["Dansk", "Jeg elsker dig"],
    ["Suomi", "Minä rakastan sinua"], ["Íslenska", "Ég elska þig"], ["Gaeilge", "Tá grá agam duit"],
    ["Cymraeg", "Rwy'n dy garu di"], ["Català", "T'estimo"], ["Euskara", "Maite zaitut"], ["Galego", "Quérote"],
    ["Ελληνικά", "Σ'αγαπώ"], ["Türkçe", "Seni seviyorum"], ["العربية", "أحبك"], ["עברית", "אני אוהב אותך"],
    ["فارسی", "دوستت دارم"], ["हिन्दी", "मैं तुमसे प्यार करता हूँ"], ["বাংলা", "আমি তোমাকে ভালোবাসি"],
    ["ਪੰਜਾਬੀ", "ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ"], ["தமிழ்", "நான் உன்னை காதலிக்கிறேன்"],
    ["తెలుగు", "నేను నిన్ను ప్రేమిస్తున్నాను"], ["മലയാളം", "ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു"],
    ["मराठी", "मी तुझ्यावर प्रेम करतो"], ["ગુજરાતી", "હું તને પ્રેમ કરું છું"], ["اردو", "میں تم سے محبت کرتا ہوں"],
    ["नेपाली", "म तिमीलाई माया गर्छु"], ["සිංහල", "මම ඔයාට ආදරෙයි"], ["中文", "我爱你"], ["日本語", "愛してる"],
    ["한국어", "사랑해"], ["ไทย", "ฉันรักเธอ"], ["Tiếng Việt", "Anh yêu em"], ["Bahasa Indonesia", "Aku cinta kamu"],
    ["Bahasa Melayu", "Saya cintakan awak"], ["Filipino", "Mahal kita"], ["Kiswahili", "Nakupenda"],
    ["Yorùbá", "Mo nífẹ̀ẹ́ rẹ"], ["Igbo", "A hụrụ m gị n'anya"], ["Hausa", "Ina son ka"], ["isiZulu", "Ngiyakuthanda"],
    ["isiXhosa", "Ndiyakuthanda"], ["Afrikaans", "Ek het jou lief"], ["አማርኛ", "እወድሻለሁ"], ["Soomaali", "Waan ku jeclahay"],
    ["Malagasy", "Tiako ianao"], ["ʻŌlelo Hawaiʻi", "Aloha au iā ʻoe"], ["Te reo Māori", "Kei te aroha au ki a koe"],
    ["Gagana Samoa", "Ou te alofa ia te oe"], ["Esperanto", "Mi amas vin"], ["Latina", "Te amo"],
    ["Lietuvių", "Aš tave myliu"], ["Latviešu", "Es tevi mīlu"], ["Eesti", "Ma armastan sind"],
    ["Slovenščina", "Ljubim te"], ["Hrvatski", "Volim te"], ["Српски", "Волим те"], ["Македонски", "Те сакам"],
    ["Български", "Обичам те"], ["Shqip", "Të dua"], ["Հայերեն", "Ես քեզ սիրում եմ"], ["ქართული", "მიყვარხარ"],
    ["Azərbaycan", "Mən səni sevirəm"], ["Қазақ", "Мен сені жақсы көремін"], ["Oʻzbek", "Men seni sevaman"],
    ["Монгол", "Би чамд хайртай"], ["Kurdî", "Ez ji te hez dikim"], ["Malti", "Inħobbok"],
    ["Lëtzebuergesch", "Ech hunn dech gär"], ["Frysk", "Ik hâld fan dy"], ["Brezhoneg", "Da garout a ran"],
    ["Occitan", "T'aimi"], ["Corsu", "Ti tengu caru"], ["Náhuatl", "Nimitztlazohtla"], ["Runa Simi", "Munakuyki"],
    ["Avañe'ẽ", "Rohayhu"], ["Maaya t'aan", "In k'áatech"], ["Kreyòl ayisyen", "Mwen renmen ou"],
    ["ລາວ", "ຂ້ອຍຮັກເຈົ້າ"], ["ខ្មែរ", "ខ្ញុំស្រលាញ់អ្នក"], ["မြန်မာ", "ချစ်တယ်"], ["پښتو", "زه تا سره مینه لرم"],
    ["Тоҷикӣ", "Ман туро дӯст медорам"], ["Кыргызча", "Мен сени сүйөм"], ["Татарча", "Мин сине яратам"],
    ["Gàidhlig", "Tha gaol agam ort"], ["Føroyskt", "Eg elski teg"], ["Basa Jawa", "Aku tresna marang kowe"],
    ["Basa Sunda", "Abdi bogoh ka anjeun"], ["Cebuano", "Gihigugma tika"], ["Ilokano", "Ay-ayaten ka"],
    ["Vosa Vakaviti", "Au domoni iko"], ["Lea faka-Tonga", "ʻOku ou ʻofa ʻiate koe"], ["Reo Tahiti", "Ua here au ia oe"],
    ["chiShona", "Ndinokuda"], ["Sesotho", "Ke a o rata"], ["Setswana", "Ke a go rata"], ["Kinyarwanda", "Ndagukunda"],
    ["Luganda", "Nkwagala"], ["Wolof", "Dama la nob"], ["Lingála", "Nalingi yo"], ["Hmoob", "Kuv hlub koj"],
    ["Diné bizaad", "Ayóó áníinísh'ní"], ["ייִדיש", "איך האָב דיך ליב"], ["Rumantsch", "Jau t'am"],
  ];

  // ---------- "Nena", "bebé", "chiquita" en muchos idiomas ----------
  const CARINOS = [
    ["Español", ["Nena", "Bebé", "Chiquita"]], ["English", ["Baby", "Babe", "Little one"]],
    ["Français", ["Bébé", "Ma petite", "Ma chérie"]], ["Italiano", ["Piccola", "Bimba"]],
    ["Português", ["Bebê", "Pequena", "Nenê"]], ["Deutsch", ["Baby", "Kleine", "Süße"]],
    ["Nederlands", ["Schatje", "Kleintje"]], ["Català", ["Nena", "Petita"]], ["Galego", ["Nena", "Pequena"]],
    ["Euskara", ["Laztana", "Txikia"]], ["Русский", ["Малышка", "Детка"]], ["Українська", ["Мала", "Малятко"]],
    ["Polski", ["Maleńka", "Skarbie"]], ["Čeština", ["Zlatíčko", "Maličká"]], ["Română", ["Puiule", "Micuțo"]],
    ["Svenska", ["Älskling", "Sötnos"]], ["Norsk", ["Vennen", "Jenta mi"]], ["Dansk", ["Skat", "Lille skat"]],
    ["Suomi", ["Kulta", "Pikkuinen"]], ["Ελληνικά", ["Μωρό μου", "Μικρή μου"]], ["Türkçe", ["Bebeğim", "Küçüğüm"]],
    ["العربية", ["حبيبتي", "صغيرتي"]], ["עברית", ["מותק", "קטנה שלי"]], ["فارسی", ["عزیزم", "کوچولو"]],
    ["हिन्दी", ["जान", "गुड़िया"]], ["日本語", ["ベイビー", "おチビちゃん"]], ["한국어", ["자기야", "아가"]],
    ["中文", ["宝贝", "小宝贝"]], ["Tiếng Việt", ["Em yêu", "Bé cưng"]], ["ไทย", ["ที่รัก", "ตัวเล็ก"]],
    ["Bahasa Indonesia", ["Sayang", "Cantik"]], ["Tagalog", ["Mahal", "Baby ko"]], ["Kiswahili", ["Mpenzi", "Mtoto"]],
    ["Esperanto", ["Bebo", "Etulino"]], ["Gaeilge", ["A stór", "A leanbh"]], ["Cymraeg", ["Cariad", "Bach"]],
    ["Íslenska", ["Elskan", "Litla mín"]], ["Magyar", ["Kicsim", "Bébi"]], ["Hrvatski", ["Mala", "Bebo"]],
    ["Српски", ["Мала", "Бебо"]], ["Български", ["Малката", "Скъпа"]], ["Lietuvių", ["Mažyte", "Brangioji"]],
    ["Latviešu", ["Mazā", "Mīļā"]], ["Eesti", ["Kullake", "Pisike"]], ["Shqip", ["Zemër", "E vogël"]],
    ["Հայերեն", ["Սիրելիս", "Բալիկ"]], ["ქართული", ["ჩემო პატარა", "საყვარელო"]], ["Azərbaycan", ["Balaca", "Əzizim"]],
    ["Қазақ", ["Жаным", "Балапаным"]], ["বাংলা", ["সোনা", "বাবু"]], ["தமிழ்", ["செல்லம்", "குட்டி"]],
    ["اردو", ["جان", "گڑیا"]], ["Malti", ["Ħelwa", "Ċkejkna"]], ["Afrikaans", ["Skattie", "Liefie"]],
    ["isiZulu", ["Sthandwa sami"]], ["Yorùbá", ["Olólùfẹ́"]], ["Lëtzebuergesch", ["Schatz"]],
    ["ʻŌlelo Hawaiʻi", ["Ipo"]], ["Runa Simi", ["Wawa"]],
  ];

  const params = new URLSearchParams(location.search);
  const ES_MES = params.get("v") !== "cumple";
  // [idioma, frase, índice del idioma]
  const FRASES = ES_MES
    ? CARINOS.flatMap(([l, ps], i) => ps.map((t) => [l, t, i]))
    : TE_AMO.map(([l, t], i) => [l, t, i]);
  const IDIOMAS = ES_MES ? CARINOS.length : TE_AMO.length;
  const ESPECIAL = ES_MES ? "Mi nena, Dianita" : "Te amo, Dianita";
  const CLAVE_PRUEBA = "angelito-7k3q"; // la misma que en app.js
  const prueba = params.get("clave") === CLAVE_PRUEBA && params.get("fecha");
  const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const VERSIONES = {
    mes: {
      dia: 20,
      flor: "gerbera",
      titulo: "27 meses contigo",
      texto: `Un ramo de gerberas hecho con "nena", "bebé" y "chiquita" en ${IDIOMAS} idiomas… porque en todos los idiomas eres mi nena, mi bebé y mi chiquita. 🌸`,
      tilt: 0.55, zoom: 1, encoge: 0.2,
    },
    cumple: {
      dia: 24,
      flor: "tulipan",
      titulo: "Feliz cumpleaños, Dianita",
      texto: `Un ramo de tulipanes con "te amo" en ${IDIOMAS} idiomas, para la niña más bonita en su día. Te lo voy a seguir diciendo en todos, todos los días. 🎂🌷`,
      tilt: 0.3, zoom: 0.84, encoge: 0.3,
    },
  };
  const tipo = VERSIONES[params.get("v")] ? params.get("v") : "mes";
  const V = VERSIONES[tipo];
  // El ramo del cumple va sobre fondo rosita claro
  const CLARO_FONDO = tipo === "cumple";
  if (CLARO_FONDO) document.documentElement.classList.add("claro");

  document.getElementById("volver").href = prueba ? `./?fecha=${params.get("fecha")}&clave=${CLAVE_PRUEBA}` : "./";
  document.getElementById("volver-espera").href = document.getElementById("volver").href;

  // ---------- ¿Ya se puede abrir? ----------
  const f = (() => {
    if (prueba) {
      const [a, m, d] = prueba.split("-").map(Number);
      if (a && m && d) return new Date(a, m - 1, d, 12);
    }
    return new Date();
  })();
  const anio = (typeof CONFIG !== "undefined" && CONFIG.anio) || 2026;
  const abierto = f.getFullYear() > anio || (f.getFullYear() === anio && f.getMonth() === 11 && f.getDate() >= V.dia);
  if (!abierto) {
    document.getElementById("cargando").hidden = true;
    document.getElementById("hud").hidden = true;
    document.getElementById("fases").hidden = true;
    document.getElementById("espera").hidden = false;
    document.getElementById("gato-espera").innerHTML = gatoSVG(tipo === "mes" ? "naranja" : "calica");
    document.getElementById("espera-texto").textContent = `Este ramo florece el ${V.dia} de diciembre. 🌸`;
    return;
  }

  document.getElementById("f-titulo").textContent = V.titulo;
  document.getElementById("f-texto").textContent = V.texto;
  document.getElementById("f-firma").textContent = (typeof CONFIG !== "undefined" && CONFIG.firma) || "";

  // ---------- Lienzo ----------
  const lienzo = document.getElementById("lienzo");
  const ctx = lienzo.getContext("2d");
  let W = 0, H = 0, DPR = 1;
  function medir() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    lienzo.width = Math.round(W * DPR);
    lienzo.height = Math.round(H * DPR);
  }
  medir();
  addEventListener("resize", medir);

  // ---------- Colores y "sprites" de cada frase ----------
  //            0 fresa    1 rosa     2 rosa claro 3 verde   4 oro      5 blanco   6 lila     7 coral    8 rojo
  const COLORES = CLARO_FONDO
    ? ["#c80f4f", "#e62e74", "#f2679a", "#249a5a", "#d39a12", "#e7a6c0", "#8457d8", "#ec6434", "#d4183a"]
    : ["#e0185c", "#ff4a86", "#ff8db4", "#3fcf80", "#ffc94d", "#ffe9f2", "#b48cff", "#ff8a5c", "#ff2b4a"];
  const PX = 26;
  const sprites = new Map();
  // Un "atlas" por color: todas las frases apiladas en un solo canvas (iPhone aguanta pocos canvas).
  const FUENTE = `600 ${PX}px "Cormorant Garamond", Georgia, "Noto Serif", serif`;
  const ALTO = PX + 12;
  let anchos = null, anchoMax = 0;
  function texto(fi) { return fi < 0 ? ESPECIAL : FRASES[fi][1]; }
  function atlas(ci) {
    if (!anchos) {
      ctx.font = FUENTE;
      anchos = [];
      for (let fi = -1; fi < FRASES.length; fi++) {
        const w = Math.min(600, Math.ceil(ctx.measureText(texto(fi)).width) + 8);
        anchos.push(w); anchoMax = Math.max(anchoMax, w);
      }
    }
    const c = document.createElement("canvas");
    c.width = anchoMax; c.height = ALTO * anchos.length;
    const g = c.getContext("2d");
    if (!g) throw new Error("sin memoria para el lienzo");
    g.font = FUENTE;
    g.textBaseline = "middle";
    g.fillStyle = COLORES[ci];
    for (let fi = -1; fi < FRASES.length; fi++) g.fillText(texto(fi), 4, (fi + 1) * ALTO + ALTO / 2);
    return c;
  }
  const atlases = [];
  function sprite(fi, ci) {
    const k = fi * 16 + ci;
    let s = sprites.get(k);
    if (s) return s;
    if (!atlases[ci]) atlases[ci] = atlas(ci);
    s = { c: atlases[ci], y: (fi + 1) * ALTO, w: anchos[fi + 1], h: ALTO };
    sprites.set(k, s);
    return s;
  }

  // ---------- Formas de las flores ----------
  const GERBERA = [
    { n: 26, largo: 0.24, ancho: 0.045, cerrado: 0.04, abierto: 1.0, r0: 0.17, y0: 0.04, forma: "tira" },
    { n: 22, largo: 0.84, ancho: 0.088, cerrado: 0.07, abierto: 1.36, r0: 0.19, y0: 0.01, forma: "tira" },
    { n: 22, largo: 0.8, ancho: 0.088, cerrado: 0.11, abierto: 1.5, r0: 0.2, y0: -0.01, forma: "tira", medio: true },
  ];
  const SEPALO = { n: 12, largo: 0.3, ancho: 0.05, cerrado: 1.9, abierto: 2.3, r0: 0.12, y0: -0.05, forma: "tira" };
  const TULIPAN = [
    { n: 3, largo: 0.62, ancho: 0.34, cerrado: 0.02, abierto: 0.26, r0: 0.04, y0: 0.0, forma: "copa" },
    { n: 3, largo: 0.66, ancho: 0.36, cerrado: 0.05, abierto: 0.36, r0: 0.07, y0: -0.03, forma: "copa", medio: true },
  ];
  const DISCO = 0.19;

  function puntoPetalo(cap, theta, u, v, b, out) {
    const phiBase = cap.cerrado + (cap.abierto - cap.cerrado) * b;
    const tira = cap.forma === "tira";
    const curl = tira ? -0.35 + 0.55 * b : -0.3 + 0.45 * b;
    const phi = phiBase + curl * u * u * 0.6;
    const sp = Math.sin(phi), cp = Math.cos(phi);
    let radial = cap.r0 + cap.largo * u * sp;
    let y = cap.y0 + cap.largo * u * cp;
    const hw = tira
      ? cap.ancho * Math.pow(Math.sin(Math.PI * (0.04 + 0.92 * u)), 0.35)
      : cap.ancho * Math.pow(Math.sin(Math.PI * (0.08 + 0.62 * u)), 0.8);
    const lat = v * hw * (1 - 0.35 * (1 - b));
    const copa = v * v * hw * (tira ? 0.35 : 0.6);
    radial -= copa * cp;
    y += copa * sp;
    const ct = Math.cos(theta), st = Math.sin(theta);
    out[0] = radial * ct - lat * st;
    out[1] = y;
    out[2] = radial * st + lat * ct;
  }

  // ---------- El ramo ----------
  let semilla = 11;
  const azar = () => ((semilla = (semilla * 16807) % 2147483647) / 2147483647);

  // Rotación que lleva "arriba" (0,1,0) hacia la dirección d
  function matrizHacia(dx, dy, dz) {
    const L = Math.hypot(dx, dy, dz); dx /= L; dy /= L; dz /= L;
    let kx = dz, kz = -dx; const kl = Math.hypot(kx, kz);
    if (kl < 1e-6) return [1, 0, 0, 0, 1, 0, 0, 0, 1];
    kx /= kl; kz /= kl;
    const c = dy, s = Math.sqrt(1 - dy * dy), t = 1 - c;
    return [
      c + kx * kx * t, -kz * s, kx * kz * t,
      kz * s, c, -kx * s,
      kx * kz * t, kx * s, c + kz * kz * t,
    ];
  }

  // [x, y, z, colores]  — las cabezas de las flores
  const DISENO = V.flor === "gerbera"
    ? { esc: 0.6, base: -2.0, cabezas: [
        [0, 0.62, -0.05, [1, 2]], [-0.8, 0.3, 0.1, [7, 2]], [0.8, 0.34, -0.12, [6, 2]],
        [-0.4, 0.08, 0.62, [0, 1]], [0.45, 0.12, 0.58, [2, 1]], [0.1, 0.18, -0.7, [8, 7]],
      ] }
    : { esc: 0.64, base: -2.0, cabezas: [
        [0, 0.9, 0, [1, 2]], [-0.45, 0.66, 0.3, [8, 1]], [0.48, 0.7, -0.22, [6, 2]],
        [-0.12, 0.62, -0.5, [5, 2]], [0.26, 0.58, 0.5, [0, 1]], [-0.86, 0.32, -0.1, [7, 4]],
        [0.86, 0.34, 0.16, [2, 5]], [-0.5, 0.26, -0.58, [1, 2]], [0.56, 0.24, 0.56, [4, 7]],
      ] };

  const FLORES = DISENO.cabezas.map(([x, y, z, col], j) => {
    const B = DISENO.base;
    // Inclinada hacia afuera (sin acostarse del todo)
    const R = matrizHacia(x * 0.7, (y - B) * 1.0, z * 0.7);
    return { j, h: [x, y, z], R, col, spin: azar() * 6.28, esc: DISENO.esc * (0.92 + azar() * 0.16) };
  });

  function aMundo(fl, l, out) {
    const R = fl.R, e = fl.esc;
    const x = l[0] * e, y = l[1] * e, z = l[2] * e;
    out[0] = fl.h[0] + R[0] * x + R[1] * y + R[2] * z;
    out[1] = fl.h[1] + R[3] * x + R[4] * y + R[5] * z;
    out[2] = fl.h[2] + R[6] * x + R[7] * y + R[8] * z;
  }

  const N = Math.round(Math.min(3000, Math.max(1900, (W * H) / 110)));
  // Tono más claro de cada color (para la base de los pétalos)
  const CLARO = { 0: 1, 1: 2, 2: 5, 4: 5, 5: 2, 6: 5, 7: 4, 8: 1 };
  const P = [];
  function frase() {
    const r = azar();
    if (r < 0.06) return -1;
    if (r < 0.1) return 0;
    return Math.floor(azar() * FRASES.length);
  }
  function inicio(p) {
    p.sx = (azar() - 0.5) * 6;
    p.sy = (azar() - 0.5) * 5.5 - 0.3;
    p.sz = -2 + azar() * 5.4;
  }

  const capas = V.flor === "gerbera" ? GERBERA : TULIPAN;
  const areaFlor = capas.reduce((s, c) => s + c.n * c.largo * c.ancho, 0);
  const porFlor = Math.round((N * (V.flor === "gerbera" ? 0.56 : 0.5)) / FLORES.length);
  const loc = [0, 0, 0], loc2 = [0, 0, 0], w1 = [0, 0, 0], w2 = [0, 0, 0];

  FLORES.forEach((fl) => {
    capas.forEach((cap, L) => {
      const cuantos = Math.round((porFlor * cap.n * cap.largo * cap.ancho) / areaFlor);
      for (let i = 0; i < cuantos; i++) {
        const k = Math.floor(azar() * cap.n);
        // 30% dibuja el contorno del pétalo, 10% su nervadura, el resto lo rellena
        const modo = azar();
        const borde = modo < 0.3, vena = !borde && modo < 0.4;
        const u = Math.pow(azar(), borde ? 0.9 : 0.7) * 0.97 + 0.02;
        const v = borde ? (azar() < 0.5 ? -1 : 1) * (0.9 + azar() * 0.1) : vena ? (azar() - 0.5) * 0.1 : azar() * 2 - 1;
        let c = fl.col[azar() < 0.6 ? 0 : 1];
        if (borde) c = V.flor === "tulipan" ? CLARO[fl.col[0]] ?? fl.col[0] : fl.col[0];
        else if (u < 0.24 && azar() < 0.75) c = CLARO[fl.col[0]] ?? c;
        const p = {
          tipo: "petalo", fl, cap,
          theta: fl.spin + ((k + (cap.medio ? 0.5 : 0)) * 2 * Math.PI) / cap.n + (azar() - 0.5) * 0.04,
          u, v, f: frase(), c,
          tam: borde || vena ? 0.03 + azar() * 0.008 : 0.036 + azar() * 0.016, t0: 2.6 + fl.j * 0.15 + L * 0.3 + azar() * 1.2, dur: 1.9,
        };
        if (V.flor === "gerbera" && L === 0) p.c = fl.col[0] === 2 ? 1 : 0;
        inicio(p); P.push(p);
      }
    });
    if (V.flor === "gerbera") {
      // Centro dorado
      // ojo verde, anillo fresa y corona de estambres dorados un poquito levantada
      for (let i = 0; i < (N * 0.1) / FLORES.length; i++) {
        const zona = azar();
        const rr = zona < 0.22 ? 0.38 * Math.sqrt(azar()) : zona < 0.45 ? 0.4 + 0.3 * azar() : 0.72 + 0.28 * azar();
        const r = DISCO * rr, ph = azar() * Math.PI * 2;
        loc[0] = r * Math.cos(ph); loc[1] = 0.03 + 0.06 * (1 - rr * rr) + (rr > 0.72 ? 0.025 : 0); loc[2] = r * Math.sin(ph);
        loc2[0] = loc[0] + Math.cos(ph) * 0.05; loc2[1] = loc[1]; loc2[2] = loc[2] + Math.sin(ph) * 0.05;
        aMundo(fl, loc, w1); aMundo(fl, loc2, w2);
        const p = { tipo: "fijo", x: w1[0], y: w1[1], z: w1[2], dx: w2[0] - w1[0], dy: w2[1] - w1[1], dz: w2[2] - w1[2], f: frase(), c: rr < 0.4 ? 3 : rr < 0.72 ? 0 : 4, tam: rr < 0.4 ? 0.022 : 0.026, t0: 3.0 + fl.j * 0.15 + azar(), dur: 1.6 };
        inicio(p); P.push(p);
      }
      // Sépalos
      for (let i = 0; i < (N * 0.025) / FLORES.length; i++) {
        const k = Math.floor(azar() * SEPALO.n);
        const p = { tipo: "petalo", fl, cap: SEPALO, theta: fl.spin + (k * 2 * Math.PI) / SEPALO.n, u: azar(), v: azar() * 2 - 1, f: frase(), c: 3, tam: 0.038, t0: 2.3 + azar() * 0.6, dur: 1.5 };
        inicio(p); P.push(p);
      }
    }
  });

  // Tallos: de la base del ramo a cada flor
  const BASE_Y = DISENO.base;
  FLORES.forEach((fl) => {
    loc[0] = 0; loc[1] = -0.04; loc[2] = 0;
    aMundo(fl, loc, w1); // donde termina el tallo
    const bx = fl.h[0] * 0.05, bz = fl.h[2] * 0.05;
    const cx = fl.h[0] * 0.2, cy = (BASE_Y + w1[1]) * 0.5, cz = fl.h[2] * 0.2;
    const cuantos = (N * 0.12) / FLORES.length;
    for (let i = 0; i < cuantos; i++) {
      const t = azar(), a = azar() * Math.PI * 2, r = 0.022;
      const q = (tt, o) => {
        const m = 1 - tt;
        o[0] = m * m * bx + 2 * m * tt * cx + tt * tt * w1[0];
        o[1] = m * m * BASE_Y + 2 * m * tt * cy + tt * tt * w1[1];
        o[2] = m * m * bz + 2 * m * tt * cz + tt * tt * w1[2];
      };
      q(t, loc); q(Math.min(1, t + 0.02), loc2);
      const p = {
        tipo: "fijo", x: loc[0] + r * Math.cos(a), y: loc[1], z: loc[2] + r * Math.sin(a),
        dx: loc2[0] - loc[0], dy: loc2[1] - loc[1], dz: loc2[2] - loc[2], f: frase(), c: 3, tam: 0.04,
        t0: 0.9 + t * 1.5 + fl.j * 0.05, dur: 1.4,
      };
      inicio(p); P.push(p);
    }
  });

  // Hojas que salen de la parte de abajo del ramo
  const HOJAS = [
    { y: -1.15, psi: 0.3, largo: 0.85 }, { y: -1.2, psi: 2.4, largo: 0.8 }, { y: -1.3, psi: 4.2, largo: 0.75 },
    { y: -1.05, psi: 1.3, largo: 0.7 }, { y: -1.1, psi: 5.3, largo: 0.7 },
  ];
  if (V.flor === "gerbera") HOJAS.forEach((h, hi) => {
    const el = 0.75;
    const dX = Math.cos(el) * Math.cos(h.psi), dY = Math.sin(el), dZ = Math.cos(el) * Math.sin(h.psi);
    const lX = -Math.sin(h.psi), lZ = Math.cos(h.psi);
    for (let i = 0; i < (N * 0.09) / HOJAS.length; i++) {
      const u = azar(), v = azar() * 2 - 1;
      const hw = 0.2 * Math.sin(Math.PI * u);
      const p = {
        tipo: "fijo",
        x: dX * h.largo * u + lX * v * hw, y: h.y + dY * h.largo * u - 0.35 * u * u * h.largo, z: dZ * h.largo * u + lZ * v * hw,
        dx: dX, dy: dY - 0.7 * u, dz: dZ, f: frase(), c: 3, tam: 0.04, t0: 1.8 + hi * 0.12 + u * 0.6, dur: 1.5,
      };
      inicio(p); P.push(p);
    }
  });

  // Listón que amarra el ramo
  if (V.flor === "gerbera") for (let i = 0; i < N * 0.035; i++) {
    const ph = azar() * Math.PI * 2, y = -1.5 + (azar() - 0.5) * 0.1;
    const p = {
      tipo: "fijo", x: 0.09 * Math.cos(ph), y, z: 0.09 * Math.sin(ph), dx: -Math.sin(ph), dy: 0, dz: Math.cos(ph),
      f: frase(), c: V.flor === "gerbera" ? 1 : 4, tam: 0.034, t0: 4.6 + azar() * 0.8, dur: 1.4,
    };
    inicio(p); P.push(p);
  }

  if (V.flor === "tulipan") {
    // Papel de regalo: cono de dos capas con la orilla de picos
    const Y0 = -2.2, Y1 = -0.95;
    const radio = (y) => 0.06 + 0.66 * ((y - Y0) / (Y1 - Y0));
    [{ c: 2, n: 0.15, giro: 0, extra: 0 }, { c: 5, n: 0.07, giro: Math.PI / 5, extra: 0.1 }].forEach((capa) => {
      for (let i = 0; i < N * capa.n; i++) {
        const ph = azar() * Math.PI * 2;
        const pico = Math.abs(Math.sin(2.5 * (ph + capa.giro)));
        const top = Y1 + capa.extra + 0.22 * pico * pico;
        const borde = azar() < 0.25;
        const y = borde ? top - azar() * 0.03 : Y0 + (top - Y0) * Math.sqrt(azar());
        const r = radio(Math.min(y, Y1 + 0.3)) + capa.extra * 0.4;
        const p = {
          tipo: "fijo", x: r * Math.cos(ph), y, z: r * Math.sin(ph),
          dx: borde ? -Math.sin(ph) : 0.55 * Math.cos(ph), dy: borde ? 0 : 1.2, dz: borde ? Math.cos(ph) : 0.55 * Math.sin(ph),
          f: frase(), c: capa.c, tam: borde ? 0.03 : 0.036, t0: 1.2 + azar() * 1.6, dur: 1.5,
        };
        inicio(p); P.push(p);
      }
    });

    // Moño dorado al frente del papel
    const yM = -1.62, rM = radio(yM) + 0.03;
    const moño = (x, y, z, dx, dy, dz, tam) => {
      const p = { tipo: "fijo", x, y, z, dx, dy, dz, f: frase(), c: 4, tam, t0: 4.4 + azar() * 1.2, dur: 1.5 };
      inicio(p); P.push(p);
    };
    for (let i = 0; i < N * 0.035; i++) { // banda alrededor
      const ph = azar() * Math.PI * 2, y = yM + (azar() - 0.5) * 0.07, r = radio(y) + 0.02;
      moño(r * Math.cos(ph), y, r * Math.sin(ph), -Math.sin(ph), 0, Math.cos(ph), 0.03);
    }
    for (let i = 0; i < N * 0.05; i++) { // dos lazos
      const lado = azar() < 0.5 ? -1 : 1, a = azar() * Math.PI * 2, rel = 0.85 + azar() * 0.15;
      const z = lado * (0.17 + 0.16 * Math.cos(a) * rel), y = yM + 0.05 + 0.1 * Math.sin(a) * rel;
      moño(rM + 0.05 + 0.04 * Math.sin(a), y, z, 0, Math.cos(a), -lado * Math.sin(a), 0.03);
    }
    for (let i = 0; i < N * 0.025; i++) { // colitas
      const lado = azar() < 0.5 ? -1 : 1, u = azar();
      moño(rM + 0.04 + 0.08 * u, yM - 0.42 * u, lado * (0.04 + 0.16 * u), 0, -1, lado * 0.4, 0.028);
    }
    for (let i = 0; i < N * 0.008; i++) { // nudo
      const a = azar() * Math.PI * 2;
      moño(rM + 0.06, yM + 0.05 + 0.04 * Math.sin(a), 0.04 * Math.cos(a), 0, 0, 1, 0.026);
    }

    // Hojas largas de tulipán asomándose del papel
    [0.5, 1.9, 3.3, 4.6, 5.7].forEach((psi, hi) => {
      const el = 1.18, largo = 1.05;
      const dX = Math.cos(el) * Math.cos(psi), dY = Math.sin(el), dZ = Math.cos(el) * Math.sin(psi);
      const lX = -Math.sin(psi), lZ = Math.cos(psi);
      for (let i = 0; i < N * 0.018; i++) {
        const u = azar(), v = azar() < 0.35 ? (azar() < 0.5 ? -1 : 1) : azar() * 2 - 1;
        const hw = 0.09 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.1 + u)), 0.6);
        const sal = 0.35 * u * u;
        const p = {
          tipo: "fijo",
          x: (dX * largo * u) * (1 + sal) + lX * v * hw, y: -1.5 + dY * largo * u - 0.25 * u * u, z: (dZ * largo * u) * (1 + sal) + lZ * v * hw,
          dx: dX, dy: dY - 0.5 * u, dz: dZ, f: frase(), c: 3, tam: 0.034, t0: 1.6 + hi * 0.1 + u * 0.7, dur: 1.5,
        };
        inicio(p); P.push(p);
      }
    });

    // Brillitos dorados que titilan alrededor
    for (let i = 0; i < N * 0.05; i++) {
      const a = azar() * Math.PI * 2, r = 0.5 + azar() * 1.0, y = -0.9 + azar() * 2.4;
      const p = {
        tipo: "fijo", brillo: true, x: r * Math.cos(a), y, z: r * Math.sin(a), dx: 1, dy: 0, dz: 0,
        f: azar() < 0.3 ? -1 : frase(), c: azar() < 0.6 ? 4 : 5, tam: 0.02 + azar() * 0.012, t0: 7.2 + azar() * 2.2, dur: 1.4,
      };
      inicio(p); P.push(p);
    }
  }

  const T_BLOOM0 = 5.6, T_FINAL = 10.2;
  const total = P.length;
  document.getElementById("t-frases").textContent = total.toLocaleString("es-MX");
  document.getElementById("t-idiomas").textContent = IDIOMAS;

  // ---------- Animación ----------
  const facil = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.pow(1 - x, 3));
  const suave = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

  let t0 = 0, tFinalMostrado = false;
  const fasesEl = [...document.querySelectorAll("#fases span")];
  if (ES_MES) fasesEl[3].textContent = "mi nena";
  const nFrases = document.getElementById("n-frases");
  const nIdiomas = document.getElementById("n-idiomas");
  const final = document.getElementById("final");
  const aperturas = FLORES.map(() => 0);

  function fase(t) {
    if (t < 0.9) return 0;
    if (t < T_BLOOM0) return t < 2.6 ? 1 : 0;
    if (t < T_FINAL) return 2;
    return 3;
  }

  let ultimoContador = -1;

  function cuadro(ms) {
    if (!t0) t0 = ms;
    const t = (ms - t0) / 1000 + (reducido ? 30 : 0);
    let bProm = 0;
    FLORES.forEach((fl, j) => { aperturas[j] = suave((t - T_BLOOM0 - j * 0.22) / 3.2); bProm += aperturas[j]; });
    bProm /= FLORES.length;

    const ang = 0.4 + t * 0.2;
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const tilt = 0.22 + (V.tilt - 0.22) * bProm, ct = Math.cos(tilt), stl = Math.sin(tilt);
    const D = 4.9;
    const fin = suave((t - T_FINAL + 0.4) / 1.6);
    const F = Math.min(H * 0.21, W * 0.36) * D * V.zoom * (1 - V.encoge * fin);
    const cx = W / 2, cy = H * (0.45 - 0.1 * fin), yc = -0.6 + 0.15 * bProm;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.fillStyle = CLARO_FONDO ? "#fff3f7" : "#07030a";
    ctx.fillRect(0, 0, lienzo.width, lienzo.height);
    ctx.globalCompositeOperation = CLARO_FONDO ? "source-over" : "lighter";

    let llegadas = 0;
    const vistos = new Set();

    for (let i = 0; i < total; i++) {
      const p = P[i];
      let x, y, z, dx, dy, dz;
      if (p.tipo === "petalo") {
        const b = aperturas[p.fl.j];
        puntoPetalo(p.cap, p.theta, p.u, p.v, b, loc);
        puntoPetalo(p.cap, p.theta, Math.min(1, p.u + 0.04), p.v, b, loc2);
        aMundo(p.fl, loc, w1); aMundo(p.fl, loc2, w2);
        x = w1[0]; y = w1[1]; z = w1[2];
        dx = w2[0] - x; dy = w2[1] - y; dz = w2[2] - z;
      } else {
        x = p.x; y = p.y; z = p.z; dx = p.dx; dy = p.dy; dz = p.dz;
      }
      const e = facil((t - p.t0) / p.dur);
      if (e >= 1) { llegadas++; vistos.add(p.f < 0 ? 0 : FRASES[p.f][2]); }
      const flota = (1 - e) * 0.15;
      const sx = p.sx + Math.sin(t * 0.7 + i) * flota, sy = p.sy + Math.cos(t * 0.6 + i * 1.3) * flota;
      x = sx + (x - sx) * e; y = sy + (y - sy) * e; z = p.sz + (z - p.sz) * e;

      const rx = x * ca - z * sa, rz0 = x * sa + z * ca;
      const ry0 = y - yc;
      const ry = ry0 * ct - rz0 * stl, rz = ry0 * stl + rz0 * ct;
      const ddx = dx * ca - dz * sa, ddz0 = dx * sa + dz * ca;
      const ddy = dy * ct - ddz0 * stl;

      const prof = D - rz;
      if (prof < 0.6) continue;
      const k = F / prof;
      const px = cx + rx * k, py = cy - ry * k;
      if (px < -200 || px > W + 200 || py < -100 || py > H + 100) continue;

      let a = Math.atan2(-ddy, ddx);
      if (a > Math.PI / 2) a -= Math.PI; else if (a < -Math.PI / 2) a += Math.PI;
      const s = sprite(p.f, p.c);
      const escala = (p.tam * k) / PX;
      const brillo = Math.max(0.18, Math.min(1, 0.95 - (rz + 0.2) * 0.4));
      let alfa = brillo * (0.5 + 0.5 * e) * (p.tipo === "petalo" ? 0.55 : 0.6);
      if (p.brillo) { const tw = Math.sin(t * 2.3 + i * 1.7); alfa *= 0.2 + 0.8 * tw * tw; }
      if (CLARO_FONDO) alfa = Math.min(1, alfa * 1.75);
      ctx.globalAlpha = alfa;
      const co = Math.cos(a) * escala * DPR, si = Math.sin(a) * escala * DPR;
      ctx.setTransform(co, si, -si, co, px * DPR, py * DPR);
      ctx.drawImage(s.c, 0, s.y, s.w, s.h, -s.w / 2, -s.h / 2, s.w, s.h);
    }

    if (llegadas !== ultimoContador) {
      ultimoContador = llegadas;
      nFrases.textContent = llegadas.toLocaleString("es-MX");
      nIdiomas.textContent = Math.min(IDIOMAS, vistos.size);
    }
    const fa = fase(t);
    fasesEl.forEach((el, j) => { el.classList.toggle("activa", j === fa); el.classList.toggle("hecha", j < fa && !(fa === 1 && j === 0)); });

    if (t >= T_FINAL && !tFinalMostrado) {
      tFinalMostrado = true;
      final.classList.add("visible");
      document.getElementById("fases").style.opacity = "0";
    }
    requestAnimationFrame(cuadro);
  }

  document.getElementById("otra-vez").addEventListener("click", () => {
    t0 = 0;
    tFinalMostrado = false;
    final.classList.remove("visible");
    document.getElementById("fases").style.opacity = "1";
  });

  function mostrarError(e) {
    const el = document.getElementById("cargando");
    el.hidden = false;
    el.textContent = "Ups: " + (e && e.message ? e.message : e);
  }
  const fuente = document.fonts && document.fonts.load ? document.fonts.load(`600 ${PX}px "Cormorant Garamond"`) : Promise.resolve();
  Promise.race([fuente.catch(() => {}), new Promise((r) => setTimeout(r, 2000))]).then(() => {
    try {
      P.forEach((p) => sprite(p.f, p.c));
      document.getElementById("cargando").hidden = true;
      requestAnimationFrame(cuadro);
    } catch (e) { mostrarError(e); }
  });
})();
