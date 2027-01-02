// Archero → Úkoly (21. 12. 2026): jednorázové a týdenní úkoly – Hotovo / Nebudu / Později. Data js/archero_ukoly_data.js. Denní věci se od 2. 1. 2027
// neodškrtávají (Michal: „nebudu tam zaklikávat, co jsem za den udělal“), jsou jako obyčejný seznam na záložce Farmení (denniHtml).
// Stav se uloží hned do zařízení a přes motor (archeroUkoly, archeroUkolyUlozit) do ARCHERO/ukoly.json, ať je stejný na mobilu i na PC;
// starší motor akce nezná → stav zůstane jen v zařízení a stránka to řekne. Novější klepnutí vyhrává (kdy).

import { zmeneno, umiMotor } from './stav.js';
import { esc, uloziste } from './pomocne.js';
import { segment, toast, kopiruj } from './ui.js';
import { volej } from './api.js';
import { IKONY } from './ikony.js';
import { FRONTY, KDY } from './archero_ukoly_data.js';
import { ukolyKTematu } from './archero_stranky.js';

const KLIC = 'asistent.volby.archeroUkoly';
const H = 3600e3, DEN = 24 * H, RESET = 16 * H; // herní den začíná v 16:00 UTC = 17:00 u nás (v létě 18:00)
const DNY = ['ne', 'po', 'út', 'st', 'čt', 'pá', 'so'];
const STAVY = { hotovo: 'Hotovo', nebudu: 'Nebudu', pozdeji: 'Později' };

// ---------------------------------------------------------------- čas a stav úkolu (čisté)

const zacatekDne = (ted) => Math.floor((ted - RESET) / DEN) * DEN + RESET;
/** Od kdy platí zaškrtnutí opakovaného úkolu: dnešní 17:00, u týdenního poslední den obnovy. */
function zacatekObdobi(u, ted) {
  let z = zacatekDne(ted);
  if (u.opak === 'tyden') while (new Date(z).getUTCDay() !== u.den) z -= DEN;
  return z;
}
export const konec = (u) => { const [r, m, d] = u.do.split('-').map(Number); return Date.UTC(r, m - 1, d) + (u.utc != null ? u.utc * H : RESET); }; // utc = konec v jinou hodinu než 17:00
/** Karty samy zapomenou, co skončilo: položka seznamu s `do` po konci zmizí, `pak: { od, …nové hodnoty }` přepíše text. */
export function orez(u, ted) {
  if (!u || typeof u !== 'object') return;
  if (Array.isArray(u)) for (let i = u.length - 1; i >= 0; i--) if (u[i] && u[i].do && ted >= konec(u[i])) u.splice(i, 1);
  if (u.pak && ted >= konec({ do: u.pak.od })) { const { od, ...nove } = u.pak; delete u.pak; Object.assign(u, nove); }
  Object.values(u).forEach((x) => orez(x, ted));
}
/** Úkol ještě na něco čeká. `od` = kdy se sám přesune mezi dnešní (ISO čas), bez něj čeká na Michala. */
const ceka = (u, ted) => !!u.az && !(u.od && ted >= Date.parse(u.od));
const herniDen = (ted) => new Date(zacatekDne(ted) + DEN).getUTCDay();

export function stavUkolu(u, stavy, ted) {
  const s = stavy[u.id];
  if (!s || s.stav === 'zbyva') return '';
  if (u.opak === 'den') return ''; // denní věci se neodškrtávají, staré zaškrtnutí neplatí
  return u.opak && s.stav !== 'nebudu' && s.kdy < zacatekObdobi(u, ted) ? '' : s.stav;
}
/** hotovo | nebudu | pozdeji | skoncilo | nebezi (dnes není) | potom (na něco čeká) | ted */
export function skupina(u, stavy, ted) {
  const st = stavUkolu(u, stavy, ted), pryc = u.do && ted >= konec(u);
  return (st === 'pozdeji' && pryc ? '' : st) || (pryc ? 'skoncilo' : u.dny && !u.dny.includes(herniDen(ted)) ? 'nebezi' : ceka(u, ted) ? 'potom' : 'ted');
}
/** Kdy se výběr nejblíž změní sám: konec nebo začátek úkolu, nový herní den, `navic` = konce nabídek. */
export function dalsiZmena(ted, navic) {
  const casy = FRONTY.flatMap((f) => f.ukoly.flatMap((u) => [u.do ? konec(u) : 0, u.od ? Date.parse(u.od) : 0]));
  return Math.min(...casy.concat(navic, zacatekDne(ted) + DEN).filter((t) => t > ted));
}

