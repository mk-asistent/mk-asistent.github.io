// Archero (Michal 7. 12. 2026): herní účet z videí – přehled s postavou a cílem, farmení, zásoby a úkoly.
// Data jsou statická (js/archero_data.js, archero_boss_data.js, archero_cil_data.js, archero_ukoly_data.js; píše Claude), obrázky
// ze hry v archero/. Z motoru se čte a zapisuje jen stav úkolů (js/archero_ukoly.js). Modul načte app.js až na stránce Archero;
// klepnutí si obsluhuje sám (atributy data-ar-…).
// Čtyři záložky jsou rozcestník. Od 2. 1. 2027 má každé téma vlastní stránku #archero/<id>[/<oddíl>] (model js/archero_stranky.js,
// historie prohlížeče, Zpět vrátí záložku, hledání i posun) a všude stejný přepínač Stručně / Podrobně. Okno zbylo jen na zvětšení obrázku.

import { stav, zmeneno, prejdi } from './stav.js';
import { esc, uloziste } from './pomocne.js';
import { segment } from './ui.js';
import { otevriPanel, obnovPanel, jeOtevreny } from './panely.js';
import { IKONY } from './ikony.js';
import { DATA } from './archero_data.js';
import { CIL } from './archero_cil_data.js';
import { STAGE, VEJCE, SILA, TRUHLY } from './archero_stage.js';
import { stranka, oddily, oddil, rozlozCil, strankySkupiny, zminky, norm, obrazkyBossu, SKUPINA_SEKCI } from './archero_stranky.js';
import { hledejArchero } from './archero_hledat.js';
import { cilHtml, tedHtml, postavaHtml, postavaUctuHtml, systemyHtml, planHtml, setriHtml } from './archero_cil.js';
import { dnesHtml, denniHtml, konciHtml, vyberUkolu, vyrizeno, terminKroku, prekresli, klikUkoly, najdiUkol, uklidUkoly, dalsiZmena, ukolyTematuHtml, konec as konecDne, orez } from './archero_ukoly.js';
import { vyrobaHtml } from './archero_vyroba.js';

const VOLBY = 'asistent.volby.archero';
const OKNO = 'ar-detail';
// Přehled je první a výchozí při každém otevření (Michal 2. 1. 2027); id `postava` a `dnes` zůstala kvůli odkazům a historii
const ZALOZKY = [['postava', 'Přehled'], ['farma', 'Farmení'], ['zasoby', 'Zásoby'], ['dnes', 'Úkoly']];
const ulozene = uloziste.cti(VOLBY) || {};
// stranka = id otevřené stránky tématu ('' = záložky), oddil = kam na ní skočit, hloubka = kolik kroků historie zpátky je záložka,
// podrobne = jedno nastavení pro všechny stránky, ukazane = podrobné oddíly, které si Michal ve stručném zobrazení rozbalil
const c = { zalozka: 'postava', podrobne: ulozene.podrobne !== false, obl: Array.isArray(ulozene.obl) ? ulozene.obl : [],
  mod: STAGE[ulozene.mod] ? ulozene.mod : 'N', kus: '', vejce: '', hledat: '', detail: null, stranka: '', oddil: '', hloubka: 0, odkud: null, ukazane: new Set() };
const ulozVolby = () => uloziste.pis(VOLBY, { obl: c.obl, mod: c.mod, podrobne: c.podrobne });

const obr = (n) => 'archero/' + n + '.jpg';
/** Obrázek věci; když ho nemáme, první písmeno názvu. */
const ikona = (o, n, w) => (o ? '<img src="' + obr(o) + '" alt="" loading="lazy" width="' + w + '" height="' + w + '">' : '<span class="ar-karta__bez" aria-hidden="true">' + esc(String(n || '?')[0]) + '</span>');
const ZNAMKY = { ano: ['Ano', 'ar-zn--ano'], mozna: ['Možná', 'ar-zn--mozna'], ne: ['Ne', 'ar-zn--ne'], ted: ['Teď', 'ar-zn--ano'],
  pozor: ['Pozor', 'ar-zn--mozna'], ok: ['V pořádku', 'ar-zn--ok'], nechat: ['Nechat', 'ar-zn--ok'], vymenit: ['Vyměnit', 'ar-zn--mozna'], cil: ['Cíl', 'ar-zn--ano'] };
const znamka = (z) => z && ZNAMKY[z] ? '<span class="ar-zn ' + ZNAMKY[z][1] + '">' + ZNAMKY[z][0] + '</span>' : '';
const seznam = (a, tr) => a && a.length ? '<ul class="ar-seznam' + (tr ? ' ' + tr : '') + '">' + a.map((t) => { const o = obrVTextu(t); return '<li' + (o ? ' class="ar-seznam__o"><img src="' + obr(o) + '" alt="" loading="lazy" width="32" height="32"><span>' + esc(t) + '</span>' : '>' + esc(t)) + '</li>'; }).join('') + '</ul>' : '';
const dlazdice = (atr, o, n, t, zn) => '<button type="button" class="ar-dl" ' + atr + '>' + ikona(o, n, 56) + '<span class="ar-dl__t"><b>' + esc(n) + '</b>' + (t ? '<small>' + esc(t) + '</small>' : '') + '</span>' + znamka(zn) + '</button>';
const kam = (cil) => 'data-ar-stranka="' + esc(cil) + '"';
const dlazdiceStranek = (pole) => '<div class="ar-dlm">' + pole.map((p) => dlazdice(kam(p.id), p.ikona, p.nazev, p.co)).join('') + '</div>';
const stranky = (s) => { const P = strankySkupiny(s); return P.filter((x) => c.obl.includes(x.id)).concat(P.filter((x) => !c.obl.includes(x.id))); }; // oblíbené první
const odkaz = (u, t) => '<a href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + esc(t || u.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]) + '</a>';

// ---------------------------------------------------------------- záložky

