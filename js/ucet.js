// Účet Asistenta ve Firebase (projekt asistent-michal): přihlášení e-mailem a heslem a kopie dat ze serveru.
//
// - Nové zařízení: e-mail + heslo → adresa motoru a klíč se načtou z účtu (Firestore uzivatele/{uid}.pripojeni).
//   Připojené zařízení je tam po přihlášení samo uloží – odtud je bere i server.
// - Server (firebase/functions) každých 10 minut (6–23 h) a na požádání (obnovHned) zavolá motor a uloží kopie
//   do Firestore (uzivatele/{uid}/data). Aplikace je ukáže hned po otevření a změny dostává živě; na motor
//   (Apps Script, 2–10 s) čeká jen u akcí a u kopií, které nejsou aktuální.
// - Kopie se nepoužije, když je starší než 30 min (server nejede) nebo když po ní v tomhle zařízení proběhla změna
//   téže oblasti (archivace a otevření konverzace jen poštu, poznámka jen schránku…; neznámý zápis všechno) či přímé
//   čtení z motoru (Obnovit) – pak jde čtení na motor jako dřív. Server pak za 5 s obnoví jen změněné oblasti.
// - Zdraví a auto server nekopíruje: po zápisu (voda, doplňky, váha, tankování…) zapíše aplikace do účtu signál
//   (data/_signal = { zdravi: ms, auto: ms }) a ostatní zařízení si podle něj data hned načtou z motoru
//   (Michal 9. 10.: „na mobilu jsem přidal vodu a na PC to není – má to být aktuální hned“).
// - Kopie leží i v zařízení (trvalá mezipaměť Firestore, IndexedDB): po otevření platí hned a ze sítě přijdou jen změny.
//   Odhlášení účtu i Smazat data v zařízení ji smaže.
// Knihovny Firebase se stahují, až když je účet v zařízení zapnutý; bez účtu jede aplikace jen s motorem.

import { uloziste } from './pomocne.js';

const SDK = 'https://www.gstatic.com/firebasejs/12.19.0/';
// veřejná konfigurace webové aplikace Firebase – není tajná, přístup hlídá přihlášení a pravidla (firebase/firestore.rules)
const KONFIGURACE = { apiKey: 'AIzaSyCmDWoFls9B_ciy6Pr-8eqrE7wPAOiSdqo', authDomain: 'asistent-michal.firebaseapp.com', projectId: 'asistent-michal',
  appId: '1:411060741218:web:4fb0807954c0db35161d3b' };
const REGION = 'europe-west1';         // funkce v Belgii – vedle databáze (eur3)
const UCET = 'asistent.ucet';        // { email } – v tomhle zařízení je zapnutý účet (přihlášení drží Firebase)
const ODHLASENO = 'asistent.ucetOdhlaseny'; // účet tu byl, Michal ho odhlásil (připojení k motoru zůstalo)
const PLATNOST = 'asistent.kopie';   // { zmena: ms, primo: { id: ms } } – co v zařízení proběhlo po kopiích ze serveru
const MEZIPAMET = 'asistent.mezipamet'; // { pokusy } = odběry bez jediného snímku za sebou; { bez: ms } = do kdy jet jen s pamětí
const SMAZAT = 'ucet.smazatMezipamet'; // kopie v zařízení čekají na smazání (bez předpony asistent. – Odpojit ji nesmí zahodit)
const STOJI = 'asistent.serverStoji'; // naposledy ze sítě: server kopie přes den neobnovil (je vypnutý) → rovnou motor
const MAX_STARI = 30 * 60e3;         // starší kopie = server asi nejede → motor
const SERVER_STOJI = 24 * 3600e3;    // déle bez obnovy (v noci je to 8 h) = server je vypnutý
// fotbal, nastavení a reely server obnovuje jen jednou za hodinu / půl hodiny (mění se málo) – kopie platí déle
const MAX_STARI_ID = { info: 3 * 3600e3, fotbal: 3 * 3600e3, reely: 90 * 60e3, plakaty: 90 * 60e3 };
const REZERVA = 3e3;                 // hodiny zařízení a serveru se můžou o vteřinu dvě lišit
const OBNOVIT_PO = 4 * 60e3;         // starší kopie → při otevření požádat server o čerstvé
const CEKAT_NA_KOPIE = 4000;         // déle se při startu na Firebase nečeká (pak motor jako dřív)
const CEKAT_NA_UCET = 12e3;          // první čtení účtu při přihlášení (bez sítě to knihovna sama vzdá po 10 s)
const OBNOVA_PO_ZMENE = 2e3;         // po změně z aplikace server obnoví změněné kopie (víc klepnutí za sebou = jedna obnova)

