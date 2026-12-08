// Archero (Michal 7. 12. 2026): celkový obraz herního účtu Archero z videí, co zlepšit, jak utratit peníze a gemy,
// hodnocení nabídek z obchodu, outfity a zdroje. Data jsou statická (js/archero_data.js, píše Claude), obrázky výřezů
// ze záznamu obrazovky v archero/. Nic se nečte z motoru ani nezapisuje – vybraná záložka je jen v zařízení.
// Modul načte app.js až na stránce Archero; klepnutí si obsluhuje sám (atributy data-ar-…).

import { zmeneno } from './stav.js';
import { esc, uloziste } from './pomocne.js';
import { segment } from './ui.js';
import { otevriPanel, obnovPanel, jeOtevreny } from './panely.js';
import { DATA } from './archero_data.js';

const VOLBY = 'asistent.volby.archero';
const OKNO = 'ar-detail';
const ZALOZKY = [['ucet', 'Účet'], ['poradna', 'Poradna'], ['ted', 'Co teď'], ['utraceni', 'Utrácení'], ['nabidky', 'Nabídky z videa'], ['gemy', 'Gemy a eventy'],
  ['outfity', 'Outfity'], ['kniha', 'Kniha znalostí'], ['zdroje', 'Zdroje']];
const ulozene = uloziste.cti(VOLBY) || {};
const c = { zalozka: ulozene.zalozka || 'ucet', otazka: ulozene.otazka || null, detail: null };
if (!ZALOZKY.some((z) => z[0] === c.zalozka)) c.zalozka = 'ucet';

const obr = (n) => 'archero/' + n + '.jpg';
const ZNAMKY = { ano: ['Ano', 'ar-zn--ano'], mozna: ['Možná', 'ar-zn--mozna'], ne: ['Ne', 'ar-zn--ne'], ted: ['Teď', 'ar-zn--ano'],
  pozor: ['Pozor', 'ar-zn--mozna'], ok: ['V pořádku', 'ar-zn--ok'], nechat: ['Nechat', 'ar-zn--ok'], vymenit: ['Vyměnit', 'ar-zn--mozna'], cil: ['Cíl', 'ar-zn--ano'] };
const znamka = (z) => z && ZNAMKY[z] ? '<span class="ar-zn ' + ZNAMKY[z][1] + '">' + ZNAMKY[z][0] + '</span>' : '';
const odstavce = (a) => (a || []).map((t) => '<p>' + esc(t) + '</p>').join('');
const seznam = (a, tr) => a && a.length ? '<ul class="ar-seznam' + (tr ? ' ' + tr : '') + '">' + a.map((t) => '<li>' + esc(t) + '</li>').join('') + '</ul>' : '';
const odkaz = (u, t) => '<a href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + esc(t || u.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]) + '</a>';

// ---------------------------------------------------------------- záložky

