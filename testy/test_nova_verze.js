// Nová verze aplikace (js/start.js, js/ui.js): kdy se načte sama, kdy svítí „Načíst teď“ a že Michal zůstane, kde byl.
// Spuštění: NODE_PATH=…/kbz_tipovacka/testy/node_modules node testy/test_nova_verze.js
// Michal 2. 1. 2027: „to mám nějakou jinou verzi ještě nebo proč se mi tu trident nezobrazuje?“ – oznámení po 7 s zmizelo a zůstala stará.
// Service worker je napodobený (controllerchange pošle test), stránka běží na https přes page.route.
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const KOREN = path.join(__dirname, '..'), WEB = 'https://asistent.test', MOTOR = 'https://script.google.com/macros/s/TEST-motor/exec';
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.png': 'image/png', '.json': 'application/json', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
let chyb = 0, dobre = 0, nejdele = 0; const ok = (p, t) => { if (p) dobre++; else { chyb++; console.log('CHYBA ' + t); } };
(async () => {
  const b = await chromium.launch();
  const otevri = async (pohled, hash, mobil, prvni) => {
    const ctx = await b.newContext({ viewport: mobil ? { width: 390, height: 844 } : { width: 1500, height: 900 }, hasTouch: !!mobil, isMobile: !!mobil, serviceWorkers: 'block' });
    await ctx.addInitScript(([u, k, v, prvni]) => {
      localStorage.setItem('asistent.pripojeni', JSON.stringify({ url: u, klic: k })); if (!localStorage.getItem('asistent.pohled')) localStorage.setItem('asistent.pohled', JSON.stringify(v));
      const sw = new EventTarget(); sw.controller = prvni ? null : {}; sw.ready = new Promise(() => {}); sw.register = () => Promise.resolve({ update: () => Promise.resolve() }); sw.getRegistrations = () => Promise.resolve([]);
      Object.defineProperty(navigator, 'serviceWorker', { value: sw, configurable: true });
      window.novaVerze = () => sw.dispatchEvent(new Event('controllerchange'));
      let videt = 'visible'; Object.defineProperty(document, 'visibilityState', { get: () => videt, configurable: true });
      window.skryj = (ano) => { videt = ano ? 'hidden' : 'visible'; document.dispatchEvent(new Event('visibilitychange')); };
    }, [MOTOR, 'k'.repeat(64), pohled, !!prvni]);
    const p = await ctx.newPage(); p.setDefaultTimeout(6000); p.on('pageerror', (e) => ok(false, 'chyba stránky: ' + e.message));
    await p.route('**/*', (r) => {
      const u = new URL(r.request().url());
      if (u.origin !== WEB) return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: '{"ok":false,"chyba":"zkouška"}' });
      const c = path.join(KOREN, decodeURIComponent(u.pathname).replace(/\/$/, '/index.html'));
      return fs.existsSync(c) ? r.fulfill({ status: 200, contentType: (T[path.extname(c)] || 'application/octet-stream') + '; charset=utf-8', body: fs.readFileSync(c) }) : r.fulfill({ status: 404, body: '' });
    });
    let nacteni = 0; p.on('load', () => nacteni++);
    await p.goto(WEB + '/' + (hash || '')); await p.waitForFunction(() => !!window.asistentOtevri); await p.waitForTimeout(400);
    const pred = nacteni;
    return { p, ctx, nove: async (cil = 0, ms = 1200) => { // očekávané načtení: počkat, až doběhne (pomalý počítač), nejvýš 10 s, a pak ještě chvíli, jestli nepřijde druhé
      const od = Date.now(); while (cil && nacteni - pred < cil && Date.now() - od < 10e3) await p.waitForTimeout(50);
      if (cil) nejdele = Math.max(nejdele, Date.now() - od); await p.waitForTimeout(cil ? 400 : ms); return nacteni - pred; }, sviti: () => p.evaluate(() => { const t = document.getElementById('toast'); return t.classList.contains('videt') && /Nová verze aplikace/.test(t.textContent); }) };
  };
  // 1) nikdo na stránku nesáhl → načte se sama
  { const a = await otevri('archero'); await a.p.evaluate(() => window.novaVerze()); ok(await a.nove(1) === 1, 'nedotčená stránka se načte sama');
    await a.p.evaluate(() => window.novaVerze()); ok(await a.nove(1) === 1 && await a.sviti(), 'podruhé do minuty ne (pojistka proti smyčce), jen oznámení'); await a.ctx.close(); }
  // 2) klepl a hledá → počká, oznámení vydrží i po jiném, Načíst teď nechá záložku, hledání i posun
  for (const mobil of [false, true]) {
    const jm = mobil ? 'mobil' : 'pc', a = await otevri('archero', '', mobil), p = a.p; await p.waitForSelector('[data-ar-hledat]');
    await p.click('[data-ar-zalozka="farma"]'); await p.waitForTimeout(200); await p.evaluate(() => window.scrollTo(0, 500)); await p.evaluate(() => window.novaVerze());
    ok(await a.nove(0) === 0 && await a.sviti(), jm + ' po klepnutí se nepřenačte a svítí oznámení'); await p.screenshot({ path: path.join(__dirname, 'vystup', 'nova_verze_' + jm + '.png') });
    await p.waitForTimeout(7500); ok(await a.sviti(), jm + ' oznámení svítí i po 7 s'); await p.evaluate(async () => (await import('/js/ui.js')).toast('Uloženo')); await p.waitForTimeout(2800); ok(await a.sviti(), jm + ' vrátí se i po jiném oznámení');
    await p.click('.toast__akce'); ok(await a.nove(1) === 1, jm + ' Načíst teď načte'); await p.waitForSelector('.ar-obsah[data-cast]');
    const s = await p.evaluate(() => ({ z: document.querySelector('.ar-obsah').dataset.cast, y: Math.round(scrollY) })); ok(s.z === 'farma' && Math.abs(s.y - 500) < 40, jm + ' zůstala záložka i posun ' + JSON.stringify(s));
    await p.fill('[data-ar-hledat]', 'trident'); await p.evaluate(() => { window.novaVerze(); window.skryj(true); });
    ok(await a.nove(2) === 2, jm + ' v pozadí se načte i s textem v hledání: hledání není rozepsaný text'); await p.waitForSelector('.ar-obsah[data-cast]'); ok(await p.inputValue('[data-ar-hledat]') === 'trident', jm + ' hledání zůstalo'); await a.ctx.close();
  }
  // 3) téma Archera: oddíl a posun přežijí; rozepsaný text, panel a nahrávání nikdy
  { const a = await otevri('archero', '#archero/trident/barvy'), p = a.p; await p.waitForSelector('.ar-tm'); await p.mouse.wheel(0, 900); await p.waitForTimeout(400); const y = await p.evaluate(() => Math.round(scrollY));
    await p.evaluate(() => window.novaVerze()); ok(await a.nove(0) === 0, 'téma: čeká'); await p.evaluate(() => window.skryj(true)); ok(await a.nove(1) === 1, 'téma: v pozadí se načte'); await p.waitForSelector('.ar-tm'); await p.waitForTimeout(500);
    const po = await p.evaluate(() => Math.round(scrollY)); ok(Math.abs(po - y) < 60, 'téma: posun zůstal ' + y + ' → ' + po); await a.ctx.close(); }
  { const a = await otevri('dnes'), p = a.p; await p.evaluate(() => { const t = document.createElement('textarea'); t.id = 'zk'; t.value = 'rozepsáno'; document.body.appendChild(t); window.novaVerze(); window.skryj(true); });
    ok(await a.nove(0) === 0, 'rozepsaný text se nesmaže ani v pozadí'); await p.evaluate(() => { document.getElementById('zk').remove(); const d = document.createElement('div'); d.dataset.panel = 'zk'; document.getElementById('panely').appendChild(d); window.skryj(false); window.skryj(true); }); ok(await a.nove(0) === 0, 'otevřený panel se nezavře ani v pozadí');
    await p.evaluate(() => { document.querySelector('[data-panel="zk"]').remove(); window.zk = true; (window.asistentPrace = window.asistentPrace || []).push(() => window.zk); window.skryj(false); window.skryj(true); }); ok(await a.nove(0) === 0, 'nahrávání se nepřeruší');
    await p.evaluate(() => { window.zk = false; window.skryj(false); window.skryj(true); }); ok(await a.nove(1) === 1, 'potom se načte'); await a.ctx.close(); }
  // 4) tři minuty klidu; zavřené oznámení nevadí
  { const a = await otevri('archero'), p = a.p; await p.waitForSelector('[data-ar-hledat]'); await p.clock.install(); await p.click('[data-ar-zalozka="farma"]'); await p.evaluate(() => window.novaVerze()); ok(await a.nove(0, 600) === 0, 'klid: hned ne'); await p.click('.toast__zavrit'); ok(!(await a.sviti()), 'oznámení jde zavřít');
    await p.clock.runFor(100e3); ok(await a.nove(0, 600) === 0, 'klid: po 100 s ne'); await p.clock.runFor(120e3); ok(await a.nove(1, 900) === 1, 'klid: po třech minutách ano'); await a.ctx.close(); }
  // 5) Načíst teď s rozepsaným textem se nejdřív zeptá, při nahrávání počká; oznámení nezmizí
  { const a = await otevri('dnes'), p = a.p, text = () => p.evaluate(() => document.getElementById('toast').textContent); await p.mouse.move(5, 5); await p.mouse.down(); await p.mouse.up();
    await p.evaluate(() => { const t = document.createElement('textarea'); t.id = 'zk'; t.value = 'rozepsáno'; document.body.appendChild(t); window.zk = true; (window.asistentPrace = window.asistentPrace || []).push(() => window.zk); window.novaVerze(); });
    await p.click('.toast__akce'); ok(await a.nove(0, 600) === 0 && /nahrávání/.test(await text()), 'tlačítko nepřeruší nahrávání: ' + await text()); await p.evaluate(() => { window.zk = false; });
    await p.click('.toast__akce'); ok(await a.nove(0, 600) === 0 && /rozepsaný text/.test(await text()), 'tlačítko se na rozepsaný text zeptá: ' + await text());
    await p.click('.toast__akce'); ok(await a.nove(1) === 1, 'Načíst i tak načte'); await a.ctx.close(); }
  // 6) první otevření bez služby: první změna je instalace, další už nová verze
  { const a = await otevri('archero', '', false, true); await a.p.evaluate(() => window.novaVerze()); ok(await a.nove(0, 600) === 0 && !(await a.sviti()), 'instalace nic nenačítá'); await a.p.evaluate(() => window.novaVerze()); ok(await a.nove(1) === 1, 'další verze po instalaci se načte'); await a.ctx.close(); }
  // 7) rozbalené kusy a filtr Úkolů se po načtení vrátí
  { const a = await otevri('archero'), p = a.p; await p.waitForSelector('.ar-kapm'); await p.locator('.ar-kapm details').nth(2).locator('summary').click(); await p.evaluate(() => { window.novaVerze(); window.skryj(true); }); ok(await a.nove(1) === 1, 'rozbalené: načteno'); await p.waitForSelector('.ar-kapm');
    ok(JSON.stringify(await p.$$eval('.ar-kapm details', (x) => x.map((d) => d.open))) === '[false,false,true,false]', 'rozbalený plán zůstal rozbalený');
    await p.evaluate(() => sessionStorage.removeItem('asistent.verzeKdy')); await p.click('[data-ar-zalozka="dnes"]'); await p.click('[data-ar-filtr="nebudu"]'); await p.evaluate(() => { window.novaVerze(); window.skryj(true); }); ok(await a.nove(2) === 2, 'úkoly: načteno'); await p.waitForSelector('.ar-ukoly');
    ok(await p.getAttribute('.ar-ukoly', 'data-ar-vyber') === 'nebudu', 'filtr Úkolů zůstal'); await a.ctx.close(); }
  await b.close(); console.log((chyb ? 'CHYB ' + chyb : 'bez chyb') + ', kontrol ' + (dobre + chyb) + ', nejdelší načtení ' + nejdele + ' ms'); process.exit(chyb ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
