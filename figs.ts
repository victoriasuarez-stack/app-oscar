// Ilustraciones SVG line-art por ejercicio (devuelven markup como string).
// Portado del prototipo: figura azul marino, equipo teal, flecha naranja.

const W = "#0f172a";
const T = "#0f766e";
const O = "#ea580c";
const G = "#94a3b8";

function wrap(inner: string): string {
  return `<svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg">
    <rect width="240" height="180" fill="#f8fafc"/>
    <line x1="20" y1="158" x2="220" y2="158" stroke="${G}" stroke-width="2"/>
    <g fill="none" stroke="${W}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">${inner}</g></svg>`;
}
const head = (x: number, y: number, r = 14) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${W}" stroke="none"/>`;
const bar = (x1: number, y1: number, x2: number, y2: number) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${T}" stroke-width="7"/>`;
const plate = (x: number, y: number) => `<rect x="${x - 5}" y="${y - 16}" width="10" height="32" rx="3" fill="${T}" stroke="none"/>`;
const arrow = (x1: number, y1: number, x2: number, y2: number) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const s = 9;
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${O}" stroke-width="4"/><path d="M${x2},${y2} L${x2 - s * Math.cos(a - 0.5)},${y2 - s * Math.sin(a - 0.5)} M${x2},${y2} L${x2 - s * Math.cos(a + 0.5)},${y2 - s * Math.sin(a + 0.5)}" stroke="${O}" stroke-width="4"/>`;
};
const db = (x: number, y: number) => `<g stroke="none" fill="${T}"><rect x="${x - 3}" y="${y - 9}" width="6" height="18" rx="2"/><circle cx="${x}" cy="${y - 12}" r="5"/><circle cx="${x}" cy="${y + 12}" r="5"/></g>`;
const bench = (x: number, y: number, w = 70) => `<rect x="${x}" y="${y}" width="${w}" height="9" rx="3" fill="${G}" stroke="none"/><line x1="${x + 8}" y1="${y + 9}" x2="${x + 8}" y2="${y + 30}" stroke="${G}" stroke-width="5"/><line x1="${x + w - 8}" y1="${y + 9}" x2="${x + w - 8}" y2="${y + 30}" stroke="${G}" stroke-width="5"/>`;

