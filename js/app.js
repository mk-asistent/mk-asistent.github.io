// Asistent – start, navigace (postranní panel, horní lišta s hledáním, spodní lišta na telefonu), hlavička,
// hlavní stránka Přehled (čísla, grafy, co čeká; interní klíč „dnes“) a ovládání (klepnutí, klávesy).
// Vzhled: styl „Fixtrack“, skill osobni-vzhled.

import { stav, priZmene, zmeneno, prejdi, umiMotor, staryMotor, hooky, naPc } from './stav.js';
import { jePripojeno, jeDemo, volej } from './api.js';
import { esc, pulnoc, pridejDny, datumDlouhe, iniciala, odstin, tvar, velkePrvni, rozdilDni, uloziste, terminDatum, dm, isoDatum, DNY_KR, kdyKratce,
  prvniRadek, prepisSPolem, platiListek } from './pomocne.js';
import { kostra, chybaHtml, hlavickaKarty, okno, toastAkce, toast } from './ui.js';
import { IKONY, ikonaPocasi } from './ikony.js';
import { zavriPanel, horniPanel, otevriPanel, zavriAPak, jeOtevreny, obnovPanel, elementPanelu } from './panely.js';
import * as schranka from './schranka.js';
import * as posta from './posta.js';
import * as kal from './kalendar.js';
import * as nast from './nastaveni.js';
import * as hledat from './hledat.js';
import * as udalost from './udalost.js';
import * as pocasi from './pocasi.js';
import * as zdravi from './zdravi.js';
import * as fotbal from './fotbal.js';
import * as dochazka from './dochazka.js';
import * as reely from './reely.js';
import * as pribehy from './pribehy.js';
import * as plakaty from './plakaty.js';
import * as auto from './auto.js';
import * as moje from './moje.js';
import * as nabidka from './nabidka.js';
import * as krouzky from './krouzky.js';
import * as bubliny from './bubliny.js';
import { vstupAdresy, klavesaAdresy } from './adresy.js';
import * as ucet from './ucet.js';
import * as pripravenost from './pripravenost.js';

// Hlavní stránka se od 10. 10. jmenuje Přehled (Michal: „hlavní stránku pojmenuj jinak než Dnes“) – klíč „dnes“ zůstal
// (odkazy data-cil, uložená stránka asistent.pohled, snímek, testy); ikona dlaždic, slunce zůstalo znakem aplikace.
const SEKCE = [['dnes', 'Přehled'], ['schranka', 'Schránka'], ['posta', 'Pošta'], ['kalendar', 'Kalendář'], ['zdravi', 'Zdraví'], ['fotbal', 'Fotbal'], ['treninky', 'Tréninky'], ['vzdelavani', 'Vzdělávání'],
  ['reely', 'Reely'], ['plakaty', 'Plakáty'], ['cestaky', 'Cesťáky'], ['auto', 'Auto'], ['knihovna', 'Knihovna'], ['archero', 'Archero']];
const ikonaSekce = (id) => IKONY[id === 'dnes' ? 'prehled' : id];
// sekce, které ukáže jen motor, který je umí (starší verze motoru je schová)
const viditelna = (s) => ['fotbal', 'treninky', 'vzdelavani', 'reely', 'plakaty', 'cestaky', 'auto', 'knihovna'].indexOf(s[0]) < 0 || umiMotor(s[0]);
// Studio (studio/) – samostatná stránka na příběhy, příspěvky a karusely, smí do ní i někdo další; tady je jen odkaz za Plakáty
const umiStudio = () => umiMotor('studioPristupy');
const navrhuStudia = () => (umiStudio() ? stav.studioNavrhu : 0);
// Co se chystá na Instagram, je od 2. 1. 2027 celé ve Studiu (Michal: „chtěl bych to mít vše ve studiu“) → v pásu a v menu je místo Reelů jen
// Studio. Stránka Reely zůstává na plán, dráhy a zápasy: vede na ni Studio (?otevri=reely), Přehled, hledání a oznámení.
const vNabidce = (s) => viditelna(s) && !(s[0] === 'reely' && umiMotor('studioPlan'));
const MAC = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || '');
const TELEFON = window.matchMedia('(max-width: 759px)');
const SIROKA_POSTA = window.matchMedia('(min-width: 1000px)'); // Pošta se seznamem a detailem vedle sebe
const $ = (id) => document.getElementById(id);

// ---------------------------------------------------------------- start

