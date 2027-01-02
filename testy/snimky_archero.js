// Archero: projde záložky a všechny stránky témat (přetečení, rozbité obrázky, překryvy karet, úzké sloupce tabulek, malá tlačítka na prst).
// node testy/snimky_archero.js [id…] → s id uloží i snímek celé stránky do testy/vystup. JEN=mobil|uzky|pc|siroky = jedna šířka, DIL=0/2 a 1/2 = půlka
// stránek (běhy jdou naráz), REZIM=strucne, TMA=1 tmavý vzhled.
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const KOREN = path.join(__dirname, '..'), VYSTUP = path.join(__dirname, 'vystup'), MOTOR = 'https://script.google.com/macros/s/TEST-motor/exec'; fs.mkdirSync(VYSTUP, { recursive: true });
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.json': 'application/json', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((q, r) => { const c = path.join(KOREN, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); if (!fs.existsSync(c) || fs.statSync(c).isDirectory()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': (T[path.extname(c)] || 'application/octet-stream') + '; charset=utf-8' }); fs.createReadStream(c).pipe(r); });

/** Běží ve stránce: seznam toho, co je na ní špatně. */
async function zmer() {
  const o = [], d = document.documentElement, kde = (x) => { const s = x.closest('.ar-odd'); return s ? s.id : ''; };
  if (d.scrollWidth > d.clientWidth + 1) o.push('přetéká ' + d.scrollWidth);
  const obr = [...document.querySelectorAll('#p-archero img')]; obr.forEach((i) => { i.loading = 'eager'; });
  await Promise.all(obr.map((i) => (i.complete ? 0 : new Promise((a) => { i.onload = i.onerror = a; setTimeout(a, 2500); })))); await new Promise((a) => setTimeout(a, 120));
  obr.forEach((i) => { if (i.isConnected && !i.naturalWidth) o.push('obrázek ' + i.getAttribute('src')); });
  if (/undefined|\[object/.test(document.querySelector('#p-archero').innerText)) o.push('v textu je undefined');
  document.querySelectorAll('.ar-tm .tabulka-obal').forEach((t) => {
    if (t.scrollWidth > t.clientWidth + 1) o.push('tabulka do strany ' + kde(t) + ' ' + t.scrollWidth + '>' + t.clientWidth);
    if (t.clientWidth > 780) o.push('široká tabulka ' + kde(t) + ' ' + t.clientWidth);
    const uz = [...t.querySelectorAll('tbody td, tbody th')].find((x) => x.clientWidth < 70 && x.innerText.length > 14); if (uz) o.push('úzká buňka ' + kde(t) + ' „' + uz.innerText.slice(0, 20) + '“');
  });
  document.querySelectorAll('.ar-tm button').forEach((x) => { const r = x.getBoundingClientRect(); if (r.width && r.height < (innerWidth < 700 ? 43 : 26)) o.push('nízké tlačítko ' + Math.round(r.height) + ' „' + x.innerText.slice(0, 24) + '“'); });
  const odd = [...document.querySelectorAll('.ar-tm .ar-odd')].map((x) => [x, x.getBoundingClientRect()]);
  odd.forEach(([x, r]) => { const e = [...x.querySelectorAll('*')].find((y) => { const q = y.getBoundingClientRect(); return q.width && q.right > r.right + 2 && !y.closest('.tabulka-obal'); }); if (e) o.push('přečnívá ' + x.id + ' .' + e.className); });
  odd.forEach(([x, a], i) => odd.slice(i + 1).forEach(([y, c]) => { if (a.left < c.right - 2 && c.left < a.right - 2 && a.top < c.bottom - 2 && c.top < a.bottom - 2) o.push('překryv ' + x.id + ' × ' + y.id); }));
  // štítek karty neleží přes její název
  document.querySelectorAll('.ar-tm .ar-karta').forEach((k) => { const z = k.querySelector('.ar-zn'), b = k.querySelector('.ar-karta__t b'); if (!z || !b) return; const a = z.getBoundingClientRect(), g = document.createRange(); g.selectNodeContents(b); for (const c of g.getClientRects()) if (c.width && c.right > a.left + 1 && c.left < a.right && c.bottom > a.top + 2 && c.top < a.bottom - 2) { o.push('štítek přes název „' + b.innerText + '“'); break; } });
  return [...new Set(o)].slice(0, 6);
}
(async () => {
  await new Promise((a) => srv.listen(0, a)); const b = await chromium.launch(), snimky = process.argv.slice(2), [dil, dilu] = (process.env.DIL || '0/1').split('/').map(Number); let chyb = 0, stranek = 0;
  for (const [jm, w, h] of [['mobil', 390, 844], ['uzky', 1500, 900], ['pc', 1920, 1000], ['siroky', 2560, 1300]].filter((x) => !process.env.JEN || x[0] === process.env.JEN)) {
    const E = (t) => { chyb++; console.log('CHYBA ' + jm + ' ' + t); };
    const ctx = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', colorScheme: process.env.TMA ? 'dark' : 'light' });
    await ctx.addInitScript(([u, k]) => { try { localStorage.setItem('asistent.pripojeni', JSON.stringify({ url: u, klic: k })); } catch (e) { /* nic */ } }, [MOTOR, 'k'.repeat(64)]);
    const p = await ctx.newPage(); p.on('pageerror', (e) => E(e.message)); p.on('response', (r) => { if (r.status() === 404 && /archero/.test(r.url())) E('404 ' + r.url()); });
    await p.route(MOTOR + '**', (r) => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: '{"ok":false,"chyba":"zkouška"}' }));
    await p.goto('http://localhost:' + srv.address().port + '/#archero'); await p.waitForFunction(() => !!window.asistentOtevri); await p.evaluate(() => window.asistentOtevri('archero')); await p.waitForSelector('[data-ar-zalozka="postava"]'); await p.addStyleTag({ content: '*{content-visibility:visible !important}' });
    for (const z of dil ? [] : ['dnes', 'postava', 'farma', 'zasoby']) { await p.click('[data-ar-zalozka="' + z + '"]'); await p.waitForTimeout(300); (await p.evaluate(zmer)).forEach((x) => E(z + ': ' + x)); await p.screenshot({ path: path.join(VYSTUP, 'archero_' + jm + '_' + z + '.png'), fullPage: true }); }
    const ids = (await p.evaluate(async () => (await import('/js/archero_stranky.js')).vsechnyStranky().map((s) => s.id))).filter((x, i) => snimky.length ? snimky.includes(x) : i % dilu === dil); let rezim = process.env.REZIM;
    for (const id of ids) {
      await p.evaluate((x) => { location.hash = '#archero/' + x; }, id); stranek++;
      try { await p.waitForFunction((x) => { const a = document.querySelector('.ar-tm'); return a && a.dataset.arTema === x; }, id, { timeout: 4000 }); } catch (e) { E(id + ' se neotevřela'); continue; }
      if (rezim) { await p.click('[data-ar-rezim="' + rezim + '"]'); rezim = ''; }
      await p.waitForTimeout(60); (await p.evaluate(zmer)).forEach((x) => E(id + ': ' + x));
      if (snimky.includes(id)) await p.screenshot({ path: path.join(VYSTUP, 'archero_' + jm + '_' + id + '.png'), fullPage: true });
    }
    await ctx.close();
  }
  console.log((chyb ? chyb + ' chyb' : 'bez chyb') + ', stránek ' + stranek); await b.close(); srv.close(); process.exit(chyb ? 1 : 0);
})();
