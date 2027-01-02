// Hledání (Ctrl K / ⌘ K, na telefonu lupa): při psaní hned v načtené poště, schránce a kalendáři (diakritika nevadí),
// Enter nebo „Hledat v celé poště“ přes motor v celém Gmailu. Rozumí i českým filtrům:
// Archero (js/archero_hledat.js) se načte až s otevřením hledání a ukáže se pod kalendářem.
// od: komu: předmět: má:přílohu příloha: je:nepřečtené je:označené ve:odeslané po:1.10.2026 před:31.12.2026

import { stav, prejdi, umiMotor } from './stav.js';
import { volej } from './api.js';
import { esc, kdyKratce, prvniRadek, hhmm, dm, iniciala, odstin, pulnoc, rozdilDni, uloziste } from './pomocne.js';
import { otevriPanel, zavriAPak, elementPanelu, jeOtevreny } from './panely.js';
import { IKONY } from './ikony.js';
import { vsechnyZpravy, otevriVlakno, otevriPsani, stavTag } from './posta.js';
import { vsechnyPolozky, ukazPolozku, zamerZapis } from './schranka.js';
import { vsechnyUdalosti, otevriUdalost } from './kalendar.js';
import { otevriNastaveni } from './nastaveni.js';
import { hledej as hledejVKnihovne } from './knihovna_data.js';

const SIROKE = window.matchMedia('(min-width: 1000px)');
const MAX_SKUPINA = 5;

/** Příkazy a sekce (ukážou se hned, filtrují se textem). */
const PRIKAZY = [
  ['Přehled', 'hlavní stránka (dřív Dnes)', 'prehled', () => prejdi('dnes')],
  ['Schránka', 'poznámky a úkoly pro Clauda', 'schranka', () => prejdi('schranka')],
  ['Pošta', 'oba účty', 'posta', () => prejdi('posta')],
  ['Kalendář', 'měsíc, týden, seznam', 'kalendar', () => prejdi('kalendar')],
  ['Nová poznámka pro Clauda', '', 'plus', () => zamerZapis()],
  ['Nový e-mail', '', 'psat', () => otevriPsani('novy')],
  ['Nastavení', 'pošta, kalendáře, vzhled', 'nastaveni', () => otevriNastaveni()],
  // Knihovna (js/knihovna.js se načte až teď) – jen s motorem, který ji umí
  ['Knihovna', 'filmy, seriály, knihy a rešerše', 'knihovna', () => prejdi('knihovna'), () => umiMotor('knihovna')],
  ['Vzdělávání', 'trenérské kurzy přehledově', 'vzdelavani', () => prejdi('vzdelavani'), () => umiMotor('vzdelavani')],
  ['Přidat do knihovny', 'film, seriál, kniha nebo otázka pro Clauda', 'plus', () => import('./knihovna.js').then((m) => m.otevriPridani()), () => umiMotor('knihovnaPridat')]
];

// Knihovna: data stránky, nebo poslední uložená v zařízení (modul stránky nemusí být načtený) – rozebrat jednou za hledání
let knihovnaHledani;
function dataKnihovny() {
  if (stav.knihovna) return stav.knihovna;
  if (knihovnaHledani === undefined) { const v = uloziste.cti('asistent.data.knihovna'); knihovnaHledani = (v && v.data) || null; }
  return knihovnaHledani;
}

// Vzdělávání: témata kurzů z dat uložených v zařízení (stránka je ukládá) – název tématu před shodou jen v obsahu
let kurzyHledani;
const hodnoty = (x) => (x && typeof x === 'object' ? Object.values(x).map(hodnoty).join(' ') : String(x == null ? '' : x)); // text bez názvů polí
function hledejTemata(slova) {
  if (kurzyHledani === undefined) { const v = uloziste.cti('asistent.data.vzdelavani'); kurzyHledani = (v && v.data && v.data.kurzy) || []; }
  const nalezy = [];
  kurzyHledani.forEach((k) => (k.temata || []).forEach((t, i) => {
    const vNazvu = odpovida(slova, t.nazev);
    if (vNazvu || odpovida(slova, t.nazev, t.veta, k.nazev, hodnoty([t.myslenky, t.cisla, t.doPraxe, t.pozor]))) nalezy.push({ kurz: k.id, i, nazev: t.nazev, pod: k.nazev, vNazvu });
  }));
  return nalezy.sort((a, b) => b.vNazvu - a.vNazvu).slice(0, MAX_SKUPINA);
}

// Archero: data stránky jsou velká, proto až při otevření hledání
let hledejVArcheru = null; let nalezyArchero = [];
function pripravArchero() {
  if (hledejVArcheru) return;
  import('./archero_hledat.js').then((m) => { hledejVArcheru = m.hledejArchero; prekresliVysledky(); }, () => { /* bez připojení jen bez Archera */ });
}