// Které kopie zápis mění (ostatní zápisy: všechny – bezpečná výchozí volba). Zdraví a auto server nekopíruje – zápis
// kopie neovlivní a ostatním zařízením to hned řekne signál.
const KOPIE_ZAPISU = {
  poznamka: ['schranka'], polozka: ['schranka'],
  schrankaSmazat: ['schranka'], schrankaObnovit: ['schranka'], mojePridat: ['schranka'], mojeHotovo: ['schranka'], mojeSmazat: ['schranka'],
  // Připomenout = odložení e-mailu (archiv) + úkol do schránky (CEKA) – mění obojí
  vlakno: ['posta'], odeslat: ['posta'], oznacit: ['posta'], pripomenout: ['posta', 'schranka'], postaPresunout: ['posta'], postaPrectene: ['posta'],
  postaOznacit: ['posta'], // víc konverzací naráz, Beru na vědomí (10. 10.)
  navrhZahodit: ['posta'], navrhyNastavit: ['posta', 'info'], nastavPostu: ['posta', 'info'], podpisyUlozit: ['info'],
  udalostUlozit: ['kalendar'], udalostSmazat: ['kalendar'], zapasyImport: ['kalendar'], fotbalKalendar: ['kalendar', 'info', 'fotbal'],
  kalendarPridat: ['kalendar', 'info'], kalendarUpravit: ['kalendar', 'info'], kalendarOdebrat: ['kalendar', 'info'], kalendarZalozit: ['kalendar', 'info'],
  jmeninyUlozit: ['info'], skupinyHostuUlozit: ['info'], pocasiDomov: ['info'], reelStav: ['reely'], reelNaplanovat: ['reely'], reelZrusitPlan: ['reely'],
  plakatUlozit: ['plakaty'], plakatNastaveni: ['plakaty'], plakatPopisek: ['plakaty'], plakatPopisekUlozit: ['plakaty'], plakatObrazky: ['plakaty'],
  plakatNaplanovat: ['plakaty'], plakatZrusitPlan: ['plakaty'],
  // reely 15. 10.: úprava popisku, návrhy od Clauda, příběh z fotky (seznam a plán příběhů jsou v kopii reelů)
  reelPopisekUlozit: ['reely'], reelPopisekNavrhy: ['reely'], pribehNaplanovat: ['reely'], pribehZrusit: ['reely'],
  // skupiny lidí k označení (16. 10.) jsou v kopiích reelů i plakátů
  igSkupinaUlozit: ['reely', 'plakaty'], igSkupinaSmazat: ['reely', 'plakaty'], igJmenaUlozit: ['reely', 'plakaty'], igBezUctuUlozit: ['reely', 'plakaty'], igClovekSmazat: ['reely', 'plakaty'], igClovekObnovit: ['reely', 'plakaty'],
  // Studio (studio/): kopii na serveru nemá; ve značkách změn je počet návrhů ke schválení (řádek na Přehledu)
  studioUlozit: ['zmeny'], studioZrusit: ['zmeny'], studioSchvalit: ['zmeny'],
  studioReel: ['reely', 'zmeny'], studioReelZrusit: ['reely', 'zmeny'], studioDilUlozit: ['reely'], studioReelKrok: [],
  studioZmenit: ['reely', 'zmeny'], studioPribehZnovu: [], studioVzkaz: [], // změna smí návrh i schválit (i návrh na reel)
  studioKrok: [], studioHraci: [], studioZapas: [], studioYoutube: [], studioSada: [], studioSestava: [], studioFotkaTymuUlozit: [], studioPristupNovy: [], studioPristupUpravit: [], studioPristupZrusit: [],
  // krok zveřejnění na Instagram: aplikace ho posílá každých ~15 s – kopie zneplatní až změna stavu (js/ig.js zmenaOblasti)
  igKrok: [],
  // Knihovna: kopii na serveru nemá (čte se z motoru na své stránce) – zápis zneplatní jen značky změn, server je hned obnoví
  // a ostatní zařízení si podle zmeny.knihovna knihovnu načtou znovu
  knihovnaPridat: ['zmeny'], knihovnaMoje: ['zmeny'], knihovnaZrusit: ['zmeny'], knihovnaTip: ['zmeny'],
  treninkMoje: [], treninkUprava: [], treninkSmazat: [], treninkObnovit: [], cestakyUlozit: [], archeroUkolyUlozit: [], reelyPlanUlozit: [], reelUdelat: [], reelNachystat: [], reelDrahaUlozit: [], dilPopisekNavrhy: [], dilSnimekPoznamka: [], dilSnimkyPoslat: [], // Cesťáky a plán reelů kopii na serveru nemají // Tréninky kopii na serveru nemají (čtou se z motoru na své stránce)
  vaha: [], doplnky: [], pitiJidlo: [], jidloOdpoved: [], whoopPropojit: [], whoopOdpojit: [], zdraviKlic: [], upozorneniZapnout: [], upozorneniVypnout: [], upozorneniTest: []
};
const SIGNAL_ZAPISU = { vaha: 'zdravi', doplnky: 'zdravi', pitiJidlo: 'zdravi', jidloOdpoved: 'zdravi', whoopPropojit: 'zdravi', whoopOdpojit: 'zdravi' };
/** Oblasti kopií, které zápis mění ([] = žádné, null = všechny). */
function kopieZapisu(akce) { return /^auto/.test(akce) ? [] : KOPIE_ZAPISU[akce] || null; }
/** Signál pro ostatní zařízení po zápisu: 'zdravi' | 'auto' | ''. */
function signalZapisu(akce) { return /^auto/.test(akce) ? 'auto' : SIGNAL_ZAPISU[akce] || ''; }
/** Oblast kopie: kalendar_2026-10 → kalendar, ostatní podle id. */
const oblastKopie = (id) => (id.indexOf('kalendar_') === 0 ? 'kalendar' : id);

