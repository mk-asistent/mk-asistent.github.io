// Zkouška Studia v prohlížeči: ukázkový režim (napodobený motor z js/ukazka.js) a host s vlastním odkazem (motor po síti).
//   NODE_PATH=…/kbz_tipovacka/testy/node_modules node testy/test_studio_stranka.js      (JEN=část názvu spustí jen některé)
// Snímky jdou do testy/vystup/studio_*.png (v gitu nejsou). Nic nikam neposílá.
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert');
const KOREN = path.join(__dirname, '..'), VYSTUP = path.join(__dirname, 'vystup'), JEN = process.env.JEN || '';
const TYPY = { '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.html': 'text/html' };
const FOTKA = path.join(KOREN, 'studio/obr/ukazka.webp');
const TELEFON = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }, PC = { viewport: { width: 1500, height: 950 } };
fs.mkdirSync(VYSTUP, { recursive: true });

let prohlizec, adresa;
const testy = [];
const test = (nazev, fn) => testy.push([nazev, fn]);

/** Stránka Studia; `pripojeni` = co je v zařízení uložené. Chyby stránky a konzole shodí test. */
async function studio(volby, pripojeni, fn, uprav) {
  const k = await prohlizec.newContext(Object.assign({ locale: 'cs-CZ', timezoneId: 'Europe/Prague', serviceWorkers: 'block' }, volby)), p = await k.newPage(), chyby = [];
  p.setDefaultTimeout(12000);
  p.on('pageerror', (e) => chyby.push(String(e)));
  p.on('console', (m) => { if (m.type() === 'error' && !/favicon|net::ERR/.test(m.text())) chyby.push(m.text()); });
  await p.addInitScript((d) => { if (!localStorage.getItem('test.start')) { localStorage.setItem('test.start', '1'); Object.keys(d).forEach((x) => localStorage.setItem(x, JSON.stringify(d[x]))); } }, pripojeni || {});
  await p.clock.setSystemTime(new Date().setHours(20, 0, 0, 0)); // ukázkový zápas je dnes v 15:00 – test nesmí záviset na denní době
  if (uprav) await uprav(k, p);
  try {
    await p.goto(adresa + '/studio/' + (volby.hash || ''));
    await p.waitForFunction(() => window.studioPripraveno, null, { timeout: 20000 });
    await fn(p, k);
    assert.deepStrictEqual(chyby, [], 'chyby stránky');
  } finally { await k.close(); }
}
const DEMO = { 'asistent.pripojeni': { demo: true } };
const snimek = (p, n, cely) => p.screenshot({ path: path.join(VYSTUP, 'studio_' + n + '.png'), fullPage: !!cely });
const nahledyHotove = (p) => p.waitForFunction(() => { const v = innerHeight; return Array.from(document.querySelectorAll('canvas[data-nahled]')).filter((c) => c.offsetParent && c.getBoundingClientRect().top < v && c.getBoundingClientRect().left < Math.min(innerWidth, (c.closest('.pas') || document.body).getBoundingClientRect().right)).every((c) => c.dataset.hotovo); }, null, { timeout: 20000 });
const preteka = (p) => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
const klik = (p, a, kde) => p.locator((kde || '#obsah') + ' [data-a="' + a + '"]').first().click();
/** Plátno zmenšené na 27 bodů na šířku; `rozdil` = průměrný rozdíl barev (fotka se ukládá jako JPEG, na bod stejná není). */
const vzorek = (p) => p.evaluate(() => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(() => { const c = document.createElement('canvas'), z = document.querySelector('#platno'); c.width = 27; c.height = 48; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(z, 0, 0, 27, 48); ok(Array.from(x.getImageData(0, 0, 27, 48).data)); }))));
const rozdil = (a, b) => a.reduce((s, x, i) => s + Math.abs(x - b[i]), 0) / a.length;
/** Otisk plátna – pozná, že se obrázek změnil. */
const otisk = (p) => p.evaluate(() => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(() => { const c = document.querySelector('#platno'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let h = 0; for (let i = 0; i < d.length; i += 397) h = (h * 31 + d[i]) | 0; ok(h); }))));