// ---------------------------------------------------------------- uložení

const nacteno = uloziste.cti(KLIC) || {};
const s = { stavy: nacteno.stavy || {}, cekaji: nacteno.cekaji || {} };
const v = { filtr: 'zbyva', drzene: new Set(), otevrene: new Set(), kroky: [] };
let casovac = 0, bezi = false, chyba = false, cteno = 0;
const uloz = () => uloziste.pis(KLIC, s);

function slouc(ze) {
  Object.keys(ze || {}).forEach((id) => { if (!s.stavy[id] || ze[id].kdy > s.stavy[id].kdy) s.stavy[id] = ze[id]; });
}
async function odesli() {
  if (bezi || !umiMotor('archeroUkolyUlozit') || !Object.keys(s.cekaji).length) return;
  bezi = true;
  const davka = Object.assign({}, s.cekaji);
  try {
    const r = await volej('archeroUkolyUlozit', { zmeny: davka });
    Object.keys(davka).forEach((id) => { if (s.cekaji[id] && s.cekaji[id].kdy === davka[id].kdy) delete s.cekaji[id]; });
    slouc(r.stavy);
    chyba = false;
  } catch (e) { chyba = true; }
  bezi = false;
  uloz();
  zmeneno();
  if (Object.keys(s.cekaji).length) naplanuj(chyba ? 30e3 : 900);
}
function naplanuj(za = 900) { clearTimeout(casovac); casovac = setTimeout(odesli, za); }

/** Stav z druhého zařízení: po otevření záložky a pak nejdřív za 5 minut. Co je tu novější, pošle se zpátky. */
async function dotahni() {
  if (!umiMotor('archeroUkoly') || Date.now() - cteno < 5 * 60e3) return;
  cteno = Date.now();
  try {
    const r = await volej('archeroUkoly', {});
    slouc(r.stavy);
    Object.keys(s.stavy).forEach((id) => { if (!r.stavy[id] || r.stavy[id].kdy < s.stavy[id].kdy) s.cekaji[id] = s.stavy[id]; });
    chyba = false;
    uloz();
    if (Object.keys(s.cekaji).length) naplanuj();
  } catch (e) { chyba = true; }
  zmeneno();
}
window.addEventListener('storage', (e) => {
  if (e.key !== KLIC) return;
  const n = uloziste.cti(KLIC) || {};
  slouc(n.stavy); s.cekaji = n.cekaji || {};
  zmeneno();
});

function zmen(id, stav) {
  const zaznam = { stav, kdy: Date.now() };
  s.stavy[id] = zaznam; s.cekaji[id] = zaznam;
  v.drzene.add(id); // zůstane na místě, dokud se nepřepne filtr – seznam pod prstem neposkočí
  uloz();
  naplanuj();
}

// ---------------------------------------------------------------- vykreslení (31. 12. 2026: Michal „zmatečné a nepřehledné“ → nejdřív pár kroků, rutina, zbytek sbalený)

const obr = (n) => 'archero/' + n + '.jpg';
const KROKU = 5;
/** Co udělat teď: nejvýš pět kroků. Priorita 4 (dává energii na ostatní), končící do 24 hodin, pak priorita (3 zásadní, 2 důležité, 1 běžné), bližší konec, pořadí
 *  v datech. Bez denní rutiny, bez úkolů čekajících na jiný (`po`) a nejvýš dva z jedné fronty, pokud nekončí. */
