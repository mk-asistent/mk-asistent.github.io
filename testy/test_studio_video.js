// Zkouška pohybů pantera a výroby videa ve Studiu: stáhne atlas, porovná snímek se statickou pózou, přehraje ho v náhledu, vyrobí krátké
// MP4 a zkontroluje ho ffprobe a ffmpeg.   NODE_PATH=…/kbz_tipovacka/testy/node_modules node testy/test_studio_video.js
// Kodér H.264 má jen nainstalovaný Chrome (čistý dočasný profil). Snímky jdou do testy/vystup/video_*.png (v gitu nejsou).
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert'), { spawnSync } = require('child_process');
const KOREN = path.join(__dirname, '..'), VYSTUP = path.join(__dirname, 'vystup'), FF = process.env.FFMPEG_BIN || 'C:/Users/Michal/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0-full_build/bin';
const TYPY = { '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.webp': 'image/webp', '.woff2': 'font/woff2', '.html': 'text/html' };
const pust = (co, ...a) => { const r = spawnSync(path.join(FF, co), a, { encoding: 'utf8', maxBuffer: 1e8 }); assert.strictEqual(r.status, 0, co + ': ' + (r.error || r.stderr)); return r; };
fs.mkdirSync(VYSTUP, { recursive: true });

// stránka jen s moduly, které se zkouší – test nezávisí na zbytku Studia
const STRANKA = `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,600;0,700;0,800;1,700;1,800&display=block&subset=latin-ext"><body><canvas id="platno" style="width:270px;height:480px"></canvas><script type="module">
import * as K from '/studio/js/kresli.js'; import * as P from '/studio/js/pohyb.js'; import * as V from '/studio/js/video.js';
const json = (a) => fetch('/studio/' + a).then((r) => r.json()), sablony = await json('sablony.json'), pantery = await json('pantery/pantery.json');
await Promise.all(['700 40px', '800 40px', 'italic 800 40px'].map((f) => document.fonts.load(f + ' "Barlow Condensed"', 'Ěá0')));
const zdroje = { dres: null, pantery };
window.X = { K, P, V, zdroje, sablona: (id) => sablony.find((s) => s.id === id), poza: async (id) => { pantery[id].img = await K.nactiObrazek('/studio/pantery/' + id + '.webp'); },
  h: (panter) => ({ nas: 'FK Agro Vnorovy', souper: 'Horní Ves', domaci: 'FK Agro Vnorovy', hoste: 'Horní Ves', tym: 'A tým', skore: '2:1', goly_domaci: 2, goly_hoste: 1, minuta: 50, strelec: 'Filip Desítka', nadpis: 'CO NÁS ČEKÁ', datum: '4.–10. ledna', fotky: [], panter,
    zapasy: [['A tým', 'Horní Ves', 1], ['B tým', 'Dolní Lhota', 0], ['Dorost', 'Lipnice', 1]].map(([tym, souper, doma]) => ({ tym, souper, doma: !!doma, den: 'SO 9. 1.', cas: '15:00' })) }) };
document.body.dataset.hotovo = '1';
</script>`;

const testy = [];
const test = (nazev, fn) => testy.push([nazev, fn]);

// mává a gól mají statický obrázek z jiného rendru (jiné světlo a o chlup jiná ruka), tam se hlídá jen hrubý posun
test('snímek „klid“ leží přesně na statické póze', async (p) => {
  const r = await p.evaluate(async () => {
    const { K, P, zdroje } = X, ven = [], s = X.sablona('gol_panter');
    await P.nactiSeznam();
    for (const id of Object.keys(zdroje.pantery).filter(P.maPohyb)) {
      await X.poza(id);
      const a = document.createElement('canvas'), b = document.createElement('canvas'), u = { poza: id, cislo: 10 }, t0 = performance.now(), q = await P.nactiPohyb(id), ms = Math.round(performance.now() - t0);
      K.kresli(a, s, 'pribeh', X.h(u), zdroje); K.kresli(b, s, 'pribeh', X.h(u), zdroje, { cas: P.casKlidu(q) });
      const [x, y] = [a, b].map((c) => { const m = document.createElement('canvas'); m.width = 270; m.height = 480; const z = m.getContext('2d', { willReadFrequently: true }); z.imageSmoothingQuality = 'high'; z.drawImage(c, 0, 0, 270, 480); return z.getImageData(0, 0, 270, 480).data; });
      let n = 0; for (let i = 0; i < x.length; i += 4) if (Math.abs(x[i] - y[i]) + Math.abs(x[i + 1] - y[i + 1]) + Math.abs(x[i + 2] - y[i + 2]) > 150) n++;
      const i = P.snimekPohybu(q, P.casKlidu(q)).i;
      ven.push({ id, ms, n, klid: i === q.klid, kol: +(P.delkaVidea(q) / (P.kolo(q) / 1000)).toFixed(3), sekund: +P.delkaVidea(q).toFixed(2) });
    }
    return ven;
  });
  r.forEach((x) => console.log('     ', x.id.padEnd(11), 'načtení', String(x.ms).padStart(4), 'ms · odlišných bodů', x.n, '· video', x.sekund, 's =', x.kol, '×'));
  assert.ok(r.length >= 2);
  r.forEach((x) => { assert.ok(x.klid, x.id + ': klid'); assert.ok(x.n < (/^(mava|gol)$/.test(x.id) ? 1600 : 420), x.id + ' je proti statické póze posunutý (' + x.n + ')'); assert.ok(Number.isInteger(x.kol) && x.sekund >= 5 && x.sekund <= 9, x.id + ': délka ' + x.sekund); });
});