// čtení, která můžou přijít z kopie (bez dalších parametrů); kalendář podle mřížky měsíce.
// Zdraví a počasí server nechystá (zdravotní data jen na Disku, počasí podle polohy telefonu) – ty jdou vždy z motoru.
const Z_KOPIE = ['info', 'schranka', 'posta', 'fotbal', 'reely', 'zmeny', 'plakaty'];
// akce, které jen čtou – všechno ostatní mění data (i otevření konverzace: označí ji jako přečtenou)
export const CTENI = ['info', 'schranka', 'posta', 'kalendar', 'kalendare', 'pocasi', 'zdravi', 'fotbal', 'reely', 'dochazka', 'stitky',
  'postaDetaily', // pošta: přednačtení detailů posledních konverzací (nic neoznačí jako přečtené)
  'postaPriloha', // pošta: obsah přílohy pro náhled
  'tipyNahledy', 'tipNahled', 'tipVideo', // Rešerše AI: náhledy tipů
  'treninky', 'treninkyKarty', 'treninkCvik', 'treninkyNahledy', 'treninkNahled', 'treninkVideo', // Tréninky
  'cestaky', // Cesťáky (čtou se z motoru na své stránce)
  'vzdelavani', // Vzdělávání (kurzy – jen z motoru na své stránce)
  'archeroUkoly', // Archero → Co teď: zaškrtnuté úkoly (jen z motoru)
  'reelyPlan', // Reely → Plán, Zápasy, Nápady (jen z motoru, kopii na serveru nemá)
  'reelKlipy', 'reelKlip', 'dilObrazky', // editor drah v aplikaci (klipy dílu, náhled klipu), snímky karuselu v okně dílu
  'kontakty', 'hledat', 'postaStitek', 'postaKategorie', 'auto', 'upozorneni', 'autoUctenkaFoto', 'zmeny', 'plakaty',
  'igStav', // čtení bez kopie nic nezneplatní (igStav = průběh zveřejňování na Instagram, js/ig.js)
  'studioPristupy', 'studioData', 'studioObrazky', 'studioFotkaTymu', 'studioPlan', 'studioSnimky', 'studioReelVideo', 'studioPrace', // Studio (jen z motoru)
  'igSkupiny', // skupiny k označení (js/ig_skupiny.js) – jen když je kopie reelů ani plakátů nemá
  'knihovna', 'knihovnaReserse']; // Knihovna (js/knihovna.js) – jen z motoru, kopii na serveru nemá

const s = { fb: null, fbSlib: null, fnSlib: null, uzivatel: null, kopie: {}, server: null, pripraveno: null, odber: null, prvni: true,
  obnovuje: null, naposledyObnova: 0, casovac: 0, chyba: null, naKopie: [], naStav: [], naSignal: [],
  signal: {}, moje: {}, cekaVse: false, cekaJen: [], dalsi: null,
  mistni: null, mamMistni: null, vydano: false, jenPamet: false }; // kopie ze zařízení: slib, jeho splnění; aplikace už čtení dostala dřív, než se ozvala síť

export const nastaveno = () => !!KONFIGURACE.apiKey;
/** Účet tu byl a Michal ho odhlásil – připojení k motoru zůstalo, kód pro další zařízení ale až po přihlášení. */
export const odhlaseno = () => !!uloziste.cti(ODHLASENO);
export const zapnuty = () => nastaveno() && !!uloziste.cti(UCET);
export const prihlasen = () => !!s.uzivatel;
/** Kopie, kterou server přes den neobnovil. Stáří samo nestačí (zařízení mohlo být den vypnuté) – musí to říct síť, teď nebo minule. */
export const staraKopie = (kdy) => !!kdy && Date.now() - kdy > SERVER_STOJI && (!s.prvni || !!uloziste.cti(STOJI));

/** Pro Nastavení: e-mail, přihlášení, kdy server naposledy obnovil kopie a s jakými chybami. */
export function stavUctu() {
  return { nastaveno: nastaveno(), zapnuty: zapnuty(), email: (uloziste.cti(UCET) || {}).email || '', prihlasen: !!s.uzivatel,
    server: s.server, obnovuje: !!s.obnovuje, chyba: s.chyba };
}