export function vyberTed(stavy, ted, fronty = FRONTY) {
  const splneno = (id) => stavy[id] && stavy[id].stav === 'hotovo';
  const brzy = (u) => (u.priorita === 4 ? 2 : u.do && konec(u) - ted < DEN ? 1 : 0);
  const kand = fronty.flatMap((f, i) => f.ukoly.map((u, j) => ({ f, u, p: i * 100 + j })))
    .filter(({ u }) => u.opak !== 'den' && u.priorita !== 0 && skupina(u, stavy, ted) === 'ted' && (u.po || []).every(splneno))
    .sort((a, b) => brzy(b.u) - brzy(a.u) || (b.u.priorita || 1) - (a.u.priorita || 1) || (a.u.do ? konec(a.u) : Infinity) - (b.u.do ? konec(b.u) : Infinity) || a.p - b.p);
  const zFronty = {};
  return kand.filter(({ f, u }) => brzy(u) || (zFronty[f.id] = (zFronty[f.id] || 0) + 1) <= 2).slice(0, KROKU);
}
/** Kroky na obrazovce: odškrtnutý zůstane na místě s možností vrátit a pod posledním přibude další. */
function krokyTed(ted) {
  const nove = vyberTed(s.stavy, ted), vse = FRONTY.flatMap((f) => f.ukoly.map((u) => ({ f, u })));
  const drzi = v.kroky.map((id) => vse.find((x) => x.u.id === id)).filter((x) => x && (v.drzene.has(x.u.id) || nove.some((n) => n.u === x.u)));
  const vysl = drzi.concat(nove.filter((n) => !drzi.some((x) => x.u === n.u)));
  v.kroky = vysl.map((x) => x.u.id);
  return vysl;
}

/** Stav kroku na Přehledu podle jeho úkolů: 'hotovo' (stačí jeden), 'nebudu' (všechny odmítnuté), '' = pořád na řadě. */
export function vyrizeno(u) { dotahni(); const st = [].concat(u).map((id) => (s.stavy[id] || {}).stav); return st.includes('hotovo') ? 'hotovo' : st.every((x) => x === 'nebudu') ? 'nebudu' : ''; }
/** Co skončí nejpozději v nejbližších dvou 17:00 a na Přehledu ještě není (`mimo` = úkoly z Co teď). */
export function konciHtml(mimo) {
  const ted = Date.now(), pole = FRONTY.flatMap((f) => f.ukoly.map((u) => ({ f, u }))).filter(({ u }) => u.do && u.opak !== 'den' && !mimo.includes(u.id) && konec(u) <= zacatekDne(ted) + 2 * DEN && ['ted', 'potom'].includes(skupina(u, s.stavy, ted))).sort((a, b) => konec(a.u) - konec(b.u) || (b.u.priorita ?? 1) - (a.u.priorita ?? 1));
  return pole.length ? '<h4 class="ar-konci">Brzy končí</h4><ul class="ar-tedm">' + pole.map(({ f, u }) => '<li><button type="button" data-ar-stranka="' + esc([].concat(u.stranka || u.otazka || f.otazka)[0]) + '"><img src="' + obr(u.o) + '" alt="" loading="lazy" width="52" height="52"><span><b>' + esc(u.co) + '</b><span class="ar-uk__stitky">' + termin(u, ted) + '</span></span></button></li>').join('') + '</ul>' : '';
}
/** Filtr a rozbalené řádky Úkolů pro návrat na místo (js/archero.js): bez parametru je vrátí, s ním nastaví. */
export function vyberUkolu(n) { if (n) { v.filtr = n.filtr; v.otevrene = new Set(n.otevrene); } return { filtr: v.filtr, otevrene: [...v.otevrene] }; }
/** Štítek s termínem kroku na Přehledu: „od …“, dokud nezačne, potom „do …“. */
export function terminKroku(x, ted) {
  const od = x.od ? Date.parse(x.od) : 0; if (od > ted) { const d = new Date(od); return '<span class="ar-uk__st">od ' + DNY[d.getDay()] + ' ' + d.getDate() + '. ' + (d.getMonth() + 1) + '. ' + d.getHours() + ':00</span>'; }
  return x.do ? termin(x, ted) : '';
}
function termin(u, ted) {
  const d = new Date(konec(u));
  return '<span class="ar-uk__st' + (konec(u) - ted < DEN ? ' ar-uk__st--spech' : ' ar-uk__st--do') + '">do ' + DNY[d.getDay()] + ' ' + d.getDate() + '. ' + (d.getMonth() + 1) + '. ' + d.getHours() + ':00</span>';
}
const tlacitko = (u, st, k, obsah) => '<button type="button" class="ar-uk__b ar-uk__b--' + k + '" data-ar-ukol="' + u.id + '" data-ar-stav="' + k + '" aria-pressed="' + (st === k) + '" aria-label="' + esc(STAVY[k] + ': ' + u.co) + '">' + obsah + '</button>';

