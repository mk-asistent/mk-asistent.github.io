// Archero (Michal 7. 12. 2026): herní účet z videí – co udělat dnes, postava a její cíl, farmení a všechno ostatní.
// Data jsou statická (js/archero_data.js, archero_cil_data.js, archero_ukoly_data.js; píše Claude), obrázky ze hry v archero/.
// Z motoru se čte a zapisuje jen stav úkolů (js/archero_ukoly.js). Modul načte app.js až na stránce Archero; klepnutí si
// obsluhuje sám (atributy data-ar-…). Od 31. 12. 2026 čtyři záložky a karty v okně přes stránku (Zpět je zavře).

import { zmeneno } from './stav.js';
import { esc, uloziste } from './pomocne.js';
import { segment } from './ui.js';
import { otevriPanel, obnovPanel, jeOtevreny, zavriAPak } from './panely.js';
import { IKONY } from './ikony.js';
import { DATA } from './archero_data.js';
import { CIL } from './archero_cil_data.js';
import { STAGE, VEJCE, SILA, TRUHLY } from './archero_stage.js';
import { hledejArchero, norm } from './archero_hledat.js';
import { postavaHtml, postavaUctuHtml, systemyHtml, planHtml, setriHtml, detailSlotu, detailSystemu, krokKarty } from './archero_cil.js';
import { dnesHtml, prekresli, klikUkoly, najdiUkol, uklidUkoly, dalsiZmena, konec as konecDne, orez } from './archero_ukoly.js';

const VOLBY = 'asistent.volby.archero';
const OKNO = 'ar-detail';
const ZALOZKY = [['dnes', 'Dnes'], ['postava', 'Postava'], ['farma', 'Farmení'], ['zasoby', 'Zásoby']];
const ulozene = uloziste.cti(VOLBY) || {};
const c = { zalozka: ZALOZKY.some((z) => z[0] === ulozene.cast) ? ulozene.cast : 'dnes', verze: 'kratce', obl: Array.isArray(ulozene.obl) ? ulozene.obl : [],
  mod: STAGE[ulozene.mod] ? ulozene.mod : 'N', kus: '', vejce: '', hledat: '', detail: null };
const ulozVolby = () => uloziste.pis(VOLBY, { cast: c.zalozka, obl: c.obl, mod: c.mod });

const obr = (n) => 'archero/' + n + '.jpg';
const ZNAMKY = { ano: ['Ano', 'ar-zn--ano'], mozna: ['Možná', 'ar-zn--mozna'], ne: ['Ne', 'ar-zn--ne'], ted: ['Teď', 'ar-zn--ano'],
  pozor: ['Pozor', 'ar-zn--mozna'], ok: ['V pořádku', 'ar-zn--ok'], nechat: ['Nechat', 'ar-zn--ok'], vymenit: ['Vyměnit', 'ar-zn--mozna'], cil: ['Cíl', 'ar-zn--ano'] };
const znamka = (z) => z && ZNAMKY[z] ? '<span class="ar-zn ' + ZNAMKY[z][1] + '">' + ZNAMKY[z][0] + '</span>' : '';
const odstavce = (a) => (a || []).map((t) => '<p>' + esc(t) + '</p>').join('');
const seznam = (a, tr) => a && a.length ? '<ul class="ar-seznam' + (tr ? ' ' + tr : '') + '">' + a.map((t) => { const o = obrVTextu(t); return '<li' + (o ? ' class="ar-seznam__o"><img src="' + obr(o) + '" alt="" loading="lazy" width="32" height="32"><span>' + esc(t) + '</span>' : '>' + esc(t)) + '</li>'; }).join('') + '</ul>' : '';
const dlazdice = (atr, o, n, t, zn) => '<button type="button" class="ar-dl" ' + atr + '><img src="' + obr(o) + '" alt="" loading="lazy" width="56" height="56"><span class="ar-dl__t"><b>' + esc(n) + '</b>' + (t ? '<small>' + esc(t) + '</small>' : '') + '</span>' + znamka(zn) + '</button>';
const dlazdiceKaret = (karty) => '<div class="ar-dlm">' + karty.map((x) => dlazdice('data-ar-otazka="' + esc(x.id) + '"', x.ikona, x.nazev, x.co || x.otazka)).join('') + '</div>';
const kartySkupiny = (s) => { const P = DATA.poradna.filter((x) => x.skupina === s); return P.filter((x) => c.obl.includes(x.id)).concat(P.filter((x) => !c.obl.includes(x.id))); }; // oblíbené první
const odkaz = (u, t) => '<a href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + esc(t || u.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]) + '</a>';

// ---------------------------------------------------------------- záložky

/** Postava: kdo jsem, co mám na sobě a kam to míří, systémy, jak hrát; dlouhodobý plán sbalený. */
function postavaZalozkaHtml() {
  const s = DATA.stav;
  const kol = (pole) => '<div class="ar-mrizka ar-mrizka--kol">' + pole.map((k) => '<div class="ar-kol"><img src="' + obr(k.obr) + '" alt="" loading="lazy"><b>' + esc(k.nazev) + '</b><small>' + esc(k.co) + '</small></div>').join('') + '</div>';
  const cislo = (x) => '<li><small>' + esc(x[0]) + '</small><b class="cisla">' + esc(x[1]) + '</b>' + (x[2] ? '<span>' + esc(x[2]) + '</span>' : '') + '</li>';
  return '<section class="ar-hrdina"><img src="' + obr('hrdina') + '" alt="' + esc(s.titul) + '" width="150" height="210">' +
      '<div class="ar-hrdina__t"><span class="ar-stitek">' + esc(s.kdy) + '</span><h2>' + esc(s.titul) + '</h2><ul class="ar-hrdina__c">' + s.cisla.slice(0, 4).map(cislo).join('') + '</ul></div></section>' +
    '<section class="card"><h3 class="ar-h">Na sobě a cíl <small>malý obrázek = čím se to nahradí</small></h3>' + postavaUctuHtml() + '</section>' +
    '<section class="card"><h3 class="ar-h">Co vylepšit dál <small>klepni pro postup</small></h3>' + systemyHtml() + '</section>' +
    '<section class="card"><h3 class="ar-h">Jak hrát</h3>' + dlazdiceKaret(kartySkupiny('Jak hrát')) + '</section>' +
    '<details class="card ar-kap"><summary><b>S kusy v batohu</b><small>Materiál na SS výbavu, nic nerozebírat</small></summary>' + kol(DATA.kolekce) + '</details>' +
    '<details class="card ar-kap"><summary><b>Dlouhodobý plán</b><small>Pořadí SS kusů a co kvůli tomu nechávat</small></summary>' + planHtml() + '</details>' +
    '<details class="card ar-kap"><summary><b>Všechna čísla účtu</b><small>' + esc(s.kdy) + '</small></summary><p>' + esc(s.shrnuti) + '</p><ul class="ar-cisla">' + s.cisla.slice(4).map(cislo).join('') + '</ul></details>';
}