/** Přehled: kdo jsem a kam mířím, co teď, co mám na sobě, systémy, jak hrát; zbytek sbalený. */
function postavaZalozkaHtml() {
  const s = DATA.stav;
  const kol = (pole) => '<div class="ar-mrizka ar-mrizka--kol">' + pole.map((k) => '<div class="ar-kol"><img src="' + obr(k.obr) + '" alt="" loading="lazy"><b>' + esc(k.nazev) + '</b><small>' + esc(k.co) + '</small></div>').join('') + '</div>';
  const cislo = (x) => '<li><small>' + esc(x[0]) + '</small><b class="cisla">' + esc(x[1]) + '</b>' + (x[2] ? '<span>' + esc(x[2]) + '</span>' : '') + '</li>';
  return '<div class="ar-uvod"><section class="card ar-kdo"><h2 class="ar-h">' + esc(s.titul) + ' <small>' + esc(s.kdy.charAt(0).toLowerCase() + s.kdy.slice(1)) + ', klepni na kus, malý obrázek je jeho náhrada</small></h2><ul class="ar-kdo__c">' + s.cisla.slice(0, 4).map(cislo).join('') + '</ul>' + postavaUctuHtml() + '</section>' +
      '<div class="ar-uvod__b">' + cilHtml() + '<section class="card"><h3 class="ar-h">Co teď <small>klepni pro vysvětlení</small></h3>' + tedHtml(vyrizeno, Date.now(), terminKroku) + konciHtml(CIL.prehled.ted.flatMap((x) => x.u || [])) +
        '<p class="ar-nech"><b>Zatím nech být.</b> ' + esc(CIL.prehled.nech) + '</p>' +
        '<p class="ar-odkazy"><button type="button" class="btn btn--ghost btn--sm" data-ar-stranka="tab:farma">Každý den</button><button type="button" class="btn btn--ghost btn--sm" data-ar-stranka="tab:dnes">Všechny úkoly</button></p></section></div></div>' +
    '<section class="card"><h3 class="ar-h">Co vylepšit dál <small>klepni pro celou stránku</small></h3>' + systemyHtml() + '</section>' +
    '<section class="card"><h3 class="ar-h">Jak hrát</h3>' + dlazdiceStranek([stranka('trident')].concat(stranky('Jak hrát'))) + '</section>' +
    '<div class="ar-kapm"><details class="card ar-kap"><summary><b>Další stránky výbavy</b><small>Výroba, drahokamy a každý kus zvlášť</small></summary>' + dlazdiceStranek(stranky('Výbava').filter((p) => p.id !== 'trident')) + '</details>' +
    '<details class="card ar-kap"><summary><b>S kusy v batohu</b><small>Materiál na SS výbavu, nic nerozebírat</small></summary>' + kol(DATA.kolekce) + '</details>' +
    '<details class="card ar-kap"><summary><b>Dlouhodobý plán</b><small>Pořadí SS kusů a co kvůli tomu nechávat</small></summary>' + planHtml() + '</details>' +
    '<details class="card ar-kap"><summary><b>Všechna čísla účtu</b><small>' + esc(s.kdy) + '</small></summary><p>' + esc(s.shrnuti) + '</p><ul class="ar-cisla">' + s.cisla.slice(4).map(cislo).join('') + '</ul></details></div>';
}

/** Farmení: jedna odpověď, kam dát energii, dnešní eventy, kapitoly a běžící akce. */
function farmaZalozkaHtml() {
  const F = DATA.farma; const ted = Date.now(); const den = herniDen(ted);
  const ev = DATA.poradna.flatMap((o) => o.bloky || []).find((b) => b.eventy).eventy;
  const datum = (d) => { const [, m, x] = d.split('-').map(Number); return x + '. ' + m + '.'; };
  const od = (a) => (a.od ? konecDne({ do: a.od, utc: a.utc }) : 0);
  const ceka = (a) => od(a) > ted || (a.od && !a.jiste); // odhadnutý začátek sám nespustí „Běží teď“, dokud ho nepotvrdí hra
  const akce = DATA.akce.filter((a) => !a.do || konecDne({ do: a.do }) > ted).sort((a, b) => Boolean(ceka(a)) - Boolean(ceka(b)) || od(a) - od(b) || String(a.do).localeCompare(String(b.do)));
  const akceHtml = (a) => { const pak = ceka(a); const t = (pak ? 'od ' + datum(a.od) + (a.jiste ? '' : od(a) > ted ? ' (odhad)' : ' (odhad), ověř ve hře') : a.do ? 'do ' + datum(a.do) + ' 17:00' : 'běží') + ' · ' + a.t;
    return dlazdice(a.otazka ? kam(a.otazka) : 'disabled', a.o, a.n, t, pak ? '' : a.z); };
  const bezici = akce.filter((a) => !ceka(a)), budouci = akce.filter(ceka);
  return '<section class="card"><h2 class="ar-h">Kam dát energii</h2><p class="ar-por__kratce">' + esc(F.verdikt) + '</p>' + blokHtml({ karty: F.karty, cislovat: true }) + '</section>' +
    '<section class="card"><h3 class="ar-h">Každý den v tomhle pořadí <small>jen co dnes běží, v 17:00 se mění</small></h3>' + denniHtml(ev.filter((e) => bezi(e.d, den))) + '<p class="ar-odkazy"><button type="button" class="btn btn--ghost btn--sm" data-ar-stranka="denni">Všechny denní eventy</button></p></section>' +
    '<div class="ar-dva"><section class="card"><h3 class="ar-h">Běží teď</h3><div class="ar-dlm ar-dlm--jedna">' + bezici.map(akceHtml).join('') + '</div></section>' +
      '<section class="card"><h3 class="ar-h">Přijde</h3><div class="ar-dlm ar-dlm--jedna">' + budouci.map(akceHtml).join('') + '</div></section></div>' +
    '<section class="card"><h3 class="ar-h">Kde co padá v Quick Raidu <small>nejvyšší kapitola, která ti jde</small></h3>' + farmaHtml() + '<p class="ar-odkazy"><button type="button" class="btn btn--ghost btn--sm" data-ar-stranka="stage">Všechny kapitoly</button></p></section>' +
    '<section class="card"><h3 class="ar-h">Podrobně</h3>' + dlazdiceStranek(stranky('Farmení')) + '</section>';
}