/** Řádek úkolu: obrázek, název a kolečko Hotovo. Postup, cena a ostatní volby se rozbalí klepnutím. */
function ukolHtml(u, ted, otazka, krok) {
  const st = stavUkolu(u, s.stavy, ted), g = skupina(u, s.stavy, ted), klic = (krok ? 'k:' : 'u:') + u.id;
  const cas = g === 'skoncilo' ? '<span class="ar-uk__st">skončilo</span>' : g === 'nebezi' ? '<span class="ar-uk__st">dnes neběží</span>' : u.do ? termin(u, ted) : '';
  const nahore = cas + (ceka(u, ted) ? '<span class="ar-uk__st ar-uk__st--az">' + esc(u.az) + '</span>' : krok && u.cena ? '<span class="ar-uk__st">' + esc(u.cena) + '</span>' : '');
  const dole = (u.cena && !(krok && !ceka(u, ted)) ? '<span class="ar-uk__st">' + esc(u.cena) + '</span>' : '') + (u.zisk ? '<span class="ar-uk__st ar-uk__st--zisk">' + esc(u.zisk) + '</span>' : '');
  return '<li class="ar-uk' + (krok ? ' ar-uk--krok' : '') + (st ? ' ar-uk--' + st : '') + '" data-ar-klic="' + klic + '"><details data-ar-otevri="' + klic + '"' + (v.otevrene.has(klic) ? ' open' : '') + '><summary><img src="' + obr(u.o) + '" alt="" width="52" height="52">' +
      '<span class="ar-uk__t"><b>' + esc(u.co) + '</b>' + (krok && u.kratce ? '<span class="ar-uk__k">' + esc(u.kratce) + '</span>' : '') + (nahore ? '<span class="ar-uk__stitky">' + nahore + '</span>' : '') + '</span></summary>' +
    '<div class="ar-uk__vice"><p>' + esc(u.jak) + '</p>' + (u.kde ? '<small>' + esc(u.kde) + '</small>' : '') + (dole ? '<div class="ar-uk__stitky">' + dole + '</div>' : '') +
      '<div class="ar-uk__tl">' + tlacitko(u, st, 'pozdeji', STAVY.pozdeji) + tlacitko(u, st, 'nebudu', STAVY.nebudu) +
      (u.stranka || u.otazka || (krok && otazka) ? '<button type="button" class="ar-uk__vic" data-ar-stranka="' + esc([].concat(u.stranka || u.otazka || otazka)[0]) + '">Otevřít stránku</button>' : '') + '</div></div></details>' +
    tlacitko(u, st, 'hotovo', IKONY.fajfka) + '</li>';
}