/** fn(idy) – změnily se kopie, které se dají použít (aplikace je načte znovu); fn() – změnil se stav účtu;
 *  fn({ zdravi, auto }) – signál zápisu z jiného zařízení (i ten, co v účtu ležel při otevření). */
export function naKopie(fn) { s.naKopie.push(fn); }
export function naStav(fn) { s.naStav.push(fn); }
export function naSignal(fn) { s.naSignal.push(fn); }
function oznam(seznam, arg) { seznam.forEach((fn) => { try { fn(arg); } catch (e) { /* další posluchač */ } }); }

// ---------------------------------------------------------------- Firebase (stahuje se až při použití)

function nactiFirebase() {
  if (!s.fbSlib) {
    // funkce (obnovHned) se stahují až při první obnově na serveru – start čeká jen na přihlášení a databázi
    s.fbSlib = Promise.all(['firebase-app.js', 'firebase-auth.js', 'firebase-firestore.js'].map((f) => import(SDK + f)))
      .then(async ([app, auth, fs]) => {
        const a = app.initializeApp(KONFIGURACE);
        // bez okna/přesměrování Googlu (v aplikaci z plochy iPhonu nejde) – jen e-mail a heslo, přihlášení drží IndexedDB
        const ov = auth.initializeAuth(a, { persistence: [auth.indexedDBLocalPersistence, auth.browserLocalPersistence] });
        s.fb = { a, auth, fs, ov, db: otevriDb(fs, a) };
        if (uloziste.cti(SMAZAT)) await vymazDb(s.fb); // minule se to nestihlo; dokud databáze neběží, jde to
        return s.fb;
      })
      .catch((e) => { s.fbSlib = null; throw e; });
  }
  return s.fbSlib;
}

/**
 * Databáze s kopiemi i v zařízení (IndexedDB, víc oken naráz). Bez IndexedDB si knihovna sama vystačí s pamětí. Pojistka:
 * když odběr 3× za sebou nepřinese nic nebo knihovna spadne, jede zařízení týden jen s pamětí jako dřív.
 */
function otevriDb(fs, a) {
  s.jenPamet = Date.now() < ((uloziste.cti(MEZIPAMET) || {}).bez || 0);
  return s.jenPamet ? fs.getFirestore(a)
    : fs.initializeFirestore(a, { localCache: fs.persistentLocalCache({ tabManager: fs.persistentMultipleTabManager() }) });
}
const tydenBezMezipameti = () => uloziste.pis(MEZIPAMET, { bez: Date.now() + 7 * 864e5 });
window.addEventListener('unhandledrejection', (e) => {
  if (/FIRESTORE.*INTERNAL/i.test(String((e.reason && e.reason.message) || e.reason))) tydenBezMezipameti();
});

/** Slib nejdéle na ms: databáze v zařízení i stahování knihoven můžou uváznout, že neodpoví vůbec. */
const nejdele = (slib, ms) => Promise.race([slib, new Promise((ano, ne) => setTimeout(() =>
  ne(Object.assign(new Error('Firebase neodpovídá – zavři aplikaci, otevři ji a zkus to znovu.'), { code: 'uvazlo' })), ms))]);

/** Smaže kopie v zařízení (databáze nesmí běžet); nejvýš 3 s, jinak to dokončí příští otevření aplikace. */
function vymazDb(fb) {
  return Promise.race([fb.fs.clearIndexedDbPersistence(fb.db).then(() => uloziste.smaz(SMAZAT)).catch(() => { /* příště */ }),
    new Promise((hotovo) => setTimeout(hotovo, 3000))]);
}

/** Ukončí databázi (na další čtení by neodpověděla) a otevře novou; když uvázla, jede zařízení dál jen s pamětí. */
async function novaDb(fb) {
  if (s.odber) { s.odber(); s.odber = null; }
  try {
    await nejdele(fb.fs.terminate(fb.db), CEKAT_NA_KOPIE);
    if (uloziste.cti(SMAZAT)) await vymazDb(fb);
  } catch (e) { tydenBezMezipameti(); }
  fb.db = otevriDb(fb.fs, fb.a);
}

/** Smaže kopie dat ze serveru uložené v zařízení (odhlášení účtu, Smazat uložená data). */
export async function smazMezipamet() {
  uloziste.pis(SMAZAT, true);
  try { await (s.fb ? novaDb(s.fb) : nejdele(nactiFirebase(), CEKAT_NA_KOPIE)); } catch (e) { /* bez sítě: příště */ }
}

/** Dokončí smazání kopií, které se minule nestihlo (po odhlášení i v zařízení odpojeném od motoru). */
export function dokonciSmazani() {
  if (uloziste.cti(SMAZAT)) nactiFirebase().catch(() => { /* příště */ });
}

/** Firebase Functions (jen pro obnovHned) – až při prvním použití. */
function nactiFunkce() {
  if (!s.fnSlib) {
    s.fnSlib = Promise.all([nactiFirebase(), import(SDK + 'firebase-functions.js')])
      .then(([fb, fn]) => ({ fn, funkce: fn.getFunctions(fb.a, REGION) }))
      .catch((e) => { s.fnSlib = null; throw e; });
  }
  return s.fnSlib;
}

