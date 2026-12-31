// Okno dílu v Plánu Reelů (Michal 16. 11. večer: „když kliknu na nějaký reel, tak chci vidět, co u něj bude napsané … mít tam 2 možnosti
// a návrhy … ať ti tam můžu napsat poznámku“). Široké okno uprostřed (.panel-reel), na telefonu celá obrazovka.
// Vlevo: náhled hotového reelu (stejná část jako v záložce Reely), galerie snímků karuselu (REELY/karusely/<díl>/NN.jpg – akce dilObrazky),
// klipy dílu se stavem drah, nebo jen popis. Vpravo: popisek na Instagram (pole se ukládá samo), Návrh 1 / 2 od Clauda (js/ig_navrhy.js),
// poznámka pro Clauda + Požádat o nové návrhy (dilPopisekNavrhy), Michalova poznámka k dílu. Dole tlačítka podle stavu jako na kartě.
// Od 16. 11. pozdě večer i Instagram (Kam, účty, čas, Zveřejnit teď / Naplánovat / Uložit změny / Zrušit plán, průběh, Už je venku, Kopírovat,
// video) – stejné části jako detail reelu (reely.js instagramReelu), záložka Reely je pryč. Kde se popisek drží: díl s reelem v reely.json → reelPopisekUlozit (stejný text jako detail reelu), jinak plan_moje.json → dily.<id>.popisek.
// Modul načte js/reely_plan_stranka.js až po klepnutí na díl; data a tlačítka dílu dostane od ní (api), aby nevznikl kruhový import.
// Od 22. 11. (Michal: „můžu na webu si ty fotky zvětšit a dát ti k tomu zpětnou vazbu vždy?“): klepnutí na snímek karuselu otevře
// prohlížeč snímků přes celé okno aplikace (vlastní prvek .sp v body nad oknem dílu – ← →, klávesy, tažení, Esc / ×) a vedle snímku
// (na telefonu pod ním) pole „Co na tomhle snímku upravit“ – každý snímek svou poznámku (dilSnimekPoznamka, ukládá se samo),
// Poslat Claudovi pošle všechny neodeslané naráz (dilSnimkyPoslat → poznámka …_kar.md). Stav poznámek přijde s plánem
// (d.poznamkySnimku: ceka / odeslano / hotovo s odpovědí Clauda z karusely/<díl>/vyrizeno.json); tečky v galerii mají barvu stavu.
// Snímky se načtou znovu, když motor hlásí novější změnu souborů (d.snimkyZmena), nebo tlačítkem Načíst snímky znovu.

import { volej, jeDemo } from './api.js';
import { umiMotor, naPc } from './stav.js';
import { esc, prepisSPolem, tvar } from './pomocne.js';
import { IKONY } from './ikony.js';
import { toast, toastAkce, segment, kopiruj } from './ui.js';
import { otevriPanel, jeOtevreny, elementPanelu } from './panely.js';
import { nahledReeluHtml, reelPodleId, prijmiPopisekReelu, instagramReelu, pisPopisekReelu, stavPopiskuReelu, popisekReeluProOkno } from './reely.js';
import * as RP from './reely_plan.js';
import * as karusel from './dil_karusel.js';

const OKNO = 'dil-okno';
const ULOZIT_PO = 700; // ms po posledním písmenu (jako popisek reelu)

let api = null;   // { dil(id), tlacitka(d), stitek(stav), vlnaNazev(id), naPlan(plan), obnovPlan() }
let id = '';
const pole = {};  // id dílu → { popisek, poznamka, proClauda } – rozepsané texty (přežijí překreslení i zavření)
const uklada = {}; // druh pole → 'uklada' | 'ulozeno' | 'chyba'
const casovace = {};
const predvyplneno = {}; // id dílu → index návrhu, který je v poli neupravený a neuložený (prázdný popisek + návrhy)
const snimky = {};  // id dílu → { obrazky: [dataUrl], i, nacita, chyba, velke }
const klipy = {};   // id dílu → { klipy, nacita, chyba }

const dil = () => (api && id ? api.dil(id) : null);
const rozepsane = (d) => (pole[d.id] = pole[d.id] || {});

/** Otevře okno dílu. a = api stránky plánu. */
export function otevri(idDilu, a) {
  api = a;
  id = idDilu;
  if (!dil()) return;
  otevriPanel({
    id: OKNO, trida: 'panel-okno panel-formular panel-reel dil-okno', titul: () => (dil() ? dil().nazev : 'Díl'),
    vykresli: () => '<div class="do-telo" data-do-telo>' + teloHtml() + '</div>',
    paticka: () => '<div class="akce akce--reel do-pata" data-do-pata>' + pataHtml() + '</div>',
    zavritMimo: true,
    poOtevreni: (el) => { dotahni(); el.focus({ preventScroll: true }); },
    priZavreni: () => {
      zavriProhlizec();
      Object.keys(casovace).forEach((k) => { if (casovace[k]) { clearTimeout(casovace[k]); casovace[k] = 0; if (/^sn:/.test(k)) ulozPoznamku(k); else ulozPole(k); } });
    }
  });
}

/** Překreslení po změně dat (volá stránka plánu při každém vykreslení) – pole, do kterého se píše, zůstane (prepisSPolem). */
export function obnovOkno() {
  if (!jeOtevreny(OKNO) || !dil()) return;
  const p = elementPanelu(OKNO);
  const telo = p.querySelector('[data-do-telo]'), pata = p.querySelector('[data-do-pata]');
  if (telo) { const h = teloHtml(); if (telo.__html !== h) { telo.__html = h; prepisSPolem(telo, h); } }
  if (pata) { const h = pataHtml(); if (pata.__html !== h) { pata.__html = h; pata.innerHTML = h; } }
  dotahni(); // snímky přegenerované Claudem (novější snimkyZmena) se načtou znovu
  obnovProhlizec();
}
export function jeOtevrene() { return jeOtevreny(OKNO); }

