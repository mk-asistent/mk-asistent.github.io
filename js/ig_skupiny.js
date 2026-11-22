// Skupiny účtů k označení na Instagramu (Michal 16. 10.: „chtěl bych si udělat nějaké skupiny na Instagram reely k označení
// (příběhů naplánovaných) a mít tam pak možnost přidávat si do těch skupin lidi“).
// Data: motor REELY/skupiny.json (píše jen motor) – přijdou s daty akcí reely i plakaty (pole skupiny), jinak akcí igSkupiny;
// zápis igSkupinaUlozit { id?, nazev?, ucty?, barva? } a igSkupinaSmazat { id } → { skupiny }.
// - Správa (okno Skupiny na stránce Reely a Nastavení → Instagram): vytvořit, přejmenovat, smazat s Vrátit, přidat lidi
//   (pole s @jménem + Enter, víc jmen naráz oddělených mezerou nebo čárkou), odebrat × u čipu, počet členů.
// - Čipy skupin u pole „Označit účty“ (reel, plakát, příběh z fotky – oznaceniHtml): klepnutí přidá všechny členy skupiny
//   (bez opakování), druhé klepnutí je odebere; počet účtů u pole a limit 20 na příspěvek / příběh (přes limit nic nepřidá
//   a řekne proč). Mění se přímo hodnota pole a událost input ji předá modulu okna (reely, plakaty, pribehy) – okno se
//   nepřekresluje (klávesnice v telefonu zůstane). Naposledy použitá skupina je v řadě první.
// Jména u účtů (Michal 22. 11.: „chci mít tyhle jména … abych je mohl vybrat a jednoduše doplnit“) – motor je drží
// ve stejném souboru (skupiny.json → jmena { ucet: 'Jméno' }) a posílá je vedle skupin (pole jmena); zápis igJmenaUlozit
// { jmena: { ucet: 'Jméno' | null } } a igSkupinaUlozit s jmena (člen i jméno naráz).
// - Čip člena ve správě „Jméno · @účet“ (bez jména jen @účet), klepnutí = přejmenovat; přidání člena může mít jméno.
// - Vybrat lidi (u čipů pod polem): výběr přímo pod polem – hledání bez diakritiky, filtr skupin, klepnutí přidá / ubere
//   jednoho člověka (stejná cesta jako čip skupiny: hodnota pole + input), limit 20; „+ Přidat člověka“ (účet, jméno,
//   skupiny) ho uloží do motoru a hned vybere. Stav výběru drží modul (otevřeno, hledání, rozepsaný člověk), takže
//   překreslení okna ho nezavře; pole výběru mají data-pole (prepisSPolem nechá fokus i klávesnici).
// Uživatelská jména jsou Michalova data – jen v zařízení a na Disku (a v soukromé kopii reelů na serveru); ukázka
// (js/ukazka.js) a testy mají vymyšlená.

import { stav, zmeneno, umiMotor } from './stav.js';
import { volej } from './api.js';
import { esc, uloziste, tvar } from './pomocne.js';
import { IKONY } from './ikony.js';
import { toast, toastAkce, okno } from './ui.js';
import { otevriPanel } from './panely.js';
import { MAX_OZNACENI } from './ig_prubeh.js';

const ULOZISTE = 'asistent.ig.skupiny';           // { skupiny, kdy } – když reely ani plakáty v zařízení nejsou
const POSLEDNI = 'asistent.ig.skupinaPosledni';   // id naposledy použité skupiny (v řadě čipů první)
const MAX_VE_SKUPINE = 50;                         // jako motor (IG_MAX_VE_SKUPINE)
const MAX_SKUPIN = 30;                             // jako motor (IG_MAX_SKUPIN)
const MAX_NAZEV = 40;
const MAX_JMENO = 40;                              // jméno u účtu (jako motor SKUPINY_.ulozJmena)
const JMENO = /^[a-z0-9._]{1,30}$/i;               // jméno účtu na Instagramu (jako uctyKOznaceni a motor)

let vlastni = (() => { const v = uloziste.cti(ULOZISTE); return v && Array.isArray(v.skupiny) ? v : null; })();
let nacitam = false, nacteno = false, pokus = 0;
let fronta = Promise.resolve();                    // zápisy do motoru po sobě
const chyby = {};                                  // id skupiny (nebo 'novy') → text chyby u pole

export const umi = () => umiMotor('igSkupinaUlozit');

/** Skupiny: z dat reelů, jinak plakátů, jinak naposledy načtené samostatně (igSkupiny). */
export function seznam() {
  if (stav.reely && Array.isArray(stav.reely.skupiny)) return stav.reely.skupiny;
  if (stav.plakaty && Array.isArray(stav.plakaty.skupiny)) return stav.plakaty.skupiny;
  return vlastni ? vlastni.skupiny : [];
}
const najdi = (id) => seznam().find((s) => s.id === id) || null;

/** Jména u účtů { ucet: 'Jméno' } – ze stejného místa jako skupiny (starší motor je neposílá → {}). */
export function jmena() {
  const z = (x) => (x && x.jmena && typeof x.jmena === 'object' && !Array.isArray(x.jmena) ? x.jmena : null);
  if (stav.reely && Array.isArray(stav.reely.skupiny)) return z(stav.reely) || {};
  if (stav.plakaty && Array.isArray(stav.plakaty.skupiny)) return z(stav.plakaty) || {};
  return z(vlastni) || {};
}
const jmenoUctu = (u) => { const m = jmena(); return Object.prototype.hasOwnProperty.call(m, u) && typeof m[u] === 'string' ? m[u] : ''; };
/** Bez diakritiky a velikosti písmen (hledání „Jméno nebo @účet“). */
const bez = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

/** Adresář lidí: všichni ze skupin a se jménem, každý jednou – { ucet, jmeno, skupiny }, podle jména (česky). */
function lide() {
  const mapa = new Map();
  const clovek = (u) => { if (!mapa.has(u)) mapa.set(u, { ucet: u, jmeno: jmenoUctu(u), skupiny: [] }); return mapa.get(u); };
  seznam().forEach((s) => s.ucty.forEach((u) => clovek(u).skupiny.push(s)));
  Object.keys(jmena()).forEach((u) => { if (JMENO.test(u)) clovek(u.toLowerCase()); });
  // se jménem první (podle jména), bez jména za nimi (podle účtu)
  return Array.from(mapa.values()).sort((a, b) => (!a.jmeno - !b.jmeno) || (a.jmeno || a.ucet).localeCompare(b.jmeno || b.ucet, 'cs'));
}

