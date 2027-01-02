// Archero: klikání po stránkách témat. Spuštění: NODE_PATH=…/kbz_tipovacka/testy/node_modules [JEN=pc|mobil] node testy/test_archero_stranky.js
// Michal 2. 1. 2027: „když kliknu na tu danou věc, tak to chci mít jako jednu stránku, a ne jen jako malé okno“, „mám k tridentu 10 různých kapitol“.
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const KOREN = path.join(__dirname, '..'), MOTOR = 'https://script.google.com/macros/s/TEST-motor/exec';
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.json': 'application/json', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((q, r) => { const c = path.join(KOREN, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); if (!fs.existsSync(c) || fs.statSync(c).isDirectory()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': (T[path.extname(c)] || 'application/octet-stream') + '; charset=utf-8' }); fs.createReadStream(c).pipe(r); });
let chyb = 0, dobre = 0; const ok = (p, t) => { if (p) dobre++; else { chyb++; console.log('CHYBA ' + t); } };

async function projdi(b, jm, w, h, url) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', colorScheme: 'light', timezoneId: 'Europe/Prague' });
  await ctx.addInitScript(([u, k]) => { try { localStorage.setItem('asistent.pripojeni', JSON.stringify({ url: u, klic: k })); } catch (e) { /* nic */ } }, [MOTOR, 'k'.repeat(64)]);
  const p = await ctx.newPage(); p.setDefaultTimeout(6000); p.on('pageerror', (e) => ok(false, jm + ' chyba stránky: ' + e.message));
  await p.route(MOTOR + '**', (r) => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: '{"ok":false,"chyba":"zkouška"}' }));
  const tema = () => p.evaluate(() => { const a = document.querySelector('#p-archero:not([hidden]) .ar-tm'); return a ? a.dataset.arTema : ''; });
  const naTemu = (id) => p.waitForFunction((x) => { const a = document.querySelector('#p-archero .ar-tm'); return (a ? a.dataset.arTema : '') === x; }, id).then(() => true, () => false);
  let v; const posun = () => p.evaluate(() => Math.round(window.scrollY)), klid = () => p.waitForTimeout(250);
  const videt = (id) => p.evaluate((x) => { const e = document.getElementById('ar-o-' + x); if (!e) return null; const r = e.getBoundingClientRect(); return r.top > -20 && r.top < innerHeight * 0.6 ? true : 'top ' + Math.round(r.top); }, id);
  const zalozka = () => p.evaluate(() => { const a = document.querySelector('#p-archero .ar-obsah'); return a && a.dataset.cast; });
  const hledej = async (t) => { await p.fill('#p-archero [data-ar-hledat]', t); await p.waitForFunction(() => document.querySelector('#p-archero .ar-obsah').dataset.cast === 'hledani'); };

  // 1) Přehled → Trident → další stránka → dvakrát Zpět: stejná záložka i místo, žádné okno
  await p.goto(url + '/#archero'); await p.waitForFunction(() => !!window.asistentOtevri); await p.evaluate(() => window.asistentOtevri('archero'));
  await klid(); ok(await zalozka() === 'postava' && (await p.innerText('.ar-zalozky .active, .ar-zalozky [aria-pressed="true"], .ar-zalozky [aria-selected="true"]')) === 'Přehled', jm + ' Archero začíná Přehledem');
  ok(await p.locator('#p-archero .ar-obsah [data-ar-ukol]').count() === 0, jm + ' na Přehledu se nic neodškrtává');
  const ted = await p.$$eval('#p-archero .ar-tedm button', (x) => x.map((e) => e.dataset.arStranka)); ok(ted.length > 1 && ted.length <= 6, jm + ' Co teď má nejvýš 6 kroků: ' + ted.length);
  for (const kam of ted) { const [id, od] = kam.split('/'); await p.locator('#p-archero .ar-tedm [data-ar-stranka="' + kam + '"]').first().click(); ok(await naTemu(id), jm + ' Co teď → ' + kam); if (od) { await p.waitForTimeout(450); ok((v = await videt(od)) === true, jm + ' Co teď skočí na ' + kam + ', ' + v); } await p.goBack(); await naTemu(''); await klid(); }
  await p.click('[data-ar-zalozka="farma"]'); await klid(); ok(await p.locator('.ar-denm li').count() >= 6 && await p.locator('#p-archero .ar-obsah [data-ar-ukol]').count() === 0, jm + ' Farmení: Každý den je obyčejný seznam');
  await p.evaluate(() => document.querySelector('[data-cil="archero"], [data-menu-cil="archero"]').click()); await klid(); ok(await zalozka() === 'postava', jm + ' klepnutí na Archero v menu vrátí Přehled, je ' + await zalozka());
  await p.evaluate(() => window.asistentOtevri('archero')); await p.click('[data-ar-zalozka="farma"]'); await p.fill('#p-archero [data-ar-hledat]', 'wukong'); await p.evaluate(() => window.asistentOtevri('zdravi')); await klid(); await p.evaluate(() => window.asistentOtevri('archero')); await klid();
  ok(await zalozka() === 'postava' && await p.inputValue('#p-archero [data-ar-hledat]') === '', jm + ' po návratu z jiné stránky aplikace zase Přehled bez hledání, je ' + await zalozka());
  const sel = '#p-archero .ar-obsah [data-ar-stranka="trident"]'; await p.evaluate(() => { window.addEventListener('click', () => { window.__posunKliku = Math.round(window.scrollY); }, { capture: true }); });
  await p.locator(sel).first().click(); const puvodne = await p.evaluate(() => window.__posunKliku); ok(await naTemu('trident'), jm + ' Postava → Trident otevře stránku'); await klid();
  ok(await p.evaluate(() => !document.querySelector('[data-panel^="ar-"]')), jm + ' Trident není okno'); ok(await posun() === 0, jm + ' stránka začíná nahoře');
  ok(/#archero\/trident$/.test(p.url()), jm + ' adresa ' + p.url()); ok(/^Trident · Archero/.test(await p.title()), jm + ' titulek');
  await p.evaluate(() => window.scrollTo(0, 900)); await klid(); const naTridentu = await posun();
  await p.evaluate(() => document.querySelector('#p-archero .ar-tm [data-ar-stranka="athena"], #p-archero .ar-tm [data-ar-stranka="warbracer"]').click()); await klid(); const druha = await tema();
  ok(druha && druha !== 'trident', jm + ' z Tridentu na další stránku: ' + druha);
  await p.goBack(); ok(await naTemu('trident'), jm + ' Zpět na Trident'); await klid(); ok(Math.abs(await posun() - naTridentu) < 60, jm + ' Zpět vrátí místo na Tridentu ' + await posun() + ' × ' + naTridentu);
  await p.click('#p-archero [data-ar-zpet]'); ok(await naTemu(''), jm + ' tlačítko Zpět na záložku'); await klid(); ok(await zalozka() === 'postava', jm + ' záložka Postava'); ok(Math.abs(await posun() - puvodne) < 60, jm + ' místo na Postavě ' + await posun() + ' × ' + puvodne);

  // 2) hledání: „trident“ = stránka nahoře, „trident barva“ = oddíl; Zpět vrátí dotaz
  await hledej('trident'); const prvni = p.locator('#p-archero [data-ar-vysledek]').first(); ok((await prvni.locator('b').innerText()) === 'Trident', jm + ' hledání trident: první výsledek je stránka'); await prvni.click(); ok(await naTemu('trident'), jm + ' výsledek otevře Trident');
  await p.goBack(); await klid(); ok(await p.inputValue('#p-archero [data-ar-hledat]') === 'trident' && await zalozka() === 'hledani', jm + ' Zpět vrátí hledání');
  await hledej('trident barva'); await p.locator('#p-archero [data-ar-vysledek]').first().click(); await naTemu('trident'); await p.waitForTimeout(500); ok((v = await videt('barvy')) === true, jm + ' „trident barva“ skočí na oddíl Barvy, ' + v);
  for (const [q, id] of [['warbracer', 'warbracer'], ['athena', 'athena'], ['giant umbrella', 'boss-giant-umbrella'], ['bossové', 'bossove']]) { await hledej(q); await p.locator('#p-archero [data-ar-vysledek]').first().click(); ok(await naTemu(id), jm + ' hledání ' + q + ' → ' + id + ' (je ' + await tema() + ')'); }

  // 3) odkaz na oddíl, obnovení, jedno přepínání Stručně / Podrobně
  await p.goto(url + '/?x=1#archero/trident/barvy'); ok(await naTemu('trident'), jm + ' odkaz na oddíl'); await p.waitForTimeout(600); ok((v = await videt('barvy')) === true, jm + ' odkaz skočí na Barvy, ' + v);
  await p.reload(); await naTemu('trident'); await p.waitForTimeout(600); ok((v = await videt('barvy')) === true, jm + ' obnovení stránky zůstane na Barvách, ' + v);
  const oddilu = () => p.evaluate(() => document.querySelectorAll('#p-archero .ar-odd[id]').length), plne = await oddilu();
  ok(await p.getAttribute('[data-ar-rezim="podrobne"]', 'aria-pressed') === 'true', jm + ' výchozí je Podrobně');
  await p.click('[data-ar-rezim="strucne"]'); await klid(); const strucne = await oddilu(); ok(strucne < plne, jm + ' Stručně má míň oddílů ' + strucne + ' < ' + plne);
  if (w < 700) await p.click('#p-archero [data-ar-obsah]');
  await p.click('#p-archero .ar-tm__obsah [data-ar-oddil="barvy"]'); await p.waitForTimeout(500); ok((v = await videt('barvy')) === true, jm + ' ve Stručně otevře Obsah schovaný oddíl'); ok(await p.getAttribute('[data-ar-rezim="strucne"]', 'aria-pressed') === 'true', jm + ' a nastavení zůstane Stručně');
  await p.evaluate(() => { location.hash = '#archero/boss-giant-umbrella'; }); await naTemu('boss-giant-umbrella'); ok(await p.getAttribute('[data-ar-rezim="strucne"]', 'aria-pressed') === 'true', jm + ' volba platí na všech stránkách');
  await p.click('[data-ar-rezim="podrobne"]'); await klid();

  // 4) úkol je jeden: splněný na stránce Trident je splněný i v Úkolech
  await p.evaluate(() => { location.hash = '#archero/trident/ukoly'; }); await naTemu('trident'); await p.waitForTimeout(400);
  const klic = await p.evaluate(() => { const e = document.querySelector('#ar-o-ukoly [data-ar-ukol$=":hotovo"], #ar-o-ukoly [data-ar-ukol]'); return e && e.dataset.arUkol; });
  ok(klic, jm + ' na Tridentu jsou úkoly');
  if (klic) {
    const id = klic.split(':').find((x) => x.length > 3) || klic;
    await p.evaluate((k) => document.querySelector('#ar-o-ukoly [data-ar-ukol="' + k + '"]').click(), klic); await klid();
    const ulozeno = await p.evaluate((x) => Object.keys(localStorage).some((k) => /archero/i.test(k) && (localStorage.getItem(k) || '').includes(x)), id);
    ok(ulozeno, jm + ' úkol ' + klic + ' je zapsaný ve společném stavu');
  }

  // 5) Ctrl K odjinud → schovaný oddíl; Zpět vrátí původní stránku aplikace
  if (w > 700) {
    await p.evaluate(() => window.asistentOtevri('kalendar')); await klid(); await p.keyboard.press('Control+k'); await klid(); await p.keyboard.type('trident barva'); await p.waitForSelector('[data-h-archero]'); await p.locator('[data-h-archero]').first().click();
    ok(await naTemu('trident'), jm + ' Ctrl K → Trident'); await p.waitForTimeout(600); ok((v = await videt('barvy')) === true, jm + ' Ctrl K → oddíl Barvy'); await p.goBack(); await p.waitForTimeout(400); ok(await p.evaluate(() => !document.getElementById('p-kalendar').hidden), jm + ' Zpět do Kalendáře');
  }
  await ctx.close();
}
(async () => {
  await new Promise((a) => srv.listen(0, a)); const b = await chromium.launch(), url = 'http://localhost:' + srv.address().port;
  await Promise.all([['pc', 1920, 1080], ['mobil', 390, 844]].filter((x) => !process.env.JEN || x[0] === process.env.JEN).map((x) => projdi(b, ...x, url).catch((e) => ok(false, x[0] + ' spadlo: ' + e.message.split('\n').slice(0, 3).join(' ') + (e.stack.match(/test_archero_stranky\.js:\d+/) || [''])[0]))));
  await b.close(); srv.close(); console.log(dobre + ' ok, ' + chyb + ' chyb'); process.exit(chyb ? 1 : 0);
})();