// ---------------------------------------------------------------- data vlevo (snímky karuselu, klipy)

function dotahni() {
  const d = dil();
  if (!d) return;
  const r = d.reel && reelPodleId(d.reel);
  const g0 = snimky[d.id];
  // snímky se načtou poprvé, po klepnutí na Načíst znovu, nebo když motor hlásí novější změnu souborů (Claude snímky přegeneroval)
  if (!r && d.snimku && (!g0 || (!g0.nacita && !g0.chyba && d.snimkyZmena && g0.zmena && d.snimkyZmena > g0.zmena))) {
    const i = g0 ? g0.i : 0;
    snimky[d.id] = { obrazky: g0 && !g0.chyba ? g0.obrazky : [], cisla: g0 ? g0.cisla : [], i, nacita: true, zmena: g0 ? g0.zmena : 0 };
    const idd = d.id;
    volej('dilObrazky', { dil: idd }).then((x) => {
      const o = (x && x.obrazky) || [];
      snimky[idd] = { obrazky: o.map((y) => 'data:' + (y.typ || 'image/jpeg') + ';base64,' + y.data),
        cisla: o.map((y, j) => RP.cisloSnimku(String(y.nazev || '').replace(/\.jpg$/i, '')) || j + 1),
        i: Math.min(i, Math.max(0, o.length - 1)), zmena: (x && x.zmena) || d.snimkyZmena || 1 };
    }, (e) => { snimky[idd] = { obrazky: [], cisla: [], i: 0, chyba: (e && e.message) || 'chyba' }; }).then(obnovOkno);
  }
  if (!r && !d.snimku && d.webKlipu && !klipy[d.id]) {
    klipy[d.id] = { klipy: [], nacita: true };
    volej('reelKlipy', { dil: d.skupina || d.reel || '' }).then((x) => { klipy[d.id] = { klipy: (x && x.klipy) || [] }; },
      (e) => { klipy[d.id] = { klipy: [], chyba: (e && e.message) || 'chyba' }; }).then(obnovOkno);
  }
}

/** Předvyplněný čas Instagramu z termínu dílu (RRRR-MM-DDTHH:MM). */
const kdyDilu = (d) => (d.termin ? d.termin + 'T' + (d.cas || '17:00') : '');

function mediaHtml(d) {
  const r = d.reel && reelPodleId(d.reel);
  if (r) {
    const ig = instagramReelu(r.id, kdyDilu(d));
    return '<div class="do-media do-media--reel">' + nahledReeluHtml(r) + (ig ? ig.vedlejsi : '') +
      '<p class="napoveda do-video-napoveda">Video je na tvém Disku Google (CLAUDE_SCHRANKA/REELY) a otevře ho jen tvůj účet. Do Fotek v iPhonu: ' +
      'v aplikaci Disk ⋯ → Poslat kopii → Uložit video.</p></div>';
  }
  if (d.snimku) {
    const g = snimky[d.id];
    const znovu = '<button type="button" class="odkaz do-galerie__znovu" data-do-snimky-znovu>' + IKONY.obnovit + '<span>Načíst snímky znovu</span></button>';
    if (!g || (g.nacita && !g.obrazky.length)) return '<div class="do-media do-galerie do-galerie--nacita"><span>Načítám snímky…</span></div>';
    if (!g.obrazky.length) return '<div class="do-media do-galerie do-galerie--nacita"><span>Snímky se nenačetly' + (g.chyba ? ': ' + esc(g.chyba) : '') + '</span>' + znovu + '</div>';
    const i = Math.min(g.i, g.obrazky.length - 1);
    const pz = poznamkyDilu(d);
    const stavSnimku = (j) => { const p = pz[cisloNa(g, j)]; return p ? p.stav : ''; };
    const st = stavSnimku(i);
    return '<div class="do-media do-galerie" data-do-galerie>' +
      '<button type="button" class="do-galerie__obr" data-do-snimek-velky aria-label="Zvětšit snímek ' + (i + 1) + (umiPoznamky() ? ' a napsat k němu poznámku' : '') + '">' +
        '<img src="' + g.obrazky[i] + '" alt="Snímek ' + (i + 1) + ' z ' + g.obrazky.length + '">' +
        (st ? '<span class="do-galerie__stav do-znak--' + st + '">' + esc(NAZVY_STAVU_POZN[st]) + '</span>' : '') +
        '<span class="do-galerie__lupa" aria-hidden="true">' + IKONY.hledat + '</span></button>' +
      '<div class="do-galerie__ovl"><button type="button" class="btn btn--ikona" data-do-snimek="-1" aria-label="Předchozí snímek"' + (i ? '' : ' disabled') + '>‹</button>' +
        '<span class="do-galerie__tecky">' + g.obrazky.map((_, j) => { const s = stavSnimku(j);
          return '<button type="button" class="do-tecka' + (j === i ? ' do-tecka--ano' : '') + (s ? ' do-tecka--pozn do-znak--' + s : '') + '" data-do-snimek-na="' + j +
            '" aria-label="Snímek ' + (j + 1) + (s ? ' – poznámka ' + NAZVY_STAVU_POZN[s] : '') + '"' + (j === i ? ' aria-current="true"' : '') + '></button>'; }).join('') + '</span>' +
        '<button type="button" class="btn btn--ikona" data-do-snimek="1" aria-label="Další snímek"' + (i < g.obrazky.length - 1 ? '' : ' disabled') + '>›</button></div>' +
      '<small class="do-galerie__pocet cisla">' + (i + 1) + ' / ' + g.obrazky.length + (g.nacita ? ' · načítám nové…' : '') + '</small>' +
      '<div class="do-galerie__akce"><button type="button" class="btn btn--ghost btn--sm" data-do-snimky-ulozit>' + IKONY.stahnout + '<span>Uložit snímky</span></button>' +
        '<button type="button" class="btn btn--ghost btn--sm" data-do-popisek-kopirovat>' + IKONY.kopirovat + '<span>Kopírovat popisek</span></button></div>' +
      (umiPoznamky() ? '<p class="napoveda do-galerie__napoveda">Klepni na snímek – zvětší se a napíšeš k němu, co upravit.</p>' + poslatHtml(d, 'do-galerie__poslat') : '') +
      znovu + '</div>';
  }
  if (d.webKlipu) {
    const k = klipy[d.id];
    const radky = !k || k.nacita ? '<li class="napoveda">Načítám klipy…</li>' : k.chyba ? '<li class="napoveda">Klipy se nenačetly: ' + esc(k.chyba) + '</li>'
      : k.klipy.map((x) => {
        const st = x.drahaZWebu ? ['uloženo', 'ok'] : x.rucne ? ['ruční', 'ok'] : ['automatická', 'seda'];
        return '<li class="do-klip"><b>' + esc(x.strelec || x.id) + '</b><small>' + esc([x.minuta, x.souper].filter(Boolean).join(' · ')) + '</small>' +
          '<span class="tag tag--' + st[1] + '">' + st[0] + '</span></li>';
      }).join('');
    return '<div class="do-media do-klipy"><div class="label">Klipy dílu · dráhy</div><ul>' + radky + '</ul>' +
      (RP.akce(d, false, true).indexOf('upravitDrahy') >= 0 ? '<button type="button" class="btn btn--plan btn--sm" data-rp-drahy-web="' + esc(d.id) + '">' +
        IKONY.psat + '<span>Upravit dráhy</span></button>' : '') + '</div>';
  }
  const drahy = RP.drahyText(d);
  const text = d.format !== 'reel' ? 'Snímky zatím nejsou' : d.vyroba && d.vyroba.klipu ? 'Klipy jsou nachystané na domácím PC · ' + drahy
    : 'Klipy zatím nejsou nachystané';
  return '<div class="do-media do-media--prazdne"><i class="kruh">' + IKONY.reely + '</i><span>' + esc(text) + '</span></div>';
}