function frontaHtml(f, ted, kroky) {
  const sk = (u) => skupina(u, s.stavy, ted), videt = f.ukoly.filter((u) => u.opak !== 'den' && !(v.filtr === 'zbyva' && kroky.some((x) => x.u === u)));
  const ukaz = (u, g) => (v.filtr === 'vse' || g === (v.filtr === 'zbyva' ? 'ted' : v.filtr) || v.drzene.has(u.id));
  const potom = v.filtr === 'zbyva' ? videt.filter((u) => ceka(u, ted) && (sk(u) === 'potom' || v.drzene.has(u.id))) : [];
  const hned = videt.filter((u) => !potom.includes(u) && ukaz(u, sk(u)));
  if (!hned.length && !potom.length) return '';
  const ul = (a, potomni) => '<ul class="ar-uky"' + (potomni ? ' data-ar-potom' : '') + '>' + a.map((u) => ukolHtml(u, ted, f.otazka)).join('') + '</ul>';
  const pocet = v.filtr === 'zbyva' ? [hned.length && hned.length + ' teď', potom.length && potom.length + ' později'].filter(Boolean).join(' · ') : String(hned.length), klic = 'f:' + f.id;
  return '<details class="ar-fr" id="ar-fr-' + f.id + '" data-ar-otevri="' + klic + '"' + (v.otevrene.has(klic) ? ' open' : '') + '><summary data-ar-klic="' + klic + '"><img src="' + obr(f.o) + '" alt="" width="44" height="44"><b>' + esc(f.nazev) + '</b><small>' + pocet + '</small></summary><div class="ar-fr__t">' +
    (f.uvod ? '<p class="ar-fr__uvod">' + esc(f.uvod) + '</p>' : '') + (hned.length ? ul(hned) : '') + (potom.length ? '<h4 class="ar-fr__potom">Až později</h4>' + ul(potom, true) : '') +
    (v.filtr === 'zbyva' && f.nedelat.length ? '<div class="ar-fr__ne"><b>Nedělat</b><ul>' + f.nedelat.map((t) => '<li>' + esc(t) + '</li>').join('') + '</ul></div>' : '') +
    '<button type="button" class="ar-uk__vic" data-ar-stranka="' + f.otazka + '">Otevřít stránku</button></div></details>';
}

/** Každý den v pořadí, jak to hrát: jen co dnes opravdu běží. Nic se neodškrtává. Klan je první, ať se počítají Clan Quests. */
export function denniHtml(eventy) {
  const ted = Date.now(), fronty = FRONTY.filter((f) => f.id === 'den').concat(FRONTY.filter((f) => f.id !== 'den'));
  const vse = fronty.flatMap((f) => f.ukoly).filter((u) => u.opak === 'den' && !['nebezi', 'skoncilo', 'potom'].includes(skupina(u, s.stavy, ted)));
  const navic = eventy.filter((e) => !vse.some((u) => u.co.startsWith(e.n)));
  const radek = (u) => { const kam = [].concat(u.stranka || u.otazka || (u.dny ? 'denni' : ''))[0], t = img(u.o) + '<span><b>' + esc(u.co) + '</b>' + (u.cena ? '<em>' + esc(u.cena) + '</em>' : '') + '<small>' + esc(u.jak || u.kde) + '</small></span>';
    return '<li data-ar-klic="r:' + u.id + '">' + (kam ? '<button type="button" data-ar-stranka="' + esc(kam) + '">' + t + '</button>' : '<div>' + t + '</div>') + '</li>'; };
  const img = (o) => '<img src="' + obr(o) + '" alt="" loading="lazy" width="48" height="48">';
  return '<ol class="ar-denm">' + vse.map(radek).join('') + '</ol>' + (navic.length ? '<p class="ar-denm__n">Dnes běží i ' + navic.map((e) => esc(e.n) + ': ' + esc(e.v.charAt(0).toLowerCase() + e.v.slice(1))).join(', ') + '.</p>' : '');
}