function start() {
  if (performance.mark) performance.mark('asistent-start');
  const otevreno = Date.now(); // co přišlo dřív, oznámení ve Windows neohlásí (ukáže to Co je nového)
  window.asistentBezi = true; // js/start.js: aplikace nastartovala (žádná záchrana) a rozepsaný text hlídá při nové verzi
  window.asistentNovaVerze = (text, popisek, iTak) => toastAkce(text || 'Nová verze aplikace', popisek || 'Načíst teď', () => {
    const proc = window.asistentNactiVerzi(iTak);
    if (proc === 'prace') window.asistentNovaVerze('Nejdřív se musí dokončit nahrávání');
    else if (proc) window.asistentNovaVerze('Zavřelo by to otevřené okno nebo rozepsaný text', 'Načíst i tak', true);
  }, true);
  if (window.asistentCekaVerze) window.asistentNovaVerze(); // přišla dřív, než aplikace nastartovala
  window.asistentMisto = () => ({ kdy: Date.now(), pohled: stav.pohled, posun: Math.round(window.scrollY), archero: stav.pohled === 'archero' && !!archeroModul && archeroModul.zapamatujMisto() });
  $('uvod').hidden = true;
  $('aplikace').hidden = false;
  if (MINI_OKNO) prepniMini(true, true); // okno otevřené rovnou jako mini (zástupce na ikoně, Otevřít mini okno)
  stav.info = uloziste.cti('asistent.info');
  schranka.nactiZUloziste();
  posta.nactiZUloziste();
  kal.nactiZUloziste();
  pocasi.nactiZUloziste();
  zdravi.nactiZUloziste();
  fotbal.nactiZUloziste();
  dochazka.nactiZUloziste();
  reely.nactiZUloziste();
  plakaty.nactiZUloziste();
  auto.nactiZUloziste();
  stav.studioNavrhu = Number((uloziste.cti('asistent.data.studio') || {}).navrhu) || 0;
  // odkaz na kartu nebo rešerši knihovny (#knihovna/<id> – sdílený, znovunačtení) otevře stránku Knihovna, modul pak kartu
  if (/^#knihovna\//.test(location.hash)) stav.pohled = 'knihovna';
  if (/^#archero\//.test(location.hash)) stav.pohled = 'archero'; // stránka tématu v Archeru (#archero/trident)
  if (!SEKCE.some((s) => s[0] === stav.pohled)) stav.pohled = 'dnes';
  const zAdresy = zkratkaZAdresy(); // rychlé akce z ikony aplikace (manifest shortcuts) a klepnutí na oznámení
  kal.pripravGesta($('p-kalendar'));
  priZmene(vykresli);
  // účet Firebase: kopie dat ze serveru (načtou se hned, změny chodí živě) – bez účtu se nic nestahuje
  ucet.spust();
  ucet.naKopie(poNovychKopiich);
  ucet.naSignal(poSignalu);
  ucet.naStav(() => {
    // stav účtu v Nastavení (ne když se zrovna píše do pole – překreslení by ho smazalo)
    const el = elementPanelu('nastaveni');
    if (jeOtevreny('nastaveni') && !(el && el.contains(document.activeElement) && document.activeElement.matches('input, textarea'))) obnovPanel('nastaveni');
  });
  zrusSnimek(); // snímek z js/start.js pryč – ve stejném kroku se vykreslí aplikace (nic neblikne)
  vykresli();
  if (performance.mark) performance.mark('asistent-vykresleno');
  vratMisto();
  obnovVse(false);
  // přednačtení na pozadí po startu a obnova, dokud aplikace běží (js/pripravenost.js) – start na nic z toho nečeká
  pripravenost.spust(oblastiPripravenosti(), { naProbuzeni: () => obnovVse(false), obnovRychle, moduly: () => (umiMotor('knihovna') ? knihovna() : null) });
  if (zAdresy) zAdresy();
  // Asistent na PC: odznak na ikoně a oznámení ve Windows – modul až po startu, když je co dělat (start na něj nečeká)
  if (naPc()) {
    pcStart = otevreno;
    const n = nast.pcNastaveni();
    if (('setAppBadge' in navigator && n.odznak !== 'vypnuto') || n.oznameni) {
      const nacti = () => nactiPc();
      if (window.requestIdleCallback) requestIdleCallback(nacti, { timeout: 3000 }); else setTimeout(nacti, 1500);
    }
    hlidejVelikostOkna();
  }
}

/** Po načtení nové verze zpátky na místo, kde Michal byl (js/start.js). Archero si místo pamatuje samo (js/archero.js). */
function vratMisto() {
  let m = null;
  try { m = JSON.parse(sessionStorage.getItem('asistent.misto')); sessionStorage.removeItem('asistent.misto'); } catch (e) { /* začne nahoře */ }
  if (m && !m.archero && m.posun && m.pohled === stav.pohled && Date.now() - m.kdy < 60e3) requestAnimationFrame(() => window.scrollTo(0, m.posun));
}

// ---------------------------------------------------------------- rychlé akce z ikony, oznámení, mini okno (Asistent na PC)
// Michal 18. 10.: „widget na PC … oznámení na e-maily, rychle se podívat na věci na mém webu“. Pravým na ikonu aplikace
// (manifest shortcuts): ?zkratka=posta | prehled | jidlo, ./#mini = mini okno. Klepnutí na oznámení otevře ?otevri=<cíl>
// (když žádné okno aplikace neběží – sw.js notificationclick), jinak přijde zpráva ze služby (otevriCil níž).

/**
 * Zkratka v adrese → stránka hned (před prvním vykreslením), akce po startu (vrací funkci). Adresa se pak uklidí.
 * Adresu umí otevřít i cizí odkaz → sama o sobě nesmí nic odeslat ani změnit (tip i konverzace čekají na klepnutí).
 */
function zkratkaZAdresy() {
  let q;
  try { q = new URLSearchParams(location.search); } catch (e) { return null; }
  const z = q.get('zkratka'), cil = q.get('otevri');
  // sdílení odkazu do Asistenta (manifest share_target, záložka v prohlížeči) → tip k prověření pro Clauda
  const sdileno = q.get('sdilet') ? { title: q.get('title'), text: q.get('text'), url: q.get('url') } : null;
  if (!z && !cil && !sdileno) return null;
  try { history.replaceState(history.state, '', location.pathname + location.hash); } catch (e) { /* nic */ }
  if (z === 'posta') { stav.pohled = 'posta'; stav.filtrPosty = 'vse'; uloziste.pis('asistent.pohled', 'posta'); }
  if (z === 'prehled') { stav.pohled = 'dnes'; uloziste.pis('asistent.pohled', 'dnes'); }
  // zápis jídla: info z motoru (seznam akcí) může dorazit až po startu – počkat na něj nejvýš 10 s
  if (z === 'jidlo') {
    return () => {
      const konec = Date.now() + 10000;
      const zkus = () => {
        if (umiMotor('pitiJidlo')) zdravi.otevriJidlo();
        else if (!stav.info && Date.now() < konec) setTimeout(zkus, 250);
        else toast('Zápis jídla ukáže nová verze motoru', true);
      };
      zkus();
    };
  }
  if (sdileno) return () => schranka.posliTip(sdileno, true);
  if (cil && cil.startsWith('vlakno:')) {
    return async () => {
      if (await platiListek(cil)) { otevriCil(cil); return; }
      otevriCil('posta');
      toastAkce('Otevřít e-mail z odkazu?', 'Otevřít', () => otevriCil(cil));
    };
  }
  if (cil) return () => otevriCil(cil);
  return null;
}

/**
 * Otevřít věc z oznámení, mini okna nebo plovoucího okna: 'vlakno:<id>', 'jidlo:<id>', 'ig:<typ>:<id>', 'doplnky', 'posta',
 * 'pocasi', 'aplikace' (jen ukázat okno) nebo stránka ('dnes', 'kalendar', 'zdravi', 'fotbal', 'reely'). Samostatné mini okno
 * to pošle hlavnímu (js/mini.js doHlavnihoOkna); hlavní okno přepnuté na mini se vrátí do celé aplikace.
 */
function otevriCil(cil) {
  cil = String(cil || '');
  if (MINI_OKNO && miniRezim && cil !== 'aplikace') { mini((m) => m.doHlavnihoOkna(cil)); return; }
  if (cil === 'aplikace') { try { window.focus(); } catch (e) { /* nic */ } return; }
  const dal = () => {
    if (miniRezim) prepniMini(false);
    const i = cil.indexOf(':');
    const druh = i < 0 ? cil : cil.slice(0, i), id = i < 0 ? '' : cil.slice(i + 1);
    if (druh === 'vlakno' && id) otevriEmail(id);
    else if (druh === 'jidlo') prejdi('zdravi');
    else if (druh === 'doplnky') prejdi('dnes');
    else if (druh === 'pocasi') pocasi.ukazDetail();
    else if (druh === 'ig') {
      const typ = id.split(':')[0], cisloId = id.slice(typ.length + 1);
      if (typ === 'plakat') prejdi('plakaty');
      else { prejdi('reely'); if (typ === 'reel' && cisloId) reely.otevriDetail(cisloId); }
    } else if (druh === 'posta') { stav.filtrPosty = 'vse'; stav.kategoriePosty = 'primarni'; stav.stitekPosty = ''; prejdi('posta'); }
    else if (SEKCE.some((x) => x[0] === druh)) prejdi(druh);
    zmeneno();
    try { window.focus(); } catch (e) { /* nic */ }
  };
  // otevřené okno (Nastavení, psaní) nejdřív zavřít – jinak by se věc otevřela pod ním
  if (horniPanel()) zavriAPak(dal); else dal();
}
hooky.otevriCil = otevriCil;
window.asistentOtevri = otevriCil; // samostatné mini okno otevřené odsud (window.opener)

/** E-mail z oznámení nebo mini okna: hořící jako „hoří“ (Pošta s filtrem Hoří), ostatní v Poště se vším. */
function otevriEmail(id) {
  const m = posta.najdiSouhrn(id);
  if (m && posta.stavZpravy(m) === 'hori') { otevriHorici(id); return; }
  if (SIROKA_POSTA.matches) {
    stav.filtrPosty = 'vse';
    stav.stitekPosty = '';
    stav.kategoriePosty = m && m.aktualizace && umiMotor('postaKategorie') ? 'aktualizace' : 'primarni';
    if (m) ukazUctyHoricich([m]);
    prejdi('posta');
  }
  posta.otevriVlakno(id);
}

// klepnutí na oznámení, když už okno běží (sw.js notificationclick → postMessage)
if (navigator.serviceWorker) {
  navigator.serviceWorker.addEventListener('message', (e) => {
    if (e.data && e.data.typ === 'asistent-oznameni' && jePripojeno()) otevriCil(e.data.cil);
  });
  try { navigator.serviceWorker.startMessages(); } catch (e) { /* zprávy začnou chodit samy po načtení */ }
}
// samostatné mini okno ze zástupce (bez opener) se ptá hlavních oken přes BroadcastChannel (js/mini.js doHlavnihoOkna)
try {
  const kanal = new BroadcastChannel('asistent-okna');
  kanal.onmessage = (e) => {
    if (!e.data || e.data.typ !== 'otevri' || MINI_OKNO || !jePripojeno() || !window.asistentBezi) return;
    otevriCil(e.data.cil);
    kanal.postMessage({ typ: 'otevreno', cil: e.data.cil });
  };
} catch (e) { /* starší prohlížeč – mini okno otevře nové hlavní */ }

// ---- odznak a oznámení (js/pc.js – líně)
let pcModul = null, pcSlib = null, pcStart = 0;
function nactiPc() {
  if (!pcSlib) {
    pcSlib = import('./pc.js').then((m) => { pcModul = m; m.spust({ start: pcStart || Date.now() }); return m; })
      .catch(() => { pcSlib = null; return null; });
  }
  return pcSlib;
}
hooky.nactiPc = nactiPc;

// ---- mini stránka a plovoucí okno (js/mini.js – líně, až při prvním použití)
// MINI_OKNO = tohle okno se otevřelo rovnou jako mini (#mini) – samostatné malé okno. miniRezim = teď ukazuje mini.
const MINI_OKNO = location.hash === '#mini' && naPc();
let miniRezim = false;
let miniModul = null, miniSlib = null;
function mini(fn) {
  if (!miniSlib) {
    miniSlib = import('./mini.js').then((m) => { miniModul = m; zmeneno(); return m; })
      .catch((e) => { miniSlib = null; toast('Mini okno se nenačetlo – zkontroluj připojení', true); throw e; });
  }
  return miniSlib.then((m) => { if (fn) fn(m); return m; });
}
hooky.mini = mini;

/** Mini ↔ celá aplikace v tomhle okně (Ctrl+Shift+A, tlačítko Celá aplikace, Nastavení → Přepnout sem na mini). */
function prepniMini(zap, priStartu) {
  if (zap && !naPc()) return;
  if (!!zap === miniRezim) return;
  if (zap && !priStartu) ulozSnimek(); // snímek celé aplikace pro další otevření (v mini se neukládá ani nemaže)
  miniRezim = !!zap;
  try { history.replaceState(history.state, '', location.pathname + location.search + (miniRezim ? '#mini' : '')); } catch (e) { /* nic */ }
  document.documentElement.classList.toggle('s-mini', miniRezim);
  $('aplikace').hidden = miniRezim;
  $('mini').hidden = !miniRezim;
  if (miniRezim) mini();
  else if (!MINI_OKNO) window.scrollTo(0, 0);
  if (!priStartu) zmeneno();
}
hooky.prepniMini = prepniMini;

// Samostatné mini okno ze zástupce na ikoně se otevře ve velikosti posledního okna aplikace – zmenšit na mini; hlavní okno,
// které by po zavřeném mini zdědilo malou velikost, se vrátí na svou (Chrome pamatuje jednu velikost na aplikaci).
const OKNO = 'asistent.okno';
function hlidejVelikostOkna() {
  if (!nast.nainstalovano()) return;
  try {
    if (MINI_OKNO) { if (window.outerWidth > 520) window.resizeTo(390, 720); return; }
    const v = uloziste.cti(OKNO);
    if (v && window.outerWidth < 600 && v.w >= 600) window.resizeTo(v.w, v.h);
  } catch (e) { /* prohlížeč změnu velikosti nedovolil */ }
  let casovac = 0;
  window.addEventListener('resize', () => {
    clearTimeout(casovac);
    casovac = setTimeout(() => { if (!miniRezim && window.outerWidth >= 600) uloziste.pis(OKNO, { w: window.outerWidth, h: window.outerHeight }); }, 800);
  });
}

// ---------------------------------------------------------------- okamžitý snímek (js/start.js ho ukáže při dalším otevření)
// Michal 9. 10.: „co nejrychlejší práce na stránce“ – při odchodu z aplikace (do pozadí, zavření) a 4 s po posledním
// překreslení se uloží HTML viditelné stránky a lišt. Při dalším otevření ho js/start.js ukáže hned po načtení HTML,
// ještě než se stáhnou a spustí moduly; start() ho pak smaže a vykreslí aplikaci s aktuálními daty. Jen stránky bez
// vložených e-mailů a videí, nejvýš ~600 000 znaků; klíč asistent.data.* = smaže se s uloženými daty i při odpojení.
const SNIMEK = 'asistent.data.snimek';
// Fotbal a Auto od 18. 10. (připravenost: start rovnou na nich byl na telefonu ~0,5 s prázdný); Knihovna ne – její modul se načítá
// až po startu, snímek by blikl prázdnou stránkou; Reely a Plakáty ne (náhledy videí, plakát)
const SNIMEK_STRANKY = ['dnes', 'schranka', 'posta', 'kalendar', 'zdravi', 'fotbal', 'auto'];
let casovacSnimku = 0;

const rozlozeni = () => (TELEFON.matches ? 'telefon' : SIROKY.matches ? 'pc' : 'ipad');
function naplanujSnimek() {
  clearTimeout(casovacSnimku);
  casovacSnimku = setTimeout(ulozSnimek, 4000);
}

function ulozSnimek() {
  clearTimeout(casovacSnimku);
  if (window.asistentBezSnimku || !window.asistentBezi || miniRezim) return; // mini okno snímek celé aplikace nemaže ani nepřepisuje
  if (!jePripojeno() || $('aplikace').hidden || SNIMEK_STRANKY.indexOf(stav.pohled) < 0 || uloziste.cti('asistent.bezSnimku')) {
    uloziste.smaz(SNIMEK);
    return;
  }
  const stranka = $('p-' + stav.pohled).cloneNode(true);
  // odemčené krevní testy (#zd-krev) do snímku nikdy – ležely by v zařízení čitelně, i když jsou v datech zašifrované
  stranka.querySelectorAll('iframe, video, audio, canvas, #posta-detail > *, #zd-krev').forEach((x) => x.remove());
  // otevřená vyjetá karta (js/bubliny.js) je mimo snímek – a zvýrazněná dlaždice, u které je, do něj taky nepatří
  const horni = $('horni').cloneNode(true);
  [horni, stranka].forEach((el) => el.querySelectorAll('[data-karta][aria-expanded]').forEach((x) => { x.removeAttribute('aria-expanded'); x.removeAttribute('aria-controls'); }));
  const hlava = $('hlava').cloneNode(true);
  hlava.querySelectorAll('.aktualizuji').forEach((x) => x.remove()); // „aktualizuji…“ ze snímku ne (při dalším startu by zamrzlo)
  const casti = { rail: $('rail').innerHTML, horni: horni.innerHTML, hlava: hlava.innerHTML, pruhy: $('pruhy').innerHTML,
    lista: $('lista').innerHTML, stranka: stranka.innerHTML };
  const d = new Date();
  const snimek = { den: d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(), kdy: Date.now(), pohled: stav.pohled, rozlozeni: rozlozeni(),
    trida: $('aplikace').className, horniTrida: $('horni').className, styl: document.documentElement.getAttribute('style') || '', casti };
  const delka = Object.keys(casti).reduce((s, k) => s + casti[k].length, 0);
  if (delka > 600000 || !uloziste.pis(SNIMEK, snimek)) uloziste.smaz(SNIMEK);
}

/** Snímek z js/start.js pryč (lišty i stránka) – start() hned potom vykreslí aplikaci. */
function zrusSnimek() {
  if (!document.documentElement.classList.contains('snimek')) return;
  ['rail', 'horni', 'hlava', 'pruhy', 'lista'].forEach((id) => { $(id).innerHTML = ''; });
  document.querySelectorAll('#aplikace [data-pohled]').forEach((el) => { el.innerHTML = ''; });
  document.documentElement.classList.remove('snimek');
  window.asistentSnimek = false;
}

function obnovVse(znovu) {
  stav.naposledy = Date.now();
  // s účtem: poštu, kalendář a reely obnoví server (kopie přijdou živě) – Obnovit pak neposílá motoru deset dotazů
  // naráz (Google pak odpovědi ztrácí); přímo z motoru jen to, co server nechystá (počasí, zdraví, auto)
  const primo = znovu && !ucet.zapnuty();
  schranka.nactiSchranku();
  posta.nactiPostu(primo);
  kal.nactiKalendar(primo);
  const info = nast.nactiInfo();
  // počasí a zdraví server nechystá (jdou z motoru) – při pouhém návratu do aplikace nejvýš jednou za 30 / 15 minut
  if (znovu || stara('asistent.data.pocasi', 30)) pocasi.nactiPocasi(znovu);
  // s účtem se zdraví načte hned po signálu nebo značce změny (zkontrolujZmeny, poSignalu) – jinak jen záloha po 6 h
  if (znovu || stara('asistent.data.zdravi', ucet.zapnuty() ? 360 : 15)) zdravi.nactiZdravi(znovu);
  // první otevření v zařízení: co motor umí, se teprve načítá
  if (umiMotor('zmeny')) zkontrolujZmeny(); else info.then(zkontrolujZmeny);
  fotbal.nactiFotbal();
  reely.nactiReely(primo);
  if (stav.pohled === 'plakaty') plakaty.nactiPlakaty(znovu); // plakát se čte jen na své stránce
  if (znovu || stav.pohled === 'auto') auto.nactiAuto(znovu); // tabulku auta jen na její stránce nebo při Obnovit
  if (stav.pohled === 'knihovna' && knihovnaModul) knihovnaModul.nactiKnihovnu(); // knihovna jen na své stránce (Knihovna níž)
  if (stav.pohled === 'treninky' && treninkyModul) treninkyModul.nactiTreninky(true);
  if (stav.pohled === 'cestaky' && cestakyModul) cestakyModul.nactiCestaky(true);
  if (stav.pohled === 'vzdelavani' && vzdelavaniModul) vzdelavaniModul.nactiVzdelavani(true);
  // Obnovit = i čerstvé kopie na serveru (třeba hned po nasazení motoru); jinak jen když jsou kopie starší
  if (znovu) ucet.obnovNaServeru(true);
  else ucet.obnovStare();
}

// ---------------------------------------------------------------- připravenost (js/pripravenost.js)
// Michal 18. 10.: „ať je to vše vždy ready“. Pomalé oblasti (jen z motoru) se po startu přednačtou v jedné dávce, i když stránka
// není otevřená, a dokud aplikace běží, obnovují se, když zestárnou (meze v minutách; s účtem hlásí změny zdraví, auta
// a knihovny značky – stačí delší meze). Pošta, schránka, kalendář, fotbal a reely mají s účtem kopie na serveru (živě).
let knihovnaPrednactena = false; // v tomhle běhu už přednačtení knihovnu prošlo (modul ji jinak čte až na své stránce)
function oblastiPripravenosti() {
  const sUctem = () => ucet.zapnuty();
  const nacita = (id) => () => !!stav.nacita[id];
  return {
    pocasi: { klic: 'asistent.data.pocasi', davka: true, mez: () => 15, umi: () => umiMotor('pocasi'), nacita: nacita('pocasi'),
      nacti: () => pocasi.nactiPocasi(false), zUloziste: pocasi.nactiZUloziste },
    zdravi: { klic: 'asistent.data.zdravi', davka: true, mez: () => (sUctem() ? 30 : 10), umi: () => umiMotor('zdravi'), nacita: nacita('zdravi'),
      nacti: () => zdravi.nactiZdravi(false), zUloziste: zdravi.nactiZUloziste },
    plakaty: { klic: 'asistent.data.plakaty', davka: true, mez: () => 30, umi: () => umiMotor('plakaty'), nacita: nacita('plakaty'),
      nacti: () => plakaty.nactiPlakaty(false), zUloziste: plakaty.nactiZUloziste },
    dochazka: { klic: 'asistent.data.dochazka', davka: true, mez: () => 360, umi: () => umiMotor('dochazka'), nacita: nacita('dochazka'),
      nacti: () => dochazka.nactiDochazku(false), zUloziste: dochazka.nactiZUloziste },
    // tabulky a detaily zápasů (kopie na serveru je nemá – stránka Fotbal je jinak čte až při otevření)
    fotbal: { klic: '', davka: true, mez: () => 30, umi: () => umiMotor('fotbal'), nacita: nacita('fotbal'),
      stari: () => (fotbal.chybiPlne() ? Infinity : 0), nacti: () => fotbal.prednactiPlne() },
    // modul se načte ze zařízení před dávkou (moduly níž), čtení jde s ostatními
    knihovna: { klic: 'asistent.data.knihovna', davka: true, mez: () => (sUctem() ? 360 : 60), umi: () => umiMotor('knihovna'), nacita: nacita('knihovna'),
      stari: () => (knihovnaPrednactena ? null : Infinity),
      nacti: () => { knihovnaPrednactena = true; return knihovnaModul ? knihovnaModul.prednacti(sUctem() ? 360 : 60, sUctem()) : null; },
      zUloziste: () => { if (knihovnaModul) knihovnaModul.zUloziste(); } },
    // motor auto v dávce neumí (tabulka Google trvá déle) – jde zvlášť po dávce
    auto: { klic: 'asistent.data.auto', davka: false, mez: () => (sUctem() ? 360 : 60), umi: () => umiMotor('auto'), nacita: nacita('auto'),
      nacti: () => auto.prednacti(), zUloziste: auto.zUloziste }
  };
}

/** Bez účtu (pošta, schránka a kalendář nemají kopie ze serveru) obnovit i je – jen ve viditelném okně a nejvýš jednou za 10 min. */
function obnovRychle() {
  if (!ucet.zapnuty() && document.visibilityState === 'visible' && Date.now() - stav.naposledy > 10 * 60e3) obnovVse(false);
}

/** Oblasti otevřené stránky pro „aktualizuji…“: [oblast, načítá se, má data] (js/pripravenost.js aktualizujiHtml). */
function oblastiStranky() {
  const o = (id) => [id, !!stav.nacita[id], !!stav[id]];
  const kalendar = ['kalendar', kal.nacitaSe(), kal.mameData(stav.pohled === 'kalendar' ? stav.kal.vybrany : Date.now())];
  return { dnes: [o('posta'), o('schranka'), o('pocasi'), o('zdravi'), kalendar], schranka: [o('schranka')], posta: [o('posta')], kalendar: [kalendar],
    zdravi: [o('zdravi')], fotbal: [o('fotbal')], reely: [o('reely')], plakaty: [o('plakaty')], auto: [o('auto')], knihovna: [o('knihovna')] }[stav.pohled] || [];
}
const aktualizujiHtml = () => pripravenost.aktualizujiHtml(oblastiStranky);

/** Data v zařízení starší než … minut (nebo žádná)? */
function stara(klic, minut) {
  const v = uloziste.cti(klic);
  return !v || !v.kdy || Date.now() - v.kdy > minut * 60e3;
}

/** Značky změn ze serveru: auto a zdraví se načtou znovu, jen když se k nim od posledního načtení zapisovalo – i mimo
 *  aplikaci (zkratka Zdraví, Claude zapsal diktát „vypil jsem…“). */
function zkontrolujZmeny() {
  const ucetZapnuty = ucet.zapnuty();
  if (!umiMotor('zmeny') || !(ucetZapnuty || umiStudio())) return;
  volej('zmeny').then((z) => {
    // návrhy ze Studia ke schválení – jediná značka, kterou potřebuje i zařízení bez účtu
    const navrhu = Number(z && z.studioNavrhu) || 0;
    if (navrhu !== stav.studioNavrhu) {
      stav.studioNavrhu = navrhu;
      uloziste.pis('asistent.data.studio', { navrhu, kdy: Date.now() });
      zmeneno();
    }
    if (!ucetZapnuty) return;
    // nová verze motoru (nasazení) → nový seznam akcí hned, ne až po hodině nebo po Obnovit
    if (z && z.verze && stav.info && stav.info.verze && z.verze !== stav.info.verze) nast.nactiInfo(true);
    auto.zkontrolujZmenu(z && z.auto);
    zdravi.zkontrolujZmenu(z && z.zdravi);
    if (knihovnaModul) knihovnaModul.zkontrolujZmenu(z && z.knihovna); // Knihovna: jen když je načtená
  }).catch(() => { /* jen zrychlení */ });
}

/** Signál z jiného zařízení (voda, doplňky, váha, tankování…) → načíst hned, ne až za čtvrt hodiny. */
function poSignalu(sig) {
  zdravi.zkontrolujZmenu(sig.zdravi);
  auto.zkontrolujZmenu(sig.auto);
}

/** Server obnovil kopie (každých 10 min, po změně nebo při otevření) → načíst znovu, čeho se to týká (z kopie, hned). */
function poNovychKopiich(idy) {
  const je = (id) => idy.indexOf(id) >= 0;
  if (je('zmeny')) zkontrolujZmeny();
  if (je('posta')) posta.nactiPostu(false);
  if (je('schranka')) schranka.nactiSchranku();
  if (idy.some((id) => id.indexOf('kalendar_') === 0)) kal.nactiKalendar(false, true);
  if (je('info')) nast.nactiInfo();
  if (je('fotbal')) fotbal.nactiFotbal();
  if (je('reely')) reely.nactiReely(false);
  if (je('plakaty') && (stav.plakaty || stav.pohled === 'plakaty')) plakaty.nactiPlakaty(false);
}

// ---------------------------------------------------------------- počty

function pocty() {
  const nep = posta.neprectene();
  return {
    ceka: schranka.naTebe(),
    uClauda: schranka.uClauda(),
    terminy: schranka.terminy(),
    nep,
    hori: posta.pocetStavu('hori'),
    pozornost: posta.kPozornosti(),
    postaDnes: postaNaDnes(),
    dnes: kal.udalostiDne(Date.now())
  };
}

/**
 * Pošta na Dnes samostatně (Michal 9. 10.: „když je vyřízena pošta, tak se nemusí zobrazit – aby bylo jasno, že mám
 * přečteno a vyřízeno, nebo ne“): co chce odpověď (hoří, čeká na tebe, otázka) a ostatní nepřečtené z Primární;
 * nepřečtené Aktualizace (oznámení, účtenky) jen jako počet, ať seznam nezahltí. Obojí prázdné = karta schovaná.
 */
function postaNaDnes() {
  const k = posta.kPozornosti();
  const uz = {};
  k.forEach((m) => { uz[m.id] = true; });
  const zalozky = umiMotor('postaKategorie');
  const nep = posta.neprectene().filter((m) => !uz[m.id]);
  const aktualizace = zalozky ? nep.filter((m) => m.aktualizace) : [];
  const seznam = k.concat(nep.filter((m) => !(zalozky && m.aktualizace)));
  return { seznam, aktualizace, celkem: seznam.length + aktualizace.length };
}

function nacitaSe() { return Object.keys(stav.nacita).some((k) => stav.nacita[k]) || kal.nacitaSe(); }

// Kolečko u Obnovit jen po klepnutí na Obnovit – obnova při otevření a návratu jde potichu na pozadí (data z uložené
// kopie jsou vidět hned a doplní se samy; Michal 9. 10.: „načítání je dlouhé“ = točící se kolečko při každém otevření).
let rucneObnovuje = false;
function tociSe() {
  if (rucneObnovuje && !nacitaSe()) rucneObnovuje = false;
  return rucneObnovuje;
}

// ---------------------------------------------------------------- vykreslení

function vykresli() {
  pocasi.dotahni();
  zdravi.dotahni();
  fotbal.dotahni();
  reely.dotahni();
  auto.dotahni();
  if (pcModul) pcModul.poVykresleni(); // odznak na ikoně, oznámení ve Windows (jen při nových datech)
  if (miniModul) miniModul.poVykresleni(); // plovoucí okno živě
  if (miniRezim) { if (miniModul) miniModul.vykresli($('mini')); return; } // mini stránka místo celé aplikace
  if (stav.pohled === 'kalendar') dochazka.dotahni();
  if (stav.pohled === 'plakaty') plakaty.dotahni();
  if (stav.pohled === 'knihovna' && knihovnaModul) knihovnaModul.dotahni();
  else if (knihovnaModul) knihovnaModul.mimoKnihovnu(); // jiná sekce: podstránka karty zavřená, adresa bez #knihovna/…
  if (stav.pohled !== 'archero' && archeroModul) archeroModul.mimoArchero(); // totéž pro stránku tématu v Archeru
  const p = pocty();
  document.querySelectorAll('[data-pohled]').forEach((el) => { el.hidden = el.dataset.pohled !== stav.pohled; });
  // levý pás: celý jen na Dnes (nebo připnutý), jinde úzký s ikonami – víc místa na práci
  $('aplikace').classList.toggle('rail-uzky', stav.pohled !== 'dnes' && !railPripnuty());
  if (!railUzky()) $('rail').classList.remove('rozbaleny');
  vykresliRail(p);
  vykresliHorni(p);
  vykresliHlavu(p);
  vykresliPruhy();
  vykresliListu(p);
  const el = $('p-' + stav.pohled);
  sFokusem(() => vykresliStranku(el, p));
  bubliny.obnovKartu(); // otevřená vyjetá karta: čerstvý obsah, vyměněná dlaždice, jiná stránka = zavřít
  zkontrolujNovinky(p);
  naplanujSnimek();
}

function vykresliStranku(el, p) {
  if (stav.pohled === 'dnes') vykresliDnes(el, p);
  else if (stav.pohled === 'schranka') schranka.vykresliSchranku(el);
  else if (stav.pohled === 'posta') posta.vykresliPostu(el);
  else if (stav.pohled === 'zdravi') zdravi.vykresliZdravi(el);
  else if (stav.pohled === 'fotbal') fotbal.vykresliFotbal(el);
  else if (stav.pohled === 'reely') reely.vykresliReely(el);
  else if (stav.pohled === 'plakaty') plakaty.vykresliPlakaty(el);
  else if (stav.pohled === 'auto') auto.vykresliAuto(el);
  else if (stav.pohled === 'knihovna') vykresliKnihovnu(el);
  else if (stav.pohled === 'treninky') vykresliTreninky(el);
  else if (stav.pohled === 'cestaky') vykresliCestaky(el);
  else if (stav.pohled === 'vzdelavani') vykresliVzdelavani(el);
  else if (stav.pohled === 'archero') vykresliArchero(el);
  else kal.vykresliKalendar(el);
}

// ---------------------------------------------------------------- Co je nového (okno při otevření, vzor CaseDraft)

let novinkyUkazany = false;
/** Po čerstvém načtení ukáže, co přibylo od posledního otevření: hoří, nová pošta pro tebe, odpovědi Clauda, úkoly na dnes.
 *  Při prvním spuštění jen zapamatuje čas (nic neukazuje). */
function zkontrolujNovinky(p) {
  const cerstve = (data) => data && data.ted >= stav.naposledy - 60000;
  if (novinkyUkazany || jeDemo() || !cerstve(stav.posta) || !cerstve(stav.schranka) || horniPanel() || MINI_OKNO) return;
  novinkyUkazany = true;
  const videno = uloziste.cti('asistent.videno');
  uloziste.pis('asistent.videno', Date.now());
  if (!videno) return;
  const zpravy = posta.vsechnyZpravy();
  const hori = zpravy.filter((m) => posta.stavZpravy(m) === 'hori' && m.kdy > videno).length;
  const nove = zpravy.filter((m) => m.neprectena && m.kdy > videno && ['ceka', 'otazka'].indexOf(posta.stavZpravy(m)) >= 0).length;
  const odpovedi = schranka.odpovedi(7, videno).length;
  const prvniDnes = videno < pulnoc(Date.now());
  const radky = [];
  const vystrahy = pocasi.noveVystrahy();
  vystrahy.forEach((v) => radky.push([v.reka ? IKONY.kapka : IKONY.pozor, pocasi.nazevVystrahy(v), pocasi.kdyPlati(v)]));
  if (hori) radky.push([IKONY.ohen, 'Hoří v poště', hori]);
  if (nove) radky.push([IKONY.posta, 'Nová pošta, která na tebe čeká', nove]);
  if (odpovedi) radky.push([IKONY.claude, 'Claude odpověděl', odpovedi]);
  fotbal.noveVysledky(videno).slice(0, 3).forEach((v) => radky.push([IKONY.zapas, v.text, { V: 'výhra', R: 'remíza', P: 'prohra' }[v.vrp] || '']));
  if (prvniDnes && p.terminy.poTerminu) radky.push([IKONY.pozor, 'Úkoly po termínu', p.terminy.poTerminu]);
  if (prvniDnes && p.terminy.dnes) radky.push([IKONY.schranka, 'Úkoly na dnes', p.terminy.dnes]);
  if (!radky.length) return;
  okno({ ikona: hori ? IKONY.ohen : vystrahy.length ? IKONY.pozor : IKONY.fajfka, ton: hori || vystrahy.length ? 'pozor' : 'ok', nadpis: 'Co je nového',
    text: 'Od posledního otevření (' + kdyKratce(videno) + ')', radky: radky.map((r) => [r[0], r[1], String(r[2])]), ano: 'Ukázat', ne: 'Zavřít' })
    .then((ano) => {
      if (!ano) return;
      const h = horici();
      // hoří jeden e-mail → rovnou on (Michal 10. 10.); víc → Pošta jen s hořícími
      if (hori && h.length === 1) otevriHorici(h[0].id);
      else if (hori || nove) { stav.filtrPosty = hori ? 'hori' : 'vse'; stav.kategoriePosty = 'primarni'; stav.stitekPosty = ''; if (hori) ukazUctyHoricich(h); prejdi('posta'); } else prejdi('dnes');
      if (vystrahy.length && !hori && !nove) pocasi.ukazDetail();
      zmeneno();
    });
}

function odznakSekce(sekce, p) {
  return { schranka: p.ceka.length, posta: p.nep.length, reely: reely.kVyveseni().length }[sekce] || 0;
}

// ---------------------------------------------------------------- levý pás
// Michal 9. 10.: „když se rozkliknu do jednotlivých stránek, třeba pošty, tak se ten levý pás zmenší a jsou zobrazeny
// jenom ikony, a když na to najedu nebo rozkliknu nějaké tlačítko, tak se mi to rozbalí – získám větší pracovní prostor“.
// Na Přehledu celý, jinde úzký (ikony s počty v odznacích). Najetí myší (s krátkou prodlevou) nebo fokus klávesnicí ho
// rozbalí PŘES obsah – sloupec mřížky zůstane úzký, stránka neposkočí; výběr sekce ho zase sbalí (znovu se rozbalí až po
// novém najetí). „Připnout“ nechá pás celý na všech stránkách (asistent.rail). iPad (760–1179 px) má pás úzký vždy
// (CSS) a rozbalí se stejně; připnutí až od 1180 px. Vzhled: app.css, oddíl postranní panel.
// Michal 10. 10.: „když si rozjedu ten pás, tak se drobně posune dolů … ať jsou ty ikony stejné“ – logo a ikony mají ve
// všech podobách (úzký, rozbalený, celý na Přehledu) stejné místo: pevné výšky řádků, žádné nadpisy sekcí, bez title
// (popisky ukáže rozbalení).
const RAIL_PRIPNUTY = 'asistent.rail';
const SIROKY = window.matchMedia('(min-width: 1180px)');
const IKONA_PRIPNOUT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<path d="M9.5 3.5h5l-.8 5.2 3.3 3.3v2h-10v-2l3.3-3.3z"/><path d="M12 14v6.5"/></svg>';
const railPripnuty = () => uloziste.cti(RAIL_PRIPNUTY) === 'pripnuty';
/** Je pás teď úzký (iPad, nebo stránka mimo Dnes bez připnutí)? Jen takový se rozbaluje přes obsah. */
const railUzky = () => !SIROKY.matches || $('aplikace').classList.contains('rail-uzky');
let railCasovac = 0, railHtml = '';

function rozbalRail() {
  if (railUzky()) $('rail').classList.add('rozbaleny');
}
function sbalRail() {
  clearTimeout(railCasovac);
  $('rail').classList.remove('rozbaleny');
}
function prepniPripnuti() {
  if (railPripnuty()) uloziste.smaz(RAIL_PRIPNUTY); else uloziste.pis(RAIL_PRIPNUTY, 'pripnuty');
  sbalRail();
  zmeneno();
}
(function hlidejRail() {
  const r = $('rail');
  // jen myš (i trackpad iPadu); dotyk klepnutím rovnou vybírá sekci. Myš, která po výběru sekce zůstala nad pásem,
  // nové pointerenter nevyvolá – pás zůstane sbalený, dokud z něj neodjede a nevrátí se.
  r.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'mouse' || !railUzky()) return;
    clearTimeout(railCasovac);
    railCasovac = setTimeout(rozbalRail, 140);
  });
  r.addEventListener('pointerleave', sbalRail);
  // klávesnice (Tab): rozbalit jen při viditelném fokusu – klepnutí myší tlačítko taky fokusuje, ale bez :focus-visible
  r.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) rozbalRail(); });
  r.addEventListener('focusout', (e) => { if (!r.contains(e.relatedTarget)) sbalRail(); });
  r.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !r.classList.contains('rozbaleny')) return;
    e.stopPropagation();
    sbalRail();
    if (r.contains(document.activeElement)) document.activeElement.blur();
  });
})();