for (const [jmeno, volby] of [['telefon', TELEFON], ['pc', PC]]) {
  test('od gólu k příběhu – ' + jmeno, () => studio(volby, DEMO, async (p) => {
    await p.waitForSelector('.zk__tym');
    await nahledyHotove(p);
    assert.ok(/Mutěnice/.test(await p.locator('.zapas-karta').textContent()), 'v den zápasu je vybraný dnešní soupeř');
    assert.ok(await preteka(p) <= 0, 'stránka přetéká do strany');
    await snimek(p, jmeno + '_sablony');
    await p.locator('.prepinac--sady [data-id="fotka"]').first().click();
    await klik(p, 'gol');
    await p.waitForSelector('#platno');
    assert.deepStrictEqual(await p.evaluate(() => [document.querySelector('#platno').width, document.querySelector('#platno').height]), [1080, 1920]);
    const prazdne = await otisk(p);
    await p.setInputFiles('#vstup-foto', FOTKA);
    await p.waitForFunction(() => /přidaná/.test(document.querySelector('#toast').textContent));
    const sFotkou = await otisk(p);
    assert.notStrictEqual(sFotkou, prazdne, 'fotka je v obrázku');
    // posun fotky tažením
    const r = await p.locator('#platno').boundingBox();
    await p.mouse.move(r.x + r.width / 2, r.y + r.height * 0.35); await p.mouse.wheel(0, -300);
    const zblizka = await otisk(p);
    assert.notStrictEqual(zblizka, sFotkou, 'kolečko fotku přiblíží');
    await p.mouse.down(); await p.mouse.move(r.x + r.width / 2 - 60, r.y + r.height * 0.35, { steps: 4 }); await p.mouse.up();
    assert.notStrictEqual(await otisk(p), zblizka, 'tažení fotku posune');
    await snimek(p, jmeno + '_editor');
    if (jmeno === 'telefon') await p.locator('.ed-zalozky [data-id="skore"]').click();
    const pole = p.locator('[data-gol="0"][data-co="jmeno"]');
    await pole.fill('Filip Desítka'); await pole.blur();
    assert.strictEqual(await p.evaluate(() => { const x = JSON.parse(localStorage.getItem('studio.prubeh')); return Object.values(x)[0].goly[0].jmeno; }), 'Filip Desítka');
    await snimek(p, jmeno + '_editor_skore');
    await klik(p, 'hotovo');
    await p.waitForSelector('.okno img');
    await p.waitForSelector('.okno [data-a="ulozit"]:not([disabled])');
    assert.ok(await p.evaluate(() => { const i = document.querySelector('.okno img'); return i.naturalWidth === 1080 && i.naturalHeight === 1920; }), 'hotový příběh 1080 × 1920');
    await snimek(p, jmeno + '_hotovo');
    // zveřejnit až druhým klepnutím
    await p.locator('.okno [data-a="poslat"]').click();
    assert.ok(/^(Vedeme|Je to|Prohráváme) \d+:\d+, soupeř .+\. Zveřejnit\?$/.test(await p.locator('.okno [data-a="poslat"]').innerText()), 'výsledek slovy');
    await p.locator('.okno [data-a="poslat"]').click();
    await p.waitForSelector('.polozka');
    await p.waitForFunction(() => Array.from(document.querySelectorAll('.polozka')).some((x) => /gól/i.test(x.textContent) && /Vyšlo/.test(x.textContent)), null, { timeout: 15000 });
    await snimek(p, jmeno + '_odeslane');
  }));

  test('sestava ze snímku – ' + jmeno, () => studio(Object.assign({ hash: '#/sestava' }, volby), DEMO, async (p) => {
    await p.waitForSelector('.hrac');
    await p.waitForFunction(() => /Mutěnice/.test(document.querySelector('#obsah h1').innerText));
    await p.setInputFiles('#vstup-snimek', FOTKA);
    await p.waitForFunction(() => document.querySelector('[data-h="zaklad"][data-i="10"][data-co="jmeno"]').value === 'Jakub Křídelní');
    assert.strictEqual(await p.locator('[data-h="nahradnici"][data-co="jmeno"]').count(), 4);
    assert.ok(await preteka(p) <= 0, 'sestava přetéká do strany');
    assert.ok(await p.evaluate(() => { const i = document.querySelector('[data-h="zaklad"][data-i="6"][data-co="jmeno"]'); return i.scrollWidth <= i.clientWidth; }), 'celé jméno je vidět');
    await p.locator('[data-a="hrac"][data-h="zaklad"][data-i="5"]').click();
    await p.locator('.okno [data-a="kapitan"]').click();
    // výměna: desítka s prvním náhradníkem a zpátky
    await p.locator('[data-a="hrac"][data-h="zaklad"][data-i="9"]').click();
    await snimek(p, jmeno + '_sestava_hrac');
    await p.locator('.okno select').selectOption('nahradnici:0');
    assert.strictEqual(await p.locator('[data-h="nahradnici"][data-i="0"][data-co="jmeno"]').inputValue(), 'Filip Desítka');
    assert.strictEqual(await p.locator('[data-h="zaklad"][data-i="9"][data-co="jmeno"]').inputValue(), 'Marek Náhradník');
    await snimek(p, jmeno + '_sestava');
    await klik(p, 'sestava-hotovo');
    await p.waitForSelector('#platno');
    await otisk(p);
    await snimek(p, jmeno + '_sestava_editor');
    // jiný vzhled se stejnými hráči
    if (jmeno === 'telefon') await p.locator('.ed-zalozky [data-id="vzhled"]').click();
    const pred = await otisk(p);
    await p.locator('.pas--male .sab').nth(2).click();
    assert.notStrictEqual(await otisk(p), pred, 'vzhled se přepnul');
    await snimek(p, jmeno + '_sestava_vzhled');
  }));

  test('karusel – ' + jmeno, () => studio(volby, DEMO, async (p) => {
    await p.locator('.cip', { hasText: 'Karusel' }).click();
    await p.locator('.karusely .radek').first().click();
    await p.waitForSelector('.pas--strany');
    const n = await p.locator('.pas--strany [data-a="strana"]').count();
    assert.ok(n >= 3, 'karusel má aspoň 3 strany');
    assert.ok(await preteka(p) <= 0, 'karusel přetéká do strany');
    await klik(p, 'str-kopie');
    assert.strictEqual(await p.locator('.pas--strany [data-a="strana"]').count(), n + 1);
    await klik(p, 'str-pryc');
    await klik(p, 'str-pridat');
    await p.waitForSelector('.okno .sab');
    await snimek(p, jmeno + '_karusel_pridat');
    await p.locator('.okno [data-zavrit]').click();
    await snimek(p, jmeno + '_karusel');
  }));
}