/** Úkoly na stránce tématu: stejné řádky, stav i termín jako na záložce Úkoly. Nejdřív co jde teď, pak co na něco čeká, hotové dole. */
export function ukolyTematuHtml(id) {
  dotahni();
  const ted = Date.now(), POR = { ted: 0, nebezi: 1, potom: 2, pozdeji: 3, hotovo: 4, nebudu: 5 };
  const pole = ukolyKTematu(id).map((x, i) => ({ u: x.u, i, g: skupina(x.u, s.stavy, ted) })).filter((x) => x.g !== 'skoncilo').sort((a, b) => POR[a.g] - POR[b.g] || (b.u.priorita || 1) - (a.u.priorita || 1) || a.i - b.i);
  return pole.length ? '<ul class="ar-uky">' + pole.map((x) => ukolHtml(x.u, ted)).join('') + '</ul>' : '<p>Teď tu není nic k udělání.</p>';
}

/** Záložka Úkoly. `nedelej` = krátký pás věcí, které teď nesmí padnout: [{ o, n, t }]. */
export function dnesHtml(nedelej) {
  dotahni();
  const ted = Date.now(), kroky = krokyTed(ted);
  const vse = FRONTY.flatMap((f) => f.ukoly.filter((u) => u.opak !== 'den').map((u) => ({ f, u, g: skupina(u, s.stavy, ted) })));
  const n = (g) => vse.filter((x) => x.g === g).length;
  const fronty = FRONTY.map((f) => frontaHtml(f, ted, kroky)).join('');
  const umi = umiMotor('archeroUkolyUlozit');
  const ulozeno = !umi ? 'Zaškrtnutí drží zatím jen v tomhle zařízení.' : chyba ? 'Neuložilo se, zkusím to znovu.' : 'Zaškrtnutí je stejné na mobilu i na PC.';
  return '<div class="ar-ukoly" data-ar-vyber="' + v.filtr + '"><div class="ar-dnes"><section class="card ar-ted"><h2 class="ar-h">Na řadě <small>odškrtnout nic nemusíš</small></h2>' +
      (kroky.length ? '<ol class="ar-uky">' + kroky.map((x) => ukolHtml(x.u, ted, x.f.otazka, true)).join('') + '</ol>' : '<p>Všechno důležité máš hotové.</p>') + '</section>' +
    '<div class="ar-dnes__b">' +
    (nedelej && nedelej.length ? '<section class="card"><h3 class="ar-h">Zatím nech být</h3><ul class="ar-ne">' + nedelej.map((x) => '<li><img src="' + obr(x.o) + '" alt="" loading="lazy" width="52" height="52"><span><b>' + esc(x.n) + '</b><small>' + esc(x.t) + '</small></span></li>').join('') + '</ul></section>' : '') + '</div></div>' +
    '<section class="card ar-dalsi"><h3 class="ar-h">Další úkoly <small>klepni na téma</small></h3>' +
      segment([['zbyva', 'Zbývá', Math.max(0, n('ted') - kroky.filter((x) => skupina(x.u, s.stavy, ted) === 'ted').length + n('potom'))], ['hotovo', 'Hotovo', n('hotovo')], ['pozdeji', 'Později', n('pozdeji')], ['nebudu', 'Nebudu', n('nebudu')]], v.filtr, 'data-ar-filtr', 'Co ukázat') +
      '<div class="ar-frm">' + (fronty || '<p>V tomhle výběru nic není.</p>') + '</div>' +
      '<p class="ar-uk-pata" data-ar-klic="pata">Stav účtu ' + esc(KDY) + '. ' + ulozeno + ' <button type="button" class="ar-uk__vic" data-ar-kopie="1">Zkopírovat stav pro Clauda</button></p></section></div>';
}