/** Postranní panel: logo (+ připnout), sekce s počty, Nastavení, kdo je připojený. Úzký = jen ikony (CSS). */
function vykresliRail(p) {
  const ucet = (stav.info && stav.info.ucet) || (jeDemo() ? 'ukázka' : '');
  const pripojeni = jeDemo() ? ['ukazka', 'ukázková data'] : navigator.onLine === false ? ['offline', 'offline']
    : stav.chyby.info ? ['offline', 'nepřipojeno – viz Nastavení'] : stav.info ? ['', 'připojeno'] : ['ukazka', 'připojuji…'];
  const tl = (atr, nazev, ikona, n, aktivni) => '<button type="button" class="rail__btn" ' + atr + ' aria-label="' + nazev +
    (n ? ', ' + n : '') + '"' + (aktivni ? ' aria-current="page"' : '') + '>' + ikona + '<span>' + nazev + '</span>' +
    (n ? '<span class="pocet cisla">' + n + '</span>' : '') + '</button>';
  const pripnuty = railPripnuty();
  const pripnout = stav.pohled === 'dnes' ? '' : '<button type="button" class="rail__pripnout" data-rail-pripnout aria-pressed="' + pripnuty + '" title="' +
    (pripnuty ? 'Odepnout – mimo Přehled zase jen ikony' : 'Připnout rozbalený panel') + '" aria-label="' + (pripnuty ? 'Odepnout panel' : 'Připnout rozbalený panel') + '">' +
    IKONA_PRIPNOUT + '</button>';
  const html =
    '<div class="rail__hlava"><button type="button" class="rail__logo" data-cil="dnes" aria-label="Asistent – Přehled, hlavní stránka">' +
      '<span class="znak">' + IKONY.dnes + '</span><div><b>Asistent</b><small>osobní přehled</small></div></button>' + pripnout + '</div>' +
    SEKCE.filter(vNabidce).map((s) => tl('data-cil="' + s[0] + '"', s[1], ikonaSekce(s[0]), odznakSekce(s[0], p), stav.pohled === s[0]) +
      (s[0] === 'plakaty' && umiStudio() ? tl('data-studio', 'Studio', IKONY.studio, navrhuStudia(), false) : '')).join('') +
    '<div class="rail__spodek">' +
      // mini přehled (jen PC – Asistent na PC, js/mini.js): stejné okno přepne na malý přehled, Ctrl+Shift+A zpět
      (naPc() ? tl('data-mini-sem', 'Mini přehled', IKONA_MINI, 0, false) : '') +
      tl('data-otevri-nastaveni', 'Nastavení', IKONY.nastaveni, 0, false) +
      '<div class="rail__ja">' +
        '<span class="avatar" style="--h:' + odstin(ucet || 'A') + '">' + esc(iniciala(String(ucet || 'A').split('@')[0].replace(/[._\d]+/g, ' '))) + '</span>' +
        '<div><b>' + esc(ucet || 'Asistent') + '</b><small><i class="' + pripojeni[0] + '"></i>' + pripojeni[1] + '</small></div></div>' +
    '</div>';
  // jen při změně – překreslení by vzalo fokus tlačítku, na kterém zrovna stojí klávesnice
  if (html !== railHtml) { $('rail').innerHTML = html; railHtml = html; }
}

/** Hlavní akce sekce (vpravo nahoře): poznámka, nový e-mail, přidat kalendář. */
function hlavniAkce() {
  if (stav.pohled === 'posta') return '<button type="button" class="btn btn--primary" data-psat="novy">' + IKONY.psat + '<span>Nový e-mail</span></button>';
  if (stav.pohled === 'kalendar') return '<button type="button" class="btn btn--primary" data-nova-udalost>' + IKONY.plus + '<span>Nová událost</span></button>';
  if (stav.pohled === 'knihovna' && umiMotor('knihovnaPridat')) return '<button type="button" class="btn btn--primary" data-kn-pridat>' + IKONY.plus + '<span>Přidat do knihovny</span></button>';
  // na Dnes se na užší liště zmenší na „+“ (popisek nese title a aria-label)
  return '<button type="button" class="btn btn--primary" data-nova-poznamka title="Poznámka pro Clauda" aria-label="Poznámka pro Clauda">' + IKONY.plus +
    '<span>Poznámka pro Clauda</span></button>';
}

/** Horní lišta (iPad, PC): hledání vlevo, obnovit a hlavní akce vpravo; na Dnes mezi nimi malé přehledové dlaždice. */
let horniHtml = '';
// mini přehled (PC, levý pás): malé okno s kartami
const IKONA_MINI = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<rect x="6.5" y="3" width="11" height="18" rx="2.5"/><path d="M9.5 7.5h5M9.5 11h5M9.5 14.5h3"/></svg>';
function vykresliHorni(p) {
  const dnes = stav.pohled === 'dnes' && !TELEFON.matches;
  const html = '<button type="button" class="hledat-tl" data-hledat aria-label="Hledat v poště, schránce a kalendáři">' + IKONY.hledat +
    '<span class="hledat-tl__text">Hledat v poště, schránce a kalendáři…</span>' + (dnes ? '<span class="hledat-tl__kratce">Hledat</span>' : '') +
    '<kbd>' + (MAC ? '⌘ K' : 'Ctrl K') + '</kbd></button>' +
    (dnes ? dlazdiceHorniHtml(p) : '') +
    '<div class="horni__akce"><button type="button" class="btn btn--ikona' + (tociSe() ? ' toci' : '') + '" data-obnovit aria-label="Obnovit" title="Obnovit">' +
    IKONY.obnovit + '</button>' + hlavniAkce() + '</div>';
  const el = $('horni');
  el.classList.toggle('horni--dnes', dnes);
  // jen při změně (vykresluje se při každém načtení dat) – fokus klávesnice na dlaždici nezmizí
  if (html !== horniHtml) { el.innerHTML = html; horniHtml = html; }
}

