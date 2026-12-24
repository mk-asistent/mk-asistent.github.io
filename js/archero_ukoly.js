// Archero → Co teď (21. 12. 2026): úkoly na všech frontách k zaškrtávání – Hotovo / Nebudu / Později. Data js/archero_ukoly_data.js.
// Stav se uloží hned do zařízení a přes motor (archeroUkoly, archeroUkolyUlozit) do ARCHERO/ukoly.json, ať je stejný na mobilu i na PC;
// starší motor akce nezná → stav zůstane jen v zařízení a stránka to řekne. Novější klepnutí vyhrává (kdy).

import { zmeneno, umiMotor } from './stav.js';
import { esc, uloziste } from './pomocne.js';
import { segment, toast, kopiruj } from './ui.js';
import { volej } from './api.js';
import { FRONTY, KDY } from './archero_ukoly_data.js';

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
/** Úkol ještě na něco čeká. `od` = kdy se sám přesune mezi dnešní (ISO čas), bez něj čeká na Michala. */
const ceka = (u, ted) => !!u.az && !(u.od && ted >= Date.parse(u.od));
const herniDen = (ted) => new Date(zacatekDne(ted) + DEN).getUTCDay();

export function stavUkolu(u, stavy, ted) {
  const s = stavy[u.id];
  if (!s || s.stav === 'zbyva') return '';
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
const v = { filtr: 'zbyva', fronta: '', drzene: new Set() };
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

// ---------------------------------------------------------------- vykreslení

const obr = (n) => 'archero/' + n + '.jpg';
function termin(u, ted) {
  const d = new Date(konec(u));
  return '<span class="ar-uk__st' + (konec(u) - ted < DEN ? ' ar-uk__st--spech' : ' ar-uk__st--do') + '">do ' + DNY[d.getDay()] + ' ' + d.getDate() + '. ' + (d.getMonth() + 1) + '. ' + d.getHours() + ':00</span>';
}
function ukolHtml(u, ted, otazka) {
  const st = stavUkolu(u, s.stavy, ted), g = skupina(u, s.stavy, ted);
  const stitky = (u.cena ? '<span class="ar-uk__st ar-uk__st--cena">' + esc(u.cena) + '</span>' : '') + (u.zisk ? '<span class="ar-uk__st ar-uk__st--zisk">' + esc(u.zisk) + '</span>' : '') +
    (g === 'skoncilo' ? '<span class="ar-uk__st">skončilo</span>' : u.do ? termin(u, ted) : '') + (g === 'nebezi' ? '<span class="ar-uk__st">dnes neběží</span>' : '') +
    (ceka(u, ted) ? '<span class="ar-uk__st ar-uk__st--az">' + esc(u.az) + '</span>' : '');
  return '<li class="ar-uk' + (st ? ' ar-uk--' + st : '') + '" data-ar-klic="' + u.id + '"><img src="' + obr(u.o) + '" alt="" width="44" height="44"><div class="ar-uk__t"><b>' + esc(u.co) + '</b><p>' + esc(u.jak) + '</p>' +
    (u.kde ? '<small>' + esc(u.kde) + '</small>' : '') + (stitky ? '<div class="ar-uk__stitky">' + stitky + '</div>' : '') +
    '<div class="ar-uk__tl">' + Object.keys(STAVY).map((k) => '<button type="button" class="ar-uk__b ar-uk__b--' + k + '" data-ar-ukol="' + u.id + '" data-ar-stav="' + k + '" aria-pressed="' + (st === k) + '" aria-label="' + esc(STAVY[k] + ': ' + u.co) + '">' + STAVY[k] + '</button>').join('') +
    (u.otazka && u.otazka !== otazka ? '<button type="button" class="ar-uk__vic" data-ar-otazka="' + esc(u.otazka) + '">Podrobně</button>' : '') + '</div></div></li>';
}

function frontaHtml(f, ted) {
  const sk = (u) => skupina(u, s.stavy, ted);
  const ukaz = (u, g) => (v.filtr === 'vse' || g === (v.filtr === 'zbyva' ? 'ted' : v.filtr) || v.drzene.has(u.id));
  const potom = v.filtr === 'zbyva' ? f.ukoly.filter((u) => ceka(u, ted) && (sk(u) === 'potom' || v.drzene.has(u.id))) : [];
  const hned = f.ukoly.filter((u) => !potom.includes(u) && ukaz(u, sk(u)));
  if (!hned.length && !potom.length && !v.fronta) return '';
  const zbyva = f.ukoly.filter((u) => sk(u) === 'ted').length;
  const nedelat = (v.filtr === 'zbyva' || v.filtr === 'vse') && f.nedelat.length;
  const ul = (a, potomni) => '<ul class="ar-uky"' + (potomni ? ' data-ar-potom' : '') + '>' + a.map((u) => ukolHtml(u, ted, f.otazka)).join('') + '</ul>';
  return '<section class="card ar-fr" id="ar-fr-' + f.id + '"><h3 class="ar-h" data-ar-klic="f-' + f.id + '"><img src="' + obr(f.o) + '" alt="" width="32" height="32">' + esc(f.nazev) + '<small>' + (zbyva ? 'zbývá ' + zbyva : 'teď nic nezbývá') + '</small></h3>' +
    '<p class="ar-fr__uvod">' + esc(f.uvod) + '</p>' + (hned.length ? ul(hned) : potom.length ? '' : '<p class="ar-fr__nic">V tomhle výběru tu nic není.</p>') +
    (potom.length ? '<h4 class="ar-fr__potom">Až potom</h4>' + ul(potom, true) : '') +
    (nedelat ? '<div class="ar-fr__ne"><b>Nedělat a hlídat</b><ul>' + f.nedelat.map((t) => '<li>' + esc(t) + '</li>').join('') + '</ul></div>' : '') +
    '<button type="button" class="ar-uk__vic" data-ar-otazka="' + f.otazka + '">Podrobně v Poradně</button></section>';
}

export function ukolyHtml(smer) {
  dotahni();
  const ted = Date.now();
  const vse = FRONTY.flatMap((f) => f.ukoly.map((u) => ({ f, u, g: skupina(u, s.stavy, ted) })));
  const n = (g, a) => (a || vse).filter((x) => x.g === g).length;
  const jednou = vse.filter((x) => !x.u.opak), denni = vse.filter((x) => x.u.opak === 'den' && x.g !== 'nebezi' && x.g !== 'skoncilo' && x.g !== 'nebudu');
  const hotovo = n('hotovo', jednou), celkem = jednou.filter((x) => x.g !== 'nebudu' && x.g !== 'skoncilo').length;
  const filtry = segment([['zbyva', 'Zbývá', n('ted')], ['hotovo', 'Hotovo', n('hotovo')], ['pozdeji', 'Později', n('pozdeji')], ['nebudu', 'Nebudu', n('nebudu')], ['vse', 'Vše', vse.length]], v.filtr, 'data-ar-filtr', 'Co ukázat');
  const spech = vse.filter((x) => x.g === 'ted' && x.u.do).sort((a, b) => konec(a.u) - konec(b.u)).slice(0, 6)
    .map((x) => '<button type="button" class="ar-spech" data-ar-fronta="' + x.f.id + '"><b>' + esc(x.u.co) + '</b>' + termin(x.u, ted) + '</button>').join('');
  const umi = umiMotor('archeroUkolyUlozit');
  const ulozeno = !umi ? 'Zaškrtnutí drží zatím jen v tomhle zařízení.' : chyba ? 'Neuložilo se, zkusím to znovu.' : 'Stejné na mobilu i na PC.';
  return '<div class="ar-ukoly" data-ar-vyber="' + v.filtr + '|' + v.fronta + '"><section class="card ar-uk-hlava" data-ar-klic="hlava"><div class="ar-uk-hlava__cisla"><div><b class="cisla">' + hotovo + ' z ' + celkem + '</b><small>hotovo z jednorázových</small></div><div><b class="cisla">' + n('hotovo', denni) + ' z ' + denni.length + '</b><small>hotovo dnes</small></div>' +
      '<div class="ar-uk-hlava__stav"><small>Stav účtu ' + KDY + '. ' + ulozeno + '</small><button type="button" class="ar-uk__vic" data-ar-kopie="1">Zkopírovat stav pro Clauda</button></div></div>' +
      '<div class="ar-uk-hlava__pruh" role="progressbar" aria-valuemin="0" aria-valuemax="' + celkem + '" aria-valuenow="' + hotovo + '" aria-label="Hotové jednorázové úkoly"><i style="width:' + (celkem ? Math.round(hotovo / celkem * 100) : 0) + '%"></i></div>' + filtry +
      '<div class="ar-fronty" role="group" aria-label="Fronta">' + [{ id: '', nazev: 'Všechny fronty' }].concat(FRONTY).map((f) => {
        const z = f.id ? vse.filter((x) => x.f.id === f.id && x.g === 'ted').length : 0;
        return '<button type="button" class="ar-fronta" data-ar-fronta="' + f.id + '" aria-pressed="' + (v.fronta === f.id) + '">' + esc(f.nazev) + (z ? '<span class="cisla">' + z + '</span>' : '') + '</button>';
      }).join('') + '</div></section>' +
    (v.fronta || v.filtr !== 'zbyva' ? '' : '<div class="ar-dva"><section class="card" data-ar-klic="spech"><h3 class="ar-h">Nejbližší konce</h3>' + (spech ? '<div class="ar-spechy">' + spech + '</div>' : '<p>Nic s termínem už nezbývá.</p>') + '</section>' + smer + '</div>') +
    '<div class="ar-sloupce' + (v.fronta ? ' ar-sloupce--jedna' : '') + '">' + (FRONTY.filter((f) => !v.fronta || f.id === v.fronta).map((f) => frontaHtml(f, ted)).join('') || '<section class="card"><p>V tomhle výběru nic není.</p></section>') + '</div></div>';
}

/** Překreslí obsah záložky. Při stejném výběru vymění jen změněné kusy (data-ar-klic) – klepnutí nic neposune a obrázky nebliknou. */
export function prekresli(el, html) {
  const t = document.createElement('template');
  t.innerHTML = html;
  const kusy = (x) => [...x.querySelectorAll('[data-ar-klic]')];
  const klice = (pole) => pole.map((x) => x.dataset.arKlic + (x.closest('[data-ar-potom]') ? '~' : '')).join(); // ~ = úkol pod „Až potom“
  const vyber = (x) => { const e = x.querySelector('.ar-ukoly'); return e ? e.dataset.arVyber : ''; };
  const pas = () => el.querySelector('.ar-fronty');
  const vlevo = pas() ? pas().scrollLeft : 0;
  const a = kusy(el), b = kusy(t.content);
  if (!vyber(el) || vyber(el) !== vyber(t.content) || klice(a) !== klice(b)) el.replaceChildren(t.content);
  else a.forEach((x, i) => {
    if (x.outerHTML === b[i].outerHTML) return;
    const f = x.contains(document.activeElement) ? document.activeElement.dataset : {};
    x.replaceWith(b[i]);
    const zpet = f.arUkol ? b[i].querySelector('[data-ar-ukol="' + f.arUkol + '"][data-ar-stav="' + f.arStav + '"]') : null;
    if (zpet) zpet.focus({ preventScroll: true });
  });
  if (vlevo && pas()) pas().scrollLeft = vlevo;
}

export function stavText() {
  const ted = Date.now(), r = ['Archero, stav úkolů ' + new Date(ted).toLocaleString('cs-CZ', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' })];
  Object.keys(STAVY).forEach((k) => {
    const a = FRONTY.flatMap((f) => f.ukoly.filter((u) => skupina(u, s.stavy, ted) === k).map((u) => '- ' + f.nazev + ': ' + u.co + ' [' + u.id + ']'));
    if (a.length) r.push('', STAVY[k] + ':', ...a);
  });
  return r.length > 1 ? r.join('\n') : '';
}

/** Klepnutí na úkol, filtr, frontu nebo kopii. true = vyřízeno. */
export function klikUkoly(d) {
  if (d.arUkol) {
    const u = FRONTY.flatMap((f) => f.ukoly).find((x) => x.id === d.arUkol);
    zmen(u.id, stavUkolu(u, s.stavy, Date.now()) === d.arStav ? 'zbyva' : d.arStav);
  } else if (d.arFiltr) { v.filtr = d.arFiltr; v.drzene.clear(); }
  else if (d.arFronta !== undefined) {
    v.fronta = v.fronta === d.arFronta ? '' : d.arFronta; v.drzene.clear();
    if (v.fronta) requestAnimationFrame(() => { // na telefonu je fronta až pod hlavičkou
      const k = document.getElementById('ar-fr-' + v.fronta);
      if (k && k.getBoundingClientRect().top > window.innerHeight * 0.6) k.scrollIntoView({ block: 'start', behavior: 'smooth' });
    });
  } else if (d.arKopie) {
    const t = stavText();
    if (t) kopiruj(t, 'Stav úkolů zkopírovaný'); else toast('Zatím není nic zaškrtnuté.');
    return true;
  } else return false;
  zmeneno();
  return true;
}
/** Z hledání: ukázat frontu úkolu i s hotovými. */
export function najdiUkol(fronta) { v.fronta = fronta; v.filtr = 'vse'; v.drzene.clear(); }