/** Starší kopie reelů ze serveru (před motorem se skupinami) je nemá – jednou je načíst samy (po chybě nejdřív za 5 minut). */
export function dotahni() {
  if (nacitam || nacteno || !umiMotor('igSkupiny') || Date.now() - pokus < 5 * 60e3) return;
  if ((stav.reely && Array.isArray(stav.reely.skupiny)) || (stav.plakaty && Array.isArray(stav.plakaty.skupiny))) return;
  nacitam = true;
  pokus = Date.now();
  volej('igSkupiny').then((v) => { nacteno = true; prijmi(v && v.skupiny, v && v.jmena); }).catch(() => { /* zkusí se při dalším otevření */ })
    .then(() => { nacitam = false; });
}

/** Nové skupiny (a jména, když je motor poslal) do všech míst, kde je aplikace drží (a do zařízení), pak překreslit. */
function prijmi(skupiny, jm) {
  if (!Array.isArray(skupiny)) return;
  const j = jm && typeof jm === 'object' && !Array.isArray(jm) ? jm : jmena();
  // reely a plakáty si data ukládají pod svými klíči (js/reely.js, js/plakaty.js) – skupiny se uloží s nimi
  if (stav.reely) { stav.reely.skupiny = skupiny; stav.reely.jmena = j; uloziste.pis('asistent.data.reely', { data: stav.reely, kdy: Date.now() }); }
  if (stav.plakaty) { stav.plakaty.skupiny = skupiny; stav.plakaty.jmena = j; uloziste.pis('asistent.data.plakaty', { data: stav.plakaty, kdy: Date.now() }); }
  vlastni = { skupiny, jmena: j, kdy: Date.now() };
  uloziste.pis(ULOZISTE, vlastni);
  obnovVse();
  zmeneno();
}

/** Text pole → jména bez @ (malými, bez opakování) – i neplatná (kontrolu dělá uctyKOznaceni před odesláním). */
function jmenaZTextu(text) {
  const ven = [];
  String(text || '').split(/[\s,;]+/).map((u) => u.trim().replace(/^@/, '').toLowerCase()).filter(Boolean)
    .forEach((u) => { if (ven.indexOf(u) < 0) ven.push(u); });
  return ven;
}

/** Skupiny v řadě čipů: naposledy použitá první, ostatní jak jdou. */
function poradi(sk) {
  const p = uloziste.cti(POSLEDNI);
  const i = sk.findIndex((s) => s.id === p);
  return i > 0 ? [sk[i]].concat(sk.slice(0, i), sk.slice(i + 1)) : sk;
}

const barva = (s) => ' ig-barva--' + (/^(zelena|modra|fialova|oranz|zluta|seda)$/.test(s.barva || '') ? s.barva : 'seda');
const lidi = (n) => n + ' ' + tvar(n, 'člověk', 'lidé', 'lidí');
const aktivni = (s, jmena) => s.ucty.length > 0 && s.ucty.every((u) => jmena.indexOf(u) >= 0);

// ---------------------------------------------------------------- čipy u pole „Označit účty“ / „Zmínit účty“

/**
 * Pole s účty a pod ním čipy skupin. o = { popisek, atribut (data-… pole modulu okna, např. 'data-rd="oznacit" data-pole="oznacit"'),
 * hodnota, popisekAtr? (atribut popisku – plakát mění text popisku sám) }.
 */
export function oznaceniHtml(o) {
  const k = klicPole(o.atribut);
  return '<div class="ig-oznaceni" data-ig-oznaceni="' + k + '"><label><span class="label"' + (o.popisekAtr ? ' ' + o.popisekAtr : '') + '>' + esc(o.popisek) + '</span>' +
    '<input class="field" ' + o.atribut + ' data-ig-oznacit-pole value="' + esc(o.hodnota || '') + '" placeholder="např. @dorost_agro" ' +
      'autocomplete="off" autocapitalize="off" spellcheck="false"></label>' +
    '<div class="ig-cipy" data-ig-cipy>' + cipyHtml(o.hodnota, k) + '</div>' +
    '<p class="ig-cipy__varovani" data-ig-varovani role="status" hidden></p>' +
    '<div data-ig-vyber-misto>' + vyberHtml(k, o.hodnota) + '</div></div>';
}

function pocetHtml(n) {
  return '<span class="ig-cipy__pocet cisla' + (n > MAX_OZNACENI ? ' ig-cipy__pocet--moc' : '') + '" data-ig-pocet>' + n + ' / ' + MAX_OZNACENI + '</span>';
}

function cipyHtml(hodnota, k) {
  const jmena = jmenaZTextu(hodnota);
  if (!umi()) return pocetHtml(jmena.length);
  dotahni();
  const sk = poradi(seznam());
  const otevreno = stavVyberu(k).otevreno;
  return '<button type="button" class="chip ig-cipy__lidi" data-ig-vybrat aria-expanded="' + otevreno + '" aria-pressed="' + otevreno + '">' +
      IKONY.lide + '<span>Vybrat lidi</span></button>' +
    sk.map((s) => '<button type="button" class="chip ig-cip" data-ig-skupina="' + esc(s.id) + '" aria-pressed="' + aktivni(s, jmena) + '">' +
      '<i class="ig-sk-tecka' + barva(s) + '" aria-hidden="true"></i>' + esc(s.nazev) + '<span class="pocet cisla">' + s.ucty.length + '</span></button>').join('') +
    '<button type="button" class="odkaz ig-cipy__sprava" data-ig-skupiny-sprava>' + (sk.length ? 'Upravit skupiny' : IKONY.plus + '<span>Skupina lidí k označení</span>') + '</button>' +
    pocetHtml(jmena.length);
}

/** Stav čipů, počtu a seznamu lidí podle aktuální hodnoty pole (po psaní i po klepnutí) – bez překreslení pole. */
function obnovCipy(box) {
  const pole = box.querySelector('[data-ig-oznacit-pole]');
  if (!pole) return;
  const jmena = jmenaZTextu(pole.value);
  box.querySelectorAll('[data-ig-skupina]').forEach((c) => { const s = najdi(c.dataset.igSkupina); c.setAttribute('aria-pressed', String(!!s && aktivni(s, jmena))); });
  const p = box.querySelector('[data-ig-pocet]');
  if (p) { p.textContent = jmena.length + ' / ' + MAX_OZNACENI; p.classList.toggle('ig-cipy__pocet--moc', jmena.length > MAX_OZNACENI); }
  obnovSeznamLidi(box);
}

// ---------------------------------------------------------------- výběr jednotlivců pod polem (Michal 22. 11.)

const VYBER = {};   // klíč pole → { otevreno, hledat, filtr (id skupiny, '' = všichni), novy: null | { ucet, jmeno, skupiny }, chyba }
const klice = [];   // atributy polí (reel, plakát, příběh) → krátký klíč
function klicPole(atribut) {
  let i = klice.indexOf(atribut);
  if (i < 0) { klice.push(atribut); i = klice.length - 1; }
  return String(i);
}
const stavVyberu = (k) => VYBER[k] || (VYBER[k] = { otevreno: false, hledat: '', filtr: '', novy: null, chyba: '' });
const boxVyberu = (el) => el.closest('[data-ig-oznaceni]');