test('atlas se stáhne jednou a v paměti jsou nejvýš tři', async (p) => {
  const adresy = [], f = (q) => { if (/pohyb\/.+webp/.test(q.url())) adresy.push(q.url()); };
  await p.evaluate(() => caches.delete('studio-pohyb'));
  await p.reload(); await p.waitForSelector('body[data-hotovo]');
  p.on('request', f);
  const r = await p.evaluate(async () => {
    const { P } = X; await P.nactiSeznam();
    const l = ['gol', 'mava', 'ronaldo', 'znak'];
    await Promise.all([P.nactiPohyb('gol'), P.nactiPohyb('gol')]);
    for (const id of l) await P.nactiPohyb(id);
    const drzi = l.map((id) => !!P.hotovyPohyb(id));
    await P.nactiPohyb('gol');
    return { drzi, sklad: (await (await caches.open('studio-pohyb')).keys()).length, neni: await P.nactiPohyb('opira_se') };
  });
  p.off('request', f);
  assert.deepStrictEqual(r, { drzi: [false, true, true, true], sklad: 4, neni: null });
  assert.strictEqual(adresy.length, 4, adresy.join('\n'));
});

test('přehrávání běží jen u viditelného plátna', async (p) => {
  const r = await p.evaluate(async () => {
    const { K, P, zdroje } = X, c = document.querySelector('#platno'); c.width = 540; c.height = 960;
    await X.poza('gol'); await P.nactiPohyb('gol');
    const s = K.pripravPohyb(X.sablona('gol_panter'), 'pribeh', X.h({ poza: 'gol', cislo: 10 }), zdroje, {}), ctx = c.getContext('2d'), cekej = (ms) => new Promise((ok) => setTimeout(ok, ms));
    let n = 0; const b = P.prehravej(c, (t) => { n++; s.kresli(ctx, t); });
    await cekej(700); const bezi = n; c.style.marginTop = '5000px'; await cekej(200); const skryte = n; await cekej(300); const skryte2 = n;
    c.style.marginTop = ''; await cekej(300); const zas = n; b.stop(); await cekej(100); const stop = n; await cekej(200);
    return { bezi, stoji: skryte2 === skryte, zas: zas > skryte2, stop: n === stop };
  });
  console.log('      snímků za 0,7 s:', r.bezi);
  assert.ok(r.bezi > 15); assert.ok(r.stoji && r.zas && r.stop, JSON.stringify(r));
  await p.emulateMedia({ reducedMotion: 'reduce' });
  assert.deepStrictEqual(await p.evaluate(async () => { let n = 0; const b = X.P.prehravej(document.querySelector('#platno'), () => { n++; }, 5); await new Promise((ok) => setTimeout(ok, 200)); return [n, b.bezi()]; }), [1, false]);
  await p.emulateMedia({ reducedMotion: 'no-preference' });
});