// ---------------------------------------------------------------- poznámky ke snímkům a prohlížeč snímků (22. 11.)

const NAZVY_STAVU_POZN = { ceka: 'neodeslaná', odeslano: 'odeslaná', hotovo: 'vyřízená' };
const rozepsanePozn = {}; // id dílu → { číslo: text } – rozepsané poznámky (přežijí překreslení)
let prohlizec = null;     // { dil, i } – otevřený prohlížeč snímků
let posila = false;

const umiPoznamky = () => umiMotor('dilSnimekPoznamka');
/** Číslo snímku na pozici j (podle názvu NN.jpg). */
const cisloNa = (g, j) => (g.cisla && g.cisla[j]) || j + 1;
/** Poznámky dílu z plánu { číslo: { text, stav, odeslano, odpoved, vyrizeno } }. */
function poznamkyDilu(d) {
  const r = {};
  (d.poznamkySnimku || []).forEach((p) => { r[p.cislo] = p; });
  return r;
}
const kdyKratce = (ms) => new Date(ms).toLocaleString('cs-CZ', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' });
const denKratce = (s) => { const t = Date.parse(s); return t ? new Date(t).toLocaleDateString('cs-CZ', { day: 'numeric', month: 'numeric' }) : ''; };

/** Kolik poznámek by šlo poslat: neodeslané z plánu + rozepsané, které se ještě ukládají. */
function kPoslani(d) {
  const pz = poznamkyDilu(d);
  const roz = rozepsanePozn[d.id] || {};
  const cisla = {};
  Object.keys(pz).forEach((c) => { if (pz[c].stav === 'ceka') cisla[c] = true; });
  Object.keys(roz).forEach((c) => { const t = RP.textSnimku(roz[c]); if (t && (!pz[c] || pz[c].text !== t)) cisla[c] = true; else if (!t) delete cisla[c]; });
  return Object.keys(cisla).length;
}

function poslatHtml(d, trida) {
  const n = kPoslani(d);
  if (!n) return '';
  return '<button type="button" class="btn btn--primary btn--sm ' + trida + '" data-do-snimky-poslat' + (posila ? ' disabled' : '') + '>' + IKONY.claude +
    '<span>' + (posila ? 'Posílám…' : 'Poslat Claudovi ' + n + ' ' + tvar(n, 'poznámku', 'poznámky', 'poznámek')) + '</span></button>';
}

/** Stav poznámky pod polem v prohlížeči. */
function stavPoznamkyText(d, c) {
  const k = 'sn:' + c;
  if (uklada[k] === 'uklada' || casovace[k]) return 'ukládám…';
  if (uklada[k] === 'chyba') return 'neuloženo – zkusím znovu';
  const p = poznamkyDilu(d)[c];
  if (!p) return 'Ukládá se samo při psaní – pak ji pošli Claudovi.';
  if (p.stav === 'hotovo') return 'hotovo ' + denKratce(p.vyrizeno) + (p.odpoved ? ' – ' + p.odpoved : '');
  if (p.stav === 'odeslano') return 'odesláno Claudovi ' + kdyKratce(p.odeslano);
  return 'uloženo – ještě neodesláno';
}

function prohlizecHtml() {
  const d = prohlizec && api ? api.dil(prohlizec.dil) : null;
  const g = d && snimky[d.id];
  if (!g || !g.obrazky.length) return '';
  const n = g.obrazky.length;
  const i = Math.max(0, Math.min(prohlizec.i, n - 1));
  const c = cisloNa(g, i);
  const p = poznamkyDilu(d)[c];
  const roz = (rozepsanePozn[d.id] || {})[c];
  const text = roz != null ? roz : p ? p.text : '';
  const stav = p && roz == null ? p.stav : (roz != null && p && RP.textSnimku(roz) === p.text ? p.stav : '');
  return '<div class="sp__lista"><span class="sp__pocet cisla" data-sp-pocet>' + (i + 1) + ' / ' + n + '</span>' +
      '<span class="sp__nazev">' + esc(d.nazev) + '</span>' +
      '<button type="button" class="btn btn--ikona sp__zavrit" data-sp-zavrit aria-label="Zavřít snímky">' + IKONY.zavrit + '</button></div>' +
    '<div class="sp__telo">' +
      '<div class="sp__obr" data-sp-obr>' +
        '<img src="' + g.obrazky[i] + '" alt="Snímek ' + (i + 1) + ' z ' + n + '" draggable="false">' +
        '<button type="button" class="sp__krok sp__krok--vlevo" data-sp-krok="-1" aria-label="Předchozí snímek"' + (i ? '' : ' disabled') + '>‹</button>' +
        '<button type="button" class="sp__krok sp__krok--vpravo" data-sp-krok="1" aria-label="Další snímek"' + (i < n - 1 ? '' : ' disabled') + '>›</button></div>' +
      (umiPoznamky() ? '<div class="sp__panel">' +
        '<label class="sp__pole"><span class="label">Co na tomhle snímku upravit</span>' +
          '<textarea class="odpoved" data-sp-pole="' + c + '" data-pole="sp-pozn-' + c + '" rows="5" maxlength="' + RP.POZNAMKA_SNIMKU_MAX + '" ' +
            'placeholder="Např. větší číslo, jiná fotka, překlep ve jménu…">' + esc(text) + '</textarea></label>' +
        '<div class="sp__stav' + (stav ? ' do-znak-text--' + stav : '') + '" data-sp-stav role="status">' +
          (stav ? '<i class="sp__tecka do-znak--' + stav + '" aria-hidden="true"></i>' : '') + '<span>' + esc(stavPoznamkyText(d, c)) + '</span>' +
          '<small class="cisla" data-sp-znaky>' + text.length + ' / ' + RP.POZNAMKA_SNIMKU_MAX + '</small></div>' +
        poslatHtml(d, 'sp__poslat') + '</div>' : '') +
    '</div>';
}

/** Otevře prohlížeč snímků dílu na snímku i – vlastní prvek nad oknem dílu (body > .sp). */
function otevriProhlizec(d, i) {
  prohlizec = { dil: d.id, i };
  let el = document.querySelector('[data-sp]');
  if (!el) {
    el = document.createElement('div');
    el.className = 'sp';
    el.setAttribute('data-sp', '');
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'Snímky karuselu');
    el.tabIndex = -1;
    document.body.appendChild(el);
    pripojTazeni(el);
  }
  el.__html = '';
  obnovProhlizec();
  document.documentElement.classList.add('sp-otevreny');
  const z = el.querySelector('[data-sp-zavrit]');
  if (z) z.focus({ preventScroll: true });
}

