// Service worker Studia (rozsah /studio/): celá aplikace z jedné uložené verze, aby na hřišti bez signálu fungovala.
// Data z motoru jdou mimo a nikdy se neukládají. Znaky soupeřů a písmo se uloží při prvním použití do vlastních
// mezipamětí, které nová verze nemaže. Mezipaměti Asistenta (bez předpony „studio-“) se nedotýká.
//
// VERZE a OTISKY = otisk obsahu souborů (všech dohromady a každého zvlášť): po každé změně `node testy/sw_verze.js --zapsat`. Nová verze
// stáhne jen soubory, které se změnily; ostatní si vezme z té předchozí. Pózy pantera, které nejsou v SOUBORY, se uloží až při použití.

const VERZE = 'studio-06d21e55582c';
const SOUBORY = [
  './', 'index.html', 'studio.css', 'manifest.webmanifest', 'sablony.json',
  'js/start.js', 'js/jadro.js', 'js/udaje.js', 'js/pamet.js', 'js/kresli.js', 'js/prehled.js', 'js/editor.js', 'js/sestava.js', 'js/hotovo.js',
  'js/chysta.js', 'js/chysta_data.js', 'js/chysta_ted.js', 'js/co_nas_ceka.js', 'js/vydani.js', 'js/okno_vydani.js', 'js/polozky.js', 'js/media.js', 'js/prohlizec.js', 'js/obalky.js', 'js/ig.js', 'js/oslavy.js',
  'js/tabulka.js', 'js/pohyb.js', 'js/video.js', 'pantery/pohyby.json',
  '../js/api.js', '../js/pomocne.js', '../js/ucet.js', '../js/plakat.js', '../js/plakat_data.js', '../js/ikony.js', '../js/pribeh_obrazek.js',
  'obr/dres.webp', 'obr/znak.webp', 'obr/ukazka.webp', 'pantery/pantery.json',
  'pantery/male/mava.webp', 'pantery/male/gol.webp', 'pantery/male/opira_se.webp', 'pantery/male/vykukuje_nad.webp', 'pantery/male/vykukuje_oci.webp', 'pantery/male/vykukuje_bok.webp',
  'ikony/ikona-192.png', 'ikony/apple-touch-icon.png'
];
const OTISKY = {'index.html': 'b61c18eb2f', 'studio.css': '900bb80852', 'manifest.webmanifest': '9c23b4f0c2', 'sablony.json': '407c2c334c', 'js/start.js': '2626f2d70c', 'js/jadro.js': '20f56908fe', 'js/udaje.js': '3548dbb089', 'js/pamet.js': '90c541a085', 'js/kresli.js': '999cdd00e2', 'js/prehled.js': 'd667da9f57', 'js/editor.js': '48294f0ea5', 'js/sestava.js': 'e3ae5d58e7', 'js/hotovo.js': 'a23a84294f', 'js/chysta.js': '2ef689117b', 'js/chysta_data.js': 'cc5105f700', 'js/chysta_ted.js': '7fe3920525', 'js/co_nas_ceka.js': '13c9ef5e7f', 'js/vydani.js': '87054e2657', 'js/okno_vydani.js': '2a77d29287', 'js/polozky.js': '773bca31df', 'js/media.js': 'e5857b1948', 'js/prohlizec.js': '083e956843', 'js/obalky.js': '0dc857ebdc', 'js/ig.js': 'a4db3284b4', 'js/oslavy.js': '3b530fbc08', 'js/tabulka.js': '850cfe6806', 'js/pohyb.js': '0e62f05149', 'js/video.js': 'a24189359a', 'pantery/pohyby.json': '42a0766337', '../js/api.js': '68203b2009', '../js/pomocne.js': 'da8ac4580a', '../js/ucet.js': 'b3fcad1225', '../js/plakat.js': 'be83011fa7', '../js/plakat_data.js': '6efee2512a', '../js/ikony.js': '4413b99325', '../js/pribeh_obrazek.js': '086f8b2461', 'obr/dres.webp': '935e5c4ee2', 'obr/znak.webp': '16cb4a42dc', 'obr/ukazka.webp': '316498ee1f', 'pantery/pantery.json': '15b7d92f75', 'pantery/male/mava.webp': 'fd75d15ee9', 'pantery/male/gol.webp': '40b6c5785d', 'pantery/male/opira_se.webp': '5298e8b252', 'pantery/male/vykukuje_nad.webp': '810c0bb0ce', 'pantery/male/vykukuje_oci.webp': 'c357b5d62d', 'pantery/male/vykukuje_bok.webp': 'b431dd62dc', 'ikony/ikona-192.png': '5edcf5d5f6', 'ikony/apple-touch-icon.png': '86a22d4d1e', 'pantery/bellingham.webp': '1c8519cd17', 'pantery/derby.webp': '5cf06d0ed2', 'pantery/gol.webp': '1e583c9b1b', 'pantery/haaland.webp': '91871390d8', 'pantery/letadlo.webp': '8d4eb3dbb7', 'pantery/mava.webp': '111e4ba19a', 'pantery/mbappe.webp': 'f948e3b324', 'pantery/opira_se.webp': '8bc595705b', 'pantery/palmer.webp': '1a13c02e95', 'pantery/poskakuje.webp': 'fb96efb0a6', 'pantery/rev.webp': 'cbf4fb6931', 'pantery/ronaldo.webp': '77348c757d', 'pantery/salto.webp': '07b1f7aec8', 'pantery/skluz.webp': '539b3ddc99', 'pantery/tanec.webp': 'fdf5d2041c', 'pantery/vykukuje_bok.webp': 'f296e84e3a', 'pantery/vykukuje_nad.webp': '27f178bc27', 'pantery/vykukuje_oci.webp': '05e300125b', 'pantery/zboku_mava.webp': '7e155528b7', 'pantery/znak.webp': '2d46e5e5b8', 'pantery/zpoza_kouka.webp': '2399a79035', 'pantery/zpoza_mava.webp': '2da6c74b59', 'pantery/zpoza_palec.webp': '5d475ad6b5', 'pantery/zpoza_raduje.webp': '4bc24ca610', 'pantery/male/bellingham.webp': '7f8441a32b', 'pantery/male/derby.webp': 'e6bebab0f1', 'pantery/male/haaland.webp': '916744629b', 'pantery/male/letadlo.webp': '807a88da20', 'pantery/male/mbappe.webp': 'e1099579ec', 'pantery/male/palmer.webp': '42bdb2e8cf', 'pantery/male/poskakuje.webp': '78d49d8709', 'pantery/male/rev.webp': 'c0d0bf04b8', 'pantery/male/ronaldo.webp': 'd9b7760f3d', 'pantery/male/salto.webp': 'd27808eabb', 'pantery/male/skluz.webp': '0671c0f3ee', 'pantery/male/tanec.webp': '473689e978', 'pantery/male/zboku_mava.webp': 'bb093235e8', 'pantery/male/znak.webp': '87a87d969d', 'pantery/male/zpoza_kouka.webp': '58d8bcfecb', 'pantery/male/zpoza_mava.webp': 'a5f3088630', 'pantery/male/zpoza_palec.webp': 'ec2c97c91a', 'pantery/male/zpoza_raduje.webp': 'd1052926cf', 'znaky/agroken-dorost.webp': 'e82a1dc914', 'znaky/blatnice.webp': '3ae392eac8', 'znaky/breclav.webp': '11aca221b0', 'znaky/brumovice.webp': 'cd032f7d90', 'znaky/bzenec.webp': 'f3f52375a6', 'znaky/charvatska-nova-ves.webp': '65b2562e22', 'znaky/damborice.webp': 'e16c3b7379', 'znaky/dolni-bojanovice.webp': 'a0912acaae', 'znaky/domanin.webp': '9b0174b202', 'znaky/dubnany.webp': 'da7cd8b7b9', 'znaky/hodonin.webp': 'd9c477be7e', 'znaky/hroznova-lhota.webp': '599a5d5fd0', 'znaky/hruba-vrbka.webp': 'bdb4752b0b', 'znaky/knezdub.webp': '04aafbc967', 'znaky/kostelec.webp': '19f5be9c07', 'znaky/kozojidky.webp': 'd3b2d9bbe0', 'znaky/krivky.webp': 'c1462e6b80', 'znaky/krumvir.webp': '4965a73d32', 'znaky/kyjov.webp': 'c5031a88d4', 'znaky/lanzhot.webp': '04d87e3b85', 'znaky/lipov.webp': '5492d55d31', 'znaky/luzice.webp': 'd729f19d5f', 'znaky/lysovice.webp': 'bcfc0694f7', 'znaky/milotice.webp': '8a345e7c42', 'znaky/moravsky-pisek.webp': 'b28425e1e0', 'znaky/mutenice.webp': '574394d68f', 'znaky/nasedlovice.webp': '7a063ec096', 'znaky/nikolcice.webp': '2cd7b92a81', 'znaky/nova-lhota.webp': '494c8fc1ca', 'znaky/orechov.webp': '6b7d2ba86c', 'znaky/petrov.webp': 'f2009c03fa', 'znaky/poddvorov.webp': '2a1520d028', 'znaky/podluzi.webp': '539d19f156', 'znaky/podoli.webp': '25d3c60652', 'znaky/prusanky.webp': 'd354138bce', 'znaky/ratiskovice.webp': '5cc24047b2', 'znaky/rohatec.webp': '5c72d59af1', 'znaky/sardice.webp': '513333f738', 'znaky/slatina.webp': '17877820c4', 'znaky/start-brno.webp': '61028108fd', 'znaky/straznice.webp': 'dea945849b', 'znaky/suchov.webp': 'f12f3bcdc4', 'znaky/temice.webp': '119b8761c6', 'znaky/tesany.webp': 'cc33de04e0', 'znaky/tvarozna-lhota.webp': 'f8873a07f1', 'znaky/uhersky-brod.webp': '4991aac5b6', 'znaky/vacenovice.webp': 'bceb7f2dc3', 'znaky/velka-nad-velickou.webp': 'a48589acfd', 'znaky/velke-pavlovice.webp': '8d3d2d555b', 'znaky/veseli-nad-moravou.webp': 'c1462e6b80', 'znaky/vnorovy.webp': '0371a00e95', 'znaky/vojkovice.webp': 'b56a210014', 'znaky/vyskov.webp': 'bcf2b0e0ce', 'znaky/zadovice.webp': '892de416d1', 'znaky/zarazice.webp': 'd1d879736c', 'znaky/zdanice.webp': 'dcb898f54e', 'znaky/zeravice.webp': '9138287b0a', 'znaky/zidlochovice.webp': '7384b16968'};
const ZNAKY = 'studio-znaky-2', PISMO = 'studio-pismo', PANTERY = 'studio-pantery', POHYB = 'studio-pohyb', ULOZENE = './__otisky';
const PISMO_CSS = 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,600;0,700;0,800;1,700;1,800&display=block&subset=latin-ext'; // stejně jako v index.html