function vyberHtml(k, hodnota) {
  const v = stavVyberu(k);
  if (!v.otevreno || !umi()) return '';
  return '<div class="ig-vyber" data-ig-vyber>' +
    '<input class="field ig-vyber__hledat" type="search" data-ig-vyber-hledat data-pole="ig-hledat-' + k + '" value="' + esc(v.hledat) + '" ' +
      'placeholder="Jméno nebo @účet" aria-label="Hledat člověka" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search">' +
    '<div class="ig-vyber__filtr" data-ig-vyber-filtry>' + filtryHtml(v) + '</div>' +
    '<div class="ig-vyber__seznam" data-ig-vyber-seznam>' + lidiHtml(v, hodnota) + '</div>' +
    '<div class="ig-vyber__dole" data-ig-vyber-novy>' + novyHtml(k, v) + '</div></div>';
}

function filtryHtml(v) {
  const sk = seznam();
  if (!sk.length) return '';
  const f = v.filtr && najdi(v.filtr) ? v.filtr : '';
  return '<button type="button" class="chip ig-vyber__f" data-ig-vyber-filtr="" aria-pressed="' + !f + '">Všichni</button>' +
    sk.map((s) => '<button type="button" class="chip ig-vyber__f" data-ig-vyber-filtr="' + esc(s.id) + '" aria-pressed="' + (f === s.id) + '">' +
      '<i class="ig-sk-tecka' + barva(s) + '" aria-hidden="true"></i>' + esc(s.nazev) + '</button>').join('');
}

function lidiHtml(v, hodnota) {
  const vybrane = jmenaZTextu(hodnota);
  const vse = lide();
  if (!vse.length) return '<p class="ig-vyber__prazdne">Zatím tu nikdo není – přidej prvního člověka tlačítkem níž.</p>';
  const f = v.filtr && najdi(v.filtr) ? najdi(v.filtr) : null;
  const q = bez(v.hledat.trim().replace(/^@/, ''));
  const ukaz = vse.filter((c) => (!f || f.ucty.indexOf(c.ucet) >= 0) && (!q || bez(c.jmeno).indexOf(q) >= 0 || c.ucet.indexOf(q) >= 0));
  const plno = vybrane.length >= MAX_OZNACENI;
  const duvod = 'Vybráno už ' + MAX_OZNACENI + ' účtů – víc Instagram neoznačí';
  return (ukaz.length
    ? '<ul class="ig-vyber__lide">' + ukaz.map((c) => {
      const ano = vybrane.indexOf(c.ucet) >= 0;
      const sedy = plno && !ano;
      return '<li><button type="button" class="ig-clovek' + (sedy ? ' ig-clovek--plno' : '') + '" data-ig-clovek="' + esc(c.ucet) + '" aria-pressed="' + ano + '"' +
          (sedy ? ' aria-disabled="true" title="' + esc(duvod) + '"' : '') + '>' +
        '<span class="ig-clovek__znak" aria-hidden="true">' + IKONY.fajfka + '</span>' +
        '<span class="ig-clovek__text"><b>' + esc(c.jmeno || '@' + c.ucet) + '</b>' + (c.jmeno ? '<small>@' + esc(c.ucet) + '</small>' : '') + '</span>' +
        '<span class="ig-clovek__skupiny" aria-hidden="true">' + c.skupiny.map((s) => '<i class="ig-sk-tecka' + barva(s) + '" title="' + esc(s.nazev) + '"></i>').join('') + '</span>' +
        '</button></li>';
    }).join('') + '</ul>'
    : '<p class="ig-vyber__prazdne">' + (q ? 'Nikdo neodpovídá „' + esc(v.hledat.trim()) + '“' + (f ? ' ve skupině ' + esc(f.nazev) : '') + '.' : 'Ve skupině ' + esc(f ? f.nazev : '') + ' zatím nikdo není.') + '</p>') +
    (plno ? '<p class="ig-vyber__plno">' + esc(duvod) + '. Další přidáš, až někoho ubereš.</p>' : '');
}

function novyHtml(k, v) {
  const n = v.novy;
  if (!n) {
    return '<button type="button" class="odkaz ig-vyber__pridat" data-ig-novy-otevri>' + IKONY.plus + '<span>Přidat člověka</span></button>' +
      '<button type="button" class="btn btn--ghost btn--sm ig-vyber__hotovo" data-ig-vybrat>Hotovo</button>';
  }
  const sk = seznam();
  return '<div class="ig-novy" data-ig-novy>' +
    '<div class="ig-novy__pole">' +
      '<input class="field" data-ig-novy-ucet data-pole="ig-novy-ucet-' + k + '" value="' + esc(n.ucet) + '" placeholder="@účet na Instagramu" aria-label="Účet na Instagramu" ' +
        'autocomplete="off" autocapitalize="off" spellcheck="false">' +
      '<input class="field" data-ig-novy-jmeno data-pole="ig-novy-jmeno-' + k + '" value="' + esc(n.jmeno) + '" maxlength="' + MAX_JMENO + '" placeholder="Jméno – třeba Pavel Novák" ' +
        'aria-label="Jméno" autocomplete="off"></div>' +
    (sk.length
      ? '<div class="ig-novy__skupiny"><span class="ig-novy__popis">Do skupiny</span>' + sk.map((s) => '<button type="button" class="chip ig-cip" data-ig-novy-skupina="' + esc(s.id) + '" aria-pressed="' +
          (n.skupiny.indexOf(s.id) >= 0) + '"><i class="ig-sk-tecka' + barva(s) + '" aria-hidden="true"></i>' + esc(s.nazev) + '</button>').join('') + '</div>'
      : '<p class="ig-vyber__prazdne">Nejdřív založ skupinu v <button type="button" class="odkaz" data-ig-skupiny-sprava>Upravit skupiny</button>.</p>') +
    '<p class="pruh pruh-varovani ig-sprava__chyba" data-ig-novy-chyba' + (v.chyba ? '' : ' hidden') + '>' + esc(v.chyba) + '</p>' +
    '<div class="ig-novy__akce"><button type="button" class="btn btn--ghost btn--sm" data-ig-novy-zrusit>Zrušit</button>' +
      '<button type="button" class="btn btn--primary btn--sm" data-ig-novy-ulozit' + (sk.length ? '' : ' disabled') + '>' + IKONY.plus + '<span>Přidat a vybrat</span></button></div></div>';
}