function zavriProhlizec() {
  const el = document.querySelector('[data-sp]');
  prohlizec = null;
  document.documentElement.classList.remove('sp-otevreny');
  if (el) el.remove();
  if (jeOtevreny(OKNO)) {
    const p = elementPanelu(OKNO);
    const obr = p && p.querySelector('[data-do-snimek-velky]');
    if (obr) obr.focus({ preventScroll: true });
  }
}

/** Překreslí prohlížeč (po listování, uložení, nových datech) – pole s fokusem zůstane (prepisSPolem, klávesnice v telefonu taky). */
function obnovProhlizec() {
  const el = document.querySelector('[data-sp]');
  if (!el || !prohlizec) return;
  const h = prohlizecHtml();
  if (!h) { zavriProhlizec(); return; }
  if (el.__html !== h) { el.__html = h; prepisSPolem(el, h); }
}

function krokProhlizece(o) {
  const g = prohlizec && snimky[prohlizec.dil];
  if (!g) return;
  const i = Math.max(0, Math.min(g.obrazky.length - 1, prohlizec.i + o));
  if (i === prohlizec.i) return;
  prohlizec.i = i;
  g.i = i; // galerie v okně dílu ukáže stejný snímek
  const a = document.activeElement;
  if (a && a.matches && a.matches('[data-sp-pole]')) a.blur(); // pole je jiného snímku – fokus by držel starý text
  obnovProhlizec();
  obnovOkno();
}

/** Tažení do stran na snímku = další / předchozí (telefon); svislý pohyb nechá posouvat. */
function pripojTazeni(el) {
  let start = null;
  el.addEventListener('pointerdown', (e) => { if (e.target.closest('[data-sp-obr]') && !e.target.closest('button')) start = { x: e.clientX, y: e.clientY }; });
  el.addEventListener('pointerup', (e) => {
    if (!start) return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    start = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) krokProhlizece(dx < 0 ? 1 : -1);
  });
  el.addEventListener('pointercancel', () => { start = null; });
}