/** Farmení: jedna odpověď, kam dát energii, dnešní eventy, kapitoly a běžící akce. */
function farmaZalozkaHtml() {
  const F = DATA.farma; const ted = Date.now(); const den = herniDen(ted);
  const ev = DATA.poradna.flatMap((o) => o.bloky || []).find((b) => b.eventy).eventy;
  const mini = (pole) => '<div class="ar-dne">' + pole.map((e) => '<button type="button" data-ar-otazka="denni"><img src="' + obr(e.o) + '" alt="" loading="lazy" width="150" height="87"><b>' + esc(e.n) + '</b><small>' + esc(e.v) + '</small></button>').join('') + '</div>';
  const datum = (d) => { const [, m, x] = d.split('-').map(Number); return x + '. ' + m + '.'; };
  const od = (a) => (a.od ? konecDne({ do: a.od, utc: a.utc }) : 0);
  const ceka = (a) => od(a) > ted || (a.od && !a.jiste); // odhadnutý začátek sám nespustí „Běží teď“, dokud ho nepotvrdí hra
  const akce = DATA.akce.filter((a) => !a.do || konecDne({ do: a.do }) > ted).sort((a, b) => Boolean(ceka(a)) - Boolean(ceka(b)) || od(a) - od(b) || String(a.do).localeCompare(String(b.do)));
  const akceHtml = (a) => { const pak = ceka(a); const t = (pak ? 'od ' + datum(a.od) + (a.jiste ? '' : od(a) > ted ? ' (odhad)' : ' (odhad), ověř ve hře') : a.do ? 'do ' + datum(a.do) + ' 17:00' : 'běží') + ' · ' + a.t;
    return dlazdice(a.otazka ? 'data-ar-otazka="' + esc(a.otazka) + '"' : 'disabled', a.o, a.n, t, pak ? '' : a.z); };
  const bezici = akce.filter((a) => !ceka(a)), budouci = akce.filter(ceka);
  return '<section class="card"><h2 class="ar-h">Kam dát energii</h2><p class="ar-por__kratce">' + esc(F.verdikt) + '</p>' + blokHtml({ karty: F.karty, cislovat: true }) + '</section>' +
    '<section class="card"><h3 class="ar-h">Dnešní eventy <small>v 17:00 se mění</small></h3>' + mini(ev.filter((e) => bezi(e.d, den))) + '</section>' +
    '<div class="ar-dva"><section class="card"><h3 class="ar-h">Běží teď</h3><div class="ar-dlm ar-dlm--jedna">' + bezici.map(akceHtml).join('') + '</div></section>' +
      '<section class="card"><h3 class="ar-h">Přijde</h3><div class="ar-dlm ar-dlm--jedna">' + budouci.map(akceHtml).join('') + '</div></section></div>' +
    '<section class="card"><h3 class="ar-h">Kde co padá v Quick Raidu <small>nejvyšší kapitola, která ti jde</small></h3>' + farmaHtml() + '<p class="ar-odkazy"><button type="button" class="btn btn--ghost btn--sm" data-ar-otazka="stage">Všechny kapitoly</button></p></section>' +
    '<section class="card"><h3 class="ar-h">Podrobně</h3>' + dlazdiceKaret(kartySkupiny('Farmení')) + '</section>';
}

/** Zásoby: klíče a na co čekají, materiály, nákupy a obchody; dole kniha, zdroje a názvy. */
const SEKCE = {
  kniha: { n: 'Kniha znalostí', o: 'i_book', t: 'Jak fungují systémy hry', html: () => knihaHtml() },
  zdroje: { n: 'Zdroje', o: 'x_oracle', t: 'Weby, videa a lidé, ze kterých to je', html: () => zdrojeHtml() }
};
function zasobyZalozkaHtml() {
  const material = '<div class="ar-karty">' + DATA.zasoby.map((k) => '<div class="ar-karta"><img src="' + obr(k.obr) + '" alt="" loading="lazy" width="56" height="56"><div class="ar-karta__t"><b>' + esc(k.nazev) + '</b><small>' + esc(k.co) + '</small></div></div>').join('') + '</div>';
  return '<section class="card"><h2 class="ar-h">Klíče a krabice <small>kdy je otevřít</small></h2>' + setriHtml() + '</section>' +
    '<section class="card"><h3 class="ar-h">Nákupy a obchody</h3>' + dlazdiceKaret(kartySkupiny('Nákupy')) + '</section>' +
    '<section class="card"><h3 class="ar-h">Materiály <small>kolik máš a kam patří</small></h3>' + material + '</section>' +
    '<section class="card"><h3 class="ar-h">Slovníky a zdroje</h3><div class="ar-dlm">' + kartySkupiny('Slovníky').map((x) => dlazdice('data-ar-otazka="' + esc(x.id) + '"', x.ikona, x.nazev, x.co || x.otazka)).join('') +
      Object.entries(SEKCE).map(([k, x]) => dlazdice('data-ar-sekce="' + k + '"', x.o, x.n, x.t)).join('') + '</div></section>';
}

function nazoryHtml(n) {
  return (n || []).map((x) => '<blockquote class="ar-nazor"><p>' + esc(x.text) + '</p><cite>' + esc(x.kdo) + (x.url ? ' · ' + odkaz(x.url) : '') + '</cite></blockquote>').join('');
}