/** Při startu: obnoví přihlášení a začne odebírat kopie. Slib se splní po prvních kopiích ze serveru, nejpozději do 4 s;
 *  s.mistni dřív, jakmile jsou načtené kopie uložené v zařízení. */
export function spust() {
  if (!zapnuty()) {
    dokonciSmazani();
    return Promise.resolve();
  }
  if (!s.pripraveno) {
    const zarizeni = new Promise((hotovo) => { s.mamMistni = hotovo; });
    const kopie = nactiFirebase()
      .then((fb) => fb.ov.authStateReady().then(() => fb))
      .then((fb) => { s.uzivatel = zapnuty() ? fb.ov.currentUser : null; oznam(s.naStav); return s.uzivatel ? odebirej(fb) : null; })
      .catch((e) => { s.chyba = e; oznam(s.naStav); });
    s.pripraveno = Promise.race([kopie, new Promise((hotovo) => setTimeout(hotovo, CEKAT_NA_KOPIE))]);
    s.mistni = Promise.race([s.pripraveno, zarizeni]);
  }
  return s.pripraveno;
}

function odebirej(fb) {
  if (s.odber) return null;
  s.prvni = true;
  if (!s.jenPamet) {
    const pokusy = ((uloziste.cti(MEZIPAMET) || {}).pokusy || 0) + 1;
    if (pokusy < 3) uloziste.pis(MEZIPAMET, { pokusy }); else tydenBezMezipameti(); // první snímek to zruší
  }
  return new Promise((hotovo) => {
    // includeMetadataChanges: i server beze změny pošle snímek (fromCache: false) – jinak by se na něj čekalo 4 s
    s.odber = fb.fs.onSnapshot(fb.fs.collection(fb.db, 'uzivatele', s.uzivatel.uid, 'data'), { includeMetadataChanges: true }, (snimek) => {
      const zeZarizeni = snimek.metadata.fromCache, zmeny = snimek.docChanges();
      if (s.prvni && !s.jenPamet) uloziste.smaz(MEZIPAMET); // mezipaměť v zařízení funguje (i prázdná)
      if (!zmeny.length && (zeZarizeni || !s.prvni)) return; // jen stav spojení nebo potvrzení vlastního zápisu
      const zmenene = [];
      let signal = false;
      zmeny.forEach((z) => {
        const id = z.doc.id;
        if (id === '_stav') { s.server = z.type === 'removed' ? null : z.doc.data(); return; }
        if (id === '_signal') { s.signal = z.type === 'removed' ? {} : z.doc.data(); signal = true; return; }
        if (z.type === 'removed') delete s.kopie[id];
        else { s.kopie[id] = z.doc.data(); zmenene.push(id); }
      });
      s.chyba = null;
      // první kopie si čtení při startu vezmou samy (čekají na ně); co aplikace dostala dřív ze zařízení, dostane znovu
      const k = !s.prvni || s.vydano ? zmenene.filter(pouzitelna) : [];
      if (zeZarizeni) s.mamMistni();
      else {
        if (s.server && Date.now() - s.server.kdy > SERVER_STOJI) uloziste.pis(STOJI, true); else uloziste.smaz(STOJI);
        if (s.prvni) {
          s.prvni = false;
          hotovo();
          obnovStare(); // jsou-li staré, požádat server o čerstvější
        }
      }
      if (k.length) oznam(s.naKopie, k);
      if (signal) oznamSignal();
      oznam(s.naStav);
    }, (chyba) => {
      s.chyba = chyba; s.odber = null; hotovo(); oznam(s.naStav);
      if (chyba.code !== 'aborted') return;
      // jiné okno kopie v zařízení smazalo (odhlášení účtu, Smazat uložená data)
      if (!zapnuty()) Object.assign(s, { uzivatel: null, kopie: {}, server: null, pripraveno: null, prvni: true, vydano: false });
      else s.vydano = true; // co se změní, než se databáze znovu otevře, aplikace dostane
      novaDb(fb).then(() => (s.uzivatel ? odebirej(fb) : null)).catch(() => { /* do znovunačtení bez kopií */ });
    });
  });
}

// ---------------------------------------------------------------- kopie pro čtení

function platnost() { return uloziste.cti(PLATNOST) || { zmena: 0, zmeny: {}, primo: {} }; }
function potvrzeno(id) { return (s.server && s.server.potvrzeno && s.server.potvrzeno[id]) || 0; }

function pouzitelna(id) {
  const kdy = potvrzeno(id), p = platnost();
  // po změně (té oblasti, nebo neznámé = všeho) musí obnova začít až po ní (s rezervou na hodiny); po přímém čtení
  // stačí novější kopie
  const zmena = Math.max(p.zmena || 0, (p.zmeny || {})[oblastKopie(id)] || 0);
  return !!(s.kopie[id] && kdy && Date.now() - kdy < (MAX_STARI_ID[id] || MAX_STARI) && kdy > zmena + REZERVA && kdy > ((p.primo || {})[id] || 0));
}

