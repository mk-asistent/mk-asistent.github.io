// Service worker Studia: nová verze stáhne jen změněné soubory a použité pózy pantera jdou i bez signálu.
// NODE_PATH=…/kbz_tipovacka/testy/node_modules node testy/test_studio_offline.js
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto'), assert = require('assert');
const KOREN = path.join(__dirname, '..');
const TYPY = { '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.html': 'text/html', '.webmanifest': 'application/manifest+json' };
let nova = false, vypadek = false, dotazy = [];
const PRIDANO = '\n.nova-verze { color: red; }\n';
function obsah(c) {
  let d = fs.readFileSync(path.join(KOREN, c));
  if (nova && c === '/studio/studio.css') d = Buffer.from(d.toString().replace(/\r\n/g, '\n') + PRIDANO);
  if (nova && c === '/studio/sw.js') {
    const css = fs.readFileSync(path.join(KOREN, 'studio/studio.css'), 'utf8').replace(/\r\n/g, '\n') + PRIDANO, o = crypto.createHash('sha1').update(css).digest('hex').slice(0, 10);
    d = Buffer.from(d.toString().replace(/'studio-[0-9a-f]{12}'/, "'studio-aaaaaaaaaaaa'").replace(/'studio\.css': '[0-9a-f]+'/, "'studio.css': '" + o + "'"));
  }
  return d;
}
const server = http.createServer((q, r) => {
  let c = decodeURIComponent(q.url.split('?')[0]); if (c.endsWith('/')) c += 'index.html';
  if (vypadek) { q.socket.destroy(); return; }
  dotazy.push(c);
  try { const d = obsah(c); r.writeHead(200, { 'Content-Type': TYPY[path.extname(c)] || 'application/octet-stream', 'Cache-Control': 'max-age=600', ETag: '"' + nova + '"' }); r.end(d); } catch (e) { r.writeHead(404); r.end(); }
});
const klid = async () => { let n = -1; while (n !== dotazy.length) { n = dotazy.length; await new Promise((ok) => setTimeout(ok, 700)); } };

(async () => {
  await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
  const b = await chromium.launch({ args: ['--host-resolver-rules=MAP *.googleapis.com ~NOTFOUND, MAP *.gstatic.com ~NOTFOUND'] }), adresa = 'http://127.0.0.1:' + server.address().port + '/studio/';
  let kod = 0;
  try {
    const k = await b.newContext({ viewport: { width: 390, height: 844 }, locale: 'cs-CZ', timezoneId: 'Europe/Prague' });
    await k.addInitScript(() => { try { localStorage.setItem('asistent.pripojeni', JSON.stringify({ demo: true })); } catch (e) { /* prázdná stránka */ } });
    const otevri = async () => { const p = await k.newPage(); await p.goto(adresa); await p.waitForFunction(() => window.studioPripraveno, null, { timeout: 30000 }); return p; };
    const velka = (p, id) => p.evaluate((x) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i.naturalWidth > 260); i.onerror = () => ok(false); i.src = 'pantery/' + x + '.webp'; }), id);

    let p = await otevri(); await p.evaluate(() => navigator.serviceWorker.ready.then(() => null)); await klid();
    assert.ok(!dotazy.some((c) => /\/pantery\/[a-z_]+\.webp$/.test(c)), 'velké pózy se při startu nestahují');
    assert.ok(!dotazy.some((c) => /\/plakat\/znaky\//.test(c)), 'znaky se berou malé');
    await p.close();
    p = await otevri(); await klid(); assert.ok(await velka(p, 'gol'), 'póza jde načíst'); await p.close();

    nova = true; dotazy = [];
    p = await otevri(); await klid();
    const stazeno = [...new Set(dotazy.filter((c) => c.startsWith('/studio/')))].sort();
    assert.deepStrictEqual(stazeno, ['/studio/studio.css', '/studio/sw.js'], 'nová verze stáhne jen změněné');
    await p.close();
    p = await otevri();
    assert.ok(await p.evaluate(() => [...document.styleSheets].some((s) => { try { return [...s.cssRules].some((r) => r.selectorText === '.nova-verze'); } catch (e) { return false; } })), 'po dalším otevření platí nový vzhled');
    await p.close();

    vypadek = true;
    p = await otevri();
    assert.ok(await p.locator('#lista a').count() > 2, 'bez signálu se Studio otevře');
    assert.ok(await velka(p, 'gol'), 'použitá póza jde i bez signálu'); assert.ok(!(await velka(p, 'mava')), 'nepoužitá bez signálu není');
    console.log('Studio bez signálu a nová verze: v pořádku');
  } catch (e) { kod = 1; console.error('CHYBA', e.message); }
  await b.close(); server.close(); process.exit(kod);
})();
