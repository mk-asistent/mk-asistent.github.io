// Ikony (čárové, 24 × 24, barva podle textu).

const s = (obsah) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + obsah + '</svg>';

export const IKONY = {
  dnes: s('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>'),
  // hlavní stránka Přehled (dřív Dnes – slunce zůstalo znakem aplikace): dlaždice přehledu
  prehled: s('<rect x="3.5" y="3.5" width="7.5" height="9.5" rx="2"/><rect x="13" y="3.5" width="7.5" height="5.5" rx="2"/><rect x="13" y="11" width="7.5" height="9.5" rx="2"/><rect x="3.5" y="15" width="7.5" height="5.5" rx="2"/>'),
  schranka: s('<path d="M3.5 13.5l2.6-7.2A2 2 0 0 1 8 5h8a2 2 0 0 1 1.9 1.3l2.6 7.2"/><path d="M3.5 13.5V18a1.5 1.5 0 0 0 1.5 1.5h14a1.5 1.5 0 0 0 1.5-1.5v-4.5H15a3 3 0 0 1-6 0H3.5z"/>'),
  posta: s('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/>'),
  kalendar: s('<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
  obnovit: s('<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>'),
  nastaveni: s('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
  zpet: s('<path d="M15 5l-7 7 7 7"/>'),
  zavrit: s('<path d="M6 6l12 12M18 6L6 18"/>'),
  vlevo: s('<path d="M15 5l-7 7 7 7"/>'),
  vpravo: s('<path d="M9 5l7 7-7 7"/>'),
  odpovedet: s('<path d="M9 15L4 10l5-5"/><path d="M4 10h10a6 6 0 0 1 6 6v2"/>'),
  vsem: s('<path d="M7 15L2 10l5-5"/><path d="M12 15l-5-5 5-5"/><path d="M7 10h7a6 6 0 0 1 6 6v2"/>'),
  preposlat: s('<path d="M15 15l5-5-5-5"/><path d="M20 10H10a6 6 0 0 0-6 6v2"/>'),
  archiv: s('<rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4"/>'),
  neprectene: s('<path d="M21 12v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h9"/><path d="M3.5 6.5L12 13l3.5-2.7"/><circle cx="19" cy="6" r="2.5" fill="currentColor" stroke="none"/>'),
  ven: s('<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>'),
  psat: s('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'),
  priloha: s('<path d="M21.4 11.1l-9.2 9.2a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5"/>'),
  misto: s('<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
  cas: s('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  plus: s('<path d="M12 5v14M5 12h14"/>'),
  fajfka: s('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  odeslat: s('<path d="M21 3L10 14"/><path d="M21 3l-7 18-4-7-7-4z"/>'),
  claude: s('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>'),
  obrazek: s('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>'),
  hledat: s('<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>'),
  sipka: s('<path d="M7 17L17 7M8.5 7H17v8.5"/>'),
  hotovo: s('<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.8 2.8 5.2-5.6"/>'),
  pripomenout: s('<circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.5 1.6M4.5 5.6L7.6 3M19.5 5.6L16.4 3"/>'),
  spam: s('<path d="M8.2 3h7.6L21 8.2v7.6L15.8 21H8.2L3 15.8V8.2z"/><path d="M12 8v5M12 16.5v.01"/>'),
  ohen: s('<path d="M12 21c3.9 0 6.5-2.6 6.5-6.2 0-3.3-2.2-5.4-3.6-7.3-.5 1.8-1.4 2.9-2.6 3.4.2-2.9-.9-5.7-3.3-7.9.1 3.4-1.6 5.3-3 7.1a7.4 7.4 0 0 0-.5 4.7C6 18.7 8.4 21 12 21z"/>'),
  otazka: s('<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6M12 17v.01"/>'),
  cekas: s('<path d="M7 3h10M7 21h10M8 3v3.5a4 4 0 0 0 1.6 3.2L12 12l2.4-2.3A4 4 0 0 0 16 6.5V3M8 21v-3.5a4 4 0 0 1 1.6-3.2L12 12l2.4 2.3a4 4 0 0 1 1.6 3.2V21"/>'),
  info: s('<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.5v.01"/>'),
  klavesnice: s('<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>'),
  zapas: s('<circle cx="12" cy="12" r="9"/><path d="M12 7.6l3.3 2.4-1.3 3.9H10L8.7 10z"/><path d="M12 3v4.6M15.3 10l4.2-1.4M14 13.9l2.6 3.7M10 13.9l-2.6 3.7M8.7 10L4.5 8.6"/>'),
  pozor: s('<path d="M12 4.5l9 15.5H3z"/><path d="M12 10v4.5M12 17.5v.01"/>'),
  lide: s('<circle cx="9" cy="8" r="3.2"/><path d="M3 19.5a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.6"/><path d="M15.5 14.2a5 5 0 0 1 5.5 5.3"/>'),
  smazat: s('<path d="M4 7h16M10 11v6M14 11v6"/><path d="M5.5 7l1 12a2 2 0 0 0 2 1.8h7a2 2 0 0 0 2-1.8l1-12M9 7V4.5h6V7"/>'),
  stitek: s('<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><path d="M7.5 7.5h.01"/>'),
  slozka: s('<path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z"/>'),
  pozvat: s('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M19 8v6M16 11h6"/>'),
  srdce: s('<path d="M12 20.5s-8-4.7-8-10.6A4.4 4.4 0 0 1 12 7.3a4.4 4.4 0 0 1 8 2.6c0 5.9-8 10.6-8 10.6z"/>'),
  aktivita: s('<path d="M3 12h4l3-8 4 16 3-8h4"/>'),
  spanek: s('<path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11z"/>'),
  zatez: s('<path d="M13 2.5L4.5 13.5H12l-1 8 8.5-11H12z"/>'),
  kapka: s('<path d="M12 3.2l5.3 5.6a7.4 7.4 0 1 1-10.6 0z"/>'),
  // jídlo: vidlička a nůž
  jidlo: s('<path d="M7 3v7.5a2 2 0 0 0 2 2V21"/><path d="M5 3v5.5a2 2 0 0 0 2 2M11 3v5.5a2 2 0 0 1-2 2"/><path d="M17 21V3c-2.2 1.2-3.3 3.6-3.3 6.4V13H17"/>'),
  // počasí (ČHMÚ): ikona podle úvodní věty předpovědi
  slunce: s('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>'),
  polojasno: s('<path d="M9 2.8v1.6M3.2 8.6h1.6M4.9 4.5l1.1 1.1M13.1 4.5L12 5.6"/><path d="M5.6 11.4A3.8 3.8 0 0 1 12.2 7"/><path d="M17.5 20H8.2a3.7 3.7 0 1 1 .8-7.3 5 5 0 0 1 9.6 1.4A3 3 0 0 1 17.5 20z"/>'),
  oblacno: s('<path d="M17.5 19.5H7.5a4.5 4.5 0 1 1 1-8.9 6 6 0 0 1 11.3 2.4 3.3 3.3 0 0 1-2.3 6.5z"/>'),
  dest: s('<path d="M17.5 15.5H7.5a4.5 4.5 0 1 1 1-8.9 6 6 0 0 1 11.3 2.4 3.3 3.3 0 0 1-2.3 6.5z"/><path d="M8 18.5l-1 2.5M12.5 18.5l-1 2.5M17 18.5l-1 2.5"/>'),
  bourka: s('<path d="M17.5 15.5h-1M8 15.5h-.5a4.5 4.5 0 1 1 1-8.9 6 6 0 0 1 11.3 2.4 3.3 3.3 0 0 1-1.6 6.2"/><path d="M13 12.5l-3 4.5h4l-2.5 4.5"/>'),
  snih: s('<path d="M17.5 15.5H7.5a4.5 4.5 0 1 1 1-8.9 6 6 0 0 1 11.3 2.4 3.3 3.3 0 0 1-2.3 6.5z"/><path d="M8 19h.01M12 21h.01M16 19h.01M10 23h.01M14 23h.01"/>'),
  mlha: s('<path d="M7.5 11.5a4.5 4.5 0 0 1 9 0"/><path d="M3 14.5h18M5 18h14M8 21.5h8"/>'),
  tabulka: s('<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M3.5 14.5h17M9 4.5v15"/>'),
  doplnky: s('<rect x="3" y="9" width="18" height="6" rx="3" transform="rotate(-35 12 12)"/><path d="M9.6 8.6l4.8 6.8"/>'),
  // reel = svislé video (telefon na výšku s trojúhelníkem přehrát)
  reely: s('<rect x="5.5" y="2.5" width="13" height="19" rx="2.5"/><path d="M10.5 9.3v5.4l4.3-2.7z"/>'),
  prehrat: s('<path d="M8 5.2v13.6L18.8 12z" fill="currentColor"/>'),
  kopirovat: s('<rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2"/><path d="M15.5 8.5V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7.5a2 2 0 0 0 2 2h2.5"/>'),
  // osobní váha: deska s ciferníkem
  vaha: s('<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><path d="M7.6 10.2a6 6 0 0 1 8.8 0"/><path d="M12 10.8l1.6-2.4"/>'),
  menu: s('<path d="M4 7h16M4 12h16M4 17h10"/>'),
  // auto zboku, tankovací stojan, fotoaparát (účtenka), odkaz ven
  auto: s('<path d="M3.5 15.5v-3.2l2-4.6a2 2 0 0 1 1.8-1.2h9.4a2 2 0 0 1 1.8 1.2l2 4.6v3.2a1 1 0 0 1-1 1H4.5a1 1 0 0 1-1-1z"/><path d="M3.5 12.3h17"/><circle cx="7.5" cy="16.5" r="1.8"/><circle cx="16.5" cy="16.5" r="1.8"/>'),
  palivo: s('<path d="M5 20.5V5.5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v15"/><path d="M3.5 20.5h13"/><path d="M5 10h10"/><path d="M15 8.5l2.6 2.2a1.6 1.6 0 0 1 .5 1.2v5.6a1.5 1.5 0 0 0 3 0V9.5l-2.6-2.7"/>'),
  foto: s('<path d="M4 8a2 2 0 0 1 2-2h1.8l1.5-2h5.4l1.5 2H18a2 2 0 0 1 2 2v9.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><circle cx="12" cy="12.8" r="3.6"/>'),
  odkaz: s('<path d="M14 4.5h5.5V10"/><path d="M19.5 4.5L11 13"/><path d="M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"/>'),
  // plakát na šířku s připínáčkem (stránka Plakáty), tiskárna, stažení, Instagram (fotoaparát v zaobleném čtverci)
  plakaty: s('<path d="M12 2.8v2.4"/><rect x="2.8" y="5.2" width="18.4" height="14.6" rx="1.8"/><path d="M6.3 9.2h11.4M6.3 12.7h4.6M6.3 15.9h4.6"/><rect x="13.3" y="12.2" width="4.4" height="4.4" rx="1"/>'),
  tisk: s('<path d="M7 9V3.5h10V9"/><rect x="3.5" y="9" width="17" height="7.5" rx="2"/><path d="M7 14h10v6.5H7z"/><path d="M17 11.8h.01"/>'),
  blesk: s('<path d="M13 2L4.5 13.5H11L10 22l8.5-11.5H12L13 2z"/>'),
  stahnout: s('<path d="M12 4v11"/><path d="M7.5 10.5L12 15l4.5-4.5"/><path d="M4.5 19.5h15"/>'),
  studio: s('<rect x="9" y="3" width="11.5" height="18" rx="2.2"/><path d="M5.8 5.5v13M3 8v8M14.7 8.6l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z"/>'),
  instagram: s('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.9"/><path d="M17.2 6.8h.01"/>'),
  // Knihovna: otevřená kniha; hvězda (hodnocení)
  knihovna: s('<path d="M12 6.5C10.2 5 7.6 4.3 3.5 4.5v13c4.1-.2 6.7.5 8.5 2 1.8-1.5 4.4-2.2 8.5-2v-13c-4.1-.2-6.7.5-8.5 2z"/><path d="M12 6.5V19.5"/>'),
  // Cesťáky: cesta mezi dvěma místy
  cestaky: s('<circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8.2 18h6.3a3.5 3.5 0 0 0 0-7h-5a3.5 3.5 0 0 1 0-7h6.3"/>'),
  // Vzdělávání: absolventská čepice
  vzdelavani: s('<path d="M2.5 9.5L12 5l9.5 4.5L12 14z"/><path d="M6.5 11.6v4.1c1.5 1.4 3.4 2.1 5.5 2.1s4-.7 5.5-2.1v-4.1"/><path d="M21.5 9.5v5"/>'),
  treninky: s('<path d="M12 3.5l5.6 15H6.4z"/><path d="M8.6 12.6h6.8"/><path d="M3.5 20.5h17"/>'),
  archero: s('<path d="M5 19C5 10 10 5 19 5"/><path d="M5 19c4.5 0 9-2 11.5-5.5"/><path d="M8 16L19 5"/><path d="M15 5h4v4"/>'),
  hvezda: s('<path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>')
};
// ikona počasí podle klíče z motoru (slunce, polojasno, oblacno, dest, bourka, snih, mlha)
IKONY.zdravi = IKONY.srdce;
IKONY.fotbal = IKONY.zapas;

export function ikonaPocasi(klic) { return IKONY[klic] || IKONY.polojasno; }