/** Která kopie odpovídá čtení (nebo null). Kalendář: měsíc mřížky = 7 dní po jejím začátku (pondělí před 1. dnem). */
function idKopie(akce, data) {
  const navic = Object.keys(data).filter((k) => k !== 'znovu' && data[k] != null);
  if (Z_KOPIE.indexOf(akce) >= 0) return navic.length ? null : akce;
  if (akce === 'kalendar' && typeof data.od === 'number') {
    const d = new Date(data.od + 7 * 864e5);
    return 'kalendar_' + d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
  }
  return null;
}

/** Data z kopie ze serveru pro čtení akce, nebo undefined (→ motor). Při startu počká na kopie ze zařízení; když neplatí,
 *  i na první ze serveru (nejvýš 4 s). Když server naposledy stál, nečeká se na nic (až se rozjede, kopie přijdou živě). */
export async function kopie(akce, data) {
  if (!zapnuty()) return undefined;
  spust();
  if (s.prvni && uloziste.cti(STOJI)) { s.vydano = true; return undefined; }
  await s.mistni;
  const d = data || {};
  const id = idKopie(akce, d);
  if (!id) return undefined;
  if (s.prvni && !pouzitelna(id)) await s.pripraveno;
  if (s.prvni) s.vydano = true;
  if (!pouzitelna(id)) return undefined;
  const k = s.kopie[id];
  if (akce === 'kalendar' && !(k.parametry && k.parametry.od === d.od && k.parametry.do === d.do)) return undefined;
  let vysledek;
  try { vysledek = JSON.parse(k.json); } catch (e) { return undefined; }
  // čas vytvoření = kdy server naposledy ověřil, že kopie platí (beze změny obsahu se dokument nepřepisuje)
  if (vysledek && typeof vysledek === 'object' && typeof vysledek.ted === 'number') vysledek.ted = Math.max(vysledek.ted, potvrzeno(id));
  return vysledek;
}

/** Čtení jde přímo na motor: starší kopie téhož se už nepoužije (ukázala by starší data, než aplikace má). */
export function primeCteni(akce, data) {
  if (!zapnuty()) return;
  const id = idKopie(akce, data || {});
  if (!id) return;
  const p = platnost();
  p.primo = Object.assign({}, p.primo, { [id]: Date.now() });
  uloziste.pis(PLATNOST, p);
}

/** Změna z aplikace (před odesláním i po odpovědi motoru): kopie dotčených oblastí z doby před ní neplatí; server je
 *  za chvíli obnoví (jen ty oblasti). Zápis ke zdraví nebo k autu kopie nemění – nic se nezneplatní ani neobnovuje. */
export function poZmene(akce) {
  if (!zapnuty()) return;
  zneplatni(kopieZapisu(akce));
}

/** Data oblastí se změnila jinak než zápisem z aplikace (motor zveřejnil reel – aplikace to zjistila přímým čtením,
 *  js/ig.js): starší kopie neplatí a server je za chvíli obnoví, stejně jako po zápisu. */
export function zmenaOblasti(oblasti) {
  if (zapnuty() && Array.isArray(oblasti) && oblasti.length) zneplatni(oblasti);
}

/** oblasti = které kopie změna zneplatní ([] = žádné, null = všechny); server je za 2 s obnoví. */
function zneplatni(oblasti) {
  if (oblasti && !oblasti.length) return;
  const p = platnost(), ted = Date.now();
  if (!oblasti) p.zmena = ted;
  else { p.zmeny = Object.assign({}, p.zmeny); oblasti.forEach((o) => { p.zmeny[o] = ted; }); }
  uloziste.pis(PLATNOST, p);
  if (!oblasti) s.cekaVse = true;
  else oblasti.forEach((o) => { if (s.cekaJen.indexOf(o) < 0) s.cekaJen.push(o); });
  clearTimeout(s.casovac);
  s.casovac = setTimeout(() => {
    const jen = s.cekaVse ? null : s.cekaJen.slice();
    s.cekaVse = false;
    s.cekaJen = [];
    obnovNaServeru(true, jen);
  }, OBNOVA_PO_ZMENE);
}

/** Po zápisu ke zdraví / k autu: signál do účtu – ostatní zařízení si data hned načtou (viz naSignal). */
export function oznamZmenu(akce) {
  const oblast = signalZapisu(akce);
  if (!oblast || !zapnuty() || !s.uzivatel) return;
  const t = Date.now();
  s.moje[oblast] = t; // vlastní signál tohle zařízení znovu nenačítá
  nactiFirebase()
    .then((fb) => fb.fs.setDoc(fb.fs.doc(fb.db, 'uzivatele', s.uzivatel.uid, 'data', '_signal'), { [oblast]: t }, { merge: true }))
    .catch(() => { /* jen zrychlení – jiná zařízení to poznají podle značek změn ze serveru */ });
}