function pisePoznamku(t) {
  const d = prohlizec && api ? api.dil(prohlizec.dil) : null;
  if (!d) return;
  const c = Number(t.dataset.spPole);
  (rozepsanePozn[d.id] = rozepsanePozn[d.id] || {})[c] = t.value;
  const z = t.closest('[data-sp]').querySelector('[data-sp-znaky]');
  if (z) z.textContent = t.value.length + ' / ' + RP.POZNAMKA_SNIMKU_MAX;
  const k = 'sn:' + c;
  clearTimeout(casovace[k]);
  casovace[k] = setTimeout(() => { casovace[k] = 0; ulozPoznamku(k, d.id); }, ULOZIT_PO);
  ukazStavPoznamky(d, c);
}

function ukazStavPoznamky(d, c) {
  const el = document.querySelector('[data-sp] [data-sp-stav] span');
  if (el && prohlizec && cisloNa(snimky[d.id], prohlizec.i) === c) el.textContent = stavPoznamkyText(d, c);
  // tlačítko Poslat (počet) bez překreslení pole
  document.querySelectorAll('[data-do-snimky-poslat]').forEach((b) => {
    const n = kPoslani(d);
    const s = b.querySelector('span');
    if (s && !posila) s.textContent = 'Poslat Claudovi ' + n + ' ' + tvar(n, 'poznámku', 'poznámky', 'poznámek');
    b.hidden = !n;
  });
}

/** Uloží rozepsanou poznámku snímku (k = 'sn:<číslo>') → dilSnimekPoznamka; vrací Promise (Poslat na ni počká). */
function ulozPoznamku(k, idDilu) {
  const dilId = idDilu || (prohlizec && prohlizec.dil) || id;
  const c = Number(k.slice(3));
  const roz = rozepsanePozn[dilId] || {};
  const text = roz[c];
  if (text == null) return Promise.resolve();
  if (text.length > RP.POZNAMKA_SNIMKU_MAX) { uklada[k] = 'chyba'; return Promise.resolve(); }
  uklada[k] = 'uklada';
  return volej('dilSnimekPoznamka', { dil: dilId, snimek: c, text }).then((plan) => {
    if (roz[c] === text) delete roz[c]; // mezitím se nepsalo dál
    delete uklada[k];
    if (plan && plan.dily) api.naPlan(plan); else api.obnovPlan();
    const d = api.dil(dilId);
    if (d) ukazStavPoznamky(d, c);
  }, (e) => {
    uklada[k] = 'chyba';
    const d = api.dil(dilId);
    if (d) ukazStavPoznamky(d, c);
    toast('Poznámka se neuložila: ' + ((e && e.message) || 'chyba'), true);
  });
}

/** Poslat Claudovi: nejdřív uložit rozepsané, pak dilSnimkyPoslat (všechny neodeslané poznámky dílu naráz). */
async function poslatPoznamky() {
  const d = (prohlizec && api.dil(prohlizec.dil)) || dil();
  if (!d || posila) return;
  posila = true;
  obnovProhlizec();
  obnovOkno();
  try {
    const cekajici = Object.keys(casovace).filter((k) => /^sn:/.test(k) && casovace[k]);
    cekajici.forEach((k) => { clearTimeout(casovace[k]); casovace[k] = 0; });
    await Promise.all(cekajici.map((k) => ulozPoznamku(k, d.id)));
    const plan = await volej('dilSnimkyPoslat', { dil: d.id });
    if (plan && plan.dily) api.naPlan(plan); else api.obnovPlan();
    toast(jeDemo() ? 'V ukázce Claude nic neupraví – ve skutečnosti do pár hodin' : 'Claude snímky upraví – do pár hodin');
  } catch (e) {
    toast('Neposlalo se: ' + ((e && e.message) || 'chyba'), true);
  } finally {
    posila = false;
    obnovProhlizec();
    obnovOkno();
  }
}

// ---------------------------------------------------------------- vpravo