function vykresliHlavu(p) {
  const titul = SEKCE.find((s) => s[0] === stav.pohled)[1];
  // titulek okna (záložka prohlížeče, přepínání oken): „Přehled · Asistent“
  const nazevOkna = (stav.pohled === 'knihovna' && knihovnaModul && knihovnaModul.titulek()) || (stav.pohled === 'archero' && archeroModul && archeroModul.titulek()) || titul; // podstránka: „Oppenheimer · Knihovna“
  if (document.title !== nazevOkna + ' · Asistent') document.title = nazevOkna + ' · Asistent';
  let pod = '';
  if (stav.pohled === 'dnes') {
    pod = esc(velkePrvni(datumDlouhe(Date.now())));
    // sedí s kartami pod tím: „Vyžaduje pozornost · n“ (schránka, auto) a „Pošta · m“ (když je pošta vyřízená, karta není)
    if (stav.schranka && stav.posta) {
      const n = pozornost(p).length;
      const m = p.postaDnes.celkem;
      const casti = [n ? n + ' ' + tvar(n, 'věc čeká', 'věci čekají', 'věcí čeká') + ' na tebe' : '',
        m ? m + ' ' + tvar(m, 'e-mail', 'e-maily', 'e-mailů') + ' k vyřízení' : n ? 'pošta vyřízená' : ''].filter(Boolean);
      pod += ' · ' + (casti.join(' · ') || 'nic na tebe nečeká');
    }
  } else if (stav.pohled === 'schranka') {
    pod = stav.schranka ? p.ceka.length + ' čeká na tebe · ' + p.uClauda.length + ' u Clauda' +
      (stav.schranka.zpracovano ? ' · Claude naposledy ' + esc(kdyKratce(stav.schranka.zpracovano)) : '') : 'Načítám…';
  } else if (stav.pohled === 'posta') {
    pod = stav.posta ? p.pozornost.length + ' ' + tvar(p.pozornost.length, 'konverzace čeká', 'konverzace čekají', 'konverzací čeká') + ' na tebe' +
      (p.hori ? ' · ' + p.hori + ' hoří' : '') + ' · ' + (posta.maPracovni() ? 'osobní a pracovní' : 'osobní Gmail') : 'Načítám…';
  } else if (stav.pohled === 'fotbal') {
    const f = stav.fotbal && stav.fotbal.data;
    pod = f ? esc(f.klub || '') + ' · zápasy, tabulky, střelci' : 'Zápasy z fotbal.cz';
  } else if (stav.pohled === 'reely') {
    pod = reely.podnadpis();
  } else if (stav.pohled === 'plakaty') {
    pod = plakaty.podnadpis();
  } else if (stav.pohled === 'auto') {
    pod = esc(auto.podnadpis());
  } else if (stav.pohled === 'knihovna') {
    pod = esc(knihovnaModul ? knihovnaModul.podnadpis() : 'Filmy, seriály, knihy a rešerše');
  } else if (stav.pohled === 'treninky') {
    pod = esc(treninkyModul ? treninkyModul.podnadpis() : 'Studnice cviků z reelů');
  } else if (stav.pohled === 'cestaky') {
    pod = esc(cestakyModul ? cestakyModul.podnadpis() : 'Cestovné na venkovní zápasy');
  } else if (stav.pohled === 'vzdelavani') {
    pod = esc(vzdelavaniModul ? vzdelavaniModul.podnadpis() : 'Trenérské kurzy přehledově');
  } else if (stav.pohled === 'archero') {
    pod = esc(archeroModul ? archeroModul.podnadpis() : 'Herní účet přehledově');
  } else if (stav.pohled === 'zdravi') {
    const z = stav.zdravi;
    pod = 'WHOOP a Apple Watch' + (z && z.whoop && z.whoop.sync && z.whoop.sync.kdy ? ' · aktualizováno ' + esc(kdyKratce(z.whoop.sync.kdy)) : '');
  } else {
    pod = esc(kal.nadpisObdobi());
  }
  // telefon (vzor PriorAuth): nahoře kdo jsem + ikony, nadpis u Přehledu je pozdrav
  const ucet = (stav.info && stav.info.ucet) || '';
  const jmeno = uloziste.cti('asistent.jmeno') || ucet.split('@')[0] || 'Asistent';
  const osloveni = uloziste.cti('asistent.osloveni');
  const nadpis = stav.pohled === 'dnes' && TELEFON.matches ? pozdrav() + (osloveni ? ', ' + osloveni : '') : titul;
  nastavHtml($('hlava'),
    '<div class="hlava-ja jen-telefon">' +
      '<button type="button" class="ja" data-menu aria-label="Menu – všechny sekce a Nastavení">' +
        '<span class="avatar" style="--h:' + odstin(jmeno) + '">' + esc(iniciala(jmeno.replace(/[._\d]+/g, ' '))) + '</span>' +
        '<span><small>Asistent · menu</small><b>' + esc(jmeno) + '</b></span>' + IKONY.menu + '</button>' +
      '<div class="hlava-akce">' +
        (umiMotor('zdravi') && stav.pohled !== 'zdravi' ? '<button type="button" class="btn btn--ikona" data-cil="zdravi" aria-label="Zdraví">' + IKONY.srdce + '</button>' : '') +
        '<button type="button" class="btn btn--ikona" data-hledat aria-label="Hledat">' + IKONY.hledat + '</button>' +
        '<button type="button" class="btn btn--ikona' + (tociSe() ? ' toci' : '') + '" data-obnovit aria-label="Obnovit">' + IKONY.obnovit + '</button>' +
      '</div></div>' +
    '<div class="hlava-radek"><div class="hlava-titul"><h1>' + (stav.pohled !== 'dnes' ? '<span class="hlava-ikona" data-oblast="' +
      (stav.pohled === 'reely' ? 'fotbal' : stav.pohled) + '">' + IKONY[stav.pohled] + '</span>' : '') + esc(nadpis) + '</h1>' + (pod ? '<p>' + pod + '</p>' : '') + '</div>' +
      aktualizujiHtml() + '</div>');
}

function pozdrav() {
  const h = new Date().getHours();
  return h < 4 ? 'Dobrou noc' : h < 10 ? 'Dobré ráno' : h < 18 ? 'Dobrý den' : 'Dobrý večer';
}

function vykresliPruhy() {
  const pruhy = [];
  if (jeDemo()) pruhy.push('<p class="pruh pruh-ukazka">Ukázková data – skutečná se ukážou po připojení motoru v Nastavení.</p>');
  if (navigator.onLine === false) pruhy.push('<p class="pruh pruh-offline">Jsi offline – ukazuju naposledy uložená data.</p>');
  // motor nejde připojit (špatná adresa, klíč, nasazení) – říct to nahoře, ne jen nechat prázdné karty
  else if (!jeDemo() && stav.chyby.info && stav.chyby.info.kod !== 'sit') {
    pruhy.push('<p class="pruh pruh-varovani spread"><span>Motor není připojený: ' + esc(stav.chyby.info.message) + '</span>' +
      '<button type="button" class="btn btn--ghost btn--sm" data-otevri-nastaveni="pripojeni">Nastavení připojení</button></p>');
  }
  nastavHtml($('pruhy'), pruhy.join(''));
}

/** Spodní lišta na telefonu: plovoucí černá pilulka, aktivní sekce limetková s popiskem, uprostřed „+“. */
function vykresliListu(p) {
  const tl = (s) => {
    const n = odznakSekce(s[0], p);
    return '<button type="button" class="lista__btn" data-cil="' + s[0] + '" aria-label="' + s[1] + (n ? ', ' + n : '') + '"' +
      (stav.pohled === s[0] ? ' aria-current="page"' : '') + '>' + ikonaSekce(s[0]) + '<span>' + s[1] + '</span>' +
      (n ? '<span class="odznak cisla">' + n + '</span>' : '') + '</button>';
  };
  nastavHtml($('lista'), tl(SEKCE[0]) + tl(SEKCE[1]) +
    '<button type="button" class="lista__plus" data-rychle aria-label="Přidat – poznámku, e-mail, událost nebo zápas">' + IKONY.plus + '</button>' +
    tl(SEKCE[2]) + tl(SEKCE[3]));
}

/** Menu na telefonu (klepnutí na jméno nahoře): pás zleva se všemi sekcemi – i Zdraví, Fotbal, Reely a Plakáty, které se
 *  do spodní lišty nevejdou – a dole Nastavení a kdo je připojený. */
function otevriMenu() {
  otevriPanel({ id: 'menu', trida: 'panel-menu', titul: 'Asistent', vykresli: menuHtml });
}

function menuHtml() {
  const p = pocty();
  const ucet = (stav.info && stav.info.ucet) || (jeDemo() ? 'ukázka' : '');
  return '<nav class="menu" aria-label="Sekce">' + SEKCE.filter(vNabidce).map((s) => {
    const n = odznakSekce(s[0], p);
    const tl = (atr, ikona, nazev, pocet) => '<button type="button" class="menu__btn" ' + atr + '>' + ikona + '<span>' + nazev + '</span>' +
      (pocet ? '<span class="pocet cisla">' + pocet + '</span>' : '') + '</button>';
    return tl('data-menu-cil="' + s[0] + '"' + (stav.pohled === s[0] ? ' aria-current="page"' : ''), ikonaSekce(s[0]), s[1], n) +
      (s[0] === 'plakaty' && umiStudio() ? tl('data-studio', IKONY.studio, 'Studio', navrhuStudia()) : '');
  }).join('') + '</nav>' +
    '<div class="menu__spodek"><button type="button" class="menu__btn" data-menu-nastaveni>' + IKONY.nastaveni + '<span>Nastavení</span></button>' +
    (ucet ? '<p class="menu__ucet"><span class="avatar" style="--h:' + odstin(ucet) + '">' + esc(iniciala(String(ucet).split('@')[0].replace(/[._\d]+/g, ' '))) + '</span>' +
      '<span><b>' + esc(ucet) + '</b><small>' + (jeDemo() ? 'ukázková data' : stav.chyby.info ? 'motor nepřipojený' : 'připojeno · motor ' + esc((stav.info && stav.info.verze) || '')) + '</small></span></p>' : '') +
    '</div>';
}

/** „+“ v liště: list zespodu s tím, co jde rychle přidat. */
function otevriRychle() {
  const volba = (akce, ikona, barva, nazev, popis) => '<button type="button" data-rychle-akce="' + akce + '"><i class="kruh kruh--' + barva + '">' + ikona + '</i>' +
    '<b>' + nazev + '</b><small>' + popis + '</small></button>';
  otevriPanel({
    id: 'rychle', trida: 'panel-okno panel-rychle', titul: 'Přidat',
    vykresli: () => '<div class="rychle">' +
      volba('poznamka', IKONY.claude, 'fialova', 'Poznámka pro Clauda', 'otázka, úkol, nápad') +
      (moje.umiMoje() ? volba('moje', moje.IKONA, 'moje', 'Moje poznámka', 'jen pro mě, na později – Claude ji nečte') : '') +
      volba('email', IKONY.psat, 'zluta', 'Nový e-mail', 'z osobní nebo pracovní adresy') +
      volba('udalost', IKONY.kalendar, 'zelena', 'Událost', 'do kalendáře, i s pozvánkami') +
      volba('zapas', IKONY.zapas, 'limetka', 'Zápas', 'tým, soupeř, výkop, sraz') +
      (umiMotor('knihovnaPridat') ? volba('knihovna', IKONY.knihovna, 'knihovna', 'Do knihovny', 'film, seriál, kniha nebo otázka – přehled připraví Claude') : '') +
      (umiMotor('pitiJidlo') ? volba('jidlo', IKONY.jidlo, 'zdravi', 'Jídlo', 'napiš, co jsi měl – bílkoviny spočítám') : '') +
      (umiMotor('vaha') ? volba('vaha', IKONY.vaha, 'oranz', 'Váha', 'kg – zapíše se i s časem') : '') +
      (umiMotor('autoZapsat') ? volba('tankovani', IKONY.palivo, 'auto', 'Tankování', 'částka, cena za litr, km – do tabulky auta') : '') +
      (umiMotor('autoZapsat') ? volba('myti', IKONY.kapka, 'auto', 'Mytí auta', 'výdaj za myčku – částka jako minule, stačí Zapsat') : '') +
      // příběh na Instagram z fotky z telefonu (js/pribehy.js) – fotku vybere až v okně příběhu
      (pribehy.umi() ? volba('pribeh', IKONY.instagram, 'fialova', 'Příběh z fotky', 'na Instagram klubu, i se zmínkami účtů') : '') +
      (umiStudio() ? volba('studio', IKONY.studio, 'fialova', 'Studio', umiMotor('studioPlan') ? 'co se chystá na Instagram a nový příspěvek' : 'příběh, příspěvek nebo karusel klubu ze šablony') : '') +
      // účtenka: popisek ke stálému poli pro fotku (js/auto.js – překreslení ho nesmaže) – klepnutí otevře nabídku iPhonu
      // (Fotky / Vyfotit / Soubory); po výběru se „+“ zavře a průběh je vidět v kartičce dole
      (umiMotor('autoUctenka') ? auto.popisekFotky('rychle__foto', '<i class="kruh kruh--auto">' + IKONY.foto + '</i><b>Účtenky</b>' +
        '<small>vyfoť nebo vyber z Fotek (i víc najednou) – zapíšou se samy</small>') : '') + '</div>'
  });
}

function rychlaAkce(akce) {
  if (akce === 'poznamka') schranka.zamerZapis();
  else if (akce === 'moje') moje.otevriPridani();
  else if (akce === 'email') posta.otevriPsani('novy');
  else if (akce === 'udalost') udalost.otevriFormular({ den: stav.pohled === 'kalendar' ? stav.kal.vybrany : undefined });
  else if (akce === 'zapas') udalost.otevriFormular({ typ: 'zapas', den: stav.pohled === 'kalendar' ? stav.kal.vybrany : undefined });
  else if (akce === 'vaha') zdravi.otevriVahu();
  else if (akce === 'jidlo') zdravi.otevriJidlo();
  else if (akce === 'tankovani') auto.otevriZapis('tankovani');
  else if (akce === 'myti') auto.otevriRychlyVydaj(0);
  else if (akce === 'pribeh') pribehy.otevriNovy();
  else if (akce === 'studio') location.href = 'studio/';
  else if (akce === 'knihovna') knihovna((m) => m.otevriPridani());
}

// ---------------------------------------------------------------- Přehled (hlavní stránka, klíč „dnes“)
// Každá věc jen jednou (Michal 2. 10.): nahoře výstrahy ČHMÚ (jen když jsou). Přehledová čísla jsou od 9. 10. malé
// dlaždice v horní liště (počasí, připravenost, nepřečtené, denní kroužky – Další zápas je v kartě Fotbal a v týdnu),
// pod tím „Vyžaduje pozornost“ (úkoly, rozhodnutí, auto), pošta ve vlastní kartě (jen když něco čeká nebo je nepřečtené),
// týden jako krátký výpis a poznámka pro Clauda s malým přehledem schránky. Podrobnosti dlaždic ukáže od 10. 10. vyjetá
// karta (js/bubliny.js) místo textového title.

function sipkaKarty(atributy, popisek) {
  return '<button type="button" class="sipka" ' + atributy + ' aria-label="' + popisek + '" title="' + popisek + '">' + IKONY.sipka + '</button>';
}

/** Co od tebe chce schránka, auto a Studio, seřazené: po termínu, dnes, auto, Studio, rozhodni, ostatní. Pošta má vlastní kartu (postaNaDnes). */
function pozornost(p) {
  const polozky = [];
  p.ceka.forEach((x) => {
    const t = terminDatum(x.termin);
    const r = t == null ? null : rozdilDni(t);
    polozky.push({ typ: 'schranka', x, t, vaha: r != null && r < 0 ? 0 : r === 0 ? 2 : schranka.skupina(x) === 'rozhodni' ? 3 : 5, kdy: x.kdy });
  });
  // auto: přezutí, servis, pojištění… (z naposledy načtených dat auta)
  auto.pripominkyDnes().forEach((x) => polozky.push({ typ: 'auto', x, vaha: 2.5, kdy: x.od || 0 }));
  // Studio: někdo připravil příspěvek a bez Michalova schválení nevyjde
  if (navrhuStudia()) polozky.push({ typ: 'studio', x: navrhuStudia(), vaha: 2.6, kdy: 0 });
  return polozky.sort((a, b) => (a.vaha - b.vaha) || (b.kdy - a.kdy));
}

const navrhyStudiaText = (n) => n + ' ' + tvar(n, 'návrh', 'návrhy', 'návrhů') + ' ke schválení';
/** Řádek „návrhy ze Studia“ ve Vyžaduje pozornost na PC (stejný vzhled jako připomínka auta). */
const studioDnesHtml = (n) => '<li class="auto-dnes"><button type="button" class="auto-dnes__btn" data-studio><span class="auto-resit__ikona">' + IKONY.studio + '</span>' +
  '<span class="auto-dnes__text"><b>' + navrhyStudiaText(n) + '</b><small>Příspěvky klubu ze Studia – bez tvého schválení nevyjdou</small></span>' +
  '<span class="auto-resit__kdy">Studio</span></button></li>';
/** Totéž na telefonu (karta jako ostatní položky pozornosti). */
const studioPozorHtml = (n) => '<li><button type="button" class="pozor" data-studio><span class="pozor__hora"><i class="kruh kruh--oranz">' + IKONY.studio + '</i>' +
  '<span class="pozor__text"><b>' + navrhyStudiaText(n) + '</b><small>Příspěvky klubu ze Studia</small></span></span>' +
  '<span class="pozor__radek">' + IKONY.instagram + '<span>Bez tvého schválení nevyjdou</span></span></button></li>';

/** „Veselí nad Moravou“ → „Veselí n. M.“, „Nové Město na Moravě“ → „Nové Město n. M.“ (místo na malé dlaždici). */
function mistoKratce(s) {
  return String(s || '').replace(/ (nad|pod|na) (\p{Lu})[\p{L}-]*( \p{L}+)*$/u, (cele, predlozka, pismeno) => ' ' + predlozka.charAt(0) + '. ' + pismeno + '.');
}

/** Text z kousku HTML (štítek a text oddělené „ · “; do popisků pro čtečku – entity zůstávají ošetřené). */
const bezZnacek = (html) => String(html || '').replace(/<\/span>\s*<span/g, '</span> · <span').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