// ---------------------------------------------------------------- český filtr → Gmail

const FILTRY = [
  [/(^|\s)(od|from):/gi, '$1from:'], [/(^|\s)(komu|to):/gi, '$1to:'], [/(^|\s)(předmět|predmet|subject):/gi, '$1subject:'],
  [/(^|\s)(má|ma):(přílohu|prilohu|attachment)/gi, '$1has:attachment'], [/(^|\s)(příloha|priloha|filename):/gi, '$1filename:'],
  [/(^|\s)(je|is):(nepřečtené|neprectene|unread)/gi, '$1is:unread'], [/(^|\s)(je|is):(označené|oznacene|hvězdička|hvezdicka|starred|flagged)/gi, '$1is:starred'],
  [/(^|\s)(ve|in):(odeslané|odeslane|sent)/gi, '$1in:sent'], [/(^|\s)(ve|in):(koš|kos|trash)/gi, '$1in:trash']
];

/** „od:novák má:přílohu po:1.10.2026“ → „from:novák has:attachment after:<sekundy>“ (dotaz pro Gmail).
 *  Datum jako místní půlnoc v sekundách: „after:2026/10/1“ by Gmail bral podle kalifornského času a ranní poštu vynechal. */
export function naGmail(dotaz) {
  let q = String(dotaz || '').trim();
  FILTRY.forEach((f) => { q = q.replace(f[0], f[1]); });
  q = q.replace(/(^|\s)(po|after|před|pred|before):(\d{1,2})\.\s?(\d{1,2})\.\s?(\d{4})/gi, (c, a, slovo, d, m, r) =>
    a + (/^(po|after)$/i.test(slovo) ? 'after:' : 'before:') + Math.floor(new Date(Number(r), Number(m) - 1, Number(d)).getTime() / 1000));
  return q;
}

// ---------------------------------------------------------------- místní hledání

const bezDiakritiky = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

/** Slova dotazu bez filtrů (filtry zná jen Gmail). */
function slovaDotazu(dotaz) {
  return bezDiakritiky(dotaz).split(/\s+/).filter((s) => s && s.indexOf(':') < 0);
}

function odpovida(slova, ...pole) {
  if (!slova.length) return false;
  const text = bezDiakritiky(pole.join(' '));
  return slova.every((s) => text.indexOf(s) >= 0);
}

function polozkaVysledku(atr, ikona, titul, pod, vpravo) {
  return '<li><button type="button" ' + atr + '><span class="ik">' + ikona + '</span>' +
    '<span class="text"><b class="orez-1">' + titul + '</b>' + (pod ? '<small class="orez-1">' + pod + '</small>' : '') + '</span>' + (vpravo || '') + '</button></li>';
}

function skupinaHtml(nazev, polozky) {
  return polozky.length ? '<li class="skupina" role="presentation">' + nazev + '</li>' + polozky.join('') : '';
}

function avatarHtml(jmeno) {
  return '<span class="ik ik--avatar" style="--h:' + odstin(jmeno) + '">' + esc(iniciala(jmeno)) + '</span>';
}