// Kapitoly kolem rozdělané (Michal 13. 12. 2026): co padá v Quick Raidu a co čeká dál. Data js/archero_stage.js, postup DATA.stav.postup.
const MODY = { N: 'Normal', H: 'Hero', I: 'Inferno' };
const KUSY = { w: 'zbraň', n: 'náramek', a: 'zbroj', m: 'medailon', k: 'kniha', p: 'prsten', s: 'spirit' };
const TYPY = { b: '', v: 'Wave', o: 'Boss', ov: 'Boss-Wave', 1: 'všechny vlny v jedné místnosti' };
const KAMENY = { A: 'Attack Magestone', D: 'Defense Magestone', B: 'Balanced Magestone' };
const TOTEMY = { G: 'Great', R: 'Rare', E: 'Epic', L: 'Legendary' };
const stIk = (o, popis) => '<img src="' + obr('st_' + o) + '" alt="' + esc(popis) + '" title="' + esc(popis) + '" loading="lazy" width="30" height="30">';
const nejisty = (m, r) => m === 'H' && r[0] >= 62 && r[4] !== 'A'; // tabulka a pravidlo wiki si tu odporují
// Vejce příšer s Crit Damage (25. 12. 2026): které padají v které kapitole a jak silné jsou příšery proti tomu, co už je hotové.
const PRISERY = { d: ['x_m_firedemon', 'Fire Demon'], r: ['x_m_scarlet', 'Scarlet Mage'], s: ['x_m_skull', 'Skull Wizard'], i: ['x_m_icemage', 'Ice Mage'], b: ['x_m_fallenbat', 'Fallen Bat'], g: ['x_m_flameghost', 'Flame Ghost'] };
const RADKU = 12; // kolik kapitol je vidět, zbytek je sbalený
/** Quick Raid jde až po druhém dohrání; stav.zamceno = dohrané jen jednou nebo nejisté. */
const raidJde = (m, n) => n < DATA.stav.postup[m][0] && !((DATA.stav.zamceno || {})[m] || []).includes(n);
const vejIk = (x) => '<img src="' + obr(PRISERY[x][0]) + '" alt="' + PRISERY[x][1] + '" title="' + PRISERY[x][1] + '" loading="lazy" width="30" height="30">';
const vejceKap = (n) => VEJCE[n] || ['', 0];
const podil = (n) => { const v = vejceKap(n); return v[1] ? 100 * v[0].length / v[1] : 0; };
const proc = (x) => Math.round(100 * x) + '\u00a0%';
/** Nejsilnější hotová kapitola v Normal = měřítko síly. */
const meritko = () => Object.keys(SILA).map(Number).filter((n) => n < DATA.stav.postup.N[0]).reduce((a, n) => (!a || SILA[n][0] > SILA[a][0] ? n : a), 0);
const silaKap = (n) => { const k = meritko(); return k && SILA[n] ? [SILA[n][0] / SILA[k][0], SILA[n][1] / SILA[k][1]] : null; };
function stageRadek(m, r, stav) {
  const cis = (ik, popis, v) => '<span class="cisla" title="' + popis + '">' + stIk(ik, popis) + esc(v) + '</span>';
  const v = vejceKap(r[0]); const t = m !== 'I' && stav !== 'ok' && TRUHLY[m][r[0]]; const s = m === 'N' && stav !== 'ok' && silaKap(r[0]);
  const truhla = t ? 'První průchod: ' + [t[0] + ' gemů', t[1] && t[1] + ' energie', t[2] && t[2] + '× Golden key', t[3] && t[3] + '× Obsidian key'].filter(Boolean).join(', ') + (m === 'H' ? ' a scrolly' : '') + '.' : '';
  return '<li class="ar-st' + (stav ? ' ar-st--' + stav : '') + '" data-st="' + m + r[0] + '"><div class="ar-st__k"><b class="cisla">' + m + r[0] + '</b><small>' + r[1] + ' místností' + (TYPY[r[2]] ? ' · ' + TYPY[r[2]] : '') + '</small>' +
      (stav === 'ted' ? '<span class="ar-zn ar-zn--ano">Jsi tady' + (DATA.stav.postup[m][1] ? ' · ' + esc(DATA.stav.postup[m][1]) : '') + '</span>' : '') + '</div>' +
    '<div class="ar-st__v">' + r[3].split('').map((k) => '<span>' + stIk(k, KUSY[k]) + KUSY[k] + '</span>').join('') + '</div>' +
    '<div class="ar-st__v">' + (r[4] ? '<span>' + stIk('d' + r[4], KAMENY[r[4]]) + KAMENY[r[4]].split(' ')[0] + (nejisty(m, r) ? ' ?' : '') + '</span>' : '') +
      (r[5] ? '<span>' + r[5].split('').map((x) => stIk('t' + x, TOTEMY[x] + ' totem')).join('') + r[5].split('').map((x) => TOTEMY[x]).join(' + ') + '</span>' : '') + '</div>' +
    '<div class="ar-st__v">' + (r[6] ? '<span class="cisla">' + esc(r[6]) + ' tis. XP</span>' + cis('pero', 'Winged Breath', r[7]) + cis('pisek', 'Glittersand', r[8]) : '<span class="ar-st__nic">množství wiki nemá</span>') + '</div>' +
    '<div class="ar-st__v">' + (v[0] ? '<span class="cisla">' + v[0].split('').map(vejIk).join('') + v[0].length + ' z ' + v[1] + ' vajec</span>' : '<span class="ar-st__nic">' + (v[1] ? 'vejce bez Crit Damage' : 'vejce tu žádná uvedená') + '</span>') + '</div>' +
    (truhla || s ? '<p>' + truhla + (s ? ' Příšery na konci proti N' + meritko() + ': HP ' + proc(s[0]) + ', útok ' + proc(s[1]) + '.' : '') + '</p>' : '') +
    (m === 'I' ? '<p>Síla ' + esc(r[9]) + ' · požehnání ' + esc(r[10]) + ' · brání ' + esc(r[11]) + '. První průchod: ' + r[12] + ' gemů' + (r[13] ? ', ' + esc(r[13]) : '') + ', na konci ' + esc(r[14]) + '.</p>' : '') + '</li>';
}
function stageHtml() {
  const m = c.mod; const ja = DATA.stav.postup[m][0];
  const radky = STAGE[m].filter((r) => (!c.kus || r[3].includes(c.kus)) && (!c.vejce || vejceKap(r[0])[0].includes(c.vejce)));
  const dal = radky.filter((r) => r[0] >= ja); const hotove = radky.filter((r) => raidJde(m, r[0])).reverse(); const jednou = radky.filter((r) => r[0] < ja && !raidJde(m, r[0])).reverse();
  const seznam = (pole, popis, stav) => { // dlouhý seznam: zbytek sbalený
    const li = (x) => '<ul class="ar-sty">' + x.map((r) => stageRadek(m, r, stav(r))).join('') + '</ul>'; const zb = pole.slice(RADKU);
    return li(pole.slice(0, RADKU)) + (zb.length ? '<details class="ar-st__dal"><summary>' + popis + ' ' + m + zb[0][0] + ' až ' + m + zb[zb.length - 1][0] + ' (' + zb.length + ')</summary>' + li(zb) + '</details>' : '');
  };
  const filtr = '<div class="ar-st__f" role="group" aria-label="Jen kapitoly s výbavou">' + Object.entries(KUSY).map(([k, n]) =>
    '<button type="button" data-ar-kus="' + k + '" aria-pressed="' + (c.kus === k) + '">' + stIk(k, n) + n + '</button>').join('') + '</div>' +
    '<div class="ar-st__f" role="group" aria-label="Jen kapitoly s vejcem">' + Object.entries(PRISERY).map(([k, p]) =>
    '<button type="button" data-ar-vejce="' + k + '" aria-pressed="' + (c.vejce === k) + '">' + vejIk(k) + p[1] + '</button>').join('') + '</div>';
  return '<div class="ar-st__h">' + segment(Object.entries(MODY), m, 'data-ar-mod', 'Režim') + filtr + '</div>' +
    (radky.length ? '' : '<p class="ar-st__n">V téhle části kapitol to nepadá.' + (c.vejce === 'g' ? ' Flame Ghost je v Normal i Hero jen v kapitolách 4 až 27.' : '') + '</p>') +
    (dal.length ? '<p class="ar-st__n">Před tebou</p>' + seznam(dal, 'Ještě dál:', (r) => (r[0] === ja ? 'ted' : '')) : '') +
    (jednou.length ? '<p class="ar-st__n">Dohrané, ale Quick Raid tu nejspíš ještě nejde – odemkne ho druhé dohrání</p>' + seznam(jednou, 'Starší:', () => 'ok') : '') +
    (hotove.length ? '<p class="ar-st__n">Hotové – jde v nich Quick Raid</p>' + seznam(hotove, 'Starší:', () => 'ok') : '') +
    (m === 'H' ? '<p class="ar-por__zdroj">? = u Defense a Balanced si wiki odporuje, podívej se před Quick Raidem do náhledu odměn.</p>' : '');
}
/** Sloupce: jak silné jsou příšery na konci kapitol před tebou (HP proti nejsilnější hotové). */
function silaHtml() {
  const ja = DATA.stav.postup.N[0]; const k = meritko(); const kap = Object.keys(SILA).map(Number).filter((n) => n >= ja - 3 && n <= ja + 13);
  const max = Math.max(...kap.map((n) => silaKap(n)[0]));
  return '<table class="ar-sila"><caption>HP a útok příšer na konci kapitoly, Normal ' + k + ' = 100 %</caption><thead><tr><th scope="col">Kapitola</th><th scope="col">HP</th><th scope="col">Útok</th></tr></thead><tbody>' + kap.map((n) => {
    const s = silaKap(n);
    return '<tr' + (s[0] >= 1.3 ? ' class="ar-sila--tezka"' : '') + '><th scope="row" class="cisla">N' + n + (n === ja ? ' <small>teď</small>' : '') + '</th><td><span class="ar-sila__s"><i style="width:' + Math.max(2, Math.round(100 * s[0] / max)) + '%"></i></span><b class="cisla">' + proc(s[0]) + '</b></td><td class="cisla">' + proc(s[1]) + '</td></tr>';
  }).join('') + '</tbody></table>';
}
/** Kapitoly podle toho, jaký díl jejich vajec má Crit Damage. */
function vejceHtml() {
  const tab = (nadpis, pole) => '<h4 class="ar-por__nadpis">' + nadpis + '</h4><div class="tabulka-obal"><table class="ar-tab ar-vejce"><thead><tr><th>Quick Raid</th><th>Vejce s Crit Damage</th><th>Druhů s Crit Damage</th><th>XP</th><th>Výbava</th></tr></thead><tbody>' +
    pole.map((r) => '<tr><th scope="row" class="cisla">N' + r[0] + '</th><td><span class="ar-vejce__o">' + vejceKap(r[0])[0].split('').map(vejIk).join('') + '</span></td><td class="cisla">' + Math.round(podil(r[0])) + '\u00a0% <small>(' + vejceKap(r[0])[0].length + ' z ' + vejceKap(r[0])[1] + ')</small></td><td class="cisla">' + esc(r[6]) + ' tis.</td><td>' + r[3].split('').map((x) => KUSY[x]).join(' + ') + '</td></tr>').join('') + '</tbody></table></div>';
  const radit = (jde) => STAGE.N.filter((r) => r[0] >= 85 && jde(r[0]) && podil(r[0]) >= 10).sort((a, b) => podil(b[0]) - podil(a[0]) || b[0] - a[0]);
  return tab('Kde co padá: raid jde hned', radit((n) => raidJde('N', n))) + tab('Kde co padá: až je dohraješ dvakrát', radit((n) => !raidJde('N', n)));
}
/** Nejvyšší kapitola, ve které jde Quick Raid, pro každý druh výbavy a kamene – počítá se z postupu. */
function farmaHtml() {
  const nej = (m, jde) => { const r = STAGE[m].filter((x) => raidJde(m, x[0]) && jde(x)).pop(); return r ? m + r[0] : '–'; };
  const radek = (ik, n, jde, kde) => '<tr><th scope="row"><span class="ar-ik">' + stIk(ik, n) + n + '</span></th>' + ['N', 'H', 'I'].map((m) => '<td class="cisla">' + (kde.includes(m) ? nej(m, jde) : '–') + '</td>').join('') + '</tr>';
  return '<div class="tabulka-obal"><table class="ar-tab ar-farma"><thead><tr><th>Chci</th><th>Normal</th><th>Hero</th><th>Inferno</th></tr></thead><tbody>' +
    Object.entries(KUSY).map(([k, n]) => radek(k, n, (r) => r[3].includes(k), 'NHI')).join('') +
    Object.entries(KAMENY).map(([k, n]) => radek('d' + k, n, (r) => r[4] === k, 'HI')).join('') + '</tbody></table></div>';
}