// jeden vzhled drží celý zápas: pozvánka, gól, poločas i konec ze stejné sady; volba přežije načtení a jde i do motoru
for (const [jmeno, volby] of [['telefon', TELEFON], ['pc', PC]]) {
  test('sada zápasu – ' + jmeno, () => studio(volby, DEMO, async (p) => {
    await p.waitForSelector('.zk__tym');
    const sablona = () => p.evaluate(() => JSON.parse(localStorage.getItem('studio.prace')).strany[0].sablona);
    const vybrana = () => p.locator('.prepinac--sady [aria-pressed="true"]').first().innerText();
    const zpet = async () => { await p.evaluate(() => { location.hash = '#/sablony'; }); await p.waitForSelector('.zk__tym'); };
    const otevri = async (a) => { await klik(p, a); await p.waitForSelector('#platno'); await p.waitForTimeout(500); const s = await sablona(); await zpet(); return s; };
    assert.strictEqual(await vybrana(), 'Dres', 'výchozí');
    await p.locator('.prepinac--sady [data-id="panter"]').first().click();
    assert.strictEqual(await otevri('gol'), 'gol_panter');
    assert.strictEqual(await otevri('gol'), 'gol_za_skore', 'panter v celé kráse jen u prvního gólu');
    await p.locator('.prepinac--sady [data-id="dres"]').first().click();
    assert.strictEqual(await vybrana(), 'Dres');
    await nahledyHotove(p); await snimek(p, jmeno + '_sada_dres');
    assert.ok(await preteka(p) <= 0, 'přehled přetéká do strany');
    assert.strictEqual(await otevri('gol'), 'gol_pismo');
    assert.strictEqual(await otevri('polocas'), 'polocas_pismo');
    assert.strictEqual(await otevri('konec'), 'konec_vyhra_pismo');
    await p.evaluate(() => { location.hash = '#/zapas'; }); await p.waitForSelector('.karta--sada .sab');
    assert.strictEqual(await vybrana(), 'Dres');
    assert.deepStrictEqual(await p.evaluate(() => Array.from(document.querySelectorAll('.karta--sada .sab')).map((x) => x.dataset.id)),
      ['dnes_znaky', 'stream_pismo', 'sestava_spolecne', 'gol_pismo', 'polocas_pismo', 'konec_vyhra_pismo', 'hrac_zapasu']);
    assert.ok(await preteka(p) <= 0, 'zápas přetéká do strany');
    await p.locator('.karta--sada').scrollIntoViewIfNeeded(); await nahledyHotove(p); await snimek(p, jmeno + '_sada_zapas', true);
  }));
}