const pocetZnaku = (t) => String(t || '').length.toLocaleString('cs-CZ') + ' / 2 200';
const textUlozeni = (k, vychozi) => (uklada[k] === 'uklada' ? 'ukládám…' : uklada[k] === 'ulozeno' ? 'uloženo ✓' : uklada[k] === 'chyba' ? 'neuloženo – zkusím znovu' : vychozi);
const kdyNavrhu = (s) => { const t = Date.parse(s); return t ? new Date(t).toLocaleString('cs-CZ', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' }) : ''; };

function teloHtml() {
  const d = dil();
  if (!d) return '';
  const r = rozepsane(d);
  const reel = d.reel && reelPodleId(d.reel);
  const navrhy = d.navrhy || [];
  const ulozeny = reel ? popisekReeluProOkno(d.reel) : r.popisek != null ? r.popisek : d.popisek || '';
  // Michal 17. 11.: „chci ty návrhy upravovat a přepisovat“ – prázdný popisek + návrhy = pole rovnou s Návrhem 1 (neuložený, dokud se ho nedotkne)
  if (!ulozeny.trim() && navrhy.length) { if (!(predvyplneno[d.id] < navrhy.length)) predvyplneno[d.id] = 0; } else delete predvyplneno[d.id];
  const pred = predvyplneno[d.id];
  const popisek = pred != null ? navrhy[pred] : ulozeny;
  const vybrany = pred != null ? pred : navrhy.findIndex((x) => x.trim() === popisek.trim());
  const ig = reel ? instagramReelu(d.reel, kdyDilu(d), pred != null) : karusel.instagramKaruselu(d, kdyDilu(d), popisek);
  const v = api.vlnaNazev(d.vlna);
  return '<div class="reel-detail do">' +
    '<div class="reel-detail__media">' + mediaHtml(d) + '</div>' +
    '<div class="reel-detail__obsah">' + (ig ? ig.prubeh : '') +
      '<div class="do-hlava"><span class="do-hlava__kdy cisla">' + esc(RP.denADatum(d.termin)) + (d.termin && d.cas ? ' · ' + esc(d.cas) : '') + '</span>' +
        api.stitek(d.stav) + (d.tym ? '<span class="tag tag--seda rp-tym" data-tym="' + esc(d.tym) + '">' + esc(RP.NAZVY_TYMU[d.tym] || d.tym) + '</span>' : '') +
        '<span class="tag tag--seda">' + esc(RP.NAZVY_FORMATU[d.format] || '') + '</span>' + (v ? '<span class="do-hlava__vlna">' + esc(v) + '</span>' : '') + '</div>' +
      (d.popis ? '<p class="do-popis">' + esc(d.popis) + '</p>' : '') +
      '<section class="reel-detail__cast do-popisek" data-do-box="popisek"><div class="reel__popisek-hlava"><span class="label">Popisek na Instagram</span>' +
        (d.popisekReel ? '<span class="tag tag--seda" title="Stejný text jako v detailu reelu">reel</span>' : '') +
        '<span class="reel__znaky cisla' + (popisek.length > RP.POPISEK_MAX ? ' reel__znaky--moc' : '') + '" data-do-znaky>' + pocetZnaku(popisek) + '</span></div>' +
        (navrhy.length ? '<div class="do-navrhy"><span class="do-navrhy__nadpis">' + IKONY.claude + 'Návrhy od Clauda</span>' +
            segment(navrhy.map((_, j) => [String(j), 'Návrh ' + (j + 1)]), String(vybrany), 'data-do-navrh-volba', 'Návrh popisku od Clauda') +
            (d.navrhyKdy ? '<small class="do-navrhy__kdy">' + esc(kdyNavrhu(d.navrhyKdy)) + '</small>' : '') + '</div>'
          : '<p class="napoveda do-bez-navrhu">Návrhy ještě nejsou – požádej Clauda níž.</p>') +
        '<textarea class="odpoved reel__pole" data-do-pole="popisek" data-pole="do-popisek" rows="8" aria-label="Popisek na Instagram" ' +
          'placeholder="Text, který půjde na Instagram – napiš ho, nebo použij návrh od Clauda.">' + esc(/^\r?\n/.test(popisek) ? '\n' + popisek : popisek) + '</textarea>' +
        '<small class="reel__ulozeni" data-do-ulozeni="popisek">' + esc(pred != null ? 'Návrh ' + (pred + 1) + ' od Clauda – uloží se, jakmile ho upravíš nebo naplánuješ'
          : (reel && stavPopiskuReelu(d.reel)) || textUlozeni('popisek', 'Ukládá se samo při psaní')) + '</small></section>' +
      (ig ? ig.instagram : '') + (d.mimo ? '<p class="napoveda">Reel mimo plán – přetáhni ho do vlny (nebo pravé tlačítko → Přesunout do vlny), pak u něj jdou i poznámky a návrhy od Clauda.</p>' : '') +
      (d.mimo ? '' : '<section class="reel-detail__cast do-claude"><span class="label">Poznámka pro Clauda</span>' +
        '<textarea class="odpoved" data-do-pole="proClauda" data-pole="do-pro-clauda" rows="3" aria-label="Poznámka pro Clauda k návrhům" ' +
          'placeholder="Např. zmiň, že to byl první gól v áčku.">' + esc(r.proClauda != null ? r.proClauda : d.proClauda || '') + '</textarea>' +
        '<div class="do-claude__akce">' + (d.cekaNaNavrhy ? '<span class="tag tag--plan do-ceka">' + IKONY.claude + 'Claude chystá návrhy…</span>' : '') +
          '<button type="button" class="btn btn--ghost btn--sm" data-do-navrhy>' + IKONY.claude + '<span>' + (d.cekaNaNavrhy ? 'Požádat znovu' : 'Požádat o nové návrhy') + '</span></button></div></section>' +
      '<section class="reel-detail__cast do-poznamka"><span class="label">Moje poznámka k dílu</span>' +
        '<textarea class="odpoved" data-do-pole="poznamka" data-pole="do-poznamka" rows="2" aria-label="Moje poznámka k dílu" placeholder="Jen pro tebe – vidíš ji i na kartě.">' +
          esc(r.poznamka != null ? r.poznamka : d.poznamkaMoje || '') + '</textarea>' +
        '<small class="reel__ulozeni" data-do-ulozeni="poznamka">' + esc(textUlozeni('poznamka', '')) + '</small></section>') +
    '</div></div>';
}

function pataHtml() {
  const d = dil();
  if (!d) return '';
  const ig = d.reel && reelPodleId(d.reel) ? instagramReelu(d.reel, kdyDilu(d)) : karusel.instagramKaruselu(d, kdyDilu(d));
  return api.tlacitka(d) + (ig ? ig.akce : '');
}

// ---------------------------------------------------------------- ukládání (samo při psaní, jako popisek reelu)

function ukazUlozeni(k) {
  const p = elementPanelu(OKNO);
  const u = p && p.querySelector('[data-do-ulozeni="' + k + '"]');
  if (u) u.textContent = textUlozeni(k, k === 'popisek' ? 'Ukládá se samo při psaní' : '');
}

function ulozPole(k) {
  const d = dil();
  if (!d) return;
  const r = rozepsane(d);
  const text = r[k];
  if (text == null) return;
  if (k === 'popisek' && text.length > RP.POPISEK_MAX) { uklada[k] = 'chyba'; ukazUlozeni(k); return; }
  uklada[k] = 'uklada';
  ukazUlozeni(k);
  const hotovo = (plan) => {
    if (r[k] === text) delete r[k]; // mezitím se nepsalo dál
    uklada[k] = 'ulozeno';
    if (plan && plan.dily) api.naPlan(plan); else api.obnovPlan();
    setTimeout(() => { if (uklada[k] === 'ulozeno') { delete uklada[k]; ukazUlozeni(k); } }, 2500);
  };
  const chyba = (e) => { uklada[k] = 'chyba'; ukazUlozeni(k); toast('Neuložilo se: ' + ((e && e.message) || 'chyba'), true); };
  if (k === 'popisek' && d.popisekReel) {
    volej('reelPopisekUlozit', { id: d.reel, text }).then((v) => { prijmiPopisekReelu(v); hotovo(null); }, chyba);
  } else {
    volej('reelyPlanUlozit', { dil: { id: d.id, zmeny: { [k === 'popisek' ? 'popisek' : 'poznamka']: text.trim() ? text : null } } }).then(hotovo, chyba);
  }
}

function pise(t) {
  const d = dil();
  if (!d) return;
  const k = t.dataset.doPole;
  if (k === 'popisek') delete predvyplneno[d.id];
  if (k === 'popisek' && d.reel && reelPodleId(d.reel)) {
    pisPopisekReelu(d.reel, t.value);
    const z = elementPanelu(OKNO).querySelector('[data-do-znaky]');
    if (z) { z.textContent = pocetZnaku(t.value); z.classList.toggle('reel__znaky--moc', t.value.length > RP.POPISEK_MAX); }
    const u = elementPanelu(OKNO).querySelector('[data-do-ulozeni="popisek"]');
    if (u) u.textContent = stavPopiskuReelu(d.reel);
    return;
  }
  rozepsane(d)[k] = t.value;
  if (k === 'proClauda') return; // posílá se až s žádostí o návrhy
  if (k === 'popisek') {
    const z = elementPanelu(OKNO).querySelector('[data-do-znaky]');
    if (z) { z.textContent = pocetZnaku(t.value); z.classList.toggle('reel__znaky--moc', t.value.length > RP.POPISEK_MAX); }
  }
  clearTimeout(casovace[k]);
  casovace[k] = setTimeout(() => { casovace[k] = 0; ulozPole(k); }, ULOZIT_PO);
}

/** Text do pole popisku a uložit (u reelu přes stejnou cestu jako detail – Naplánovat ho nejdřív uloží). */
function zapisPopisek(d, text) {
  delete predvyplneno[d.id];
  const t = elementPanelu(OKNO) && elementPanelu(OKNO).querySelector('[data-do-pole="popisek"]');
  if (t) t.value = text;
  if (d.reel && reelPodleId(d.reel)) pisPopisekReelu(d.reel, text);
  else {
    rozepsane(d).popisek = text;
    clearTimeout(casovace.popisek);
    casovace.popisek = 0;
    ulozPole('popisek');
  }
  obnovOkno();
}

/** Přepínač Návrh 1 / 2: prázdné pole nebo neupravený návrh = jen vyměnit; vlastní text = nahradit návrhem s Vrátit (bez potvrzování). */
function prepniNavrh(i) {
  const d = dil();
  const navrhy = (d && d.navrhy) || [];
  if (!navrhy[i]) return;
  const t = elementPanelu(OKNO).querySelector('[data-do-pole="popisek"]');
  const ted = t ? t.value : '';
  if (predvyplneno[d.id] != null || !ted.trim()) { predvyplneno[d.id] = i; obnovOkno(); return; }
  if (ted.trim() === navrhy[i].trim()) return;
  zapisPopisek(d, navrhy[i]);
  if (navrhy.some((x) => x.trim() === ted.trim())) return; // byl tam jiný neupravený návrh
  toastAkce('Návrh ' + (i + 1) + ' je v popisku', 'Vrátit', () => { const x = dil(); if (x && x.id === d.id) zapisPopisek(x, ted); });
}

/** Neupravený předvyplněný návrh se uloží, než se plánuje / zveřejňuje (na Instagram nesmí jít prázdný popisek). */
function ulozPredvyplneny() {
  const d = dil();
  if (d && predvyplneno[d.id] != null && (d.navrhy || [])[predvyplneno[d.id]]) zapisPopisek(d, d.navrhy[predvyplneno[d.id]]);
}

/** Uložit snímky (Michal 31. 12.: „stáhnu si to a nasdílím“): telefon = sdílení všech naráz (→ Uložit obrázky), hned v klepnutí, jinak ho Safari odmítne; PC = stažení. */
function ulozSnimky(d, g) {
  const soubory = g.obrazky.map((u, i) => {
    const b = atob(u.slice(u.indexOf(',') + 1)), a = new Uint8Array(b.length);
    for (let j = 0; j < b.length; j++) a[j] = b.charCodeAt(j);
    return new File([a], d.id + '_' + String(cisloNa(g, i)).padStart(2, '0') + '.jpg', { type: 'image/jpeg' });
  });
  if (!naPc()) {
    const nejde = () => toast('Uložit naráz nejde – klepni na snímek, podrž na něm prst a dej Přidat do Fotek', true);
    let slib = null;
    try { if (navigator.canShare && navigator.canShare({ files: soubory })) slib = navigator.share({ files: soubory }); } catch (e) { slib = null; }
    if (slib) slib.catch((e) => { if (!e || e.name !== 'AbortError') nejde(); }); else nejde();
    return;
  }
  soubory.forEach((s) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(s);
    a.download = s.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 60e3);
  });
}

