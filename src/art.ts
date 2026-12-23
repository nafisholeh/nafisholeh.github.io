// Flat, wordless illustrations in the site palette. Used on the case pages and for the share images.
const I = '#2e5b5f'; // petrol
const S = '#3d423e'; // graphite
const A = '#b4532f'; // oxide
const L = '#d6cfc0'; // light line
const W = '#faf7f0';
const WARM = ['export', 'phone-code', 'team', 'map', 'email-chart', 'batch', 'database', 'docs', 'idea', 'cloud-lock', 'leads-alert'];

const art: Record<string, string> = {
  'ai-tester': `
    <rect x="150" y="50" width="340" height="210" rx="16" fill="${W}" stroke="${L}" stroke-width="3"/>
    <rect x="150" y="50" width="340" height="36" rx="16" fill="${S}"/><rect x="150" y="70" width="340" height="16" fill="${S}"/>
    <circle cx="172" cy="68" r="5" fill="${A}"/><circle cx="190" cy="68" r="5" fill="${L}"/><circle cx="208" cy="68" r="5" fill="${L}"/>
    <rect x="180" y="110" width="160" height="16" rx="8" fill="${L}"/><rect x="180" y="142" width="200" height="16" rx="8" fill="${L}"/>
    <rect x="180" y="174" width="120" height="16" rx="8" fill="${L}"/><rect x="180" y="212" width="96" height="28" rx="8" fill="${I}"/>
    <path d="M300 198 l0 46 l12 -12 l10 22 l9 -4 l-10 -22 l17 0 z" fill="${S}" stroke="${W}" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="470" cy="236" r="40" fill="${I}"/><path d="M452 236 l12 12 l24 -26" stroke="${W}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="392" y="104" width="70" height="52" rx="10" fill="${A}"/><circle cx="427" cy="130" r="14" fill="${W}"/><circle cx="427" cy="130" r="7" fill="${S}"/>`,
  speed: `
    <rect x="120" y="96" width="400" height="34" rx="17" fill="${L}"/>
    <rect x="120" y="170" width="190" height="34" rx="17" fill="${I}"/>
    <path d="M400 150 l-28 58 h30 l-14 50 l52 -72 h-30 l18 -36 z" fill="${A}" stroke="${W}" stroke-width="4" stroke-linejoin="round"/>`,
  export: `
    <rect x="130" y="60" width="230" height="180" rx="14" fill="${W}" stroke="${L}" stroke-width="3"/>
    ${[0, 1, 2, 3, 4].map((r) => `<line x1="130" y1="${96 + r * 30}" x2="360" y2="${96 + r * 30}" stroke="${L}" stroke-width="3"/>`).join('')}
    <line x1="208" y1="60" x2="208" y2="240" stroke="${L}" stroke-width="3"/><line x1="284" y1="60" x2="284" y2="240" stroke="${L}" stroke-width="3"/>
    <rect x="130" y="60" width="230" height="36" rx="14" fill="${S}"/><rect x="130" y="80" width="230" height="16" fill="${S}"/>
    <path d="M380 150 h60" stroke="${S}" stroke-width="8" stroke-linecap="round"/><path d="M428 134 l18 16 l-18 16" stroke="${S}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="460" y="106" width="110" height="80" rx="10" fill="${I}"/><path d="M460 112 l55 42 l55 -42" stroke="${W}" stroke-width="6" fill="none" stroke-linejoin="round"/>
    <circle cx="560" cy="186" r="22" fill="${A}"/><path d="M549 186 l8 8 l14 -16" stroke="${W}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  'leads-alert': `
    ${[0, 1, 2, 3].map((i) => `<rect x="${110 + i * 70}" y="${120 + (i % 2) * 20}" width="54" height="40" rx="8" fill="${i === 2 ? A : W}" stroke="${i === 2 ? A : L}" stroke-width="3"/><path d="M${110 + i * 70} ${124 + (i % 2) * 20} l27 18 l27 -18" stroke="${i === 2 ? W : L}" stroke-width="4" fill="none"/>`).join('')}
    <path d="M470 110 q0 -36 36 -36 q36 0 36 36 v34 l14 20 h-100 l14 -20 z" fill="${I}"/><circle cx="506" cy="176" r="12" fill="${I}"/>
    <circle cx="540" cy="86" r="14" fill="${A}"/>`,
  'phone-code': `
    <rect x="240" y="30" width="160" height="250" rx="26" fill="${S}"/><rect x="252" y="52" width="136" height="206" rx="12" fill="${W}"/>
    ${[0, 1, 2, 3].map((i) => `<rect x="${264 + i * 30}" y="130" width="22" height="30" rx="6" fill="${i < 3 ? I : L}"/>`).join('')}
    <rect x="276" y="186" width="88" height="24" rx="12" fill="${A}"/>
    <path d="M470 90 l50 18 v40 q0 40 -50 60 q-50 -20 -50 -60 v-40 z" fill="${I}"/><path d="M450 146 l14 14 l26 -28" stroke="${W}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  team: `
    <circle cx="320" cy="150" r="46" fill="${I}"/><path d="M296 150 l16 16 l32 -34" stroke="${W}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${[0, 1, 2, 3, 4, 5, 6].map((i) => { const a = (i / 7) * Math.PI * 2 - Math.PI / 2; const x = 320 + Math.cos(a) * 118; const y = 150 + Math.sin(a) * 96; return `<line x1="320" y1="150" x2="${x}" y2="${y}" stroke="${L}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="24" fill="${i % 3 === 0 ? A : S}"/><circle cx="${x}" cy="${y - 6}" r="8" fill="${W}"/><path d="M${x - 12} ${y + 14} q12 -14 24 0" fill="${W}"/>`; }).join('')}
    <circle cx="320" cy="150" r="46" fill="${I}"/><path d="M296 150 l16 16 l32 -34" stroke="${W}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  'server-spike': `
    ${[0, 1, 2].map((i) => `<rect x="110" y="${66 + i * 60}" width="170" height="48" rx="10" fill="${S}"/><circle cx="134" cy="${90 + i * 60}" r="7" fill="${i === 1 ? A : L}"/><rect x="200" y="${84 + i * 60}" width="60" height="10" rx="5" fill="${L}"/>`).join('')}
    <polyline points="330,220 380,212 410,70 440,212 500,218 550,216" fill="none" stroke="${L}" stroke-width="6" stroke-linejoin="round"/>
    <polyline points="330,220 380,212 410,70" fill="none" stroke="${A}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
    <polyline points="410,70 440,212 500,218 550,216" fill="none" stroke="${I}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`,
  'phone-app': `
    <rect x="250" y="26" width="150" height="256" rx="26" fill="${S}"/><rect x="262" y="48" width="126" height="212" rx="12" fill="${W}"/>
    <rect x="274" y="62" width="102" height="60" rx="10" fill="${I}"/><rect x="274" y="134" width="102" height="16" rx="8" fill="${L}"/>
    <rect x="274" y="160" width="76" height="16" rx="8" fill="${L}"/><rect x="274" y="196" width="48" height="48" rx="10" fill="${A}"/><rect x="328" y="196" width="48" height="48" rx="10" fill="${L}"/>
    <path d="M150 120 l30 -16 v32 z M190 170 l30 -16 v32 z" fill="${L}"/><path d="M470 110 l-30 -16 v32 z M450 170 l-30 -16 v32 z" fill="${L}"/>`,
  shield: `
    <path d="M320 46 l110 36 v70 q0 80 -110 118 q-110 -38 -110 -118 v-70 z" fill="${I}"/>
    <rect x="282" y="142" width="76" height="62" rx="10" fill="${W}"/><path d="M296 142 v-20 q0 -26 24 -26 q24 0 24 26 v20" stroke="${W}" stroke-width="10" fill="none"/>
    <circle cx="320" cy="170" r="9" fill="${S}"/>
    ${[0, 1, 2].map((i) => `<path d="M${130 + i * 16} ${130 + i * 24} h50" stroke="${A}" stroke-width="8" stroke-linecap="round"/><path d="M${510 - i * 16} ${130 + i * 24} h-50" stroke="${L}" stroke-width="8" stroke-linecap="round"/>`).join('')}`,
  map: `
    <rect x="130" y="50" width="380" height="210" rx="16" fill="${W}" stroke="${L}" stroke-width="3"/>
    <path d="M130 150 q90 -40 190 0 t190 0" stroke="${L}" stroke-width="10" fill="none"/>
    ${[[190, 110], [250, 190], [330, 120], [400, 200], [450, 100], [220, 160], [370, 170], [470, 160]].map(([x, y], i) => `<path d="M${x} ${y} q-14 -16 -14 -26 a14 14 0 0 1 28 0 q0 10 -14 26 z" fill="${i === 2 ? A : I}"/><circle cx="${x}" cy="${y - 26}" r="5" fill="${W}"/>`).join('')}`,
  'cloud-lock': `
    <path d="M220 210 q-56 0 -56 -50 q0 -46 50 -50 q10 -50 70 -50 q50 0 66 42 q60 -6 70 50 q4 58 -60 58 z" fill="${I}"/>
    <rect x="282" y="140" width="76" height="60" rx="10" fill="${W}"/><path d="M296 140 v-18 q0 -24 24 -24 q24 0 24 24 v18" stroke="${W}" stroke-width="10" fill="none"/>
    <circle cx="320" cy="168" r="9" fill="${S}"/>
    <rect x="470" y="150" width="70" height="110" rx="14" fill="${S}"/><rect x="480" y="166" width="50" height="76" rx="6" fill="${A}"/>
    <path d="M440 200 q-20 0 -40 -20" stroke="${L}" stroke-width="6" fill="none" stroke-dasharray="4 10" stroke-linecap="round"/>`,
  'email-chart': `
    <rect x="160" y="70" width="320" height="180" rx="16" fill="${W}" stroke="${L}" stroke-width="3"/>
    <path d="M160 82 l160 96 l160 -96" stroke="${L}" stroke-width="4" fill="none"/>
    ${[40, 70, 55, 95, 80].map((h, i) => `<rect x="${236 + i * 36}" y="${226 - h}" width="24" height="${h}" rx="6" fill="${i === 3 ? A : I}"/>`).join('')}`,
  debug: `
    <path d="M200 110 l-50 40 l50 40 M440 110 l50 40 l-50 40" stroke="${L}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="310" cy="140" r="62" fill="${W}" stroke="${I}" stroke-width="14"/><path d="M356 186 l60 60" stroke="${I}" stroke-width="18" stroke-linecap="round"/>
    <ellipse cx="310" cy="146" rx="16" ry="22" fill="${A}"/><path d="M294 132 l-12 -10 M326 132 l12 -10 M294 156 l-14 4 M326 156 l14 4" stroke="${A}" stroke-width="5" stroke-linecap="round"/>`,
  batch: `
    ${[0, 1, 2, 3, 4].map((i) => `<rect x="${110 + i * 90}" y="110" width="66" height="80" rx="12" fill="${i === 3 ? W : I}" stroke="${i === 3 ? A : I}" stroke-width="4" stroke-dasharray="${i === 3 ? '8 8' : '0'}"/>${i === 3 ? `<path d="M${130 + i * 90} 136 l26 28 M${156 + i * 90} 136 l-26 28" stroke="${A}" stroke-width="7" stroke-linecap="round"/>` : `<path d="M${126 + i * 90} 152 l12 12 l22 -26" stroke="${W}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`}`).join('')}`,
  'key-form': `
    <rect x="130" y="60" width="210" height="190" rx="16" fill="${W}" stroke="${L}" stroke-width="3"/>
    <rect x="156" y="92" width="158" height="22" rx="8" fill="${L}"/><rect x="156" y="130" width="158" height="22" rx="8" fill="${L}"/><rect x="156" y="168" width="100" height="22" rx="8" fill="${L}"/>
    <rect x="156" y="206" width="84" height="26" rx="8" fill="${I}"/>
    <rect x="390" y="96" width="150" height="120" rx="18" fill="${S}"/>
    <circle cx="436" cy="156" r="22" fill="none" stroke="${A}" stroke-width="9"/><path d="M458 156 h56 M498 156 v16 M514 156 v12" stroke="${A}" stroke-width="9" stroke-linecap="round"/>`,
  bell: `
    ${[0, 1, 2].map((i) => `<rect x="${110 + i * 14}" y="${70 + i * 14}" width="170" height="40" rx="10" fill="${W}" stroke="${L}" stroke-width="3" opacity="${0.5 + i * 0.25}"/>`).join('')}
    <rect x="138" y="98" width="170" height="40" rx="10" fill="${W}" stroke="${L}" stroke-width="3"/>
    <path d="M330 170 h60" stroke="${S}" stroke-width="8" stroke-linecap="round"/><path d="M378 154 l18 16 l-18 16" stroke="${S}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M440 140 q0 -40 40 -40 q40 0 40 40 v36 l16 22 h-112 l16 -22 z" fill="${I}"/><circle cx="480" cy="212" r="13" fill="${I}"/>
    <circle cx="518" cy="108" r="18" fill="${A}"/><text x="518" y="115" font-family="Martian Mono, monospace" font-size="20" font-weight="700" fill="${W}" text-anchor="middle">1</text>`,
  database: `
    ${[0, 1].map((k) => { const x = 170 + k * 220; return `<ellipse cx="${x}" cy="90" rx="70" ry="22" fill="${k ? I : S}"/><rect x="${x - 70}" y="90" width="140" height="120" fill="${k ? I : S}"/><ellipse cx="${x}" cy="210" rx="70" ry="22" fill="${k ? I : S}"/><ellipse cx="${x}" cy="90" rx="70" ry="22" fill="${W}" opacity="0.18"/>`; }).join('')}
    <path d="M262 150 h80" stroke="${S}" stroke-width="8" stroke-linecap="round"/><path d="M330 134 l18 16 l-18 16" stroke="${S}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="132" y="130" width="76" height="16" rx="8" fill="${A}"/>`,
  blocks: `
    <rect x="200" y="180" width="110" height="70" rx="12" fill="${S}"/><rect x="330" y="180" width="110" height="70" rx="12" fill="${S}"/>
    <rect x="265" y="100" width="110" height="70" rx="12" fill="${I}"/>
    <rect x="330" y="30" width="110" height="60" rx="12" fill="${A}" transform="rotate(8 385 60)"/>`,
  report: `
    <rect x="200" y="40" width="200" height="236" rx="16" fill="${W}" stroke="${L}" stroke-width="3"/>
    <rect x="250" y="28" width="100" height="30" rx="10" fill="${S}"/>
    ${[0, 1, 2].map((i) => `<circle cx="236" cy="${100 + i * 46}" r="13" fill="${I}"/><path d="M229 ${100 + i * 46} l5 5 l10 -11" stroke="${W}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="262" y="${93 + i * 46}" width="110" height="14" rx="7" fill="${L}"/>`).join('')}
    <rect x="232" y="232" width="136" height="24" rx="8" fill="${L}"/>
    <circle cx="470" cy="190" r="48" fill="${A}"/><path d="M456 166 v48 l40 -24 z" fill="${W}"/>`,
  docs: `
    <rect x="180" y="70" width="170" height="210" rx="14" fill="${L}"/><rect x="200" y="50" width="170" height="210" rx="14" fill="${W}" stroke="${L}" stroke-width="3"/>
    ${[0, 1, 2, 3, 4].map((i) => `<rect x="224" y="${82 + i * 30}" width="${i % 2 ? 90 : 122}" height="12" rx="6" fill="${L}"/>`).join('')}
    <circle cx="420" cy="170" r="48" fill="${W}" stroke="${I}" stroke-width="12"/><path d="M454 204 l44 44" stroke="${I}" stroke-width="16" stroke-linecap="round"/>
    <path d="M400 170 l14 14 l26 -28" stroke="${A}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  pipeline: `
    <path d="M110 150 h420" stroke="${L}" stroke-width="10" stroke-linecap="round"/>
    ${[0, 1, 2, 3].map((i) => `<circle cx="${150 + i * 110}" cy="150" r="30" fill="${i === 3 ? I : W}" stroke="${I}" stroke-width="6"/>${i === 3 ? `<path d="M${136 + i * 110} 150 l10 10 l20 -22" stroke="${W}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : `<circle cx="${150 + i * 110}" cy="150" r="9" fill="${i === 1 ? A : S}"/>`}`).join('')}`,
  idea: `
    <path d="M320 50 q70 0 70 70 q0 40 -34 64 v26 h-72 v-26 q-34 -24 -34 -64 q0 -70 70 -70 z" fill="${A}"/>
    <rect x="286" y="222" width="68" height="16" rx="8" fill="${S}"/><rect x="294" y="244" width="52" height="16" rx="8" fill="${S}"/>
    ${[[200, 90], [190, 160], [450, 90], [460, 160], [320, 20]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="${I}"/>`).join('')}`,
};

export function illustration(name = 'idea') {
  return { bg: WARM.includes(name) ? '#f3e3d8' : '#e1eae7', inner: art[name] ?? art.idea };
}
