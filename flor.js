/*
 * Una gerbera en 3D hecha de "te amo" en muchos idiomas.
 *   flor.html?v=mes    → 20 de diciembre (su mes)
 *   flor.html?v=cumple → 24 de diciembre (su cumpleaños)
 * Fases: botón → tallo → flor → te amo.
 */
(() => {
  "use strict";

  // ---------- "Te amo" en muchos idiomas ----------
  const FRASES = [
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
  const IDIOMAS = FRASES.length;

  const params = new URLSearchParams(location.search);
  const CLAVE_PRUEBA = "angelito-7k3q"; // la misma que en app.js
  const prueba = params.get("clave") === CLAVE_PRUEBA && params.get("fecha");
  const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const VERSIONES = {
    mes: {
      dia: 20,
      titulo: "Feliz mes, mi amor",
      texto: `Te escribí "te amo" en ${IDIOMAS} idiomas… y en todos quiere decir lo mismo: que eres mi persona favorita. 🌸`,
    },
    cumple: {
      dia: 24,
      titulo: "Feliz cumpleaños, Dianita",
      texto: `Te amo en ${IDIOMAS} idiomas, y te lo voy a seguir diciendo en todos, todos los días. 🎂🌸`,
      oro: true,
    },
  };
  const tipo = VERSIONES[params.get("v")] ? params.get("v") : "mes";
  const V = VERSIONES[tipo];

  const extra = prueba ? `&fecha=${params.get("fecha")}&clave=${CLAVE_PRUEBA}` : "";
  document.getElementById("volver").href = prueba ? `./?fecha=${params.get("fecha")}&clave=${CLAVE_PRUEBA}` : "./";
  document.getElementById("volver-espera").href = document.getElementById("volver").href;
  document.getElementById("ver-ramo").href = `ramo.html?v=${tipo}${extra}`;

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
    document.getElementById("espera-texto").textContent = `Esta flor se abre el ${V.dia} de diciembre. 🌸`;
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
  const COLORES = ["#e0185c", "#ff4a86", "#ff8db4", "#3fcf80", "#ffc94d", "#ffe9f2"];
  const PX = 26; // tamaño de letra del sprite
  const sprites = new Map();
  function sprite(fi, ci) {
    const k = fi * 8 + ci;
    let s = sprites.get(k);
    if (s) return s;
    const texto = fi < 0 ? "Te amo, Dianita" : FRASES[fi][1];
    const fuente = `600 ${PX}px "Cormorant Garamond", Georgia, "Noto Serif", serif`;
    ctx.font = fuente;
    const w = Math.ceil(ctx.measureText(texto).width) + 8;
    const c = document.createElement("canvas");
    c.width = w; c.height = PX + 12;
    const g = c.getContext("2d");
    g.font = fuente;
    g.textBaseline = "middle";
    g.fillStyle = COLORES[ci];
    g.fillText(texto, 4, c.height / 2);
    s = { c, w, h: c.height };
    sprites.set(k, s);
    return s;
  }

  // ---------- Geometría de la rosa ----------
  // Gerbera: una coronita corta junto al centro y dos coronas de pétalos largos
  const CAPAS = [
    { n: 26, largo: 0.24, ancho: 0.045, cerrado: 0.04, abierto: 1.0, r0: 0.17, y0: 0.04 },
    { n: 22, largo: 0.84, ancho: 0.088, cerrado: 0.07, abierto: 1.36, r0: 0.19, y0: 0.01 },
    { n: 22, largo: 0.8, ancho: 0.088, cerrado: 0.11, abierto: 1.5, r0: 0.2, y0: -0.01 },
  ];
  const DISCO = 0.19;
  const SEPALO = { n: 12, largo: 0.3, ancho: 0.05, cerrado: 1.9, abierto: 2.3, r0: 0.12, y0: -0.05 };

  // Punto de un pétalo: capa, ángulo, u (largo 0..1), v (ancho -1..1), apertura 0..1
  function puntoPetalo(cap, theta, u, v, b, out) {
    const phiBase = cap.cerrado + (cap.abierto - cap.cerrado) * b;
    const curl = -0.35 + 0.55 * b; // cerrada: puntas hacia adentro; abierta: caen un poquito
    const phi = phiBase + curl * u * u * 0.6;
    const sp = Math.sin(phi), cp = Math.cos(phi);
    let radial = cap.r0 + cap.largo * u * sp;
    let y = cap.y0 + cap.largo * u * cp;
    const hw = cap.ancho * Math.pow(Math.sin(Math.PI * (0.04 + 0.92 * u)), 0.35); // pétalo largo tipo tira
    const lat = v * hw * (1 - 0.35 * (1 - b));
    const copa = v * v * hw * 0.35;
    radial -= copa * cp;
    y += copa * sp;
    const ct = Math.cos(theta), st = Math.sin(theta);
    out[0] = radial * ct - lat * st;
    out[1] = y;
    out[2] = radial * st + lat * ct;
  }

  const TALLO_LARGO = 2.3;
  function puntoTallo(t, a, out) {
    out[0] = 0.16 * t * t + 0.035 * Math.cos(a);
    out[1] = -TALLO_LARGO * t;
    out[2] = 0.035 * Math.sin(a);
  }

  // ---------- Partículas ----------
  const N = Math.round(Math.min(2400, Math.max(1500, (W * H) / 140)));
  const P = []; // cada partícula
  let semilla = 11;
  const azar = () => ((semilla = (semilla * 16807) % 2147483647) / 2147483647);

  function frase() {
    const r = azar();
    if (r < 0.06) return -1; // "Te amo, Dianita"
    if (r < 0.1) return 0; // "Te amo"
    return Math.floor(azar() * FRASES.length);
  }

  function inicio(p) {
    // Empiezan regadas por todo el espacio, algunas muy cerca de la cámara
    p.sx = (azar() - 0.5) * 6;
    p.sy = (azar() - 0.5) * 5.5 - 0.3;
    p.sz = -2 + azar() * 5.4;
  }

  // Pétalos
  const areaTotal = CAPAS.reduce((s, c) => s + c.n * c.largo * c.ancho, 0);
  const nPetalos = Math.round(N * 0.62);
  CAPAS.forEach((cap, L) => {
    const cuantos = Math.round((nPetalos * cap.n * cap.largo * cap.ancho) / areaTotal);
    for (let i = 0; i < cuantos; i++) {
      const k = Math.floor(azar() * cap.n);
      const p = {
        tipo: "petalo", cap, theta: ((k + (L === 2 ? 0.5 : 0)) * 2 * Math.PI) / cap.n + (azar() - 0.5) * 0.04,
        u: Math.pow(azar(), 0.7) * 0.97 + 0.02, v: azar() * 2 - 1,
        f: frase(), c: L === 0 ? 0 : (azar() < 0.55 ? 1 : 2),
        tam: 0.045 + azar() * 0.02, t0: 2.6 + L * 0.3 + azar() * 1.4, dur: 1.9,
      };
      if (L > 0 && p.u < 0.25 && azar() < 0.5) p.c = 0; // base de los pétalos más intensa
      if (V.oro && L > 0 && azar() < 0.12) p.c = 4;
      inicio(p);
      P.push(p);
    }
  });
  // Centro de la gerbera: domito dorado con orilla rosa oscuro
  for (let i = 0; i < N * 0.1; i++) {
    const r = DISCO * Math.sqrt(azar()), ph = azar() * Math.PI * 2;
    const p = {
      tipo: "fijo", x: r * Math.cos(ph), y: 0.03 + 0.06 * (1 - (r / DISCO) ** 2), z: r * Math.sin(ph),
      dx: Math.cos(ph), dy: 0, dz: Math.sin(ph), f: frase(), c: r < DISCO * 0.7 ? 4 : 0, tam: 0.032, t0: 3.0 + azar() * 1.2, dur: 1.6,
    };
    inicio(p); P.push(p);
  }
  // Sépalos
  for (let i = 0; i < N * 0.03; i++) {
    const k = Math.floor(azar() * SEPALO.n);
    const p = { tipo: "petalo", cap: SEPALO, theta: (k * 2 * Math.PI) / SEPALO.n + 0.3, u: azar(), v: azar() * 2 - 1, f: frase(), c: 3, tam: 0.045, t0: 2.3 + azar() * 0.6, dur: 1.5 };
    inicio(p); P.push(p);
  }
  // Tallo
  const tmp = [0, 0, 0], tmp2 = [0, 0, 0];
  for (let i = 0; i < N * 0.13; i++) {
    const t = azar(), a = azar() * Math.PI * 2;
    puntoTallo(t, a, tmp); puntoTallo(Math.min(1, t + 0.02), a, tmp2);
    const p = { tipo: "fijo", x: tmp[0], y: tmp[1], z: tmp[2], dx: tmp2[0] - tmp[0], dy: tmp2[1] - tmp[1], dz: tmp2[2] - tmp[2], f: frase(), c: 3, tam: 0.045, t0: 0.9 + (1 - t) * 1.6, dur: 1.4 };
    inicio(p); P.push(p);
  }
  // Hojas
  const HOJAS = [{ t: 0.45, psi: 2.6, largo: 0.75 }, { t: 0.66, psi: -0.4, largo: 0.65 }];
  HOJAS.forEach((h) => {
    puntoTallo(h.t, 0, tmp);
    const bx = tmp[0], by = tmp[1], bz = tmp[2];
    const el = 0.55;
    const dX = Math.cos(el) * Math.cos(h.psi), dY = Math.sin(el), dZ = Math.cos(el) * Math.sin(h.psi);
    const lX = -Math.sin(h.psi), lZ = Math.cos(h.psi);
    for (let i = 0; i < N * 0.07; i++) {
      const u = azar(), v = azar() * 2 - 1;
      const hw = 0.27 * Math.sin(Math.PI * u);
      const px = bx + dX * h.largo * u + lX * v * hw;
      const py = by + dY * h.largo * u - 0.3 * u * u * h.largo;
      const pz = bz + dZ * h.largo * u + lZ * v * hw;
      const p = { tipo: "fijo", x: px, y: py, z: pz, dx: dX, dy: dY - 0.6 * u, dz: dZ, f: frase(), c: 3, tam: 0.042, t0: 1.9 + u * 0.8 + azar() * 0.4, dur: 1.5 };
      inicio(p); P.push(p);
    }
  });

  // Fijamos los sprites antes de empezar
  const T_BLOOM0 = 5.6, T_BLOOM1 = 9.2, T_FINAL = 9.8;
  const total = P.length;
  document.getElementById("t-frases").textContent = total.toLocaleString("es-MX");
  document.getElementById("t-idiomas").textContent = IDIOMAS;

  // ---------- Cámara ----------
  const facil = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.pow(1 - x, 3));
  const suave = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

  let t0 = 0, tFinalMostrado = false;
  const fasesEl = [...document.querySelectorAll("#fases span")];
  const nFrases = document.getElementById("n-frases");
  const nIdiomas = document.getElementById("n-idiomas");
  const final = document.getElementById("final");

  function fase(t) {
    if (t < 2.6) return t < 0.9 ? 0 : 1;
    if (t < T_BLOOM0) return 1;
    if (t < T_FINAL) return 2;
    return 3;
  }

  const pos = [0, 0, 0], pos2 = [0, 0, 0];
  let ultimoContador = -1;

  function cuadro(ms) {
    if (!t0) t0 = ms;
    const t = (ms - t0) / 1000 + (reducido ? 30 : 0);
    const b = suave((t - T_BLOOM0) / (T_BLOOM1 - T_BLOOM0));

    // Cámara: gira lento alrededor de la flor
    const ang = 0.6 + t * 0.22;
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const tilt = 0.28 + 0.42 * b, ct = Math.cos(tilt), stl = Math.sin(tilt);
    const D = 4.7;
    // Al final la flor sube y se achica un poco para dejar espacio al mensaje
    const fin = suave((t - T_FINAL + 0.4) / 1.6);
    const F = Math.min(H * 0.2, W * 0.46) * D * (1 - 0.26 * fin);
    const cx = W / 2, cy = H * (0.44 - 0.1 * fin), yc = -0.55 + 0.15 * b;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#07030a";
    ctx.fillRect(0, 0, lienzo.width, lienzo.height);
    ctx.globalCompositeOperation = "lighter";

    let llegadas = 0;
    const vistos = new Set();

    for (let i = 0; i < total; i++) {
      const p = P[i];
      // Posición final (y su dirección, para orientar el texto)
      let x, y, z, dx, dy, dz;
      if (p.tipo === "petalo") {
        puntoPetalo(p.cap, p.theta, p.u, p.v, b, pos);
        puntoPetalo(p.cap, p.theta, Math.min(1, p.u + 0.04), p.v, b, pos2);
        x = pos[0]; y = pos[1]; z = pos[2];
        dx = pos2[0] - x; dy = pos2[1] - y; dz = pos2[2] - z;
      } else {
        x = p.x; y = p.y; z = p.z; dx = p.dx; dy = p.dy; dz = p.dz;
      }
      const e = facil((t - p.t0) / p.dur);
      if (e >= 1) { llegadas++; vistos.add(p.f < 1 ? 0 : p.f); }
      // Mientras vuela, flota un poquito
      const flota = (1 - e) * 0.15;
      const sx = p.sx + Math.sin(t * 0.7 + i) * flota, sy = p.sy + Math.cos(t * 0.6 + i * 1.3) * flota;
      x = sx + (x - sx) * e; y = sy + (y - sy) * e; z = p.sz + (z - p.sz) * e;

      // Rotar con la cámara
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
      const brillo = Math.max(0.18, Math.min(1, 0.95 - (rz + 0.2) * 0.42));
      ctx.globalAlpha = brillo * (0.5 + 0.5 * e) * (p.tipo === "petalo" ? 0.5 : 0.6);
      const co = Math.cos(a) * escala * DPR, si = Math.sin(a) * escala * DPR;
      ctx.setTransform(co, si, -si, co, px * DPR, py * DPR);
      ctx.drawImage(s.c, -s.w / 2, -s.h / 2);
    }

    // Contadores y fases
    if (llegadas !== ultimoContador) {
      ultimoContador = llegadas;
      nFrases.textContent = llegadas.toLocaleString("es-MX");
      nIdiomas.textContent = Math.min(IDIOMAS, vistos.size);
    }
    const fa = fase(t);
    fasesEl.forEach((el, j) => { el.classList.toggle("activa", j === fa); el.classList.toggle("hecha", j < fa); });

    if (t >= T_FINAL && !tFinalMostrado) {
      tFinalMostrado = true;
      final.classList.add("visible");
      document.getElementById("fases").style.opacity = "0";
    }
    requestAnimationFrame(cuadro);
  }

  function reiniciar() {
    t0 = 0;
    tFinalMostrado = false;
    final.classList.remove("visible");
    document.getElementById("fases").style.opacity = "1";
  }
  document.getElementById("otra-vez").addEventListener("click", reiniciar);

  // Espera la letra (máx. 2 s) y prepara los sprites para que no se trabe
  const fuente = document.fonts && document.fonts.load ? document.fonts.load(`600 ${PX}px "Cormorant Garamond"`) : Promise.resolve();
  Promise.race([fuente, new Promise((r) => setTimeout(r, 2000))]).then(() => {
    P.forEach((p) => sprite(p.f, p.c));
    document.getElementById("cargando").hidden = true;
    requestAnimationFrame(cuadro);
  });
})();