function odesliKarusel(d, p, hned) {
  const g = snimky[d.id];
  karusel.odesli(d, hned, { popisek: p.querySelector('[data-do-pole="popisek"]').value, kdy: p.querySelector('[data-dk-kdy]').value,
    snimky: g && !g.nacita && !g.chyba ? g.obrazky : null });
}

function pozadejNavrhy() {
  const d = dil();
  if (!d) return;
  const r = rozepsane(d);
  const poznamka = r.proClauda != null ? r.proClauda : d.proClauda || '';
  volej('dilPopisekNavrhy', { dil: d.id, poznamka }).then((plan) => {
    delete r.proClauda;
    api.naPlan(plan);
    toast(jeDemo() ? 'V ukázce Claude nepíše – ve skutečnosti do půl hodiny' : 'Claude napíše 2 návrhy (do půl hodiny, když běží PC)');
  }, (e) => toast('Nepovedlo se: ' + ((e && e.message) || 'chyba'), true));
}

// ---------------------------------------------------------------- ovládání

document.addEventListener('input', (e) => {
  const t = e.target;
  if (t && t.matches && t.matches('[data-panel="' + OKNO + '"] [data-do-pole]')) pise(t);
  else if (t && t.matches && t.matches('[data-panel="' + OKNO + '"] [data-dk-kdy]') && dil()) karusel.zmenKdy(dil(), t.value);
});