function ucetHtml() {
  const s = DATA.stav;
  const cisla = s.cisla.map((x) => '<div class="ar-cislo"><small>' + esc(x[0]) + '</small><b class="cisla">' + esc(x[1]) + '</b>' + (x[2] ? '<span>' + esc(x[2]) + '</span>' : '') + '</div>').join('');
  const vyb = DATA.vybaveni.map((v, i) => '<button type="button" class="ar-item" data-ar-detail="v' + i + '"><img src="' + obr(v.obr) + '" alt="" loading="lazy">' +
    '<span class="ar-item__t"><b>' + esc(v.nazev) + '</b><small>' + esc(v.kratce) + '</small></span>' + znamka(v.verdikt) + '</button>').join('');
  const kol = DATA.kolekce.map((k) => '<div class="ar-kol"><img src="' + obr(k.obr) + '" alt="" loading="lazy"><b>' + esc(k.nazev) + '</b><small>' + esc(k.co) + '</small></div>').join('');
  const sys = DATA.systemy.map((x, i) => '<button type="button" class="ar-sys" data-ar-detail="s' + i + '">' +
    '<span class="ar-sys__hlava"><b>' + esc(x.nazev) + '</b>' + znamka(x.znamka) + '</span><span class="ar-sys__stav">' + esc(x.stav) + '</span>' +
    '<span class="ar-sys__tip">' + esc(x.tip) + '</span></button>').join('');
  return '<div class="ar-horni"><section class="ar-hrdina"><img src="' + obr('hrdina') + '" alt="Hrdina Wukong v outfitu Golden Eyes">' +
      '<div class="ar-hrdina__t"><span class="ar-stitek">' + esc(s.kdy) + '</span><h2>' + esc(s.titul) + '</h2><p>' + esc(s.shrnuti) + '</p></div></section>' +
    '<section class="card ar-cisla">' + cisla + '</section></div>' +
    '<section class="card"><h3 class="ar-h">Vybavení na sobě <small>klepni pro detail</small></h3><div class="ar-mrizka ar-mrizka--itemy">' + vyb + '</div></section>' +
    '<section class="card"><h3 class="ar-h">Systémy účtu</h3><div class="ar-mrizka ar-mrizka--sys">' + sys + '</div></section>' +
    '<section class="card"><h3 class="ar-h">S kusy v kolekci <small>materiál, nerozebírat</small></h3><div class="ar-mrizka ar-mrizka--kol">' + kol + '</div></section>';
}

function tedHtml() {
  const kroky = DATA.kroky.map((k, i) => '<li class="ar-krok"><span class="ar-krok__c cisla">' + (i + 1) + '</span><div><b>' + esc(k.co) + '</b>' +
    '<p>' + esc(k.proc) + '</p>' + (k.kde ? '<small>' + esc(k.kde) + '</small>' : '') + '</div>' + znamka(k.znamka) + '</li>').join('');
  return '<div class="ar-dva"><section class="card"><h3 class="ar-h">Co udělat hned (zdarma)</h3><ol class="ar-kroky">' + kroky + '</ol></section>' +
    '<section class="card ar-tmava"><h3 class="ar-h">Směr – jednoduše</h3>' + seznam(DATA.smer, 'ar-seznam--velky') + '</section></div>';
}

function nazoryHtml(n) {
  return (n || []).map((x) => '<blockquote class="ar-nazor"><p>' + esc(x.text) + '</p><cite>' + esc(x.kdo) + (x.url ? ' · ' + odkaz(x.url) : '') + '</cite></blockquote>').join('');
}

function utraceniHtml() {
  const u = DATA.utraceni;
  const plan = u.plan.map((p) => '<tr><th scope="row">' + esc(p.co) + '</th><td class="cisla">' + esc(p.cena) + '</td><td>' + esc(p.proc) + '</td></tr>').join('');
  const otazky = u.otazky.map((o) => '<section class="card"><h3 class="ar-h">' + esc(o.otazka) + ' ' + znamka(o.znamka) + '</h3>' + odstavce(o.odpoved) + nazoryHtml(o.nazory) + '</section>').join('');
  const varianty = (u.varianty || []).map((v) => '<section class="card"><h3 class="ar-h">' + esc(v.nazev) + ' ' + znamka(v.znamka) + '</h3>' +
    '<p class="ar-nab__cena cisla">' + esc(v.cena) + '</p>' + seznam(v.body) + '</section>').join('');
  return '<section class="card ar-tmava"><h3 class="ar-h">' + esc(u.titul) + '</h3>' + odstavce(u.shrnuti) + '</section>' +
    (varianty ? '<h3 class="ar-h">Varianty podle rozpočtu</h3><div class="ar-mrizka ar-mrizka--var">' + varianty + '</div>' : '') +
    '<section class="card"><h3 class="ar-h">Můj návrh na 5 000 Kč teď (jednorázově)</h3><div class="tabulka-obal"><table class="ar-tab"><thead><tr><th>Co</th><th>Cena</th><th>Proč</th></tr></thead><tbody>' +
    plan + '</tbody></table></div>' + odstavce(u.poznamka) + '</section><div class="ar-dva">' + otazky + '</div>';
}

