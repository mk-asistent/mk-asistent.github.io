// Archero → Postava (24. 12. 2026, přepracováno 31. 12.): co mám na sobě a kam to míří, systémy účtu, klíče a dlouhodobý plán.
// Čisté funkce data → HTML; data js/archero_cil_data.js, klepnutí na kus i systém otevře jeho stránku (js/archero_stranky.js). Pohled na postavu má sloty rozmístěné jako obrazovka Equipment ve hře,
// postavaHtml používá i karta PvP (sloty bez tlačítek).

import { esc } from './pomocne.js';
import { CIL } from './archero_cil_data.js';
import { strankaSlotu } from './archero_stranky.js';
import { dilek, nazevKusu } from './archero_vyroba.js';

const obr = (n) => 'archero/' + n + '.jpg';
const img = (o, w, popis) => '<img src="' + obr(o) + '" alt="' + esc(popis || '') + '" loading="lazy" width="' + w + '" height="' + w + '">';

const LEVE = [['zbran', 'Weapon'], ['ring1', 'Ring 1'], ['spirit1', 'Spirit 1'], ['naramek', 'Bracelet']];
const PRAVE = [['zbroj', 'Armor'], ['ring2', 'Ring 2'], ['spirit2', 'Spirit 2'], ['medailon', 'Locket']];
const ZNACKY = { zmen: 'Změň', nech: 'Nech', nic: 'Neplatí' };

function slot(s, jmeno, strana) {
  if (!s) return '';
  return '<li class="ar-po__s ar-po__s--' + strana + ' ar-po__s--' + s.z + '">' + img(s.o, 72, s.n) +
    '<div><small>' + esc(jmeno) + ' <i>' + (ZNACKY[s.z] || '') + '</i></small><b>' + esc(s.n) + '</b><span>' + esc(s.t) + '</span></div></li>';
}
/** Slot účtu: co je nasazené, malý obrázek = čím se to nahradí. Klepnutí otevře stránku toho kusu nebo systému. */
function slotUctu(s, jmeno, strana, klic) {
  if (!s) return '';
  const y = s.y && CIL.systemy.find((x) => x.id === s.y);
  return '<li><button type="button" class="ar-po__s ar-po__s--' + strana + (s.cil ? ' ar-po__s--cil' : '') + '" data-ar-stranka="' + esc(y ? y.karta : strankaSlotu(klic)) + '"><span class="ar-po__o">' + img(s.o, 72, '') + (s.cil ? img(s.cil.o, 30, '') : '') + '</span>' +
    '<div><small>' + esc(jmeno) + '</small><b>' + esc(s.n) + '</b><span>' + esc(s.ted) + (s.cil ? ' → ' + esc(s.cil.n) : '') + '</span></div></button></li>';
}

/** Postava se sloty kolem: { stred, popis, sloty: { zbran … kniha }, pod: [{ …, j }] }. */
export function postavaHtml(p, slotHtml = slot) {
  const sloupec = (pole, strana) => '<ul class="ar-po__sl">' + pole.map(([k, n]) => slotHtml(p.sloty[k], n, strana, k)).join('') + '</ul>';
  return '<div class="ar-po"><div class="ar-po__m">' + sloupec(LEVE, 'l') +
    '<figure class="ar-po__h">' + (p.kam ? '<button type="button" data-ar-stranka="' + esc(p.kam) + '">' : '') + '<img src="' + obr(p.stred) + '" alt="' + esc(p.popis) + '" loading="lazy" width="440" height="610">' + (p.kam ? '</button>' : '') + '<figcaption>' + esc(p.popis) + '</figcaption></figure>' +
    sloupec(PRAVE, 'p') + '</div><ul class="ar-po__pod">' + slotHtml(p.sloty.kniha, 'Spellbook', 'd', 'kniha') + (p.pod || []).map((x) => slotHtml(x, x.j, 'd', x.id)).join('') + '</ul></div>';
}
export const postavaUctuHtml = () => postavaHtml(CIL.postava, slotUctu);