// ---------------------------------------------------------------- „hoří“ → ten e-mail
// Michal 10. 10.: „na hlavní stránce mám u pošty 1 hoří – když na to kliknu, chci aby se mi zobrazil ten mail, co hoří“.

/** Hořící e-maily (stav „hoří“) – stejné jako počet p.hori. */
const horici = () => posta.vsechnyZpravy().filter((m) => posta.stavZpravy(m) === 'hori');

/** Atributy odkazu „hoří“: jeden hořící e-mail → rovnou on (otevriHorici), víc → Pošta jen s hořícími (filtr Hoří; záložka
 *  Aktualizace, když jsou všechny tam). */
function horiAtr(h) {
  const s = h || horici();
  if (s.length === 1) return 'data-hori-vlakno="' + esc(s[0].id) + '"';
  return 'data-cil="posta" data-filtr-posty="hori"' + (s.length && umiMotor('postaKategorie') && s.every((m) => m.aktualizace) ? ' data-kategorie-posty="aktualizace"' : '');
}

/** Pošta ukazuje jen jeden účet a hořící jsou (i) v druhém → oba účty (jen teď, volba v zařízení se nemění). */
function ukazUctyHoricich(h) {
  if (posta.maPracovni() && stav.ucetPosty !== 'oba' && h.some((m) => m.ucet !== stav.ucetPosty)) stav.ucetPosty = 'oba';
}

/** Hořící e-mail rovnou otevřít: na širokém okně v Poště (vlevo hořící, vedle ten e-mail), na užším v panelu přes stránku
 *  (jako e-maily z karty Pošta). */
function otevriHorici(id) {
  const m = posta.najdiSouhrn(id);
  if (SIROKA_POSTA.matches) {
    stav.filtrPosty = 'hori';
    stav.stitekPosty = '';
    stav.kategoriePosty = m && m.aktualizace && umiMotor('postaKategorie') ? 'aktualizace' : 'primarni';
    if (m) ukazUctyHoricich([m]);
    prejdi('posta');
  }
  posta.otevriVlakno(id);
}

/**
 * Horní lišta na Přehledu (PC, iPad): malé přehledové dlaždice místo řady velkých čísel (Michal 9. 10.: „nemusí to být tak
 * velké … menší dlaždice, primárně přehledové se základníma informacema“) – Počasí a Připravenost širší, Nepřečtené
 * a Kroužky užší (2 : 2 : 1 : 1 podle nákresu). Podrobnosti ve vyjeté kartě (najetí myší, fokus, klepnutí na dotyku –
 * kartaPocasiHtml a další níž). Id „dnes-kpi“ zůstalo (odkazy a testy). Na telefonu malá čísla v dnesMobilHtml.
 */
function dlazdiceHorniHtml(p) {
  const dl = (trida, atributy, ikona, hodnota, popis, popisek) => '<button type="button" class="hd ' + trida + '" ' + atributy +
    (popisek ? ' aria-label="' + popisek + '"' : '') + '><span class="hd__ikona">' + ikona + '</span>' +
    '<span class="hd__text"><b class="hd__hodnota cisla">' + hodnota + '</b><small class="hd__popis">' + popis + '</small></span></button>';
  const d = [];
  // počasí (ČHMÚ, „teď“ z Open-Meteo): ikona, teplota, místo zkráceně; hodiny, dny a výstrahy ve vyjeté kartě, vše v detailu
  if (staryMotor()) {
    d.push(dl('hd--siroka', 'data-oblast="pocasi" data-otevri-nastaveni="pripojeni"', IKONY.polojasno, '–', 'nasaď Novou verzi motoru',
      'Počasí ukáže nová verze motoru – návod je v Nastavení → Připojení'));
  } else if (umiMotor('pocasi')) {
    const atr = 'data-oblast="pocasi" data-pocasi' + bubliny.karta('pocasi');
    if (stav.pocasi) {
      const k = pocasi.kartaPocasi();
      const v = pocasi.vystrahy().length;
      d.push(dl('hd--siroka', atr, k.ikona, esc(k.hodnota) + (k.jednotka ? '<small>' + esc(k.jednotka) + '</small>' : '') +
        (v ? '<i class="hd__pozor" aria-label="výstrahy ČHMÚ: ' + v + '">' + IKONY.pozor + '</i>' : ''), esc(mistoKratce(k.nazev)),
        esc(k.nazev) + ': ' + esc(k.hodnota) + (k.jednotka ? ' ' + esc(k.jednotka) : '') + ' · ' + bezZnacek(k.pod)));
    } else {
      d.push(dl('hd--siroka', atr, IKONY.polojasno, '–', stav.chyby.pocasi ? 'nejde načíst' : 'načítám ČHMÚ…', 'Počasí'));
    }
  }
  // připravenost (WHOOP; bez WHOOP kroky z Apple Watch): číslo v barvě zóny, spánek a HRV v popisku
  if (umiMotor('zdravi') && zdravi.maData()) {
    const z = zdravi.kartaZdravi();
    const zon = z.jednotka === '%' ? zdravi.zona(Number(z.hodnota)) : '';
    const pod = bezZnacek(z.pod).replace(/^(zelená|žlutá|červená)( · )?/, '');
    d.push(dl('hd--siroka' + (zon ? ' hd--' + zon : ''), 'data-oblast="zdravi" data-cil="zdravi"' + bubliny.karta('zdravi'), IKONY.srdce,
      esc(z.hodnota) + (z.jednotka ? '<small>' + esc(z.jednotka) + '</small>' : ''), esc(z.nazev) + (pod ? ' · ' + pod : ''),
      esc(z.nazev) + ': ' + esc(z.hodnota) + (z.jednotka ? ' ' + esc(z.jednotka) : '') + ' · ' + bezZnacek(z.pod)));
  }
  // nepřečtené: počet, kolik čeká na odpověď, hoří (klepnutí → hořící e-mail); nic → fajfka „vše přečteno“
  const nep = p.nep.length, ceka = p.pozornost.length;
  const kPoste = 'data-oblast="posta"' + bubliny.karta('posta') + ' ';
  if (!stav.posta) {
    d.push(dl('hd--uzka', kPoste + 'data-cil="posta" data-filtr-posty="neprectene"', IKONY.posta, '–', stav.chyby.posta ? 'nejde načíst' : 'načítám…', 'Nepřečtená pošta'));
  } else if (!nep && !ceka) {
    d.push(dl('hd--uzka hd--hotovo', kPoste + 'data-cil="posta" data-filtr-posty="vse"', IKONY.fajfka, 'vše', 'přečteno', 'Pošta: vše přečteno a vyřízené'));
  } else {
    const popis = p.hori ? '<em class="hd__hori">' + p.hori + ' hoří</em>' : ceka ? ceka + ' čeká' : tvar(nep, 'nepřečtený', 'nepřečtené', 'nepřečtených');
    d.push(dl('hd--uzka', kPoste + (p.hori ? horiAtr() : 'data-cil="posta" data-filtr-posty="' + (nep ? 'neprectene' : 'vse') + '"'), IKONY.posta, String(nep), popis,
      'Nepřečtené: ' + nep + ' · čeká na odpověď: ' + ceka + (p.hori ? ' · hoří: ' + p.hori + (p.hori === 1 ? ' – otevřít ho' : ' – ukázat hořící') : '')));
  }
  // denní kroužky: voda, bílkoviny, pohyb, doplňky (js/krouzky.js) – velké kroužky s čísly ve vyjeté kartě
  const k = umiMotor('zdravi') ? krouzky.krouzkyDnes() : null;
  if (k) {
    const popis = 'Denní kroužky – ' + krouzky.popisKrouzku(k);
    d.push('<button type="button" class="hd hd--uzka hd--krouzky" data-oblast="zdravi" data-cil="zdravi" data-krouzky' + bubliny.karta('krouzky') +
      ' aria-label="' + esc(popis) + '">' + krouzky.krouzkySvg(k) + krouzky.legendaHtml(k) + '</button>');
  }
  return '<div class="horni__dlazdice" id="dnes-kpi" role="group" aria-label="Přehled dne">' + d.join('') + '</div>';
}

// ---------------------------------------------------------------- vyjeté karty dlaždic (js/bubliny.js)
// Michal 10. 10.: „když najedu na ty kroužky, chci aby se mi to hezky zobrazilo jakoby vyjeté … ne takhle napsané jen
// v textu“. Myš: najetí (s malou prodlevou) vysune kartu pod dlaždicí, klik na dlaždici vede, kam vedl. Dotyk: klepnutí
// kartu ukáže, dál tlačítkem v kartě. Obsah se skládá až při ukázání (a po vykreslení, dokud je karta otevřená);
// prázdný obsah = karta se neukáže (data se načítají).