/** Signál z jiného zařízení (nebo ze starší relace) → posluchačům { oblast: ms } bez vlastních zápisů. */
function oznamSignal() {
  const cizi = {};
  Object.keys(s.signal || {}).forEach((o) => { if (typeof s.signal[o] === 'number' && s.signal[o] !== s.moje[o]) cizi[o] = s.signal[o]; });
  if (Object.keys(cizi).length) oznam(s.naSignal, cizi);
}

/** Požádá server o čerstvé kopie (funkce obnovHned); výsledek přijde živě přes odběr.
 *  jen = jen tyhle oblasti (po změně z aplikace, rychlé); bez něj všechno (vzdy: i fotbal, nastavení, reely). */
export function obnovNaServeru(vzdy, jen) {
  if (!zapnuty() || !s.uzivatel) return Promise.resolve();
  if (s.obnovuje) {
    // běží obnova, která mohla začít před změnou – po ní ještě jednou (jen změněné oblasti)
    if (jen !== undefined) s.dalsi = jen === null || s.dalsi === 'vse' ? 'vse' : Array.from(new Set((s.dalsi || []).concat(jen)));
    return s.obnovuje;
  }
  if (!vzdy && Date.now() - s.naposledyObnova < 60e3) return Promise.resolve();
  if (!jen) s.naposledyObnova = Date.now();
  const data = jen ? { vse: true, jen } : { vse: !!vzdy };
  s.obnovuje = nactiFunkce()
    .then((f) => f.fn.httpsCallable(f.funkce, 'obnovHned', { timeout: 120000 })(data))
    .then((r) => { s.chyba = null; return (r && r.data) || {}; })
    .catch((e) => { s.chyba = e; return null; })
    .finally(() => {
      s.obnovuje = null;
      oznam(s.naStav);
      const dalsi = s.dalsi;
      s.dalsi = null;
      if (dalsi) obnovNaServeru(true, dalsi === 'vse' ? null : dalsi);
    });
  oznam(s.naStav);
  return s.obnovuje;
}

/** Otevření / návrat do aplikace: jsou-li kopie starší než 4 minuty, požádat server o nové. */
export function obnovStare() {
  if (!zapnuty() || !s.uzivatel || s.prvni) return;
  if (Date.now() - ((s.server && s.server.kdy) || 0) > OBNOVIT_PO) obnovNaServeru(false);
}

// ---------------------------------------------------------------- přihlášení

function chybaPrihlaseni(e) {
  const kod = String((e && e.code) || '');
  if (/invalid-credential|wrong-password|user-not-found|invalid-email|invalid-login|missing-password/.test(kod)) return 'E-mail nebo heslo nesedí.';
  if (/too-many-requests/.test(kod)) return 'Moc pokusů – Firebase přihlašování na chvíli zablokoval. Zkus to za pár minut.';
  if (/network-request-failed/.test(kod)) return 'Firebase není dostupný (síť).';
  if (/user-disabled/.test(kod)) return 'Účet je vypnutý.';
  return 'Přihlášení se nepovedlo (' + (kod || (e && e.message) || 'neznámá chyba') + ').';
}

/** Přihlášení účtem; vrací připojení k motoru uložené v účtu (nebo null). Chyby česky. */
export async function prihlas(email, heslo) {
  let fb;
  try { fb = await nactiFirebase(); } catch (e) { throw new Error('Firebase se nenačetl – zkontroluj připojení k internetu.'); }
  try {
    s.uzivatel = (await fb.auth.signInWithEmailAndPassword(fb.ov, String(email || '').trim(), String(heslo || ''))).user;
  } catch (e) {
    throw new Error(chybaPrihlaseni(e));
  }
  uloziste.pis(UCET, { email: s.uzivatel.email || String(email).trim() });
  uloziste.smaz(ODHLASENO);
  const ctiUcet = () => nejdele(fb.fs.getDoc(fb.fs.doc(fb.db, 'uzivatele', s.uzivatel.uid)), CEKAT_NA_UCET);
  const doc = await ctiUcet().catch((e) => {
    if (e.code !== 'uvazlo' || s.jenPamet) throw e;
    tydenBezMezipameti(); // databáze v zařízení uvázla → podruhé jen s pamětí
    return novaDb(fb).then(ctiUcet);
  });
  const p = doc.exists() ? doc.data().pripojeni : null;
  s.pripraveno = null;
  spust();
  oznam(s.naStav);
  return p && p.url && p.klic ? { url: p.url, klic: p.klic } : null;
}

/** Ověří heslo přihlášeného účtu (před ukázáním klíče motoru); špatné heslo = chyba česky. */
export async function overHeslo(heslo) {
  if (!s.uzivatel) throw new Error('Účet není přihlášený.');
  const fb = await nactiFirebase();
  try {
    await fb.auth.reauthenticateWithCredential(s.uzivatel, fb.auth.EmailAuthProvider.credential(s.uzivatel.email, String(heslo || '')));
  } catch (e) {
    throw new Error(chybaPrihlaseni(e));
  }
}