test('panter zpoza dlaždice dlaždicí neprosvítá', async (p) => {
  const r = await p.evaluate(async () => {
    const { K, zdroje } = X, ven = [];
    await X.poza('mava');
    for (const [id, f] of [['prehled', 'pribeh'], ['prehled', 'prispevek'], ['gol_za_skore', 'pribeh']]) for (const za of ['nahore', 'vlevo', 'vpravo']) {
      const s = X.sablona(id), a = document.createElement('canvas'), b = document.createElement('canvas'), q = K.hranyPanelu(s, X.h({}), f);
      K.kresli(a, s, f, X.h({ za, poza: 'mava' }), zdroje); K.kresli(b, s, f, X.h({ za, poza: 'mava', vel: 0.001 }), zdroje);
      const v = K.vrstvaPantera(s, f, { za, poza: 'mava' }, X.h({})), P = v.panel, body = (c, x, y, w, h) => c.getContext('2d').getImageData(x, y, w, h).data;
      const lisi = (x, y, w, h) => { const m = body(a, x, y, w, h), n = body(b, x, y, w, h); let k = 0; for (let i = 0; i < m.length; i++) if (Math.abs(m[i] - n[i]) > 6) k++; return k; };
      const vne = za === 'nahore' ? lisi(0, Math.round(P.y) - 200, 1080, 190) : za === 'vlevo' ? lisi(0, Math.round(P.y), Math.round(P.x) - 4, Math.round(P.h)) : lisi(Math.round(P.x + P.w) + 4, Math.round(P.y), 1080 - Math.round(P.x + P.w) - 4, Math.round(P.h));
      const karta = id === 'prehled' ? [P.x + 20, P.y + 20, P.w - 40, P.h * 0.35] : [P.x + 6, P.y + 6, P.w - 12, P.h - 12];
      ven.push({ id, f, za, strany: q.strany.join(), vne, uvnitr: lisi(...karta.map(Math.round)) });
    }
    return ven.concat({ bez: K.hranyPanelu(X.sablona('moment_pres_celou'), X.h({}), 'pribeh') });
  });
  const bez = r.pop();
  assert.strictEqual(bez.bez, null);
  r.forEach((x) => { assert.strictEqual(x.strany, 'nahore,vlevo,vpravo'); assert.ok(x.vne > 20000, JSON.stringify(x)); assert.strictEqual(x.uvnitr, 0, JSON.stringify(x)); });
});

async function vyrob(p, sekund, soubor, sablona, panter) {
  const r = await p.evaluate(async ([sekund, sablona, panter]) => {
    const { K, P, V, zdroje } = X;
    if (!await V.umiVideo()) return null;
    await X.poza(panter.poza); const q = await P.nactiPohyb(panter.poza), s = K.pripravPohyb(X.sablona(sablona), 'pribeh', X.h(panter), zdroje, {});
    let nej = 0, minule = performance.now(), jede = true; (function tep() { const t = performance.now(); nej = Math.max(nej, t - minule); minule = t; if (jede) setTimeout(tep, 0); }());
    const t0 = performance.now(), postup = [], b = await V.vyrobVideo({ sirka: 1080, vyska: 1920, fps: 30, sekund: sekund || P.delkaVidea(q), nakresli: (c, t) => s.kresli(c, t + P.zacatekVidea(q)), naPostup: (x) => postup.push(x) }), ms = performance.now() - t0;
    jede = false;
    const st = document.createElement('canvas'); K.kresli(st, X.sablona(sablona), 'pribeh', X.h(panter), zdroje, { cas: 500 + P.zacatekVidea(q) });
    const d = await new Promise((ok) => { const f = new FileReader(); f.onload = () => ok(f.result.split(',')[1]); f.readAsDataURL(b); });
    return { ms, nej, typ: b.type, d, postup: [postup[0], postup[postup.length - 1]], vzor: st.toDataURL().split(',')[1] };
  }, [sekund, sablona, panter]);
  if (r) fs.writeFileSync(soubor, Buffer.from(r.d, 'base64'));
  return r;
}