function vysledkyHtml(dotaz) {
  const q = String(dotaz || '').trim();
  const slova = slovaDotazu(q);
  let h = '';
  // pošta (načtená)
  const posta = q ? vsechnyZpravy().filter((m) => odpovida(slova, m.od, m.predmet, m.ukazka)).slice(0, MAX_SKUPINA) : [];
  h += skupinaHtml('Pošta', posta.map((m) => '<li><button type="button" data-h-vlakno="' + esc(m.id) + '">' + avatarHtml(m.od) +
    '<span class="text"><b class="orez-1">' + esc(m.od) + ' · ' + esc(m.predmet) + '</b><small class="orez-1">' + stavTag(m) + ' ' + esc(prvniRadek(m.ukazka, 90)) + '</small></span>' +
    '<small class="vpravo cisla">' + esc(kdyKratce(m.kdy)) + '</small></button></li>'));
  // hledání v celém Gmailu
  if (q) {
    const hl = stav.hledani && stav.hledani.dotaz === q ? stav.hledani : null;
    let gmail = [polozkaVysledku('data-h-gmail', IKONY.hledat, 'Hledat „' + esc(q) + '“ v celé poště', 'všechny složky obou účtů kromě koše a spamu' + (naGmail(q) !== q ? ' · ' + esc(naGmail(q)) : ''))];
    if (hl && hl.nacita) gmail = ['<li class="vysledky__info">Hledám v Gmailu…</li>'];
    else if (hl && hl.chyba) gmail.push('<li class="vysledky__info chyba">' + esc(hl.chyba.message) + '</li>');
    else if (hl && hl.vlakna) {
      gmail = hl.vlakna.length
        ? hl.vlakna.map((m) => '<li><button type="button" data-h-vlakno="' + esc(m.id) + '">' + avatarHtml(m.od) +
            '<span class="text"><b class="orez-1">' + esc(m.od) + ' · ' + esc(m.predmet) + '</b><small class="orez-1">' + esc(prvniRadek(m.ukazka, 90)) + '</small></span>' +
            '<small class="vpravo cisla">' + esc(kdyKratce(m.kdy)) + '</small></button></li>')
        : ['<li class="vysledky__info">V celé poště nic – zkus jiná slova nebo filtr (od:, předmět:, má:přílohu).</li>'];
    }
    h += skupinaHtml(hl && hl.vlakna ? 'V celé poště' : 'Gmail', gmail);
  }
  // schránka
  const schranka = q ? vsechnyPolozky().filter((p) => odpovida(slova, p.shrnuti, p.text)).slice(0, MAX_SKUPINA) : [];
  h += skupinaHtml('Schránka', schranka.map((p) => polozkaVysledku('data-h-polozka="' + esc(p.id) + '"', IKONY.schranka,
    esc(p.shrnuti || prvniRadek(p.text, 80)), esc(kdyKratce(p.kdy)) + (p.termin ? ' · termín ' + esc(p.termin) : ''))));
  // kalendář (načtené měsíce)
  const udalosti = q ? vsechnyUdalosti().filter((u) => odpovida(slova, u.nazev, u.misto, u.kalendar))
    .sort((a, b) => Math.abs(a.zacatek - Date.now()) - Math.abs(b.zacatek - Date.now())).slice(0, MAX_SKUPINA) : [];
  h += skupinaHtml('Kalendář', udalosti.map((u) => {
    const den = pulnoc(u.zacatek);
    const kdy = rozdilDni(den) === 0 ? 'dnes' : rozdilDni(den) === 1 ? 'zítra' : dm(den);
    return polozkaVysledku('data-h-udalost="' + esc(u.id) + '"', IKONY.kalendar, esc(u.nazev),
      esc(kdy + (u.celodenni ? '' : ' ' + hhmm(u.zacatek)) + (u.misto ? ' · ' + u.misto : '')));
  }));
  // knihovna (karty a rešerše)
  const knihovna = q && umiMotor('knihovna') ? hledejVKnihovne(dataKnihovny(), q, MAX_SKUPINA) : [];
  h += skupinaHtml('Knihovna', knihovna.map((x) => polozkaVysledku('data-h-knihovna="' + esc(x.id) + '"', IKONY.knihovna, esc(x.nazev), esc(prvniRadek(x.pod, 90)))));
  // Vzdělávání (témata kurzů)
  const temata = umiMotor('vzdelavani') ? hledejTemata(slova) : [];
  h += skupinaHtml('Vzdělávání', temata.map((x) => polozkaVysledku('data-h-kurz="' + esc(x.kurz) + '" data-h-tema="' + x.i + '"', IKONY.vzdelavani, esc(x.nazev), esc(x.pod))));
  // Archero
  nalezyArchero = q.length > 1 && slova.length && hledejVArcheru ? hledejVArcheru(q).slice(0, MAX_SKUPINA) : [];
  h += skupinaHtml('Archero', nalezyArchero.map((x, i) => polozkaVysledku('data-h-archero="' + i + '"', IKONY.archero || IKONY.hledat, esc(x.nazev), x.ukazka)));
  // sekce a příkazy
  const prikazy = PRIKAZY.map((p, i) => [p, i]).filter((x) => (!x[0][4] || x[0][4]()) && (!q || odpovida(slova, x[0][0], x[0][1])));
  h += skupinaHtml(q ? 'Přejít' : 'Přejít a vytvořit', prikazy.map((x) => polozkaVysledku('data-h-prikaz="' + x[1] + '"', IKONY[x[0][2]], esc(x[0][0]), esc(x[0][1]))));
  if (!h) h = '<li class="vysledky__info">Nic nenalezeno.</li>';
  return h;
}

// ---------------------------------------------------------------- panel