/** Seznam lidí a filtry v otevřeném výběru (po psaní, klepnutí, nových datech) – hledání ani rozepsaný člověk se nepřepíšou. */
function obnovSeznamLidi(box) {
  const vy = box.querySelector('[data-ig-vyber]');
  const pole = box.querySelector('[data-ig-oznacit-pole]');
  if (!vy || !pole) return;
  const v = stavVyberu(box.dataset.igOznaceni);
  const s = vy.querySelector('[data-ig-vyber-seznam]');
  const h = lidiHtml(v, pole.value);
  if (s && s.innerHTML !== h) { const top = s.scrollTop; s.innerHTML = h; s.scrollTop = top; }
  const f = vy.querySelector('[data-ig-vyber-filtry]');
  const fh = filtryHtml(v);
  if (f && f.innerHTML !== fh) f.innerHTML = fh;
}

/** Celý výběr znovu (otevřít / zavřít, přepnutí na přidání) – fokus a hodnoty jsou ve stavu. */
function prekresliVyber(box, fokus) {
  const misto = box.querySelector('[data-ig-vyber-misto]');
  const pole = box.querySelector('[data-ig-oznacit-pole]');
  if (!misto || !pole) return;
  const k = box.dataset.igOznaceni;
  misto.innerHTML = vyberHtml(k, pole.value);
  const tl = box.querySelector('.ig-cipy__lidi');
  if (tl) { const o = String(stavVyberu(k).otevreno); tl.setAttribute('aria-expanded', o); tl.setAttribute('aria-pressed', o); }
  const cil = fokus && misto.querySelector(fokus);
  if (cil) cil.focus({ preventScroll: true });
}