function knihaHtml() {
  return '<p class="napoveda">' + esc(DATA.knihaUvod) + '</p><div class="ar-mrizka ar-mrizka--kniha">' + DATA.kniha.map((k) =>
    '<details class="card ar-kap"><summary><b>' + esc(k.nazev) + '</b><small>' + esc(k.kratce) + '</small></summary>' +
    (k.body || []).map((b) => Array.isArray(b) ? seznam(b) : '<p>' + esc(b) + '</p>').join('') + '</details>').join('') + '</div>';
}

// Poradna (8. 12. 2026): otázky k účtu, odpovědi z Gemini Notebooku nad celou archero.wiki + dokumentem o účtu,
// u každé snímky z Michalovy hry s popiskem (kde to ve hře je). Blok odpovědi: text | [seznam] | {nadpis} | {tab: [hlavička, …řádky]}.
// Skilly v běhu (12. 12. 2026): tier list z dlaždic s ikonami {tiery}, pořadí / sady {rada} a dvojice {kombo}; klepnutí = okno skillu.
const skill = (id) => (DATA.skilly || {})[id];
function skillIkona(id) {
  const s = skill(id); if (!s) return '';
  return '<button type="button" class="ar-sk' + (s[1] ? ' ar-sk--' + s[1] : '') + '" data-ar-detail="k:' + esc(id) + '" title="' + esc(s[2]) + '"><img src="' + obr('sk_' + id) + '" alt="" loading="lazy" width="56" height="56">' +
    '<span class="ar-sk__t"><b>' + esc(s[0]) + '</b><small>' + esc(s[2]) + '</small></span></button>';
}
const skillRada = (ids, znak) => '<div class="ar-rada">' + ids.map(skillIkona).join(znak ? '<span class="ar-rada__z" aria-hidden="true">' + znak + '</span>' : '') + '</div>';

// Denní eventy (12. 12. 2026): hra mění den v 1:00 japonského času = 16:00 UTC (u nás 17:00, v létě 18:00), takže herní den = UTC + 8 h.
const DNY = ['neděle', 'pondělí', 'úterý', 'středa', 'čtvrtek', 'pátek', 'sobota'];
const herniDen = (ms) => new Date(ms + 8 * 3600e3).getUTCDay();
const bezi = (d, den) => d === 'denne' || den === 0 || (d === 'lichy' ? den % 2 === 1 : den % 2 === 0);
const KDY = { denne: 'každý den', lichy: 'Po · St · Pá · Ne', sudy: 'Út · Čt · So · Ne' };
function eventKarta(e, zavreny) {
  const r = (n, t) => '<dt>' + n + '</dt><dd>' + esc(t) + '</dd>';
  return '<section class="ar-ev ar-ev--' + e.z + (zavreny ? ' ar-ev--zavreny' : '') + '"><img src="' + obr(e.o) + '" alt="' + esc(e.n) + ' ve hře" loading="lazy" width="640" height="370">' +
    '<div class="ar-ev__t"><header><b>' + esc(e.n) + '</b><span class="ar-ev__v">' + esc(e.v) + '</span></header>' +
    '<p class="ar-ev__p"><span>⚡ ' + esc(e.en) + '</span><span>' + esc(KDY[e.d]) + '</span></p>' +
    '<dl>' + r('Vstupy', e.vst) + r('Dokup', e.dok) + r('Padá', e.pada) + '</dl><p>' + esc(e.jak) + '</p></div></section>';
}
function eventyHtml(pole) {
  const ted = Date.now(); const den = herniDen(ted);
  const reset = new Date((Math.floor((ted + 8 * 3600e3) / 864e5) + 1) * 864e5 - 8 * 3600e3);
  const cas = reset.toLocaleTimeString('cs-CZ', { hour: 'numeric', minute: '2-digit' });
  const dnes = pole.filter((e) => bezi(e.d, den)); const ne = pole.filter((e) => !bezi(e.d, den));
  return '<p class="ar-ev__den">Ve hře je teď <b>' + DNY[den] + '</b>. Další herní den začne v <b class="cisla">' + cas + '</b>. Odpočty přímo na výstřižcích jsou staré, ze 7. 12.</p>' +
    '<h4 class="ar-por__nadpis">Teď otevřené</h4><div class="ar-evy">' + dnes.map((e) => eventKarta(e)).join('') + '</div>' +
    (ne.length ? '<h4 class="ar-por__nadpis">Otevřou se v ' + cas + '</h4><div class="ar-evy">' + ne.map((e) => eventKarta(e, true)).join('') + '</div>' : '');
}
function tydenHtml() {
  const ev = (DATA.poradna || []).flatMap((o) => o.bloky || []).find((b) => b.eventy).eventy; const den = herniDen(Date.now());
  const radek = (n, d, energie) => '<div class="ar-tyd' + (d === den || (d && den && d % 2 === den % 2) ? ' je-dnes' : '') + '"><header><b>' + n + '</b><small>' + energie + '</small></header><div>' +
    ev.filter((e) => bezi(e.d, d)).map((e) => '<span><img src="' + obr(e.o) + '" alt="" loading="lazy" width="96" height="56">' + esc(e.n) + '</span>').join('') + '</div></div>';
  return radek('Pondělí, středa, pátek', 1, 'asi 80 energie na všechno i s 2. vstupem do Maze') + radek('Úterý, čtvrtek, sobota', 2, 'asi 30 energie') + radek('Neděle', 0, 'všechno, asi 110 energie') +
    '<p>Den ve hře začíná už předchozí den v 17:00 (v létě v 18:00). Pondělní eventy tedy hraješ od nedělního večera. Hero Duel v energii započítaný není.</p>';
}