test('sada vybraná bez signálu odejde s dalším načtením', () => {
  let stary = true; const poslane = [];
  return studio(TELEFON, { 'studio.pripojeni': { url: 'https://script.google.com/macros/s/ZKOUSKA/exec', klic: 'st_' + 'd'.repeat(64) } }, async (p) => {
    await p.waitForSelector('.zk__tym');
    await p.locator('.prepinac--sady [data-id="fotka"]').first().click();
    await p.waitForTimeout(400);
    assert.deepStrictEqual(await p.evaluate(() => JSON.parse(localStorage.getItem('studio.sady'))), { z1: 'fotka' }, 'motor akci ještě neumí: volba zůstala v zařízení');
    stary = false; await p.reload(); await p.waitForFunction(() => window.studioPripraveno);
    await p.waitForFunction(() => localStorage.getItem('studio.sady') === '{}');
    assert.deepStrictEqual(poslane, [{ zapas: 'z1', sada: 'fotka' }]);
    assert.strictEqual(await p.locator('.prepinac--sady [aria-pressed="true"]').first().innerText(), 'Fotka');
    await p.reload(); await p.waitForFunction(() => window.studioPripraveno); await p.waitForSelector('.zk__tym');
    assert.strictEqual(await p.locator('.prepinac--sady [aria-pressed="true"]').first().innerText(), 'Fotka', 'volba od motoru platí i po načtení');
    assert.strictEqual(poslane.length, 1, 'podruhé už se neposílá');
  }, (k) => k.route('https://script.google.com/**', (r) => {
    const d = JSON.parse(r.request().postData()), hlava = { status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' } };
    const z = { id: 'z1', tym: 'A', zacatek: new Date(Date.now() + 36e5).toISOString(), domaci: 'FK Agro Vnorovy', hoste: 'FK Mutěnice', doma: true, misto: '', vysledek: '' };
    if (d.akce === 'studioSada') {
      if (stary) return r.fulfill(Object.assign(hlava, { body: JSON.stringify({ ok: false, chyba: 'Neznámá akce.' }) }));
      poslane.push({ zapas: d.zapas, sada: d.sada });
      return r.fulfill(Object.assign(hlava, { body: JSON.stringify({ ok: true, data: { sady: { z1: d.sada } } }) }));
    }
    r.fulfill(Object.assign(hlava, { body: JSON.stringify({ ok: true, data: { verze: 'test', kdo: { jmeno: 'Kája Zkušební', prava: 'zverejnit', michal: false }, ted: Date.now(), zapasy: [z], hraci: {}, youtube: {}, sady: poslane.length ? { z1: 'fotka' } : {}, tymy: {}, polozky: [] } }) }));
  }));
});

test('ven nejde prázdná fotka ani výhra při remíze', () => studio(TELEFON, DEMO, async (p) => {
  const zprava = async (vzor) => { await klik(p, 'hotovo'); await p.waitForFunction((v) => new RegExp(v).test(document.querySelector('#toast').textContent), vzor); assert.strictEqual(await p.locator('.okno').count(), 0); };
  await p.locator('.cip', { hasText: 'Během zápasu' }).click();
  await p.locator('.mrizka [data-id="moment_pres_celou"]').click();
  await p.waitForSelector('#platno');
  await otisk(p); await snimek(p, 'telefon_vyzva_k_fotce');
  await zprava('Chybí fotka');
  await p.locator('.ed-hlava [data-kam="sablony"]').click();
  await p.locator('.cip', { hasText: 'Po zápase' }).click();
  await p.locator('.mrizka [data-id="konec_vyhra_panter"]').click();
  await p.waitForSelector('#platno');
  await zprava('Není zadané skóre');
  await p.locator('.ed-zalozky [data-id="skore"]').click();
  const plus = p.locator('[data-a="skore"][data-o="1"]');
  await plus.first().click(); await plus.last().click();
  await zprava('K výsledku 1:1');
}));

test('rozdělaná práce přežije zavření', () => studio(TELEFON, DEMO, async (p) => {
  await klik(p, 'gol');
  await p.setInputFiles('#vstup-foto', FOTKA);
  await p.waitForFunction(() => /přidaná/.test(document.querySelector('#toast').textContent));
  await p.waitForTimeout(800);
  const pred = await vzorek(p);
  await p.reload();
  await p.waitForFunction(() => window.studioPripraveno);
  await p.waitForSelector('#platno');
  await p.waitForTimeout(300);
  const po = rozdil(await vzorek(p), pred);
  assert.ok(po < 2, 'stejný obrázek i s fotkou (rozdíl ' + po.toFixed(2) + ')');
}));

test('společná fotka týmu: jednou uložená se nabídne sama, i po zavření; inkasovali jen změní skóre', () => studio(TELEFON, DEMO, async (p) => {
  await p.waitForSelector('.zk__tym');
  await klik(p, 'inkasovali');
  await p.waitForFunction(() => /0:1|1:0/.test(document.querySelector('.zk__skore').textContent));
  assert.strictEqual(await p.locator('#platno').count(), 0, 'inkasovali neotevírá obrázek');
  const otevri = async () => { await p.locator('.cip', { hasText: 'Sestava' }).click(); await p.locator('.mrizka [data-id="sestava_tym"]').click(); await p.waitForSelector('#platno'); };
  await otevri();
  assert.strictEqual(await p.locator('[data-a="foto-tymu"]').count(), 0, 'bez fotky není co pamatovat');
  await p.setInputFiles('#vstup-foto', FOTKA);
  await p.waitForSelector('[data-a="foto-tymu"]');
  await klik(p, 'foto-tymu');
  await p.waitForFunction(() => { const t = JSON.parse(localStorage.getItem('studio.tymy') || '{}').A; return t && t.kdy > 0; });
  await p.waitForTimeout(2500); await snimek(p, 'telefon_sestava_tym');
  const s = await otisk(p);
  await p.reload(); await p.waitForFunction(() => window.studioPripraveno);
  await p.locator('.ed-hlava [data-kam="sablony"]').click();
  await otevri();
  await p.waitForSelector('[data-a="foto-tymu"]');
  assert.ok(await p.evaluate(() => JSON.parse(localStorage.getItem('studio.tymy')).A.f.id === JSON.parse(localStorage.getItem('studio.prace')).strany[0].fotky[0].id), 'nový obrázek má fotku týmu');
  await klik(p, 'foto-pryc');
  await p.locator('.ed-zalozky [data-id="vzhled"]').click(); await p.locator('.pas--male [data-id="sestava_spolecne"]').click();
  assert.ok(await p.evaluate(() => new Promise((ok) => setTimeout(() => ok(!JSON.parse(localStorage.getItem('studio.prace')).strany[0].fotky[0]), 600))), 'odebraná fotka se sama nevrátí');
  assert.ok(s);
}));

test('fotku týmu uloženou jinde Studio stáhne z motoru', () => {
  const obrazek = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(__dirname, 'studio_fotka.jpg')).toString('base64'), volani = [];
  return studio(Object.assign({ hash: '#/sablony' }, TELEFON), { 'studio.pripojeni': { url: 'https://script.google.com/macros/s/ZKOUSKA/exec', klic: 'st_' + 'b'.repeat(64) } }, async (p) => {
    await p.waitForFunction(() => { const t = JSON.parse(localStorage.getItem('studio.tymy') || '{}').A; return t && t.kdy === 1234; });
    await p.locator('.cip', { hasText: 'Sestava' }).click(); await p.locator('.mrizka [data-id="sestava_tym"]').click();
    await p.waitForSelector('[data-a="foto-tymu"]');
    assert.deepStrictEqual(volani.filter((v) => /Tymu/.test(v.akce)).map((v) => [v.akce, v.tym]), [['studioFotkaTymu', 'A']], 'jen jednou a nic zpátky');
  }, (k) => k.route('https://script.google.com/**', (r) => {
    const d = JSON.parse(r.request().postData()); volani.push(d);
    const z = { id: 'z1', tym: 'A', zacatek: new Date(Date.now() + 864e5).toISOString(), domaci: 'FK Agro Vnorovy', hoste: 'FK Mutěnice', doma: true, misto: '', vysledek: '' };
    const data = d.akce === 'studioFotkaTymu' ? { tym: 'A', obrazek } : { verze: 'test', kdo: { jmeno: 'Kája Zkušební', prava: 'zverejnit', michal: false }, ted: Date.now(), zapasy: [z], hraci: {}, youtube: {}, tymy: { A: 1234 }, polozky: [] };
    r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify({ ok: true, data }) });
  }));
});