self.addEventListener('install', (e) => {
  e.waitUntil(pismoDopredu().catch(() => null));
  e.waitUntil(nainstaluj().then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((l) => Promise.all(l.filter((k) => k.indexOf('studio-') === 0 && [VERZE, ZNAKY, PISMO, PANTERY, POHYB].indexOf(k) < 0).map((k) => caches.delete(k))))
    .then(() => caches.open(PANTERY)).then((c) => c.keys().then((l) => Promise.all(l.filter((r) => Object.values(OTISKY).indexOf(new URL(r.url).searchParams.get('o')) < 0).map((r) => c.delete(r))))) // přepracované pózy
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) { e.respondWith(zMezipameti(PISMO, e.request)); return; }
  if (url.origin !== self.location.origin) return;
  if (/\/plakat\/znaky\//.test(url.pathname)) { e.respondWith(zMezipameti(ZNAKY, e.request)); return; }
  const poza = (/\/studio\/((?:pantery|pantery\/male|znaky)\/[a-z0-9_-]+\.webp)$/.exec(url.pathname) || [])[1];
  if (poza && OTISKY[poza] && SOUBORY.indexOf(poza) < 0) { e.respondWith(zMezipameti(PANTERY, new Request(url.origin + url.pathname + '?o=' + OTISKY[poza]))); return; }
  e.respondWith(caches.open(VERZE).then((c) => c.match(e.request, { ignoreSearch: true })
    .then((r) => r || (e.request.mode === 'navigate' && /\/studio\//.test(url.pathname) ? c.match('index.html') : null))).then((r) => r || fetch(e.request)));
});

/** Soubory nové verze: nezměněné z předchozí, ostatní ze sítě. Pošle-li server některý ještě starý (web se zrovna nasazuje), instalace skončí
 *  chybou: dál běží celá předchozí verze a nová se zkusí při příštím otevření. Chybějící malý panter nevadí, stránka vezme velkého. */
async function nainstaluj() {
  const nova = await caches.open(VERZE), stare = [], ulozene = {};
  for (const k of (await caches.keys()).filter((x) => /^studio-[0-9a-f]{12}$/.test(x) && x !== VERZE)) { const c = await caches.open(k), r = await c.match(ULOZENE); if (r) stare.push({ c, otisky: await r.json() }); }
  const uloz = async (u) => {
    const f = u === './' ? 'index.html' : u, mam = stare.find((x) => x.otisky[f] === OTISKY[f]), stary = mam && await mam.c.match(u);
    if (stary) { ulozene[f] = OTISKY[f]; return nova.put(u, stary); }
    for (const cache of ['default', 'reload']) { // stránka je mohla stáhnout před chvílí – podruhé jen když otisk nesedí
      const r = await fetch(new Request(u, { cache }));
      if (!r.ok) throw new Error(u + ': HTTP ' + r.status);
      if (await otisk(f, r.clone()) === OTISKY[f]) { ulozene[f] = OTISKY[f]; return nova.put(u, r); }
    }
    throw new Error(u + ': web se právě nasazuje');
  };
  await Promise.all(SOUBORY.map((u) => uloz(u).catch((e) => { if (!/^pantery\/male\//.test(u)) throw e; })));
  await nova.put(ULOZENE, new Response(JSON.stringify(ulozene)));
}
async function otisk(f, r) { // jako testy/sw_verze.js
  const b = /\.(png|webp)$/.test(f) ? await r.arrayBuffer() : new TextEncoder().encode((await r.text()).replace(/\r\n/g, '\n'));
  return [...new Uint8Array(await crypto.subtle.digest('SHA-1', b))].map((x) => x.toString(16).padStart(2, '0')).join('').slice(0, 10);
}

/** Písmo do zařízení hned napoprvé: první otevření ještě nejde přes tuhle službu a na hřišti by pak bez signálu chybělo. */
async function pismoDopredu() {
  const cache = await caches.open(PISMO), css = await fetch(PISMO_CSS);
  if (!css.ok) return;
  const text = await css.clone().text(), nase = (text.match(/\/\* latin(-ext)? \*\/[^}]*/g) || [text]).join(''); // vietnamská sada se nestahuje
  const soubory = [...new Set(nase.match(/https:\/\/fonts\.gstatic\.com\/[^)'"]+/g) || [])];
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