test('video 2 s: H.264 1080 × 1920, 30 snímků, tichý zvuk, moov na začátku', async (p) => {
  const mp4 = path.join(VYSTUP, 'video_zkouska.mp4'), r = await vyrob(p, 2, mp4, 'gol_panter', { poza: 'gol', cislo: 10 });
  assert.ok(r, 'Chrome má kodér H.264'); assert.strictEqual(r.typ, 'video/mp4'); assert.deepStrictEqual(r.postup, [0, 1]);
  const j = JSON.parse(pust('ffprobe', '-v', 'error', '-show_streams', '-show_format', '-count_frames', '-of', 'json', mp4).stdout), v = j.streams.find((s) => s.codec_type === 'video'), z = j.streams.find((s) => s.codec_type === 'audio');
  assert.deepStrictEqual([v.codec_name, v.width, v.height, v.r_frame_rate, v.avg_frame_rate, +v.nb_read_frames, v.pix_fmt.replace('yuvj', 'yuv'), v.color_space], ['h264', 1080, 1920, '30/1', '30/1', 60, 'yuv420p', 'bt709']);
  assert.deepStrictEqual([z.codec_name, z.profile, z.sample_rate, z.channels], ['aac', 'LC', '44100', 2]);
  assert.ok(Math.abs(+v.duration - 2) < 0.01 && Math.abs(+z.duration - 2) < 0.05 && Math.abs(+j.format.duration - 2) < 0.05, JSON.stringify([v.duration, z.duration, j.format.duration]));
  const d = fs.readFileSync(mp4), misto = (n) => d.indexOf(n, 0, 'latin1'); assert.ok(misto('moov') > 0 && misto('moov') < misto('mdat'));
  const chyby = pust('ffmpeg', '-v', 'error', '-i', mp4, '-f', 'null', '-').stderr.trim(); assert.strictEqual(chyby, '');
  const hlas = pust('ffmpeg', '-i', mp4, '-af', 'volumedetect', '-vn', '-f', 'null', '-').stderr; assert.ok(/max_volume: -(9\d|inf)/.test(hlas), 'zvuk je ticho: ' + (/max_volume.*/.exec(hlas) || [''])[0]);
  // barvy a poloha proti tomu, co ukazuje Studio (snímek v čase 0,5 s)
  const png = path.join(VYSTUP, 'video_vzor.png'); fs.writeFileSync(png, Buffer.from(r.vzor, 'base64'));
  const ssim = /All:([\d.]+)/.exec(pust('ffmpeg', '-ss', '0.5', '-i', mp4, '-i', png, '-filter_complex', '[0:v]trim=end_frame=1,setpts=0,format=gbrp[a];[1:v]format=gbrp[b];[a][b]ssim', '-frames:v', '1', '-f', 'null', '-').stderr);
  console.log('      výroba', Math.round(r.ms), 'ms, nejdelší zásek stránky', Math.round(r.nej), 'ms,', Math.round(d.length / 1024), 'kB, shoda s plátnem', ssim && ssim[1]);
  assert.ok(ssim && +ssim[1] > 0.93, 'snímek videa odpovídá plátnu'); assert.ok(r.nej < 250, 'stránka nezamrzla');
  pust('ffmpeg', '-y', '-v', 'error', '-i', mp4, '-vf', 'select=not(mod(n\\,15)),scale=360:-1:out_range=pc,tile=4x1', '-frames:v', '1', path.join(VYSTUP, 'video_snimky.png'));
});

test('zrušená výroba skončí hned', async (p) => {
  const r = await p.evaluate(async () => {
    const z = new AbortController(); let n = 0;
    try { await X.V.vyrobVideo({ sirka: 1080, vyska: 1920, fps: 30, sekund: 6, signal: z.signal, nakresli: (c) => { c.fillRect(0, 0, 9, 9); if (++n === 10) z.abort(); } }); return 'doběhlo'; } catch (e) { return e.name + ' ' + (n < 14); }
  });
  assert.strictEqual(r, 'AbortError true');
});

(async () => {
  const srv = http.createServer((q, r) => {
    const u = decodeURIComponent(q.url.split(/[?#]/)[0]); r.setHeader('content-type', TYPY[path.extname(u)] || 'text/html');
    if (u === '/') return r.end(STRANKA);
    fs.readFile(path.join(KOREN, u), (e, b) => { if (e) r.statusCode = 404; r.end(e ? '' : b); });
  }).listen(0, '127.0.0.1');
  await new Promise((ok) => srv.once('listening', ok));
  const b = await chromium.launch({ channel: 'chrome' }), p = await b.newPage({ viewport: { width: 900, height: 900 } }), chyby = [];
  p.on('pageerror', (e) => chyby.push(String(e))); p.on('console', (m) => { if (m.type() === 'error' && !/favicon|404/.test(m.text())) chyby.push(m.text()); });
  await p.goto('http://127.0.0.1:' + srv.address().port + '/'); await p.waitForSelector('body[data-hotovo]', { timeout: 15000 }).catch(() => { throw new Error('stránka se nenačetla: ' + chyby.join(' ')); });
  let spatne = 0;
  for (const [nazev, fn] of testy.filter((t) => !process.env.JEN || t[0].indexOf(process.env.JEN) >= 0)) {
    try { await fn(p); assert.deepStrictEqual(chyby.splice(0), []); console.log('  ok  ' + nazev); } catch (e) { spatne++; console.log('CHYBA ' + nazev + '\n      ' + (e.stack || e)); }
  }
  if (process.env.DLOUHE) { const r = await vyrob(p, 0, path.join(VYSTUP, 'video_dlouhe.mp4'), 'prehled', { za: 'nahore', poza: 'mava' }); console.log('      celé video', Math.round(r.ms), 'ms,', Math.round(fs.statSync(path.join(VYSTUP, 'video_dlouhe.mp4')).size / 1024), 'kB, zásek', Math.round(r.nej)); }
  await b.close(); srv.close();
  console.log(spatne ? spatne + ' chyb' : 'vše v pořádku'); process.exit(spatne ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
