/*
 * Ramos de flores animados.
 *   ramo.html?v=mes    → el del 20 de diciembre (su mes)
 *   ramo.html?v=cumple → el del 24 de diciembre (su cumpleaños)
 * Cada uno se abre a partir de su día (o con &fecha=…&clave=… para probar).
 */
(() => {
  "use strict";

  const params = new URLSearchParams(location.search);
  const CLAVE_PRUEBA = "angelito-7k3q"; // la misma que en app.js
  const prueba = params.get("clave") === CLAVE_PRUEBA && params.get("fecha");
  const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const RAMOS = {
    mes: {
      dia: 20,
      eyebrow: "20 de diciembre · un mes más",
      titulo: "¡Feliz mes, mi amor!",
      texto:
        "Un mes más contigo, y cada mes te amo más que el anterior. 💗\n\n" +
        "Como no puedo darte flores todos los días, te hice este ramo que nunca se marchita… igual que lo que siento por ti. 🌹",
      gato: "naranja",
      papel: ["#ffe3ee", "#f7a1c0"],
      lazo: "rosa",
    },
    cumple: {
      dia: 24,
      eyebrow: "24 de diciembre · tu cumpleaños",
      titulo: "¡Feliz cumpleaños, Dianita!",
      texto:
        "Un ramo lleno de colores para la persona que llena de color mi vida. 🌷\n\n" +
        "Que este nuevo año te traiga tantas cosas bonitas como flores tiene este ramo… y muchísimas más. 🎂💗",
      gato: "calica",
      papel: ["#efe3ff", "#c3a3f0"],
      lazo: "oro",
    },
  };
  const tipo = RAMOS[params.get("v")] ? params.get("v") : "cumple";
  const R = RAMOS[tipo];

  // ---------- ¿Ya se puede abrir? ----------
  function hoy() {
    if (prueba) {
      const [a, m, d] = prueba.split("-").map(Number);
      if (a && m && d) return new Date(a, m - 1, d, 12);
    }
    return new Date();
  }
  const f = hoy();
  const anio = (typeof CONFIG !== "undefined" && CONFIG.anio) || 2026;
  const abierto = f.getFullYear() > anio || (f.getFullYear() === anio && f.getMonth() === 11 && f.getDate() >= R.dia);

  const volverHref = prueba ? `./?fecha=${params.get("fecha")}&clave=${CLAVE_PRUEBA}` : "./";
  document.getElementById("volver").href = volverHref;
  document.getElementById("volver-espera").href = volverHref;

  if (!abierto) {
    document.getElementById("contenido").hidden = true;
    document.getElementById("espera").hidden = false;
    document.getElementById("gato-espera").innerHTML = gatoSVG(R.gato);
    document.getElementById("espera-texto").textContent = `Este ramo florece el ${R.dia} de diciembre. 🌷`;
    return;
  }

  // ---------- Paletas ----------
  const C = {
    rosaRoja: ["#ff7d98", "#b3123f"],
    rosaRosa: ["#ffc8da", "#e0457b"],
    rosaClara: ["#fff3f7", "#f39ab9"],
    rosaCoral: ["#ffd6c2", "#ee6b50"],
    tulRosa: ["#ffd9e7", "#e2568f"],
    tulLila: ["#efe2ff", "#9c74e0"],
    tulCoral: ["#ffe2cc", "#f08452"],
    girasol: ["#fff09e", "#f0a92a"],
    cosmos: ["#fff0f6", "#f27aa8"],
  };
  const HORT = {
    azul: ["#cfe9ff", "#9cc2ff", "#c7b6ff", "#a9d0ff", "#e0d4ff"],
    rosa: ["#ffd6e5", "#ffb3cf", "#f59cc0", "#ead2ff", "#ffc4d8"],
  };

  // Flores: [tipo, x, y, tamaño, color, inclinación]
  const DISENOS = {
    mes: [
      ["tulipan", 150, 150, 24, "tulRosa", -12],
      ["tulipan", 250, 148, 24, "tulCoral", 12],
      ["tulipan", 200, 116, 25, "tulRosa", 0],
      ["tulipan", 98, 212, 22, "tulCoral", -26],
      ["tulipan", 302, 210, 22, "tulRosa", 26],
      ["rosa", 200, 192, 38, "rosaRoja"],
      ["rosa", 140, 226, 33, "rosaRosa"],
      ["rosa", 262, 224, 33, "rosaClara"],
      ["rosa", 170, 282, 31, "rosaRoja"],
      ["rosa", 234, 286, 32, "rosaRosa"],
      ["rosa", 110, 288, 27, "rosaClara"],
      ["rosa", 292, 288, 27, "rosaRoja"],
    ],
    cumple: [
      ["tulipan", 140, 124, 23, "tulRosa", -15],
      ["tulipan", 262, 120, 23, "tulLila", 15],
      ["girasol", 200, 140, 40, "girasol"],
      ["tulipan", 90, 182, 22, "tulCoral", -28],
      ["tulipan", 310, 180, 22, "tulRosa", 28],
      ["hortensia", 130, 198, 40, "azul"],
      ["hortensia", 272, 198, 40, "rosa"],
      ["rosa", 200, 218, 40, "rosaRoja"],
      ["cosmos", 106, 262, 27, "cosmos"],
      ["cosmos", 296, 262, 27, "cosmos"],
      ["rosa", 158, 276, 34, "rosaRosa"],
      ["rosa", 244, 278, 34, "rosaCoral"],
      ["rosa", 200, 300, 28, "rosaClara"],
    ],
  };
  const NUBES = [[118, 168], [282, 166], [172, 146], [230, 146], [80, 250], [322, 248], [200, 252], [136, 312], [266, 314], [76, 210], [326, 208]];

  // ---------- Utilidades ----------
  let semilla = 7;
  const azar = () => ((semilla = (semilla * 16807) % 2147483647) / 2147483647);
  let nGrad = 0;
  let defs = "";
  function radial(claro, oscuro) {
    const id = "rg" + nGrad++;
    defs += `<radialGradient id="${id}" cx="50%" cy="40%" r="65%"><stop offset="0" stop-color="${claro}"/><stop offset="1" stop-color="${oscuro}"/></radialGradient>`;
    return `url(#${id})`;
  }
  function lineal(arriba, abajo) {
    const id = "lg" + nGrad++;
    defs += `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${arriba}"/><stop offset="1" stop-color="${abajo}"/></linearGradient>`;
    return `url(#${id})`;
  }
  const capa = (retraso, contenido) => `<g class="capa" style="animation-delay:${retraso.toFixed(2)}s">${contenido}</g>`;

  // ---------- Dibujos de flores (centradas en 0,0) ----------
  function rosa(r, [claro, oscuro], t) {
    const gOut = radial(claro, oscuro);
    const gIn = radial("#fff", claro);
    let fuera = "", medio = "";
    for (let k = 0; k < 5; k++) {
      fuera += `<ellipse cx="0" cy="${-r * 0.42}" rx="${r * 0.5}" ry="${r * 0.56}" transform="rotate(${k * 72})" fill="${gOut}" stroke="${oscuro}" stroke-opacity=".35"/>`;
      medio += `<ellipse cx="0" cy="${-r * 0.27}" rx="${r * 0.38}" ry="${r * 0.4}" transform="rotate(${k * 72 + 36})" fill="${gOut}" stroke="${oscuro}" stroke-opacity=".3"/>`;
    }
    const centro =
      `<circle r="${r * 0.33}" fill="${gIn}" stroke="${oscuro}" stroke-opacity=".35"/>` +
      `<path d="M${-r * 0.16} ${r * 0.02} a${r * 0.16} ${r * 0.16} 0 1 1 ${r * 0.28} ${-r * 0.06} a${r * 0.1} ${r * 0.1} 0 1 0 ${-r * 0.18} ${r * 0.03}" fill="none" stroke="${oscuro}" stroke-width="1.4" stroke-opacity=".55" stroke-linecap="round"/>`;
    return capa(t + 0.3, fuera) + capa(t + 0.15, medio) + capa(t, centro);
  }

  function tulipan(r, [claro, oscuro], t) {
    const g = lineal(claro, oscuro);
    const g2 = lineal(oscuro, claro);
    const lado = (s) =>
      `<path d="M0 ${r * 0.5} C${s * -r * 0.95} ${r * 0.3} ${s * -r * 0.85} ${-r * 0.6} ${s * -r * 0.38} ${-r * 0.98} C${s * -r * 0.2} ${-r * 0.4} ${s * -r * 0.08} 0 0 ${r * 0.5}Z" fill="${g2}" stroke="${oscuro}" stroke-opacity=".35"/>`;
    const frente = `<path d="M0 ${r * 0.56} C${-r * 0.58} ${r * 0.42} ${-r * 0.5} ${-r * 0.5} 0 ${-r * 0.88} C${r * 0.5} ${-r * 0.5} ${r * 0.58} ${r * 0.42} 0 ${r * 0.56}Z" fill="${g}" stroke="${oscuro}" stroke-opacity=".35"/>
      <path d="M${-r * 0.12} ${-r * 0.45} q${-r * 0.06} ${r * 0.4} ${r * 0.02} ${r * 0.8}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"/>`;
    return capa(t + 0.1, lado(1) + lado(-1)) + capa(t, frente);
  }

  function margarita(r, [claro, oscuro], centroColor, t, n = 14) {
    const g = lineal(claro, oscuro);
    let petalos = "";
    for (let k = 0; k < n; k++) {
      petalos += `<ellipse cx="0" cy="${-r * 0.56}" rx="${r * 0.17}" ry="${r * 0.46}" transform="rotate(${(k * 360) / n})" fill="${g}" stroke="${oscuro}" stroke-opacity=".3"/>`;
    }
    let puntos = "";
    for (let k = 0; k < 9; k++) {
      const a = k * 2.4, d = r * 0.06 * Math.sqrt(k + 1);
      puntos += `<circle cx="${Math.cos(a) * d}" cy="${Math.sin(a) * d}" r="${r * 0.035}" fill="#000" fill-opacity=".25"/>`;
    }
    const centro = `<circle r="${r * 0.3}" fill="${radial("#ffe3a3", centroColor)}" stroke="${centroColor}" stroke-opacity=".6"/>${puntos}`;
    return capa(t, petalos) + capa(t + 0.35, centro);
  }

  function hortensia(r, colores, t) {
    let s = "";
    const total = 17;
    for (let i = 0; i < total; i++) {
      const a = i * 2.39996, d = r * 0.78 * Math.sqrt((i + 0.5) / total);
      const x = Math.cos(a) * d, y = Math.sin(a) * d;
      const c = colores[i % colores.length];
      const p = r * 0.17;
      let fl = "";
      for (let k = 0; k < 4; k++) {
        fl += `<ellipse cx="0" cy="${-p * 0.6}" rx="${p * 0.5}" ry="${p * 0.62}" transform="rotate(${k * 90 + i * 17})" fill="${c}" stroke="#ffffff" stroke-opacity=".5" stroke-width=".8"/>`;
      }
      fl += `<circle r="${p * 0.18}" fill="#fff" fill-opacity=".8"/>`;
      s += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${capa(t + d / r * 0.5, fl)}</g>`;
    }
    return s;
  }

  function dibujarFlor([clase, , , r, color, giro = 0], t) {
    if (clase === "rosa") return { cuerpo: rosa(r, C[color], t), giro };
    if (clase === "tulipan") return { cuerpo: tulipan(r, C[color], t), giro };
    if (clase === "girasol") return { cuerpo: margarita(r, C.girasol, "#7a4a1f", t, 18), giro };
    if (clase === "cosmos") return { cuerpo: margarita(r, C.cosmos, "#e2a12f", t, 8), giro };
    return { cuerpo: hortensia(r, HORT[color], t), giro };
  }

  // ---------- Armar el ramo ----------
  const BASE = { x: 200, y: 470 };
  const VERDE = ["#7cc576", "#3f7d43"];

  function hojaPath(largo) {
    return `M0 0 C${largo * 0.3} ${-largo * 0.22} ${largo * 0.75} ${-largo * 0.2} ${largo} 0 C${largo * 0.75} ${largo * 0.2} ${largo * 0.3} ${largo * 0.22} 0 0Z`;
  }

  function construir() {
    nGrad = 0;
    defs = "";
    semilla = 7;
    const gVerde = lineal(...VERDE);
    const gPapelA = lineal(R.papel[0], R.papel[1]);
    const gPapelF = lineal("#ffffff", R.papel[0]);

    const flores = DISENOS[tipo].slice().sort((a, b) => a[2] - b[2]);

    // Hojas grandes de fondo
    let hojasFondo = "";
    [-150, -128, -104, -76, -52, -30].forEach((ang, i) => {
      const largo = 95 + azar() * 25;
      hojasFondo += `<g transform="translate(${BASE.x} ${BASE.y - 120}) rotate(${ang})"><path class="hoja" style="animation-delay:${(0.7 + i * 0.07).toFixed(2)}s" d="${hojaPath(largo)}" fill="${gVerde}" stroke="#2f6634" stroke-opacity=".4"/></g>`;
    });

    // Tallos y hojitas
    let tallos = "", hojitas = "";
    const retrasos = [];
    flores.forEach((fl, i) => {
      const [, x, y, r] = fl;
      const t0 = 0.5 + i * 0.07;
      retrasos.push(t0);
      const x0 = BASE.x + (x - BASE.x) * 0.08;
      const fy = y + r * 0.45;
      const cx = (x0 + x) / 2 + (x - BASE.x) * 0.25;
      const cy = (BASE.y + fy) / 2;
      const d = `M${x0} ${BASE.y} Q${cx} ${cy} ${x} ${fy}`;
      tallos += `<path class="tallo" data-retraso="${t0}" d="${d}" stroke="#4f8a4b" stroke-width="3.4"/>`;
      if (i % 2 === 0) {
        const t = 0.55;
        const px = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x;
        const py = (1 - t) ** 2 * BASE.y + 2 * (1 - t) * t * cy + t * t * fy;
        const lado = x < BASE.x ? -1 : 1;
        const ang = lado < 0 ? -150 + azar() * 20 : -30 - azar() * 20;
        hojitas += `<g transform="translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${ang.toFixed(0)})"><path class="hoja base" style="animation-delay:${(t0 + 0.8).toFixed(2)}s" d="${hojaPath(26)}" fill="${gVerde}"/></g>`;
      }
    });

    // Nubes (flores blancas chiquitas)
    let nubes = "";
    NUBES.forEach(([x, y], i) => {
      let puntos = "";
      for (let k = 0; k < 6; k++) {
        puntos += `<circle cx="${(azar() - 0.5) * 18}" cy="${(azar() - 0.5) * 14}" r="${2.2 + azar() * 1.6}" fill="#fff" stroke="#f3d7e3" stroke-width=".6"/>`;
      }
      nubes += `<g class="nube" style="animation-delay:${(2.0 + i * 0.08).toFixed(2)}s" transform="translate(${x} ${y})">${puntos}</g>`;
    });

    // Flores
    let cabezas = "";
    flores.forEach((fl, i) => {
      const t = retrasos[i] + 1.0;
      const { cuerpo, giro } = dibujarFlor(fl, 0);
      cabezas += `<g transform="translate(${fl[1]} ${fl[2]}) rotate(${giro})"><g class="flor" style="animation-delay:${t.toFixed(2)}s">${cuerpo.replace(/animation-delay:([\d.]+)s/g, (_, a) => `animation-delay:${(parseFloat(a) + t).toFixed(2)}s`)}</g></g>`;
    });

    // Papel y moño
    const papelAtras = `<path class="papel-atras" d="M92 300 Q200 262 308 300 L234 505 L166 505Z" fill="${gPapelA}" stroke="#ffffff" stroke-opacity=".35"/>`;
    const papelFrente = `<g class="papel-frente">
      <path d="M58 332 Q128 296 200 352 Q272 296 342 332 L238 530 Q200 544 162 530Z" fill="${gPapelF}" stroke="#ffffff" stroke-opacity=".6"/>
      <path d="M200 352 L200 536 M128 322 L176 528 M272 322 L224 528" stroke="${R.papel[1]}" stroke-opacity=".35" stroke-width="1.5" fill="none"/>
    </g>`;
    const colorLazo = R.lazo === "oro" ? ["#fff1c2", "#e0a83f", "#b07a1e"] : ["#ffb3cf", "#f0588f", "#c22f66"];
    const gLazo = lineal(colorLazo[0], colorLazo[1]);
    const lazo = `<g transform="translate(200 452) scale(2.3) translate(-24 -17)"><g class="lazo-ramo">
      <path d="M22 19 L13 36 L18 33.5 L21 37 L24.5 21 Z" fill="${gLazo}" stroke="${colorLazo[2]}" stroke-opacity=".5" stroke-width=".6"/>
      <path d="M26 19 L35 36 L30 33.5 L27 37 L23.5 21 Z" fill="${gLazo}" stroke="${colorLazo[2]}" stroke-opacity=".5" stroke-width=".6"/>
      <path d="M24 17 C14 2 1 5 3.5 15 C5.5 24 16 23 24 17 Z" fill="${gLazo}" stroke="${colorLazo[2]}" stroke-opacity=".5" stroke-width=".6"/>
      <path d="M24 17 C34 2 47 5 44.5 15 C42.5 24 32 23 24 17 Z" fill="${gLazo}" stroke="${colorLazo[2]}" stroke-opacity=".5" stroke-width=".6"/>
      <ellipse cx="11" cy="9" rx="4" ry="1.8" transform="rotate(-25 11 9)" fill="#fff" fill-opacity=".7"/>
      <ellipse cx="24" cy="17.5" rx="5" ry="5.2" fill="${gLazo}" stroke="${colorLazo[2]}" stroke-opacity=".6" stroke-width=".6"/>
    </g></g>`;

    const svg = document.getElementById("ramo");
    svg.classList.remove("listo");
    svg.innerHTML = `<defs>${defs}</defs>${papelAtras}${hojasFondo}${tallos}${hojitas}${nubes}${cabezas}${papelFrente}${lazo}`;

    // Tallos: que crezcan desde abajo
    svg.querySelectorAll(".tallo").forEach((p) => {
      const L = p.getTotalLength();
      p.style.strokeDasharray = L;
      p.style.strokeDashoffset = L;
      p.style.animationDelay = p.dataset.retraso + "s";
    });
  }

  // ---------- Tarjeta y pétalos ----------
  document.getElementById("eyebrow").textContent = R.eyebrow;
  document.getElementById("titulo").textContent = R.titulo;
  document.getElementById("texto").textContent = R.texto;
  document.getElementById("firma").textContent = (typeof CONFIG !== "undefined" && CONFIG.firma) || "";
  document.getElementById("gato-ramo").innerHTML = gatoSVG(R.gato);

  const tarjeta = document.getElementById("tarjeta");
  let tTarjeta, intervalo;

  function petalo() {
    const p = document.createElement("span");
    p.className = "petalo";
    const colores = ["#ffb3cf", "#ff8fb8", "#ffd6e5", "#e0457b", "#fff0f6"];
    p.style.background = colores[Math.floor(Math.random() * colores.length)];
    p.style.left = Math.random() * 100 + "vw";
    p.style.setProperty("--dx", (Math.random() * 120 - 60) + "px");
    p.style.setProperty("--giro", (Math.random() * 720 - 360) + "deg");
    p.style.animationDuration = 6 + Math.random() * 5 + "s";
    p.addEventListener("animationend", () => p.remove());
    document.body.appendChild(p);
  }

  function empezar() {
    clearTimeout(tTarjeta);
    clearInterval(intervalo);
    tarjeta.classList.remove("visible");
    construir();
    const fin = reducido ? 0 : 3700;
    tTarjeta = setTimeout(() => {
      tarjeta.classList.add("visible");
      document.getElementById("ramo").classList.add("listo");
      if (!reducido) {
        for (let i = 0; i < 6; i++) setTimeout(petalo, i * 250);
        intervalo = setInterval(petalo, 700);
      }
    }, fin);
  }

  document.getElementById("otra-vez").addEventListener("click", () => {
    scrollTo({ top: 0, behavior: reducido ? "auto" : "smooth" });
    empezar();
  });

  // Estrellitas del fondo
  const est = document.getElementById("estrellas");
  for (let i = 0; i < 40; i++) {
    const e = document.createElement("i");
    e.style.left = Math.random() * 100 + "%";
    e.style.top = Math.random() * 100 + "%";
    e.style.animationDuration = 1.5 + Math.random() * 3 + "s";
    e.style.animationDelay = -Math.random() * 3 + "s";
    const s = 1.5 + Math.random() * 2;
    e.style.width = e.style.height = s + "px";
    est.appendChild(e);
  }

  empezar();
})();