const FIG: Record<string, string> = {
  generic: wrap(`${head(120, 40)}<path d="M120,54 L120,100 M120,68 L100,90 M120,68 L140,90 M120,100 L105,140 M120,100 L135,140"/>`),
  smith_squat: wrap(`
    <line x1="60" y1="20" x2="60" y2="158" stroke="${G}" stroke-width="3"/><line x1="180" y1="20" x2="180" y2="158" stroke="${G}" stroke-width="3"/>
    ${head(120, 52)} <path d="M120,66 L120,108 M120,108 L98,128 L98,156 M120,108 L142,128 L142,156"/>
    <path d="M120,78 L96,82 M120,78 L144,82"/>
    ${bar(70, 72, 170, 72)}${plate(70, 72)}${plate(170, 72)}
    ${arrow(196, 120, 196, 84)}`),
  bulgarian: wrap(`
    ${bench(150, 120, 60)}
    ${head(96, 48)}<path d="M96,62 L96,104 M96,104 L78,128 L78,156 M96,104 L120,120 L150,124"/>
    ${db(72, 108)}${db(120, 108)}
    ${arrow(40, 108, 40, 140)}`),
  stepup: wrap(`
    <rect x="120" y="118" width="80" height="40" rx="4" fill="${G}" stroke="none"/>
    ${head(108, 50)}<path d="M108,64 L108,106 M108,106 L132,116 M108,106 L96,140 L96,156"/>
    ${db(86, 110)}${db(130, 110)}
    ${arrow(150, 120, 150, 90)}`),
  calf: wrap(`
    ${head(120, 48)}<path d="M120,62 L120,118 M120,80 L100,100 M120,80 L140,100 M120,118 L108,150 M120,118 L132,150"/>
    <path d="M104,150 L100,142 M132,150 L128,142"/>
    ${db(96, 90)}${db(144, 90)}
    ${arrow(170, 120, 170, 96)}`),
  plank: wrap(`
    ${head(60, 108)}<path d="M74,110 L170,128 M170,128 L188,150 M90,116 L78,150"/>
    <line x1="78" y1="150" x2="78" y2="150"/>
    ${arrow(120, 95, 120, 118)}<text x="120" y="88" fill="${O}" font-size="14" font-weight="bold" text-anchor="middle" stroke="none">recto</text>`),
  bench_smith: wrap(`
    ${bench(70, 118, 110)}
    ${head(86, 108)}<path d="M100,110 L168,118 M120,112 L120,86 M150,116 L150,86"/>
    ${bar(110, 78, 160, 78)}${plate(110, 78)}${plate(160, 78)}
    ${arrow(190, 112, 190, 84)}`),
  row_db: wrap(`
    ${bench(120, 118, 80)}
    ${head(86, 84)}<path d="M100,88 L168,108 M120,94 L110,118 M150,104 L150,118 M104,92 L104,130"/>
    ${db(104, 134)}
    ${arrow(80, 134, 80, 100)}`),
  shoulder_press: wrap(`
    ${bench(150, 140, 50)}
    ${head(110, 60)}<path d="M110,74 L110,128 M110,128 L150,140 M110,86 L88,86 M110,86 L132,86"/>
    ${db(88, 70)}${db(132, 70)}
    ${arrow(160, 88, 160, 58)}`),
  inv_row: wrap(`
    <line x1="180" y1="40" x2="180" y2="158" stroke="${G}" stroke-width="3"/>
    ${bar(120, 70, 200, 70)}${plate(200, 70)}
    ${head(70, 118)}<path d="M84,116 L150,98 M150,98 L150,72 M100,110 L110,150 M120,104 L130,150"/>
    ${arrow(60, 96, 90, 82)}`),
  curl: wrap(`
    ${head(120, 48)}<path d="M120,62 L120,120 M120,80 L98,108 M120,80 L142,108 M120,120 L108,156 M120,120 L132,156"/>
    ${db(98, 112)}${db(142, 112)}
    ${arrow(80, 112, 90, 82)}`),
  triceps: wrap(`
    ${head(120, 52)}<path d="M120,66 L120,124 M120,78 L120,40 M120,124 L106,156 M120,124 L134,156"/>
    ${db(120, 34)}
    ${arrow(150, 40, 150, 78)}`),
  birddog: wrap(`
    ${head(70, 96)}<path d="M84,100 L150,100 M84,100 L74,140 M84,100 L96,140 M150,100 L160,140 M150,100 L200,84 M70,96 L40,84"/>
    ${arrow(190, 72, 206, 66)}`),
  rdl: wrap(`
    ${head(80, 58)}<path d="M80,72 L150,98 M150,98 L150,156 M96,78 L96,128 M120,88 L120,128"/>
    ${db(96, 132)}${db(120, 132)}
    ${arrow(60, 80, 76, 64)}<text x="170" y="60" fill="${O}" font-size="13" font-weight="bold" text-anchor="middle" stroke="none">cola</text><text x="170" y="74" fill="${O}" font-size="13" font-weight="bold" text-anchor="middle" stroke="none">atrás</text>`),
  hipthrust: wrap(`
    ${bench(40, 86, 60)}
    <path d="M70,96 L120,120 L170,150" stroke="${W}"/>${head(58, 90)}
    <path d="M120,120 L120,90"/>
    ${bar(95, 118, 145, 118)}${plate(95, 118)}${plate(145, 118)}
    ${arrow(170, 118, 140, 92)}`),
  goblet: wrap(`
    ${head(120, 52)}<path d="M120,66 L120,110 M120,110 L100,130 L100,156 M120,110 L140,130 L140,156 M120,80 L120,98"/>
    <g stroke="none" fill="${T}"><rect x="110" y="76" width="20" height="26" rx="3"/></g>
    ${arrow(170, 120, 170, 86)}`),
  glute_bridge: wrap(`
    ${head(56, 118)}<path d="M70,120 L120,108 M120,108 L150,140 M120,108 L170,96"/>
    <path d="M150,140 L150,156"/>
    ${arrow(120, 92, 120, 116)}`),
  calf_seat: wrap(`
    ${bench(70, 120, 60)}
    ${head(86, 80)}<path d="M86,94 L86,124 M86,124 L130,138 M130,138 L130,150"/>
    <g stroke="none" fill="${T}"><rect x="108" y="118" width="44" height="14" rx="4"/></g>
    ${arrow(150, 150, 150, 128)}`),
  incline_press: wrap(`
    <path d="M70,150 L150,100 L150,150 Z" fill="${G}" stroke="none"/>
    ${head(96, 96)}<path d="M110,100 L140,118 M110,100 L96,150"/>
    ${db(118, 70)}${db(96, 78)}
    ${arrow(150, 86, 150, 58)}`),
  row_smith: wrap(`
    <line x1="190" y1="30" x2="190" y2="158" stroke="${G}" stroke-width="3"/>
    ${head(64, 72)}<path d="M78,76 L150,96 M150,96 L150,118 M96,84 L100,150 M120,90 L124,150"/>
    ${bar(150, 118, 210, 118)}${plate(210, 118)}
    ${arrow(150, 150, 150, 122)}`),
  lat_raise: wrap(`
    ${head(120, 48)}<path d="M120,62 L120,120 M120,72 L84,76 M120,72 L156,76 M120,120 L108,156 M120,120 L132,156"/>
    ${db(84, 76)}${db(156, 76)}
    ${arrow(70, 100, 76, 80)}${arrow(170, 100, 164, 80)}`),
  rear_fly: wrap(`
    ${head(70, 72)}<path d="M84,78 L150,96 M150,96 L150,150 M110,86 L80,74 M110,86 L140,74"/>
    ${db(78, 72)}${db(142, 72)}
    ${arrow(60, 92, 74, 72)}`),
  hammer: wrap(`
    ${head(120, 48)}<path d="M120,62 L120,120 M120,80 L100,108 M120,80 L140,108 M120,120 L108,156 M120,120 L132,156"/>
    <g stroke="none" fill="${T}"><rect x="93" y="100" width="14" height="22" rx="3"/><rect x="133" y="100" width="14" height="22" rx="3"/></g>
    ${arrow(82, 112, 92, 84)}`),
  power_stepup: wrap(`
    <rect x="120" y="124" width="80" height="34" rx="4" fill="${G}" stroke="none"/>
    ${head(102, 46)}<path d="M102,60 L102,104 M102,104 L132,118 M102,104 L92,138"/>
    ${arrow(150, 118, 150, 80)}<text x="150" y="72" fill="${O}" font-size="13" font-weight="bold" text-anchor="middle" stroke="none">¡rápido!</text>`),
  deadbug: wrap(`
    ${head(150, 118)}<path d="M136,116 L80,108 M80,108 L150,96 M80,108 L60,80 M110,104 L150,120"/>
    <line x1="40" y1="130" x2="180" y2="130" stroke="${G}" stroke-width="2"/>
    ${arrow(56, 98, 46, 82)}`),
};

export function fig(id: string): string {
  return FIG[id] ?? FIG.generic;
}
