/*
 * Ramo de tulipanes del 24 (lo usa flor.js).
 *
 * Todo (pétalos, hojas, papel, moño) son "superficies" 3D: un relleno suave con luz
 * y, encima, renglones de frases que siguen la curva. Se pinta de atrás hacia
 * adelante, así que lo de enfrente tapa lo de atrás como en un ramo de verdad.
 */
function crearTulipanes(opciones) {
  "use strict";
  const { ctx, sprite, azar, cuantasFrases, PX, etiqueta } = opciones;
  const TAU = Math.PI * 2;
  const lim = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const suave = (x) => { x = lim(x); return x * x * (3 - 2 * x); };
  const llega = (x) => { x = lim(x); return 1 - Math.pow(1 - x, 3); };
  const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const mezcla = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const css = (c) => `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;

  // ---------- Medidas del ramo ----------
  const Y_LAZO = -1.22;   // donde aprieta el moño
  const Y_ORILLA = -0.3;  // orilla de arriba del papel
  const Y_PIE = -1.86;    // orilla de abajo del papel
  const R_LAZO = 0.17;
  const ALTO_TOTAL = 3.5, CENTRO_Y = -0.42;

  // ---------- Bolsa de frases: salen todas antes de repetirse ----------
  let bolsa = [];
  function sacar(anchoMax) {
    for (let vuelta = 0; vuelta < 2; vuelta++) {
      for (let i = 0; i < Math.min(bolsa.length, 14); i++) {
        if (sprite(bolsa[i], 1).w <= anchoMax) return bolsa.splice(i, 1)[0];
      }
      const nueva = Array.from({ length: cuantasFrases + 5 }, (_, i) => (i < cuantasFrases ? i : i < cuantasFrases + 3 ? -1 : 0));
      for (let i = nueva.length - 1; i > 0; i--) { const j = Math.floor(azar() * (i + 1)); [nueva[i], nueva[j]] = [nueva[j], nueva[i]]; }
      bolsa = bolsa.concat(nueva);
      if (bolsa.length > 900) bolsa.length = 900;
    }
    return null;
  }

  const palabras = [];
  function palabra(s, u0, u1, v, hv, f, c, t0, dur = 1.5) {
    const p = {
      s, u0, u1, v, hv, f, c, t0, dur, pts: new Float32Array(12), b: -1,
      sx: (azar() - 0.5) * 3.4, sy: (azar() - 0.5) * 5 + CENTRO_Y, sz: -1 + azar() * 2.6, giro: (azar() - 0.5) * 2.4,
    };
    s.palabras.push(p); palabras.push(p);
    return p;
  }

  // Llena una superficie con renglones a lo largo de u.
  // `rango(v, par)` da [inicio, fin] en u para ese renglón.
  function renglones(s, { n, largo, tam, rango, color, t0 }) {
    for (let j = 0; j < n; j++) {
      const v = -1 + (2 * (j + 0.5)) / n;
      const [a, z] = rango(v, j % 2 === 0);
      let u = a + azar() * 0.03;
      while (u < z - 0.05) {
        const f = sacar(((z - u) * largo * PX) / tam);
        if (f === null) break;
        const l = (sprite(f, 1).w * tam) / PX / largo;
        palabra(s, u, u + l, v, 1 / n, f, color(v, u), t0(u));
        u += l + 0.012;
      }
    }
  }

  // ---------- Superficies ----------
  function superficie(o) {
    return Object.assign({
      nu: 8, nv: 1, palabras: [], b: -1, clave: () => 0, orilla: null, vena: null, dorso: 0.25, minDorso: 0.5, luz: 0.5,
      malla: new Float32Array(((o.nu || 8) + 1) * ((o.nv || 1) + 1) * 3),
      vista: new Float32Array(((o.nu || 8) + 1) * ((o.nv || 1) + 1) * 3),
    }, o);
  }

  const tmp = [0, 0, 0], q0 = [0, 0, 0], q1 = [0, 0, 0], q2 = [0, 0, 0], q3 = [0, 0, 0];

  // ---------- Cámara ----------
  let cam = null;
  function ver(x, y, z, o) {
    const rx = x * cam.ca - z * cam.sa, z0 = x * cam.sa + z * cam.ca, y0 = y - CENTRO_Y;
    const ry = y0 * cam.ct - z0 * cam.st, rz = y0 * cam.st + z0 * cam.ct;
    const k = cam.F / (cam.D - rz);
    o[0] = cam.cx + rx * k; o[1] = cam.cy - ry * k; o[2] = rz;
    return k;
  }

  // ---------- Colores de las flores (tinta = letras) ----------
  const VARIEDADES = {
    rosa:   { base: "#fff1c9", medio: "#ffb3cc", punta: "#ff8db3", sombra: "#c93c74", orilla: "#d43a77", tinta: [0, 1], filo: null },
    fresa:  { base: "#ffe3b0", medio: "#ff7da2", punta: "#f2527f", sombra: "#97103f", orilla: "#a80f45", tinta: [12, 0], filo: null },
    crema:  { base: "#eef3c4", medio: "#fff6ee", punta: "#ffd9e4", sombra: "#dd8fab", orilla: "#df7fa2", tinta: [2, 1], filo: "#ffb0ca" },
    lila:   { base: "#f4efd2", medio: "#d9c4ff", punta: "#bb98f5", sombra: "#6f45bd", orilla: "#7a4fcb", tinta: [11, 6], filo: "#f3eaff" },
    durazno:{ base: "#fff0b5", medio: "#ffc9a3", punta: "#ff9f7c", sombra: "#c9562c", orilla: "#d8623a", tinta: [7, 8], filo: "#ffe2c4" },
    sol:    { base: "#e9efb0", medio: "#ffe58c", punta: "#ffcf4f", sombra: "#dc9a1e", orilla: "#c98f17", tinta: [10, 4], filo: null },
  };
  for (const v of Object.values(VARIEDADES)) for (const k of ["base", "medio", "punta", "sombra", "orilla", "filo"]) if (v[k]) v[k] = hex(v[k]);

  // ---------- Tulipanes ----------
  const flores = [];
  function matrizHacia(dx, dy, dz) {
    const L = Math.hypot(dx, dy, dz); dx /= L; dy /= L; dz /= L;
    let kx = dz, kz = -dx; const kl = Math.hypot(kx, kz);
    if (kl < 1e-6) return [1, 0, 0, 0, 1, 0, 0, 0, 1];
    kx /= kl; kz /= kl;
    const c = dy, s = Math.sqrt(1 - dy * dy), t = 1 - c;
    return [c + kx * kx * t, -kz * s, kx * kz * t, kz * s, c, -kx * s, kx * kz * t, kx * s, c + kz * kz * t];
  }

  function puntoPetalo(fl, k, dentro, u, v, o) {
    const b = fl.b;
    const R = (dentro ? 0.3 : 0.335) + 0.05 * b;
    const panza = 0.4;
    let r;
    if (u < panza) r = R * Math.pow(Math.sin((Math.PI / 2) * (u / panza)), 0.7);
    else {
      const s = (u - panza) / (1 - panza);
      const punta = dentro ? 0.2 + 0.62 * b : 0.16 + 0.8 * b;
      r = R * (1 + (punta - 1) * Math.pow(s, 1.7));
      if (!dentro) r += 0.1 * b * s * s * s * s; // la puntita se abre hacia afuera
    }
    const forma = Math.pow(1 - Math.pow(u, 2.7), 0.62);
    const ang = fl.giro + (k * TAU) / 3 + (dentro ? Math.PI / 3 : 0) + v * 1.06 * forma;
    r += 0.012 * Math.cos(v * 9) * (1 - u) * u * 4 + 0.03 * b * v * v * u * u;
    const y = (dentro ? 1.0 : 0.96) * (0.12 * u + 0.88 * Math.pow(u, 1.2)) - 0.03 * v * v * u;
    const e = fl.esc, x = r * Math.cos(ang) * e, z = r * Math.sin(ang) * e, yy = y * e, M = fl.M;
    o[0] = fl.x + M[0] * x + M[1] * yy + M[2] * z;
    o[1] = fl.y + M[3] * x + M[4] * yy + M[5] * z;
    o[2] = fl.z + M[6] * x + M[7] * yy + M[8] * z;
  }

  function tulipan(x, y, z, variedad, esc) {
    const col = VARIEDADES[variedad], j = flores.length;
    const fl = { j, x, y, z, esc, col, b: 0, giro: azar() * TAU, M: matrizHacia(x * 0.62, 1.05, z * 0.62), petalos: [] };
    for (const dentro of [false, true]) for (let k = 0; k < 3; k++) {
      const s = superficie({
        nu: 9, nv: 6, col, clave: () => fl.b, ev: (u, v, o) => puntoPetalo(fl, k, dentro, u, v, o),
        orilla: css(col.orilla), vena: true, t: 3.3 + j * 0.1, filo: col.filo, luz: 0.62,
      });
      renglones(s, {
        n: 13, largo: esc * 1.08, tam: 0.031,
        rango: (v, par) => [dentro ? 0.34 : (par ? 0.19 : 0.27) + 0.07 * v * v, (par ? 0.95 : 0.84) - 0.1 * v * v],
        color: (v) => col.tinta[Math.abs(v) > 0.86 || azar() < 0.66 ? 0 : 1],
        t0: (u) => 2.3 + j * 0.1 + u * 0.7 + azar() * 0.7,
      });
      fl.petalos.push(s);
    }
    flores.push(fl);
  }

  tulipan(0, 0.5, 0, "rosa", 0.66);
  ["fresa", "crema", "lila", "durazno", "crema"].forEach((v, i) => {
    const a = 1.35 + (i * TAU) / 5;
    tulipan(0.43 * Math.cos(a), 0.3 + 0.05 * (i % 2), 0.43 * Math.sin(a), v, 0.63);
  });
  ["rosa", "sol", "fresa", "lila", "rosa", "durazno", "fresa", "crema"].forEach((v, i) => {
    const a = 1.75 + (i * TAU) / 8;
    tulipan(0.82 * Math.cos(a), -0.06 + 0.07 * (i % 2), 0.82 * Math.sin(a), v, 0.6);
  });

  // ---------- Tallos ----------
  const VERDE = hex("#7cc79a"), VERDE_OSC = hex("#2f8a57");
  const tallos = flores.map((fl) => {
    const a = Math.atan2(fl.z, fl.x), r = Math.hypot(fl.x, fl.z);
    const p0 = [-0.16 * r * Math.cos(a) - 0.05 * Math.cos(fl.j * 2.4), -2.08 - 0.06 * (fl.j % 3), -0.16 * r * Math.sin(a) - 0.05 * Math.sin(fl.j * 2.4)];
    const p1 = [0.02 * Math.cos(a), Y_LAZO, 0.02 * Math.sin(a)];
    const p2 = [fl.x - fl.M[1] * 0.3, fl.y - fl.M[4] * 0.3, fl.z - fl.M[7] * 0.3];
    const p3 = [fl.x, fl.y + 0.02, fl.z];
    const ev = (u, v, o) => {
      const m = 1 - u, w0 = m * m * m, w1 = 3 * m * m * u, w2 = 3 * m * u * u, w3 = u * u * u;
      for (let i = 0; i < 3; i++) o[i] = w0 * p0[i] + w1 * p1[i] * 1 + w2 * p2[i] + w3 * p3[i];
      o[0] += v * 0.02 * cam0.ca; o[2] -= v * 0.02 * cam0.sa; // siempre de cara a la cámara
    };
    const s = superficie({ nu: 12, ev, clave: () => cam0.ang, col: { base: VERDE_OSC, medio: VERDE, punta: VERDE, sombra: VERDE_OSC, orilla: VERDE_OSC }, orilla: css(VERDE_OSC), t: 1.3, minDorso: 0 });
    renglones(s, { n: 1, largo: 2.6, tam: 0.032, rango: () => [0.02, 0.97], color: () => 9, t0: (u) => 0.4 + u * 1.3 + azar() * 0.4 });
    return s;
  });

  // ---------- Hojas largas ----------
  const HOJA = { base: hex("#58ad7c"), medio: hex("#8fd3a8"), punta: hex("#b9e6b8"), sombra: hex("#2c7f50"), orilla: hex("#2f8a57") };
  const hojas = [0.15, 1.05, 2.0, 2.75, 3.6, 4.5, 5.45].map((psi, i) => {
    const largo = 1.5 + 0.16 * (i % 3), cp = Math.cos(psi), sp = Math.sin(psi), caida = 0.1 + 0.08 * (i % 2);
    const ev = (u, v, o) => {
      const fuera = 0.06 + 0.62 * Math.pow(u, 1.15) + caida * u * u * u * 1.6;
      const y = -1.05 + largo * (u - caida * 1.5 * u * u * u);
      const an = 0.125 * Math.pow(Math.sin(Math.PI * (0.1 + 0.9 * u)), 0.75);
      const pliegue = 0.45 * an * v * v, tuerce = 0.35 * u * (i % 2 ? 1 : -1);
      const lx = -sp * Math.cos(tuerce) + cp * Math.sin(tuerce) * 0.4, lz = cp * Math.cos(tuerce) + sp * Math.sin(tuerce) * 0.4;
      o[0] = cp * (fuera - pliegue) + lx * v * an; o[1] = y + pliegue * 0.6; o[2] = sp * (fuera - pliegue) + lz * v * an;
    };
    const s = superficie({ nu: 12, nv: 4, ev, col: HOJA, orilla: css(HOJA.orilla), vena: true, t: 2.2, minDorso: 0, luz: 0.6, psi });
    renglones(s, { n: 8, largo: largo * 1.12, tam: 0.031, rango: (v, par) => [par ? 0.3 : 0.38, (par ? 0.96 : 0.86) - 0.12 * v * v], color: () => (azar() < 0.6 ? 9 : 3), t0: (u) => 1.2 + u + azar() * 0.6 });
    return s;
  });

  // ---------- Nubecita (florecitas blancas de relleno) ----------
  const nubes = [];
  for (let i = 0; i < 13; i++) {
    const a = 1.75 + ((i + 0.5) * TAU) / (i % 2 ? 8 : 6.5), r = i % 2 ? 0.8 : 0.4, y = (i % 2 ? 0.3 : 0.92) + azar() * 0.1;
    const x = r * Math.cos(a), z = r * Math.sin(a), ramas = [];
    for (let k = 0; k < 9; k++) ramas.push([x + (azar() - 0.5) * 0.26, y + (azar() - 0.35) * 0.24, z + (azar() - 0.5) * 0.26, 0.017 + azar() * 0.012]);
    nubes.push({ x, y, z, pie: [x * 0.55, y - 0.62, z * 0.55], ramas, t: 5 + azar() * 1.6 });
  }

  // ---------- Papel ----------
  function radioPapel(y) {
    if (y >= Y_LAZO) return R_LAZO + 0.66 * Math.pow((y - Y_LAZO) / (Y_ORILLA - Y_LAZO), 0.92);
    return R_LAZO + 0.17 * Math.pow((Y_LAZO - y) / (Y_LAZO - Y_PIE), 0.8);
  }
  const PAPEL = { base: hex("#f08fb2"), medio: hex("#fbb6cd"), punta: hex("#ffd3e1"), sombra: hex("#cf5d8b"), orilla: hex("#d9638f") };
  const SEDA = { base: hex("#ffe9f0"), medio: hex("#ffffff"), punta: hex("#ffffff"), sombra: hex("#eeb3c8"), orilla: hex("#eaa6bf") };
  const papeles = [];
  function capaPapel(col, n, giro, extra, ondas, conLetras, abajo) {
    for (let i = 0; i < n; i++) {
      const lado = (m) => ({ a: giro + (m * TAU) / n, r: m % 2 ? 0.93 : 1.05 });
      const A = lado(i), B = lado(i + 1);
      const ev = (u, v, o) => {
        const w = (v + 1) / 2, a = A.a + (B.a - A.a) * w, pl = A.r + (B.r - A.r) * w;
        const orilla = (Y_ORILLA + extra) + 0.1 * Math.cos(a * ondas) + 0.045 * (pl - 0.99) / 0.06;
        const y = abajo ? Y_LAZO + (Y_PIE - 0.05 * (pl - 0.99) / 0.06 - Y_LAZO) * u : Y_LAZO + (orilla - Y_LAZO) * u;
        const r = (radioPapel(y) + (abajo ? 0 : extra * 0.12)) * (1 + (pl - 1) * Math.min(1, u * 3)) + (abajo ? 0 : 0.05 * Math.pow(u, 6));
        o[0] = r * Math.cos(a); o[1] = y; o[2] = r * Math.sin(a);
      };
      const s = superficie({ nu: 6, ev, col, orilla: css(col.orilla), t: 1.9 + (abajo ? 0.4 : 0), ang: (A.a + B.a) / 2, papel: true, seda: !conLetras, abajo, minDorso: 0.72, dorso: 0.42, luz: 0.75 });
      if (conLetras) renglones(s, {
        n: abajo ? 2 : 4, largo: abajo ? 0.66 : 1.14, tam: 0.036,
        rango: (v, par) => (abajo ? [0.14, 0.95] : [par ? 0.12 : 0.36, 0.97]),
        color: () => (azar() < 0.55 ? 0 : 1), t0: (u) => 0.9 + u * 0.9 + azar() * 0.6,
      });
      papeles.push(s);
    }
  }
  capaPapel(PAPEL, 26, 0, 0, 5, true, false);
  capaPapel(PAPEL, 18, 0, 0, 5, true, true);
  capaPapel(SEDA, 22, 0.3, 0.13, 7, false, false);

  // ---------- Moño (mira hacia +z) ----------
  const ORO = { base: hex("#d99a1c"), medio: hex("#ffd766"), punta: hex("#ffe9a3"), sombra: hex("#a96f06"), orilla: hex("#a87008") };
  const ORO_ADENTRO = { base: hex("#a86f0a"), medio: hex("#d59a22"), punta: hex("#e8b23a"), sombra: hex("#8a5a04"), orilla: hex("#94620a") };
  const Z_MOÑO = R_LAZO + 0.06;
  const oro = (o, n, largo, tam, rango = () => [0.06, 0.97]) => {
    const s = superficie(Object.assign({ orilla: css(o.col.orilla), t: 4.9, minDorso: 0, dorso: 0.3 }, o));
    if (n) renglones(s, { n, largo, tam, rango, color: () => 10, t0: (u) => 3.9 + u * 0.4 + azar() * 0.7 });
    return s;
  };
  const banda = [];
  for (let i = 0; i < 16; i++) banda.push(oro({
    nu: 2, col: ORO, ang: ((i + 0.5) * TAU) / 16,
    ev: (u, v, o) => { const a = ((i + u) * TAU) / 16, y = Y_LAZO + v * 0.065, r = radioPapel(y) * 1.05 + 0.022; o[0] = r * Math.cos(a); o[1] = y; o[2] = r * Math.sin(a); },
  }, 0));
  // Un listón con letras corriendo por la banda
  const lazos = [], colas = [];
  for (const lado of [-1, 1]) {
    const lazo = (grande, fondo) => (u, v, o) => {
      const a = fondo ? 1 - u * 0.5 : u * 0.5, s = Math.sin(Math.PI * a);
      const an = 0.028 + (grande ? 0.125 : 0.09) * Math.pow(s, 0.85);
      o[0] = lado * (0.03 + (grande ? 0.46 : 0.33) * s);
      o[1] = Y_LAZO + (grande ? 0.13 * s - 0.05 * s * s * s : -0.1 * s) + v * an + 0.012 * Math.sin(u * 7) * v;
      o[2] = Z_MOÑO + (grande ? 0 : 0.03) + 0.1 * Math.cos(Math.PI * a) * Math.pow(s, 0.5) + (fondo ? -0.01 : 0.02);
    };
    lazos.push(oro({ nu: 9, nv: 4, col: ORO_ADENTRO, ev: lazo(true, true) }, 0));
    lazos.push(oro({ nu: 9, nv: 4, col: ORO, ev: lazo(true, false) }, 7, 0.52, 0.034));
    lazos.push(oro({ nu: 9, nv: 4, col: ORO_ADENTRO, ev: lazo(false, true) }, 0));
    lazos.push(oro({ nu: 9, nv: 4, col: ORO, ev: lazo(false, false) }, 5, 0.38, 0.034));
    colas.push(oro({
      nu: 12, nv: 2, col: ORO, cola: true,
      ev: (u, v, o) => {
        const corte = u > 0.88 ? (1 - Math.abs(v)) * 0.09 * ((u - 0.88) / 0.12) : 0; // colita en "V"
        const w = u - corte;
        o[0] = lado * (0.03 + 0.24 * w + 0.045 * Math.sin(w * 6)) + v * (0.035 + 0.035 * w);
        o[1] = Y_LAZO - 0.02 - 0.74 * w; o[2] = Z_MOÑO + 0.05 + 0.06 * Math.sin(w * 7 + lado);
      },
    }, 4, 0.8, 0.032));
  }
  const nudo = oro({
    nu: 4, nv: 4, col: ORO, luz: 0.8,
    ev: (u, v, o) => { const h = 0.062 * (1 - 0.16 * Math.pow(Math.abs(2 * u - 1), 2)); o[0] = -0.062 + 0.124 * u; o[1] = Y_LAZO + v * h; o[2] = Z_MOÑO + 0.1 + 0.05 * Math.sqrt(Math.max(0, 1 - v * v * 0.9)); },
  }, 0);

  // ---------- Brillitos y pétalos que caen ----------
  const brillos = Array.from({ length: 46 }, () => ({
    a: azar() * TAU, r: 0.75 + azar() * 0.75, y: -1.3 + azar() * 2.9, tam: 0.018 + azar() * 0.03, fase: azar() * TAU, t: 6.6 + azar() * 3, oro: azar() < 0.7,
  }));
  const caen = Array.from({ length: 12 }, (_, i) => ({
    x: (azar() - 0.5) * 2.6, z: (azar() - 0.5) * 1.6, vel: 0.1 + azar() * 0.09, fase: azar() * 5, col: ["#ff9dbd", "#ffc3d6", "#d3bcff", "#ffc7a5"][i % 4],
  }));

  // ---------- Pintar ----------
  const cam0 = { ang: 0, ca: 1, sa: 0 };
  let t = 0, volando = [];

  function pintarPalabras(s, b, alfaSup, caraAtras) {
    for (const p of s.palabras) {
      const e = llega((t - p.t0) / p.dur);
      if (e <= 0 && t < p.t0 - 0.6) { volando.push(p, 0); continue; }
      if (e < 1) { volando.push(p, e); continue; }
      if (caraAtras && p.u0 < s.minDorso) continue;
      matrizPalabra(p, s, b);
      ctx.globalAlpha = caraAtras ? 0.5 : 0.92;
      ctx.setTransform(m[0], m[1], m[2], m[3], m[4], m[5]);
      const sp = sprite(p.f, p.c);
      ctx.drawImage(sp.c, sp.x, sp.y, sp.w, sp.h, -sp.w / 2, -sp.h / 2, sp.w, sp.h);
    }
  }

  const m = [1, 0, 0, 1, 0, 0];
  // Matriz que pega la frase sobre la superficie (con su perspectiva)
  function matrizPalabra(p, s, b) {
    const a = p.pts;
    if (p.b !== b) {
      const um = (p.u0 + p.u1) / 2;
      s.ev(p.u0, p.v, tmp); a[0] = tmp[0]; a[1] = tmp[1]; a[2] = tmp[2];
      s.ev(p.u1, p.v, tmp); a[3] = tmp[0]; a[4] = tmp[1]; a[5] = tmp[2];
      s.ev(um, p.v - p.hv, tmp); a[6] = tmp[0]; a[7] = tmp[1]; a[8] = tmp[2];
      s.ev(um, p.v + p.hv, tmp); a[9] = tmp[0]; a[10] = tmp[1]; a[11] = tmp[2];
      p.b = b;
    }
    ver(a[0], a[1], a[2], q0); ver(a[3], a[4], a[5], q1); ver(a[6], a[7], a[8], q2); ver(a[9], a[10], a[11], q3);
    const sp = sprite(p.f, p.c), dpr = cam.DPR;
    let ax = ((q1[0] - q0[0]) / sp.w) * dpr, ay = ((q1[1] - q0[1]) / sp.w) * dpr;
    let bx = ((q3[0] - q2[0]) / PX) * dpr * 1.05, by = ((q3[1] - q2[1]) / PX) * dpr * 1.05;
    if (ax < -Math.abs(ay) * 0.2) { ax = -ax; ay = -ay; }
    if (ax * by - ay * bx < 0) { bx = -bx; by = -by; } // nunca en espejo
    m[0] = ax; m[1] = ay; m[2] = bx; m[3] = by;
    m[4] = ((q2[0] + q3[0]) / 2) * dpr; m[5] = ((q2[1] + q3[1]) / 2) * dpr;
  }

  const n1 = [0, 0, 0];
  function pintar(s) {
    const b = s.clave(), { nu, nv, malla: M, vista: V } = s, ancho = nv + 1;
    if (s.b !== b) {
      let k = 0;
      for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { s.ev(i / nu, -1 + (2 * j) / nv, tmp); M[k++] = tmp[0]; M[k++] = tmp[1]; M[k++] = tmp[2]; }
      s.b = b;
    }
    for (let k = 0; k < M.length; k += 3) { ver(M[k], M[k + 1], M[k + 2], tmp); V[k] = tmp[0]; V[k + 1] = tmp[1]; V[k + 2] = tmp[2]; }
    const alfa = suave((t - s.t) / 1.5);
    const im = Math.round(nu * 0.5);
    const pt = (i, j) => (i * ancho + j) * 3;
    let detras = 0;
    if (alfa > 0.01) {
      ctx.setTransform(cam.DPR, 0, 0, cam.DPR, 0, 0);
      ctx.globalAlpha = alfa;
      ctx.lineJoin = "round";
      const tiras = [];
      for (let j = 0; j < nv; j++) tiras.push([j, V[pt(im, j) + 2] + V[pt(im, j + 1) + 2]]);
      if (nv > 1) tiras.sort((x, y) => x[1] - y[1]);
      for (const [j] of tiras) {
        // Normal de la tira en coordenadas de cámara (y crece hacia abajo en pantalla)
        const A = pt(Math.max(0, im - 1), j), B = pt(Math.min(nu, im + 1), j), C = pt(im, j), E = pt(im, j + 1);
        const k = cam.F / cam.D;
        const ux = V[B] - V[A], uy = V[B + 1] - V[A + 1], uz = (V[B + 2] - V[A + 2]) * k;
        const vx = V[E] - V[C], vy = V[E + 1] - V[C + 1], vz = (V[E + 2] - V[C + 2]) * k;
        n1[0] = uy * vz - uz * vy; n1[1] = uz * vx - ux * vz; n1[2] = ux * vy - uy * vx;
        const L = Math.hypot(n1[0], n1[1], n1[2]) || 1;
        const cara = n1[2] * (s.signo || 1) < 0 ? 1 : -1; // 1 = se ve el lado de afuera
        const g = n1[2] < 0 ? -1 : 1;
        const luz = lim(0.5 + 0.5 * ((n1[0] * g * -0.45 + n1[1] * g * -0.5 + n1[2] * g * 0.74) / L));
        if (cara < 0) detras++;
        let osc = (1 - luz) * s.luz + (cara < 0 ? s.dorso : 0);
        osc = lim(osc, 0, 0.8);
        const c = s.col, filo = s.filo && (j === 0 || j === nv - 1) ? 0.55 : 0;
        const i0 = pt(0, j), i1 = pt(nu, j);
        const gr = ctx.createLinearGradient((V[i0] + V[i0 + 3]) / 2, (V[i0 + 1] + V[i0 + 4]) / 2, (V[i1] + V[i1 + 3]) / 2, (V[i1 + 1] + V[i1 + 4]) / 2);
        const tono = (x, f) => css(mezcla(f ? mezcla(x, s.filo, f) : x, c.sombra, osc));
        gr.addColorStop(0, tono(c.base, 0)); gr.addColorStop(0.42, tono(c.medio, filo * 0.6)); gr.addColorStop(1, tono(c.punta, filo));
        ctx.beginPath();
        for (let i = 0; i <= nu; i++) { const p = pt(i, j); i ? ctx.lineTo(V[p], V[p + 1]) : ctx.moveTo(V[p], V[p + 1]); }
        for (let i = nu; i >= 0; i--) { const p = pt(i, j + 1); ctx.lineTo(V[p], V[p + 1]); }
        ctx.closePath();
        ctx.fillStyle = gr; ctx.fill();
        if (nv > 1) { ctx.strokeStyle = gr; ctx.lineWidth = 0.7; ctx.stroke(); }
      }
    }
    const atras = detras > nv / 2;
    pintarPalabras(s, b, alfa, atras);
    if (alfa > 0.01 && s.orilla) {
      ctx.setTransform(cam.DPR, 0, 0, cam.DPR, 0, 0);
      ctx.strokeStyle = s.orilla;
      ctx.beginPath();
      for (let i = 0; i <= nu; i++) { const p = pt(i, 0); i ? ctx.lineTo(V[p], V[p + 1]) : ctx.moveTo(V[p], V[p + 1]); }
      if (s.papel || s.cola) for (let j = 1; j <= nv; j++) { const p = pt(nu, j); ctx.lineTo(V[p], V[p + 1]); }
      for (let i = nu; i >= 0; i--) { const p = pt(i, nv); ctx.lineTo(V[p], V[p + 1]); }
      ctx.globalAlpha = alfa * (s.papel ? 0.45 : 0.8); ctx.lineWidth = s.papel ? 0.6 : 0.85;
      ctx.stroke();
      if (s.vena && !atras) {
        ctx.beginPath();
        for (let i = 0; i <= nu - 1; i++) { const p = pt(i, nv / 2); i ? ctx.lineTo(V[p], V[p + 1]) : ctx.moveTo(V[p], V[p + 1]); }
        ctx.globalAlpha = alfa * 0.35; ctx.lineWidth = 0.9; ctx.stroke();
      }
    }
  }

  // Pistilo y estambres, se asoman cuando la flor abre
  function pintarCentro(fl) {
    const a = suave((fl.b - 0.25) / 0.5);
    if (a <= 0) return;
    ctx.setTransform(cam.DPR, 0, 0, cam.DPR, 0, 0);
    const M = fl.M, e = fl.esc;
    const punto = (x, y, z, o) => ver(fl.x + (M[0] * x + M[1] * y + M[2] * z) * e, fl.y + (M[3] * x + M[4] * y + M[5] * z) * e, fl.z + (M[6] * x + M[7] * y + M[8] * z) * e, o);
    ctx.globalAlpha = a; ctx.lineCap = "round";
    for (let i = 0; i < 6; i++) {
      const an = fl.giro + (i * TAU) / 6, r = 0.13;
      const k = punto(0, 0.1, 0, q0); punto(r * Math.cos(an), 0.52, r * Math.sin(an), q1); punto(r * 1.1 * Math.cos(an), 0.63, r * 1.1 * Math.sin(an), q2);
      ctx.strokeStyle = "#e8d9a0"; ctx.lineWidth = 0.014 * k * e; ctx.beginPath(); ctx.moveTo(q0[0], q0[1]); ctx.lineTo(q1[0], q1[1]); ctx.stroke();
      ctx.strokeStyle = "#5a2340"; ctx.lineWidth = 0.045 * k * e; ctx.beginPath(); ctx.moveTo(q1[0], q1[1]); ctx.lineTo(q2[0], q2[1]); ctx.stroke();
    }
    const k = punto(0, 0.1, 0, q0); punto(0, 0.6, 0, q1);
    ctx.strokeStyle = "#a9c25a"; ctx.lineWidth = 0.06 * k * e; ctx.beginPath(); ctx.moveTo(q0[0], q0[1]); ctx.lineTo(q1[0], q1[1]); ctx.stroke();
    ctx.lineCap = "butt";
  }

  function pintarFlor(fl) {
    fl.petalos.forEach((s) => { puntoMedio(s); });
    const orden = fl.petalos.slice().sort((a, b) => a.prof - b.prof);
    ver(fl.x + fl.M[1] * 0.3, fl.y + fl.M[4] * 0.3, fl.z + fl.M[7] * 0.3, tmp);
    const medio = tmp[2];
    let centro = false;
    for (const s of orden) {
      if (!centro && s.prof > medio) { pintarCentro(fl); centro = true; }
      pintar(s);
    }
  }
  function puntoMedio(s) { s.ev(0.55, 0, tmp); ver(tmp[0], tmp[1], tmp[2], tmp); s.prof = tmp[2]; }

  function pintarNube(n) {
    const a = suave((t - n.t) / 1.4);
    if (a <= 0) return;
    ctx.setTransform(cam.DPR, 0, 0, cam.DPR, 0, 0);
    ctx.globalAlpha = a;
    ver(n.pie[0], n.pie[1], n.pie[2], q0); ver(n.x, n.y - 0.12, n.z, q1);
    ctx.strokeStyle = "#7fbf97"; ctx.lineWidth = 0.9;
    ctx.beginPath(); ctx.moveTo(q0[0], q0[1]); ctx.lineTo(q1[0], q1[1]);
    for (const r of n.ramas) { ver(r[0], r[1], r[2], q2); ctx.moveTo(q1[0], q1[1]); ctx.lineTo(q2[0], q2[1]); }
    ctx.stroke();
    for (const r of n.ramas) {
      const R = r[3] * ver(r[0], r[1], r[2], q2) * a;
      ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#eda9c1"; ctx.lineWidth = 0.6;
      ctx.beginPath();
      for (let i = 0; i < 5; i++) { const an = (i * TAU) / 5 + r[3] * 90, x = q2[0] + Math.cos(an) * R * 0.62, y = q2[1] + Math.sin(an) * R * 0.62; ctx.moveTo(x + R * 0.55, y); ctx.arc(x, y, R * 0.55, 0, TAU); }
      ctx.stroke(); ctx.fill();
      ctx.fillStyle = "#ffd15c"; ctx.beginPath(); ctx.arc(q2[0], q2[1], R * 0.3, 0, TAU); ctx.fill();
    }
  }

  // Tarjetita con su nombre colgando del moño
  function pintarEtiqueta() {
    const a = suave((t - 5.6) / 1.2);
    if (a <= 0) return;
    const vaiven = 0.09 * Math.sin(t * 1.4), cx = 0.33, cy = Y_LAZO - 0.4, z = Z_MOÑO + 0.13;
    const co = Math.cos(-0.16 + vaiven), si = Math.sin(-0.16 + vaiven), w = 0.23, h = 0.125;
    const P = (x, y, o) => ver(cx + x * co - y * si, cy + x * si + y * co, z, o);
    ctx.setTransform(cam.DPR, 0, 0, cam.DPR, 0, 0);
    ctx.globalAlpha = a;
    P(-w + 0.05, h - 0.02, q0); ver(0.03, Y_LAZO - 0.03, z, q1);
    ctx.strokeStyle = "#b27a10"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(q1[0], q1[1]); ctx.quadraticCurveTo((q0[0] + q1[0]) / 2 - 3, (q0[1] + q1[1]) / 2 + 4, q0[0], q0[1]); ctx.stroke();
    P(0, 0, q0); P(0.1, 0, q1); P(0, -0.1, q2);
    const e = cam.DPR / 40; // 40 px = 0.1 del ramo
    ctx.setTransform((q1[0] - q0[0]) * e, (q1[1] - q0[1]) * e, (q2[0] - q0[0]) * e, (q2[1] - q0[1]) * e, q0[0] * cam.DPR, q0[1] * cam.DPR);
    const X = w * 400, Y = h * 400, c = 24;
    ctx.beginPath(); ctx.moveTo(-X + c, -Y); ctx.lineTo(X, -Y); ctx.lineTo(X, Y); ctx.lineTo(-X, Y); ctx.lineTo(-X, -Y + c); ctx.closePath();
    ctx.fillStyle = "#fffdf9"; ctx.fill(); ctx.strokeStyle = "#d9638f"; ctx.lineWidth = 3; ctx.stroke();
    if (cam.ca <= 0) return; // por atrás la tarjeta va en blanco
    ctx.fillStyle = "#c2185b"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = '600 50px "Dancing Script", cursive'; ctx.fillText(etiqueta, 2, -8, X * 1.75);
    ctx.font = '26px sans-serif'; ctx.fillStyle = "#e0457b"; ctx.fillText("♥", 2, 31);
  }

  function pintarVolando() {
    const dpr = cam.DPR;
    for (let i = 0; i < volando.length; i += 2) {
      const p = volando[i], e = volando[i + 1];
      const f = (1 - e) * 0.12;
      matrizPalabra(p, p.s, p.s.clave());
      const k = ver(p.sx + Math.sin(t * 0.8 + p.giro * 9) * f, p.sy + Math.cos(t * 0.7 + p.giro * 7) * f, p.sz, q0);
      const esc = ((0.05 * k) / PX) * dpr, co = Math.cos(p.giro) * esc, si = Math.sin(p.giro) * esc;
      const g = 1 - e;
      ctx.globalAlpha = (0.2 + 0.68 * e) * lim(t / 0.8);
      ctx.setTransform(co * g + m[0] * e, si * g + m[1] * e, -si * g + m[2] * e, co * g + m[3] * e, q0[0] * dpr * g + m[4] * e, q0[1] * dpr * g + m[5] * e);
      const sp = sprite(p.f, p.c);
      ctx.drawImage(sp.c, sp.x, sp.y, sp.w, sp.h, -sp.w / 2, -sp.h / 2, sp.w, sp.h);
    }
  }

  function pintarBrillos(delante) {
    ctx.setTransform(cam.DPR, 0, 0, cam.DPR, 0, 0);
    for (const b of brillos) {
      const a = suave((t - b.t) / 1.2);
      if (a <= 0) continue;
      const an = b.a + t * 0.05, k = ver(b.r * Math.cos(an), b.y + 0.04 * Math.sin(t + b.fase), b.r * Math.sin(an), q0);
      if (q0[2] > 0 !== delante) continue;
      const tw = Math.pow(Math.sin(t * 1.5 + b.fase), 2), R = b.tam * k * (0.5 + 0.6 * tw);
      ctx.globalAlpha = a * (0.15 + 0.85 * tw);
      ctx.fillStyle = b.oro ? "#e2a51f" : "#ff8fb5";
      ctx.beginPath(); // estrellita de 4 puntas
      for (let i = 0; i < 4; i++) {
        const g = (i * Math.PI) / 2, x = q0[0] + Math.cos(g) * R, y = q0[1] + Math.sin(g) * R;
        i ? ctx.quadraticCurveTo(q0[0], q0[1], x, y) : ctx.moveTo(x, y);
      }
      ctx.quadraticCurveTo(q0[0], q0[1], q0[0] + R, q0[1]); ctx.fill();
    }
    if (delante) return;
    for (const c of caen) {
      const a = suave((t - 7.5 - c.fase * 0.4) / 1.5);
      if (a <= 0) continue;
      const y = 1.5 - (((t + c.fase * 7) * c.vel * 1.6) % 3.6), gi = t * 0.9 + c.fase;
      const k = ver(c.x + 0.14 * Math.sin(t * 0.8 + c.fase), y, c.z - 0.6, q0), R = 0.05 * k;
      ctx.globalAlpha = a * 0.75 * lim((1.5 - y) * 3) * lim((y + 2.1) * 2);
      ctx.fillStyle = c.col;
      ctx.beginPath(); ctx.ellipse(q0[0], q0[1], R, R * (0.25 + 0.4 * Math.abs(Math.sin(gi))), gi * 0.6, 0, TAU); ctx.fill();
    }
  }

  // El moño y los renglones se arman mirando a +z; la orientación de las caras se calibra una vez
  function calibrar() {
    cam = { ca: 1, sa: 0, ct: 1, st: 0, F: 100, D: 5, cx: 0, cy: 0, DPR: 1 };
    const signo = (s, fx, fz) => {
      s.ev(0.5, 0, q0); s.ev(0.55, 0, q1); s.ev(0.5, 0.1, q2);
      const u = [q1[0] - q0[0], q1[1] - q0[1], q1[2] - q0[2]], v = [q2[0] - q0[0], q2[1] - q0[1], q2[2] - q0[2]];
      const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
      // en pantalla la y va al revés, por eso el signo se invierte
      s.signo = n[0] * (q0[0] - fx) + n[2] * (q0[2] - fz) > 0 ? 1 : -1;
    };
    flores.forEach((fl) => fl.petalos.forEach((s) => signo(s, fl.x + fl.M[1] * 0.35, fl.z + fl.M[7] * 0.35)));
    papeles.forEach((s) => signo(s, 0, 0));
    hojas.forEach((s) => signo(s, 0, 0));
    banda.forEach((s) => signo(s, 0, 0));
    [...lazos, ...colas, nudo].forEach((s) => signo(s, 0, -9));
    tallos.forEach((s) => signo(s, 0, -9));
  }
  calibrar();

  function dibujar(tiempo, camara, aperturas) {
    t = tiempo; cam = camara; volando = [];
    cam0.ang = camara.ang; cam0.ca = camara.ca; cam0.sa = camara.sa;
    flores.forEach((fl, j) => { fl.b = aperturas(j); });

    const enfrente = (s) => Math.cos(s.ang) * cam.sa + Math.sin(s.ang) * cam.ca > 0;
    const monoAdelante = cam.ca > 0;
    const moño = () => { lazos.forEach(pintar); colas.forEach(pintar); pintar(nudo); pintarEtiqueta(); };
    const deLado = (lista, frente) => lista.filter((s) => enfrente(s) === frente).forEach(pintar);
    const seda = papeles.filter((s) => s.seda), papel = papeles.filter((s) => !s.seda && !s.abajo), pie = papeles.filter((s) => s.abajo);

    pintarBrillos(false);
    if (!monoAdelante) moño();
    deLado(pie, false); deLado(papel, false); deLado(seda, false); deLado(banda, false);
    tallos.forEach(pintar);

    // Flores, hojas y nubecita, de la más lejana a la más cercana
    const cosas = [];
    const prof = (x, y, z) => { ver(x, y, z, tmp); return tmp[2]; };
    flores.forEach((fl) => cosas.push([prof(fl.x + fl.M[1] * 0.3, fl.y, fl.z + fl.M[7] * 0.3), pintarFlor, fl]));
    hojas.forEach((s) => cosas.push([prof(0.52 * Math.cos(s.psi), -0.1, 0.52 * Math.sin(s.psi)), pintar, s]));
    nubes.forEach((n) => cosas.push([prof(n.x, n.y - 0.2, n.z) - 0.34, pintarNube, n]));
    cosas.sort((a, b) => a[0] - b[0]).forEach(([, fn, x]) => fn(x));

    deLado(seda, true); deLado(papel, true); deLado(pie, true); deLado(banda, true);
    if (monoAdelante) moño();
    pintarVolando();
    pintarBrillos(true);
  }

  return { total: palabras.length, palabras, dibujar, ALTO_TOTAL };
}