const STAV_POCASI = { slunce: 'Jasno', polojasno: 'Polojasno', oblacno: 'Oblačno', mlha: 'Mlha', dest: 'Déšť', snih: 'Sněží', bourka: 'Bouřky' };
const cisloCz = (n, des) => Number(n).toLocaleString('cs-CZ', { minimumFractionDigits: des || 0, maximumFractionDigits: des || 0 });
const hodMin = (ms) => { const m = Math.round(ms / 6e4); return Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0'); };
/** „Dnes“, „Zítra“, „Po 12. 10.“ */
const nazevDne = (t) => { const r = rozdilDni(t); return r === 0 ? 'Dnes' : r === 1 ? 'Zítra' : r === -1 ? 'Včera' : velkePrvni(DNY_KR[new Date(t).getDay()]) + ' ' + dm(t); };

/** Počasí: teď (teplota, stav, vítr), příštích 12 hodin po dvou, dny s rozpětím teplot, výstrahy ČHMÚ → celá předpověď. */
function kartaPocasiHtml() {
  const p = stav.pocasi;
  if (!p) {
    return stav.chyby.pocasi ? bubliny.hlavaKarty(IKONY.polojasno, 'Počasí', 'Nejde načíst', esc(stav.chyby.pocasi.message)) +
      bubliny.pataKarty([['data-otevri-nastaveni="pocasi"', 'Nastavení počasí']]) : '';
  }
  const tt = pocasi.ted();
  const np = pocasi.nejblizsiPredpoved();
  const v = pocasi.vystrahy();
  const misto = pocasi.nazevMista() || p.misto || 'ČHMÚ';
  let h;
  if (tt) {
    const pod = [STAV_POCASI[tt.ikona] || '', tt.vitr != null ? 'vítr ' + cisloCz(tt.vitr) + ' m/s' : '', tt.srazky >= 0.1 ? 'srážky ' + cisloCz(tt.srazky, 1) + ' mm' : '']
      .filter(Boolean).join(' · ');
    h = bubliny.hlavaKarty(ikonaPocasi(tt.ikona), 'Teď · ' + misto, tt.teplota + '<small>°C</small>', esc(pod));
  } else if (np) {
    h = bubliny.hlavaKarty(ikonaPocasi(np.p.ikona), velkePrvni(np.kdy) + ' · ' + misto, esc(pocasi.teplota(np.p) || '–'), esc(np.p.uvod || ''));
  } else {
    h = bubliny.hlavaKarty(IKONY.polojasno, 'Počasí · ' + misto, '–', esc(p.souhrn || 'bez předpovědi ČHMÚ'));
  }
  // příštích 12 hodin po dvou (Open-Meteo, jen s polohou)
  const hodiny = tt && tt.hodiny ? tt.hodiny.filter((x) => x.t > Date.now() - 36e5).filter((x, i) => i % 2 === 0).slice(0, 6) : [];
  if (hodiny.length > 2) {
    h += '<div class="bk-oddil"><div class="bk-hodiny">' + hodiny.map((x, i) => '<span>' +
      '<small>' + (i ? new Date(x.t).getHours() + ':00' : 'teď') + '</small><i>' + ikonaPocasi(x.ikona) + '</i><b class="cisla">' + x.teplota + '°</b>' +
      '<em class="cisla">' + (x.pst != null && x.pst >= 20 ? x.pst + ' %' : x.mm >= 0.2 ? cisloCz(x.mm, 1) + ' mm' : '') + '</em></span>').join('') + '</div></div>';
  }
  // dny: ikona, stav a rozpětí teplot (noc–den) jako pruh na společné stupnici
  const dny = (p.predpovedi || []).filter((x) => x.do == null || x.do > Date.now()).slice(0, 3);
  if (dny.length) {
    const nizka = (x) => (x.tMin ? x.tMin[0] : x.tMax ? x.tMax[0] : null);
    const vysoka = (x) => (x.tMax ? x.tMax[1] : x.tMin ? x.tMin[1] : null);
    const vse = dny.map(nizka).concat(dny.map(vysoka)).filter((t) => t != null);
    const min = vse.length ? Math.min.apply(null, vse) : 0, rozpeti = Math.max(1, (vse.length ? Math.max.apply(null, vse) : 1) - min);
    const kde = (t) => Math.round(((t - min) / rozpeti) * 100);
    h += '<div class="bk-oddil"><ul class="bk-dny">' + dny.map((x) => {
      const lo = nizka(x), hi = vysoka(x);
      return '<li><span class="bk-dny__den"><b>' + esc(nazevDne(x.od + ((x.do || x.od) - x.od) / 2)) + '</b><small>' + esc(x.uvod || '') + '</small></span>' +
        '<i class="bk-dny__ikona">' + ikonaPocasi(x.ikona) + '</i><span class="bk-dny__t cisla">' + (lo != null && lo !== hi ? lo + '°' : '') + '</span>' +
        '<span class="bk-rozsah"><i style="left:' + kde(lo != null ? lo : hi) + '%;right:' + (100 - kde(hi != null ? hi : lo)) + '%"></i></span>' +
        '<span class="bk-dny__t bk-dny__t--max cisla">' + (hi != null ? hi + '°' : '–') + '</span></li>';
    }).join('') + '</ul></div>';
  }
  // výstrahy ČHMÚ (a řeky nad povodňovým stupněm) – barva podle úrovně; žádné = zelená věta
  h += '<div class="bk-oddil">' + (v.length ? '<ul class="bk-vystrahy">' + v.slice(0, 3).map((x) => '<li class="bk-vystraha bk-vystraha--' + esc(x.uroven) + '">' +
    '<i>' + (x.reka ? IKONY.kapka : IKONY.pozor) + '</i><span><b>' + esc(pocasi.nazevVystrahy(x)) + '</b><small>' + esc(pocasi.kdyPlati(x)) + '</small></span></li>').join('') +
    (v.length > 3 ? '<li class="bk-vystrahy__dalsi">+ ' + (v.length - 3) + ' další v předpovědi</li>' : '') + '</ul>'
    : '<p class="bk-klid">' + IKONY.fajfka + '<span>Žádné výstrahy ČHMÚ</span></p>') + '</div>';
  return h + bubliny.pataKarty([['data-pocasi', 'Celá předpověď', true]]);
}

/** Kroužek připravenosti v barvě zóny s číslem uprostřed (jako ve Zdraví, menší). */
function kruhZony(sk, zon) {
  const r = 24, o = 2 * Math.PI * r;
  return '<span class="bk-kruh bk-z--' + zon + '"><svg viewBox="0 0 56 56" aria-hidden="true"><circle class="bk-kruh__draha" cx="28" cy="28" r="' + r + '"/>' +
    '<circle class="bk-kruh__hodnota" cx="28" cy="28" r="' + r + '" stroke-dasharray="' + (o * Math.max(0, Math.min(100, sk)) / 100).toFixed(1) + ' ' + o.toFixed(1) + '"/></svg>' +
    '<b class="cisla">' + sk + '<small>%</small></b></span>';
}

const ZONY_PRIPRAVENOSTI = { zelena: ['Zelená', 'tělo je odpočaté'], zluta: ['Žlutá', 'zvládneš běžný den'], cervena: ['Červená', 'tělo se ještě zotavuje'] };
const SPANEK_FAZE = [['hluboky', 'Hluboký', 'Hluboký spánek'], ['rem', 'REM', 'REM'], ['lehky', 'Lehký', 'Lehký spánek'], ['bdeni', 'Bdění', 'Bdění']];

/** Připravenost (WHOOP): kroužek v barvě zóny, spánek, HRV, klidový tep, SpO₂, fáze spánku a 7 dní; bez WHOOP kroky. */
function kartaZdraviHtml() {
  const z = stav.zdravi;
  if (!z || !zdravi.maData()) return '';
  const dny = z.dny || [];
  const dnes = isoDatum(Date.now());
  const tyden = [];
  for (let j = 6; j >= 0; j--) {
    const t = pridejDny(pulnoc(Date.now()), -j), den = isoDatum(t);
    tyden.push({ t, den, d: dny.find((x) => x.den === den) || null });
  }
  const kratce = (x) => (x.den === dnes ? 'dnes' : DNY_KR[new Date(x.t).getDay()]);
  const sloupce = (hodnota, barva, bublinaDne) => '<div class="bk-oddil"><div class="bk-mezinadpis">Posledních 7 dní</div><div class="bk-tyden">' + tyden.map((x) => {
    const v = hodnota(x);
    return '<span' + (x.den === dnes ? ' class="dnes"' : '') + bubliny.bublina(nazevDne(x.t), bublinaDne(v)) + '><i class="' + barva(v) + '" style="--v:' +
      (v != null ? Math.max(0.08, Math.min(1, v)).toFixed(3) : '0.06') + '"></i><small>' + kratce(x) + '</small></span>';
  }).join('') + '</div></div>';
  let i = dny.length - 1;
  while (i >= 0 && !(dny[i].whoop && dny[i].whoop.pripravenost)) i--;
  if (i < 0) {
    // bez WHOOP: kroky z Apple Watch (stejně jako dlaždice)
    const s = dny.slice().reverse().find((x) => x.apple && x.apple.kroky != null);
    const kroky = (x) => (x.d && x.d.apple && x.d.apple.kroky != null ? x.d.apple.kroky : null);
    const max = Math.max(1, ...tyden.map((x) => kroky(x) || 0));
    return bubliny.hlavaKarty(IKONY.aktivita, 'Kroky · ' + (s ? nazevDne(new Date(s.den + 'T12:00').getTime()).toLowerCase() : 'zatím bez dat'), s ? cisloCz(s.apple.kroky) : '–', 'Apple Watch') +
      sloupce((x) => (kroky(x) != null ? kroky(x) / max : null), (v) => (v != null ? 'bk-z--kroky' : 'bk-z--prazdny'), (v) => (v != null ? cisloCz(v * max) + ' kroků' : 'bez dat')) +
      bubliny.pataKarty([['data-cil="zdravi"', 'Zdraví', true]]);
  }
  const d = dny[i], w = d.whoop, pr = w.pripravenost, sk = pr.skore, zon = zdravi.zona(sk) || 'zluta';
  const zmena = i > 0 && dny[i - 1].whoop && dny[i - 1].whoop.pripravenost ? sk - dny[i - 1].whoop.pripravenost.skore : null;
  let h = '<div class="bk-hlava">' + kruhZony(sk, zon) + '<span class="bk-hlava__text"><small>Připravenost · ' +
    (d.den === dnes ? 'dnes' : esc(nazevDne(new Date(d.den + 'T12:00').getTime()).toLowerCase())) + '</small>' +
    '<b class="bk-hlava__zona bk-z--' + zon + '">' + ZONY_PRIPRAVENOSTI[zon][0] + '</b><span>' + ZONY_PRIPRAVENOSTI[zon][1] +
    (zmena ? ' · ' + (zmena > 0 ? '+' : '−') + Math.abs(zmena) + ' proti včerejšku' : '') + (pr.kalibrace ? ' · WHOOP se kalibruje' : '') + '</span></span></div>';
  const sp = w.spanek;
  const bunky = [
    sp && sp.celkem ? ['Spánek', hodMin(sp.celkem), 'h', sp.vykon != null ? 'výkon ' + sp.vykon + ' %' : ''] : null,
    pr.hrv != null ? ['HRV', cisloCz(pr.hrv), 'ms', ''] : null,
    pr.klidovyTep != null ? ['Tep', cisloCz(pr.klidovyTep), 'bpm', 'v klidu'] : null,
    pr.spo2 != null ? ['SpO₂', cisloCz(pr.spo2, 1), '%', ''] : null
  ].filter(Boolean);
  if (bunky.length) {
    h += '<div class="bk-cisla">' + bunky.map((b) => '<span><small>' + b[0] + '</small><b class="cisla">' + esc(b[1]) + '<i>' + b[2] + '</i></b>' +
      (b[3] ? '<em>' + esc(b[3]) + '</em>' : '') + '</span>').join('') + '</div>';
  }
  // fáze spánku jedním pruhem (bublina s časem a podílem noci)
  const faze = sp ? SPANEK_FAZE.map((f) => [f[0], f[1], f[2], f[0] === 'lehky' && sp.lehky == null ? sp.jadro : sp[f[0]]]).filter((f) => f[3] > 0) : [];
  if (faze.length > 1) {
    const celkem = faze.reduce((a, f) => a + f[3], 0);
    h += '<div class="bk-oddil"><div class="bk-mezinadpis">Spánek ' + hodMin(sp.celkem || celkem) + ' h' + (sp.potreba ? ' · potřeba ' + hodMin(sp.potreba) + ' h' : '') + '</div>' +
      '<div class="bk-spanek">' + faze.map((f) => '<i class="bk-spanek--' + f[0] + '" style="flex-grow:' + (f[3] / celkem).toFixed(3) + '"' +
        bubliny.bublina(f[2], hodMin(f[3]) + ' h', Math.round(f[3] / celkem * 100) + ' % noci') + '></i>').join('') + '</div>' +
      '<ul class="bk-legenda">' + faze.map((f) => '<li><i class="bk-spanek--' + f[0] + '"></i>' + f[1] + ' <b class="cisla">' + hodMin(f[3]) + '</b></li>').join('') + '</ul></div>';
  }
  const skore = (x) => (x.d && x.d.whoop && x.d.whoop.pripravenost ? x.d.whoop.pripravenost.skore : null);
  h += sloupce((x) => (skore(x) != null ? skore(x) / 100 : null), (v) => 'bk-z--' + (v != null ? zdravi.zona(Math.round(v * 100)) : 'prazdny'),
    (v) => (v != null ? 'připravenost ' + Math.round(v * 100) + ' %' : 'bez dat z WHOOP'));
  return h + bubliny.pataKarty([['data-cil="zdravi"', 'Zdraví', true]]);
}

/** Nepřečtené: počty podle stavu (klepnutí = Pošta s filtrem, hoří = rovnou hořící e-mail), co čeká a nepřečtené
 *  (klepnutí otevře e-mail) → Pošta. */
function kartaNeprectenychHtml() {
  if (!stav.posta) return stav.chyby.posta ? bubliny.hlavaKarty(IKONY.posta, 'Pošta', 'Nejde načíst', esc(stav.chyby.posta.message)) : '';
  const p = pocty();
  const nep = p.nep.length, ceka = p.pozornost.length;
  const ucty = 'Pošta · ' + (posta.maPracovni() ? 'osobní a pracovní' : 'Gmail');
  if (!nep && !ceka) {
    return bubliny.hlavaKarty(IKONY.fajfka, ucty, 'Vše přečteno', 'nic nečeká na odpověď ani nehoří') +
      bubliny.pataKarty([['data-cil="posta" data-filtr-posty="vse"', 'Otevřít poštu', true]]);
  }
  const vse = posta.vsechnyZpravy();
  const pocet = (s) => vse.filter((m) => posta.stavZpravy(m) === s).length;
  let h = bubliny.hlavaKarty(IKONY.posta, ucty, nep + '<small>' + tvar(nep, 'nepřečtený', 'nepřečtené', 'nepřečtených') + '</small>',
    ceka ? ceka + ' ' + tvar(ceka, 'čeká', 'čekají', 'čeká') + ' na tvou odpověď' : 'nic nečeká na odpověď');
  const stavy = [
    p.hori ? ['bk-stav--hori', horiAtr(), IKONY.ohen, 'Hoří', p.hori] : null,
    pocet('ceka') ? ['bk-stav--ceka', 'data-cil="posta" data-filtr-posty="ceka"', IKONY.posta, 'Čeká na tebe', pocet('ceka')] : null,
    pocet('otazka') ? ['bk-stav--otazka', 'data-cil="posta" data-filtr-posty="otazka"', IKONY.otazka, 'Otázky', pocet('otazka')] : null,
    nep ? ['bk-stav--nove', 'data-cil="posta" data-filtr-posty="neprectene"', IKONY.neprectene, 'Nepřečtené', nep] : null
  ].filter(Boolean);
  h += '<div class="bk-stavy">' + stavy.map((s) => '<button type="button" class="bk-stav ' + s[0] + '" ' + s[1] + '>' + s[2] + '<span>' + s[3] + '</span>' +
    '<b class="cisla">' + s[4] + '</b></button>').join('') + '</div>';
  // co chce odpověď (hoří nahoře) a nepřečtené z Primární – jako karta Pošta; klepnutí otevře e-mail
  const seznam = p.postaDnes.seznam.slice(0, 4);
  if (seznam.length) {
    h += '<div class="bk-oddil"><div class="bk-mezinadpis">' + (ceka ? 'K vyřízení' : 'Nepřečtené') + '</div><ul class="bk-zpravy">' + seznam.map((m) => {
      const st = posta.stavZpravy(m);
      return '<li><button type="button" class="bk-zprava' + (m.neprectena ? ' bk-zprava--nova' : '') + '" data-vlakno="' + esc(m.id) + '">' +
        '<span class="avatar" style="--h:' + odstin(m.od) + '" aria-hidden="true">' + esc(iniciala(m.od)) + '</span>' +
        '<span class="bk-zprava__text"><b>' + esc(m.od) + '</b><small>' + esc(m.predmet || '(bez předmětu)') + '</small></span>' +
        '<span class="bk-zprava__vpravo"><em class="cisla">' + esc(kdyKratce(m.kdy)) + '</em>' + (['hori', 'ceka', 'otazka'].indexOf(st) >= 0 ? posta.stavTag(m) : '') +
        '</span></button></li>';
    }).join('') + '</ul></div>';
  }
  return h + bubliny.pataKarty([['data-cil="posta" data-filtr-posty="' + (nep ? 'neprectene' : 'vse') + '"', 'Otevřít poštu', true]]);
}

bubliny.registruj('pocasi', kartaPocasiHtml);
bubliny.registruj('zdravi', kartaZdraviHtml);
bubliny.registruj('posta', kartaNeprectenychHtml);
bubliny.registruj('krouzky', () => krouzky.kartaKrouzkuHtml(umiMotor('zdravi') ? krouzky.krouzkyDnes() : null));

function kartaPozornosti(p) {
  const seznam = pozornost(p);
  let telo;
  if (!stav.schranka) telo = stav.chyby.schranka ? chybaHtml(stav.chyby.schranka, 'data-schranka-znovu') : kostra(4);
  else if (!seznam.length) telo = '<div class="prazdne">Žádné úkoly ani rozhodnutí. Užij si to.</div>';
  else {
    telo = '<ul class="seznam">' + seznam.slice(0, 10).map((x) => (x.typ === 'auto' ? auto.pripominkaDnesHtml(x.x) : x.typ === 'studio' ? studioDnesHtml(x.x) : schranka.polozkaHtml(x.x, true))).join('') + '</ul>' +
      (seznam.length > 10 ? '<p class="dlazdice__napoveda">a dalších ' + (seznam.length - 10) + ' ve schránce</p>' : '');
  }
  const pata = '<button type="button" class="dlazdice__pata" data-cil="schranka" data-filtr-schranky="vse">' + IKONY.schranka + 'Schránka' +
    (stav.schranka ? ' · ' + schranka.vsechnyPolozky().length : '') + '</button>';
  return hlavickaKarty(IKONY.fajfka, 'Vyžaduje pozornost' + (seznam.length ? ' · ' + seznam.length : '')) +
    '<div class="dlazdice__telo">' + telo + '</div>' + pata;
}

/** Karta Pošta na Dnes: k vyřízení a nepřečtené (řádky jako v Poště), nepřečtené Aktualizace jedním řádkem. */
function kartaPosty(d) {
  let telo;
  if (!stav.posta) telo = stav.chyby.posta ? chybaHtml(stav.chyby.posta, 'data-posta-znovu') : kostra(3);
  else {
    const n = d.aktualizace.length;
    telo = (d.seznam.length ? '<ul class="seznam">' + d.seznam.slice(0, 6).map((m) => posta.zpravaRadekHtml(m, posta.maPracovni())).join('') + '</ul>' : '') +
      (d.seznam.length > 6 ? '<button type="button" class="agenda__vic" data-cil="posta" data-filtr-posty="vse">+ ' + (d.seznam.length - 6) + ' další v poště</button>' : '') +
      (n ? '<button type="button" class="dl-posta__aktualizace" data-cil="posta" data-filtr-posty="neprectene" data-kategorie-posty="aktualizace">' + IKONY.info +
        '<span>' + n + ' ' + tvar(n, 'nepřečtený', 'nepřečtené', 'nepřečtených') + ' v Aktualizacích</span>' + IKONY.vpravo + '</button>' : '');
  }
  const hori = d.seznam.filter((m) => posta.stavZpravy(m) === 'hori').length;
  return hlavickaKarty(IKONY.posta, 'Pošta' + (d.celkem ? ' · ' + d.celkem : ''),
    (hori ? '<button type="button" class="tag tag--danger" ' + horiAtr() + '>' + hori + ' hoří</button>' : '') + sipkaKarty('data-cil="posta" data-filtr-posty="vse"', 'Otevřít poštu')) +
    '<div class="dlazdice__telo">' + telo + '</div>';
}

function kartaTydne() {
  const a = kal.agenda(7, 9);
  let telo;
  if (!kal.mameData(Date.now())) telo = kal.chybaKalendare() ? chybaHtml(kal.chybaKalendare(), 'data-kal-znovu') : kostra(3);
  // prázdný týden: dny se svátky zůstanou (svátky nejsou v kalendáři Google – oblíbený ★ by jinak zmizel), pod nimi věta
  else if (!a.celkem) telo = a.html + '<p class="agenda__prazdno">Příštích 7 dní nic v kalendáři.</p>';
  else telo = a.html + (a.celkem > a.pocet ? '<button type="button" class="agenda__vic" data-cil="kalendar">+ ' + (a.celkem - a.pocet) + ' další v kalendáři</button>' : '');
  return hlavickaKarty(IKONY.kalendar, 'Týden' + (a.celkem ? ' · ' + a.celkem : ''), sipkaKarty('data-cil="kalendar"', 'Otevřít kalendář')) +
    '<div class="dlazdice__telo">' + telo + '</div>';
}

/** Malý přehled schránky: jen to, co v „Vyžaduje pozornost“ není (u Clauda, nápady). */
function miniSchrankaHtml() {
  if (!stav.schranka) return '';
  const sk = schranka.skupinyPocty();
  const volby = [['nove', 'U Clauda'], ['napad', 'Nápady']].filter((g) => sk[g[0]]);
  return volby.length ? '<div class="mini-schranka">' + volby.map((g) => '<button type="button" class="chip" data-cil="schranka" data-filtr-schranky="' + g[0] + '">' +
    g[1] + '<span class="pocet cisla">' + sk[g[0]] + '</span></button>').join('') + '</div>' : '';
}

function vykresliDnes(el, p) {
  if (!el.querySelector('#dnes-obsah')) {
    // přehledová čísla jsou v horní liště (dlazdiceHorniHtml), na telefonu v #dnes-mobil; pod „Vyžaduje pozornost“
    // Moje poznámky (js/moje.js) a pošta ve vlastní kartě (schovaná, když je vyřízená)
    el.innerHTML = '<div id="dnes-vystrahy"></div><div class="dnes-mobil" id="dnes-mobil"></div>' +
      '<div class="dnes-mrizka" id="dnes-obsah">' +
      '<section class="card dlazdice dl-pozornost" id="dl-pozornost"></section>' +
      '<div class="dnes-vpravo"><section class="card dlazdice dl-moje" id="dl-moje" data-oblast="schranka" hidden></section>' +
      '<section class="card dlazdice dl-posta" id="dl-posta" data-oblast="posta" hidden></section>' +
      '<section class="card dlazdice dl-tyden" id="dl-tyden" data-oblast="kalendar"></section>' +
      '<section class="card dlazdice dl-doplnky" id="dl-doplnky" data-oblast="zdravi" hidden></section>' +
      '<section class="card dlazdice dl-piti" id="dl-piti" data-oblast="zdravi" hidden></section>' +
      '<section class="card dlazdice dl-vaha" id="dl-vaha" data-oblast="zdravi" hidden></section>' +
      '<section class="dl-reel" id="dl-reel" hidden></section>' +
      '<section class="card dlazdice dl-fotbal" id="dl-fotbal" data-oblast="fotbal" hidden></section>' +
      '<section class="card dlazdice dl-zapis" data-oblast="schranka">' + hlavickaKarty(IKONY.claude, 'Poznámka pro Clauda') +
        schranka.zapisHtml(true) + '<div id="dl-schranka-mini"></div><div class="dlazdice__telo" id="dl-zapis-seznam"></div></section></div>' +
    '</div>';
  }
  const dnes = pulnoc(Date.now());
  // karty se přepíšou jen při změně (nastavHtml) – načtení pošty nepřekresluje zdraví, týden ani rozepsanou odpověď Claudovi
  nastavHtml(el.querySelector('#dnes-vystrahy'), pocasi.pruhVystrahHtml());
  // pošta: karta jen, když něco čeká nebo je nepřečtené (a dokud se načítá); na telefonu je v dnesMobilHtml
  const postaEl = el.querySelector('#dl-posta');
  const ukazPostu = !TELEFON.matches && (!stav.posta || p.postaDnes.celkem > 0);
  postaEl.hidden = !ukazPostu;
  nastavHtml(postaEl, ukazPostu ? kartaPosty(p.postaDnes) : '');
  if (TELEFON.matches) nastavHtml(el.querySelector('#dnes-mobil'), dnesMobilHtml(p, dnes));
  else nastavHtml(el.querySelector('#dl-pozornost'), kartaPozornosti(p));
  nastavHtml(el.querySelector('#dl-tyden'), kartaTydne());
  // moje poznámky (zkratka „Pro mě“) – kartu skládá js/moje.js; když se do jejího pole zrovna píše, překreslí jen hlavičku
  // a seznam (pole, rozepsaný text i klávesnice v iPhonu zůstanou, nová poznámka se po Enteru hned ukáže)
  const mojeEl = el.querySelector('#dl-moje');
  mojeEl.hidden = !moje.vykresliMojeDnes(mojeEl);
  const doplnkyHtml = umiMotor('zdravi') ? zdravi.kartaDoplnkuHtml() : '';
  el.querySelector('#dl-doplnky').hidden = !doplnkyHtml;
  nastavHtml(el.querySelector('#dl-doplnky'), doplnkyHtml);
  const pitiHtml = umiMotor('zdravi') ? zdravi.kartaPitiHtml() : '';
  el.querySelector('#dl-piti').hidden = !pitiHtml;
  nastavHtml(el.querySelector('#dl-piti'), pitiHtml);
  // váha: když se do pole zrovna píše, kartu nepřekreslovat (zmizela by rozepsaná hodnota i klávesnice)
  const vahaEl = el.querySelector('#dl-vaha');
  const piseVahu = document.activeElement && vahaEl.contains(document.activeElement) && document.activeElement.matches('[data-vaha-pole]');
  if (!piseVahu) {
    const vahaHtml = umiMotor('vaha') ? zdravi.kartaVahyDnesHtml() : '';
    vahaEl.hidden = !vahaHtml;
    nastavHtml(vahaEl, vahaHtml);
  }
  // čerstvý nezveřejněný reel: na PC v pravém sloupci, na telefonu hned pod malými čísly (dnesMobilHtml)
  const reelHtml = umiMotor('reely') && !TELEFON.matches ? reely.kartaDnesHtml() : '';
  el.querySelector('#dl-reel').hidden = !reelHtml;
  nastavHtml(el.querySelector('#dl-reel'), reelHtml);
  const fotbalHtml = fotbal.maData() ? fotbal.kartaDnesHtml() : '';
  el.querySelector('#dl-fotbal').hidden = !fotbalHtml;
  nastavHtml(el.querySelector('#dl-fotbal'), fotbalHtml);
  nastavHtml(el.querySelector('#dl-schranka-mini'), miniSchrankaHtml());
  // pod polem: co Claude odpověděl za poslední týden (celá odpověď je v rozbalené položce)
  const odpovedi = schranka.odpovedi(7);
  nastavHtml(el.querySelector('#dl-zapis-seznam'), odpovedi.length
    ? '<div class="dlazdice__mezinadpis">Odpověděl jsem · ' + odpovedi.length + '</div><ul class="seznam">' +
      odpovedi.slice(0, 3).map((x) => schranka.polozkaHtml(x, false)).join('') + '</ul>' +
      (odpovedi.length > 3 ? '<button type="button" class="agenda__vic" data-cil="schranka" data-filtr-schranky="hotovo">+ ' + (odpovedi.length - 3) + ' další ve schránce</button>' : '')
    : '<p class="poznamka-pod dlazdice__napoveda">Co sem napíšeš, zpracuju při další schránce a odpověď uvidíš tady. Z iPhonu jde totéž hlasem přes zkratku „Pro Clauda“.</p>');
  schranka.obnovRozepsane(el);
}

/** innerHTML jen při změně: Dnes se překresluje při každém načtení dat (kopie ze serveru, zdraví, počasí…) – stejný obsah
 *  znovu by prohlížeč zbytečně skládal a zmizel by rozepsaný text, fokus i otevřená bublina grafu. */
const posledniObsah = new WeakMap();
function nastavHtml(el, html) {
  if (posledniObsah.get(el) === html) return;
  posledniObsah.set(el, html);
  prepisSPolem(el, html); // pole, do kterého se píše ([data-pole] – odpověď Claudovi u jídla), zůstane i s klávesnicí
}

/** Když se při překreslení přece jen vymění pole, do kterého se píše (odpověď Claudovi), vrátit do nového fokus a kurzor. */
function sFokusem(vykresleni) {
  const a = document.activeElement;
  const sel = a && a.matches && a.matches('textarea[data-odpoved]') ? 'textarea[data-odpoved="' + CSS.escape(a.dataset.odpoved) + '"]' : '';
  const kde = sel && a.closest('[data-pohled]');
  const z = sel ? [a.selectionStart, a.selectionEnd] : null;
  vykresleni();
  if (!sel || a.isConnected || !kde) return;
  const n = kde.querySelector(sel);
  if (n) { n.focus({ preventScroll: true }); try { n.setSelectionRange(z[0], z[1]); } catch (e) { /* nic */ } }
}

// ---------------------------------------------------------------- Dnes na telefonu (vzor PriorAuth)

function kdyTerminu(t) {
  const r = rozdilDni(t);
  return r < 0 ? 'po termínu · ' + dm(t) : r === 0 ? 'dnes' : r === 1 ? 'zítra' : dm(t);
}

function pozorKartaHtml(x) {
  // připomínka auta (přezutí, STK…) není e-mail – dřív se ukázala jako pošta s časem místo názvu a otevřením „Neplatný argument“
  if (x.typ === 'auto') return auto.pripominkaPozorHtml(x.x);
  if (x.typ === 'studio') return studioPozorHtml(x.x);
  if (x.typ === 'schranka') {
    const p = x.x;
    return '<li><button type="button" class="pozor" data-ukaz-polozku="' + esc(p.id) + '">' +
      '<span class="pozor__hora"><i class="kruh kruh--' + (p.navrh ? 'limetka' : schranka.skupina(p) === 'rozhodni' ? 'oranz' : 'zluta') + '">' +
        (p.navrh ? (p.navrh.typ === 'email' ? IKONY.psat : IKONY.kalendar) : IKONY.schranka) + '</i>' +
      '<span class="pozor__text"><b>' + esc(p.nadpis || p.shrnuti || prvniRadek(p.text, 80)) + '</b><small>' +
      (p.navrh ? 'Návrh od Clauda – ' + (p.navrh.typ === 'email' ? 'zkontroluj a odešli e-mail' : 'zkontroluj a ulož událost')
        : schranka.skupina(p) === 'rozhodni' ? 'Rozhodni – Claude čeká na tvé ano' : 'Tvůj úkol · zadáno ' + esc(kdyKratce(p.kdy))) + '</small></span></span>' +
      (x.t != null ? '<span class="pozor__radek">' + IKONY.cas + '<span>Termín</span><em>' + esc(kdyTerminu(x.t)) + '</em></span>' : '') + '</button></li>';
  }
  const m = x.x;
  return '<li><button type="button" class="pozor' + (m.neprectena ? ' pozor--neprect' : '') + '" data-vlakno="' + esc(m.id) + '">' +
    '<span class="pozor__hora"><span class="avatar" style="--h:' + odstin(m.od) + '">' + esc(iniciala(m.od)) + '</span>' +
    '<span class="pozor__text"><b>' + esc(m.od) + '</b><small>' + esc(m.predmet) + '</small></span>' + posta.stavTag(m) + '</span>' +
    (m.termin ? '<span class="pozor__radek">' + IKONY.cas + '<span>' + esc(m.terminVeta || 'Termín') + '</span><em>' + esc(kdyTerminu(m.termin)) + '</em></span>'
      : '<span class="pozor__radek">' + IKONY.posta + '<span>' + esc(prvniRadek(m.ukazka || '', 90)) + '</span><em>' + esc(kdyKratce(m.kdy)) + '</em></span>') +
    '</button></li>';
}

function dnesMobilHtml(p, dnes) {
  const t = p.terminy;
  const nacteno = stav.schranka && stav.posta;
  const seznam = pozornost(p);
  const ps = p.postaDnes;
  // hlavní karta: všechno, co čeká na tebe (úkoly, rozhodnutí, auto + pošta k odpovědi); seznamy pod ní jsou dva
  const celkem = seznam.length + p.pozornost.length;
  // „n hoří v poště“ je odkaz: jeden hořící e-mail se rovnou otevře, víc → Pošta jen s hořícími (horiAtr)
  const pod = [t.poTerminu ? esc(t.poTerminu + ' po termínu') : '',
    p.hori ? '<button type="button" class="hero__hori" ' + horiAtr() + '>' + IKONY.ohen + '<span>' + p.hori + ' hoří v poště</span></button>' : '',
    t.dnes ? esc(t.dnes + ' na dnes') : ''].filter(Boolean).join(' · ') || esc(celkem ? 'úkoly, rozhodnutí a pošta' : 'nic nečeká – klid');
  let h = '<section class="hero">' +
    '<div class="hero__hlava"><span class="hero__stitek">' + IKONY.fajfka + 'Čeká na tebe</span>' +
      '<button type="button" class="hero__sipka" data-cil="schranka" data-filtr-schranky="vse" aria-label="Otevřít schránku">' + IKONY.sipka + '</button></div>' +
    '<div class="hero__telo"><b class="hero__cislo cisla">' + (nacteno ? celkem : '–') + '</b><p>' + (nacteno ? pod : 'Načítám…') + '</p>' +
      '<div class="hero__deleni">' +
        '<button type="button" data-cil="schranka" data-filtr-schranky="vse"><small>Úkoly a rozhodnutí</small><b>' + (stav.schranka ? seznam.length : '–') + '</b></button>' +
        '<button type="button" data-cil="posta" data-filtr-posty="vse"><small>Pošta čeká na odpověď</small><b>' + (stav.posta ? p.pozornost.length : '–') + '</b></button>' +
      '</div></div></section>';
  // malá čísla: počasí, připravenost a denní kroužky (Další zápas je v kartě Fotbal a v týdnu, pošta v seznamu níž)
  const mala = (atr, ikona, barva, cislo, popis, trend) => '<button type="button" class="mini-kpi" ' + atr + '>' +
    '<span class="mini-kpi__hlava"><i class="kruh kruh--' + barva + '">' + ikona + '</i>' + (trend ? '<span class="trend">' + trend + '</span>' : '') + '</span>' +
    '<b class="cisla">' + cislo + '</b><small>' + popis + '</small></button>';
  const male = [];
  if (umiMotor('pocasi') && stav.pocasi) {
    const np = pocasi.nejblizsiPredpoved();
    const v = pocasi.vystrahy();
    male.push(mala('data-oblast="pocasi" data-pocasi', np ? ikonaPocasi(np.p.ikona) : IKONY.polojasno, v.length ? 'oranz' : 'zluta', np ? pocasi.teplotaKratce(np.p) : '–',
      'Počasí ' + (np ? np.kdy : ''), v.length ? '⚠ ' + v.length : ''));
  }
  if (umiMotor('zdravi') && zdravi.maData()) {
    const z = zdravi.kartaZdravi();
    male.push(mala('data-oblast="zdravi" data-cil="zdravi"', IKONY.srdce, 'zdravi', z.hodnota + (z.jednotka === '%' ? '%' : ''), z.nazev, ''));
  }
  // kroužky: klepnutí vysune kartu s velkými kroužky a čísly (js/bubliny.js), do Zdraví tlačítkem v ní
  const k = umiMotor('zdravi') ? krouzky.krouzkyDnes() : null;
  if (k) {
    const popis = 'Denní kroužky – ' + krouzky.popisKrouzku(k);
    male.push('<button type="button" class="mini-kpi mini-kpi--krouzky" data-oblast="zdravi" data-cil="zdravi" data-krouzky' + bubliny.karta('krouzky') +
      ' aria-label="' + esc(popis) + '">' + krouzky.krouzkySvg(k) + krouzky.legendaHtml(k, true) + '</button>');
  }
  if (male.length < 3) {
    male.push(mala('data-oblast="posta" ' + (p.hori ? horiAtr() : 'data-cil="posta" data-filtr-posty="neprectene"'), IKONY.posta, p.hori ? 'oranz' : 'fialova',
      stav.posta ? p.nep.length : '–', 'Nepřečtené', p.hori ? '↗ ' + p.hori + ' hoří' : ''));
  }
  h += '<div class="mini-kpi-rada">' + male.slice(0, 3).join('') + '</div>';
  if (umiMotor('reely')) h += reely.kartaDnesHtml(); // limetková karta „Reel k vyvěšení“ (jen když je čerstvý nezveřejněný)
  h += '<section class="pozornost"><div class="pozornost__hlava"><h2>Vyžaduje pozornost</h2>' +
    (seznam.length ? '<span class="pilulka-oranz cisla">' + seznam.length + '</span>' : '') + '</div>';
  if (!stav.schranka) h += '<div class="card">' + (stav.chyby.schranka ? chybaHtml(stav.chyby.schranka, 'data-schranka-znovu') : kostra(3)) + '</div>';
  else if (!seznam.length) h += '<div class="card"><div class="prazdne">Žádné úkoly ani rozhodnutí. Užij si to.</div></div>';
  else {
    h += '<ul>' + seznam.slice(0, 6).map(pozorKartaHtml).join('') + '</ul>' +
      '<div class="pozornost__dalsi"><button type="button" class="btn btn--ghost" data-cil="schranka" data-filtr-schranky="vse">Celá schránka</button></div>';
  }
  h += '</section>';
  // pošta zvlášť (jako karta Pošta na PC): co čeká a nepřečtené; když je vyřízená, sekce není
  if (!stav.posta || ps.celkem) {
    h += '<section class="pozornost pozornost--posta"><div class="pozornost__hlava"><h2>Pošta</h2>' +
      (ps.celkem ? '<span class="pilulka-oranz cisla">' + ps.celkem + '</span>' : '') + '</div>';
    if (!stav.posta) h += '<div class="card">' + (stav.chyby.posta ? chybaHtml(stav.chyby.posta, 'data-posta-znovu') : kostra(2)) + '</div>';
    else {
      const n = ps.aktualizace.length;
      h += (ps.seznam.length ? '<ul>' + ps.seznam.slice(0, 5).map((m) => pozorKartaHtml({ typ: 'posta', x: m })).join('') + '</ul>' : '') +
        (n ? '<button type="button" class="dl-posta__aktualizace" data-cil="posta" data-filtr-posty="neprectene" data-kategorie-posty="aktualizace">' + IKONY.info +
          '<span>' + n + ' ' + tvar(n, 'nepřečtený', 'nepřečtené', 'nepřečtených') + ' v Aktualizacích</span>' + IKONY.vpravo + '</button>' : '') +
        '<div class="pozornost__dalsi"><button type="button" class="btn btn--ghost" data-cil="posta" data-filtr-posty="vse">Celá pošta' +
          (ps.seznam.length > 5 ? ' · ' + (ps.seznam.length - 5) + ' další' : '') + '</button></div>';
    }
    h += '</section>';
  }
  return h;
}

// ---------------------------------------------------------------- Knihovna (js/knihovna.js – načte se až na své stránce)
// Michal 11. 10.: filmy, seriály, knihy a rešerše „ať se vzdělávám a mám svoji knihovnu“. Modul se stáhne a spustí až při
// prvním otevření stránky (nebo „+“ → Do knihovny, výsledku hledání) – start aplikace na něj nečeká, do té doby kostra.
// Klepnutí, psaní a klávesy mu app.js předává, jen když je načtený (klikKnihovna, vstupKnihovna, klavesaKnihovna).
let knihovnaModul = null, knihovnaSlib = null;
function knihovna(fn) {
  if (!knihovnaSlib) {
    knihovnaSlib = import('./knihovna.js')
      .then((m) => { knihovnaModul = m; stav.chyby.knihovnaModul = null; zmeneno(); return m; })
      .catch((e) => { knihovnaSlib = null; stav.chyby.knihovnaModul = e; zmeneno(); return null; });
  }
  return knihovnaSlib.then((m) => { if (m && fn) fn(m); return m; });
}
let knihovnaCekaOd = 0;
function vykresliKnihovnu(el) {
  if (knihovnaModul) { knihovnaModul.vykresliKnihovnu(el); return; }
  const chyba = stav.chyby.knihovnaModul;
  // modul se po startu přednačte (js/pripravenost.js); když se stránka otevře dřív, načte se ze zařízení za desítky ms –
  // kostřička až po 0,3 s, ať při otevření s daty z minula neblikne (Michal 18. 10.: „ať je to vše hned“)
  if (!knihovnaCekaOd) knihovnaCekaOd = Date.now();
  const kostraTed = Date.now() - knihovnaCekaOd > 300;
  if (!chyba && !kostraTed) setTimeout(zmeneno, 320);
  nastavHtml(el, chyba ? '<section class="card">' + chybaHtml({ message: 'Knihovna se nenačetla – zkontroluj připojení.' }, 'data-kn-modul-znovu') + '</section>'
    : kostraTed ? '<section class="card">' + kostra(5) + '</section>' : '');
  if (!chyba) knihovna();
}
// ---------------------------------------------------------------- Tréninky (js/treninky.js – studnice cviků, načte se až na své stránce)
let treninkyModul = null, treninkySlib = null;
function vykresliTreninky(el) {
  if (treninkyModul) { treninkyModul.vykresliTreninky(el); return; }
  if (!treninkySlib) {
    treninkySlib = import('./treninky.js')
      .then((m) => { treninkyModul = m; zmeneno(); return m; })
      .catch(() => { treninkySlib = null; nastavHtml(el, '<section class="card">' + chybaHtml({ message: 'Tréninky se nenačetly – zkontroluj připojení.' }) + '</section>'); });
  }
  if (!el.firstChild) nastavHtml(el, '<section class="card">' + kostra(5) + '</section>');
}

// ---------------------------------------------------------------- Cesťáky (js/cestaky.js – cestovné na venkovní zápasy, načte se až na své stránce)
let cestakyModul = null, cestakySlib = null;
function vykresliCestaky(el) {
  if (cestakyModul) { cestakyModul.vykresliCestaky(el); return; }
  if (!cestakySlib) {
    cestakySlib = import('./cestaky.js')
      .then((m) => { cestakyModul = m; zmeneno(); return m; })
      .catch(() => { cestakySlib = null; nastavHtml(el, '<section class="card">' + chybaHtml({ message: 'Cesťáky se nenačetly – zkontroluj připojení.' }) + '</section>'); });
  }
  if (!el.firstChild) nastavHtml(el, '<section class="card">' + kostra(5) + '</section>');
}

// ---------------------------------------------------------------- Archero (js/archero.js – herní účet z videí, statická data, načte se až na své stránce)
let archeroModul = null, archeroSlib = null;
function vykresliArchero(el) {
  if (archeroModul) { archeroModul.vykresliArchero(el); return; }
  if (!archeroSlib) {
    archeroSlib = import('./archero.js')
      .then((m) => { archeroModul = m; zmeneno(); return m; })
      .catch(() => { archeroSlib = null; nastavHtml(el, '<section class="card">' + chybaHtml({ message: 'Archero se nenačetlo – zkontroluj připojení.' }) + '</section>'); });
  }
  if (!el.firstChild) nastavHtml(el, '<section class="card">' + kostra(5) + '</section>');
}

// ---------------------------------------------------------------- Vzdělávání (js/vzdelavani.js – trenérské kurzy, načte se až na své stránce)
let vzdelavaniModul = null, vzdelavaniSlib = null;
function vykresliVzdelavani(el) {
  if (vzdelavaniModul) { vzdelavaniModul.vykresliVzdelavani(el); return; }
  if (!vzdelavaniSlib) {
    vzdelavaniSlib = import('./vzdelavani.js')
      .then((m) => { vzdelavaniModul = m; zmeneno(); return m; })
      .catch(() => { vzdelavaniSlib = null; nastavHtml(el, '<section class="card">' + chybaHtml({ message: 'Vzdělávání se nenačetlo – zkontroluj připojení.' }) + '</section>'); });
  }
  if (!el.firstChild) nastavHtml(el, '<section class="card">' + kostra(5) + '</section>');
}

/** Klepnutí na Knihovnu nebo Archero (pás, menu), když je otevřená jejich podstránka: zpět na seznam, u Archera na záložky. */
function naSeznamKnihovny(cil) {
  if (cil === 'archero') return stav.pohled === 'archero' && !!archeroModul && archeroModul.naSeznam();
  return cil === 'knihovna' && stav.pohled === 'knihovna' && !!knihovnaModul && knihovnaModul.naSeznam();
}
function klikKnihovna(el) {
  if (knihovnaModul) return knihovnaModul.klikKnihovna(el);
  if (el.hasAttribute('data-kn-modul-znovu')) { stav.chyby.knihovnaModul = null; knihovna(); zmeneno(); return true; }
  if (el.hasAttribute('data-kn-pridat')) { const druh = el.dataset.knDruh; knihovna((m) => m.otevriPridani(druh)); return true; }
  return false;
}

// ---------------------------------------------------------------- ovládání

document.addEventListener('click', (e) => {
  const el = e.target.closest('button, a[data-cil], [data-udalost]');
  if (!el || el.closest('#uvod')) return;
  if (miniModul && el.closest('#mini') && miniModul.klikMini(el)) return; // mini stránka (js/mini.js)
  obsluhaKliku(el);
});

/** Klepnutí na prvek aplikace – i z plovoucího okna (js/mini.js předá, co samo neobslouží: voda, doplněk, Obnovit). */
function obsluhaKliku(el) {
  if (el.hasAttribute('data-mini-sem')) { prepniMini(true); return; }
  // levý pás: připnout / odepnout; výběr sekce rozbalený pás sbalí (jinak by zakrýval otevřenou stránku)
  if (el.hasAttribute('data-rail-pripnout')) { prepniPripnuti(); return; }
  if (el.closest('#rail')) sbalRail();
  if (el.hasAttribute('data-zavrit-panel')) { zavriPanel(); return; }
  if (el.hasAttribute('data-menu')) { otevriMenu(); return; }
  if (el.dataset.menuCil) { const cil = el.dataset.menuCil; zavriAPak(() => { if (!naSeznamKnihovny(cil)) prejdi(cil); zmeneno(); }); return; }
  if (el.hasAttribute('data-studio')) { zavriAPak(() => { location.href = 'studio/'; }); return; }
  if (el.hasAttribute('data-menu-nastaveni')) { zavriAPak(() => nast.otevriNastaveni()); return; }
  if (el.hasAttribute('data-rychle')) { otevriRychle(); return; }
  if (el.dataset.rychleAkce) { const akce = el.dataset.rychleAkce; zavriAPak(() => rychlaAkce(akce)); return; }
  if (el.dataset.ukazPolozku) { schranka.ukazPolozku(el.dataset.ukazPolozku); return; }
  if (el.hasAttribute('data-pocasi')) { pocasi.ukazDetail(); return; }
  if (el.dataset.horiVlakno) { otevriHorici(el.dataset.horiVlakno); return; } // „1 hoří“ → rovnou ten e-mail
  if (hledat.klikHledat(el)) return;
  if (el.dataset.cil) {
    // proklik rovnou s filtrem (z čísel a karet na Přehledu); záložka Pošty jen u „nepřečtené v Aktualizacích“, jinak Primární
    if (el.dataset.filtrPosty) { stav.filtrPosty = el.dataset.filtrPosty; stav.kategoriePosty = el.dataset.kategoriePosty || 'primarni'; stav.stitekPosty = ''; }
    if (el.dataset.filtrPosty === 'hori') ukazUctyHoricich(horici());
    if (el.dataset.filtrSchranky) { stav.filtrSchranky = el.dataset.filtrSchranky; }
    if (naSeznamKnihovny(el.dataset.cil)) return;
    prejdi(el.dataset.cil);
    zmeneno();
    return;
  }
  if (el.hasAttribute('data-obnovit')) { rucneObnovuje = true; obnovVse(true); return; }
  if (el.hasAttribute('data-hledat')) { hledat.otevriHledani(); return; }
  if (el.hasAttribute('data-otevri-nastaveni')) { nast.otevriNastaveni(el.dataset.otevriNastaveni); return; }
  if (el.hasAttribute('data-nova-poznamka')) { schranka.zamerZapis(); return; }
  if (el.dataset.skocDen) {
    stav.kal.vybrany = Number(el.dataset.skocDen);
    kal.nactiKalendar();
    prejdi('kalendar');
    zmeneno();
    return;
  }
  // e-mail otevřený z Dnes na širokém okně patří do pohledu Pošta (seznam + detail vedle sebe)
  if (el.dataset.vlakno && stav.pohled !== 'posta' && window.matchMedia('(min-width: 1000px)').matches) prejdi('posta');
  if (klikKnihovna(el)) return;
  if (moje.klikMoje(el)) return;
  if (schranka.klikSchranka(el)) return;
  if (posta.klikPosta(el)) return;
  if (zdravi.klikZdravi(el)) return;
  if (reely.klikReely(el)) return;
  if (plakaty.klikPlakaty(el)) return;
  if (auto.klikAuto(el)) return;
  if (fotbal.klikFotbal(el)) return;
  if (udalost.klikUdalost(el)) return;
  if (kal.klikKalendar(el)) return;
  nast.klikNastaveni(el);
}
hooky.klik = obsluhaKliku;

document.addEventListener('input', (e) => {
  vstupAdresy(e);
  if (knihovnaModul && knihovnaModul.vstupKnihovna(e)) return;
  if (zdravi.vstupZdravi(e)) return;
  if (auto.vstupAuto(e)) return;
  if (reely.vstupReely(e)) return;
  if (plakaty.vstupPlakaty(e)) return;
  if (hledat.vstupHledat(e)) return;
  if (udalost.vstupUdalost(e)) return;
  if (moje.vstupMoje(e)) return;
  if (nast.vstupNastaveni(e)) return;
  if (schranka.vstupSchranka(e)) return;
  posta.vstupPosta(e);
});

// pravé tlačítko / dlouhé podržení na položce schránky nebo mé poznámce: malá nabídka (Smazat, Hotovo… – js/nabidka.js)
nabidka.pripoj((el) => schranka.nabidkaPolozky(el) || moje.nabidkaMoje(el));

// ---------------------------------------------------------------- [nabídka karet Přehledu – začátek bloku]
// Michal 11. 10.: pravé tlačítko / podržení na kartě Přehledu, kde nic konkrétnějšího nabídku nemá (e-mail, úkol, událost,
// doplněk, zápas… mají vlastní v modulech): Otevřít stránku a Obnovit jen tuto část. S účtem obnoví server jen tu oblast
// (kopie pak přijdou samy), bez účtu se čte přímo z motoru; zdraví a počasí vždy z motoru.
const KARTY_PREHLEDU = [ // [výběr prvku, stránka, název, co obnovit, 4. pád]
  ['#dl-posta, .pozornost--posta, #dnes-kpi [data-karta="posta"]', 'posta', 'Pošta', 'posta', 'poštu'],
  ['#dl-pozornost, #dl-moje, .dl-zapis, .hero, .pozornost', 'schranka', 'Schránka', 'schranka', 'schránku'],
  ['#dl-tyden', 'kalendar', 'Kalendář', 'kalendar', 'kalendář'],
  ['#dl-doplnky, #dl-piti, #dl-vaha, #dnes-kpi [data-cil="zdravi"], .mini-kpi[data-cil="zdravi"]', 'zdravi', 'Zdraví', 'zdravi', 'zdraví'],
  ['#dl-fotbal', 'fotbal', 'Fotbal', 'fotbal', 'zápasy'],
  ['#dl-reel, .ig-karta', 'reely', 'Reely', 'reely', 'reely'],
  ['#dnes-kpi [data-pocasi], .mini-kpi[data-pocasi]', '', 'Počasí', 'pocasi', 'počasí']
];

function obnovCast(cast) {
  rucneObnovuje = true; // kolečko u Obnovit, dokud se to nenačte
  const sUctem = ucet.zapnuty();
  if (cast === 'zdravi') zdravi.nactiZdravi(true);
  else if (cast === 'pocasi') pocasi.nactiPocasi(true);
  else if (sUctem) ucet.obnovNaServeru(true, [cast]);
  else if (cast === 'schranka') schranka.nactiSchranku();
  else if (cast === 'posta') posta.nactiPostu(true);
  else if (cast === 'kalendar') kal.nactiKalendar(true);
  else if (cast === 'fotbal') fotbal.nactiFotbal();
  else if (cast === 'reely') reely.nactiReely(true);
  zmeneno();
}

nabidka.pripoj((el, dotyk) => {
  // jen myš a klávesnice – podržení prstem na kartě patří označení textu a posouvání (konkrétní řádky mají nabídku i na dotyku)
  if (dotyk || stav.pohled !== 'dnes' || !el.closest('#p-dnes, #dnes-kpi')) return null;
  const k = KARTY_PREHLEDU.find((x) => el.closest(x[0]));
  if (!k) return null;
  const p = [k[1] ? { ikona: ikonaSekce(k[1]), text: 'Otevřít ' + k[2], fn: () => { prejdi(k[1]); zmeneno(); } }
    : { ikona: IKONY.polojasno, text: 'Celá předpověď', fn: () => pocasi.ukazDetail() }];
  p.push({ ikona: IKONY.obnovit, text: 'Obnovit jen ' + k[4], fn: () => obnovCast(k[3]) });
  return { nadpis: k[2], polozky: p };
});
// ---------------------------------------------------------------- [nabídka karet Přehledu – konec bloku]

document.addEventListener('change', (e) => { if (!auto.zmenaAuto(e) && !reely.vstupReely(e) && !plakaty.vstupPlakaty(e) && !posta.zmenaPosta(e) && !udalost.zmenaUdalost(e) && !kal.zmenaKalendar(e)) nast.zmenaNastaveni(e); });

function pise(e) {
  const t = e.target;
  return t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
}

document.addEventListener('keydown', (e) => {
  // Ctrl+Shift+A (⌘⇧A) = mini přehled ↔ celá aplikace (jen PC; v záložce Chromu tu zkratku bere Chrome – v nainstalované aplikaci jde)
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && !e.altKey && e.code === 'KeyA' && naPc() && jePripojeno() && window.asistentBezi) {
    e.preventDefault();
    if (miniRezim) prepniMini(false); else if (horniPanel()) zavriAPak(() => prepniMini(true)); else prepniMini(true);
    return;
  }
  if ($('aplikace').hidden) return;
  if (klavesaAdresy(e)) return;
  if (zdravi.klavesaZdravi(e)) return; // Enter v poli váhy = Zapsat
  if (auto.klavesaAuto(e)) return; // Enter v okně tankování / výdaje = Zapsat
  if (moje.klavesaMoje(e)) return; // Enter v poli Moje poznámky = Přidat
  if (schranka.klavesaSchranka(e)) return; // Enter na PC v poli odpovědi Claudovi = Odeslat (Shift+Enter nový řádek)
  if (knihovnaModul && knihovnaModul.klavesaKnihovna(e)) return; // Enter v okně Přidat do knihovny, Esc v hledání knihovny
  // Ctrl/Cmd+K = hledání (všude)
  if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'k') { e.preventDefault(); hledat.otevriHledani(); return; }
  // Ctrl/Cmd+Enter uloží poznámku nebo odešle e-mail
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
    if (e.target.matches('[data-zapis]')) { e.preventDefault(); e.target.closest('.zapis').querySelector('[data-ulozit]').click(); }
    else if (e.target.closest('[data-panel="psani"]')) { e.preventDefault(); const t = document.querySelector('[data-panel="psani"] [data-odeslat]'); if (t) t.click(); }
    return;
  }
  if (e.key === 'Escape' && horniPanel()) { zavriPanel(); return; }
  if (hledat.klavesaHledat(e)) return;
  if (pise(e) || e.ctrlKey || e.metaKey || e.altKey) return;
  // jednoduché klávesy (PC, iPad s klávesnicí)
  if (e.key === '/') { e.preventDefault(); hledat.otevriHledani(); return; }
  if (!horniPanel() && /^[1-9]$/.test(e.key)) { const s = SEKCE.filter(vNabidce)[Number(e.key) - 1]; if (s) prejdi(s[0]); return; }
  if (!horniPanel() && stav.pohled === 'kalendar' && e.key.toLowerCase() === 'n') { udalost.otevriFormular({ den: stav.kal.vybrany }); return; }
  if (posta.klavesaPosta(e)) e.preventDefault();
});

