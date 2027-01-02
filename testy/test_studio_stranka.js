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
    await p.goto(adresa + '/studio/' + (volby.hash || '#/sablony'));
    await p.waitForFunction(() => window.studioPripraveno, null, { timeout: 20000 });
    await fn(p, k);
    assert.deepStrictEqual(chyby, [], 'chyby stránky');
  } finally { await k.close(); }
}
const DEMO = { 'asistent.pripojeni': { demo: true } };
const snimek = (p, n, cely) => p.screenshot({ path: path.join(VYSTUP, 'studio_' + n + '.png'), fullPage: !!cely });
const nahledyHotove = (p) => p.waitForFunction(() => { const v = innerHeight; return Array.from(document.querySelectorAll('canvas[data-nahled]')).filter((c) => c.offsetParent && c.getBoundingClientRect().top < v && c.getBoundingClientRect().left < Math.min(innerWidth, (c.closest('.pas') || document.body).getBoundingClientRect().right)).every((c) => c.dataset.hotovo); }, null, { timeout: 20000 });
const preteka = (p) => p.evaluate(() => document.documentElement.scrollWidth - Math.min(innerWidth, screen.width)); // telefon si širší stránku oddálí a innerWidth vyroste s ní
const klik = (p, a, kde) => p.locator((kde || '#obsah') + ' [data-a="' + a + '"]').first().click();
/** Plátno zmenšené na 27 bodů na šířku; `rozdil` = průměrný rozdíl barev (fotka se ukládá jako JPEG, na bod stejná není). */
const vzorek = (p) => p.evaluate(() => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(() => { const c = document.createElement('canvas'), z = document.querySelector('#platno'); c.width = 27; c.height = 48; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(z, 0, 0, 27, 48); ok(Array.from(x.getImageData(0, 0, 27, 48).data)); }))));
const rozdil = (a, b) => a.reduce((s, x, i) => s + Math.abs(x - b[i]), 0) / a.length;
/** Kde na plátně (podíl šířky a výšky) přibylo proti vzorku `bez` – střed pantera. */
const kdePribylo = async (p, bez) => {
  const ted = await vzorek(p), k = ted.length / (27 * 48); let n = 0, x = 0, y = 0;
  for (let i = 0; i < 27 * 48; i++) { let d = 0; for (let j = 0; j < k; j++) d += Math.abs(ted[i * k + j] - bez[i * k + j]); if (d > 60) { n++; x += i % 27 + 0.5; y += Math.floor(i / 27) + 0.5; } }
  return { n, x: x / n / 27, y: y / n / 48 };
};
/** Otisk plátna – pozná, že se obrázek změnil. */
const otisk = (p) => p.evaluate(() => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(() => { const c = document.querySelector('#platno'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let h = 0; for (let i = 0; i < d.length; i += 397) h = (h * 31 + d[i]) | 0; ok(h); }))));

for (const [jmeno, volby] of [['telefon', TELEFON], ['pc', PC]]) {
  test('od gólu k příběhu – ' + jmeno, () => studio(Object.assign({ hash: '#/zapas' }, volby), DEMO, async (p) => {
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
    assert.ok(/^(Vedeme|Je to|Prohráváme) \d+:\d+, soupeř .+\. Zveřejnit\?$/.test(await p.locator('.okno [data-a="poslat"]').innerText().then((t) => t.split('\n')[0])), 'výsledek slovy');
    await p.locator('.okno [data-a="poslat"]').click();
    await p.waitForFunction(() => document.body.dataset.stranka === 'chysta' && /Vyšlo na Instagramu/.test(document.querySelector('#toast').textContent), null, { timeout: 15000 });
    await p.evaluate(() => { location.hash = '#/odeslane'; });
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
    await p.locator('[data-cast="vzhled"] .sab:not(.je)').first().click();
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
    // strana vybraná do příběhu zůstane vybraná, i když se posune; po smazání platí první
    const doPribehu = (ma, proc) => p.waitForFunction((n) => { const x = JSON.parse(localStorage.getItem('studio.prace')); return String(x.pribehStrany || [x.pribehStrana || 0]) === String(n); }, ma).catch(() => assert.fail(proc || 'do příběhu jde strana ' + ma)); // ukládá se se zpožděním
    await p.evaluate(() => { const x = JSON.parse(localStorage.getItem('studio.prace')); localStorage.setItem('studio.prace', JSON.stringify(Object.assign(x, { pribehStrana: 1, aktivni: 1 }))); });
    await p.reload(); await p.waitForFunction(() => window.studioPripraveno); await p.waitForSelector('.pas--strany');
    await klik(p, 'str-vpravo'); await doPribehu(2, 'posunula se i se svou stranou');
    await klik(p, 'str-vlevo'); await klik(p, 'str-vlevo'); await doPribehu(0); await klik(p, 'str-vpravo'); await doPribehu(1, 'i vybraná první se posune');
    await klik(p, 'str-pryc'); await doPribehu(0, 'smazaná strana do příběhu nejde');
    // víc stran: označí se v okně vydání, náhled příběhů i tlačítko to řeknou a posun stran výběr nerozhodí
    await p.evaluate(() => { const x = JSON.parse(localStorage.getItem('studio.prace')); localStorage.setItem('studio.prace', JSON.stringify(Object.assign(x, { pribehStrany: [0, 2], aktivni: 0 }))); });
    await p.reload(); await p.waitForFunction(() => window.studioPripraveno); await p.waitForSelector('.pas--strany');
    await klik(p, 'str-vpravo'); await doPribehu('1,2', 'obě strany drží výběr');
  }));
}