test('bez signálu: obrázek počká v zařízení, sám neodejde a po návratu jde poslat', () => {
  let signal = true; const ulozene = [];
  return studio(TELEFON, { 'studio.pripojeni': { url: 'https://script.google.com/macros/s/ZKOUSKA/exec', klic: 'st_' + 'c'.repeat(64) } }, async (p, k) => {
    await p.waitForSelector('.zk__tym');
    await klik(p, 'konec'); await p.waitForSelector('#platno');
    await p.locator('.ed-zalozky [data-id="skore"]').click();
    for (let i = 0; i < 2; i++) await p.locator('[data-a="skore"][data-o="1"]').first().click();
    await p.locator('.ed-zalozky [data-id="vzhled"]').click(); await p.locator('.pas--male [data-id="konec_vyhra_panter"]').click();
    await klik(p, 'hotovo');
    const poslat = p.locator('.okno [data-a="poslat"]:not([disabled])');
    await poslat.waitFor(); await poslat.click();
    assert.strictEqual(await poslat.innerText(), 'Vyhráli jsme 2:0, soupeř Mutěnice. Zveřejnit?');
    signal = false; await k.setOffline(true);
    await poslat.click();
    await p.waitForSelector('[data-a="fronta-poslat"]', { timeout: 30000 });
    await snimek(p, 'telefon_bez_signalu');
    assert.strictEqual(ulozene.length, 0);
    signal = true; await k.setOffline(false);
    await p.waitForFunction(() => /Signál je zpátky/.test(document.querySelector('#toast').textContent));
    await p.reload(); await p.waitForFunction(() => window.studioPripraveno);
    await p.waitForSelector('[data-a="fronta-poslat"]');
    assert.strictEqual(ulozene.length, 0, 'samo nic neodešlo');
    await klik(p, 'fronta-poslat');
    assert.strictEqual(await p.locator('[data-a="fronta-poslat"]').innerText(), 'Vyhráli jsme 2:0, soupeř Mutěnice. Zveřejnit?');
    assert.strictEqual(ulozene.length, 0, 'první klepnutí se jen zeptá');
    await klik(p, 'fronta-poslat');
    await p.waitForFunction(() => /Vyšlo/.test(document.querySelector('#obsah').textContent));
    assert.strictEqual(ulozene.length, 1);
    assert.strictEqual(await p.locator('[data-a="fronta-poslat"]').count(), 0, 'fronta je prázdná');
  }, (k) => k.route('https://script.google.com/**', (r) => {
    if (!signal) return r.abort();
    const d = JSON.parse(r.request().postData());
    if (d.akce === 'studioUlozit') ulozene.push(d);
    const z = { id: 'z1', tym: 'A', zacatek: new Date(Date.now() - 100 * 6e4).toISOString(), domaci: 'FK Agro Vnorovy', hoste: 'FK Mutěnice', doma: true, misto: '', vysledek: '' };
    const polozky = ulozene.map((u) => ({ id: 'studio_1', druh: u.druh, nazev: u.nazev, nahled: u.nahled, popisek: '', kdo: 'Kája Zkušební', moje: true, pocet: 1, vytvoreno: Date.now(), plan: { stav: 'hotovo', zverejneno: Date.now() } }));
    const data = d.akce === 'studioData' ? { verze: 'test', kdo: { jmeno: 'Kája Zkušební', prava: 'zverejnit', michal: false }, ted: Date.now(), zapasy: [z], hraci: {}, youtube: {}, tymy: {}, polozky } : { id: 'studio_1', polozky };
    r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify({ ok: true, data }) });
  }));
});

