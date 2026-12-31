// Archero → Postava (24. 12. 2026, přepracováno 31. 12.): co mám na sobě a kam to míří, systémy účtu, klíče a dlouhodobý plán.
// Čisté funkce data → HTML; data js/archero_cil_data.js. Pohled na postavu má sloty rozmístěné jako obrazovka Equipment ve hře,
// postavaHtml používá i karta PvP (sloty bez tlačítek).

import { esc } from './pomocne.js';
import { CIL } from './archero_cil_data.js';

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
/** Kam vede klepnutí: systém s vlastní kartou ji otevře rovnou (další krok má nahoře), ostatní malé okno. */
const klepni = (x, klic) => (x.karta ? 'data-ar-otazka="' + esc(x.karta) : 'data-ar-detail="' + klic) + '"';
/** Slot účtu: co je nasazené, malý obrázek = čím se to nahradí. */
function slotUctu(s, jmeno, strana, klic) {
  if (!s) return '';
  const y = s.y && CIL.systemy.find((x) => x.id === s.y);
  return '<li><button type="button" class="ar-po__s ar-po__s--' + strana + (s.cil ? ' ar-po__s--cil' : '') + '" ' + (y ? klepni(y, 'y:' + y.id) : klepni(s, 'p:' + klic)) + '><span class="ar-po__o">' + img(s.o, 72, '') + (s.cil ? img(s.cil.o, 30, '') : '') + '</span>' +
    '<div><small>' + esc(jmeno) + '</small><b>' + esc(s.n) + '</b><span>' + esc(s.ted) + (s.cil ? ' → ' + esc(s.cil.n) : '') + '</span></div></button></li>';
}

/** Postava se sloty kolem: { stred, popis, sloty: { zbran … kniha }, pod: [{ …, j }] }. */
export function postavaHtml(p, slotHtml = slot) {
  const sloupec = (pole, strana) => '<ul class="ar-po__sl">' + pole.map(([k, n]) => slotHtml(p.sloty[k], n, strana, k)).join('') + '</ul>';
  return '<div class="ar-po"><div class="ar-po__m">' + sloupec(LEVE, 'l') +
    '<figure class="ar-po__h"><img src="' + obr(p.stred) + '" alt="' + esc(p.popis) + '" loading="lazy" width="440" height="610"><figcaption>' + esc(p.popis) + '</figcaption></figure>' +
    sloupec(PRAVE, 'p') + '</div><ul class="ar-po__pod">' + slotHtml(p.sloty.kniha, 'Spellbook', 'd', 'kniha') + (p.pod || []).map((x) => slotHtml(x, x.j, 'd', x.id)).join('') + '</ul></div>';
}
export const postavaUctuHtml = () => postavaHtml(CIL.postava, slotUctu);

const ZN = { ted: ['Teď', 'ano'], cekat: ['Počká', 'mozna'], ok: ['Hotovo', 'ok'] };
/** Dlaždice systémů: obrázek, stav a jeden další krok. */
export const systemyHtml = () => '<div class="ar-dlm">' + CIL.systemy.map((s) => '<button type="button" class="ar-dl" ' + klepni(s, 'y:' + s.id) + '>' + img(s.o, 56) +
  '<span class="ar-dl__t"><b>' + esc(s.n) + '</b><small>' + esc(s.ted) + '</small>' + (s.krok ? '<span class="ar-dl__k">' + esc(s.krok) + '</span>' : '') + '</span>' +
  (ZN[s.z] ? '<span class="ar-zn ar-zn--' + ZN[s.z][1] + '">' + ZN[s.z][0] + '</span>' : '') + '</button>').join('') + '</div>';

const pary = (x) => [['Teď', x.ted], ['Cíl', x.cil && (x.cil.n || x.cil)], ['Další krok', x.krok], ['Chybí', x.chybi], ['Nech si', x.nech], ['Můžeš spotřebovat', x.krmivo]].filter((p) => p[1]);
const detail = (x) => ({ nazev: x.n, obr: x.o, maly: true, snimek: x.foto, podnadpis: '', text: [{ pary: pary(x) }].concat(x.detail && x.detail.length ? [x.detail] : [], x.odkaz ? [{ odkaz: x.odkaz }] : []) });
/** Další krok systému, kterému karta patří – první věc v kartě. */
export const krokKarty = (id) => { const s = CIL.systemy.find((x) => x.karta === id); return s ? pary(s) : null; };
export function detailSlotu(k) {
  const s = CIL.postava.sloty[k] || CIL.postava.pod.find((x) => x.id === k);
  return s && detail(s);
}
export function detailSystemu(id) {
  const s = CIL.systemy.find((x) => x.id === id);
  return s && detail(s);
}

/** Klíče a krabice: kolik mám a na co čekají, důvod po rozkliknutí. */
export const setriHtml = () => '<ul class="ar-se-m">' + CIL.setri.map((k) => '<li><details class="ar-se"><summary>' + img(k.o, 52) + '<span class="ar-se__t"><b>' + esc(k.n) + ' <span class="cisla">' + esc(k.mam) + '</span></b><small>' + esc(k.az) + '</small></span></summary><p>' +
  esc(k.proc) + (k.pojistka ? ' <b>Pojistka:</b> ' + esc(k.pojistka) : '') + '</p></details></li>').join('') + '</ul>';

export const planHtml = () => '<p>' + esc(CIL.uvod) + '</p><ol class="ar-et">' + CIL.etapy.map((e, i) => '<li class="' + (i ? '' : 'je-ted') + '">' + (e.o ? img(e.o, 52) : '') + '<div><small>' + esc(e.kdy) + '</small><b>' + esc(e.n) + '</b><p>' + esc(e.t) + '</p></div></li>').join('') + '</ol>' +
  '<h4 class="ar-por__nadpis">Než něco spotřebuješ</h4><ol class="ar-seznam">' + CIL.pravidla.map((t) => '<li>' + esc(t) + '</li>').join('') + '</ol>';