function prepniVyber(el) {
  const box = boxVyberu(el);
  if (!box) return;
  const v = stavVyberu(box.dataset.igOznaceni);
  v.otevreno = !v.otevreno;
  if (!v.otevreno) { v.novy = null; v.chyba = ''; }
  // na PC rovnou hledat; na telefonu ne (klávesnice by zakryla seznam)
  prekresliVyber(box, v.otevreno && !window.matchMedia('(pointer: coarse)').matches ? '[data-ig-vyber-hledat]' : '');
  const vy = v.otevreno && box.querySelector('[data-ig-vyber]');
  if (vy && vy.scrollIntoView) vy.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

/** Klepnutí na člověka: jeden účet do pole / z pole (stejná cesta jako čip skupiny – hodnota pole + input). */
function prepniCloveka(el) {
  const box = boxVyberu(el);
  const pole = box && box.querySelector('[data-ig-oznacit-pole]');
  if (!pole) return;
  const u = el.dataset.igClovek;
  const vybrane = jmenaZTextu(pole.value);
  if (vybrane.indexOf(u) >= 0) {
    nastavPole(box, pole, vybrane.filter((x) => x !== u));
    varovani(box, '');
    return;
  }
  if (vybrane.length >= MAX_OZNACENI) {
    varovani(box, 'Vybráno už ' + MAX_OZNACENI + ' účtů – Instagram víc neoznačí na příspěvek ani příběh. Nejdřív někoho uber.');
    return;
  }
  varovani(box, '');
  nastavPole(box, pole, vybrane.concat(u));
}

function nastavPole(box, pole, ucty) {
  pole.value = ucty.map((u) => '@' + u).join(', ');
  pole.dispatchEvent(new Event('input', { bubbles: true })); // modul okna (reely / plakaty / pribehy) si hodnotu vezme
  obnovCipy(box);
}

function otevriNoveho(el) {
  const box = boxVyberu(el);
  if (!box) return;
  const v = stavVyberu(box.dataset.igOznaceni);
  // co bylo v hledání, se předvyplní (platný účet → účet, jinak jméno); skupina z filtru, jinak naposledy použitá
  const q = v.hledat.trim().replace(/^@/, '');
  const sk = (v.filtr && najdi(v.filtr)) || najdi(uloziste.cti(POSLEDNI)) || seznam()[0];
  v.novy = { ucet: q && JMENO.test(q) && !/\s/.test(q) ? q.toLowerCase() : '', jmeno: q && !(JMENO.test(q)) ? q.slice(0, MAX_JMENO) : '', skupiny: sk ? [sk.id] : [] };
  v.chyba = '';
  prekresliVyber(box, v.novy.ucet ? '[data-ig-novy-jmeno]' : '[data-ig-novy-ucet]');
}

function chybaNoveho(box, text) {
  const v = stavVyberu(box.dataset.igOznaceni);
  v.chyba = text || '';
  const p = box.querySelector('[data-ig-novy-chyba]');
  if (p) { p.textContent = v.chyba; p.hidden = !v.chyba; }
}

/** + Přidat člověka → do vybraných skupin (igSkupinaUlozit s jmena, první zápis nese jméno) a hned do pole. */
function ulozNoveho(el) {
  const box = boxVyberu(el);
  if (!box) return;
  const v = stavVyberu(box.dataset.igOznaceni);
  const n = v.novy;
  if (!n) return;
  const ucet = String(n.ucet || '').trim().replace(/^@/, '');
  const jmeno = String(n.jmeno || '').replace(/\s+/g, ' ').trim();
  if (!ucet) { chybaNoveho(box, 'Napiš účet na Instagramu (třeba @pavel_novak).'); return; }
  if (!JMENO.test(ucet)) { chybaNoveho(box, 'Neplatný účet „' + ucet + '“ – jen písmena bez diakritiky, číslice, tečka a podtržítko (nejvýš 30 znaků).'); return; }
  if (jmeno.length > MAX_JMENO) { chybaNoveho(box, 'Jméno je nejvýš ' + MAX_JMENO + ' znaků.'); return; }
  const skupiny = n.skupiny.map(najdi).filter(Boolean);
  if (!skupiny.length) { chybaNoveho(box, 'Vyber aspoň jednu skupinu.'); return; }
  const u = ucet.toLowerCase();
  const plna = skupiny.find((s) => s.ucty.indexOf(u) < 0 && s.ucty.length >= MAX_VE_SKUPINE);
  if (plna) { chybaNoveho(box, 'Ve skupině „' + plna.nazev + '“ je už ' + MAX_VE_SKUPINE + ' účtů – víc nejde.'); return; }
  // optimisticky v zařízení, motor potvrdí (nebo vrátí zpět)
  const noveJmeno = jmeno && jmeno !== jmenoUctu(u) ? jmeno : '';
  const j = Object.assign({}, jmena());
  if (noveJmeno) j[u] = noveJmeno;
  mistne(seznam().map((s) => (skupiny.indexOf(s) >= 0 && s.ucty.indexOf(u) < 0 ? Object.assign({}, s, { ucty: s.ucty.concat(u) }) : s)), j);
  v.novy = null;
  v.chyba = '';
  v.hledat = '';
  prekresliVyber(box, '');
  obnovVse();
  zmeneno();
  // hned vybrat do pole (když je místo)
  const pole = box.querySelector('[data-ig-oznacit-pole]');
  const vybrane = pole ? jmenaZTextu(pole.value) : [];
  if (pole && vybrane.indexOf(u) < 0) {
    if (vybrane.length < MAX_OZNACENI) nastavPole(box, pole, vybrane.concat(u));
    else varovani(box, (jmeno || '@' + u) + ' je uložený, ale do pole se nevejde – vybráno už ' + MAX_OZNACENI + ' účtů.');
  }
  toast((jmeno || '@' + u) + ' přidán do ' + skupiny.map((s) => '„' + s.nazev + '“').join(', '));
  skupiny.forEach((s, i) => {
    const d = { id: s.id, ucty: najdi(s.id) ? najdi(s.id).ucty : s.ucty.concat(u) };
    if (i === 0 && noveJmeno) d.jmena = { [u]: noveJmeno };
    zapis('igSkupinaUlozit', d).catch((e) => { toast(e.message, true); zpetZMotoru(); });
  });
}

// psaní do hledání a do rozepsaného člověka: jen seznam / stav (pole výběru nemají data-rd… – moduly oken je nečtou)
document.addEventListener('input', (e) => {
  const t = e.target;
  if (!t || !t.matches) return;
  const box = t.matches('[data-ig-vyber-hledat], [data-ig-novy-ucet], [data-ig-novy-jmeno]') && boxVyberu(t);
  if (!box) return;
  const v = stavVyberu(box.dataset.igOznaceni);
  if (t.hasAttribute('data-ig-vyber-hledat')) { v.hledat = t.value; obnovSeznamLidi(box); return; }
  if (!v.novy) return;
  if (t.hasAttribute('data-ig-novy-ucet')) v.novy.ucet = t.value; else v.novy.jmeno = t.value;
  if (v.chyba) chybaNoveho(box, '');
});

function varovani(box, text) {
  const v = box.querySelector('[data-ig-varovani]');
  if (!v) { if (text) toast(text, true); return; }
  v.textContent = text || '';
  v.hidden = !text;
}

/** Klepnutí na čip skupiny: všichni členové do pole (bez opakování, nejvýš 20), nebo – když už tam jsou – pryč (kromě těch,
 *  které drží jiná vybraná skupina). */
function prepniSkupinu(cip) {
  const box = cip.closest('[data-ig-oznaceni]');
  const pole = box && box.querySelector('[data-ig-oznacit-pole]');
  const s = najdi(cip.dataset.igSkupina);
  if (!pole || !s) return;
  const jmena = jmenaZTextu(pole.value);
  let nova;
  if (aktivni(s, jmena)) {
    const drzi = [];
    seznam().filter((x) => x.id !== s.id && aktivni(x, jmena)).forEach((x) => x.ucty.forEach((u) => drzi.push(u)));
    nova = jmena.filter((u) => s.ucty.indexOf(u) < 0 || drzi.indexOf(u) >= 0);
    varovani(box, '');
  } else {
    if (!s.ucty.length) { varovani(box, 'Skupina „' + s.nazev + '“ je zatím prázdná – lidi do ní přidáš v Upravit skupiny.'); return; }
    const pridat = s.ucty.filter((u) => jmena.indexOf(u) < 0);
    if (jmena.length + pridat.length > MAX_OZNACENI) {
      varovani(box, 'Se skupinou „' + s.nazev + '“ by to bylo ' + (jmena.length + pridat.length) + ' účtů – Instagram označí nejvýš ' + MAX_OZNACENI +
        ' na příspěvek i příběh. Nic jsem nepřidal, uber ručně nebo použij menší skupinu.');
      return;
    }
    nova = jmena.concat(pridat);
    uloziste.pis(POSLEDNI, s.id);
    varovani(box, '');
  }
  pole.value = nova.map((u) => '@' + u).join(', ');
  pole.dispatchEvent(new Event('input', { bubbles: true })); // modul okna (reely / plakaty / pribehy) si hodnotu vezme
  obnovCipy(box);
}

// psaní do pole účtů: počet a stav čipů hned (varování z klepnutí na skupinu zmizí)
document.addEventListener('input', (e) => {
  const t = e.target;
  if (!t || !t.matches || !t.matches('[data-ig-oznacit-pole]')) return;
  const box = t.closest('[data-ig-oznaceni]');
  if (!box) return;
  if (e.isTrusted) varovani(box, '');
  obnovCipy(box);
});

// ---------------------------------------------------------------- správa skupin (okno Skupiny, Nastavení → Instagram)

/** Obsah správy (vložit do okna nebo do Nastavení) – překresluje se sám (obnovVse), Nastavení i okno ho jen vloží. */
export function spravaHtml() {
  dotahni();
  return '<div class="ig-sprava" data-ig-sprava>' + spravaVnitrek() + '</div>';
}

function spravaVnitrek() {
  const sk = seznam();
  return '<p class="napoveda">Lidé, které na Instagramu často označuješ (hráči, trenéři, soupeři). U „Označit účty“ v reelu, plakátu i příběhu ' +
      'je přidáš klepnutím na skupinu najednou, druhým klepnutím zase uberou. Do skupiny piš @jméno a Enter – víc jmen naráz odděl mezerou ' +
      'nebo čárkou. Jména zůstávají jen na tvém Disku a v zařízení.</p>' +
    '<div class="ig-sprava__novy"><input class="field" data-ig-sk-novy maxlength="' + MAX_NAZEV + '" placeholder="Název nové skupiny – třeba Dorost hráči" ' +
      'aria-label="Název nové skupiny" autocomplete="off"' + (sk.length >= MAX_SKUPIN ? ' disabled' : '') + '>' +
      '<button type="button" class="btn btn--primary btn--sm" data-ig-sk-zalozit' + (sk.length >= MAX_SKUPIN ? ' disabled' : '') + '>' + IKONY.plus + '<span>Vytvořit</span></button></div>' +
    chybaHtml('novy') +
    (sk.length ? '<div class="ig-sprava__seznam">' + sk.map(skupinaHtml).join('') + '</div>'
      : '<p class="ig-sprava__prazdne">Zatím žádná skupina. Napiš název a Vytvořit – pak do ní přidáš lidi.</p>') +
    (sk.length >= MAX_SKUPIN ? '<p class="napoveda">Skupin může být nejvýš ' + MAX_SKUPIN + '.</p>' : '');
}

function chybaHtml(klic) {
  return '<p class="pruh pruh-varovani ig-sprava__chyba" data-ig-sk-chyba="' + esc(klic) + '"' + (chyby[klic] ? '' : ' hidden') + '>' + esc(chyby[klic] || '') + '</p>';
}

function clenoveHtml(s) {
  return s.ucty.length
    ? '<ul class="ig-sk__clenove">' + s.ucty.map((u) => {
      const j = jmenoUctu(u);
      // čip „Jméno · @účet“ (bez jména jen @účet) – klepnutí = upravit jméno
      return '<li class="ig-sk__clen"><button type="button" class="ig-sk__jmeno" data-ig-sk-jmeno="' + esc(u) + '" title="Upravit jméno">' +
          (j ? esc(j) + ' <small>· @' + esc(u) + '</small>' : '@' + esc(u)) + '</button>' +
        '<button type="button" class="ig-sk__odebrat" data-ig-sk-odebrat="' + esc(u) + '" aria-label="Odebrat ' + esc(j || '@' + u) + '">' + IKONY.zavrit + '</button></li>';
    }).join('') + '</ul>'
    : '<p class="ig-sk__prazdne">Zatím nikdo – napiš @účet (a jméno) a Enter.</p>';
}

function hlavaHtml(s) {
  return '<i class="ig-sk-tecka' + barva(s) + '" aria-hidden="true"></i><b class="ig-sk__nazev">' + esc(s.nazev) + '</b>' +
    '<span class="ig-sk__pocet cisla">' + lidi(s.ucty.length) + '</span>';
}

function skupinaHtml(s) {
  const id = esc(s.id);
  return '<section class="ig-sk" data-ig-sk="' + id + '">' +
    '<div class="ig-sk__hlava"><span class="ig-sk__titul" data-ig-sk-titul>' + hlavaHtml(s) + '</span>' +
      '<span class="ig-sk__akce"><button type="button" class="btn btn--ghost btn--sm" data-ig-sk-prejmenovat="' + id + '">' + IKONY.psat + '<span>Přejmenovat</span></button>' +
      '<button type="button" class="btn btn--ghost btn--sm" data-ig-sk-smazat="' + id + '">' + IKONY.smazat + '<span>Smazat</span></button></span></div>' +
    '<div data-ig-sk-clenove>' + clenoveHtml(s) + '</div>' +
    '<div class="ig-sk__pridat"><input class="field" data-ig-sk-pridat="' + id + '" placeholder="@účet" ' +
      'aria-label="Přidat lidi do skupiny ' + esc(s.nazev) + '" autocomplete="off" autocapitalize="off" spellcheck="false">' +
      '<input class="field ig-sk__pridat-jmeno" data-ig-sk-pridat-jmeno="' + id + '" maxlength="' + MAX_JMENO + '" placeholder="Jméno (nepovinné)" ' +
      'aria-label="Jméno k účtu" autocomplete="off">' +
      '<button type="button" class="btn btn--ghost btn--sm" data-ig-sk-pridat-btn="' + id + '">' + IKONY.plus + '<span>Přidat</span></button></div>' +
    chybaHtml(s.id) + '</section>';
}

/** Překreslí správu (okno i Nastavení) a čipy u polí v otevřených oknech. Když se změnili jen členové a názvy (stejné skupiny
 *  ve stejném pořadí), jen po skupinách – pole přidání se nepřepíše (klávesnice v telefonu zůstane); jinak celá správa
 *  a rozepsané hodnoty polí s fokusem se vrátí. */
function obnovVse() {
  const idy = seznam().map((s) => s.id).join();
  document.querySelectorAll('[data-ig-sprava]').forEach((el) => {
    if (Array.from(el.querySelectorAll('[data-ig-sk]')).map((x) => x.dataset.igSk).join() === idy && idy) {
      seznam().forEach((s) => obnovSkupinu(s.id, el));
      return;
    }
    const a = document.activeElement;
    const ve = a && el.contains(a) && a.matches('input') ? (a.dataset.igSkPridat ? '[data-ig-sk-pridat="' + CSS.escape(a.dataset.igSkPridat) + '"]'
      : a.dataset.igSkPridatJmeno ? '[data-ig-sk-pridat-jmeno="' + CSS.escape(a.dataset.igSkPridatJmeno) + '"]' : a.hasAttribute('data-ig-sk-novy') ? '[data-ig-sk-novy]' : '') : '';
    const hodnoty = {};
    const klic = (i) => (i.dataset.igSkPridatJmeno ? 'j:' + i.dataset.igSkPridatJmeno : i.dataset.igSkPridat || 'novy');
    const POLE = '[data-ig-sk-pridat], [data-ig-sk-pridat-jmeno], [data-ig-sk-novy]';
    el.querySelectorAll(POLE).forEach((i) => { hodnoty[klic(i)] = i.value; });
    el.innerHTML = spravaVnitrek();
    el.querySelectorAll(POLE).forEach((i) => { const h = hodnoty[klic(i)]; if (h) i.value = h; });
    const zpet = ve && el.querySelector(ve);
    if (zpet) zpet.focus({ preventScroll: true });
  });
  obnovCipyVOknech();
}

/** Čipy u polí účtů v otevřených oknech (reel, plakát, příběh) podle nových skupin. */
function obnovCipyVOknech() {
  document.querySelectorAll('[data-ig-oznaceni]').forEach((box) => {
    const pole = box.querySelector('[data-ig-oznacit-pole]');
    const c = box.querySelector('[data-ig-cipy]');
    if (pole && c) { const h = cipyHtml(pole.value, box.dataset.igOznaceni); if (c.innerHTML !== h) c.innerHTML = h; }
    obnovSeznamLidi(box);
  });
}

/** Jen jedna skupina ve správě (v kořeni, jinak všude): hlavička, členové a chyba – pole přidání (a klávesnice) zůstane. */
function obnovSkupinu(id, koren) {
  const s = najdi(id);
  (koren || document).querySelectorAll('[data-ig-sk="' + CSS.escape(id) + '"]').forEach((el) => {
    if (!s) return;
    const t = el.querySelector('[data-ig-sk-titul]');
    if (t && t.innerHTML !== hlavaHtml(s)) t.innerHTML = hlavaHtml(s);
    const c = el.querySelector('[data-ig-sk-clenove]');
    if (c && c.innerHTML !== clenoveHtml(s)) c.innerHTML = clenoveHtml(s);
  });
  ukazChybu(id);
  if (!koren) obnovCipyVOknech();
}

function ukazChybu(klic, text) {
  if (text !== undefined) { if (text) chyby[klic] = text; else delete chyby[klic]; }
  document.querySelectorAll('[data-ig-sk-chyba="' + CSS.escape(klic) + '"]').forEach((p) => { p.textContent = chyby[klic] || ''; p.hidden = !chyby[klic]; });
}

/** Okno Skupiny (stránka Reely, „Upravit skupiny“ u pole účtů) – nad oknem reelu, plakátu nebo příběhu, když je otevřené. */
export function otevriSpravu() {
  if (!umi()) return;
  otevriPanel({
    id: 'ig-skupiny', trida: 'panel-okno panel-formular panel-skupiny', titul: 'Skupiny k označení',
    vykresli: spravaHtml,
    paticka: () => '<div class="akce"><button type="button" class="btn btn--primary" data-zavrit-panel>Hotovo</button></div>',
    zavritMimo: true,
    poOtevreni: (el) => {
      // na PC rovnou psát název nové skupiny / prvního člověka; na telefonu nic (klávesnice by vyskočila hned)
      const pole = !window.matchMedia('(pointer: coarse)').matches && el.querySelector(seznam().length ? '[data-ig-sk-pridat]' : '[data-ig-sk-novy]');
      if (pole) pole.focus(); else el.focus({ preventScroll: true });
    }
  });
}

/** Zápis do motoru po sobě. Odpověď motoru platí až po posledním čekajícím zápisu (jinak by při rychlém přidávání jmen
 *  na chvíli zmizelo to, co ještě čeká ve frontě – optimistická změna v zařízení je novější). */
let cekajici = 0;
function zapis(akce, data) {
  cekajici++;
  const vysledek = fronta.then(() => volej(akce, data)).then((v) => {
    if (--cekajici === 0) prijmi(v && v.skupiny, v && v.jmena);
    return v;
  }, (e) => { cekajici--; throw e; });
  fronta = vysledek.catch(() => {});
  return vysledek;
}

/** Optimisticky v zařízení: skupiny (a jména) = nový stav (motor ho potvrdí nebo opraví). */
function mistne(skupiny, jm) {
  const j = jm || jmena();
  if (stav.reely) { stav.reely.skupiny = skupiny; stav.reely.jmena = j; }
  if (stav.plakaty) { stav.plakaty.skupiny = skupiny; stav.plakaty.jmena = j; }
  vlastni = { skupiny, jmena: j, kdy: Date.now() };
}

/** Po chybě zápisu: skupiny znovu z motoru (optimistická změna se vrátí). */
function zpetZMotoru() {
  volej('igSkupiny', { znovu: true }).then((v) => prijmi(v && v.skupiny, v && v.jmena)).catch(() => {});
}

async function zaloz(pole) {
  const nazev = String(pole.value || '').replace(/\s+/g, ' ').trim();
  if (!nazev) { ukazChybu('novy', 'Napiš název skupiny.'); pole.focus(); return; }
  if (nazev.length > MAX_NAZEV) { ukazChybu('novy', 'Název skupiny je nejvýš ' + MAX_NAZEV + ' znaků.'); return; }
  if (seznam().some((s) => s.nazev.toLowerCase() === nazev.toLowerCase())) { ukazChybu('novy', 'Skupina „' + nazev + '“ už je.'); return; }
  ukazChybu('novy', '');
  pole.disabled = true;
  try {
    const v = await zapis('igSkupinaUlozit', { nazev, ucty: [] });
    document.querySelectorAll('[data-ig-sk-novy]').forEach((i) => { i.value = ''; i.disabled = false; });
    toast('Skupina „' + nazev + '“ vytvořená – přidej do ní lidi');
    const nove = v && v.skupina && document.querySelector('[data-ig-sk-pridat="' + CSS.escape(v.skupina.id) + '"]');
    if (nove) { nove.focus(); nove.scrollIntoView({ block: 'nearest' }); }
  } catch (e) {
    document.querySelectorAll('[data-ig-sk-novy]').forEach((i) => { i.disabled = false; });
    ukazChybu('novy', e.message);
  }
}

/** Přidat lidi z pole (jedno i víc jmen oddělených mezerou, čárkou nebo středníkem; @ nevadí). */
function pridej(pole) {
  const id = pole.dataset.igSkPridat;
  const s = najdi(id);
  if (!s) return;
  const casti = String(pole.value || '').split(/[\s,;]+/).map((u) => u.trim().replace(/^@/, '')).filter(Boolean);
  if (!casti.length) { ukazChybu(id, 'Napiš jméno účtu na Instagramu (třeba @dorost_agro).'); return; }
  const spatne = casti.find((u) => !JMENO.test(u));
  if (spatne) { ukazChybu(id, 'Neplatné jméno účtu: „' + spatne + '“ – jen písmena bez diakritiky, číslice, tečka a podtržítko (nejvýš 30 znaků).'); return; }
  // jméno k účtu (nepovinné) – jen k jednomu účtu; u člena, který už ve skupině je, jméno jen přepíše
  const sk = pole.closest('[data-ig-sk]');
  const poleJmena = sk && sk.querySelector('[data-ig-sk-pridat-jmeno]');
  const jmeno = poleJmena ? poleJmena.value.replace(/\s+/g, ' ').trim() : '';
  if (jmeno && casti.length > 1) { ukazChybu(id, 'Jméno jde napsat jen k jednomu účtu – přidej je po jednom.'); return; }
  if (jmeno.length > MAX_JMENO) { ukazChybu(id, 'Jméno je nejvýš ' + MAX_JMENO + ' znaků.'); return; }
  const nova = s.ucty.slice();
  casti.map((u) => u.toLowerCase()).forEach((u) => { if (nova.indexOf(u) < 0) nova.push(u); });
  const u0 = casti[0].toLowerCase();
  const zmenaJmena = jmeno && jmeno !== jmenoUctu(u0) ? { [u0]: jmeno } : null;
  if (nova.length === s.ucty.length && !zmenaJmena) { ukazChybu(id, casti.length > 1 ? 'Všichni už ve skupině jsou.' : '@' + u0 + ' už ve skupině je.'); pole.value = ''; return; }
  if (nova.length > MAX_VE_SKUPINE) { ukazChybu(id, 'Ve skupině může být nejvýš ' + MAX_VE_SKUPINE + ' účtů (teď ' + s.ucty.length + ').'); return; }
  ukazChybu(id, '');
  pole.value = '';
  if (poleJmena) poleJmena.value = '';
  ulozCleny(s, nova, zmenaJmena);
}

function odeber(id, ucet) {
  const s = najdi(id);
  if (!s) return;
  ulozCleny(s, s.ucty.filter((u) => u !== ucet));
}

function ulozCleny(s, ucty, zmenaJmena) {
  mistne(seznam().map((x) => (x.id === s.id ? Object.assign({}, x, { ucty }) : x)), zmenaJmena ? Object.assign({}, jmena(), zmenaJmena) : null);
  if (zmenaJmena) obnovVse(); else obnovSkupinu(s.id); // jméno je vidět i v ostatních skupinách a ve výběru
  zmeneno();
  const d = { id: s.id, ucty };
  if (zmenaJmena) d.jmena = zmenaJmena;
  zapis('igSkupinaUlozit', d).catch((e) => { ukazChybu(s.id, e.message); zpetZMotoru(); });
}

/** Klepnutí na čip člena: upravit jméno u účtu (platí ve všech skupinách); prázdné = beze změny. */
async function prejmenujCloveka(ucet, skupina) {
  const puvodni = jmenoUctu(ucet);
  const jmeno = await okno({ ikona: IKONY.lide, nadpis: puvodni ? 'Upravit jméno' : 'Jméno k účtu', text: '@' + ucet + ' – jméno uvidíš ve skupinách a ve výběru lidí.',
    pole: { popisek: 'Jméno', hodnota: puvodni, placeholder: 'třeba Pavel Novák' }, ano: 'Uložit' });
  if (!jmeno) return;
  const j = jmeno.replace(/\s+/g, ' ').trim();
  if (j === puvodni) return;
  if (j.length > MAX_JMENO) { ukazChybu(skupina, 'Jméno je nejvýš ' + MAX_JMENO + ' znaků.'); return; }
  mistne(seznam(), Object.assign({}, jmena(), { [ucet]: j }));
  obnovVse();
  zmeneno();
  zapis('igJmenaUlozit', { jmena: { [ucet]: j } }).then(() => toast('Uloženo: ' + j + ' · @' + ucet))
    .catch((e) => { ukazChybu(skupina, e.message); toast(e.message, true); zpetZMotoru(); });
}

async function prejmenuj(id) {
  const s = najdi(id);
  if (!s) return;
  const nazev = await okno({ ikona: IKONY.lide, nadpis: 'Přejmenovat skupinu', text: lidi(s.ucty.length) + ' ve skupině – zůstanou.',
    pole: { popisek: 'Název', hodnota: s.nazev, placeholder: 'třeba Dorost hráči' }, ano: 'Uložit' });
  if (!nazev || nazev === s.nazev) return;
  zapis('igSkupinaUlozit', { id, nazev }).then(() => toast('Přejmenováno na „' + nazev + '“')).catch((e) => { ukazChybu(id, e.message); toast(e.message, true); });
}

/** Smazat hned (bez dotazu) s Vrátit v oznámení – Vrátit uloží celou skupinu zpět se stejným id. */
function smaz(id) {
  const s = najdi(id);
  if (!s) return;
  const zaloha = JSON.parse(JSON.stringify(s));
  mistne(seznam().filter((x) => x.id !== id));
  delete chyby[id];
  obnovVse();
  zmeneno();
  zapis('igSkupinaSmazat', { id })
    .then(() => toastAkce('Skupina „' + zaloha.nazev + '“ smazaná', 'Vrátit', () => {
      zapis('igSkupinaUlozit', zaloha).then(() => toast('Skupina „' + zaloha.nazev + '“ je zpět')).catch((e) => toast(e.message, true));
    }))
    .catch((e) => { toast(e.message, true); zpetZMotoru(); });
}

// ---------------------------------------------------------------- ovládání (klepnutí z reely.klikReely, Enter v polích)

export function klikSkupiny(el) {
  if (el.dataset.igSkupina) { prepniSkupinu(el); return true; }
  // výběr jednotlivců pod polem
  if (el.hasAttribute('data-ig-vybrat')) { prepniVyber(el); return true; }
  if (el.dataset.igClovek) { prepniCloveka(el); return true; }
  if (el.hasAttribute('data-ig-vyber-filtr')) {
    const box = boxVyberu(el);
    if (box) { stavVyberu(box.dataset.igOznaceni).filtr = el.dataset.igVyberFiltr; obnovSeznamLidi(box); }
    return true;
  }
  if (el.hasAttribute('data-ig-novy-otevri')) { otevriNoveho(el); return true; }
  if (el.dataset.igNovySkupina) {
    const box = boxVyberu(el);
    const n = box && stavVyberu(box.dataset.igOznaceni).novy;
    if (n) {
      const i = n.skupiny.indexOf(el.dataset.igNovySkupina);
      if (i >= 0) n.skupiny.splice(i, 1); else n.skupiny.push(el.dataset.igNovySkupina);
      el.setAttribute('aria-pressed', String(i < 0));
    }
    return true;
  }
  if (el.hasAttribute('data-ig-novy-zrusit')) {
    const box = boxVyberu(el);
    if (box) { const v = stavVyberu(box.dataset.igOznaceni); v.novy = null; v.chyba = ''; prekresliVyber(box, ''); }
    return true;
  }
  if (el.hasAttribute('data-ig-novy-ulozit')) { ulozNoveho(el); return true; }
  if (el.dataset.igSkJmeno) { const sk = el.closest('[data-ig-sk]'); prejmenujCloveka(el.dataset.igSkJmeno, sk ? sk.dataset.igSk : ''); return true; }
  if (el.hasAttribute('data-ig-skupiny-sprava')) { otevriSpravu(); return true; }
  if (el.hasAttribute('data-ig-sk-zalozit')) {
    const pole = el.closest('[data-ig-sprava]') && el.closest('[data-ig-sprava]').querySelector('[data-ig-sk-novy]');
    if (pole) zaloz(pole);
    return true;
  }
  if (el.dataset.igSkPridatBtn) {
    const pole = el.closest('[data-ig-sk]') && el.closest('[data-ig-sk]').querySelector('[data-ig-sk-pridat]');
    if (pole) pridej(pole);
    return true;
  }
  if (el.dataset.igSkOdebrat) { const sk = el.closest('[data-ig-sk]'); if (sk) odeber(sk.dataset.igSk, el.dataset.igSkOdebrat); return true; }
  if (el.dataset.igSkPrejmenovat) { prejmenuj(el.dataset.igSkPrejmenovat); return true; }
  if (el.dataset.igSkSmazat) { smaz(el.dataset.igSkSmazat); return true; }
  return false;
}

// Enter v poli přidání = Přidat (pole zůstane ve fokusu na další jméno), v poli nové skupiny = Vytvořit
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' || e.isComposing || e.ctrlKey || e.metaKey || e.altKey) return;
  const t = e.target;
  if (!t || !t.matches) return;
  if (t.matches('[data-ig-sk-pridat]')) { e.preventDefault(); pridej(t); } else if (t.matches('[data-ig-sk-novy]')) { e.preventDefault(); zaloz(t); }
  else if (t.matches('[data-ig-sk-pridat-jmeno]')) {
    e.preventDefault();
    const p = t.closest('[data-ig-sk]') && t.closest('[data-ig-sk]').querySelector('[data-ig-sk-pridat]');
    if (p) { pridej(p); p.focus(); }
  } else if (t.matches('[data-ig-novy-ucet], [data-ig-novy-jmeno]')) { e.preventDefault(); ulozNoveho(t); }
  else if (t.matches('[data-ig-vyber-hledat]')) {
    // Enter v hledání: jediný nalezený člověk → vybrat (hledání se vyprázdní na dalšího)
    e.preventDefault();
    const box = boxVyberu(t);
    const lidi = box ? box.querySelectorAll('[data-ig-clovek]') : [];
    if (lidi.length === 1) { prepniCloveka(lidi[0]); t.value = ''; stavVyberu(box.dataset.igOznaceni).hledat = ''; obnovSeznamLidi(box); }
  }
});