function nabidkyHtml() {
  const skup = DATA.nabidky.map((s) => '<section class="card"><h3 class="ar-h">' + esc(s.skupina) + '</h3><div class="ar-mrizka ar-mrizka--nab">' +
    s.polozky.map((n) => '<button type="button" class="ar-nab" data-ar-detail="' + esc(n.id) + '">' + (n.obr ? '<img src="' + obr(n.obr) + '" alt="" loading="lazy">' : '') +
      '<span class="ar-nab__t"><span class="ar-nab__hlava"><b>' + esc(n.nazev) + '</b>' + znamka(n.znamka) + '</span><span class="ar-nab__cena cisla">' + esc(n.cena) + '</span>' +
      '<small>' + esc(n.kratce) + '</small></span></button>').join('') + '</div></section>').join('');
  return '<p class="napoveda">' + esc(DATA.nabidkyUvod) + '</p>' + skup;
}

function gemyHtml() {
  const g = DATA.gemy;
  const blok = (nadpis, pole, z) => '<section class="card"><h3 class="ar-h">' + esc(nadpis) + ' ' + znamka(z) + '</h3><ul class="ar-seznam">' +
    pole.map((x) => '<li><b>' + esc(x[0]) + '</b> – ' + esc(x[1]) + '</li>').join('') + '</ul></section>';
  return '<section class="card ar-tmava"><h3 class="ar-h">Gemy – pravidlo</h3>' + odstavce(g.pravidlo) + '</section>' +
    '<div class="ar-dva">' + blok('Na co gemy ano', g.ano, 'ano') + blok('Na co gemy ne', g.ne, 'ne') + '</div>' +
    blok('Eventy a co v nich', g.eventy) + (g.nazory ? '<section class="card"><h3 class="ar-h">Co radí komunita</h3>' + nazoryHtml(g.nazory) + '</section>' : '');
}

function outfityHtml() {
  const o = DATA.outfity;
  const tab = o.tabulka.length ? '<div class="tabulka-obal"><table class="ar-tab"><thead><tr>' + o.sloupce.map((s) => '<th>' + esc(s) + '</th>').join('') + '</tr></thead><tbody>' +
    o.tabulka.map((r) => '<tr>' + r.map((b, i) => i ? '<td>' + esc(b) + '</td>' : '<th scope="row">' + esc(b) + '</th>').join('') + '</tr>').join('') + '</tbody></table></div>' : '';
  return '<div class="ar-dva"><section class="card ar-tmava"><h3 class="ar-h">Outfity – jak to funguje</h3>' + odstavce(o.uvod) + '</section>' +
    '<section class="card"><h3 class="ar-h">Tvůj šatník</h3><img class="ar-snimek-mini" src="' + obr('s_outfit') + '" alt="" loading="lazy">' + odstavce(o.tvoje) + '</section></div>' +
    '<section class="card"><h3 class="ar-h">Které outfity dávají nejvíc</h3>' + tab + odstavce(o.zaver) + '</section>';
}

function knihaHtml() {
  return '<p class="napoveda">' + esc(DATA.knihaUvod) + '</p><div class="ar-mrizka ar-mrizka--kniha">' + DATA.kniha.map((k) =>
    '<details class="card ar-kap"><summary><b>' + esc(k.nazev) + '</b><small>' + esc(k.kratce) + '</small></summary>' +
    (k.body || []).map((b) => Array.isArray(b) ? seznam(b) : '<p>' + esc(b) + '</p>').join('') + '</details>').join('') + '</div>';
}