test('ztracená odpověď: motor obrázek přijal, po návratu zmizí z fronty a nepošle se podruhé; jiný člověk frontu nevidí', () => {
  let ztrati = true, kdo = 'Kája Zkušební'; const ulozene = [];
  return studio(TELEFON, { 'studio.pripojeni': { url: 'https://script.google.com/macros/s/ZKOUSKA/exec', klic: 'st_' + 'd'.repeat(64) } }, async (p) => {
    await p.waitForSelector('.zk__tym');
    await p.locator('.cip', { hasText: 'Klub' }).click(); await p.locator('.mrizka [data-id="narozeniny"]').click(); await p.waitForSelector('#platno');
    await klik(p, 'hotovo');
    const poslat = p.locator('.okno [data-a="poslat"]:not([disabled])');
    await poslat.waitFor(); await poslat.click();
    assert.strictEqual(await poslat.innerText(), 'Opravdu zveřejnit na klubový účet?');
    await poslat.click();
    await p.waitForSelector('[data-a="fronta-poslat"]', { timeout: 40000 });
    assert.ok(ulozene.length >= 1, 'motor ho dostal');
    const pocet = ulozene.length;
    kdo = 'Jiný Člověk'; await p.reload(); await p.waitForFunction(() => window.studioPripraveno);
    await p.waitForFunction(() => /Jiný Člověk/.test(document.body.textContent));
    assert.strictEqual(await p.locator('[data-a="fronta-poslat"]').count(), 0, 'cizí zásilka není vidět');
    kdo = 'Kája Zkušební'; ztrati = false; await p.reload(); await p.waitForFunction(() => window.studioPripraveno);
    await p.waitForFunction(() => /Vyšlo/.test(document.querySelector('#obsah').textContent) && !document.querySelector('[data-a="fronta-poslat"]'));
    assert.strictEqual(ulozene.length, pocet, 'podruhé se neposlal');
  }, (k) => k.route('https://script.google.com/**', (r) => {
    const d = JSON.parse(r.request().postData());
    if (d.akce === 'studioUlozit') { ulozene.push(d); if (ztrati) return r.abort(); }
    const z = { id: 'z1', tym: 'A', zacatek: new Date(Date.now() + 864e5).toISOString(), domaci: 'FK Agro Vnorovy', hoste: 'FK Mutěnice', doma: true, misto: '', vysledek: '' };
    const u = ulozene[0], polozky = u && !ztrati ? [{ id: 'studio_1', druh: u.druh, nazev: u.nazev, nahled: u.nahled, otisk: u.otisk, popisek: '', kdo, moje: true, pocet: 1, vytvoreno: Date.now(), plan: { stav: 'hotovo', zverejneno: Date.now() } }] : [];
    const data = d.akce === 'studioData' ? { verze: 'test', kdo: { jmeno: kdo, prava: 'zverejnit', michal: false }, ted: Date.now(), zapasy: [z], hraci: {}, youtube: {}, tymy: {}, polozky } : { id: 'studio_1', polozky };
    r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify({ ok: true, data }) });
  }));
});

