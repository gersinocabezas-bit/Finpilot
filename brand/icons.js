// Four icon concepts as 1024px SVGs (full-bleed squares; phones apply their own rounding).
const ICONS = {
  ascent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
    <defs><linearGradient id="ascent_bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0C212B"/><stop offset=".6" stop-color="#0E3A3C"/><stop offset="1" stop-color="#0B6A50"/></linearGradient>
    <radialGradient id="ascent_glow" cx=".78" cy=".22" r=".6"><stop offset="0" stop-color="#34D399" stop-opacity=".55"/><stop offset="1" stop-color="#34D399" stop-opacity="0"/></radialGradient>
    <linearGradient id="ascent_ln" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#6EE7B7"/><stop offset="1" stop-color="#34D399"/></linearGradient>
    <filter id="ascent_f" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="18"/></filter></defs>
    <rect width="1024" height="1024" fill="url(#ascent_bg)"/><rect width="1024" height="1024" fill="url(#ascent_glow)"/>
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M210 720 L420 500 L540 620 L800 330" stroke="#34D399" stroke-width="96" opacity=".55" filter="url(#ascent_f)"/>
      <path d="M210 720 L420 500 L540 620 L800 330" stroke="url(#ascent_ln)" stroke-width="88"/>
      <path d="M620 320 H810 V510" stroke="url(#ascent_ln)" stroke-width="88"/></g>
    <rect x="200" y="790" width="620" height="22" rx="11" fill="#fff" opacity=".12"/></svg>`,
  spark: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
    <defs><linearGradient id="spark_bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#34D399"/><stop offset=".5" stop-color="#0EA5A4"/><stop offset="1" stop-color="#6D5DF6"/></linearGradient>
    <radialGradient id="spark_hl" cx=".3" cy=".25" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <filter id="spark_sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="22" stdDeviation="28" flood-color="#0C212B" flood-opacity=".35"/></filter></defs>
    <rect width="1024" height="1024" fill="url(#spark_bg)"/><rect width="1024" height="1024" fill="url(#spark_hl)"/>
    <g filter="url(#spark_sh)" fill="#fff">
      <path d="M470 200 L530 400 L730 460 L530 520 L470 720 L410 520 L210 460 L410 400 Z"/>
      <path d="M740 610 L770 700 L860 730 L770 760 L740 850 L710 760 L620 730 L710 700 Z" opacity=".85"/></g></svg>`,
  monogram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
    <defs><linearGradient id="monogram_bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#102A35"/><stop offset="1" stop-color="#071319"/></linearGradient>
    <linearGradient id="monogram_m" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#0B6A50"/><stop offset="1" stop-color="#34D399"/></linearGradient></defs>
    <rect width="1024" height="1024" fill="url(#monogram_bg)"/>
    <g fill="url(#monogram_m)">
      <rect x="290" y="250" width="130" height="540" rx="36"/>
      <path d="M290 286 a36 36 0 0 1 36 -36 H600 V380 H290 Z"/>
      <path d="M600 160 L790 315 L600 470 Z"/>
      <rect x="290" y="470" width="270" height="120" rx="36"/></g>
    <circle cx="700" cy="700" r="70" fill="#F2F7F5"/><text x="700" y="736" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="104" fill="#0C212B" text-anchor="middle">€</text></svg>`,
  compass: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
    <defs><linearGradient id="compass_bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0C212B"/><stop offset="1" stop-color="#0B4A3C"/></linearGradient>
    <linearGradient id="compass_n" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#6EE7B7"/><stop offset="1" stop-color="#34D399"/></linearGradient></defs>
    <rect width="1024" height="1024" fill="url(#compass_bg)"/>
    <circle cx="512" cy="512" r="300" fill="none" stroke="#F2F7F5" stroke-opacity=".9" stroke-width="44"/>
    <g stroke="#F2F7F5" stroke-opacity=".5" stroke-width="26" stroke-linecap="round"><path d="M512 150v60M512 814v60M150 512h60M814 512h60"/></g>
    <path d="M512 512 L700 324 L590 590 Z" fill="url(#compass_n)"/>
    <path d="M512 512 L324 700 L434 434 Z" fill="#F2F7F5" fill-opacity=".85"/>
    <circle cx="512" cy="512" r="38" fill="#0C212B" stroke="#F2F7F5" stroke-width="18"/></svg>`
};
module.exports = ICONS;