export function otevriHledani() {
  if (jeOtevreny('hledat')) { const el = elementPanelu('hledat'); const i = el && el.querySelector('[data-hledat-pole]'); if (i) i.focus(); return; }
  stav.hledani = null;
  knihovnaHledani = undefined;
  kurzyHledani = undefined;
  pripravArchero();
  otevriPanel({
    id: 'hledat', trida: 'panel-okno panel-hledat', titul: 'Hledat',
    vykresli: () => '<label class="hledat-pole">' + IKONY.hledat +
      '<input type="search" data-hledat-pole placeholder="Pošta, poznámky, události… (od:, předmět:, má:přílohu)" autocomplete="off" ' +
      'autocapitalize="off" spellcheck="false" enterkeyhint="search" aria-label="Hledat"></label>' +
      '<ul class="vysledky" id="hledat-vysledky" role="listbox">' + vysledkyHtml('') + '</ul>' +
      '<p class="napoveda zkratky">' + IKONY.klavesnice + '<span>↑ ↓ výběr · Enter otevřít · Esc zavřít · v Poště j / k, e hotovo, r odpovědět</span></p>',
    poOtevreni: (el) => { const i = el.querySelector('[data-hledat-pole]'); if (i) i.focus(); }
  });
}

function prekresliVysledky() {
  const el = elementPanelu('hledat');
  if (!el) return;
  const pole = el.querySelector('[data-hledat-pole]');
  el.querySelector('#hledat-vysledky').innerHTML = vysledkyHtml(pole ? pole.value : '');
}

function hledejVGmailu(dotaz) {
  const q = String(dotaz || '').trim();
  if (!q) return;
  stav.hledani = { dotaz: q, nacita: true };
  prekresliVysledky();
  volej('hledat', { dotaz: naGmail(q) })
    .then((data) => { if (stav.hledani && stav.hledani.dotaz === q) stav.hledani = { dotaz: q, vlakna: data.vlakna || [] }; })
    .catch((e) => { if (stav.hledani && stav.hledani.dotaz === q) stav.hledani = { dotaz: q, chyba: e }; })
    .then(prekresliVysledky);
}

/** Kliknutí ve výsledcích; vrací true, když ho obsloužilo. */
export function klikHledat(el) {
  const panel = el.closest('[data-panel="hledat"]');
  if (!panel) return false;
  const pole = panel.querySelector('[data-hledat-pole]');
  if (el.hasAttribute('data-h-gmail')) { hledejVGmailu(pole && pole.value); return true; }
  let akce = null;
  if (el.dataset.hVlakno) {
    const id = el.dataset.hVlakno;
    akce = () => { if (SIROKE.matches) prejdi('posta'); otevriVlakno(id); };
  } else if (el.dataset.hPolozka) {
    const id = el.dataset.hPolozka;
    akce = () => ukazPolozku(id);
  } else if (el.dataset.hUdalost) {
    const id = el.dataset.hUdalost;
    akce = () => otevriUdalost(id);
  } else if (el.dataset.hKnihovna) {
    const id = el.dataset.hKnihovna;
    akce = () => { import('./knihovna.js').then((m) => m.otevriPolozku(id)); }; // podstránka #knihovna/<id>, Zpět vrátí sem
  } else if (el.dataset.hKurz) {
    const { hKurz, hTema } = el.dataset;
    akce = () => { prejdi('vzdelavani'); import('./vzdelavani.js').then((m) => m.otevriZHledani(hKurz, Number(hTema))); };
  } else if (el.dataset.hArchero) {
    const cil = nalezyArchero[Number(el.dataset.hArchero)].cil;
    akce = () => { import('./archero.js').then((m) => m.otevriVysledek(cil)); }; // stránka tématu = krok v historii, Zpět vrátí sem
  } else if (el.dataset.hPrikaz) {
    akce = PRIKAZY[Number(el.dataset.hPrikaz)][3];
  }
  if (!akce) return false;
  zavriAPak(akce); // nejdřív zavřít hledání, pak otevřít výsledek (jinak by krok Zpět zavřel ten nový panel)
  return true;
}

export function vstupHledat(e) {
  if (!e.target.matches || !e.target.matches('[data-hledat-pole]')) return false;
  prekresliVysledky();
  return true;
}

/** Šipky a Enter v hledání. */
export function klavesaHledat(e) {
  const panel = e.target.closest && e.target.closest('[data-panel="hledat"]');
  if (!panel) return false;
  const tlacitka = Array.from(panel.querySelectorAll('#hledat-vysledky button'));
  const i = tlacitka.indexOf(document.activeElement);
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    const dalsi = e.key === 'ArrowDown' ? (i < 0 ? 0 : Math.min(i + 1, tlacitka.length - 1)) : i - 1;
    if (dalsi < 0) panel.querySelector('[data-hledat-pole]').focus();
    else if (tlacitka[dalsi]) tlacitka[dalsi].focus();
    return true;
  }
  if (e.key === 'Enter' && e.target.matches('[data-hledat-pole]')) {
    e.preventDefault();
    if (tlacitka[0]) tlacitka[0].click();
    return true;
  }
  return false;
}