test('písmo: bez něj nejde obrázek ven, po prvním otevření funguje i bez signálu', async () => {
  await studio(TELEFON, DEMO, async (p) => {
    await p.locator('.cip', { hasText: 'Klub' }).click(); await p.locator('.mrizka [data-id="narozeniny"]').click(); await p.waitForSelector('#platno');
    await klik(p, 'hotovo');
    await p.waitForFunction(() => /klubové písmo/.test(document.body.textContent));
    assert.ok(await p.locator('.okno [data-a="ulozit"]').isDisabled(), 'uložit nejde');
  }, (k) => k.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort()));
  await studio(Object.assign({ serviceWorkers: 'allow' }, TELEFON), DEMO, async (p, k) => {
    await p.waitForFunction(async () => (await caches.has('studio-pismo')) && (await (await caches.open('studio-pismo')).keys()).some((r) => /googleapis/.test(r.url)) && !!navigator.serviceWorker.controller);
    await k.setOffline(true); await p.reload(); await p.waitForFunction(() => window.studioPripraveno, null, { timeout: 20000 });
    assert.ok(await p.evaluate(async () => (await document.fonts.load('italic 800 40px "Barlow Condensed"', 'GÓL Ř')).length > 0), 'písmo ze zařízení');
  });
});

test('vlastní zápas a bez připojení', () => studio(TELEFON, {}, async (p) => {
  assert.ok(/bez připojení/.test(await p.locator('#obsah').innerText()));
  await klik(p, 'vlastni');
  await p.locator('.okno [name="souper"]').fill('Bzenec');
  await p.locator('.okno [name="kdy"]').fill('2027-02-20T14:00');
  await p.locator('.okno form .tl--hlavni').click();
  await p.waitForFunction(() => /Bzenec/.test(document.querySelector('.zapas-karta').textContent));
  await nahledyHotove(p);
  await snimek(p, 'telefon_bez_pripojeni');
}));

test('host s odkazem: jen Studio, návrh ke schválení', () => {
  const klic = 'st_' + 'a'.repeat(64), url = 'https://script.google.com/macros/s/ZKOUSKA/exec', volani = [];
  const odkaz = encodeURIComponent(Buffer.from(JSON.stringify({ url, klic })).toString('base64'));
  let platny = true;
  return studio(Object.assign({ hash: '#pristup=' + odkaz }, TELEFON), {}, async (p) => {
    await p.waitForFunction(() => /Kája Zkušební/.test(document.querySelector('#kdo').textContent));
    assert.ok(!/pristup/.test(p.url()), 'klíč nezůstal v adrese');
    await p.locator('.cip', { hasText: 'Den zápasu' }).click();
    await p.locator('.mrizka [data-id="dnes_znaky"]').click();
    await p.waitForSelector('#platno');
    await klik(p, 'hotovo');
    await p.waitForSelector('.okno [data-a="poslat"]:not([disabled])');
    assert.strictEqual(await p.locator('.okno [data-a="poslat"]').innerText(), 'Poslat ke schválení');
    assert.strictEqual(await p.locator('.okno [data-a="kdy"]').count(), 0, 'host nevolí čas zveřejnění');
    await p.locator('.okno [data-a="poslat"]').click();
    await p.waitForSelector('.polozka');
    assert.ok(/Čeká na schválení/.test(await p.locator('.polozka').innerText()));
    assert.strictEqual(await p.locator('[data-a="schvalit"]').count(), 0);
    const u = volani.find((v) => v.akce === 'studioUlozit');
    assert.ok(u && u.obrazky.length === 1 && /^data:image\/jpeg/.test(u.obrazky[0]) && /^[0-9a-f]{32}$/.test(u.otisk), 'uložení nese JPEG a otisk');
    assert.ok(volani.every((v) => v.klic === klic && /^studio/.test(v.akce)), 'jen akce Studia a jen jeho klíč');
    assert.ok(!volani.some((v) => v.akce === 'studioKrok'), 'host nezveřejňuje');
    platny = false;
    await p.reload();
    await p.waitForFunction(() => /Přístup do Studia už neplatí/.test(document.querySelector('#obsah').innerText));
  }, (k) => k.route('https://script.google.com/**', async (r) => {
    const d = JSON.parse(r.request().postData()); volani.push(d);
    const kdo = { jmeno: 'Kája Zkušební', prava: 'navrh', michal: false }, z = { id: 'z1', tym: 'A', nazevTymu: 'A tým', soutez: '6. liga', kolo: 14, zacatek: new Date(Date.now() + 864e5).toISOString(), domaci: 'FK Agro Vnorovy', hoste: 'FK Mutěnice', doma: true, misto: 'Vnorovy', vysledek: '', stav: '' };
    const nahled = d.nahled || '', data = d.akce === 'studioData' ? { verze: 'test', kdo, ted: Date.now(), zapasy: [z], hraci: { A: [] }, youtube: { vychozi: '', zapasy: {} }, polozky: [] } :
      { id: 'studio_1', polozky: [{ id: 'studio_1', druh: d.druh, nazev: d.nazev, nahled, popisek: '', kdo: kdo.jmeno, moje: true, pocet: 1, vytvoreno: Date.now(), plan: { stav: 'navrh', kdy: Date.now() } }] };
    r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify(platny ? { ok: true, data } : { ok: false, chyba: 'klic' }) });
  }));
});