// Poradna (8. 12. 2026): otázky k účtu, odpovědi z Gemini Notebooku nad celou archero.wiki + dokumentem o účtu,
// u každé snímky z Michalovy hry s popiskem (kde to ve hře je). Blok odpovědi: text | [seznam] | {nadpis} | {tab: [hlavička, …řádky]}.
function blokHtml(b) {
  if (Array.isArray(b)) return seznam(b);
  if (b && b.nadpis) return '<h4 class="ar-por__nadpis">' + esc(b.nadpis) + '</h4>';
  if (b && b.tab) return '<div class="tabulka-obal"><table class="ar-tab"><thead><tr>' + b.tab[0].map((s) => '<th>' + esc(s) + '</th>').join('') + '</tr></thead><tbody>' +
    b.tab.slice(1).map((r) => '<tr>' + r.map((x, i) => i ? '<td>' + esc(x) + '</td>' : '<th scope="row">' + esc(x) + '</th>').join('') + '</tr>').join('') + '</tbody></table></div>';
  if (b && b.pozor) return '<p class="ar-por__pozor">' + esc(b.pozor) + '</p>';
  return '<p>' + esc(b) + '</p>';
}

function poradnaHtml() {
  const P = DATA.poradna || [];
  const o = P.find((x) => x.id === c.otazka) || P[0];
  if (!o) return '';
  const seznamOtazek = P.map((x) => '<button type="button" class="ar-por__q' + (x === o ? ' je-vybrana' : '') + '" data-ar-otazka="' + esc(x.id) + '"' + (x === o ? ' aria-current="true"' : '') + '>' +
    '<b>' + esc(x.nazev) + '</b><small>' + esc(x.otazka) + '</small></button>').join('');
  const obrazky = (o.obrazky || []).map((f, i) => '<button type="button" class="ar-obr" data-ar-detail="o:' + esc(o.id) + ':' + i + '">' +
    '<img src="' + obr(f.obr) + '" alt="" loading="lazy"><span>' + esc(f.popis) + '</span>' + (f.kde ? '<small>' + esc(f.kde) + '</small>' : '') + '</button>').join('');
  return '<p class="napoveda">' + esc(DATA.poradnaUvod) + '</p><div class="ar-por">' +
    '<nav class="card ar-por__seznam" aria-label="Otázky">' + seznamOtazek + '</nav>' +
    '<article class="card ar-por__odp"><header class="ar-por__hlava"><h2>' + esc(o.otazka) + '</h2>' + znamka(o.znamka) + '</header>' +
    (o.kratce ? '<p class="ar-por__kratce">' + esc(o.kratce) + '</p>' : '') +
    '<div class="ar-por__telo' + (obrazky ? '' : ' ar-por__telo--bez') + '"><div class="ar-por__text">' + (o.bloky || []).map(blokHtml).join('') +
    (o.zdroj ? '<p class="ar-por__zdroj">' + esc(o.zdroj) + '</p>' : '') + '</div>' +
    (obrazky ? '<aside class="ar-por__obrazky" aria-label="Snímky ze hry">' + obrazky + '</aside>' : '') + '</div></article></div>';
}

function zdrojeHtml() {
  return DATA.zdroje.map((s) => '<section class="card"><h3 class="ar-h">' + esc(s.skupina) + '</h3><ul class="ar-zdroje">' +
    s.polozky.map((z) => '<li>' + odkaz(z.url, z.nazev) + (z.jazyk ? ' <span class="ar-jazyk">' + esc(z.jazyk) + '</span>' : '') + '<small>' + esc(z.co) + '</small></li>').join('') +
    '</ul></section>').join('');
}

const OBSAH = { ucet: ucetHtml, poradna: poradnaHtml, ted: tedHtml, utraceni: utraceniHtml, nabidky: nabidkyHtml, gemy: gemyHtml, outfity: outfityHtml, kniha: knihaHtml, zdroje: zdrojeHtml };

const posledni = new WeakMap();
export function vykresliArchero(el) {
  const html = '<div class="ar-stranka"><div class="ar-zalozky">' + segment(ZALOZKY, c.zalozka, 'data-ar-zalozka', 'Část') + '</div>' + OBSAH[c.zalozka]() + '</div>';
  if (!el || posledni.get(el) === html) return;
  posledni.set(el, html);
  el.innerHTML = html;
}