/** Uloží adresu motoru a klíč do účtu (odtud je bere server a nová zařízení). */
export async function ulozPripojeni(p) {
  if (!s.uzivatel || !p || !p.url || !p.klic) return false;
  const fb = await nactiFirebase();
  await fb.fs.setDoc(fb.fs.doc(fb.db, 'uzivatele', s.uzivatel.uid), { pripojeni: { url: p.url, klic: p.klic }, upraveno: Date.now() }, { merge: true });
  // hned první kopie (obnova spuštěná při přihlášení mohla doběhnout dřív, než bylo připojení v účtu)
  (s.obnovuje || Promise.resolve()).then(() => obnovNaServeru(true));
  return true;
}

// ---------------------------------------------------------------- přímý přístup pro data mimo motor (WEDOS – js/wedos.js)
// Pracovní schránka WEDOS jde jen přes server (motor ji nečte): kopie data/wedos bez ohledu na stáří (jiný zdroj, na který
// by se dalo spadnout, není), funkce wedos (callable) a dokumenty účtu (nastavení uzivatele/{uid}.wedos, wedosDetaily).

const ROZEBRANE = new WeakMap(); // dokument kopie → rozebraný JSON (rozebírá se jednou za verzi, ne při každém čtení)

/**
 * Kopie ze serveru bez kontroly stáří: { data (rozebraný JSON), kdy (zápis), potvrzeno (kdy ji server ověřil), otisk } nebo
 * null. data je pořád týž objekt, dokud server nepošle novou verzi (úpravy v něm do té doby vydrží).
 */
export function kopieServeru(id) {
  const k = s.kopie[id];
  if (!k || typeof k.json !== 'string') return null;
  let data = ROZEBRANE.get(k);
  if (data === undefined) {
    try { data = JSON.parse(k.json); } catch (e) { data = null; }
    ROZEBRANE.set(k, data);
  }
  return data ? { data, kdy: k.kdy || 0, potvrzeno: potvrzeno(id), otisk: k.otisk || '' } : null;
}

/** Funkce Firebase (callable) jménem přihlášeného účtu; chyba nese českou zprávu ze serveru. */
export async function zavolej(nazev, data, casovyLimit) {
  if (!zapnuty() || !s.uzivatel) throw new Error('Nejdřív přihlas účet (Nastavení → Připojení).');
  const f = await nactiFunkce();
  const r = await f.fn.httpsCallable(f.funkce, nazev, { timeout: casovyLimit || 120000 })(data || {});
  return (r && r.data) || {};
}

/** Dokument účtu: bez cesty uzivatele/{uid}, jinak podsložka (např. 'wedosDetaily', id) → data nebo null. */
export async function ctiZUctu(...cesta) {
  if (!s.uzivatel) return null;
  const fb = await nactiFirebase();
  const d = await fb.fs.getDoc(fb.fs.doc(fb.db, 'uzivatele', s.uzivatel.uid, ...cesta));
  return d.exists() ? d.data() : null;
}

/** Pole do dokumentu účtu uzivatele/{uid} (merge) – pravidla pustí jen pripojeni, upraveno a wedos. */
export async function ulozDoUctu(pole) {
  if (!s.uzivatel) throw new Error('Nejdřív přihlas účet (Nastavení → Připojení).');
  const fb = await nactiFirebase();
  await fb.fs.setDoc(fb.fs.doc(fb.db, 'uzivatele', s.uzivatel.uid), Object.assign({}, pole, { upraveno: Date.now() }), { merge: true });
}

/** Odhlásí účet v tomhle zařízení (připojení k motoru zůstává, jen bez kopií ze serveru). */
export async function odhlas() {
  const mel = zapnuty() || !!s.uzivatel;
  if (zapnuty()) uloziste.pis(ODHLASENO, true);
  if (s.odber) { s.odber(); s.odber = null; }
  clearTimeout(s.casovac);
  uloziste.smaz(UCET);
  uloziste.smaz(PLATNOST);
  uloziste.smaz(STOJI);
  Object.assign(s, { kopie: {}, server: null, pripraveno: null, prvni: true, chyba: null, signal: {}, moje: {}, cekaVse: false, cekaJen: [], dalsi: null, vydano: false });
  import('./tipy_pamet.js').then((m) => m.vymaz()); // náhledy tipů v zařízení jen pro přihlášeného
  import('./krev.js').then((m) => m.vymaz()); // klíč ke krevním testům taky
  // i když Firebase přihlášení ještě neověřila; bez účtu není co odhlašovat ani mazat
  if (mel) await nejdele(nactiFirebase().then((fb) => fb.auth.signOut(fb.ov)), CEKAT_NA_KOPIE).catch(() => { /* odhlášení v zařízení stačí */ });
  s.uzivatel = null;
  if (mel) await smazMezipamet();
  oznam(s.naStav);
}