test('šířky PC', () => studio({ viewport: { width: 1280, height: 800 } }, DEMO, async (p) => {
  for (const w of [1280, 1920]) {
    await p.setViewportSize({ width: w, height: w === 1280 ? 800 : 1080 });
    for (const str of ['sablony', 'zapas', 'sestava', 'odeslane']) {
      await p.evaluate((h) => { location.hash = '#/' + h; }, str);
      await p.waitForFunction((h) => document.body.dataset.stranka === h, str);
      assert.ok(await preteka(p) <= 0, str + ' přetéká na ' + w);
      if (str === 'sablony') await nahledyHotove(p);
      await snimek(p, 'pc' + w + '_' + str);
    }
  }
}));

test('motor bez Studia: šablony jdou dál', () => studio(TELEFON, { 'asistent.pripojeni': { url: 'https://script.google.com/macros/s/ZKOUSKA/exec', klic: 'hlavni' } }, async (p) => {
  await p.waitForFunction(() => /s novou verzí motoru/.test(document.querySelector('#obsah').textContent));
  await p.locator('.cip', { hasText: 'Víkend a klub' }).click();
  await p.locator('.mrizka [data-id="narozeniny"]').click();
  await p.waitForSelector('#platno');
}, (k) => k.route('https://script.google.com/**', (r) => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify({ ok: false, chyba: 'Neznámá akce.' }) }))));

test('pomalý motor: karta píše, že zápasy načítá', () => studio(TELEFON, { 'asistent.pripojeni': { url: 'https://script.google.com/macros/s/ZKOUSKA/exec', klic: 'hlavni' } }, async (p) => {
  assert.ok(/Načítám zápasy/.test(await p.locator('.zapas-karta').textContent()), 'během načítání nesmí tvrdit, že zápas není');
}, (k) => k.route('https://script.google.com/**', () => { /* odpověď nepřijde */ })));

test('tmavý režim a iPad', () => studio({ viewport: { width: 1024, height: 768 }, colorScheme: 'dark' }, DEMO, async (p) => {
  await p.waitForSelector('.zk__tym'); await nahledyHotove(p);
  assert.ok(await preteka(p) <= 0);
  await snimek(p, 'ipad_tmavy_sablony');
  await p.goto(adresa + '/studio/#/zapas'); await p.waitForSelector('#yt');
  assert.ok(await preteka(p) <= 0);
  await snimek(p, 'ipad_tmavy_zapas');
}));

(async () => {
  const srv = http.createServer((q, r) => {
    let f = path.join(KOREN, decodeURIComponent(q.url.split(/[?#]/)[0]));
    if (f.endsWith(path.sep)) f += 'index.html';
    fs.readFile(f, (e, b) => { if (e) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', TYPY[path.extname(f)] || 'application/octet-stream'); r.end(b); });
  }).listen(0, '127.0.0.1');
  await new Promise((ok) => srv.once('listening', ok));
  adresa = 'http://127.0.0.1:' + srv.address().port;
  prohlizec = await chromium.launch(process.env.KANAL ? { channel: process.env.KANAL } : {}).catch(() => chromium.launch({ channel: 'msedge' }));
  let spatne = 0;
  // po pěti naráz (každý test má vlastní kontext)
  const fronta = testy.filter(([n]) => n.includes(JEN));
  await Promise.all([1, 2, 3, 4, 5].map(async () => { for (let t; (t = fronta.shift());) { const od = Date.now(); try { await t[1](); console.log('ok   ' + t[0] + ' (' + ((Date.now() - od) / 1000).toFixed(1) + ' s)'); } catch (e) { spatne++; console.log('CHYBA ' + t[0] + '\n   ' + String(e.stack || e).split('\n').slice(0, 6).join('\n   ')); } } }));
  await prohlizec.close(); srv.close();
  console.log(spatne ? 'NEPROŠLO: ' + spatne : 'Studio v prohlížeči: v pořádku ' + testy.filter(([n]) => n.includes(JEN)).length + ' testů');
  process.exitCode = spatne ? 1 : 0;
})();