const ZN = { ted: ['Teď', 'ano'], cekat: ['Počká', 'mozna'], ok: ['Hotovo', 'ok'] };
/** Cíl v obrázcích: čtyři SS kusy, co mám a co je na řadě. */
export const cilHtml = () => '<section class="ar-cil"><h3>Cíl: ' + esc(CIL.prehled.cil) + ' <small>' + esc(CIL.prehled.stav) + '</small></h3><ul>' + CIL.prehled.kusy.map(([d, s, k, t, kam, mam]) => '<li><button type="button" class="' + (mam ? 'je-mam' : '') + '" data-ar-stranka="' + esc(kam) + '">' + dilek([d, k], s) +
  '<b>' + esc(nazevKusu(d)) + '</b><small>' + esc(t) + '</small></button></li>').join('') + '</ul><p>' + esc(CIL.prehled.chybi) + '</p></section>';
/** Co teď: kroky, které posouvají cíl nebo brzy končí. Nic se neodškrtává, klepnutí otevře místo, kde je to vysvětlené. */
export function tedHtml(stav, ted, termin) {
  const pole = CIL.prehled.ted.map((x) => { const st = x.u ? stav(x.u) : ''; return st === 'hotovo' && x.potom ? { ...x, ...x.potom } : st ? null : x; }).filter(Boolean).slice(0, 6);
  return '<ol class="ar-tedm">' + pole.map((x) => { const t = termin(x, ted); return '<li><button type="button" data-ar-stranka="' + esc(x.kam) + '">' + img(x.o, 52) + '<span><b>' + esc(x.n) + '</b><small>' + esc(x.k) + '</small>' + (t ? '<span class="ar-uk__stitky">' + t + '</span>' : '') + '</span></button></li>'; }).join('') + '</ol>';
}
/** Dlaždice systémů: obrázek, stav a jeden další krok; co jde udělat teď, je první. */
export const systemyHtml = () => '<div class="ar-dlm">' + CIL.systemy.filter((s) => s.z === 'ted').concat(CIL.systemy.filter((s) => s.z !== 'ted')).map((s) => '<button type="button" class="ar-dl" data-ar-stranka="' + esc(s.karta) + '">' + img(s.o, 56) +
  '<span class="ar-dl__t"><b>' + esc(s.n) + '</b><small>' + esc(s.ted) + '</small>' + (s.krok ? '<span class="ar-dl__k">' + esc(s.krok) + '</span>' : '') + '</span>' +
  (ZN[s.z] ? '<span class="ar-zn ar-zn--' + ZN[s.z][1] + '">' + ZN[s.z][0] + '</span>' : '') + '</button>').join('') + '</div>';

/** Klíče a krabice: kolik mám a na co čekají, důvod po rozkliknutí. */
export const setriHtml = () => '<ul class="ar-se-m">' + CIL.setri.map((k) => '<li><details class="ar-se"><summary>' + img(k.o, 52) + '<span class="ar-se__t"><b>' + esc(k.n) + ' <span class="cisla">' + esc(k.mam) + '</span></b><small>' + esc(k.az) + '</small></span></summary><p>' +
  esc(k.proc) + (k.pojistka ? ' <b>Pojistka:</b> ' + esc(k.pojistka) : '') + '</p></details></li>').join('') + '</ul>';

export const planHtml = () => '<p>' + esc(CIL.uvod) + '</p><ol class="ar-et">' + CIL.etapy.map((e, i) => '<li class="' + (i ? '' : 'je-ted') + '">' + (e.o ? img(e.o, 52) : '') + '<div><small>' + esc(e.kdy) + '</small><b>' + esc(e.n) + '</b><p>' + esc(e.t) + '</p></div></li>').join('') + '</ol>' +
  '<h4 class="ar-por__nadpis">Než něco spotřebuješ</h4><ol class="ar-seznam">' + CIL.pravidla.map((t) => '<li>' + esc(t) + '</li>').join('') + '</ol>';