/** Zásoby: klíče a na co čekají, materiály, nákupy a obchody; dole slovníky, kniha a zdroje. */
function zasobyZalozkaHtml() {
  const material = '<div class="ar-karty">' + DATA.zasoby.map((k) => '<div class="ar-karta"><img src="' + obr(k.obr) + '" alt="" loading="lazy" width="56" height="56"><div class="ar-karta__t"><b>' + esc(k.nazev) + '</b><small>' + esc(k.co) + '</small></div></div>').join('') + '</div>';
  return '<section class="card"><h2 class="ar-h">Klíče a krabice <small>kdy je otevřít</small></h2>' + setriHtml() + '</section>' +
    '<section class="card"><h3 class="ar-h">Nákupy a obchody</h3>' + dlazdiceStranek(stranky('Nákupy')) + '</section>' +
    '<section class="card"><h3 class="ar-h">Materiály <small>kolik máš a kam patří</small></h3>' + material + '</section>' +
    '<section class="card"><h3 class="ar-h">Slovníky a zdroje</h3>' + dlazdiceStranek(stranky('Slovníky').concat(SKUPINA_SEKCI.map(stranka))) + '</section>';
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
  const tab = (nadpis, pole) => '<h4 class="ar-por__nadpis">' + nadpis + '</h4><div class="tabulka-obal"><table class="ar-tab ar-tab--skladat ar-vejce"><thead><tr><th>Quick Raid</th><th>Vejce s Crit Damage</th><th>Druhů s Crit Damage</th><th>XP</th><th>Výbava</th></tr></thead><tbody>' +
    pole.map((r) => '<tr><th scope="row" class="cisla">N' + r[0] + '</th><td data-h="Vejce s Crit Damage"><span class="ar-vejce__o">' + vejceKap(r[0])[0].split('').map(vejIk).join('') + '</span></td><td data-h="Druhů s Crit Damage" class="cisla"><span>' + Math.round(podil(r[0])) + '\u00a0% <small>(' + vejceKap(r[0])[0].length + ' z ' + vejceKap(r[0])[1] + ')</small></span></td><td data-h="XP" class="cisla">' + esc(r[6]) + ' tis.</td><td data-h="Výbava">' + r[3].split('').map((x) => KUSY[x]).join(' + ') + '</td></tr>').join('') + '</tbody></table></div>';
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

// Bloky odpovědí: text | [seznam] | {nadpis} | {tab: [hlavička, …řádky]} | {karty} | {pary} | …; skilly (12. 12. 2026) jako dlaždice
// s ikonami {tiery}, pořadí {rada} a dvojice {kombo}, klepnutí otevře stránku skillu.
const skill = (id) => (DATA.skilly || {})[id];
function skillIkona(id) {
  const s = skill(id); if (!s) return '';
  return '<button type="button" class="ar-sk' + (s[1] ? ' ar-sk--' + s[1] : '') + '" data-ar-stranka="skill-' + esc(id) + '" title="' + esc(s[2]) + '"><img src="' + obr('sk_' + id) + '" alt="" loading="lazy" width="56" height="56">' +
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

const SAMO_JASNE = ['Co', 'Údaj', 'Otázka', 'Věc', 'Ve hře', 'Kus', 'Krok', 'Způsob', 'Zkratka']; // první sloupec, u kterého by popisek ve složené tabulce jen překážel
/** Tabulka. Když je v úzkém sloupci nebo na telefonu moc sloupců či textu, řádky se složí do karet „popisek: hodnota“ (archero.css, .ar-tab--skladat). */
function tabulkaHtml([hlava, ...radky]) {
  const potreba = hlava.reduce((a, h, i) => a + 16 + 6.5 * Math.min(24, Math.max(h.length, ...radky.map((r) => String(r[i] == null ? '' : r[i]).length))), 0);
  const skladat = potreba > 560 ? ' ar-tab--skladat' : potreba > 350 ? ' ar-tab--skladat-tel' : '';
  return '<div class="tabulka-obal"><table class="ar-tab' + skladat + '"><thead><tr>' + hlava.map((s) => '<th>' + esc(s) + '</th>').join('') + '</tr></thead><tbody>' +
    radky.map((r) => '<tr>' + r.map((x, i) => i ? '<td data-h="' + esc(hlava[i]) + '">' + esc(x) + '</td>' : '<th scope="row"' + (!SAMO_JASNE.includes(hlava[0]) ? ' data-h="' + esc(hlava[0]) + '"' : '') + '>' + sObrazkem(x) + '</th>').join('') + '</tr>').join('') + '</tbody></table></div>';
}

function blokHtml(b) {
  if (b && b.stage) return stageHtml();
  if (b && b.farma) return farmaHtml();
  if (b && b.silaKapitol) return silaHtml();
  if (b && b.vejceKapitol) return vejceHtml();
  if (b && b.odkaz) return '<p class="ar-odkazy">' + b.odkaz.map(([id, t]) => '<button type="button" class="btn btn--ghost btn--sm" ' + kam(id) + '>' + esc(t) + '</button>').join('') + '</p>';
  if (b && b.ukoly) return ukolyTematuHtml(b.ukoly);
  if (b && b.stranky) return dlazdiceStranek(b.stranky.map(stranka).filter(Boolean));
  if (b && b.zdroje) return '<ul class="ar-zdroje">' + b.zdroje.map((z) => '<li>' + odkaz(z.url, z.nazev) + (z.jazyk ? ' <span class="ar-jazyk">' + esc(z.jazyk) + '</span>' : '') + '<small>' + esc(z.co) + '</small></li>').join('') + '</ul>';
  if (b && b.nazory) return '<div class="ar-nazory">' + nazoryHtml(b.nazory) + '</div>';
  if (b && b.eventy) return eventyHtml(b.eventy);
  if (b && b.eventyMimo) return '<div class="ar-evy">' + b.eventyMimo.map((e) => eventKarta(e)).join('') + '</div>';
  if (b && b.tyden) return tydenHtml();
  if (b && b.foto) return '<figure class="ar-foto"><img src="' + obr(b.foto) + '" alt="" loading="lazy" width="640" height="452"><figcaption>' + esc(b.popis) + '</figcaption></figure>';
  if (b && b.karty) return '<div class="ar-karty' + (b.velke ? ' ar-karty--velke' : '') + '">' + b.karty.map((k, i) => (k.kam ? '<button type="button" ' + kam(k.kam) + ' ' : '<div ') + 'class="ar-karta' + (k.z ? ' ar-karta--' + k.z : '') + '">' + (k.o ? '<img src="' + obr(k.o) + '" alt="" loading="lazy" width="64" height="64">' : '<span class="ar-karta__bez" aria-hidden="true">' + esc(k.n[0]) + '</span>') +
    '<div class="ar-karta__t"><b>' + (b.cislovat ? '<span class="ar-karta__c cisla">' + (i + 1) + '</span>' : '') + esc(k.n) + '</b>' + (k.s ? '<span class="ar-karta__s cisla">' + esc(k.s) + '</span>' : '') +
    (k.t ? '<small>' + esc(k.t) + '</small>' : '') + '</div>' + znamka(k.z) + (k.kam ? '</button>' : '</div>')).join('') + '</div>';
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
  if (b && b.kroky) return '<ol class="ar-kroky">' + b.kroky.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ol>';
  if (b && b.utoky) return '<div class="ar-utoky">' + b.utoky.map(([n, jak, co]) => '<section><h4>' + esc(n) + '</h4><dl>' + (jak ? '<dt>Poznáš</dt><dd>' + esc(jak) + '</dd>' : '') + (co ? '<dt>Udělej</dt><dd>' + esc(co) + '</dd>' : '') + '</dl></section>').join('') + '</div>';
  if (b && b.nadpis) return '<h4 class="ar-por__nadpis">' + esc(b.nadpis) + '</h4>';
  if (b && b.tab) return tabulkaHtml(b.tab);
  if (b && b.vyroba) return vyrobaHtml(b.vyroba);
  if (b && b.vic) return '<details class="ar-vic"><summary>' + esc(b.vic) + '</summary>' + b.bloky.map(blokHtml).join('') + '</details>';
  if (b && b.pary) return '<dl class="ar-pary">' + b.pary.map(([n, x]) => '<dt>' + esc(n) + '</dt><dd>' + esc(x) + '</dd>').join('') + '</dl>';
  if (b && b.pozor) return '<p class="ar-por__pozor">' + esc(b.pozor) + '</p>';
  return '<p>' + esc(b && b.text || b) + '</p>';
}

// Ke jménu skillu, draka, klíče nebo předmětu přidá jeho obrázek (Michal 12. 12.: „nechci jen názvy, chci je s obrázkem“).
let nazvyObr = null, nazvyVzor = null;
function nazvy() {
  if (!nazvyObr) {
    nazvyObr = new Map(Object.entries(DATA.ikony || {}));
    for (const [id, s] of Object.entries(DATA.skilly || {})) nazvyObr.set(s[0], 'sk_' + id);
    obrazkyBossu().forEach(([n, o]) => nazvyObr.set(n, o));
    const vse = [...nazvyObr.keys()].sort((a, b) => b.length - a.length).map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    nazvyVzor = new RegExp('(?<![\\p{L}\\p{N}])(?:' + vse.join('|') + ')(?![\\p{L}\\p{N}])', 'u');
  }
  return nazvyObr;
}
/** Obrázek první známé věci v textu (celé slovo, nejdelší název) – tabulky a seznamy tak mají obrázky samy. */
function obrVTextu(t) { const n = nazvy(); const m = nazvyVzor.exec(String(t)); return m && n.get(m[0]); }
function sObrazkem(t) { const o = obrVTextu(t); return o ? '<span class="ar-ik"><img src="' + obr(o) + '" alt="" loading="lazy" width="32" height="32"><span>' + esc(t) + '</span></span>' : esc(t); }

// ---------------------------------------------------------------- stránka tématu

const KRATKE = 3; // od tolika oddílů má stránka obsah
/** Oddíl, který stručné zobrazení schová (dokud si ho Michal nerozbalí nebo na něj nevede odkaz). */
const schovany = (o) => o.podrobne && !c.podrobne && !c.ukazane.has(o.id);

function oddilHtml(p, o) {
  const z = o.z && stranka(o.z);
  return '<section class="card ar-odd" id="ar-o-' + esc(o.id) + '" data-ar-cast="o:' + esc(o.id) + '"' + (o.siroky ? ' data-siroky' : '') + '>' + (o.n ? '<h3 class="ar-odd__n">' + esc(o.n) + '</h3>' : '') +
    (o.bloky || []).map(blokHtml).join('') +
    (z ? '<p class="ar-odd__z"><button type="button" class="ar-uk__vic" ' + kam(z.id) + '>Celá stránka: ' + esc(z.nazev) + '</button></p>' : '') + '</section>';
}
/** Ve stručném zobrazení: co všechno se dá ještě přečíst, každý oddíl jde ukázat hned na místě. */
const schovaneHtml = (kap, i) => {
  const s = kap.oddily.filter(schovany);
  return s.length ? '<section class="card ar-odd ar-odd--dalsi" data-ar-cast="s:' + i + '"><h3 class="ar-odd__n">Podrobně k tomu <small>' + s.length + '</small></h3><ul class="ar-dal">' + s.map((o) => '<li><button type="button" data-ar-oddil="' + esc(o.id) + '"><b>' + esc(o.n) + '</b>' + (o.s ? '<small>' + esc(o.s) + '</small>' : '') + '</button></li>').join('') + '</ul></section>' : '';
};
function obsahStranky(p) {
  return '<nav class="ar-tm__obsah" aria-label="Obsah stránky" data-ar-cast="obsah">' + p.kapitoly.map((kap) => (kap.n ? '<b>' + esc(kap.n) + '</b>' : '') + '<ul>' + kap.oddily.filter((o) => o.n).map((o) =>
    '<li><button type="button" data-ar-oddil="' + esc(o.id) + '"' + (schovany(o) ? ' class="je-schovany"' : '') + '>' + esc(o.n) + '</button></li>').join('') + '</ul>').join('') +
    (p.obrazky.length ? '<ul><li><button type="button" data-ar-oddil="snimky">Snímky ze hry</button></li></ul>' : '') + '</nav>';
}
function strankaHtml(p) {
  const jeObl = c.obl.includes(p.id), vse = oddily(p), podrobnych = vse.filter((o) => o.podrobne).length, obsah = vse.length >= KRATKE, cil = p.cilStranka && stranka(p.cilStranka);
  const snimky = p.obrazky.length ? '<section class="card ar-odd" id="ar-o-snimky" data-ar-cast="o:snimky" data-vpravo><h3 class="ar-odd__n">Snímky ze hry</h3><div class="ar-snimky">' + p.obrazky.map((f, i) => '<button type="button" class="ar-obr" data-ar-detail="o:' + esc(p.id) + ':' + i + '">' +
    '<img src="' + obr(f.obr) + '" alt="" loading="lazy"><span>' + esc(f.popis) + '</span>' + (f.kde ? '<small>' + esc(f.kde) + '</small>' : '') + '</button>').join('') + '</div></section>' : '';
  const souvisi = p.souvisi.map(([id, t]) => { const x = stranka(rozlozCil(id).id); return dlazdice(kam(id), x ? x.ikona : 'x_oracle', t, x && x.nazev !== t ? x.nazev : x ? x.co : ''); }).join('');
  const jinde = zminky(p);
  return '<article class="ar-tm' + (obsah ? '' : ' ar-tm--kratka') + '" data-ar-tema="' + esc(p.id) + '">' +
    '<div class="ar-tm__lista" data-ar-cast="lista"><button type="button" class="btn btn--ghost btn--sm ar-tm__zpet" data-ar-zpet="1">' + IKONY.vlevo + 'Zpět</button><span class="ar-tm__kde">' + esc(p.nazev) + '</span>' +
      (obsah ? '<button type="button" class="btn btn--ghost btn--sm ar-tm__obs" data-ar-obsah="1" aria-expanded="false">Obsah</button>' : '') +
      '<span class="ar-tm__rezim">' + segment([['strucne', 'Stručně'], ['podrobne', 'Podrobně']], c.podrobne ? 'podrobne' : 'strucne', 'data-ar-rezim', 'Jak podrobně') + '</span>' +
      '<button type="button" class="btn btn--ikona ar-por__hv' + (jeObl ? ' je-obl' : '') + '" data-ar-obl="' + esc(p.id) + '" aria-pressed="' + jeObl + '" aria-label="Oblíbená: ' + esc(p.nazev) + '">' + IKONY.hvezda + '</button></div>' +
    '<header class="card ar-tm__hlava" data-ar-cast="hlava"><div class="ar-tm__kdo">' + ikona(p.ikona, p.nazev, 112) + '<div><h2 tabindex="-1">' + esc(p.nazev) + '</h2>' + (p.co ? '<p class="ar-tm__co">' + esc(p.co) + '</p>' : '') + '</div></div>' +
      (p.kratce && p.kratce !== p.co ? '<p class="ar-por__kratce">' + esc(p.kratce) + '</p>' : '') + (p.pary.length ? blokHtml({ pary: p.pary }) : '') +
      (p.uvod.length ? '<div class="ar-tm__uvod">' + p.uvod.map(blokHtml).join('') + '</div>' : '') +
      (cil ? '<p class="ar-odkazy"><button type="button" class="btn btn--sm" ' + kam(cil.id) + '>Cíl: ' + esc(cil.nazev) + ', všechno na jedné stránce</button></p>' : '') + '</header>' +
    '<div class="ar-tm__m">' + (obsah ? obsahStranky(p) : '') + '<div class="ar-tm__t">' +
      p.kapitoly.map((kap, i) => (kap.n ? '<h2 class="ar-tm__kap" data-ar-cast="k:' + i + '">' + esc(kap.n) + '</h2>' : '') + '<div class="ar-mriz">' + (i ? '' : snimky) + kap.oddily.filter((o) => !schovany(o)).map((o) => oddilHtml(p, o)).join('') + schovaneHtml(kap, i) + '</div>').join('') +
      (!p.kapitoly.length && snimky ? '<div class="ar-mriz">' + snimky + '</div>' : '') +
      '<footer class="ar-tm__pata" data-ar-cast="pata">' + (souvisi ? '<h2 class="ar-tm__kap">Souvisí</h2><div class="ar-dlm">' + souvisi + '</div>' : '') +
        (jinde.length ? '<h2 class="ar-tm__kap">Píše se o tom i tady</h2><p class="ar-odkazy">' + jinde.map((x) => '<button type="button" class="btn btn--ghost btn--sm" ' + kam(x.cil) + '>' + esc(x.n) + '</button>').join('') + '</p>' : '') +
        (!c.podrobne && podrobnych ? '<p class="ar-por__zdroj">Stručné zobrazení. Podrobných oddílů je na téhle stránce ' + podrobnych + ', všechny najednou ukáže přepínač Podrobně nahoře.</p>' : '') +
        (p.zdroj ? '<p class="ar-por__zdroj">' + esc(p.zdroj) + '</p>' : '') + '</footer>' +
    '</div></div></article>';
}

const mezera = 16;
/** Oddíly do sloupců podle výšky: další vždycky do nejkratšího, takže se čte po řádcích shora dolů. Široké oddíly přes celou šířku,
 *  snímky nahoře vpravo. Úzko = jeden sloupec v pořadí, jak je stránka napsaná (snímky až nakonec). */
function rozloz(koren) {
  koren.querySelectorAll('.ar-mriz').forEach((m) => {
    const deti = [...m.children], w = m.clientWidth; if (!w) return;
    const n = Math.max(1, Math.min(3, Math.floor((w + mezera) / (500 + mezera)), deti.length));
    m.style.setProperty('--n', n); m.classList.toggle('je-sloupce', n > 1);
    if (n < 2) { deti.forEach((d) => { d.style.gridColumn = d.style.gridRow = ''; }); return; }
    const vysky = new Array(n).fill(1), vpravo = deti.filter((d) => 'vpravo' in d.dataset);
    vpravo.concat(deti.filter((d) => !vpravo.includes(d))).forEach((d) => {
      const cely = 'siroky' in d.dataset && !vpravo.includes(d); d.style.gridColumn = cely ? '1 / -1' : '1'; // měřit ve skutečné šířce sloupce (auto by při obsazeném řádku založilo sloupec navíc)
      const h = d.offsetHeight + mezera, s = vpravo.includes(d) ? n - 1 : vysky.indexOf(Math.min(...vysky)), od = cely ? Math.max(...vysky) : vysky[s];
      d.style.gridColumn = cely ? '1 / -1' : String(s + 1); d.style.gridRow = od + ' / span ' + h;
      if (cely) vysky.fill(od + h); else vysky[s] = od + h;
    });
  });
}
// výška oddílu se změní (dočtený obrázek, rozbalený úkol, šířka okna) → sloupce se srovnají
let srovnat = 0, pozorovatel = null;
function hlidejVysky(koren) {
  if (pozorovatel) pozorovatel.disconnect();
  if (!koren || typeof ResizeObserver === 'undefined') return;
  pozorovatel = new ResizeObserver(() => { cancelAnimationFrame(srovnat); srovnat = requestAnimationFrame(() => { rozloz(koren); drzMisto(); }); });
  koren.querySelectorAll('.ar-mriz, .ar-mriz > *').forEach((x) => pozorovatel.observe(x));
}

/** Překreslí stránku tématu; stejná stránka vymění jen změněné části, ať nic neposkočí a obrázky nebliknou. */
let castiStranky = { id: '', html: new Map() };
function prekresliStranku(obsah, p, html) {
  const t = document.createElement('template'); t.innerHTML = html;
  const nove = new Map([...t.content.querySelectorAll('[data-ar-cast]')].map((x) => [x.dataset.arCast, x.outerHTML]));
  const stejna = castiStranky.id === p.id && obsah.querySelector('[data-ar-tema="' + p.id + '"]') && [...nove.keys()].join() === [...castiStranky.html.keys()].join();
  if (!stejna) obsah.replaceChildren(t.content);
  else nove.forEach((h, k) => {
    if (castiStranky.html.get(k) === h) return;
    const a = obsah.querySelector('[data-ar-cast="' + k + '"]'), b = t.content.querySelector('[data-ar-cast="' + k + '"]');
    const f = a.contains(document.activeElement) ? Object.entries(document.activeElement.dataset)[0] : null;
    a.replaceWith(b);
    if (f) { const zpet = [...b.querySelectorAll('button')].find((x) => x.dataset[f[0]] === f[1]); if (zpet) zpet.focus({ preventScroll: true }); }
  });
  castiStranky = { id: p.id, html: nove };
  rozloz(obsah); hlidejVysky(obsah); oznacOddil();
}

/** Který oddíl je nahoře na obrazovce – zvýrazní se v obsahu. */
function oznacOddil() {
  const nav = document.querySelector('#p-archero .ar-tm__obsah'); if (!nav) return;
  // snímky stojí na PC vpravo nahoře mimo pořadí čtení
  const o = [...document.querySelectorAll('#p-archero .ar-odd[id]')].filter((x) => !('vpravo' in x.dataset && x.parentNode.classList.contains('je-sloupce'))).map((x) => [x.id.slice(5), x.getBoundingClientRect().top]);
  const nad = o.filter((x) => x[1] < 180).sort((a, b) => b[1] - a[1])[0] || o[0];
  nav.querySelectorAll('button').forEach((b) => { if (nad && b.dataset.arOddil === nad[0]) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
}
let posunCeka = 0;
window.addEventListener('scroll', () => { if (!c.stranka || posunCeka) return; posunCeka = requestAnimationFrame(() => { posunCeka = 0; oznacOddil(); }); }, { passive: true });
const zavriObsah = () => { const a = document.querySelector('#p-archero .ar-tm'); if (a) { a.classList.remove('je-obsah'); const b = a.querySelector('[data-ar-obsah]'); if (b) b.setAttribute('aria-expanded', 'false'); } };

// Po skoku na oddíl a po Zpět se obrázky nad ním teprve dočítají a stránka roste (na pomalé síti i déle). Místo se proto drží, dokud Michal sám nepohne.
let drzet = null;
function drz(co) { drzet = { ...co, do: Date.now() + 20000 }; drzMisto(); requestAnimationFrame(drzMisto); } // podruhé: prohlížeč při kroku v historii obnovuje posun sám
function drzMisto() {
  if (!drzet || Date.now() > drzet.do) { drzet = null; return; }
  const el = drzet.oddil && document.getElementById('ar-o-' + drzet.oddil), nalez = drzet.nalez;
  if (el) el.scrollIntoView({ block: 'start' }); else if (!drzet.oddil && !nalez) window.scrollTo(0, drzet.posun);
  // nalezené místo: začátek oddílu zůstane nahoře, když se na obrazovku vejde obojí
  if (nalez && nalez.isConnected && (!el || nalez.getBoundingClientRect().bottom > innerHeight - 90)) nalez.scrollIntoView({ block: 'center' });
}
['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach((u) => window.addEventListener(u, () => { drzet = null; }, { passive: true, capture: true }));

/** Skok na oddíl. Schovaný oddíl se ukáže, nastavení Stručně se tím nezmění. */
function naOddil(id, blikni) {
  const p = stranka(c.stranka), o = p && oddil(p, id);
  if (o && schovany(o)) { c.ukazane.add(id); vykresliArchero(document.getElementById('p-archero')); }
  zavriObsah();
  const el = document.getElementById('ar-o-' + id); if (!el) return null;
  drz({ oddil: id });
  if (blikni) { el.classList.add('ar-nalez'); setTimeout(() => el.classList.remove('ar-nalez'), 2600); }
  return el;
}

// ---------------------------------------------------------------- adresa a historie (#archero/<id>[/<oddíl>]), vzor js/knihovna.js

const BEZ = () => location.pathname + location.search;
const zAdresy = () => { const m = /^#archero\/([\w-]+)(?:\/([\w-]+))?$/.exec(location.hash); const z = rozlozCil(m ? m[1] + '/' + (m[2] || '') : ''); return stranka(z.id) ? z : { id: '', oddil: '' }; };
const adresa = (id, o) => '#archero/' + id + (o ? '/' + o : '');
const krok = (co, s, url) => { try { history[co](s, '', url); } catch (e) { /* nic */ } };
let naMisto = null; // posun po načtení nové verze aplikace
let rozbal = null;  // rozbalené kusy stránky, které se mají po návratu zase otevřít
{ const z = zAdresy(), h = history.state || {}, s = h.arStav; c.stranka = z.id; c.oddil = z.oddil; c.hloubka = z.id || s ? h.arHloubka || 0 : 0;
  if (s) { Object.assign(c, { zalozka: s.zalozka, hledat: s.hledat, kus: s.kus, vejce: s.vejce, mod: s.mod, ukazane: new Set(s.ukazane) }); naMisto = s.posun; rozbal = s.otevrene; vyberUkolu(s.uk); const { arStav, ...zb } = h; krok('replaceState', zb); } }

/** Kde teď Michal je, do záznamu historie, ze kterého odchází (Zpět to vrátí i s posunem). */
const zapamatuj = () => krok('replaceState', Object.assign({}, history.state, { arStav: { zalozka: c.zalozka, hledat: c.hledat, posun: Math.round(window.scrollY), ukazane: [...c.ukazane], kus: c.kus, vejce: c.vejce, mod: c.mod, otevrene: [...klicovane()].filter(([, d]) => d.open).map(([k]) => k), uk: vyberUkolu() } }));
/** Rozbalovací kusy stránky podle nadpisu (stejný nadpis víckrát = pořadí). */
function klicovane() {
  const m = new Map();
  document.querySelectorAll('#p-archero .ar-obsah details').forEach((d) => { const t = (d.querySelector('summary') || d).textContent.trim().slice(0, 80); let i = 0; while (m.has(t + '#' + i)) i++; m.set(t + '#' + i, d); });
  return m;
}
function rozbalZas() { if (rozbal) { const m = klicovane(); rozbal.forEach((k) => { if (m.has(k)) m.get(k).open = true; }); } rozbal = null; }

/** Před načtením nové verze (js/start.js): záložka, téma, rozbalené oddíly, hledání i posun přežijí. */
export function zapamatujMisto() { zapamatuj(); return true; }

function ukaz(posun, zamer) {
  const el = document.getElementById('p-archero');
  vykresliArchero(el); zmeneno();
  if (c.oddil && posun == null) naOddil(c.oddil); else drz({ posun: posun || 0 });
  if (zamer) { const h = el.querySelector('.ar-tm__hlava h2'); if (h) h.focus({ preventScroll: true }); }
}

/** Otevře stránku tématu („trident“, „trident/barvy“) nebo záložku („tab:farma“): nový krok v historii. */
export function otevriStranku(cil) {
  if (String(cil).startsWith('tab:')) { naZalozku(cil.slice(4)); return; }
  const z = rozlozCil(cil), odjinud = stav.pohled !== 'archero'; if (!stranka(z.id)) return;
  if (!odjinud && !c.hledat && c.stranka === z.id) { if (z.oddil) skocNaOddil(z.oddil); else window.scrollTo(0, 0); return; }
  zapamatuj();
  c.hloubka = odjinud ? 1 : c.hloubka + 1;
  krok('pushState', { ar: z.id, arHloubka: c.hloubka }, adresa(z.id, z.oddil));
  Object.assign(c, { stranka: z.id, oddil: z.oddil, hledat: '', kus: '', vejce: '' }); c.ukazane.clear();
  if (odjinud) { c.odkud = stav.pohled; prejdi('archero'); }
  ukaz(null, true);
}
function skocNaOddil(id) { c.oddil = id; krok('replaceState', history.state, adresa(c.stranka, id)); naOddil(id, true); }

function naZalozku(z) {
  if (c.stranka) { zapamatuj(); krok('pushState', { ar: '', arHloubka: ++c.hloubka }, BEZ()); }
  if (c.zalozka !== z) uklidUkoly();
  Object.assign(c, { stranka: '', oddil: '', zalozka: z, hledat: '' }); c.ukazane.clear();
  ulozVolby(); ukaz(0);
}
/** Tlačítko Zpět na stránce: o krok zpátky; stránka otevřená rovnou z odkazu → záložka, kam patří. */
function zpet() {
  if (c.hloubka > 0) { history.back(); return; }
  const p = stranka(c.stranka);
  krok('replaceState', null, BEZ());
  Object.assign(c, { stranka: '', oddil: '', zalozka: p ? p.zalozka : c.zalozka }); c.ukazane.clear();
  ulozVolby(); ukaz(0);
}
window.addEventListener('popstate', (e) => {
  const z = zAdresy(), s = e.state || {}, st = s.arStav;
  if (stav.pohled !== 'archero' && !z.id) return;
  if (stav.pohled === 'archero' && z.id === c.stranka && !st) { if (z.id && z.oddil && z.oddil !== c.oddil) { c.oddil = z.oddil; naOddil(z.oddil); } return; } // zavřené okno nad stránkou
  const odkud = c.odkud;
  if (stav.pohled !== 'archero') prejdi('archero');
  Object.assign(c, { stranka: z.id, oddil: z.oddil, hloubka: s.arHloubka || 0, hledat: st ? st.hledat : '', kus: (st && st.kus) || '', vejce: (st && st.vejce) || '', mod: (st && st.mod) || c.mod }); c.ukazane = new Set(st ? st.ukazane : []);
  rozbal = st ? st.otevrene : null;
  if (st) { c.zalozka = st.zalozka; vyberUkolu(st.uk); const { arStav, ...zb } = s; krok('replaceState', zb); }
  ukaz(st ? st.posun : z.id && z.oddil ? null : 0);
  if (!z.id && odkud) { c.odkud = null; if (odkud !== 'archero') { prejdi(odkud); zmeneno(); } } // otevřené z Ctrl K na jiné stránce
});

/** Klepnutí na Archero v menu: ze stránky tématu zpátky na záložky, z jiné záložky nebo hledání na Přehled. Vrací true, když něco udělala. */
export function naSeznam() {
  if (!c.stranka) { if (c.zalozka === 'postava' && !c.hledat) return false; naZalozku('postava'); return true; }
  if (c.hloubka > 0 && !c.odkud) { history.go(-c.hloubka); return true; }
  krok('replaceState', null, BEZ()); Object.assign(c, { stranka: '', oddil: '', hloubka: 0, odkud: null }); ukaz(0);
  return true;
}
/** Odchod do jiné sekce aplikace: příště zase od Přehledu, stránka tématu i hledání zavřené, adresa bez #archero. */
export function mimoArchero() {
  Object.assign(c, { zalozka: 'postava', hledat: '', stranka: '', oddil: '', hloubka: 0, odkud: null }); c.ukazane.clear();
  document.documentElement.classList.remove('ar-podstranka');
  if (/^#archero\//.test(location.hash)) krok('replaceState', null, BEZ());
}
/** Název do titulku okna: „Trident · Archero“, jen na stránce tématu. */
export function titulek() { const p = stranka(c.stranka); return p ? p.nazev + ' · Archero' : ''; }

const OBSAH = { dnes: () => dnesHtml(CIL.setri.filter((k) => k.dnes).map((k) => ({ o: k.o, n: k.n, t: k.dnes }))), postava: postavaZalozkaHtml, farma: farmaZalozkaHtml, zasoby: zasobyZalozkaHtml };

// Hledání: výsledky nahradí obsah, dokud je v poli text. Nejdřív celé stránky toho jména, potom jednotlivé oddíly podle stránek, zbytek.
let vysledky = [];
const vVysledcich = {}; // skupina → rozbalené všechny
function hledaniHtml() {
  vysledky = hledejArchero(c.hledat);
  const skup = [...new Set(vysledky.map((v) => v.skupina))];
  if (!skup.length) return '<section class="card"><p>Nic nenalezeno. Zkus kratší slovo, anglický název ze hry nebo kapitolu (třeba H62).</p></section>';
  return skup.map((s) => {
    const pole = vysledky.map((v, i) => [v, i]).filter((x) => x[0].skupina === s), n = vVysledcich[s] ? pole.length : 6, prvni = pole[0][0];
    const obrazek = (v) => (v.obr ? '<img src="' + obr(v.obr) + '" alt="" loading="lazy" width="38" height="38">' : '<i></i>');
    return '<section class="card ar-nal' + (s === 'Stránky' ? ' ar-nal--str' : '') + '"><h3 class="ar-h">' + (prvni.oddil && prvni.obr ? obrazek(prvni) : '') + esc(s) + ' <small>' + pole.length + '</small></h3><ul>' + pole.slice(0, n).map(([v, i]) =>
      '<li><button type="button" data-ar-vysledek="' + i + '">' + (v.oddil ? '' : obrazek(v)) +
      '<span><b>' + esc(v.nazev) + '</b><small>' + v.ukazka + '</small></span></button></li>').join('') + '</ul>' +
      (pole.length > n ? '<button type="button" class="btn btn--ghost btn--sm" data-ar-vic="' + esc(s) + '">Ukázat všech ' + pole.length + '</button>' : '') + '</section>';
  }).join('');
}

/** Otevře výsledek hledání (i ze společného Ctrl K) a ukáže v něm hledané místo.
 *  cil = { stranka? ('id/oddíl'), zalozka?, mod?, radek?, fronta?, ukol?, slova }. */
export function otevriVysledek(cil) {
  if (cil.mod) c.mod = cil.mod;
  if (cil.stranka) otevriStranku(cil.stranka);
  else { poprve = false; zapamatuj(); krok('pushState', { ar: '', arHloubka: ++c.hloubka }, BEZ()); Object.assign(c, { stranka: '', oddil: '', hledat: '', kus: '', vejce: '' }); if (cil.zalozka) c.zalozka = cil.zalozka; }
  const klic = cil.fronta ? najdiUkol(cil.fronta, cil.ukol) : '';
  ulozVolby(); zmeneno(); if (!cil.stranka) window.scrollTo(0, 0);
  const slova = cil.slova || [], o = cil.stranka && rozlozCil(cil.stranka).oddil;
  if (!slova.length && !klic && !cil.radek) return;
  setTimeout(() => {
    const koren = (o && document.getElementById('ar-o-' + o)) || document.querySelector('#p-archero .ar-obsah'); if (!koren) return;
    const vyber = cil.radek ? '[data-st="' + cil.radek + '"]' : klic ? '[data-ar-klic="' + klic + '"]' : '';
    if (cil.stranka && !o && !vyber) return; // celá stránka začíná nahoře
    const cile = [...koren.querySelectorAll(vyber || 'h2, h3, h4, p, li, tr, .ar-karta, .ar-ev, .ar-dl, .ar-kol, summary')];
    const sedi = vyber ? cile : cile.filter((x) => { const t = norm(x.textContent); return slova.every((s) => t.includes(s)); });
    const uzke = sedi.find((x) => !sedi.some((y) => y !== x && x.contains(y))); if (!uzke) return;
    for (let kap = uzke.closest('details'); kap; kap = kap.parentElement.closest('details')) kap.open = true;
    drz({ oddil: o, nalez: uzke });
    uzke.classList.add('ar-nalez'); setTimeout(() => uzke.classList.remove('ar-nalez'), 2600);
  }, 60);
}

const posledni = new WeakMap();
let poprve = true; // aplikace otevřená rovnou z odkazu na oddíl (#archero/trident/barvy) nebo obnovená
let budik = 0;
export function vykresliArchero(el) {
  if (!el) return;
  clearTimeout(budik); // otevřená stránka se překreslí sama, když něco začne nebo skončí
  budik = setTimeout(zmeneno, dalsiZmena(Date.now(), DATA.akce.flatMap((a) => [a.do && konecDne({ do: a.do }), a.od && konecDne({ do: a.od, utc: a.utc })].filter(Boolean)).concat(CIL.prehled.ted.map((x) => (x.od ? Date.parse(x.od) : 0)))) - Date.now() + 500);
  orez([DATA.poradna, DATA.farma, CIL.prehled.ted, CIL.setri, CIL.systemy, CIL.etapy], Date.now());
  const hledam = c.hledat.trim().length > 1, p = hledam ? null : stranka(c.stranka);
  const hlava = segment(ZALOZKY, c.stranka ? '' : c.zalozka, 'data-ar-zalozka', 'Část');
  const html = hledam ? hledaniHtml() : p ? strankaHtml(p) : OBSAH[c.zalozka]();
  document.documentElement.classList.toggle('ar-podstranka', !!p);
  const byl = posledni.get(el) || {};
  if (byl.hlava === hlava && byl.html === html && el.querySelector('.ar-stranka')) { srovnejPole(el); rozbalZas(); return; }
  posledni.set(el, { hlava, html });
  if (!el.querySelector('.ar-stranka')) {
    el.innerHTML = '<div class="ar-stranka"><div class="ar-hlava"><div class="ar-zalozky"></div><label class="ar-hledat">' + IKONY.hledat +
      '<input type="search" data-ar-hledat placeholder="Hledat v Archeru" aria-label="Hledat v Archeru" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"></label></div><div class="ar-obsah"></div></div>';
  }
  if (byl.hlava !== hlava || !el.querySelector('.ar-zalozky').firstChild) el.querySelector('.ar-zalozky').innerHTML = hlava;
  const obsah = el.querySelector('.ar-obsah'); obsah.dataset.cast = hledam ? 'hledani' : p ? 'tema' : c.zalozka;
  if (p) { prekresliStranku(obsah, p, html); if (poprve && naMisto == null && c.oddil) requestAnimationFrame(() => naOddil(c.oddil)); } else { castiStranky = { id: '', html: new Map() }; hlidejVysky(null); prekresli(obsah, html); }
  srovnejPole(el); rozbalZas();
  if (naMisto != null) { drz({ posun: naMisto }); naMisto = null; }
  poprve = false;
}

function srovnejPole(el) { const p = el.querySelector('[data-ar-hledat]'); if (p && p.value !== c.hledat) p.value = c.hledat; }

export function podnadpis() { return DATA.stav.podnadpis; }

// ---------------------------------------------------------------- okno se zvětšeným snímkem (jediné okno stránky)

function snimek(id) {
  const [, q, i] = String(id).split(':'), p = stranka(q), f = p && p.obrazky[Number(i)];
  return f && { nazev: p.nazev, obr: f.obr, text: [f.popis].concat(f.kde ? ['Kde ve hře: ' + f.kde] : [], f.detail || []) };
}
function otevriSnimek(id) {
  c.detail = id;
  if (jeOtevreny(OKNO)) { obnovPanel(OKNO); return; }
  otevriPanel({ id: OKNO, trida: 'panel-okno panel-reel ar-panel', zavritMimo: true, titul: () => { const d = snimek(c.detail); return d ? d.nazev : 'Snímek'; },
    vykresli: () => { const d = snimek(c.detail); return d ? '<div class="ar-det"><div class="ar-det__media"><img class="ar-det__snimek" src="' + obr(d.obr) + '" alt=""></div><div class="ar-det__text">' + d.text.map(blokHtml).join('') + '</div></div>' : ''; } });
}

document.addEventListener('click', (e) => {
  const el = e.target.closest && e.target.closest('[data-ar-zalozka], [data-ar-stranka], [data-ar-oddil], [data-ar-zpet], [data-ar-obsah], [data-ar-rezim], [data-ar-detail], [data-ar-obl], [data-ar-mod], [data-ar-kus], [data-ar-vejce], [data-ar-vysledek], [data-ar-vic], [data-ar-ukol], [data-ar-filtr], [data-ar-kopie]');
  if (!el) { if (e.target.closest && !e.target.closest('.ar-tm__obsah')) zavriObsah(); return; }
  if (!el.closest('#p-archero')) return;
  const d = el.dataset;
  if (klikUkoly(d)) return;
  if (d.arVysledek) { otevriVysledek(vysledky[Number(d.arVysledek)].cil); return; }
  if (d.arVic) { vVysledcich[d.arVic] = true; zmeneno(); return; }
  if (d.arMod) { c.mod = d.arMod; ulozVolby(); zmeneno(); return; }
  if (d.arKus) { c.kus = c.kus === d.arKus ? '' : d.arKus; zmeneno(); return; }
  if (d.arVejce) { c.vejce = c.vejce === d.arVejce ? '' : d.arVejce; zmeneno(); return; }
  if (d.arZalozka) { naZalozku(d.arZalozka); return; }
  if (d.arZpet) { zpet(); return; }
  if (d.arObsah) { const a = el.closest('.ar-tm'); a.style.setProperty('--ar-pod-listou', Math.round(a.querySelector('.ar-tm__lista').getBoundingClientRect().bottom + 4) + 'px'); el.setAttribute('aria-expanded', String(a.classList.toggle('je-obsah'))); return; }
  if (d.arRezim) { c.podrobne = d.arRezim === 'podrobne'; c.ukazane.clear(); ulozVolby(); zmeneno(); return; }
  if (d.arOddil) { skocNaOddil(d.arOddil); return; }
  if (d.arObl) { c.obl = c.obl.includes(d.arObl) ? c.obl.filter((x) => x !== d.arObl) : c.obl.concat(d.arObl); ulozVolby(); zmeneno(); return; }
  if (d.arStranka) { otevriStranku(d.arStranka); return; }
  if (d.arDetail) otevriSnimek(d.arDetail);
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
