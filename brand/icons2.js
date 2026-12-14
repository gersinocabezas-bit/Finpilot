// Second round: elegant, serious. Private-bank palette: deep navy and emerald with champagne gold.
const GOLD = (id) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F3E6C4"/><stop offset=".45" stop-color="#D4B577"/><stop offset="1" stop-color="#9E7B3F"/></linearGradient>`;
const SERIF = `'Cormorant Garamond', 'Playfair Display', Georgia, serif`;
module.exports = {
  monogram: [`E`, `Gold Monogram`, `A classic serif F in champagne gold on midnight navy, framed by a fine line`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
    <defs>${GOLD("e_g")}<radialGradient id="e_bg" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#14313D"/><stop offset="1" stop-color="#08161C"/></radialGradient></defs>
    <rect width="1024" height="1024" fill="url(#e_bg)"/>
    <rect x="170" y="170" width="684" height="684" rx="40" fill="none" stroke="url(#e_g)" stroke-width="6" opacity=".9"/>
    <text x="512" y="700" text-anchor="middle" font-family="${SERIF}" font-weight="600" font-size="560" fill="url(#e_g)">F</text>
    <path d="M330 760 H694" stroke="url(#e_g)" stroke-width="5" opacity=".7"/></svg>`],
  seal: [`F`, `Emerald Seal`, `A fine gold rising line inside a ring, like a bank seal, on deep emerald`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
    <defs>${GOLD("f_g")}<radialGradient id="f_bg" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#0F5C47"/><stop offset="1" stop-color="#062B22"/></radialGradient></defs>
    <rect width="1024" height="1024" fill="url(#f_bg)"/>
    <circle cx="512" cy="512" r="300" fill="none" stroke="url(#f_g)" stroke-width="10"/>
    <circle cx="512" cy="512" r="270" fill="none" stroke="url(#f_g)" stroke-width="3" opacity=".6"/>
    <g fill="none" stroke="url(#f_g)" stroke-width="26" stroke-linecap="round" stroke-linejoin="round">
      <path d="M352 612 L462 502 L532 562 L672 412"/><path d="M592 412 H672 V492"/></g></svg>`],
  chevron: [`G`, `Midnight Chevron`, `One gold upward chevron, like a wing or a rank: calm, minimal, serious`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
    <defs>${GOLD("g_g")}<linearGradient id="g_bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E2630"/><stop offset="1" stop-color="#050E12"/></linearGradient></defs>
    <rect width="1024" height="1024" fill="url(#g_bg)"/>
    <path d="M512 270 L800 640 L700 640 L512 400 L324 640 L224 640 Z" fill="url(#g_g)"/>
    <path d="M512 500 L680 716 L600 716 L512 604 L424 716 L344 716 Z" fill="url(#g_g)" opacity=".55"/></svg>`],
  ivory: [`H`, `Ivory`, `Light and refined: a navy serif F with an emerald accent on warm ivory`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
    <defs><linearGradient id="h_bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FBF8F1"/><stop offset="1" stop-color="#EDE6D6"/></linearGradient></defs>
    <rect width="1024" height="1024" fill="url(#h_bg)"/>
    <text x="490" y="720" text-anchor="middle" font-family="${SERIF}" font-weight="700" font-size="600" fill="#0C212B">F</text>
    <circle cx="690" cy="680" r="40" fill="#0B6A50"/></svg>`],
  star: [`I`, `North Star`, `A fine gold guiding star on navy: the “pilot” idea, done with restraint`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
    <defs>${GOLD("i_g")}<radialGradient id="i_bg" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#173643"/><stop offset="1" stop-color="#07141A"/></radialGradient></defs>
    <rect width="1024" height="1024" fill="url(#i_bg)"/>
    <circle cx="512" cy="512" r="250" fill="none" stroke="url(#i_g)" stroke-width="4" opacity=".55"/>
    <path d="M512 170 L548 476 L854 512 L548 548 L512 854 L476 548 L170 512 L476 476 Z" fill="url(#i_g)"/>
    <circle cx="512" cy="512" r="14" fill="#07141A"/></svg>`],
  emerald: [`J`, `Emerald & Gold`, `Deep emerald with a gold serif F and a small rising stroke`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
    <defs>${GOLD("j_g")}<linearGradient id="j_bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0B6A50"/><stop offset=".55" stop-color="#08483A"/><stop offset="1" stop-color="#0C212B"/></linearGradient>
    <linearGradient id="j_sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
    <rect width="1024" height="1024" fill="url(#j_bg)"/><rect width="1024" height="1024" fill="url(#j_sh)"/>
    <text x="470" y="730" text-anchor="middle" font-family="${SERIF}" font-weight="600" font-size="600" fill="url(#j_g)">F</text>
    <path d="M600 700 L760 540" stroke="url(#j_g)" stroke-width="22" stroke-linecap="round"/><path d="M700 540 H760 V600" fill="none" stroke="url(#j_g)" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/></svg>`]
};