/** Překreslí obsah záložky. Při stejném výběru vymění jen změněné kusy (data-ar-klic) – klepnutí nic neposune a obrázky nebliknou. */
export function prekresli(el, html) {
  const t = document.createElement('template');
  t.innerHTML = html;
  const kusy = (x) => [...x.querySelectorAll('[data-ar-klic]')];
  const klice = (pole) => pole.map((x) => x.dataset.arKlic + (x.closest('[data-ar-potom]') ? '~' : '')).join(); // ~ = úkol pod „Až později“
  const vyber = (x) => { const e = x.querySelector('.ar-ukoly'); return e ? e.dataset.arVyber : ''; };
  const a = kusy(el), b = kusy(t.content);
  if (!vyber(el) || vyber(el) !== vyber(t.content) || klice(a) !== klice(b)) { el.replaceChildren(t.content); return; }
  const seg = el.querySelector('.segment'), novy = t.content.querySelector('.segment');
  if (seg && novy && seg.outerHTML !== novy.outerHTML) seg.replaceWith(novy);
  a.forEach((x, i) => {
    if (x.outerHTML === b[i].outerHTML) return;
    const f = x.contains(document.activeElement) ? document.activeElement.dataset : {};
    x.replaceWith(b[i]);
    const vybrat = '[data-ar-ukol="' + f.arUkol + '"][data-ar-stav="' + f.arStav + '"]';
    const zpet = !f.arUkol ? null : b[i].matches(vybrat) ? b[i] : b[i].querySelector(vybrat);
    if (zpet) zpet.focus({ preventScroll: true });
  });
}
// Rozbalený úkol nebo téma zůstane rozbalené i po překreslení.
document.addEventListener('toggle', (e) => {
  const k = e.target.dataset && e.target.dataset.arOtevri;
  if (k) v.otevrene[e.target.open ? 'add' : 'delete'](k);
}, true);

export function stavText() {
  const ted = Date.now(), r = ['Archero, stav úkolů ' + new Date(ted).toLocaleString('cs-CZ', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' })];
  Object.keys(STAVY).forEach((k) => {
    const a = FRONTY.flatMap((f) => f.ukoly.filter((u) => skupina(u, s.stavy, ted) === k).map((u) => '- ' + f.nazev + ': ' + u.co + ' [' + u.id + ']'));
    if (a.length) r.push('', STAVY[k] + ':', ...a);
  });
  return r.length > 1 ? r.join('\n') : '';
}

/** Odchod ze záložky: hotové kroky zmizí a seznam se příště složí znovu. */
export function uklidUkoly() { v.drzene.clear(); v.kroky = []; }

/** Klepnutí na úkol, filtr nebo kopii. true = vyřízeno. */
export function klikUkoly(d) {
  if (d.arUkol) {
    const u = FRONTY.flatMap((f) => f.ukoly).find((x) => x.id === d.arUkol);
    zmen(u.id, stavUkolu(u, s.stavy, Date.now()) === d.arStav ? 'zbyva' : d.arStav);
  } else if (d.arFiltr) { v.filtr = d.arFiltr; v.drzene.clear(); }
  else if (d.arKopie) {
    const t = stavText();
    if (t) kopiruj(t, 'Stav úkolů zkopírovaný'); else toast('Zatím není nic zaškrtnuté.');
    return true;
  } else return false;
  zmeneno();
  return true;
}
/** Z hledání: rozbalí téma i úkol, ať je v jakémkoliv stavu. Vrátí klíč řádku k ukázání. */
export function najdiUkol(fronta, id) {
  uklidUkoly();
  const u = FRONTY.flatMap((f) => f.ukoly).find((x) => x.id === id), ted = Date.now();
  if (u && u.opak === 'den') return 'r:' + id; // denní věci jsou na záložce Farmení
  if (u && vyberTed(s.stavy, ted).some((x) => x.u === u)) { v.filtr = 'zbyva'; v.otevrene.add('k:' + id); return 'k:' + id; }
  const g = u ? skupina(u, s.stavy, ted) : 'ted';
  v.filtr = ['hotovo', 'pozdeji', 'nebudu'].includes(g) ? g : 'zbyva';
  v.otevrene.add('f:' + fronta);
  if (u) v.otevrene.add('u:' + id);
  return u ? 'u:' + id : 'f:' + fronta;
}
