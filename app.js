(() => {
  "use strict";

  const ANIO = CONFIG.anio;
  const CLAVE = `adviento-${ANIO}-abiertas`;

  // Orden "revuelto" de las puertas (siempre el mismo). 0 = adorno.
  const ORDEN = [7, 15, 3, 20, 12, 24, 1, 18, 9, 5, 22, 14, 0, 10, 2, 17, 21, 8, 13, 4, 19, 11, 6, 23, 16];

  const params = new URLSearchParams(location.search);

  // ?reset → borra puertas abiertas y vales canjeados en este celular
  const reiniciado = params.has("reset");
  if (reiniciado) {
    localStorage.removeItem(`adviento-${ANIO}-abiertas`);
    localStorage.removeItem(`adviento-${ANIO}-canjeados`);
    history.replaceState(null, "", location.pathname);
  }
  const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ?fecha=2026-12-24&clave=… → simula ese día (para que tú lo pruebes). No guarda nada.
  // Solo funciona con la clave, para que ella no pueda adelantarse con un link de prueba
  const CLAVE_PRUEBA = "angelito-7k3q";
  const fechaSimulada = params.get("clave") === CLAVE_PRUEBA ? params.get("fecha") : null;
  const modoPrueba = Boolean(fechaSimulada);

  function ahora() {
    if (fechaSimulada) {
      const [a, m, d] = fechaSimulada.split("-").map(Number);
      if (a && m && d) return new Date(a, m - 1, d, 12, 0, 0);
    }
    return new Date();
  }

  /** Último día que ya se puede abrir (0 si todavía no es diciembre). */
  function ultimoDiaDisponible(fecha = ahora()) {
    const a = fecha.getFullYear();
    if (a > ANIO) return 24;
    if (a < ANIO || fecha.getMonth() < 11) return 0;
    return Math.min(fecha.getDate(), 24);
  }

  const abiertas = new Set(modoPrueba ? [] : JSON.parse(localStorage.getItem(CLAVE) || "[]"));
  const guardar = () => { if (!modoPrueba) localStorage.setItem(CLAVE, JSON.stringify([...abiertas])); };

  // Vales canjeados: { dia: "2026-12-05T..." }
  const CLAVE_CANJE = `adviento-${ANIO}-canjeados`;
  const canjeados = modoPrueba ? {} : JSON.parse(localStorage.getItem(CLAVE_CANJE) || "{}");
  const guardarCanjes = () => { if (!modoPrueba) localStorage.setItem(CLAVE_CANJE, JSON.stringify(canjeados)); };
  const esVale = (dia) => Boolean(MENSAJES[dia] && MENSAJES[dia].vale);
  const fechaCorta = (iso) => new Date(iso).toLocaleDateString("es-MX", { day: "numeric", month: "short" });

  // ---------- Gatitos ----------
  const TRAZO = 'stroke="#8a4a68" stroke-width="2.2" stroke-linejoin="round"';
  const CREMA = "#fff7f0";
  const GATOS = {
    // Gato naranja con hocico y calcetines blancos
    naranja: { base: "#ffbe7d", orejas: ["#ffbe7d", "#ffbe7d"], patas: [CREMA, CREMA], rayas: "#e8893a", hocico: true },
    // Gatita calica gordita: manchas naranjas y oscuras
    calica: { base: CREMA, orejas: ["#f6a55a", "#5c4848"], patas: ["#f6a55a", CREMA], manchas: true, gordita: true },
    // Gatito blanco, bebé
    blanco: { base: "#fffdfb", orejas: ["#fffdfb", "#fffdfb"], patas: ["#fffdfb", "#fffdfb"], bebe: true },
  };
  let nClip = 0;
  function gatoSVG(tipo = "naranja", gorro = false) {
    const g = GATOS[tipo];
    const rx = g.gordita ? 36 : 33;
    const ry = g.gordita ? 28 : 27;
    const ojoRx = g.bebe ? 4.8 : 4.3;
    const ojoRy = g.bebe ? 6 : 5.3;
    const id = "gc" + nClip++;
    return `<svg class="gato" viewBox="0 -8 100 80" aria-hidden="true">
      <g class="orejas">
        <path d="M20 34 L24 6 L44 22 Z" fill="${g.orejas[0]}" ${TRAZO} />
        <path d="M80 34 L76 6 L56 22 Z" fill="${g.orejas[1]}" ${TRAZO} />
        <path d="M25.5 26 L27 14 L36 22 Z" fill="#ffb3cf" />
        <path d="M74.5 26 L73 14 L64 22 Z" fill="#ffb3cf" />
      </g>
      <ellipse cx="50" cy="40" rx="${rx}" ry="${ry}" fill="${g.base}" />
      ${g.manchas ? `
      <clipPath id="${id}"><ellipse cx="50" cy="40" rx="${rx}" ry="${ry}" /></clipPath>
      <g clip-path="url(#${id})">
        <ellipse cx="27" cy="21" rx="18" ry="13.5" fill="#f6a55a" />
        <ellipse cx="73" cy="19" rx="17" ry="13" fill="#5c4848" />
        <ellipse cx="86" cy="52" rx="9" ry="12" fill="#f6a55a" />
      </g>` : ""}
      ${g.rayas ? `<path d="M44 15.5 l2 7 M50 14 v8 M56 15.5 l-2 7 M18.5 35 l7 2 M81.5 35 l-7 2" stroke="${g.rayas}" stroke-width="2.6" stroke-linecap="round" />` : ""}
      ${g.hocico ? `<ellipse cx="50" cy="51" rx="13.5" ry="9" fill="${CREMA}" />` : ""}
      <ellipse cx="50" cy="40" rx="${rx}" ry="${ry}" fill="none" ${TRAZO} />
      <g class="ojos">
        <ellipse cx="37" cy="40" rx="${ojoRx}" ry="${ojoRy}" fill="#4a2338" />
        <ellipse cx="63" cy="40" rx="${ojoRx}" ry="${ojoRy}" fill="#4a2338" />
        <circle cx="38.6" cy="37.8" r="1.7" fill="#fff" />
        <circle cx="64.6" cy="37.8" r="1.7" fill="#fff" />
      </g>
      <ellipse cx="${g.gordita ? 26 : 28}" cy="49" rx="5.5" ry="3.2" fill="#ff8fb8" opacity=".5" />
      <ellipse cx="${g.gordita ? 74 : 72}" cy="49" rx="5.5" ry="3.2" fill="#ff8fb8" opacity=".5" />
      <path d="M46.5 45.5 h7 l-3.5 3.5 z" fill="#f27aa8" stroke="#f27aa8" stroke-linejoin="round" />
      <path d="M50 49 q-3 4.5 -7 1.5 M50 49 q3 4.5 7 1.5" fill="none" stroke="#8a4a68" stroke-width="1.6" stroke-linecap="round" />
      <path d="M13 43 l13 2.5 M12 51 l14 -1.5 M87 43 l-13 2.5 M88 51 l-14 -1.5" stroke="#8a4a68" stroke-width="1.2" stroke-linecap="round" opacity=".55" />
      ${gorro ? `
      <path d="M25 27 C30 8 58 -2 84 4 C74 8 72 14 74 21 Z" fill="#e0457b" ${TRAZO} />
      <path d="M24 27 Q50 11 75 20" fill="none" stroke="#fff" stroke-width="7.5" stroke-linecap="round" />
      <circle cx="85" cy="4" r="5.5" fill="#fff" stroke="#e9c3d3" />` : ""}
      <ellipse cx="31" cy="66" rx="${g.gordita ? 12 : 11}" ry="6.5" fill="${g.patas[0]}" ${TRAZO} />
      <ellipse cx="69" cy="66" rx="${g.gordita ? 12 : 11}" ry="6.5" fill="${g.patas[1]}" ${TRAZO} />
      <path d="M27.5 62.5 v4 M34.5 62.5 v4 M65.5 62.5 v4 M72.5 62.5 v4" stroke="#8a4a68" stroke-width="1.3" stroke-linecap="round" />
    </svg>`;
  }

  // Gatito asomado arriba de las puertas, y otro en cada mensaje
  const gatoPortada = document.createElement("button");
  gatoPortada.className = "gato-asomado";
  gatoPortada.setAttribute("aria-label", "Gatito");
  gatoPortada.innerHTML = gatoSVG("naranja");
  const miaus = ["Miau 💗", "Miau miau 🐾", "Prrrr… 😽", "¡Miau! Te quiere mucho 💗"];
  let nMiau = 0;
  gatoPortada.addEventListener("click", () => {
    avisar(miaus[nMiau++ % miaus.length]);
    gatoPortada.classList.remove("brinco");
    void gatoPortada.offsetWidth;
    gatoPortada.classList.add("brinco");
  });
  document.getElementById("sorpresa").insertAdjacentHTML("afterbegin", `<span class="gato-modal"></span>`);
  const TURNO_GATOS = ["calica", "naranja", "blanco"];

  // ---------- Portada ----------
  document.getElementById("anio").textContent = ANIO;
  document.getElementById("nombre").textContent = CONFIG.nombre;

  // ---------- Puertas ----------
  const rejilla = document.getElementById("rejilla");
  const puertas = {};

  rejilla.appendChild(gatoPortada);
  ORDEN.forEach((dia) => {
    if (dia === 0) {
      const adorno = document.createElement("div");
      adorno.className = "puerta adorno";
      adorno.setAttribute("aria-hidden", "true");
      adorno.innerHTML = `<span class="interior">${gatoSVG("blanco", true)}</span>`;
      rejilla.appendChild(adorno);
      return;
    }
    const b = document.createElement("button");
    b.className = "puerta" + (dia === 24 ? " grande" : "");
    b.dataset.dia = dia;
    const m = MENSAJES[dia] || {};
    const relleno = m.imagen
      ? `<img src="${m.imagen}" alt="" loading="lazy" />`
      : (dia === 24 ? "🎂" : "🎁");
    b.innerHTML = `
      <span class="interior${m.imagen ? " con-imagen" : ""}">${relleno}<span class="marca-canje" aria-hidden="true"></span></span>
      <span class="tapa">
        <span class="banda" aria-hidden="true"></span>
        ${dia === 24 ? '<span class="destellos" aria-hidden="true"><i>✦</i><i>✦</i><i>✦</i><i>✦</i><i>✦</i></span>' : ""}
        <svg class="mono" aria-hidden="true"><use href="#${dia === 24 ? "mono-oro" : "mono-rosa"}" /></svg>
        <span class="num">${dia}</span>
        ${dia === 24 ? '<span class="sub">Tu cumple</span>' : ""}
      </span>`;
    b.addEventListener("click", () => tocar(dia));
    rejilla.appendChild(b);
    puertas[dia] = b;
  });

  function pintarEstados() {
    const limite = ultimoDiaDisponible();
    for (let dia = 1; dia <= 24; dia++) {
      const b = puertas[dia];
      const abierta = abiertas.has(dia);
      const disponible = dia <= limite;
      b.classList.toggle("abierta", abierta);
      b.classList.toggle("disponible", disponible && !abierta);
      b.classList.toggle("bloqueada", !disponible);
      b.classList.toggle("canjeada", Boolean(canjeados[dia]));
      b.setAttribute(
        "aria-label",
        `Día ${dia}` + (abierta ? ", abierta" : disponible ? ", lista para abrir" : ", todavía cerrada")
      );
    }
    pintarBotonVales();
  }

  function tocar(dia) {
    const limite = ultimoDiaDisponible();
    if (dia > limite) {
      const faltan = diasHasta(dia);
      const frases = [
        "¡Ey! Nada de hacer trampa 😜",
        "Miau… esta todavía no 🐾",
        "Paciencia, mi amor… 🤫",
        "El gatito dice que todavía no 😼",
      ];
      const frase = frases[dia % frases.length];
      avisar(`${frase} ${faltan === 1 ? "Se abre mañana." : `Faltan ${faltan} días.`}`);
      sacudir(puertas[dia]);
      return;
    }

    const yaAbierta = abiertas.has(dia);
    abiertas.add(dia);
    guardar();
    if (yaAbierta || reducido) {
      pintarEstados();
      mostrar(dia);
      return;
    }
    // Desenvolver: primero sale volando el moño, luego se abre la puerta
    const b = puertas[dia];
    b.classList.add("desenvolviendo");
    if (navigator.vibrate) navigator.vibrate(15);
    setTimeout(() => {
      b.classList.remove("desenvolviendo");
      pintarEstados();
      estallido(b, dia === 24 ? 26 : 14);
    }, 320);
    setTimeout(() => mostrar(dia), 320 + 600);
  }

  /** Corazoncitos y destellos que salen de la puerta al abrirla. */
  function estallido(el, n) {
    if (!el.animate) return;
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const formas = ["♥", "✦", "🐾", "♥", "•"];
    const colores = ["#e0457b", "#ff8fb8", "#f3c25f", "#ffffff", "#c9a7ff"];
    for (let i = 0; i < n; i++) {
      const p = document.createElement("span");
      p.className = "particula";
      p.textContent = formas[i % formas.length];
      p.style.left = cx + "px";
      p.style.top = cy + "px";
      p.style.color = colores[i % colores.length];
      p.style.fontSize = 10 + Math.random() * 10 + "px";
      document.body.appendChild(p);
      const ang = (i / n) * Math.PI * 2 + Math.random() * 0.5;
      const dist = r.width * (0.55 + Math.random() * 0.5);
      p.animate(
        [
          { transform: "translate(-50%, -50%) scale(0.4)", opacity: 1 },
          { transform: `translate(calc(-50% + ${Math.cos(ang) * dist}px), calc(-50% + ${Math.sin(ang) * dist}px)) scale(1) rotate(${Math.random() * 90 - 45}deg)`, opacity: 0 },
        ],
        { duration: 700 + Math.random() * 300, easing: "cubic-bezier(.2,.8,.3,1)" }
      ).onfinish = () => p.remove();
    }
  }

  function diasHasta(dia) {
    const hoy = ahora();
    const inicio = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
    const objetivo = new Date(ANIO, 11, dia);
    return Math.round((objetivo - inicio) / 86400000);
  }

  function sacudir(el) {
    if (reducido || !el.animate) return;
    el.animate(
      [{ transform: "translateX(0)" }, { transform: "translateX(-5px)" }, { transform: "translateX(5px)" }, { transform: "translateX(0)" }],
      { duration: 280, iterations: 2 }
    );
  }

  // ---------- Modal ----------
  const dlg = document.getElementById("sorpresa");
  const $ = (id) => document.getElementById(id);

  function mostrar(dia) {
    const m = MENSAJES[dia] || { titulo: `Día ${dia}`, texto: "" };
    $("s-dia").textContent = dia === 24 ? "24 de diciembre · tu cumpleaños" : `${dia} de diciembre`;
    $("s-titulo").textContent = m.titulo || "";
    $("s-texto").textContent = m.texto || "";
    $("s-firma").textContent = CONFIG.firma || "";

    const img = $("s-foto");
    if (m.foto) { img.src = m.foto; img.style.objectPosition = m.posicionFoto || ""; img.hidden = false; } else { img.removeAttribute("src"); img.hidden = true; }

    const a = $("s-enlace");
    if (m.enlace) { a.href = m.enlace; a.textContent = m.textoEnlace || "Abrir"; a.hidden = false; } else { a.hidden = true; }

    const ilus = $("s-ilus");
    if (m.imagen) { ilus.src = m.imagen; ilus.hidden = false; } else { ilus.removeAttribute("src"); ilus.hidden = true; }

    diaActual = dia;
    const vale = esVale(dia);
    $("s-talon").hidden = !vale;
    if (vale) {
      $("s-folio").textContent = "Nº " + String(dia).padStart(2, "0");
      pintarTalon();
    }

    dlg.querySelector(".gato-modal").innerHTML = gatoSVG(TURNO_GATOS[dia % 3]);
    dlg.classList.toggle("cumple", dia === 24);
    dlg.classList.toggle("cupon", vale);
    if (!dlg.open) dlg.showModal();
    dlg.querySelector("article").scrollTop = 0;

    if (dia === 24) confeti(140);
  }

  // ---------- Canjear ----------
  let diaActual = 0;
  let confirmando = false;
  let tConfirma;
  const btnCanjear = $("s-canjear");

  function pintarTalon() {
    const fecha = canjeados[diaActual];
    confirmando = false;
    clearTimeout(tConfirma);
    btnCanjear.hidden = Boolean(fecha);
    btnCanjear.textContent = "Canjear";
    btnCanjear.classList.remove("confirmar");
    $("s-sello").hidden = !fecha;
    $("s-talon").classList.toggle("usado", Boolean(fecha));
    $("s-nota").textContent = fecha
      ? "Este vale ya lo cobraste. ¡Espero que lo hayas disfrutado! 💗"
      : "Cuando lo quieras usar, toca Canjear y enséñame la pantalla.";
    if (fecha) $("s-sello-fecha").textContent = fechaCorta(fecha);
  }

  btnCanjear.addEventListener("click", () => {
    if (!confirmando) {
      confirmando = true;
      btnCanjear.textContent = "¿Lo usamos ya? Toca otra vez";
      btnCanjear.classList.add("confirmar");
      tConfirma = setTimeout(pintarTalon, 4000);
      return;
    }
    canjeados[diaActual] = new Date().toISOString();
    guardarCanjes();
    pintarTalon();
    pintarEstados();
    const sello = $("s-sello");
    sello.classList.remove("golpe");
    void sello.offsetWidth;
    sello.classList.add("golpe");
    if (navigator.vibrate) navigator.vibrate(40);
    avisar("¡Canjeado! Enséñame la pantalla 💗");
    if (!dlgVales.open) return;
    pintarListaVales();
  });

  // ---------- Mis vales ----------
  const dlgVales = $("vales");
  const btnVales = $("mis-vales");

  function valesAbiertos() {
    return [...abiertas].filter(esVale).sort((a, b) => a - b);
  }

  function pintarBotonVales() {
    const lista = valesAbiertos();
    btnVales.hidden = lista.length === 0;
    const usados = lista.filter((d) => canjeados[d]).length;
    const libres = lista.length - usados;
    btnVales.innerHTML = `<span class="icono-ticket" aria-hidden="true"></span> Mis vales · ${libres} ${libres === 1 ? "disponible" : "disponibles"}`;
  }

  function pintarListaVales() {
    const ul = $("lista-vales");
    ul.innerHTML = "";
    valesAbiertos().forEach((dia) => {
      const m = MENSAJES[dia];
      const li = document.createElement("li");
      const b = document.createElement("button");
      b.className = "fila-vale" + (canjeados[dia] ? " usado" : "");
      b.innerHTML = `
        <span class="mini">${m.imagen ? `<img src="${m.imagen}" alt="" />` : "🎁"}</span>
        <span class="info"><strong></strong><small></small></span>
        <span class="estado">${canjeados[dia] ? "Canjeado" : "Disponible"}</span>`;
      b.querySelector("strong").textContent = m.titulo;
      b.querySelector("small").textContent = canjeados[dia]
        ? `Nº ${String(dia).padStart(2, "0")} · usado el ${fechaCorta(canjeados[dia])}`
        : `Nº ${String(dia).padStart(2, "0")} · del ${dia} de diciembre`;
      b.addEventListener("click", () => { dlgVales.close(); mostrar(dia); });
      li.appendChild(b);
      ul.appendChild(li);
    });
    const total = Object.keys(MENSAJES).filter(esVale).length;
    const faltan = total - valesAbiertos().length;
    $("vales-pendientes").textContent = faltan > 0
      ? `Y todavía hay ${faltan} ${faltan === 1 ? "vale escondido" : "vales escondidos"} detrás de las puertas… 👀`
      : "¡Ya descubriste todos tus vales!";
  }

  btnVales.addEventListener("click", () => { pintarListaVales(); dlgVales.showModal(); });
  $("cerrar-vales").addEventListener("click", () => dlgVales.close());
  dlgVales.addEventListener("click", (e) => { if (e.target === dlgVales) dlgVales.close(); });

  $("cerrar").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });

  // ---------- Avisos ----------
  let tToast;
  function avisar(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("visible");
    clearTimeout(tToast);
    tToast = setTimeout(() => t.classList.remove("visible"), 2600);
  }

  // ---------- Contador ----------
  function actualizarContador() {
    const el = $("contador");
    const hoy = ahora();
    const limite = ultimoDiaDisponible(hoy);

    if (limite === 0) {
      const dias = diasHasta(1);
      el.textContent = dias > 0 ? `Empieza en ${dias} ${dias === 1 ? "día" : "días"} ✨` : "";
    } else if (limite >= 24) {
      el.textContent = "¡Feliz cumpleaños y feliz Navidad! 🎂🎄";
    } else if (modoPrueba) {
      el.textContent = `Modo prueba · simulando el ${hoy.getDate()} de diciembre`;
    } else {
      const manana = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + 1);
      let s = Math.max(0, Math.floor((manana - hoy) / 1000));
      const h = String(Math.floor(s / 3600)).padStart(2, "0");
      const mnt = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
      const sg = String(s % 60).padStart(2, "0");
      const prox = limite + 1;
      el.innerHTML =
        `<span class="c-txt">${prox === 24 ? "Tu cumple" : `Puerta ${prox}`} en</span>` +
        `<span class="c-dig">${h}</span><b>:</b><span class="c-dig">${mnt}</span><b>:</b><span class="c-dig">${sg}</span>`;
    }

    // Si cambió el día con la página abierta, actualiza las puertas
    if (limite !== actualizarContador.ultimo) {
      actualizarContador.ultimo = limite;
      pintarEstados();
    }
  }
  actualizarContador();
  setInterval(actualizarContador, 1000);
  if (reiniciado) avisar("Calendario reiniciado ✨ Todo como nuevo");

  // ---------- Confeti ----------
  function confeti(n) {
    if (reducido) return;
    const colores = ["#ff8fb8", "#e0457b", "#ffd1e1", "#ffffff", "#f6c26b", "#c9a7ff"];
    setTimeout(() => {
      for (let i = 0; i < n; i++) {
        const c = document.createElement("span");
        c.className = "confeti";
        c.style.left = Math.random() * 100 + "vw";
        c.style.background = colores[i % colores.length];
        c.style.animationDuration = 2.4 + Math.random() * 2.4 + "s";
        c.style.animationDelay = Math.random() * 0.8 + "s";
        c.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
        c.addEventListener("animationend", () => c.remove());
        // Dentro del <dialog> para que quede por encima del fondo oscuro
        dlg.appendChild(c);
      }
    }, 450);
  }

  // ---------- Luces de fondo (bokeh) ----------
  const luces = $("luces");
  const tonos = ["#fff6d8", "#ffd98a", "#ffffff", "#ffb3cf", "#e3c9ff"];
  for (let i = 0; i < 18; i++) {
    const l = document.createElement("span");
    const t = 6 + Math.random() * 26;
    l.style.width = l.style.height = t + "px";
    l.style.left = Math.random() * 100 + "%";
    l.style.top = Math.random() * 100 + "%";
    l.style.setProperty("--c", tonos[i % tonos.length]);
    l.style.animationDuration = 3 + Math.random() * 5 + "s";
    l.style.animationDelay = -Math.random() * 6 + "s";
    luces.appendChild(l);
  }

  // ---------- Nieve ----------
  const cv = $("nieve");
  const ctx = cv.getContext("2d");
  let copos = [];
  function medir() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = innerWidth * dpr;
    cv.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cuantos = Math.round(Math.min(70, innerWidth / 7));
    copos = Array.from({ length: cuantos }, () => ({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      r: 0.8 + Math.random() * 2.2,
      v: 0.25 + Math.random() * 0.7,
      d: Math.random() * Math.PI * 2,
      corazon: Math.random() < 0.28,
    }));
  }
  function dibujar(c) {
    ctx.beginPath();
    if (c.corazon) {
      const s = c.r * 1.9;
      ctx.fillStyle = "rgba(255,150,190,0.85)";
      ctx.moveTo(c.x, c.y + s * 0.35);
      ctx.bezierCurveTo(c.x - s * 1.1, c.y - s * 0.35, c.x - s * 0.45, c.y - s * 1.05, c.x, c.y - s * 0.4);
      ctx.bezierCurveTo(c.x + s * 0.45, c.y - s * 1.05, c.x + s * 1.1, c.y - s * 0.35, c.x, c.y + s * 0.35);
    } else {
      ctx.fillStyle = "rgba(255,255,255,0.9)";
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    }
    ctx.fill();
  }
  function nevar() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (const c of copos) {
      c.y += c.v;
      c.d += 0.01;
      c.x += Math.sin(c.d) * 0.3;
      if (c.y > innerHeight + 5) { c.y = -5; c.x = Math.random() * innerWidth; }
      dibujar(c);
    }
    requestAnimationFrame(nevar);
  }
  medir();
  addEventListener("resize", medir);
  if (!reducido) nevar();
  else { // Nieve quieta
    copos.forEach(dibujar);
  }
})();