function blokHtml(b) {
  if (b && b.stage) return stageHtml();
  if (b && b.farma) return farmaHtml();
  if (b && b.silaKapitol) return silaHtml();
  if (b && b.vejceKapitol) return vejceHtml();
  if (b && b.odkaz) return '<p class="ar-odkazy">' + b.odkaz.map(([id, t]) => '<button type="button" class="btn btn--ghost btn--sm" ' + (id.startsWith('tab:') ? 'data-ar-zalozka="' + esc(id.slice(4)) : id.startsWith('sekce:') ? 'data-ar-sekce="' + esc(id.slice(6)) : 'data-ar-otazka="' + esc(id)) + '">' + esc(t) + '</button>').join('') + '</p>';
  if (b && b.nazory) return '<div class="ar-nazory">' + nazoryHtml(b.nazory) + '</div>';
  if (b && b.eventy) return eventyHtml(b.eventy);
  if (b && b.eventyMimo) return '<div class="ar-evy">' + b.eventyMimo.map((e) => eventKarta(e)).join('') + '</div>';
  if (b && b.tyden) return tydenHtml();
  if (b && b.foto) return '<figure class="ar-foto"><img src="' + obr(b.foto) + '" alt="" loading="lazy" width="640" height="452"><figcaption>' + esc(b.popis) + '</figcaption></figure>';
  if (b && b.karty) return '<div class="ar-karty' + (b.velke ? ' ar-karty--velke' : '') + '">' + b.karty.map((k, i) => '<div class="ar-karta' + (k.z ? ' ar-karta--' + k.z : '') + '">' + (k.o ? '<img src="' + obr(k.o) + '" alt="" loading="lazy" width="64" height="64">' : '<span class="ar-karta__bez" aria-hidden="true">' + esc(k.n[0]) + '</span>') +
    '<div class="ar-karta__t"><b>' + (b.cislovat ? '<span class="ar-karta__c cisla">' + (i + 1) + '</span>' : '') + esc(k.n) + '</b>' + (k.s ? '<span class="ar-karta__s cisla">' + esc(k.s) + '</span>' : '') +
    '<small>' + esc(k.t) + '</small></div>' + znamka(k.z) + '</div>').join('') + '</div>';
  if (b && b.runy) return '<div class="ar-runy">' + b.runy.map((x) => '<section class="ar-runa"><header><b>' + esc(x.n) + '</b><span>' + esc(x.co) + '</span></header>' +
    x.r.map((r) => '<div class="ar-runa__r ar-runa__r--' + r[2] + '"><img src="' + obr(r[0]) + '" alt="" loading="lazy" width="34" height="34"><span>' + esc(r[1]) + (r[3] ? '<small>→ ' + esc(r[3]) + '</small>' : '') + '</span></div>').join('') + '</section>').join('') + '</div>';
  if (b && b.schody) return '<div class="ar-schody">' + b.schody.map((s) => '<span class="ar-schod ar-schod--' + s[1] + ' cisla"><img src="' + obr('x_g11') + '" alt="" width="28" height="28">' + esc(String(s[0])) + '</span>').join('') + '</div><p>' + esc(b.text) + '</p>';
  if (b && b.tiery) return b.tiery.map((x, i) => '<section class="ar-tier ar-tier--' + (i + 1) + '"><header><b>' + esc(x.t) + '</b><span>' + esc(x.popis) + '</span></header><div class="ar-tier__m">' +
    x.s.map(skillIkona).join('') + '</div></section>').join('');
  if (b && b.postava) return postavaHtml(b.postava);
  if (b && b.tierKarty) return b.tierKarty.map((x, i) => '<section class="ar-tier ar-tier--' + (i + 1) + ' ar-tier--karty"><header><b>' + esc(x.t) + '</b><span>' + esc(x.popis) + '</span></header>' + blokHtml({ karty: x.k }) + '</section>').join('');
  if (b && b.rada) return '<div class="ar-kombo"><p>' + esc(b.text) + '</p>' + skillRada(b.rada, b.volne ? '' : '›') + '</div>';
  if (b && b.kombo) return '<div class="ar-komba">' + b.kombo.map((x) => '<div class="ar-kombo' + (x.ne ? ' ar-kombo--ne' : '') + '">' + skillRada(x.s, x.ne ? '×' : '+') + '<p>' + esc(x.text) + '</p></div>').join('') + '</div>';
  if (Array.isArray(b)) return seznam(b);
  if (b && b.nadpis) return '<h4 class="ar-por__nadpis">' + esc(b.nadpis) + '</h4>';
  if (b && b.tab) return '<div class="tabulka-obal"><table class="ar-tab"><thead><tr>' + b.tab[0].map((s) => '<th>' + esc(s) + '</th>').join('') + '</tr></thead><tbody>' +
    b.tab.slice(1).map((r) => '<tr>' + r.map((x, i) => i ? '<td>' + esc(x) + '</td>' : '<th scope="row">' + sObrazkem(x) + '</th>').join('') + '</tr>').join('') + '</tbody></table></div>';
  if (b && b.vic) return '<details class="ar-vic"><summary>' + esc(b.vic) + '</summary>' + b.bloky.map(blokHtml).join('') + '</details>';
  if (b && b.pary) return '<dl class="ar-pary">' + b.pary.map(([n, x]) => '<dt>' + esc(n) + '</dt><dd>' + esc(x) + '</dd>').join('') + '</dl>';
  if (b && b.pozor) return '<p class="ar-por__pozor">' + esc(b.pozor) + '</p>';
  return '<p>' + esc(b && b.text || b) + '</p>';
}