// #mini v adrese (ruční změna, Zpět) → mini, bez něj celá aplikace
window.addEventListener('hashchange', () => {
  if (!window.asistentBezi) return;
  if (location.hash === '#mini') prepniMini(true); else if (miniRezim && !/^#(knihovna|archero)\//.test(location.hash)) prepniMini(false);
});

// odchod z aplikace (do pozadí, zavření, přenačtení): snímek pro okamžitý start příště (js/start.js)
window.addEventListener('pagehide', ulozSnimek);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') ulozSnimek();
  if (document.visibilityState === 'visible' && jePripojeno() && Date.now() - stav.naposledy > 60000) {
    // po delší pauze (aplikace v pozadí) zase ukázat, co je nového
    if (Date.now() - stav.naposledy > 30 * 60000) novinkyUkazany = false;
    obnovVse(false);
  }
  // pomalé oblasti, které mezitím zestárly (telefon nejdřív po 10 min od posledního přednačtení – js/pripravenost.js)
  if (document.visibilityState === 'visible' && jePripojeno() && window.asistentBezi) pripravenost.poNavratu();
});
window.addEventListener('online', () => { zmeneno(); if (jePripojeno()) { obnovVse(false); if (window.asistentBezi) pripravenost.poNavratu(); } });
window.addEventListener('offline', zmeneno);
// telefon ↔ iPad/PC (otočení, změna okna): jiná hlavička a přehled Dnes; přes 1180 px celý / úzký levý pás
TELEFON.addEventListener('change', zmeneno);
SIROKY.addEventListener('change', () => { sbalRail(); zmeneno(); });
// klepnutí vedle vysunutého menu ho zavře; stejně okna s zavritMimo (detail reelu, skupiny, nový příběh bez fotky – Michal 16. 10.)
document.querySelector('#panely .panel-pozadi').addEventListener('click', () => {
  const h = horniPanel();
  if (h && (h.id === 'menu' || (typeof h.zavritMimo === 'function' ? h.zavritMimo() : h.zavritMimo))) zavriPanel();
});

// ---------------------------------------------------------------- spuštění

nast.aplikujVzhled();
if (jePripojeno()) start(); else { ucet.dokonciSmazani(); nast.vykresliUvod(start); }
// service worker, nová verze a záchrana při prázdné obrazovce: js/start.js (běží i bez modulů)