// jeden vzhled drží celý zápas: pozvánka, gól, poločas i konec ze stejné sady; volba přežije načtení a jde i do motoru
for (const [jmeno, volby] of [['telefon', TELEFON], ['pc', PC]]) {
  test('sada zápasu – ' + jmeno, () => studio(Object.assign({ hash: '#/zapas' }, volby), DEMO, async (p) => {
    await p.waitForSelector('.zk__tym');
    const sablona = () => p.evaluate(() => JSON.parse(localStorage.getItem('studio.prace')).strany[0].sablona);
    const vybrana = () => p.locator('.prepinac--sady [aria-pressed="true"]').first().innerText();
    const zpet = async () => { await p.evaluate(() => { location.hash = '#/zapas'; }); await p.waitForSelector('.zk__tym'); };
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
  return studio(Object.assign({ hash: '#/zapas' }, TELEFON), { 'studio.pripojeni': { url: 'https://script.google.com/macros/s/ZKOUSKA/exec', klic: 'st_' + 'd'.repeat(64) } }, async (p) => {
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
  await p.locator('.ed-hlava [data-a="zpet"]').click();
  await p.waitForFunction(() => document.body.dataset.stranka === 'sablony');
  await p.locator('.cip', { hasText: 'Po zápase' }).click();
  await p.locator('.mrizka [data-id="konec_vyhra_panter"]').click();
  await p.waitForSelector('#platno');
  await zprava('Není zadané skóre');
  await p.locator('.ed-zalozky [data-id="skore"]').click();
  const plus = p.locator('[data-a="skore"][data-o="1"]');
  await plus.first().click(); await plus.last().click();
  await zprava('K výsledku 1:1');
}));

test('rozdělaná práce přežije zavření', () => studio(Object.assign({ hash: '#/zapas' }, TELEFON), DEMO, async (p) => {
  await klik(p, 'gol');
  await p.setInputFiles('#vstup-foto', FOTKA);
  await p.waitForFunction(() => /přidaná/.test(document.querySelector('#toast').textContent));
  await p.waitForTimeout(800);
  const pred = await vzorek(p);
  await p.reload();
  await p.waitForFunction(() => window.studioPripraveno);
  await p.waitForSelector('#platno');
  let po = 999;
  for (let i = 0; i < 20 && po >= 2; i++) { await p.waitForTimeout(300); po = rozdil(await vzorek(p), pred); } // na vytíženém počítači se plátno nakreslí později
  assert.ok(po < 2, 'stejný obrázek i s fotkou (rozdíl ' + po.toFixed(2) + ')');
}));

test('společná fotka týmu: jednou uložená se nabídne sama, i po zavření; inkasovali jen změní skóre', () => studio(Object.assign({ hash: '#/zapas' }, TELEFON), DEMO, async (p) => {
  await p.waitForSelector('.zk__tym');
  await klik(p, 'inkasovali');
  await p.waitForFunction(() => /0:1|1:0/.test(document.querySelector('.zk__skore').textContent));
  assert.strictEqual(await p.locator('#platno').count(), 0, 'inkasovali neotevírá obrázek');
  await p.evaluate(() => { location.hash = '#/sablony'; }); await p.waitForSelector('.cip');
  assert.ok(!/Sestava/.test(await p.locator('#obsah').innerText()), 'sestava je jen u zápasu');
  const otevri = async () => { await p.evaluate(() => { location.hash = '#/zapas'; }); await p.locator('.karta .sab[data-id="sestava_tym"]').click(); await p.waitForSelector('#platno'); };
  await otevri();
  assert.strictEqual(await p.locator('[data-a="foto-tymu"]').count(), 0, 'bez fotky není co pamatovat');
  await p.setInputFiles('#vstup-foto', FOTKA);
  await p.waitForSelector('[data-a="foto-tymu"]');
  await klik(p, 'foto-tymu');
  await p.waitForFunction(() => { const t = JSON.parse(localStorage.getItem('studio.tymy') || '{}').A; return t && t.kdy > 0; });
  await p.waitForTimeout(2500); await snimek(p, 'telefon_sestava_tym');
  const s = await otisk(p);
  await p.reload(); await p.waitForFunction(() => window.studioPripraveno);
  await p.locator('.ed-hlava [data-a="zpet"]').click();
  await otevri(); await p.locator('.ed-zalozky [data-id="fotka"]').click();
  await p.waitForSelector('[data-a="foto-tymu"]');
  assert.ok(await p.evaluate(() => JSON.parse(localStorage.getItem('studio.tymy')).A.f.id === JSON.parse(localStorage.getItem('studio.prace')).strany[0].fotky[0].id), 'nový obrázek má fotku týmu');
  await klik(p, 'foto-pryc');
  await p.locator('.ed-vzhled button:not(.je)').first().click();
  assert.ok(await p.evaluate(() => new Promise((ok) => setTimeout(() => ok(!JSON.parse(localStorage.getItem('studio.prace')).strany[0].fotky[0]), 600))), 'odebraná fotka se sama nevrátí');
  assert.ok(s);
}));

test('fotku týmu uloženou jinde Studio stáhne z motoru', () => {
  const obrazek = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(__dirname, 'studio_fotka.jpg')).toString('base64'), volani = [];
  return studio(Object.assign({ hash: '#/sablony' }, TELEFON), { 'studio.pripojeni': { url: 'https://script.google.com/macros/s/ZKOUSKA/exec', klic: 'st_' + 'b'.repeat(64) } }, async (p) => {
    await p.waitForFunction(() => { const t = JSON.parse(localStorage.getItem('studio.tymy') || '{}').A; return t && t.kdy === 1234; });
    await p.evaluate(() => { location.hash = '#/zapas'; }); await p.locator('.karta .sab[data-id="sestava_tym"]').click();
    await p.locator('.ed-zalozky [data-id="fotka"]').click(); await p.waitForSelector('[data-a="foto-tymu"]');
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
  return studio(Object.assign({ hash: '#/zapas' }, TELEFON), { 'studio.pripojeni': { url: 'https://script.google.com/macros/s/ZKOUSKA/exec', klic: 'st_' + 'c'.repeat(64) } }, async (p, k) => {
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
    await p.waitForSelector('[data-a="fronta-ukaz"]', { timeout: 30000 });
    await snimek(p, 'telefon_bez_signalu');
    assert.strictEqual(ulozene.length, 0);
    signal = true; await k.setOffline(false);
    await p.waitForFunction(() => /Signál je zpátky/.test(document.querySelector('#toast').textContent));
    await p.reload(); await p.waitForFunction(() => window.studioPripraveno);
    await p.waitForSelector('[data-a="fronta-ukaz"]');
    assert.strictEqual(ulozene.length, 0, 'samo nic neodešlo');
    await klik(p, 'fronta-ukaz');
    const znovu = p.locator('.okno [data-a="poslat"]:not([disabled])'); await znovu.click();
    assert.strictEqual(await znovu.innerText(), 'Vyhráli jsme 2:0, soupeř Mutěnice. Zveřejnit?');
    assert.strictEqual(ulozene.length, 0, 'první klepnutí se jen zeptá');
    await znovu.click();
    await p.waitForFunction(() => /Vyšlo/.test(document.querySelector('#obsah').textContent));
    assert.strictEqual(ulozene.length, 1);
    assert.strictEqual(await p.locator('[data-a="fronta-ukaz"]').count(), 0, 'fronta je prázdná');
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

// i když člověk text při druhém odeslání změní a hodiny v telefonu nesedí; starší motor číslo zásilky nevrací, pozná se to podle obsahu
for (const [motor, cisla] of [['motor s číslem zásilky', true], ['starší motor', false]]) test('ztracená odpověď: motor obrázek přijal, po návratu zmizí z fronty a nepošle se podruhé; jiný člověk frontu nevidí – ' + motor, () => {
  let ztrati = true, kdo = 'Kája Zkušební'; const ulozene = [];
  return studio(TELEFON, { 'studio.pripojeni': { url: 'https://script.google.com/macros/s/ZKOUSKA/exec', klic: 'st_' + 'd'.repeat(64) } }, async (p) => {
    await p.waitForSelector('.cipy--tymy');
    await p.locator('.cip', { hasText: 'Klub' }).click(); await p.locator('.mrizka [data-id="narozeniny"]').click(); await p.waitForSelector('#platno');
    await klik(p, 'hotovo');
    const poslat = p.locator('.okno [data-a="poslat"]:not([disabled])');
    await poslat.waitFor(); await poslat.click();
    assert.strictEqual(await poslat.innerText(), 'Opravdu zveřejnit na klubový účet?');
    await poslat.click();
    await p.waitForSelector('[data-a="fronta-ukaz"]', { timeout: 40000 });
    assert.ok(ulozene.length >= 1, 'motor ho dostal');
    await klik(p, 'fronta-ukaz'); await p.locator('.okno [data-popisek]').fill('Úplně nový text');
    const znovu = p.locator('.okno [data-a="poslat"]:not([disabled])'); await znovu.click(); await znovu.click();
    await p.waitForFunction(() => /Pořád bez signálu/.test(document.querySelector('#toast').textContent), null, { timeout: 40000 });
    const pocet = ulozene.length; assert.strictEqual(ulozene[pocet - 1].popisek, 'Úplně nový text'); assert.ok(/^[0-9a-f]{24}$/.test(ulozene[0].zasilka) && ulozene.every((x) => x.zasilka === ulozene[0].zasilka), 'pořád tatáž zásilka');
    kdo = 'Jiný Člověk'; await p.reload(); await p.waitForFunction(() => window.studioPripraveno);
    await p.waitForFunction(() => /Jiný Člověk/.test(document.body.textContent));
    assert.strictEqual(await p.locator('[data-a="fronta-ukaz"]').count(), 0, 'cizí zásilka není vidět');
    kdo = 'Kája Zkušební'; ztrati = false; await p.reload(); await p.waitForFunction(() => window.studioPripraveno);
    await p.waitForFunction(() => /Vyšlo/.test(document.querySelector('#obsah').textContent) && !document.querySelector('[data-a="fronta-ukaz"]'));
    assert.strictEqual(ulozene.length, pocet, 'podruhé se neposlal');
  }, (k) => k.route('https://script.google.com/**', (r) => {
    const d = JSON.parse(r.request().postData());
    if (d.akce === 'studioUlozit') { ulozene.push(d); if (ztrati) return r.abort(); }
    const z = { id: 'z1', tym: 'A', zacatek: new Date(Date.now() + 864e5).toISOString(), domaci: 'FK Agro Vnorovy', hoste: 'FK Mutěnice', doma: true, misto: '', vysledek: '' };
    const u = ulozene[ulozene.length - 1], polozky = u && !ztrati ? [{ id: 'studio_1', druh: u.druh, nazev: u.nazev, nahled: u.nahled, otisk: u.otisk, popisek: u.popisek, oznacit: u.oznacit, ...(cisla ? { zasilka: u.zasilka } : {}), kdo, moje: true, pocet: 1, vytvoreno: Date.now() - 36e5, plan: { stav: 'hotovo', zverejneno: Date.now() } }] : [];
    const data = d.akce === 'studioData' ? { verze: 'test', kdo: { jmeno: kdo, prava: 'zverejnit', michal: false }, ted: Date.now(), zapasy: [z], hraci: {}, youtube: {}, tymy: {}, polozky } : { id: 'studio_1', polozky };
    r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify({ ok: true, data }) });
  }));
});

test('písmo: bez něj nejde obrázek ven, po prvním otevření funguje i bez signálu', async () => {
  await studio(TELEFON, DEMO, async (p) => {
    await p.locator('.cip', { hasText: 'Klub' }).click(); await p.locator('.mrizka [data-id="narozeniny"]').click(); await p.waitForSelector('#platno');
    await klik(p, 'hotovo');
    await p.waitForFunction(() => /klubové písmo/.test(document.body.textContent));
    assert.ok(await p.locator('.okno [data-a="ulozit"]').first().isDisabled(), 'uložit nejde');
  }, (k) => k.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort()));
  await studio(Object.assign({ serviceWorkers: 'allow' }, TELEFON), DEMO, async (p, k) => {
    await p.evaluate(async () => { for (let i = 0; i < 100; i++) { if ((await caches.has('studio-pismo')) && (await (await caches.open('studio-pismo')).keys()).some((r) => /googleapis/.test(r.url)) && navigator.serviceWorker.controller) return; await new Promise((ok) => setTimeout(ok, 200)); } throw new Error('služba není připravená'); }); // waitForFunction na slib nečeká
    await k.setOffline(true); await p.reload(); await p.waitForFunction(() => window.studioPripraveno, null, { timeout: 20000 });
    assert.ok(await p.evaluate(async () => (await document.fonts.load('italic 800 40px "Barlow Condensed"', 'GÓL Ř')).length > 0), 'písmo ze zařízení');
  });
});

test('vlastní zápas a bez připojení', () => studio(Object.assign({ hash: '#/zapas' }, TELEFON), {}, async (p) => {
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
    assert.strictEqual(await p.locator('.okno [data-a="poslat"]').innerText().then((t) => t.split('\n')[0]), 'Poslat ke schválení');
    assert.strictEqual(await p.locator('.okno [data-a="kdy"]').count(), 0, 'host nevolí čas zveřejnění');
    await p.locator('.okno [data-a="poslat"]').click();
    await p.waitForFunction(() => !document.querySelector('.okno') && /Čeká na schválení/.test(document.querySelector('#obsah').innerText));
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

test('kolega: co se chystá a reel ke schválení', () => {
  const volani = [], ted = Date.now(), kdo = { jmeno: 'Kája Zkušební', prava: 'navrh', michal: false };
  const dil = { id: 'd1', nazev: 'Béčko – Soupeř P', tym: 'B', format: 'reel', termin: null, cas: '', stav: 'reel', reel: 'reel_x', delka: 40, pribehDelka: 0, nahled: '', popisek: 'Text', navrhy: [] };
  const plan = () => ({ ted, dily: [Object.assign({}, dil, volani.some((v) => v.akce === 'studioReel') ? { studio: { id: 's1', druh: 'reel', kdo: kdo.jmeno, moje: true, kam: 'oboje', stav: 'navrh', kdy: ted + 864e5, popisek: 'Text', oznacit: ['hrac_ukazka1'] } } : null)],
    jine: [{ typ: 'plakat', id: 'x', stav: 'ceka', kdy: ted + 2 * 864e5, kam: 'prispevek', nazev: 'Plakát na víkend' }], skupiny: [{ id: 'sk', nazev: 'Hráči', ucty: ['hrac_ukazka1'] }], jmena: { hrac_ukazka1: 'Ondra Vymyšlený' } });
  return studio(Object.assign({ hash: '#/' }, TELEFON), { 'studio.pripojeni': { url: 'https://script.google.com/macros/s/ZKOUSKA/exec', klic: 'st_' + 'c'.repeat(64) } }, async (p) => {
    await p.waitForSelector('.chy');
    await p.locator('.chy', { hasText: 'Plakát' }).click(); assert.strictEqual(await p.locator('.okno [data-a="poslat"], .okno [data-a="zrusit"]').count(), 0, 'cizí plakát je jen k nahlédnutí'); await p.locator('.okno__zavrit').first().click();
    assert.strictEqual(await p.locator('.chy-pata a').count(), 0, 'kolega nemá odkaz do Asistenta');
    await p.locator('.chy', { hasText: 'Soupeř P' }).click();
    await p.locator('.okno .ucty [data-u="skupina"]').click();
    assert.strictEqual(await p.locator('.okno [data-a="ulozit"], .okno [data-kdy]').count(), 0, 'bez práva zveřejnit nic nepřepíše ani nepustí hned');
    assert.strictEqual(await p.locator('.okno [data-a="poslat"]').innerText().then((t) => t.split('\n')[0]), 'Poslat ke schválení');
    await p.locator('.okno [data-a="poslat"]').click();
    await p.waitForFunction(() => /Čeká na schválení/.test(document.querySelector('#obsah').innerText));
    const u = volani.find((v) => v.akce === 'studioReel');
    assert.deepStrictEqual([u.reel, u.popisek, u.oznacit, u.kdy > ted], ['reel_x', 'Text', ['hrac_ukazka1'], true]);
    assert.ok(!volani.some((v) => /Krok$/.test(v.akce)), 'nic nezveřejňuje');
  }, (k) => k.route('https://script.google.com/**', (r) => {
    const d = JSON.parse(r.request().postData()); volani.push(d);
    const data = d.akce === 'studioData' ? { verze: 'test', umi: ['plan', 'oznacit', 'oslavy'], kdo, ted, zapasy: [], hraci: {}, youtube: { vychozi: '', zapasy: {} }, polozky: [] } : d.akce === 'studioPlan' ? plan() : { plan: plan(), polozky: [] };
    r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify({ ok: true, data }) });
  }));
});

for (const [kde, zarizeni, prava] of [['telefon', TELEFON, 'navrh'], ['PC', { viewport: { width: 1280, height: 860 } }, 'zverejnit']]) test('co naplánoval někdo jiný: jméno, štítek Nové a okno jen ke čtení – ' + kde, () => {
  const ted = Date.now(), H = 36e5, kdo = { jmeno: 'Kája Zkušební', prava, michal: false }, dil = { tym: 'A', termin: null, cas: '', navrhy: [], nahled: '', popisek: 'Text' };
  const plan = { ted, skupiny: [], jmena: {}, vyslo: [], dily: [
    Object.assign({ id: 'd1', nazev: 'Áčko – Soupeř F', format: 'reel', reel: 'reel_x', delka: 40, stav: 'naplanovano', ig: { stav: 'ceka', kdy: ted + 30 * H, kam: 'prispevek', oznacit: [], kdo: 'Michal' } }, dil),
    Object.assign({ id: 'd2', nazev: 'Moje čísla', format: 'karusel', snimku: 3, stav: 'nachystano', studio: { id: 's2', druh: 'karusel', stav: 'ceka', kdy: ted + 50 * H, kam: 'prispevek', kdo: kdo.jmeno, moje: true, oznacit: [] } }, dil),
    Object.assign({ id: 'd3', nazev: 'Cizí čísla', format: 'karusel', snimku: 3, stav: 'nachystano', studio: { id: 's3', druh: 'karusel', stav: 'ceka', kdy: ted + 70 * H, kam: 'prispevek', kdo: 'Robin Vymyšlený', moje: false } }, dil)],
    jine: [{ typ: 'studio', id: 'n1', druh: 'pribeh', stav: 'navrh', kdy: ted + 20 * H, kam: 'pribeh', nazev: 'Pozvánka', kdo: 'Robin Vymyšlený' }] };
  return studio(Object.assign({ hash: '#/' }, zarizeni), { 'studio.pripojeni': { url: 'https://script.google.com/macros/s/ZKOUSKA/exec', klic: 'st_' + 'd'.repeat(64) } }, async (p) => {
    const radek = (t) => p.locator('.chy', { hasText: t }), zavri = () => p.locator('.okno__zavrit').first().click();
    await radek('Soupeř F').waitFor();
    assert.ok(/plánuje Michal/.test(await radek('Soupeř F').innerText()) && /plánuje Robin/.test(await radek('Cizí čísla').innerText()) && /navrhuje Robin/.test(await radek('Pozvánka').innerText()));
    assert.ok(!/Kája|plánuje/.test(await radek('Moje čísla').innerText()), 'u svého jméno není');
    assert.ok(/Pozvánka/.test(await p.locator('.chy-oddil', { hasText: 'Čeká na schválení' }).first().innerText()));
    assert.strictEqual(await p.locator('.stitek--nove').count(), 0, 'poprvé nic nové není');
    // někdo mezitím naplánoval další věc → po návratu je vidět jako nová a zůstane tak i po dalším načtení
    plan.jine.push({ typ: 'studio', id: 'n2', druh: 'prispevek', stav: 'ceka', kdy: ted + 26 * H, kam: 'oboje', nazev: 'Díky fanouškům', kdo: 'Robin Vymyšlený' });
    for (let i = 0; i < 2; i++) {
      await p.reload(); await radek('Díky fanouškům').waitFor();
      assert.deepStrictEqual(await p.locator('.stitek--nove').evaluateAll((l) => l.map((x) => x.closest('.chy').querySelector('b').textContent)), ['Díky fanouškům']);
    }
    const pretika = await p.evaluate(() => [...document.querySelectorAll('.chy')].filter((x) => x.scrollWidth > x.clientWidth + 1).length + (document.documentElement.scrollWidth > innerWidth ? 1 : 0)); assert.strictEqual(pretika, 0);
    await snimek(p, 'kdo_planuje_' + kde.toLowerCase());
    await radek('Díky fanouškům').click(); assert.ok(/Plánuje Robin/.test(await p.locator('.okno').innerText())); assert.strictEqual(await p.locator('.okno [data-a="poslat"], .okno [data-a="zrusit"]').count(), 0); await snimek(p, 'kdo_planuje_okno_' + kde.toLowerCase()); await zavri();
    await radek('Pozvánka').click(); assert.ok(/Navrhuje Robin.*Čeká, až to Michal schválí/s.test(await p.locator('.okno').innerText())); await zavri();
    await radek('Cizí čísla').click(); assert.ok(/Plánuje Robin.*Změnu domluv/s.test(await p.locator('.okno').innerText())); assert.strictEqual(await p.locator('.okno [data-a="poslat"], .okno [data-a="zrusit"]').count(), 0, 'cizí karusel nejde měnit'); await zavri();
    await radek('Soupeř F').click(); assert.ok(/Plánuje Michal/.test(await p.locator('.okno').innerText())); assert.strictEqual(await p.locator('.okno [data-a="zrusit"]').count(), prava === 'zverejnit' ? 1 : 0);
  }, (k) => k.route('https://script.google.com/**', (r) => {
    const d = JSON.parse(r.request().postData());
    const data = d.akce === 'studioData' ? { verze: 'test', umi: ['plan', 'oznacit', 'oslavy'], kdo, ted, zapasy: [], hraci: {}, youtube: { vychozi: '', zapasy: {} }, polozky: [] } : d.akce === 'studioPlan' ? plan : { plan, polozky: [] };
    r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify({ ok: true, data }) });
  }));
});

test('víc snímků do příběhu: starší motor umí jen jeden, klepnutí ho přepne', () => studio(Object.assign({ hash: '#/' }, TELEFON), DEMO, async (p) => {
  await p.locator('#obsah button', { hasText: 'Podzim v číslech' }).first().waitFor();
  await p.evaluate(async () => { const { S } = await import('./js/jadro.js'); S.data.umi = S.data.umi.filter((x) => x !== 'pribehy'); });
  await p.locator('#obsah button', { hasText: 'Podzim v číslech' }).first().click(); await p.waitForSelector('.okno .snimek__cislo');
  if (await p.locator('.okno [data-a="kam-vyjde"][data-id="pribeh"].je').count() === 0) await p.locator('.okno [data-a="kam-vyjde"][data-id="pribeh"]').click();
  const oznacene = () => p.locator('.okno .snimek__pribeh[aria-pressed="true"]').evaluateAll((l) => l.map((x) => x.dataset.id).join());
  await p.locator('.okno [data-a="do-pribehu"][data-id="4"]').click(); assert.strictEqual(await oznacene(), '4'); await p.locator('.okno [data-a="do-pribehu"][data-id="2"]').click(); assert.strictEqual(await oznacene(), '2');
  assert.ok(/snímek, který označíš/.test(await p.locator('.okno [data-kam-info]').innerText()) && /obojí/.test(await p.locator('.okno [data-a="poslat"]').innerText()), 'víc příběhů neslibuje');
}));

test('šířky PC', () => studio({ viewport: { width: 1280, height: 800 } }, DEMO, async (p) => {
  for (const w of [1280, 1920]) {
    await p.setViewportSize({ width: w, height: w === 1280 ? 800 : 1080 });
    for (const str of ['chysta', 'sablony', 'zapas', 'ceka', 'sestava', 'hraci', 'odeslane']) {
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

test('pomalý motor: karta píše, že zápasy načítá', () => studio(Object.assign({ hash: '#/zapas' }, TELEFON), { 'asistent.pripojeni': { url: 'https://script.google.com/macros/s/ZKOUSKA/exec', klic: 'hlavni' } }, async (p) => {
  assert.ok(/Načítám zápasy/.test(await p.locator('.zapas-karta').textContent()), 'během načítání nesmí tvrdit, že zápas není');
}, (k) => k.route('https://script.google.com/**', () => { /* odpověď nepřijde */ })));

for (const [jmeno, volby] of [['telefon', TELEFON], ['pc', PC]]) {
  test('chystá se – ' + jmeno, () => studio(Object.assign({ hash: '#/' }, volby), DEMO, async (p) => {
    const dil = (n) => p.locator('.chy', { hasText: n }), zavreno = () => p.waitForFunction(() => !document.querySelector('.okno'));
    const otevri = async (t) => { await p.waitForFunction(() => !/Ukládám|Ruším/.test(document.querySelector('#obsah').textContent)); await dil(t).click(); };
    await p.waitForSelector('.chy');
    assert.strictEqual(await p.evaluate(() => document.body.dataset.stranka), 'chysta', 'první stránka');
    assert.ok(await preteka(p) <= 0, 'stránka přetéká do strany');
    const text = await p.locator('#obsah').innerText();
    assert.ok(/Čeká na tebe/i.test(text) && /Pozvánka na zápas/.test(text) && /Kája Zkušební/.test(text), 'návrh od kolegy je nahoře');
    assert.ok(!/Víkend klubu/.test(text), 'vyšlé věci tu nejsou');
    assert.strictEqual(await p.locator('#lista a:visible').count(), 4);
    await snimek(p, jmeno + '_chysta', true);
    // reel: popisek z návrhu, příspěvek i příběh, účty ze skupiny, naplánovat
    await otevri('Soupeř P'); await p.waitForSelector('.okno [data-popisek]');
    assert.ok(/Góly Hráč 2/.test(await p.inputValue('[data-popisek]')), 'prázdný popisek se předvyplní prvním návrhem');
    await p.locator('.okno [data-a="navrh"][data-i="1"]').click();
    assert.ok(/Šest gólů/.test(await p.inputValue('[data-popisek]')));
    assert.strictEqual(await p.locator('.okno .kam .je').count(), 2, 'reel jde rovnou i do příběhu');
    await p.locator('.okno .ucty [data-u="skupina"]').first().click();
    assert.strictEqual(await p.locator('.okno .cip--vybrany').count(), 3, 'skupina přidá všechny své účty');
    await p.locator('.okno [data-ucty] input').fill('fanda');
    await p.locator('.okno [data-ucty] .clovek').first().click();
    assert.strictEqual(await p.locator('.okno .cip--vybrany').count(), 4, 'člověk jde najít podle jména');
    assert.ok(await p.evaluate(() => { const o = document.querySelector('.okno .okno__obal') || document.querySelector('.okno'); return o.scrollWidth <= o.clientWidth + 1; }), 'okno přetéká do strany');
    await snimek(p, jmeno + '_vydani');
    await p.locator('.okno [data-a="prehrat"]').click();
    await p.waitForFunction(() => { const x = document.querySelector('.okno video'); return x && x.readyState >= 1; });
    await p.locator('.okno [data-a="poslat"]').click(); await zavreno();
    assert.ok(/\+ příběh/.test(await dil('Soupeř P').innerText()) && /4 účty/.test(await dil('Soupeř P').innerText()), 'řádek ukazuje, co a kam půjde');
    assert.ok(await p.evaluate(() => Array.from(document.querySelectorAll('.chy-oddil')).find((x) => /Vyjde samo/i.test(x.textContent)).textContent.includes('Soupeř P')));
    // zveřejnit hned chce druhé klepnutí; potom díl zmizí
    await otevri('Soupeř P'); await p.locator('.okno [data-a="kdy"][data-id="ted"]').click();
    await p.locator('.okno [data-a="poslat"]').click();
    assert.ok(/Opravdu/.test(await p.locator('.okno [data-a="poslat"]').innerText().then((t) => t.split('\n')[0])), 'první klepnutí se jen zeptá');
    await p.locator('.okno [data-a="poslat"]').click(); await zavreno();
    await p.waitForFunction(() => !/Soupeř P/.test(document.querySelector('#obsah').innerText), null, { timeout: 15000 });
    // delší reel po termínu: jen příběh má krátkou ukázku
    assert.ok(/Termín prošel/.test(await dil('Soupeř I').innerText()));
    await otevri('Soupeř I'); if (!await p.locator('.okno [data-a="kam-vyjde"][data-id="pribeh"].je').count()) await p.locator('.okno [data-a="kam-vyjde"][data-id="pribeh"]').click();
    await p.locator('.okno [data-a="kam-vyjde"][data-id="prispevek"]').click();
    assert.ok(/ukázka/.test(await p.locator('.okno [data-kam-info]').innerText()));
    assert.ok(await p.locator('[data-popisek]').isHidden(), 'příběh popisek nemá');
    await p.locator('.okno [data-a="zavrit"], .okno .okno__zavrit').first().click(); await zavreno();
    // karusel: snímky, naplánovat i s příběhem, pak změnit a zrušit
    await otevri('Podzim v číslech'); await p.waitForFunction(() => document.querySelectorAll('.okno [data-nahled] img').length === 3);
    await p.locator('.okno [data-a="zvetsit"]').first().click(); await p.waitForSelector('.prohlizec img'); await snimek(p, jmeno + '_prohlizec'); await p.locator('.prohlizec [data-p="zavrit"]').click(); // snímek jde rozkliknout
    if (await p.locator('.okno [data-a="kam-vyjde"][data-id="pribeh"].je').count() === 0) await p.locator('.okno [data-a="kam-vyjde"][data-id="pribeh"]').click();
    // výběr snímků a snímek do příběhu přežijí uložený koncept; čísla snímků můžou mít mezeru (1, 2, 4)
    const vybrane = () => p.evaluate(() => [document.querySelector('.okno [data-nahled] h3').textContent, Array.from(document.querySelectorAll('.okno .snimek__cislo')).map((x) => x.textContent).join(''), Array.from(document.querySelectorAll('.okno .snimek__pribeh[aria-pressed="true"]')).map((x) => x.dataset.id).join()]);
    assert.deepStrictEqual(await vybrane(), ['Vybráno 3 z 3', '123', '1']);
    // do příběhu jde víc snímků: přidávají se v pořadí karuselu, poslední ubrat nejde a okno řekne, kolik jich bude
    const doPribehu = (c) => p.locator('.okno [data-a="do-pribehu"][data-id="' + c + '"]').click(), tlacitko = () => p.locator('.okno [data-a="poslat"]').innerText();
    await doPribehu(1); assert.strictEqual((await vybrane())[2], '1', 'poslední snímek v příběhu zůstane'); assert.ok(/Aspoň jeden snímek/.test(await p.locator('#toast').innerText()));
    await doPribehu(4); await doPribehu(2); assert.strictEqual((await vybrane())[2], '1,2,4');
    assert.ok(/3 snímky za sebou/.test(await p.locator('.okno [data-kam-info]').innerText()) && /i 3 příběhy/.test(await tlacitko()) && /prvního příběhu/.test(await p.locator('.okno [data-ucty-veta]').first().innerText()), await tlacitko());
    await snimek(p, jmeno + '_vic_pribehu');
    await doPribehu(1); assert.strictEqual((await vybrane())[2], '2,4'); await p.locator('.okno [data-a="snimek"][data-id="2"]').click();
    assert.ok(/obojí/.test(await tlacitko()), 'vynechaný snímek nejde ani do příběhu');
    assert.deepStrictEqual(await vybrane(), ['Vybráno 2 z 3', '1+2', '4']);
    await snimek(p, jmeno + '_vydani_karusel');
    await p.locator('.okno [data-a="ulozit"]').click(); await zavreno();
    await otevri('Podzim v číslech'); assert.deepStrictEqual(await vybrane(), ['Vybráno 2 z 3', '1+2', '4'], 'koncept drží i výběr snímků');
    await p.locator('.okno [data-a="poslat"]').click(); await zavreno();
    assert.strictEqual(await dil('Podzim v číslech').count(), 1, 'karusel dílu je v seznamu jen jednou');
    await dil('Podzim v číslech').click(); assert.strictEqual(await p.locator('.okno').count(), 0, 'dokud se ukládá, znovu otevřít nejde');
    await p.waitForFunction(() => /Naplánováno/.test(document.querySelector('#toast').textContent));
    assert.ok(!/Ukládám/.test(await dil('Podzim v číslech').innerText()), 'naplánovaný hned po uložení');
    assert.ok(await p.evaluate(async () => { const { S } = await import('./js/jadro.js'), d = S.plan.dily.find((x) => x.nazev === 'Podzim v číslech'); return !!d.snimkyOtisk && d.studio.snimkyOtisk === d.snimkyOtisk; }), 'karusel ví, z které verze snímků je');
    await otevri('Podzim v číslech'); assert.strictEqual(await p.locator('.okno [data-a="poslat"]').innerText().then((t) => t.split('\n')[0]), 'Uložit změny');
    assert.deepStrictEqual(await vybrane(), ['Vybráno 2 z 3', '1+2', '4'], 'naplánovaný výběr');
    await p.locator('.okno [data-a="snimek"][data-id="2"]').click(); await doPribehu(1); await p.locator('.okno [data-a="poslat"]').click(); await zavreno(); // jiný výběr u naplánovaného se opravdu uloží
    await p.waitForFunction(() => /Naplánováno/.test(document.querySelector('#toast').textContent));
    await otevri('Podzim v číslech'); assert.deepStrictEqual(await vybrane(), ['Vybráno 3 z 3', '123', '1,4'], 'změna snímků naplánovaného karuselu i příběhů');
    assert.ok(/Hned po něm 2 příběhy za sebou/.test(await p.locator('.okno .kontrola').innerText()), 'uložené je, kolik příběhů vyjde');
    // jen jiný výběr do příběhu = změna bez nového posílání snímků
    const ulozene = () => p.evaluate(async () => { const { S, motor } = await import('./js/jadro.js'), x = S.data.polozky.find((y) => y.nazev === 'Podzim v číslech'), o = await motor('studioObrazky', { id: x.id }); return [x.pribehu || 1, !!o.pribeh, (o.pribehDalsi || []).length, x.id]; }), pred = await ulozene();
    assert.deepStrictEqual(pred.slice(0, 3), [2, true, 1]);
    await doPribehu(2); await p.locator('.okno [data-a="poslat"]').click(); await zavreno(); await p.waitForFunction(() => /Naplánováno/.test(document.querySelector('#toast').textContent) && !/Ukládám/.test(document.querySelector('#obsah').textContent));
    await otevri('Podzim v číslech'); assert.deepStrictEqual([(await vybrane())[2], await ulozene()], ['1,2,4', [3, true, 2, pred[3]]]);
    await p.locator('.okno [data-a="zrusit"]').click(); await zavreno();
    await p.waitForFunction(() => /Podzim v číslech/.test(Array.from(document.querySelectorAll('.chy-oddil')).find((x) => /Hotové/.test(x.textContent)).textContent));
    // jen uložit: popisek se drží u dílu
    await otevri('Podzim v číslech'); await p.locator('[data-popisek]').fill('Vlastní popisek'); await p.locator('.okno [data-a="ulozit"]').click(); await zavreno();
    await otevri('Podzim v číslech'); assert.strictEqual(await p.inputValue('[data-popisek]'), 'Vlastní popisek');
  }));
  test('panter: oslava podle střelce – ' + jmeno, () => studio(Object.assign({ hash: '#/zapas' }, volby), DEMO, async (p) => {
    await p.waitForSelector('.zk__tym');
    // Filip Desítka slaví jako Haaland
    await p.evaluate(() => { location.hash = '#/hraci'; }); await p.waitForSelector('.seznam--hraci');
    await p.locator('.seznam--hraci .radek', { hasText: 'Filip Desítka' }).click(); await p.waitForSelector('.okno .poza');
    await p.waitForFunction(() => Array.from(document.querySelectorAll('.okno .poza img')).slice(0, 6).every((i) => i.complete && i.naturalWidth));
    await snimek(p, jmeno + '_oslavy_vyber');
    await p.locator('.okno [data-id="haaland"]').click();
    await p.waitForFunction(() => /Haaland · /.test(document.querySelector('.seznam--hraci').innerText));
    await p.waitForFunction(() => localStorage.getItem('studio.oslavy') === '{}'); // odešlo do motoru
    assert.ok(await preteka(p) <= 0); await snimek(p, jmeno + '_oslavy');
    // gól: panter se v šabloně gólu převlékne sám
    await p.evaluate(() => { location.hash = '#/zapas'; }); await p.waitForSelector('.zk__tym');
    await p.locator('.prepinac--sady [data-id="grafika"], .prepinac--sady button').first().click();
    await klik(p, 'gol'); await p.waitForSelector('#platno');
    await p.setInputFiles('#vstup-foto', FOTKA); await p.waitForFunction(() => /přidaná/.test(document.querySelector('#toast').textContent));
    if (jmeno === 'telefon') await p.locator('.ed-zalozky [data-id="skore"]').click();
    const pole = p.locator('[data-gol="0"][data-co="jmeno"]'); await pole.fill('Filip Desítka'); await pole.blur();
    const bez = await vzorek(p);
    assert.ok(/Panter slaví jako Haaland/.test(await p.locator('[data-slavi]').innerText()), 'po dopsání střelce se nabídne jeho oslava');
    await p.locator('[data-slavi] [data-a="panter-pridat"]').click();
    await p.waitForSelector('[data-a="panter-pryc"]'); await p.waitForTimeout(600);
    assert.ok(rozdil(bez, await vzorek(p)) > 0.5, 'panter je v obrázku');
    assert.ok(/Desítka/.test(await p.locator('.poza.je').innerText()) && /podle střelce/.test(await p.locator('.poza.je').innerText()));
    // chytne se v obrázku i z jiné části editoru a jde kamkoli; fotka pod ním zůstane na místě
    const r = await p.locator('#platno').boundingBox(), kde = await kdePribylo(p, bez), fotka = () => p.evaluate(() => JSON.stringify(JSON.parse(localStorage.getItem('studio.prace') || '{}').strany[0].fotky));
    if (jmeno === 'telefon') await p.locator('.ed-zalozky [data-id="skore"]').click();
    const predFotka = await fotka();
    await p.mouse.move(r.x + r.width * kde.x, r.y + r.height * kde.y); await p.mouse.down(); await p.mouse.move(r.x + r.width * 0.3, r.y + r.height * 0.25, { steps: 5 }); await p.mouse.up();
    const po = await kdePribylo(p, bez);
    assert.ok(Math.abs(po.x - 0.3) < 0.12 && Math.abs(po.y - 0.25) < 0.1, 'panter je tam, kam jsem ho přetáhl: ' + JSON.stringify([kde, po]));
    await p.waitForTimeout(700); assert.strictEqual(await fotka(), predFotka, 'fotka se nepohnula');
    await snimek(p, jmeno + '_panter');
    if (jmeno === 'telefon') await p.locator('.ed-zalozky [data-id="panter"]').click();
    await p.locator('[data-panter="vel"]').fill('1.4'); assert.ok((await kdePribylo(p, bez)).n > po.n, 'posuvník ho zvětší');
    await p.locator('[data-a="panter-zpet"]').click(); const zpet = await kdePribylo(p, bez);
    assert.ok(Math.abs(zpet.x - kde.x) < 0.02 && Math.abs(zpet.y - kde.y) < 0.02, 'Na původní místo ho vrátí');
    assert.ok(await p.locator('[data-a="panter-zpet"]').isDisabled());
    const haaland = await otisk(p);
    await p.locator('.pas--pozy [data-id="ronaldo"]').click(); await p.waitForTimeout(600);
    assert.notStrictEqual(await otisk(p), haaland, 'jiná oslava');
    await snimek(p, jmeno + '_panter_ronaldo');
    await p.locator('[data-a="panter-pryc"]').click(); await p.waitForTimeout(200);
    assert.ok(rozdil(bez, await vzorek(p)) < 0.5, 'bez pantera je obrázek jako předtím');
  }));
}

for (const [jmeno, volby] of [['telefon', TELEFON], ['pc', PC]]) {
  test('oprava výsledku u naplánovaného – ' + jmeno, () => studio(Object.assign({ hash: '#/zapas' }, volby), DEMO, async (p) => {
    await p.waitForSelector('.zk__tym');
    await p.locator('.prepinac--sady button').first().click();
    // výhra 1:0 naplánovaná na zítra
    await klik(p, 'gol'); await p.waitForSelector('#platno'); await p.evaluate(() => { location.hash = '#/zapas'; }); await p.waitForSelector('.zk__tym');
    await p.locator('.karta--sada [data-id="konec_vyhra_pismo"]').click(); await p.waitForSelector('#platno');
    assert.strictEqual(await p.locator('.ed-hlava .kam .je').count(), 2, 'výsledek jde rovnou do příběhu i příspěvku');
    await p.locator('.ed-format [data-id="prispevek"]').click(); assert.deepStrictEqual(await p.evaluate(() => [document.querySelector('#platno').width, document.querySelector('#platno').height]), [1080, 1350]);
    await klik(p, 'hotovo'); await p.waitForSelector('.okno [data-a="poslat"]:not([disabled])');
    assert.ok(/1\s*:\s*0/.test(await p.inputValue('[data-popisek]')), 'popisek nese skóre');
    await p.locator('.okno [data-a="kdy"][data-id="cas"]').click();
    await p.locator('.okno .ucty [data-u="skupina"]').first().click();
    const odesli = async () => { for (let i = 0; i < 2 && await p.locator('.okno').count(); i++) { await p.locator('.okno [data-a="poslat"]').click(); await p.waitForTimeout(700); } await p.waitForFunction(() => !document.querySelector('.okno')); };
    await odesli(); await p.waitForFunction(() => document.body.dataset.stranka === 'chysta');
    // na hřišti padl ještě gól: řádek to řekne sám
    await p.evaluate(() => { location.hash = '#/zapas'; }); await p.waitForSelector('.skore');
    await p.locator('[data-a="skore"][data-kdo="nase"][data-o="1"]').click();
    await p.evaluate(() => { location.hash = '#/chysta'; }); await p.waitForSelector('.chy');
    const radek = p.locator('.chy', { hasText: 'Starý výsledek' });
    await radek.first().waitFor(); assert.strictEqual(await radek.count(), 1, 'starý výsledek je označený');
    await snimek(p, jmeno + '_stary_vysledek', true);
    await radek.click(); await p.locator('.okno [data-a="upravit"]').click();
    await p.waitForSelector('#platno');
    await p.waitForFunction(() => /opravený/.test(document.querySelector('#toast').textContent));
    await klik(p, 'hotovo'); await p.waitForSelector('.okno [data-a="poslat"]:not([disabled])');
    assert.ok(/nahradí/.test(await p.locator('.okno .vyd__meta').innerText()));
    assert.ok(/2\s*:\s*0/.test(await p.inputValue('[data-popisek]')), 'popisek má nové skóre: ' + await p.inputValue('[data-popisek]'));
    assert.strictEqual(await p.locator('.okno .cip--vybrany').count(), 3, 'označení lidé zůstali');
    assert.ok(/Uložit změny/.test(await p.locator('.okno [data-a="poslat"]').innerText().then((t) => t.split('\n')[0])));
    await snimek(p, jmeno + '_oprava');
    await odesli(); await p.waitForFunction(() => document.body.dataset.stranka === 'chysta'); await p.waitForSelector('.chy');
    await p.waitForFunction(() => !/Starý výsledek/.test(document.querySelector('#obsah').textContent)); // ukládá se na pozadí
    assert.strictEqual(await p.locator('.chy', { hasText: 'Výsledek' }).count(), 1, 'oprava nahradila původní, není tam dvakrát');
  }));

  test('zápasy jsou připravené rovnou – ' + jmeno, () => studio(Object.assign({ hash: '#/chysta' }, volby), DEMO, async (p) => {
    await p.waitForSelector('.nz .sab'); await nahledyHotove(p);
    assert.ok(await preteka(p) <= 0, 'stránka přetéká do strany');
    const karta = p.locator('.nz', { hasText: 'B tým' }), souper = (await karta.locator('b').innerText()).split(' – ')[1];
    await karta.locator('.sab', { hasText: 'Pozvánka' }).click(); await p.waitForSelector('#platno');
    const prace = await p.evaluate(() => JSON.parse(localStorage.getItem('studio.prace') || '{}'));
    assert.ok(prace.zapas, 'obrázek má zápas'); await snimek(p, jmeno + '_pozvanka_b');
    // „Dnes hrajeme“ na příští týden se samo nabídne až na den zápasu
    await klik(p, 'hotovo'); await p.waitForSelector('.okno [data-a="poslat"]:not([disabled])');
    assert.ok(/Naplánovat\n.*9:00 · /.test(await p.locator('.okno [data-a="poslat"]').innerText()) && /T09:00$/.test(await p.inputValue('.okno [data-cas]')), 'čas: ' + await p.inputValue('.okno [data-cas]'));
    await p.locator('.okno__zavrit').first().click();
    // na stránce Vytvořit přepne tým jedno klepnutí, soupeř se nikde nevybírá
    await p.evaluate(() => { location.hash = '#/sablony'; }); await p.waitForSelector('.cipy--tymy');
    assert.ok((await p.locator('.cipy--tymy .je').innerText()).includes(souper), 'vybraný je zápas béčka');
    await p.locator('.cipy--tymy .cip', { hasText: 'Dorost' }).click();
    await p.waitForFunction(() => /Dorost/.test(document.querySelector('.cipy--tymy .je').innerText));
    assert.ok(await preteka(p) <= 0); await snimek(p, jmeno + '_tymy');
    // zápas mimo rozpis: uvidí ho všichni, hned je v nabídce, jde upravit i smazat
    await klik(p, 'vyber-zapas', '.cipy--tymy'); await p.waitForSelector('.okno--zapasy'); await snimek(p, jmeno + '_vyber_zapasu');
    await p.locator('.okno [data-a="vlastni"]').click(); await p.waitForSelector('.okno form');
    assert.ok(/každý, kdo Studio používá/.test(await p.locator('.okno[open]').innerText()));
  }));

  test('co nás čeká: týden, měsíc, příprava – ' + jmeno, () => studio(Object.assign({ hash: '#/ceka' }, volby), DEMO, async (p) => {
    await p.waitForSelector('[data-a="prehled"]'); await nahledyHotove(p); assert.ok(await preteka(p) <= 0, 'stránka přetéká do strany'); await snimek(p, jmeno + '_ceka', true);
    await p.locator('[data-id^="prehled|tyden"]').nth(1).click(); await p.waitForSelector('#platno');
    if (jmeno === 'telefon') await p.locator('.ed-zalozky [data-id="zapasy"]').click();
    const radku = () => p.locator('.zapas-radek').count(), tyden = await radku(), a = await otisk(p);
    assert.ok(tyden >= 2, 'týden má zápasy víc týmů: ' + tyden);
    await p.locator('[data-a="obdobi"][data-id="mesic"]').click(); const b = await otisk(p);
    assert.ok(await radku() >= tyden); assert.notStrictEqual(a, b, 'měsíc je jiný obrázek');
    await snimek(p, jmeno + '_co_nas_ceka');
    await p.locator('[data-obdobi="tym"]').selectOption('A');
    assert.ok(await p.evaluate(() => Array.from(document.querySelectorAll('.zapas-radek input[data-co="stitek"]')).every((i) => /kolo|liga/.test(i.value))) && await radku() < tyden + 3, 'jeden tým: místo jeho jména je na kartě kolo');
    await p.locator('[data-a="obdobi"][data-id="priprava"]').click();
    assert.ok(/Přípravné zápasy tu ještě nejsou/.test(await p.locator('.ed-panel').innerText()), 'prázdná příprava řekne, co dál');
    // přidaný přípravný zápas se v obrázku objeví sám
    await p.locator('.ed-panel [data-a="vlastni"]').click(); await p.waitForSelector('.okno form');
    await p.locator('.okno [name="souper"]').fill('Bzenec'); await p.locator('.okno [name="kdy"]').fill('2027-02-20T14:00'); await p.locator('.okno [name="soutez"]').fill('Přípravný zápas');
    await p.locator('.okno form .tl--hlavni').click(); await p.waitForFunction(() => document.querySelectorAll('.zapas-radek').length === 1);
    assert.ok(await preteka(p) <= 0); await snimek(p, jmeno + '_priprava');
  }));
}

for (const [jmeno, volby] of [['telefon', TELEFON], ['pc', PC]]) {
  test('co nás čeká a tabulka – ' + jmeno, () => studio(Object.assign({ hash: '#/ceka' }, volby), DEMO, async (p) => {
    await nahledyHotove(p); assert.ok(await preteka(p) <= 0, 'stránka přetéká do strany');
    assert.ok(/Co nás čeká/.test(await p.locator('nav .je').first().innerText()), 'je v horní liště');
    // znaky mají soupeři ze všech nabízených týdnů a měsíců, ne jen z nejbližších zápasů
    await p.evaluate(async () => { const { S, hooky } = await import('./js/jadro.js'), d = new Date(Date.now() + 20 * 864e5).toISOString().slice(0, 10); while (!S.data) await new Promise((ok) => setTimeout(ok, 100)); S.data.zapasy.push({ id: 'zkouska', tym: 'A', zacatek: d + 'T15:00:00+01:00', domaci: 'FK Agro Vnorovy', hoste: 'TJ Sokol Krumvíř', doma: true }); hooky.prekresli(); });
    assert.ok(await p.evaluate(async () => { const { znakPro } = await import('./js/jadro.js'); for (let i = 0; i < 24 && !znakPro('TJ Sokol Krumvíř'); i++) await new Promise((ok) => setTimeout(ok, 250)); return !!znakPro('TJ Sokol Krumvíř'); }), 'soupeř za tři týdny nemá znak');
    assert.strictEqual(await p.locator('[data-id^="tabulka_"]').count(), 3, 'tři podoby tabulky');
    await p.locator('.prepinac [data-a="tabulka"][data-id="B"]').click(); await nahledyHotove(p); await snimek(p, jmeno + '_ceka', true);
    await p.locator('[data-id="tabulka_cela|B"]').click(); await p.waitForSelector('#platno');
    assert.strictEqual(await p.locator('.ed-hlava .kam .je').count(), 2, 'jde do příběhu i příspěvku');
    await p.locator('.ed-hlava .kam [data-id="prispevek"]').click(); assert.strictEqual(await p.locator('.ed-hlava .kam .je').count(), 1, 'jen příběh jedním klepnutím');
    await p.locator('.ed-hlava .kam [data-id="prispevek"]').click();
    const b = await otisk(p); await p.locator('[data-a="tabulka-tym"][data-id="A"]').click(); assert.notStrictEqual(await otisk(p), b, 'jiná soutěž');
    await p.waitForTimeout(400); await snimek(p, jmeno + '_tabulka');
    await klik(p, 'hotovo'); await p.waitForSelector('.okno [data-popisek]'); assert.ok(/\d+\. místo, \d+ bod/.test(await p.inputValue('[data-popisek]')), 'popisek je napsaný');
  }));

  test('panter zpoza dlaždice, velikost a animace do videa – ' + jmeno, () => studio(Object.assign({ hash: '#/zapas' }, volby), DEMO, async (p) => {
    await p.waitForSelector('.zk__tym'); await p.locator('.prepinac--sady [data-id="panter"]').first().click(); await klik(p, 'gol'); await p.waitForSelector('#platno');
    if (jmeno === 'telefon') await p.locator('.ed-zalozky [data-id="panter"]').click();
    await p.waitForSelector('[data-cast="panter"] [data-za="nahore"]');
    const pred = await otisk(p);
    for (const odkud of ['nahore', 'vlevo', 'vpravo']) assert.ok(await p.locator('[data-a="panter-odkud"][data-id="' + odkud + '"]').count() === 1, 'zpoza dlaždice: ' + odkud);
    await p.locator('[data-cast="panter"] [data-za="nahore"]').first().click(); await p.waitForTimeout(500);
    const shora = await otisk(p); assert.notStrictEqual(shora, pred, 'panter je za dlaždicí');
    await p.locator('[data-cast="panter"] input[data-panter="vel"]').evaluate((e) => { e.value = 1.5; e.dispatchEvent(new Event('input', { bubbles: true })); });
    assert.notStrictEqual(await otisk(p), shora, 'velikost jde měnit');
    await p.locator('[data-a="panter-pohyb"][data-id="pohyb"]').click(); await p.waitForFunction(() => document.querySelectorAll('.ed-format').length === 0);
    const a = await otisk(p); let hybe = false; for (let i = 0; i < 20 && !hybe; i++) { await p.waitForTimeout(400); hybe = await otisk(p) !== a; } assert.ok(hybe, 'animace v náhledu běží');
    await klik(p, 'hotovo'); await p.waitForFunction(() => { const v = document.querySelector('.okno [data-nahled] video'); return v && v.readyState >= 1 && v.duration > 2; }, null, { timeout: 45000 });
    await snimek(p, jmeno + '_animace_vydani');
  }));

  test('prošlé termíny a vzkaz Claudovi – ' + jmeno, () => studio(Object.assign({ hash: '#/chysta' }, volby), DEMO, async (p) => {
    await p.waitForSelector('.chy');
    assert.ok(/prošel|prošly|prošlo/.test(await p.locator('[data-a="prosle"]').locator('..').innerText()));
    await klik(p, 'prosle'); await p.waitForFunction(() => !document.querySelector('[data-a="prosle"]') && !/Termín prošel/.test(document.querySelector('#obsah').textContent));
    const dny = await p.evaluate(() => JSON.parse(localStorage.getItem('studio.plan')).dily.filter((d) => d.termin && !d.ig && !d.studio).map((d) => d.termin)); assert.strictEqual(new Set(dny).size, dny.length, 'každý díl má svůj den');
    // díl ve výrobě: název, popisek i vzkaz Claudovi
    await p.locator('.chy-oddil', { hasText: 'Ještě se vyrábí' }).locator('.chy').first().click(); await p.waitForSelector('.okno [data-vzkaz-text]');
    await p.locator('.okno [data-vzkaz-text]').fill('Druhý gól zkrátit'); await p.locator('.okno [data-a="vzkaz"]').click();
    await p.waitForFunction(() => /Druhý gól zkrátit/.test(document.querySelector('.okno [data-vzkaz]').textContent) && /Čeká na Clauda/.test(document.querySelector('.okno [data-vzkaz]').textContent));
    await p.locator('.okno [data-popisek]').fill('Nachystaný popisek'); await snimek(p, jmeno + '_vyrabi_se'); await p.locator('.okno [data-a="ulozit"]').click();
    await p.waitForFunction(() => /Uloženo/.test(document.querySelector('#toast').textContent));
  }));
}

for (const [jmeno, volby] of [['telefon', TELEFON], ['pc', PC], ['ipad', { viewport: { width: 820, height: 1180 }, hasTouch: true }]]) {
  test('koho označit a spolupráce – ' + jmeno, () => studio(Object.assign({ hash: '#/' }, volby), DEMO, async (p) => {
    await p.waitForSelector('.chy');
    // skupina o 24 lidech a dlouhé jméno (ukázka jich má málo)
    await p.evaluate(async () => { const { S } = await import('./js/jadro.js'); S.plan.skupiny.push({ id: 'sk_velka', nazev: 'Všichni hráči', ucty: Array.from({ length: 24 }, (_, i) => 'hrac_velky' + (i + 1)) }); for (let i = 1; i <= 24; i++) S.plan.jmena['hrac_velky' + i] = 'Vymyšlený Hráč ' + i; S.plan.jmena.hrac_velky1 = 'Maxmilián Dlouhojmenný-Vymyšlený'; });
    await p.locator('.chy', { hasText: 'Soupeř P' }).click(); await p.waitForSelector('.okno [data-ucty] .ucty');
    const u = p.locator('.okno [data-ucty]'), s = p.locator('.okno [data-spolu]'), vybrano = (k) => k.locator('.cip--vybrany').count(), sirka = () => p.evaluate(() => { const o = document.querySelector('.okno .okno__obal'); return o.scrollWidth - o.clientWidth; });
    assert.strictEqual(await u.locator('.clovek').count(), 0, 'seznam je sbalený, dokud o něj nejde');
    // otevřený seznam: skupiny ani vybraní nejsou vidět podruhé a tlačítko, kterým se otevřel, zůstalo na místě
    const vidno = (k, co) => k.locator(co).evaluateAll((l) => l.filter((x) => x.offsetParent).length), kde = (k, co) => k.locator(co).first().evaluate((x) => Math.round(x.getBoundingClientRect().top - x.closest('.ucty').getBoundingClientRect().top));
    assert.ok(await vidno(u, '.cip[data-u="skupina"]') > 1, 'zavřený nabízí celé skupiny');
    const tl = await kde(u, '[data-u="seznam"]'); await u.locator('[data-u="seznam"]').click(); assert.ok(Math.abs(await kde(u, '[data-u="seznam"]') - tl) <= 1, 'otevření nic neposune');
    assert.strictEqual(await vidno(u, '.cip[data-u="skupina"]'), 0, 'skupiny jsou jen ve filtru');
    assert.strictEqual(await u.locator('.clovek').count(), 29, 'všichni ze skupin i adresáře, každý jednou');
    assert.strictEqual(await u.locator('.clovek').last().locator('b').innerText(), '@hrac_ukazka3', 'bez jména až na konci');
    // jednotlivci: klepnutí přidá, druhé ubere; seznam se při tom nepohne
    await u.locator('[data-lide]').evaluate((x) => { x.scrollTop = 120; });
    const misto = await kde(u, '[data-lide]'); await u.locator('.clovek[data-id="hrac_velky12"]').click(); await u.locator('.clovek[data-id="hrac_velky13"]').click();
    assert.deepStrictEqual([await kde(u, '[data-lide]') - misto, await vidno(u, '.cip--vybrany')], [0, 0], 'seznam při vybírání nepoposkočí a vybraní nejsou vidět dvakrát');
    assert.ok(await u.locator('[data-lide]').evaluate((x) => x.scrollTop > 0), 'seznam zůstal posunutý');
    assert.deepStrictEqual([await vybrano(u), await u.locator('.clovek[aria-pressed="true"]').count(), await u.locator('[data-pocet]').innerText()], [2, 2, '2 z 20']);
    await u.locator('.clovek[data-id="hrac_velky12"]').click(); assert.strictEqual(await vybrano(u), 1);
    // filtr na skupinu a hledání bez diakritiky
    await u.locator('[data-u="filtr"]', { hasText: 'Trenéři' }).click(); assert.strictEqual(await u.locator('.clovek:not(.clovek--skupina)').count(), 1); assert.ok(/Celá skupina/.test(await u.locator('.clovek--skupina').innerText()), 'celá skupina je první řádek');
    await u.locator('input').fill('simon'); assert.deepStrictEqual(await u.locator('.clovek b').allInnerTexts(), ['Šimon Ukázkový', '@simon'], 'najde i bez háčku a nabídne účet, který v seznamu není');
    await u.locator('input').fill(''); await u.locator('[data-u="filtr"]').first().click();
    await u.scrollIntoViewIfNeeded(); await snimek(p, jmeno + '_vyber_lidi');
    assert.ok(await sirka() <= 1, 'okno přetéká do strany');
    // přes 20: řekne to v okně, kde to jde přečíst, a kdo se nevešel, zůstane napsané u pole
    await u.locator('[data-u="filtr"]', { hasText: 'Všichni hráči' }).click(); const celaSk = u.locator('.clovek--skupina'), predLimitem = await kde(u, '[data-lide]');
    await celaSk.click(); assert.strictEqual(await kde(u, '[data-lide]'), predLimitem, 'ani upozornění na limit seznam neposune'); assert.strictEqual(await celaSk.getAttribute('aria-pressed'), 'mixed');
    assert.strictEqual(await u.locator('[data-pocet]').innerText(), '20 z 20');
    await p.waitForTimeout(350); // vyjede
    const hlaska = await p.evaluate(() => { const t = document.querySelector('#toast'), r = t.getBoundingClientRect(); return { vOkne: !!t.closest('dialog[open]'), text: t.textContent, navrchu: t.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)) || getComputedStyle(t).pointerEvents === 'none', vidim: r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth, kde: [r.left, r.top, r.right, r.bottom].map(Math.round) }; });
    assert.ok(hlaska.vOkne && hlaska.navrchu && hlaska.vidim && /nejvýš 20/.test(hlaska.text), JSON.stringify(hlaska));
    await snimek(p, jmeno + '_limit_hlaska');
    assert.ok(/Nevešli se .*Hráč 24/.test(await u.locator('[data-plno]').innerText()), 'kdo se nevešel, je napsané u pole');
    const naPlno = async (kde) => { await kde.evaluate((x) => x.scrollIntoView({ block: 'center' })); await kde.click({ force: true }); }; // zašedlý, ale klepnout jde a řekne proč
    await naPlno(u.locator('.clovek[aria-disabled]').first()); assert.strictEqual(await u.locator('[data-pocet]').innerText(), '20 z 20');
    await celaSk.click(); assert.ok(await u.locator('[data-plno]').isHidden(), 'po uvolnění upozornění zmizí');
    assert.deepStrictEqual(await u.locator('.cip--vybrany').evaluateAll((l) => l.map((x) => x.dataset.id)), ['hrac_velky13'], 'další klepnutí vypne i skupinu, která se nevešla celá; ručně vybraný zůstane');
    // koho po přidání skupiny odeberu a vyberu znovu sám, toho už skupina nevezme
    await celaSk.click(); const sam = await u.locator('.clovek[aria-pressed="true"]:not([data-id="hrac_velky13"])').first().getAttribute('data-id');
    for (let i = 0; i < 2; i++) await u.locator('.clovek[data-id="' + sam + '"]').click();
    await celaSk.click();
    assert.deepStrictEqual((await u.locator('.cip--vybrany').evaluateAll((l) => l.map((x) => x.dataset.id))).sort(), ['hrac_velky13', sam].sort(), 'znovu vybraný člověk zůstane');
    // po zavření seznamu jsou vybraní jako jmenovky a skupiny zase po ruce
    await u.locator('[data-u="seznam"]').click(); assert.deepStrictEqual([await vidno(u, '.cip--vybrany'), await vidno(u, '.clovek')], [2, 0]); await u.locator('.cip--vybrany[data-id="' + sam + '"]').click();
    await u.scrollIntoViewIfNeeded(); await snimek(p, jmeno + '_vybrani_zavreno');
    // spolupráce: nejvýš 3, jen u příspěvku
    await s.locator('[data-u="seznam"]').click();
    for (const x of ['hrac_ukazka1', 'trener_ukazka', 'hrac_velky5']) await s.locator('.clovek[data-id="' + x + '"]').click();
    await naPlno(s.locator('.clovek[data-id="hrac_velky6"]'));
    assert.deepStrictEqual([await vybrano(s), await s.locator('[data-pocet]').innerText(), /nejvýš 3/.test(await s.locator('[data-plno]').innerText())], [3, '3 z 3', true]);
    await s.locator('.clovek[data-id="hrac_velky5"]').click();
    await s.scrollIntoViewIfNeeded(); await snimek(p, jmeno + '_spoluprace');
    await p.locator('.okno [data-a="kam-vyjde"][data-id="prispevek"]').click(); assert.ok(await s.isHidden(), 'jen příběh společný být nemůže'); await p.locator('.okno [data-a="kam-vyjde"][data-id="prispevek"]').click();
    await p.locator('.okno [data-a="poslat"]').click(); await p.waitForFunction(() => !document.querySelector('.okno') && !/Ukládám/.test(document.querySelector('#obsah').textContent));
    // hláška po zavření okna zůstane na stránce; v okně je vidět, že je to uložené, a pozvaní zůstali
    assert.strictEqual(await p.evaluate(() => document.querySelector('#toast').parentNode === document.body), true);
    assert.ok(/Uloženo/.test(await p.locator('.chy', { hasText: 'Soupeř P' }).innerText()), 'řádek říká, že je uložený');
    await p.locator('.chy', { hasText: 'Soupeř P' }).click(); await p.waitForSelector('.okno .kontrola');
    assert.ok(/Uloženo\. Studio můžeš zavřít/.test(await p.locator('.okno .kontrola').innerText()) && /Příběh hned po něm/.test(await p.locator('.okno .kontrola').innerText()));
    assert.strictEqual(await vybrano(s), 2, 'pozvaní se uložili');
    await p.waitForTimeout(300); await snimek(p, jmeno + '_ulozeno');
    await s.locator('.cip--vybrany').first().click(); assert.ok(/nejsou uložené/.test(await p.locator('.okno .kontrola').innerText()) && !/Studio můžeš zavřít/.test(await p.locator('.okno .kontrola').innerText()), 'rozdělaná změna už není uložená');
    await p.locator('.okno h2').scrollIntoViewIfNeeded(); await snimek(p, jmeno + '_neulozeno');
    await p.locator('.okno__zavrit').first().click();
  }));
}

for (const [jmeno, volby] of [['telefon', TELEFON], ['pc', PC]]) {
  test('co už vyšlo – ' + jmeno, () => studio(Object.assign({ hash: '#/' }, volby), DEMO, async (p) => {
    await p.waitForSelector('.chy'); assert.ok(/Co už vyšlo, naposled/.test(await p.locator('.chy-pata').innerText()), 'na první stránce je, kdy naposled něco vyšlo');
    await p.locator('.chy-pata [data-kam="odeslane"]').click(); await p.waitForFunction(() => document.body.dataset.stranka === 'odeslane');
    assert.ok(await preteka(p) <= 0); await snimek(p, jmeno + '_co_vyslo', true);
    await p.locator('[data-a="ukaz-vydane"]', { hasText: 'Soupeř D' }).click(); await p.waitForSelector('.okno .kontrola');
    const t = await p.locator('.okno .kontrola').innerText();
    assert.ok(/Příspěvek vyšel/.test(t) && /Příběh vyšel/.test(t) && /neoznačil: @hrac_ukazka2/.test(t), t);
    assert.strictEqual(await p.locator('.okno [data-a="poslat"], .okno [data-a="zrusit"]').count(), 0, 'vydané se už nemění');
    await p.waitForTimeout(300); await snimek(p, jmeno + '_vyslo_okno');
  }));
}

test('tmavý režim a iPad', () => studio({ hash: '#/zapas', viewport: { width: 1024, height: 768 }, colorScheme: 'dark' }, DEMO, async (p) => {
  await p.waitForSelector('.zk__tym'); await nahledyHotove(p);
  assert.ok(await preteka(p) <= 0);
  await snimek(p, 'ipad_tmavy_zapas_nahore');
  await snimek(p, 'ipad_tmavy_zapas'); await p.evaluate(() => { location.hash = '#/chysta'; }); await p.waitForSelector('.chy');
  assert.ok(await preteka(p) <= 0);
  await snimek(p, 'ipad_tmavy_chysta');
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
  const [dil, dilu] = (process.env.DIL || '1/1').split('/').map(Number), vybrane = testy.filter(([n]) => n.includes(JEN)).filter((x, i) => i % dilu === dil - 1), fronta = vybrane.slice(); // DIL=1/3 = každý třetí test
  await Promise.all([1, 2, 3, 4, 5].map(async () => { for (let t; (t = fronta.shift());) { const od = Date.now(); try { await t[1](); console.log('ok   ' + t[0] + ' (' + ((Date.now() - od) / 1000).toFixed(1) + ' s)'); } catch (e) { spatne++; console.log('CHYBA ' + t[0] + '\n   ' + String(e.stack || e).split('\n').slice(0, 6).join('\n   ')); } } }));
  await prohlizec.close(); srv.close();
  console.log(spatne ? 'NEPROŠLO: ' + spatne : 'Studio v prohlížeči: v pořádku ' + vybrane.length + ' testů');
  process.exitCode = spatne ? 1 : 0;
})();
