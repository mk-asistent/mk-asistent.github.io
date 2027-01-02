// Service worker: aplikace se načte vždy celá z jedné uložené verze – moduly k sobě vždycky sedí a start je hned,
// i bez sítě. Novou verzi (jiná VERZE níž) prohlížeč stáhne celou na pozadí (install), pak převezme řízení a aplikace
// se sama znovu načte (js/start.js, controllerchange) → živá verze pár vteřin po otevření (Michal chce vždy live).
// Dřív šel každý soubor zvlášť ze sítě s limitem 3 s → při pomalé síti se míchaly soubory dvou verzí a aplikace
// (ES moduly) vůbec nenastartovala (5. 10.: „aplikace v mobilu se mi nezapíná“).
// Data z motoru (script.google.com) a z Firebase (googleapis.com) jdou mimo – nikdy se neukládají. Knihovny Firebase
// (gstatic.com, adresa s pevnou verzí) se uloží při prvním použití do vlastní mezipaměti a pak jdou ze zařízení – start
// v telefonu na ně nečeká na síť (Michal 9. 10.: „načtení stránky na sekundu“).
// Znaky klubů a QR na plakát (plakat/znaky, plakat/qr – 5,5 MB) se nepřednačítají: uloží se při prvním použití do vlastní
// mezipaměti „plakat-znaky-2“, kterou nová verze nemaže (znak s novým obsahem = nový název souboru).
//
// VERZE = otisk obsahu souborů aplikace: po každé změně `node testy/sw_verze.js --zapsat` (testy jinak selžou).

const VERZE = 'asistent-98e6fdf98d9c';
const SOUBORY = [
  './', 'index.html', 'app.css', 'manifest.webmanifest',
  'js/start.js', 'js/app.js', 'js/krouzky.js', 'js/api.js', 'js/pomocne.js', 'js/stav.js', 'js/ui.js', 'js/ikony.js', 'js/panely.js',
  'js/schranka.js', 'js/posta.js', 'js/kalendar.js', 'js/nastaveni.js', 'js/ukazka.js', 'js/grafy.js', 'js/hledat.js', 'js/udalost.js',
  'js/pocasi.js', 'js/zdravi.js', 'js/adresy.js', 'js/fotbal.js', 'js/rozbor.js', 'js/dochazka.js', 'js/reely.js', 'js/ucet.js', 'js/auto.js',
  'js/jidlo_odhad.js', 'js/jmeniny.js', 'js/plakaty.js', 'js/plakat.js', 'js/plakat_vzhled.js', 'js/plakat_data.js', 'plakaty.css', 'js/moje.js',
  'js/plakat_doplnky.js', 'js/plakat_doplnky_stranka.js', 'plakat_doplnky.css', // Plakáty: změna termínu, výsledky, nábor, rozpis (načtou se až po klepnutí)
  'js/nabidka.js',
  'js/wedos.js', // WEDOS – pracovní schránka přímo
  'js/bubliny.js', // bubliny a vyjeté karty (místo textových title)
  'js/ig.js', 'js/ig_prubeh.js', 'js/ig_navrhy.js', // průběh zveřejňování na Instagram (reely, plakáty, příběhy), návrhy popisků od Clauda
  'js/ig_skupiny.js', // skupiny lidí k označení na Instagramu
  'js/pribehy.js', 'js/pribeh_obrazek.js', // příběhy z fotek z telefonu
  'js/knihovna.js', 'js/knihovna_stranka.js', 'js/knihovna_data.js', 'js/tipy_pamet.js', 'knihovna.css', 'js/treninky.js', 'treninky.css', 'js/planek.js', 'js/planek_editor.js', 'planek.css', // Knihovna a Tréninky (filmy, knihy, rešerše) – knihovna.js a knihovna_stranka.js se načtou až na své stránce
  'js/cestaky.js', 'js/cestaky_vypocet.js', 'cestaky.css', // Cesťáky (cestaky.js se načte až na své stránce)
  'js/vzdelavani.js', 'vzdelavani.css', // Vzdělávání (vzdelavani.js se načte až na své stránce)
  'js/archero.js', 'js/archero_data.js', 'js/archero_stage.js', 'js/archero_hledat.js', 'js/archero_cil.js', 'js/archero_cil_data.js', 'js/archero_ukoly.js', 'js/archero_ukoly_data.js', 'js/archero_stranky.js', 'js/archero_vyroba.js', 'js/archero_boss_data.js', 'archero.css', // Archero – herní účet (načte se až na své stránce, obrázky archero/*.jpg ze sítě)
  'js/reely_plan.js', 'js/reely_plan_stranka.js', 'reely_plan.css', 'js/drahy_editor.js', 'drahy_editor.css', 'js/dil_okno.js', 'js/dil_karusel.js', // Reely → Plán, Zápasy, Nápady (načtou se až na záložce)
  'js/krev.js', // krevní testy – zašifrované heslem, rozšifruje až zařízení
  'js/pripravenost.js', // přednačtení a obnova pomalých oblastí na pozadí, „aktualizuji…“
  'js/priloha.js', // náhled přílohy e-mailu (PDF přes js/vendor/pdfjs-…, načte se až při klepnutí na přílohu)
  'js/pc.js', 'js/pc_vyber.js', 'js/mini.js', 'mini.css', // Asistent na PC – odznak, oznámení ve Windows, mini okno (načtou se až po startu / při použití)
  'ikony/ikona-192.png', 'ikony/apple-touch-icon.png'
];