// Celá odpověď (Michal 8. 12.: „rád si to někdy přečtu“): markdown notebooku z js/archero_poradna_plne.js, načte se
// až po přepnutí. Převod jen toho, co notebook píše: nadpisy, odstavce, seznamy i vnořené, tabulky, citace, čára,
// **tučně**, *kurzíva*, `kód`, <br> v buňce. Nejdřív esc, pak značky – text notebooku nikdy nejde do HTML syrový.
// Ke jménu skillu, draka, klíče nebo předmětu přidá jeho obrázek (Michal 12. 12.: „nechci jen názvy, chci je s obrázkem“).
let nazvyObr = null, nazvyVzor = null;
function nazvy() {
  if (!nazvyObr) {
    nazvyObr = new Map(Object.entries(DATA.ikony || {}));
    for (const [id, s] of Object.entries(DATA.skilly || {})) nazvyObr.set(s[0], 'sk_' + id);
    const vse = [...nazvyObr.keys()].sort((a, b) => b.length - a.length).map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    nazvyVzor = new RegExp('(?<![\\p{L}\\p{N}])(?:' + vse.join('|') + ')(?![\\p{L}\\p{N}])', 'u');
  }
  return nazvyObr;
}
/** Obrázek první známé věci v textu (celé slovo, nejdelší název) – tabulky a seznamy tak mají obrázky samy. */
function obrVTextu(t) { const n = nazvy(); const m = nazvyVzor.exec(String(t)); return m && n.get(m[0]); }
function sObrazkem(t) { const o = obrVTextu(t); return o ? '<span class="ar-ik"><img src="' + obr(o) + '" alt="" loading="lazy" width="32" height="32"><span>' + esc(t) + '</span></span>' : esc(t); }
function obrKNazvu(html) {
  const n = nazvy(); const k = [...n.keys()].find((x) => esc(x) === html);
  return k ? '<span class="ar-ik"><img src="' + obr(n.get(k)) + '" alt="" loading="lazy" width="28" height="28"><b>' + html + '</b></span>' : '<code>' + html + '</code>';
}
function mdRadek(s) {
  const kody = [];
  let t = esc(s).replace(/&lt;br\s*\/?&gt;/gi, '<br>')
    .replace(/`([^`]+)`/g, (m, k) => { kody.push(obrKNazvu(k)); return '\u0000' + (kody.length - 1) + '\u0000'; });
  t = t.replace(/\*\*([^*]+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*\p{L}\p{N}])\*([^*\s][^*]*?)\*(?!\*)/gu, '$1<i>$2</i>');
  return t.replace(/\u0000(\d+)\u0000/g, (m, i) => kody[Number(i)]);
}
const MD_POLOZKA = /^(\s*)([*+-]|(\d+)[.)])\s+(.*)$/;
const MD_BLOK = /^\s*(#{1,6}\s|>|\||(-{3,}|\*{3,}|_{3,})\s*$)/;
function mdHtml(md) {
  const r = String(md || '').replace(/\r/g, '').replace(/\t/g, '    ').split('\n');
  let html = ''; let i = 0; const odst = [];
  const zavri = () => { if (odst.length) { html += '<p>' + mdRadek(odst.join(' ')) + '</p>'; odst.length = 0; } };
  while (i < r.length) {
    const l = r[i]; let m;
    if (!l.trim()) { zavri(); i++; continue; }
    if ((m = l.match(/^\s*(#{1,6})\s+(.*)$/))) { zavri(); const u = Math.max(3, Math.min(6, m[1].length)); html += '<h' + u + '>' + mdRadek(m[2].replace(/\s#+\s*$/, '')) + '</h' + u + '>'; i++; continue; }
    if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(l)) { zavri(); html += '<hr>'; i++; continue; }
    if (/^\s*>/.test(l)) {
      zavri(); const c2 = [];
      while (i < r.length && /^\s*>/.test(r[i])) c2.push(r[i++].replace(/^\s*>\s?/, ''));
      html += '<div class="ar-por__pozor">' + mdHtml(c2.join('\n')) + '</div>'; continue;
    }
    if (/^\s*\|/.test(l)) {
      zavri(); const radky = [];
      while (i < r.length && /^\s*\|/.test(r[i])) radky.push(r[i++]);
      const bunky = (x) => x.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((s) => s.trim());
      const telo = radky.filter((x, j) => !(j === 1 && /^[\s|:-]+$/.test(x)));
      const [hl, ...zb] = telo.map(bunky);
      html += '<div class="tabulka-obal"><table class="ar-tab"><thead><tr>' + hl.map((s) => '<th>' + mdRadek(s) + '</th>').join('') + '</tr></thead><tbody>' +
        zb.map((rr) => '<tr>' + rr.map((s) => '<td>' + mdRadek(s) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
      continue;
    }
    if (MD_POLOZKA.test(l)) {
      zavri(); const zas = []; // zásobník otevřených seznamů {odsazeni, typ}
      while (i < r.length) {
        const x = r[i];
        if (!x.trim()) { // prázdný řádek: seznam pokračuje jen položkou nebo odsazeným pokračováním
          const dal = r.slice(i + 1).find((y) => y.trim());
          if (dal && (MD_POLOZKA.test(dal) || /^\s{2,}\S/.test(dal))) { i++; continue; }
          break;
        }
        const p = x.match(MD_POLOZKA);
        if (!p) {
          if (/^\s+\S/.test(x) || !MD_BLOK.test(x)) { html += '<br>' + mdRadek(x.trim()); i++; continue; } // pokračování položky
          break;
        }
        const od = p[1].length; const typ = p[3] ? 'ol' : 'ul';
        while (zas.length && od < zas[zas.length - 1].od) html += '</li></' + zas.pop().typ + '>';
        const vrch = zas[zas.length - 1];
        if (vrch && od === vrch.od && typ === vrch.typ) html += '</li>';
        else {
          if (vrch && od === vrch.od) html += '</li></' + zas.pop().typ + '>';
          html += '<' + typ + (typ === 'ol' && p[3] !== '1' ? ' start="' + Number(p[3]) + '"' : '') + '>';
          zas.push({ od, typ });
        }
        html += '<li>' + mdRadek(p[4]); i++;
      }
      while (zas.length) html += '</li></' + zas.pop().typ + '>';
      continue;
    }
    odst.push(l.trim()); i++;
  }
  zavri();
  return html;
}

let PLNE = null; let plneStav = ''; // '' | 'nacita' | 'chyba'
function nactiPlne() {
  if (PLNE || plneStav) return; // po chybě znovu až klepnutím na přepínač (jinak by se překreslování točilo dokola)
  plneStav = 'nacita';
  import('./archero_poradna_plne.js').then((m) => { PLNE = m.PLNE; plneStav = ''; }, () => { plneStav = 'chyba'; }).finally(zmeneno);
}

function plnaHtml(o) {
  if (!PLNE) {
    nactiPlne();
    return plneStav === 'chyba' ? '<p class="ar-por__pozor">Celou odpověď se nepodařilo načíst. Zkus to znovu, až budeš připojený (klepni na „Celá odpověď“).</p>'
      : '<p class="napoveda">Načítám celou odpověď…</p>';
  }
  return '<p class="ar-por__zdroj ar-md__uvod">Celá odpověď notebooku beze zkrácení, jen názvy jsou sjednocené podle hry.</p>' +
    (o.plnaPozn ? '<p class="ar-por__pozor"><b>Moje poznámka:</b> ' + esc(o.plnaPozn) + '</p>' : '') + '<div class="ar-md">' + (Array.isArray(o.plna) ? o.plna : [o.id]).map((k) => mdHtml(PLNE[k])).join('<hr>') + '</div>';
}

/** Karta v okně: verdikt, obsah, snímky ze hry. */
function kartaHtml(o) {
  const plna = o.plna && c.verze === 'plne', krok = krokKarty(o.id);
  const obrazky = (o.obrazky || []).map((f, i) => '<button type="button" class="ar-obr" data-ar-detail="o:' + esc(o.id) + ':' + i + '">' +
    '<img src="' + obr(f.obr) + '" alt="" loading="lazy"><span>' + esc(f.popis) + '</span>' + (f.kde ? '<small>' + esc(f.kde) + '</small>' : '') + '</button>').join('');
  return '<article class="ar-por__odp">' + (o.kratce ? '<p class="ar-por__kratce">' + esc(o.kratce) + '</p>' : '') +
    (o.plna ? '<div class="ar-por__verze">' + segment([['kratce', 'Stručně'], ['plne', 'Celá odpověď']], c.verze, 'data-ar-verze', 'Verze odpovědi') + '</div>' : '') +
    '<div class="ar-por__telo' + (obrazky ? '' : ' ar-por__telo--bez') + '"><div class="ar-por__text">' + (plna ? plnaHtml(o) : (krok ? blokHtml({ pary: krok }) : '') + (o.bloky || []).map(blokHtml).join('')) +
    (o.zdroj ? '<p class="ar-por__zdroj">' + esc(o.zdroj) + '</p>' : '') + '</div>' +
    (obrazky ? '<aside class="ar-por__obrazky" aria-label="Snímky ze hry">' + obrazky + '</aside>' : '') + '</div></article>';
}

function zdrojeHtml() {
  return DATA.zdroje.map((s) => '<section class="card"><h3 class="ar-h">' + esc(s.skupina) + '</h3><ul class="ar-zdroje">' +
    s.polozky.map((z) => '<li>' + odkaz(z.url, z.nazev) + (z.jazyk ? ' <span class="ar-jazyk">' + esc(z.jazyk) + '</span>' : '') + '<small>' + esc(z.co) + '</small></li>').join('') +
    '</ul></section>').join('');
}

const OBSAH = { dnes: () => dnesHtml(CIL.setri.filter((k) => k.dnes).map((k) => ({ o: k.o, n: k.n, t: k.dnes }))), postava: postavaZalozkaHtml, farma: farmaZalozkaHtml, zasoby: zasobyZalozkaHtml };

// Hledání na stránce: výsledky nahradí obsah záložky, dokud je v poli text. Pole leží v hlavičce, která se při psaní nepřekresluje.
let vysledky = [];
const vVysledcich = {}; // skupina → rozbalené všechny
function hledaniHtml() {
  nactiPlne();
  vysledky = hledejArchero(c.hledat, PLNE);
  const skup = [...new Set(vysledky.map((v) => v.skupina))];
  if (!skup.length) return '<section class="card"><p>' + (PLNE || plneStav === 'chyba' ? 'Nic nenalezeno. Zkus kratší slovo, anglický název ze hry nebo kapitolu (třeba H62).' : 'Hledám…') + '</p></section>';
  return skup.map((s) => {
    const pole = vysledky.map((v, i) => [v, i]).filter((x) => x[0].skupina === s); const n = vVysledcich[s] ? pole.length : 6;
    return '<section class="card ar-nal"><h3 class="ar-h">' + esc(s) + ' <small>' + pole.length + '</small></h3><ul>' + pole.slice(0, n).map(([v, i]) =>
      '<li><button type="button" data-ar-vysledek="' + i + '">' + (v.obr ? '<img src="' + obr(v.obr) + '" alt="" loading="lazy" width="38" height="38">' : '<i></i>') +
      '<span><b>' + esc(v.nazev) + '</b><small>' + v.ukazka + '</small></span></button></li>').join('') + '</ul>' +
      (pole.length > n ? '<button type="button" class="btn btn--ghost btn--sm" data-ar-vic="' + esc(s) + '">Ukázat všech ' + pole.length + '</button>' : '') + '</section>';
  }).join('');
}

/** Otevře výsledek hledání (i ze společného Ctrl K): záložka, karta, sekce nebo detail, a v textu najde hledané místo.
 *  cil = { zalozka?, otazka?, sekce?, detail?, verze?, mod?, radek?, fronta?, ukol?, slova }. */
export function otevriVysledek(cil) {
  if (cil.zalozka) c.zalozka = cil.zalozka;
  c.hledat = ''; c.kus = ''; c.vejce = '';
  c.verze = cil.verze === 'plne' ? 'plne' : 'kratce';
  if (cil.mod) c.mod = cil.mod;
  const klic = cil.fronta ? najdiUkol(cil.fronta, cil.ukol) : '';
  ulozVolby(); zmeneno(); window.scrollTo(0, 0);
  if (cil.otazka) otevriKartu(cil.otazka); else if (cil.sekce) otevriSekci(cil.sekce);
  if (cil.detail) { requestAnimationFrame(() => otevriDetail(cil.detail)); return; }
  let pokus = 0;
  const ukaz = () => { // celá odpověď se může teprve načítat
    const okna = document.querySelectorAll('[data-panel^="ar-"] .panel-telo');
    const koren = (cil.otazka || cil.sekce) && okna.length ? okna[okna.length - 1] : document.querySelector('#p-archero .ar-obsah');
    const vyber = cil.radek ? '[data-st="' + cil.radek + '"]' : klic ? '[data-ar-klic="' + klic + '"]' : '';
    const cile = koren ? [...koren.querySelectorAll(vyber || 'h2, h3, h4, p, li, tr, .ar-karta, .ar-ev, .ar-dl, .ar-kol, summary')] : [];
    const sedi = vyber ? cile : cile.filter((x) => { const t = norm(x.textContent); return cil.slova.every((s) => t.includes(s)); });
    const uzke = sedi.find((x) => !sedi.some((y) => y !== x && x.contains(y)));
    if (!uzke) { if (cil.verze === 'plne' && !PLNE && pokus++ < 40) setTimeout(ukaz, 100); return; }
    for (let kap = uzke.closest('details'); kap; kap = kap.parentElement.closest('details')) kap.open = true;
    uzke.scrollIntoView({ block: 'center' });
    uzke.classList.add('ar-nalez'); setTimeout(() => uzke.classList.remove('ar-nalez'), 2600);
  };
  if (cil.slova && cil.slova.length || klic || cil.radek) setTimeout(ukaz, 60);
}

const posledni = new WeakMap();
let budik = 0;
export function vykresliArchero(el) {
  if (!el) return;
  clearTimeout(budik); // otevřená stránka se překreslí sama, když něco začne nebo skončí
  budik = setTimeout(zmeneno, dalsiZmena(Date.now(), DATA.akce.flatMap((a) => [a.do && konecDne({ do: a.do }), a.od && konecDne({ do: a.od, utc: a.utc })].filter(Boolean))) - Date.now() + 500);
  orez([DATA.poradna, DATA.farma, CIL.setri, CIL.systemy, CIL.etapy], Date.now());
  const hlava = segment(ZALOZKY, c.zalozka, 'data-ar-zalozka', 'Část');
  const html = c.hledat.trim().length > 1 ? hledaniHtml() : OBSAH[c.zalozka]();
  prekresliOkna();
  const byl = posledni.get(el) || {};
  if (byl.hlava === hlava && byl.html === html) { srovnejPole(el); return; }
  posledni.set(el, { hlava, html });
  if (!el.querySelector('.ar-stranka')) {
    el.innerHTML = '<div class="ar-stranka"><div class="ar-hlava"><div class="ar-zalozky"></div><label class="ar-hledat">' + IKONY.hledat +
      '<input type="search" data-ar-hledat placeholder="Hledat v Archeru" aria-label="Hledat v Archeru" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"></label></div><div class="ar-obsah"></div></div>';
  }
  if (byl.hlava !== hlava) el.querySelector('.ar-zalozky').innerHTML = hlava;
  const obsah = el.querySelector('.ar-obsah'); obsah.dataset.cast = c.hledat.trim().length > 1 ? 'hledani' : c.zalozka;
  prekresli(obsah, html);
  srovnejPole(el);
}

function srovnejPole(el) { const p = el.querySelector('[data-ar-hledat]'); if (p && p.value !== c.hledat) p.value = c.hledat; }

export function podnadpis() { return DATA.stav.podnadpis; }

// ---------------------------------------------------------------- okno detailu

function najdiDetail(id) {
  if (/^p:/.test(id)) return detailSlotu(id.slice(2));
  if (/^y:/.test(id)) return detailSystemu(id.slice(2));
  if (/^k:/.test(id)) {
    const k = id.slice(2); const s = skill(k); if (!s) return null;
    const tier = (DATA.poradna || []).flatMap((o) => o.bloky || []).flatMap((b) => b.tiery || []).find((x) => x.s.includes(k));
    return { nazev: s[0], obr: 'sk_' + k, maly: true, podnadpis: (tier ? 'Tier ' + tier.t + ' · ' : '') + s[2],
      text: [s[3]].concat(s[1] === 'o' ? ['Anglický název je z roku 2023, ve hře ještě neověřený.'] : s[1] === 'w' ? ['Anglický název je podle názvu obrázku na wiki, ve hře ještě neověřený.'] : s[1] === 'p' ? ['Anglický název jsem nenašel. Poznáš ho podle ikony; pošli snímek a název doplním.'] : []) };
  }
  if (/^o:/.test(id)) {
    const [, q, i] = id.split(':'); const o = (DATA.poradna || []).find((x) => x.id === q); const f = o && o.obrazky && o.obrazky[Number(i)];
    return f && { nazev: o.nazev, obr: f.obr, podnadpis: o.otazka, text: [f.popis].concat(f.kde ? ['Kde ve hře: ' + f.kde] : [], f.detail || []) };
  }
  return null;
}

function detailHtml() {
  const d = c.detail && najdiDetail(c.detail);
  if (!d) return '';
  const media = (d.obr ? '<img class="' + (d.maly ? 'ar-det__ikona' : 'ar-det__snimek') + '" src="' + obr(d.obr) + '" alt="">' : '') +
    (d.snimek ? '<img class="ar-det__snimek" src="' + obr(d.snimek) + '" alt="" loading="lazy">' : '');
  return '<div class="ar-det"><div class="ar-det__media">' + media + '</div><div class="ar-det__text"><p class="ar-det__pod">' + znamka(d.znamka) + ' ' + esc(d.podnadpis || '') + '</p>' +
    (d.text || []).map(blokHtml).join('') + '</div></div>';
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

// Karty a sekce v oknech nad sebou: odkaz v kartě otevře další, Zpět se vrátí na předchozí. Hvězda v hlavičce = oblíbená.
let oken = 0;
const okna = new Map(); // id okna → poslední html, ať se při zmeneno() překreslí jen změněné
function otevriOkno(titul, html, vpravo) {
  const id = 'ar-okno-' + (++oken);
  const vykresli = () => { const h = html(); okna.set(id, { h, html }); return h; };
  otevriPanel({ id, trida: 'panel-okno panel-reel ar-panel', titul, vykresli, vpravo, zavritMimo: true, priZavreni: () => okna.delete(id) });
}
function prekresliOkna() { okna.forEach((x, id) => { if (x.html() !== x.h) obnovPanel(id); }); }
function otevriSekci(k) { const s = SEKCE[k]; if (s) otevriOkno(s.n, () => '<div class="ar-sekce">' + s.html() + '</div>'); }
function otevriKartu(id) {
  const o = DATA.poradna.find((x) => x.id === id);
  if (!o) return;
  const jeObl = () => c.obl.includes(id);
  otevriOkno(o.nazev, () => kartaHtml(o), () => '<button type="button" class="btn btn--ikona ar-por__hv' + (jeObl() ? ' je-obl' : '') + '" data-ar-obl="' + esc(id) + '" aria-pressed="' + jeObl() + '" aria-label="Oblíbená: ' + esc(o.nazev) + '">' + IKONY.hvezda + '</button>');
}

/** Zavře všechna okna a pak provede fn (odkaz z karty na záložku). */
function zavriVse(fn) { if (document.querySelector('[data-panel^="ar-"]')) zavriAPak(() => zavriVse(fn)); else fn(); }

document.addEventListener('click', (e) => {
  const el = e.target.closest && e.target.closest('[data-ar-zalozka], [data-ar-sekce], [data-ar-detail], [data-ar-otazka], [data-ar-verze], [data-ar-obl], [data-ar-mod], [data-ar-kus], [data-ar-vejce], [data-ar-vysledek], [data-ar-vic], [data-ar-ukol], [data-ar-filtr], [data-ar-kopie]');
  if (!el || !el.closest('#p-archero, [data-panel^="ar-"]')) return;
  const d = el.dataset;
  if (klikUkoly(d)) return;
  if (d.arVysledek) { otevriVysledek(vysledky[Number(d.arVysledek)].cil); return; }
  if (d.arVic) { vVysledcich[d.arVic] = true; zmeneno(); return; }
  if (d.arMod) { c.mod = d.arMod; ulozVolby(); zmeneno(); return; }
  if (d.arKus) { c.kus = c.kus === d.arKus ? '' : d.arKus; zmeneno(); return; }
  if (d.arVejce) { c.vejce = c.vejce === d.arVejce ? '' : d.arVejce; zmeneno(); return; }
  if (d.arZalozka) {
    const jdi = () => { if (c.zalozka !== d.arZalozka) uklidUkoly(); c.zalozka = d.arZalozka; c.hledat = ''; ulozVolby(); zmeneno(); window.scrollTo(0, 0); };
    if (el.closest('.panel')) zavriVse(jdi); else jdi();
    return;
  }
  if (d.arSekce) { otevriSekci(d.arSekce); return; }
  if (d.arObl) { c.obl = c.obl.includes(d.arObl) ? c.obl.filter((x) => x !== d.arObl) : c.obl.concat(d.arObl); ulozVolby(); zmeneno(); okna.forEach((x, id) => obnovPanel(id)); return; }
  if (d.arVerze) { c.verze = d.arVerze === 'plne' ? 'plne' : 'kratce'; if (plneStav === 'chyba') plneStav = ''; ulozVolby(); zmeneno(); return; }
  if (d.arOtazka) { c.verze = 'kratce'; otevriKartu(d.arOtazka); return; }
  if (d.arDetail) otevriDetail(d.arDetail);
});
document.addEventListener('input', (e) => {
  if (!e.target.matches || !e.target.matches('#p-archero [data-ar-hledat]')) return;
  c.hledat = e.target.value; Object.keys(vVysledcich).forEach((k) => delete vVysledcich[k]);
  zmeneno();
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || !c.hledat || !e.target.matches || !e.target.matches('#p-archero [data-ar-hledat]')) return;
  e.preventDefault(); c.hledat = ''; zmeneno();
});