export function podnadpis() { return DATA.stav.podnadpis; }

// ---------------------------------------------------------------- okno detailu

function najdiDetail(id) {
  if (/^v\d+$/.test(id)) { const v = DATA.vybaveni[Number(id.slice(1))]; return v && { nazev: v.nazev, obr: v.obr, maly: true, znamka: v.verdikt, podnadpis: v.kratce, text: v.detail, snimek: v.snimek }; }
  if (/^s\d+$/.test(id)) { const x = DATA.systemy[Number(id.slice(1))]; return x && { nazev: x.nazev, obr: x.obr, znamka: x.znamka, podnadpis: x.stav, text: [x.tip].concat(x.detail || []) }; }
  if (/^o:/.test(id)) {
    const [, q, i] = id.split(':'); const o = (DATA.poradna || []).find((x) => x.id === q); const f = o && o.obrazky && o.obrazky[Number(i)];
    return f && { nazev: o.nazev, obr: f.obr, podnadpis: o.otazka, text: [f.popis].concat(f.kde ? ['Kde ve hře: ' + f.kde] : [], f.detail || []) };
  }
  for (const s of DATA.nabidky) {
    const n = s.polozky.find((p) => p.id === id);
    if (n) return { nazev: n.nazev, obr: n.obr, znamka: n.znamka, podnadpis: n.cena + ' · ' + n.kratce, text: n.detail };
  }
  return null;
}

function detailHtml() {
  const d = c.detail && najdiDetail(c.detail);
  if (!d) return '';
  const media = (d.obr ? '<img class="' + (d.maly ? 'ar-det__ikona' : 'ar-det__snimek') + '" src="' + obr(d.obr) + '" alt="">' : '') +
    (d.snimek ? '<img class="ar-det__snimek" src="' + obr(d.snimek) + '" alt="" loading="lazy">' : '');
  return '<div class="ar-det"><div class="ar-det__media">' + media + '</div><div class="ar-det__text"><p class="ar-det__pod">' + znamka(d.znamka) + ' ' + esc(d.podnadpis || '') + '</p>' +
    (d.text || []).map((t) => Array.isArray(t) ? seznam(t) : '<p>' + esc(t) + '</p>').join('') + '</div></div>';
}

function otevriDetail(id) {
  c.detail = id;
  if (jeOtevreny(OKNO)) { obnovPanel(OKNO); return; }
  otevriPanel({
    id: OKNO, trida: 'panel-okno panel-reel ar-panel',
    titul: () => { const d = najdiDetail(c.detail); return d ? d.nazev : 'Detail'; },
    vykresli: detailHtml,
    zavritMimo: true
  });
}

document.addEventListener('click', (e) => {
  const el = e.target.closest && e.target.closest('[data-ar-zalozka], [data-ar-detail], [data-ar-otazka]');
  if (!el || !el.closest('#p-archero, [data-panel^="ar-"]')) return;
  const d = el.dataset;
  if (d.arZalozka) { c.zalozka = d.arZalozka; uloziste.pis(VOLBY, { zalozka: c.zalozka, otazka: c.otazka }); zmeneno(); window.scrollTo(0, 0); return; }
  if (d.arOtazka) {
    c.otazka = d.arOtazka; uloziste.pis(VOLBY, { zalozka: c.zalozka, otazka: c.otazka }); zmeneno();
    requestAnimationFrame(() => { // po překreslení (zmeneno = mikroúloha): na telefonu je odpověď pod seznamem otázek
      const odp = document.querySelector('#p-archero .ar-por__odp');
      if (odp && (odp.getBoundingClientRect().top < 0 || odp.getBoundingClientRect().top > window.innerHeight * 0.6)) odp.scrollIntoView({ block: 'start', behavior: 'smooth' });
    });
    return;
  }
  if (d.arDetail) otevriDetail(d.arDetail);
});