// knihovny Firebase: verze je v adrese (js/ucet.js SDK) – nová verze = nová mezipaměť, stará se smaže
const FIREBASE = 'https://www.gstatic.com/firebasejs/12.19.0/';
const FIREBASE_CACHE = 'firebase-12.19.0';
// znaky klubů, QR a látka dresu na plakát – nová verze aplikace je nemaže
const ZNAKY = 'plakat-znaky-2'; // -2: od 30. 12. 2026 průhledné znaky (stará mezipaměť se smaže)
// knihovny v js/vendor (html2canvas, pdf.js – velké, načtou se až při použití): verze je v názvu souboru / složky,
// nová verze aplikace je nemaže; uloží se při prvním použití, pak jdou i bez sítě
const VENDOR = 'vendor';
// Studio (studio/) je samostatná aplikace s vlastním service workerem (studio/sw.js) a mezipamětmi „studio-…“ – tahle služba
// jeho adresy neobsluhuje (vrátila by na ně index.html Asistenta) a jeho mezipaměti nemaže
const STUDIO = new URL('studio', self.location.href).pathname;
const jeStudio = (adresa) => { const p = new URL(adresa).pathname; return p === STUDIO || p.indexOf(STUDIO + '/') === 0; };

self.addEventListener('install', (e) => {
  // cache: 'reload' – mimo mezipaměť prohlížeče, ať se nová verze neposkládá ze starých kusů
  e.waitUntil(caches.open(VERZE)
    .then((c) => c.addAll(SOUBORY.map((u) => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((klice) => Promise.all(klice.filter((k) => k !== VERZE && k !== FIREBASE_CACHE && k !== ZNAKY && k !== VENDOR && k.indexOf('studio-') !== 0).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (e.request.url.indexOf(FIREBASE) === 0) { e.respondWith(knihovnaFirebase(e.request)); return; }
  if (url.origin !== self.location.origin || jeStudio(url)) return;
  if (/\/plakat\/(znaky|qr|latka)\//.test(url.pathname)) { e.respondWith(znakPlakatu(e.request)); return; }
  if (/\/js\/vendor\//.test(url.pathname)) { e.respondWith(zMezipameti(VENDOR, e.request)); return; }
  e.respondWith(zUlozeneVerze(e.request));
});

/** Knihovna Firebase: ze zařízení, jinak ze sítě a uložit (jen úspěšnou odpověď). */
async function knihovnaFirebase(pozadavek) {
  const cache = await caches.open(FIREBASE_CACHE);
  const ulozena = await cache.match(pozadavek.url);
  if (ulozena) return ulozena;
  const odpoved = await fetch(pozadavek);
  if (odpoved.ok) cache.put(pozadavek.url, odpoved.clone()).catch(() => { /* příště */ });
  return odpoved;
}

/** Knihovna z js/vendor: ze zařízení, jinak ze sítě a uložit (jen úspěšnou odpověď). */
async function zMezipameti(nazev, pozadavek) {
  const cache = await caches.open(nazev);
  const ulozena = await cache.match(pozadavek, { ignoreSearch: true });
  if (ulozena) return ulozena;
  const odpoved = await fetch(pozadavek);
  if (odpoved.ok) cache.put(pozadavek, odpoved.clone()).catch(() => { /* příště */ });
  return odpoved;
}

/** Znak nebo QR plakátu: ze zařízení, jinak ze sítě a uložit (jen úspěšnou odpověď). */
async function znakPlakatu(pozadavek) {
  const cache = await caches.open(ZNAKY);
  const ulozeny = await cache.match(pozadavek, { ignoreSearch: true });
  if (ulozeny) return ulozeny;
  const odpoved = await fetch(pozadavek);
  if (odpoved.ok) cache.put(pozadavek, odpoved.clone()).catch(() => { /* příště */ });
  return odpoved;
}

async function zUlozeneVerze(pozadavek) {
  const cache = await caches.open(VERZE);
  const ulozene = await cache.match(pozadavek, { ignoreSearch: true }) ||
    (pozadavek.mode === 'navigate' ? await cache.match('index.html') : null);
  // soubory mimo aplikaci (soukromi.html, velké ikony): ze sítě
  return ulozene || fetch(pozadavek);
}

// Klepnutí na oznámení ve Windows (js/pc.js showNotification): okno aplikace, které běží, se ukáže a otevře tu věc (app.js
// otevriCil přes postMessage); když žádné neběží, otevře se nové s ?otevri=<cíl>. Ze služby jde okno ukázat jen tady (focus
// smí jen obsluha klepnutí na oznámení).
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const cil = (e.notification.data && e.notification.data.cil) || '';
  e.waitUntil((async () => {
    const okna = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).filter((c) => !jeStudio(c.url));
    const okno = okna.find((c) => c.focused) || okna.find((c) => c.visibilityState === 'visible') || okna[0];
    if (okno) {
      try { await okno.focus(); } catch (chyba) { /* okno se ukázat nedalo – zpráva i tak */ }
      okno.postMessage({ typ: 'asistent-oznameni', cil });
      return;
    }
    // jednorázový lístek (js/pomocne.js platiListek): podle něj aplikace pozná, že adresu neotevřela cizí stránka
    try { await (await caches.open('asistent-listek')).put('./listek', new Response(JSON.stringify({ cil, kdy: Date.now() }))); } catch (chyba) { /* e-mail se jen nabídne */ }
    await self.clients.openWindow('./' + (cil ? '?otevri=' + encodeURIComponent(cil) : ''));
  })());
});
