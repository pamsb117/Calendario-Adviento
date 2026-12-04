(() => {
  "use strict";

  const ANIO = CONFIG.anio;
  const CLAVE = `adviento-${ANIO}-abiertas`;

  // Orden "revuelto" de las puertas (siempre el mismo). 0 = adorno.
  const ORDEN = [7, 15, 3, 20, 12, 24, 1, 18, 9, 5, 22, 14, 0, 10, 2, 17, 21, 8, 13, 4, 19, 11, 6, 23, 16];

  const params = new URLSearchParams(location.search);
  const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ?fecha=2026-12-24 → simula ese día (para que tú lo pruebes). No guarda nada.
  const fechaSimulada = params.get("fecha");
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

  // ---------- Portada ----------
  document.getElementById("anio").textContent = ANIO;
  document.getElementById("nombre").textContent = CONFIG.nombre;

  // ---------- Puertas ----------
  const rejilla = document.getElementById("rejilla");
  const puertas = {};

  ORDEN.forEach((dia) => {
    if (dia === 0) {
      const adorno = document.createElement("div");
      adorno.className = "puerta adorno";
      adorno.setAttribute("aria-hidden", "true");
      adorno.innerHTML = `<span class="interior">🎄</span>`;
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
        "Paciencia, mi amor… 🤫",
        "Esta todavía no 🙈",
      ];
      const frase = frases[dia % frases.length];
      avisar(`${frase} ${faltan === 1 ? "Se abre mañana." : `Faltan ${faltan} días.`}`);
      sacudir(puertas[dia]);
      return;
    }

    const yaAbierta = abiertas.has(dia);
    abiertas.add(dia);
    guardar();
    pintarEstados();
    // Deja ver la animación de la puerta antes de mostrar el mensaje
    setTimeout(() => mostrar(dia), yaAbierta || reducido ? 0 : 550);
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
      el.textContent = `${prox === 24 ? "Tu cumple" : `Puerta ${prox}`} en ${h}:${mnt}:${sg}`;
    }

    // Si cambió el día con la página abierta, actualiza las puertas
    if (limite !== actualizarContador.ultimo) {
      actualizarContador.ultimo = limite;
      pintarEstados();
    }
  }
  actualizarContador();
  setInterval(actualizarContador, 1000);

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
    }));
  }
  function nevar() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    for (const c of copos) {
      c.y += c.v;
      c.d += 0.01;
      c.x += Math.sin(c.d) * 0.3;
      if (c.y > innerHeight + 5) { c.y = -5; c.x = Math.random() * innerWidth; }
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(nevar);
  }
  medir();
  addEventListener("resize", medir);
  if (!reducido) nevar();
  else { // Nieve quieta
    ctx.fillStyle = "rgba(255,255,255,0.5)";
    copos.forEach((c) => { ctx.beginPath(); ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2); ctx.fill(); });
  }
})();
