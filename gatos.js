/* Gatitos dibujados en SVG: naranja, calica gordita y blanco. Los usan el calendario y los ramos. */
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

