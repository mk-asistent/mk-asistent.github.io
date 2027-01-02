// Service worker Studia (rozsah /studio/): celá aplikace z jedné uložené verze, aby na hřišti bez signálu fungovala.
// Data z motoru jdou mimo a nikdy se neukládají. Znaky soupeřů a písmo se uloží při prvním použití do vlastních
// mezipamětí, které nová verze nemaže. Mezipaměti Asistenta (bez předpony „studio-“) se nedotýká.
//
// VERZE = otisk obsahu souborů: po každé změně `node testy/sw_verze.js --zapsat`.

const VERZE = 'studio-a0d6a7d8916d';
const SOUBORY = [
  './', 'index.html', 'studio.css', 'manifest.webmanifest', 'sablony.json',
  'js/start.js', 'js/jadro.js', 'js/udaje.js', 'js/pamet.js', 'js/kresli.js', 'js/prehled.js', 'js/editor.js', 'js/sestava.js', 'js/hotovo.js',
  'js/chysta.js', 'js/chysta_data.js', 'js/vydani.js', 'js/ig.js', 'js/oslavy.js',
  '../js/api.js', '../js/pomocne.js', '../js/ucet.js', '../js/plakat.js', '../js/plakat_data.js', '../js/ikony.js', '../js/pribeh_obrazek.js',
  'obr/dres.webp', 'obr/znak.webp', 'obr/ukazka.webp', 'pantery/pantery.json',
  'pantery/mava.webp', 'pantery/gol.webp', 'pantery/opira_se.webp', 'pantery/vykukuje_nad.webp', 'pantery/vykukuje_oci.webp', 'pantery/vykukuje_bok.webp',
  'pantery/ronaldo.webp', 'pantery/mbappe.webp', 'pantery/haaland.webp', 'pantery/bellingham.webp', 'pantery/palmer.webp', 'pantery/skluz.webp', 'pantery/letadlo.webp',
  'pantery/salto.webp', 'pantery/tanec.webp', 'pantery/derby.webp', 'pantery/poskakuje.webp', 'pantery/znak.webp', 'pantery/rev.webp',
  'ikony/ikona-192.png', 'ikony/apple-touch-icon.png'
];
const ZNAKY = 'studio-znaky-2', PISMO = 'studio-pismo';
const PISMO_CSS = 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,600;0,700;0,800;1,700;1,800&display=block&subset=latin-ext'; // stejně jako v index.html

self.addEventListener('install', (e) => {
  e.waitUntil(pismoDopredu().catch(() => null));
  e.waitUntil(caches.open(VERZE).then((c) => c.addAll(SOUBORY.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((l) => Promise.all(l.filter((k) => k.indexOf('studio-') === 0 && k !== VERZE && k !== ZNAKY && k !== PISMO).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) { e.respondWith(zMezipameti(PISMO, e.request)); return; }
  if (url.origin !== self.location.origin) return;
  if (/\/plakat\/znaky\//.test(url.pathname)) { e.respondWith(zMezipameti(ZNAKY, e.request)); return; }
  e.respondWith(caches.open(VERZE).then((c) => c.match(e.request, { ignoreSearch: true })
    .then((r) => r || (e.request.mode === 'navigate' && /\/studio\//.test(url.pathname) ? c.match('index.html') : null))).then((r) => r || fetch(e.request)));
});

/** Písmo do zařízení hned napoprvé: první otevření ještě nejde přes tuhle službu a na hřišti by pak bez signálu chybělo. */
async function pismoDopredu() {
  const cache = await caches.open(PISMO), css = await fetch(PISMO_CSS);
  if (!css.ok) return;
  const soubory = [...new Set((await css.clone().text()).match(/https:\/\/fonts\.gstatic\.com\/[^)'"]+/g) || [])];
  await Promise.all(soubory.map(async (u) => { if (await cache.match(u, { ignoreVary: true })) return; const r = await fetch(u); if (r.ok) await cache.put(u, r); }));
  await cache.put(PISMO_CSS, css);
}

/** Ze zařízení, jinak ze sítě a uložit. Styl písma přichází bez CORS (stav 0) – i ten se uloží. */
async function zMezipameti(nazev, pozadavek) {
  const cache = await caches.open(nazev), ulozena = await cache.match(pozadavek, { ignoreVary: true });
  if (ulozena) return ulozena;
  const odpoved = await fetch(pozadavek);
  if (odpoved.ok || odpoved.type === 'opaque') cache.put(pozadavek, odpoved.clone()).catch(() => { /* příště */ });
  return odpoved;
}