document.addEventListener('click', (e) => {
  const p = elementPanelu(OKNO);
  if (p && p.contains(e.target) && e.target.closest('[data-rd-ted], [data-rd-ulozit], [data-dk-ted], [data-dk-plan]')) ulozPredvyplneny();
}, true);

document.addEventListener('click', (e) => {
  const p = elementPanelu(OKNO);
  if (!p || !p.contains(e.target)) return;
  const b = e.target.closest('button');
  if (!b) return;
  const d = dil();
  if (!d) return;
  const ds = b.dataset;
  if (ds.doNavrhVolba != null && b.hasAttribute('data-do-navrh-volba')) { prepniNavrh(Number(ds.doNavrhVolba) || 0); return; }
  if (b.hasAttribute('data-do-navrhy')) { pozadejNavrhy(); return; }
  if (b.hasAttribute('data-dk-zrusit')) { karusel.zrus(d); return; }
  if (b.hasAttribute('data-dk-ted') || b.hasAttribute('data-dk-plan')) { odesliKarusel(d, p, b.hasAttribute('data-dk-ted')); return; }
  const g = snimky[d.id];
  if (g && ds.doSnimek) { g.i = Math.max(0, Math.min(g.obrazky.length - 1, g.i + Number(ds.doSnimek))); obnovOkno(); return; }
  if (g && ds.doSnimekNa != null && b.hasAttribute('data-do-snimek-na')) { g.i = Number(ds.doSnimekNa) || 0; obnovOkno(); return; }
  if (g && g.obrazky.length && b.hasAttribute('data-do-snimek-velky')) { otevriProhlizec(d, Math.min(g.i, g.obrazky.length - 1)); return; }
  if (b.hasAttribute('data-do-snimky-poslat')) { poslatPoznamky(); return; }
  if (g && g.obrazky.length && b.hasAttribute('data-do-snimky-ulozit')) { ulozSnimky(d, g); return; }
  if (b.hasAttribute('data-do-popisek-kopirovat')) { kopiruj(p.querySelector('[data-do-pole="popisek"]').value, 'Popisek zkopírovaný'); return; }
  if (b.hasAttribute('data-do-snimky-znovu')) { delete snimky[d.id]; dotahni(); obnovOkno(); }
});

// prohlížeč snímků (prvek v body – mimo panel okna dílu)
document.addEventListener('click', (e) => {
  const el = e.target.closest && e.target.closest('[data-sp]');
  if (!el) return;
  e.stopPropagation(); // klepnutí v prohlížeči nejdou do ovládání aplikace pod ním
  const b = e.target.closest('button');
  if (!b) return;
  if (b.hasAttribute('data-sp-zavrit')) { zavriProhlizec(); return; }
  if (b.dataset.spKrok) { krokProhlizece(Number(b.dataset.spKrok)); return; }
  if (b.hasAttribute('data-do-snimky-poslat')) poslatPoznamky();
});
document.addEventListener('input', (e) => {
  const t = e.target;
  if (t && t.matches && t.matches('[data-sp] [data-sp-pole]')) pisePoznamku(t);
});
// v prohlížeči: Esc zavře jen prohlížeč (okno dílu zůstane), ← → listují (když se nepíše) – před ovládáním aplikace (capture)
document.addEventListener('keydown', (e) => {
  if (!prohlizec || !document.querySelector('[data-sp]') || document.querySelector('.okno-pozadi')) return;
  if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); zavriProhlizec(); return; }
  if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !(e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))) {
    e.preventDefault();
    e.stopImmediatePropagation();
    krokProhlizece(e.key === 'ArrowLeft' ? -1 : 1);
  }
}, true);

// šipky v galerii (když se nepíše)
document.addEventListener('keydown', (e) => {
  if (!jeOtevreny(OKNO) || prohlizec || (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))) return;
  const d = dil();
  const g = d && snimky[d.id];
  if (!g || !g.obrazky.length || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
  g.i = Math.max(0, Math.min(g.obrazky.length - 1, g.i + (e.key === 'ArrowLeft' ? -1 : 1)));
  obnovOkno();
  e.preventDefault();
});
