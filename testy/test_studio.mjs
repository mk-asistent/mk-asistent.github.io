// Studio – čisté funkce (studio/js/udaje.js) a data šablon. Spuštění: node testy/test_studio.mjs
// Jména hráčů jsou vymyšlená.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as U from '../studio/js/udaje.js';
import { rozestav, plati, doplnText, vyrezFotky, posunFotku, vrstvaPantera, polohaPantera, drziHranu, panterNavrch, mrizkaKaret, rozmistiKarty, SKLO, MAX_KARET, ROZMERY } from '../studio/js/kresli.js';
import * as T from '../studio/js/tabulka.js';
import * as C from '../studio/js/chysta_data.js';

let ok = 0;
const test = (nazev, fn) => { try { fn(); ok++; } catch (e) { console.error('CHYBA – ' + nazev + '\n', e.message); process.exitCode = 1; } };
const t = (s) => new Date(s).getTime();
const zapas = (o) => Object.assign({ id: 'z1', tym: 'A', soutez: '6. liga dospělí JmKFS (B)', kolo: 17, zacatek: '2027-03-28T15:00:00', domaci: 'FK Agro Vnorovy', hoste: 'FK Baník Dubňany', doma: true, misto: 'Vnorovy', vysledek: '' }, o);

test('hodnoty zápasu', () => {
  const h = U.hodnotyZapasu(zapas());
  assert.equal(h.souper, 'Dubňany'); assert.equal(h.domaci, 'FK Agro Vnorovy'); assert.equal(h.hoste, 'Dubňany');
  assert.equal(h.den, 'neděle'); assert.equal(h.datum, '28. března'); assert.equal(h.cas, '15:00');
  assert.equal(h.misto, 'Agro aréna Vnorovy'); assert.equal(h.soutez, '6. liga JmKFS'); assert.equal(h.skore, '0:0');
  const v = U.hodnotyZapasu(zapas({ doma: false, domaci: 'FK Hodonín "B"', hoste: 'FK Agro Vnorovy', misto: 'Hodonín' }), { nase: 2, jejich: 1, goly: [{ min: 12, jmeno: 'Adam Novák' }, { min: 50, jmeno: '' }] });
  assert.equal(v.domaci, 'Hodonín B'); assert.equal(v.skore, '1:2'); assert.equal(v.misto, 'Hodonín'); assert.deepEqual(v.strelci, [{ min: 12, jmeno: 'Adam Novák' }]);
  assert.equal(U.kratkaSoutez('9. liga dospělí sk. C'), '9. liga');
});

test('písmo: stránka i uložení dopředu berou stejný styl, šablony jen řezy, které načítáme', () => {
  const cti = (f) => fs.readFileSync(new URL('../studio/' + f, import.meta.url), 'utf8'), css = /PISMO_CSS = '([^']+)'/.exec(cti('sw.js'))[1];
  assert.ok(cti('index.html').includes('href="' + css.replace(/&/g, '&amp;') + '"'), 'index.html a sw.js');
  const rezy = /ital,wght@([^&]+)/.exec(css)[1].split(';').join(' '), chybi = new Set();
  JSON.stringify(JSON.parse(cti('sablony.json')), (k, v) => {
    if (v && v.t === 'text') { const r = ((v.kurziva === undefined ? (v.vaha || 700) >= 800 : v.kurziva) ? 1 : 0) + ',' + (v.vaha || 700); if (!rezy.includes(r)) chybi.add(r); }
    return v;
  });
  assert.deepEqual([...chybi], []);
});

test('výsledek a nabídka po zápase', () => {
  assert.equal(U.vysledekProNas(zapas({ vysledek: '3:1' })), 'vyhra');
  assert.equal(U.vysledekProNas(zapas({ vysledek: '3:1', doma: false })), 'prohra');
  assert.equal(U.vysledekProNas(zapas()), '');
  assert.deepEqual(U.hodiSe('po', 'prohra').slice(0, 1), ['konec_prohra']);
  assert.ok(!U.hodiSeVysledku({ id: 'konec_vyhra_panter', skupina: 'konec' }, 'prohra'));
  // slova na tlačítku před zveřejněním: vždy z našeho pohledu
  const veta = (sk, vysledek, doma) => U.vetaVysledku({ skupina: sk }, zapas(doma === false ? { vysledek, doma, domaci: 'Soupeř', hoste: 'FK Agro Vnorovy' } : { vysledek }));
  assert.equal(veta('konec', '3:1'), 'Vyhráli jsme 3:1, soupeř Dubňany'); assert.equal(veta('konec', '3:1', false), 'Prohráli jsme 1:3, soupeř Soupeř');
  assert.equal(veta('gol', '1:0'), 'Vedeme 1:0, soupeř Dubňany'); assert.equal(veta('polocas', '1:1'), 'Je to 1:1, soupeř Dubňany'); assert.equal(veta('dnes', '1:1'), ''); assert.equal(U.vetaVysledku({ skupina: 'gol' }, zapas()), '');
});

test('výchozí zápas a fáze', () => {
  const l = [zapas({ id: 'a', zacatek: '2027-03-27T10:00:00' }), zapas({ id: 'b', zacatek: '2027-03-27T15:00:00' }), zapas({ id: 'c', zacatek: '2027-04-03T15:00:00' })];
  const id = (kdy) => U.vychoziZapas(l, t(kdy)).id;
  assert.equal(id('2027-03-20T12:00:00'), 'a'); assert.equal(id('2027-03-27T08:00:00'), 'a'); assert.equal(id('2027-03-27T11:30:00'), 'a');
  assert.equal(id('2027-03-27T14:30:00'), 'b'); assert.equal(id('2027-03-28T09:00:00'), 'b'); assert.equal(id('2027-03-28T20:00:00'), 'c'); assert.equal(id('2027-06-01T20:00:00'), 'c');
  assert.equal(U.vychoziZapas([], 0), null);
  const f = (kdy) => U.faze(l[1], t(kdy));
  assert.deepEqual(['2027-03-20T12:00:00', '2027-03-26T12:00:00', '2027-03-27T09:00:00', '2027-03-27T14:00:00', '2027-03-27T15:30:00', '2027-03-27T17:30:00', '2027-03-30T17:30:00'].map(f), ['klid', 'zitra', 'dnes', 'pred', 'hraje', 'po', 'klid']);
});

test('minuta gólu', () => {
  const m = (min) => U.minutaGolu(zapas(), t('2027-03-28T15:00:00') + min * 6e4);
  assert.deepEqual([-5, 0, 12, 44, 46, 55, 62, 63, 106, 108, 200].map(m), ['', 1, 13, 45, '45+2', 45, 46, 47, 90, '90+2', '']);
});

test('víkend', () => {
  const l = [zapas({ id: 'a', zacatek: '2027-03-27T10:00:00', tym: 'dorost' }), zapas({ vysledek: '2:2' }), zapas({ id: 'c', zacatek: '2027-04-04T15:00:00' })];
  const v = U.zapasyVikendu(l, l[1], { a: { nase: 4, jejich: 0 } });
  assert.deepEqual(v.map((x) => [x.tym, x.den, x.skore]), [['Dorost', 'so 27. 3.', '4:0'], ['A tým', 'ne 28. 3.', '2:2']]);
  assert.equal(U.datumVikendu(l[1]), '27.–28. března');
});

const HRACI = ['Adam Novák', 'Petr Svoboda', 'Jakub Dvořák', 'Tomáš Černý', 'Ondřej Procházka', 'Martin Kučera', 'David Veselý', 'Lukáš Horák', 'Filip Němec', 'Matěj Pokorný', 'Vojtěch Marek', 'Marek Beran', 'Daniel Urban', 'Šimon Říha', 'Jan Novák', 'Jan Van Dyk'].map((jmeno) => ({ jmeno }));
test('sestava: řádky s čísly, nadpisy, kapitán', () => {
  const s = U.rozeberSestavu('FK Agro Vnorovy\nZÁKLADNÍ SESTAVA\n1 Novák Adam (B)\n4 Svoboda Petr\n5. Dvorak Jakub\n3 Černý Tomáš\n2 PROCHÁZKA ONDŘEJ\n6 Kučera M. (C)\n8 Veselý\n11 Horák Lukáš\n10 Němec Filip\n7 Pokorny Matej\n9 Marek Vojtěch\nNáhradníci\n12 Beran Marek\n13 Urban Daniel\nTrenér: Karel Zedník\nVedoucí: Josef Malý', HRACI);
  assert.deepEqual(s.zaklad.map((h) => h.jmeno), HRACI.slice(0, 11).map((h) => h.jmeno)); assert.deepEqual(s.zaklad.map((h) => h.cislo), [1, 4, 5, 3, 2, 6, 8, 11, 10, 7, 9]);
  assert.ok(s.zaklad[5].kapitan && s.zaklad[0].brankar && s.zaklad.every((h) => h.jiste) && s.zaklad.filter((h) => h.kapitan).length === 1);
  assert.deepEqual(s.nahradnici.map((h) => h.jmeno + h.cislo), ['Marek Beran12', 'Daniel Urban13']); assert.equal(s.trener, 'Karel Zedník');
  assert.deepEqual(U.kontrolaSestavy(s), []);
});
test('sestava: dva sloupce, číslo na vlastním řádku, soupeř zvlášť', () => {
  const s = U.rozeberSestavu('Sestavy\n1 Adam Novák 1 Karel Cizí\n4 Petr Svoboda 2 Pavel Hostující\n5\nJakub Dvořák\nTomáš Černý 3\n2 Ondřej Procházka 6 Martin Kučera\n8 David Veselý\n11 Lukáš Horák\n10 Filip Němec\n7 Matěj Pokorný\n9 Vojtěch Marek\n12 Marek Beran', HRACI);
  assert.equal(s.zaklad.length, 11); assert.deepEqual(s.zaklad.slice(0, 4).map((h) => h.cislo), [1, 4, 5, 3]);
  assert.deepEqual(s.navic.map((h) => h.jmeno), ['Karel Cizí', 'Pavel Hostující']); assert.deepEqual(s.nahradnici.map((h) => h.jmeno), ['Marek Beran']);
});
test('sestava: stejné příjmení, neznámí hráči, prázdno', () => {
  const s = U.rozeberSestavu('Novák\nJan Novák\nJan Van Dyk\nKarel Zcela Nový', HRACI);
  assert.equal(s.zaklad[0].jiste, false); assert.equal(s.zaklad[1].jmeno, 'Jan Novák'); assert.ok(s.zaklad[1].jiste); assert.equal(s.zaklad[2].jmeno, 'Jan Van Dyk');
  assert.equal(s.zaklad[3].jmeno, 'Karel Zcela Nový');
  assert.deepEqual(U.rozeberSestavu('', HRACI), { zaklad: [], nahradnici: [], trener: '', navic: [] });
  assert.equal(U.rozeberSestavu('10 Karel Dlouhý\n9 Ota Krátký', []).zaklad.length, 2);
});
test('klíč týmu pro společnou fotku', () => {
  assert.deepEqual(['A', 'dorost', 'Starší žáci', 'Minipřípravka', '', null].map(U.klicTymu), ['A', 'dorost', 'starsi-zaci', 'minipripravka', '', '']);
  const motor = /^[A-Za-z][A-Za-z0-9-]{0,19}$/; // STUDIO_TYM v Kod.gs
  Object.keys(U.TYMY).concat(U.MLADEZ).forEach((t) => assert.ok(motor.test(U.klicTymu(t)), t));
});
test('kontrola sestavy', () => {
  const k = U.kontrolaSestavy({ zaklad: [{ jmeno: 'Adam Novák', cislo: 1 }, { jmeno: 'Petr Svoboda', cislo: 1 }, { jmeno: 'Adam Novák', cislo: '' }], nahradnici: [] });
  assert.equal(k.length, 4);
});

test('sady: jeden vzhled drží celý zápas', () => {
  const l = JSON.parse(fs.readFileSync(new URL('../studio/sablony.json', import.meta.url), 'utf8')), sab = (id) => l.find((s) => s.id === id), tabule = (id, f) => (sab(id)[f] || []).find((v) => v.t === 'tabule');
  // první gól dostane hlavní šablonu sady, další tu klidnější; sada bez druhé drží jednu
  assert.deepEqual([0, 1, 2, 7].map((n) => U.sablonaGolu('panter', n)), ['gol_panter', 'gol_panter', 'gol_za_skore', 'gol_za_skore']);
  assert.deepEqual([1, 5].map((n) => U.sablonaGolu('dres', n)), ['gol_pismo', 'gol_pismo']);
  // každá sada má všechny chvíle zápasu a nikde se neplete šablona jiné sady; remíza, prohra a hráč zápasu jsou společné
  const vse = U.SADY.flatMap((s) => [].concat(s.dnes, s.stream, s.sestava, s.gol, s.polocas, s.vyhra));
  assert.equal(new Set(vse).size, vse.length);
  U.SADY.forEach((s) => { ['dnes', 'stream', 'sestava', 'gol', 'polocas', 'vyhra', 'moment'].forEach((k) => s[k].forEach((id) => assert.equal(sab(id).skupina, k === 'vyhra' ? 'konec' : k, id)));
    assert.deepEqual(U.sablonyKonce('prohra', s.id), ['konec_prohra']); assert.equal(U.sablonyKonce('vyhra', s.id)[0], s.vyhra[0]); assert.equal(U.sablonyKonce('', s.id).length, 3); });
  // skóre (před zápasem čas) sedí ve fotkách i na dresu pořád ve stejné výšce
  assert.deepEqual([...new Set(['dnes_rez', 'gol_foto', 'polocas_foto', 'konec_vyhra_foto'].map((id) => tabule(id, 'pribeh').y))], [1290]);
  assert.deepEqual([...new Set(['stream_pismo', 'gol_pismo', 'polocas_pismo', 'konec_vyhra_pismo'].map((id) => tabule(id, 'pribeh').y))], [994]);
  assert.deepEqual([...new Set(['gol_za_skore', 'polocas_tabule'].map((id) => tabule(id, 'pribeh').y))], [1096]);
  // volba platí pro zápas; bez ní to, co měl tým naposledy předtím (pozdější zápas ani jiný tým ji nemění)
  const z = [['a', 1], ['b', 8], ['c', 15], ['d', 8]].map(([id, d]) => zapas({ id, zacatek: '2027-04-' + String(d).padStart(2, '0') + 'T15:00:00', tym: id === 'd' ? 'B' : 'A' }));
  const jaka = (i, sady) => U.sadaZapasu(z[i], sady, z);
  assert.equal(jaka(1, {}), 'dres'); assert.equal(jaka(1, { a: 'panter' }), 'panter'); assert.equal(jaka(1, { a: 'panter', b: 'fotka' }), 'fotka');
  assert.equal(jaka(1, { c: 'panter' }), 'dres'); assert.equal(jaka(3, { a: 'panter' }), 'dres'); assert.equal(jaka(1, { a: 'zrusena' }), 'dres');
  assert.equal(U.sadaZapasu({ id: '' }, {}, z), 'dres');
  assert.deepEqual(U.sadaPrvni([{ id: 'gol_foto' }, { id: 'gol_pismo' }, { id: 'gol_panter' }], 'dres').map((s) => s.id), ['gol_pismo', 'gol_foto', 'gol_panter']);
});

test('index.html: modulepreload = moduly, které se načítají při startu, a všechny jsou v sw.js', () => {
  const cti = (f) => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8'), moduly = new Set();
  const jdi = (f) => { if (moduly.has(f)) return; moduly.add(f); for (const m of cti(f).matchAll(/^(?:import|export)\s[^;]*?from\s*'([^']+)'|^import\s*'([^']+)'/gm)) jdi(new URL(m[1] || m[2], 'http://x/' + f).pathname.slice(1)); };
  jdi('studio/js/start.js');
  const ceka = [...moduly].map((f) => (f.startsWith('studio/') ? f.slice(7) : '../' + f)).filter((f) => f !== 'js/start.js').sort(), sw = cti('studio/sw.js').split('const OTISKY')[0];
  assert.deepEqual([...cti('studio/index.html').matchAll(/rel="modulepreload" href="([^"]+)"/g)].map((m) => m[1]).sort(), ceka);
  ceka.forEach((f) => assert.ok(sw.includes("'" + f + "'"), f + ' chybí v SOUBORY'));
});

test('šablony: metadata, formáty, pole', () => {
  const l = JSON.parse(fs.readFileSync(new URL('../studio/sablony.json', import.meta.url), 'utf8')), ids = l.map((s) => s.id);
  const pantery = JSON.parse(fs.readFileSync(new URL('../studio/pantery/pantery.json', import.meta.url), 'utf8')), pozy = Object.keys(pantery), sw = fs.readFileSync(new URL('../studio/sw.js', import.meta.url), 'utf8');
  pozy.forEach((x) => { ['', 'male/'].forEach((s) => assert.ok(fs.existsSync(new URL('../studio/pantery/' + s + x + '.webp', import.meta.url)) && sw.includes("'pantery/" + s + x + ".webp': '"), 'obrázek pózy ' + s + x + ' (malý vyrobí testy/male_obrazky.py)')); assert.ok(!pantery[x].oslava || pantery[x].jak, x + ': popis oslavy'); });
  fs.readdirSync(new URL('../plakat/znaky/', import.meta.url)).filter((f) => /\.(png|jpg)$/.test(f)).forEach((f) => assert.ok(sw.includes("'znaky/" + f.replace(/\.\w+$/, '.webp') + "': '"), 'malý znak ' + f + ' (vyrobí testy/male_obrazky.py)'));
  assert.equal(new Set(ids).size, ids.length);
  const skupiny = new Set(U.SKUPINY.map((s) => s[0]));
  const zname = new Set(Object.keys(U.POLE).concat('foto', 'foto2', 'zaklad', 'nahradnici', 'rozestaveni', 'strelci', 'zapasy', 'tabulka'));
  l.forEach((s) => {
    assert.ok(skupiny.has(s.skupina), s.id + ': skupina ' + s.skupina); assert.ok(s.pribeh || s.prispevek, s.id);
    s.pole.forEach((p) => assert.ok(zname.has(U.nazevPole(p)), s.id + ': pole ' + p));
    // u každého obrázku jde zaškrtnout Příběh i Příspěvek; texty a tabule leží celé v obrázku
    if (!s.stranou && s.skupina !== 'karusel') assert.ok(s.pribeh && s.prispevek, s.id + ': chybí ' + (s.pribeh ? 'příspěvek' : 'příběh'));
    Object.keys(ROZMERY).forEach((f) => (s[f] || []).filter((v) => /^(text|tabule|hlavicka|pata|znak)$/.test(v.t)).forEach((v) => assert.ok(v.x >= 0 && v.y >= 0 && v.x + v.w <= 1080 && v.y + (v.h || v.vel || { pata: 28 }[v.t] || 94) <= ROZMERY[f][1], s.id + ' ' + f + ': ' + v.t + ' mimo obrázek')));
    ['pribeh', 'prispevek'].forEach((f) => (s[f] || []).filter((v) => v.t === 'panter').forEach((v) => assert.ok(pozy.includes(v.poza), s.id + ': póza ' + v.poza)));
  });
  ['klid', 'zitra', 'dnes', 'pred', 'hraje', 'po'].forEach((f) => ['', 'vyhra', 'remiza', 'prohra'].forEach((v) => U.SADY.forEach((sada) => U.hodiSe(f, v, sada.id).concat(U.celaSada(sada.id, v), sada.moment).forEach((id) => assert.ok(ids.includes(id), f + ': ' + id)))));
  // co Michal nevybral (`stranou`), se samo nenabízí
  const stranou = l.filter((s) => s.stranou).map((s) => s.id);
  ['klid', 'zitra', 'dnes', 'pred', 'hraje', 'po'].forEach((f) => U.SADY.forEach((s) => assert.deepEqual(U.hodiSe(f, '', s.id).concat(U.celaSada(s.id)).filter((id) => stranou.includes(id)), [], f + s.id)));
  U.KARUSELY.forEach((k) => assert.deepEqual(k.strany.filter((id) => stranou.includes(id)), [], k.id));
  assert.ok(!stranou.includes(U.sablonyKonce('vyhra')[0]) && !/1930/.test(JSON.stringify(l)));
  // panter nikdy po inkasovaném gólu ani po prohře
  l.filter((s) => /inkasovali|prohra/.test(s.id)).forEach((s) => assert.ok(!['pribeh', 'prispevek'].some((f) => (s[f] || []).some((v) => v.t === 'panter')), s.id));
  assert.ok(!U.stranyKaruselu('zapas', '').some((id) => /^konec/.test(id)), 'bez skóre žádná výhra'); assert.ok(U.stranyKaruselu('zapas', 'prohra').includes('konec_prohra'));
  U.KARUSELY.forEach((k) => ['vyhra', 'remiza', 'prohra', ''].forEach((v) => U.stranyKaruselu(k.id, v).forEach((id) => assert.ok(l.find((s) => s.id === id && s.prispevek), k.id + ': ' + id))));
});

test('popisky: dvě varianty, prohra bez hodnocení', () => {
  const z = zapas({ vysledek: '0:2' }), h = U.hodnotyZapasu(z), p = U.popisky({ id: 'konec_prohra', skupina: 'konec' }, h, z);
  assert.equal(p.length, 2); assert.ok(p.every((x) => x.includes('0:2') && x.includes('#fkagrovnorovy'))); assert.ok(!/špatn|slab|chyb|nevyš/i.test(p.join()));
  const t = U.popisky({ id: 'tabulka_cela', skupina: 'vikend' }, { tabulka: { nazevTymu: 'B tým', soutez: 'III. třída', radky: [{ klub: 'Jiní' }, { my: true, klub: 'Vnorovy B', poradi: 2, body: 22, skore: '30:12' }] } }, z);
  assert.ok(t.length === 2 && t[0] !== t[1] && t.every((x) => /2\. místo, 22 bodů, skóre 30:12\./.test(x) && /B tým · III\. třída/.test(x)), 'tabulka: dva popisky s naším místem');
  U.SKUPINY.forEach(([sk]) => assert.ok(U.popisky({ id: sk, skupina: sk }, h, z).every((x) => typeof x === 'string' && !/undefined|null/.test(x)), sk));
});

test('přístup z odkazu', () => {
  const o = { url: 'https://script.google.com/macros/s/AKtest_1/exec', klic: 'st_' + 'a1'.repeat(32) }, odkaz = (x) => 'https://x.cz/studio/#pristup=' + encodeURIComponent(btoa(JSON.stringify(x)));
  assert.deepEqual(U.pristupZOdkazu(odkaz(o)), o);
  assert.equal(U.pristupZOdkazu(odkaz({ url: 'https://zly.example/macros/s/x/exec', klic: o.klic })), null);
  assert.equal(U.pristupZOdkazu(odkaz({ url: o.url, klic: 'hlavni' })), null); assert.equal(U.pristupZOdkazu('#pristup=%%%'), null); assert.equal(U.pristupZOdkazu(''), null);
  assert.ok(U.jeYoutube('https://youtu.be/abc') && U.jeYoutube('https://www.youtube.com/live/abc?x=1') && !U.jeYoutube('javascript:alert(1)') && !U.jeYoutube('https://youtube.com.zly.cz/a'));
});

test('kreslení: rozestavení, podmínky, výřez', () => {
  ['4-4-2', '4-2-3-1', '3-5-2', 'nesmysl'].forEach((r) => { const m = rozestav(r); assert.equal(m.length, 11); assert.ok(m.every((b) => b[0] > 0 && b[0] < 1 && b[1] > 0 && b[1] < 1)); });
  assert.ok(plati(['a', '!b'], { a: 1, b: '' }) && !plati('a', { a: false })); assert.equal(doplnText('{a} · {b}', { a: 'x' }), 'x');
  const m = { w: 100, h: 100 }, r = vyrezFotky(200, 100, 100, 100, { x: 0 }); assert.equal(r.x, -50);
  const p = posunFotku({ x: 0, y: 0, zoom: 1 }, 200, 100, m, 25, 30); assert.equal(p.x, -0.5); assert.equal(p.y, 0);
  assert.equal(vyrezFotky(200, 100, 100, 100, p).x, -25);
  assert.equal(posunFotku({ x: 0, y: 0 }, 200, 100, m, 900, 0).x, -1);
});

test('chystá se: co čeká, co vyjde samo, co je hotové', () => {
  const ted = t('2027-01-10T12:00:00'), h = 36e5, pol = { id: 's1', druh: 'prispevek', nazev: 'Pozvánka', kdo: 'Kája', kam: 'prispevek', oznacit: ['a', 'b'], plan: { stav: 'navrh', kdy: ted + 30 * h } };
  const dil = (id, o) => Object.assign({ id, nazev: id, format: 'reel', termin: '2027-01-12', cas: '', navrhy: [] }, o), reel = { reel: 'r', delka: 40 };
  const plan = { dily: [dil('vyroba', { termin: null }), dil('hotovy', reel), dil('driv', Object.assign({}, reel, { termin: '2027-01-08' })), dil('bez', Object.assign({}, reel, { termin: null })), dil('ig', Object.assign({ ig: { stav: 'ceka', kdy: ted + 5 * h, kam: 'oboje', oznacit: ['a'] } }, reel)),
    dil('spadl', Object.assign({ ig: { stav: 'chyba', kdy: ted - h, chyba: 'Instagram odmítl' } }, reel)), dil('karusel', { format: 'karusel', snimku: 4, studio: { id: 's2', druh: 'karusel', stav: 'ceka', kdy: ted + 2 * h, kam: 'prispevek' } }), dil('jednosnimek', { format: 'karusel', snimku: 1 })],
  jine: [{ typ: 'plakat', id: '2027-01-16', stav: 'ceka', kdy: ted + 9 * h, kam: 'oboje', nazev: 'Plakát' }] };
  const polozky = [pol, { id: 's2', druh: 'karusel', nazev: 'karusel', plan: { stav: 'ceka', kdy: ted + 2 * h } }, { id: 's3', druh: 'pribeh', nazev: 'venku', plan: { stav: 'hotovo', kdy: ted - h } }];
  const klice = (v) => Object.keys(v).map((k) => v[k].map((r) => r.klic));
  const m = C.chystaSe(plan, polozky, [{ id: 'f1', data: { nazev: 'Gól', druh: 'pribeh', kdy: ted - h } }], true, ted);
  assert.deepEqual(klice(m), [['fronta:f1', 'polozka:s1', 'dil:spadl'], ['dil:karusel', 'dil:ig', 'plakat:2027-01-16'], [], ['dil:driv', 'dil:hotovy', 'dil:bez'], ['dil:jednosnimek', 'dil:vyroba']]);
  assert.equal(m.cekaNaTebe[1].ucty, 2); assert.equal(m.cekaNaTebe[2].chyba, 'Instagram odmítl'); assert.equal(m.cekaNaTebe[0].kdy, 0);
  // kolega návrh neschvaluje, jen vidí, že čeká
  const k = C.chystaSe(plan, polozky, [], false, ted);
  assert.deepEqual(k.cekaNaTebe.map((r) => r.klic), ['dil:spadl']); assert.ok(k.keSchvaleni.some((r) => r.klic === 'polozka:s1' && r.stav === 'navrh'));
  assert.deepEqual(klice(C.chystaSe(null, [], [], true, ted)), [[], [], [], [], []]);
  // co naplánovali nebo navrhli ostatní: se jménem, návrh zvlášť, hotové ne
  const j = C.chystaSe({ dily: [dil('jejich', Object.assign({ ig: { stav: 'ceka', kdy: ted + h, kam: 'prispevek', kdo: 'Kája' } }, reel))], jine: [{ typ: 'studio', id: 'a', druh: 'pribeh', stav: 'navrh', kdy: ted + h, nazev: 'Návrh', kdo: 'Kája' }, { typ: 'studio', id: 'b', druh: 'karusel', stav: 'ceka', kdy: ted + 3 * h, nazev: 'Karusel', kdo: 'Robin' }] }, [], [], false, ted);
  assert.deepEqual([j.keSchvaleni, j.vyjde].map((l) => l.map((r) => [r.klic, r.stav, r.kdo])), [[['studio:a', 'navrh', 'Kája']], [['dil:jejich', 'plan', 'Kája'], ['studio:b', 'plan', 'Robin']]]);
  // dva příspěvky v jeden den hlásí, samotný příběh ne
  assert.equal(C.kolizeDne(m, 'dil:hotovy', ted + 8 * h), 'karusel'); assert.equal(C.kolizeDne(m, 'dil:karusel', ted + 90 * h), '');
  assert.equal(C.kolizeDne({ vyjde: [{ klic: 'x', kdy: ted, kam: 'pribeh', nazev: 'P' }] }, 'y', ted), '');
  assert.equal(C.vychoziCas(plan.dily[1], ted), t('2027-01-12T17:00:00')); assert.equal(C.vychoziCas(plan.dily[2], ted), t('2027-01-11T17:00:00'));
  assert.equal(C.pribehReelu({ reel: 'r', delka: 59 }), ''); assert.ok(/ukázka \(0:15\)/.test(C.pribehReelu({ reel: 'r', delka: 94, pribehDelka: 15 }))); assert.ok(/jen jako příspěvek/.test(C.pribehReelu({ reel: 'r', delka: 94 })));
});

test('panter: zvolená oslava stojí tam, kde panter šablony, a jde zvětšit od pat', () => {
  const pozy = { gol: { rozmer: [800, 1000] }, ronaldo: { rozmer: [1000, 1000] }, vykukuje_nad: { rozmer: [900, 600], hrana_y: 500 } };
  const v = { t: 'panter', poza: 'gol', x: 100, y: 500, h: 500 }, s = { pribeh: [v], prispevek: [] };
  const a = polohaPantera(v, pozy, {}, 1080), b = polohaPantera(v, pozy, { poza: 'ronaldo' }, 1080), c = polohaPantera(v, pozy, { poza: 'ronaldo', vel: 2, dx: 10, dy: -20 }, 1080);
  assert.equal(a.poza, 'gol'); assert.equal(b.poza, 'ronaldo'); assert.equal(b.y + b.h, a.y + a.h); assert.equal(b.x + b.w / 2, a.x + a.w / 2);
  assert.equal(c.h, 2 * b.h); assert.equal(c.y + c.h, b.y + b.h - 20); assert.equal(c.x + c.w / 2, b.x + b.w / 2 + 10);
  // vykukující drží hranu, jiná póza na ní stojí
  const hrana = { t: 'panter', poza: 'vykukuje_nad', x: 700, hrana_y: 1000, h: 250 };
  assert.ok(drziHranu(hrana, {}) && !drziHranu(hrana, { poza: 'ronaldo' })); assert.equal(Math.round(polohaPantera(hrana, pozy, { poza: 'ronaldo' }, 1080).y + polohaPantera(hrana, pozy, { poza: 'ronaldo' }, 1080).h), 1000);
  // šablona bez pantera: až když si ho člověk přidá
  assert.equal(vrstvaPantera(s, 'prispevek', {}), null); assert.ok(vrstvaPantera(s, 'prispevek', { pridany: true }).paty); assert.equal(vrstvaPantera(s, 'pribeh', { pridany: true }), v);
  assert.equal(polohaPantera(v, pozy, { poza: 'neznama' }, 1080).poza, 'gol');
});

test('zápasy připravené rovnou: nejbližší každého týmu, mládež z plakátu, doporučený čas', () => {
  const z = (id, tym, zacatek, o) => Object.assign({ id, tym, zacatek, domaci: 'FK Agro Vnorovy', hoste: 'TJ Soupeř', doma: true, vysledek: '' }, o), ted = t('2027-03-27T10:00:00');
  const l = [z('a1', 'A', '2027-03-21T15:00'), z('a2', 'A', '2027-03-28T15:00'), z('a3', 'A', '2027-04-04T15:00'), z('b1', 'B', '2027-03-28T10:00'), z('v1abc', 'Mladší žáci', '2027-04-03T09:00', { vlastni: true })];
  assert.deepEqual(U.nejblizsiZapasy(l, ted).map((x) => x.id), ['a2', 'b1', 'v1abc']);
  assert.deepEqual(U.nejblizsiZapasy([l[0]], ted), [], 'po sezóně už nic');
  // pozvánka v den zápasu v 9:00 (i když se v noci mění čas), brzký výkop dřív, sestava hodinu před ním
  assert.equal(U.vhodnyCas('dnes', l[1], ted), t('2027-03-28T09:00:00')); assert.equal(U.vhodnyCas('stream', l[3], ted), t('2027-03-28T07:00:00')); assert.equal(U.vhodnyCas('sestava', l[1], ted), t('2027-03-28T14:00:00'));
  assert.equal(U.vhodnyCas('gol', l[1], ted), 0); assert.equal(U.vhodnyCas('dnes', l[1], t('2027-03-28T08:00:00')), 0); assert.equal(U.vhodnyCas('dnes', l[1], t('2027-01-02T08:00:00')), 0); assert.equal(U.vhodnyCas('dnes', null, ted), 0);
  const m = U.mladezZapasy({ '2026-10-17': { doma: [['ST. ŽÁCI', 'RATÍŠKOVICE B', 'x.jpg', 'NEDĚLE', '12:15']], venku: [], tyden: [] } });
  assert.equal(m.length, 1); assert.equal(m[0].tym, 'Starší žáci'); assert.equal(U.cas(m[0]), t('2026-10-18T12:15:00')); assert.ok(m[0].doma);
});

test('co nás čeká: týden, měsíc, příprava, jeden tým', () => {
  const z = (id, tym, zacatek, o) => Object.assign({ id, tym, zacatek, domaci: 'TJ Soupeř', hoste: 'FK Agro Vnorovy', doma: false, vysledek: '', soutez: '6. liga dospělí', kolo: 14 }, o), ted = t('2027-03-24T10:00:00');
  const l = [z('a', 'A', '2027-03-27T15:00'), z('b', 'B', '2027-03-28T15:00'), z('c', 'A', '2027-04-03T15:00'), z('v1abc', 'A', '2027-03-26T18:00', { vlastni: true, kolo: '', soutez: '' }), z('v2abc', 'A', '2027-03-25T18:00', { vlastni: true, soutez: 'Zimní turnaj' })];
  const tyden = U.prehledZapasu(l, {}, ted), mesic = U.prehledZapasu(l, { typ: 'mesic', od: '2027-04' }, ted), pr = U.prehledZapasu(l, { typ: 'priprava' }, ted), jen = U.prehledZapasu(l, { typ: 'mesic', tym: 'B' }, ted);
  assert.equal(tyden.nadpis, 'CO NÁS ČEKÁ'); assert.equal(tyden.datum, '22.–28. března'); assert.deepEqual(tyden.zapasy.map((x) => x.den), ['čt 25. 3.', 'pá 26. 3.', 'so 27. 3.', 'ne 28. 3.']);
  assert.equal(mesic.nadpis, 'DUBEN'); assert.equal(mesic.zapasy.length, 1); assert.equal(mesic.zapasy[0].stitek, '14. kolo', 'u jednoho týmu je na kartě kolo');
  assert.deepEqual(pr.zapasy.map((x) => x.stitek), ['Příprava'], 'turnaj do přípravy nepatří'); assert.equal(jen.datum, 'B tým · 2027');
  assert.deepEqual(U.obdobiSeZapasy(l, 'mesic', '', ted).map((x) => [x.klic, x.pocet]), [['2027-03', 4], ['2027-04', 1]]);
  // v neděli večer po posledním zápase se nabídne rovnou další týden
  assert.equal(U.prehledZapasu(l, {}, t('2027-03-28T20:00:00')).od, '2027-03-29'); assert.deepEqual(U.prehledZapasu([], {}, ted).zapasy, []);
  for (let n = 1; n <= MAX_KARET; n++) { const k = mrizkaKaret(n, 900, 1200); assert.ok(k.sloupcu * k.radku >= n && k.sloupcu * k.kw + (k.sloupcu - 1) * k.mezera <= 901 && k.radku * k.kh + (k.radku - 1) * k.mezera <= 1201, n + ' karet se vejde'); }
});

test('karty: každý řádek přes celou šířku, nic se nepřekrývá, tři zápasy s hlavním nahoře', () => {
  [[972, 1000], [972, 868]].forEach(([w, h]) => {
    for (let n = 1; n <= MAX_KARET; n++) {
      const l = rozmistiKarty(n, w, h), rady = new Map(); assert.equal(l.length, n);
      l.forEach((k) => { assert.ok(k.x >= 0 && k.y >= -0.01 && k.x + k.w <= w + 0.01 && k.y + k.h <= h + 0.01, n + ' v ploše'); const r = Math.round(k.y); rady.set(r, (rady.get(r) || []).concat(k)); });
      rady.forEach((r) => { assert.ok(Math.abs(r[0].x) < 0.01 && Math.abs(r[r.length - 1].x + r[r.length - 1].w - w) < 0.01, n + ': řádek od kraje ke kraji'); r.slice(1).forEach((k, i) => assert.ok(k.x - r[i].x - r[i].w > 15, n + ': mezera')); });
      const y = [...rady.keys()].sort((a, b) => a - b); y.slice(1).forEach((b, i) => assert.ok(b - y[i] - l[0].h > 15, n + ': mezera mezi řádky'));
    }
  });
  const tri = rozmistiKarty(3, 972, 1000); assert.ok(tri[0].w === 972 && tri[1].w < 500 && tri[1].y === tri[2].y);
});

test('sklo: text je čitelný i nad černým a bílým pozadím', () => {
  const hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), jas = (b) => b.map((x) => (x /= 255) <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4).reduce((a, x, i) => a + x * [0.2126, 0.7152, 0.0722][i], 0);
  const pod = (b, p) => b.slice(0, 3).map((x) => x * b[3] + p * (1 - b[3])), kontrast = (a, b) => { const [x, y] = [jas(a), jas(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
  [0, 255].forEach((p) => {
    [SKLO.nahore, SKLO.dole].forEach((v) => [SKLO.text, SKLO.den, SKLO.cas].forEach((t) => assert.ok(kontrast(hex(t), pod(v, p)) >= 4.5, t + ' nad ' + p)));
    [SKLO.doma, SKLO.venku].forEach((v) => assert.ok(kontrast([255, 255, 255], pod(v, p)) >= 4.5, 'záhlaví nad ' + p));
  });
});

// vymyšlené kluby; body od prvního, `my` = index našeho řádku
const tab = (body, my, tym, o) => T.pripravTabulku(body.map((b, i) => Object.assign({ poradi: i + 1, klub: i === my ? 'FK Agro Vnorovy' + (tym === 'B' ? ' "B"' : '') : 'TJ Soupeř ' + 'KLMNOPRSTUVXYZAB'[i], z: 9, skore: '20:10', body: b }, o)), tym || 'A', { soutez: '6. liga dospělí JmKFS (B)', kdy: '2026-12-11' });

test('tabulka: názvy, náš řádek, chybějící hodnoty', () => {
  ['TJ Sokol Horní Ves|Horní Ves', 'FK Dolní Lhota "B"|Dolní Lhota B', 'FK Agro Vnorovy|Vnorovy', 'Vnorovy B|Vnorovy B', 'Horní Ves/Dolní Lhota|Horní Ves/Dolní Lhota', '|'].forEach((x) => { const [a, b] = x.split('|'); assert.equal(T.kratkyKlub(a), b); });
  const obe = [{ klub: 'FK Agro Vnorovy', body: 9 }, { klub: 'FK Agro Vnorovy "B"', body: 3 }];
  assert.deepEqual(['A', 'B', 'dorost'].map((k) => T.pripravTabulku(obe, k).radky.findIndex((r) => r.my)), [0, 1, 0]);
  const t = T.pripravTabulku([{ poradi: '1', klub: 'FK Horní Ves', z: '9', skore: '20 : 4', body: '27' }, { klub: 'Vnorovy' }, null], 'A');
  assert.deepEqual(t.radky, [{ poradi: 1, klub: 'Horní Ves', z: 9, skore: '20:4', body: 27 }, { poradi: 2, klub: 'Vnorovy', z: null, skore: '', body: null, my: true }]);
  assert.equal(T.vetaTabulky(t), ''); assert.deepEqual(T.pripravTabulku(undefined, 'A').radky, []); assert.equal(T.hodnotyTabulky(T.pripravTabulku([], 'A')).text, '');
});

test('tabulka: výřez kolem nás', () => {
  const body = [30, 27, 24, 21, 18, 15, 12, 9], kolem = (my, n) => T.radkyKolem(tab(body, my), n).map((r) => r.poradi);
  assert.deepEqual(kolem(3, 5), [2, 3, 4, 5, 6]); assert.deepEqual(kolem(0, 5), [1, 2, 3, 4, 5]); assert.deepEqual(kolem(7, 5), [4, 5, 6, 7, 8]); assert.deepEqual(kolem(7, 3), [6, 7, 8]); assert.deepEqual(kolem(0, 3), [1, 2, 3]);
  assert.equal(T.radkyKolem(tab([9, 6, 3], 1), 5).length, 3, 'málo týmů');
});

test('tabulka: věta je pravdivá a nikdy nehodnotí', () => {
  const v = (body, my, o) => T.vetaTabulky(tab(body, my, 'A', o));
  assert.equal(v([25, 20, 18, 9, 5], 0), 'Vedeme tabulku o 5 bodů.'); assert.equal(v([21, 20, 18, 9, 5], 0), 'Vedeme tabulku o bod.'); assert.equal(v([20, 20, 18, 9, 5], 0), 'Vedeme tabulku, stejně bodů má i druhý tým.');
  assert.equal(v([22, 20, 18, 9, 5, 4], 1), 'Na první místo ztrácíme 2 body.'); assert.equal(v([22, 20, 15, 9, 5, 4], 2), 'Na druhé místo ztrácíme 5 bodů.');
  assert.equal(v([22, 20, 20, 9, 5, 4], 2), 'Stejně bodů jako druhé místo, na první ztrácíme 2 body.'); assert.equal(v([20, 20, 12, 9, 5, 4], 1), 'Stejně bodů jako první místo.'); assert.equal(v([40, 20, 20, 9, 5, 4], 2), 'Stejně bodů jako druhé místo.');
  assert.equal(v([30, 20, 16, 9, 5, 4], 1), 'Před třetím místem máme 4 body k dobru.'); assert.equal(v([30, 20, 20, 9, 5, 4], 1), '20 bodů, skóre 20:10.');
  assert.equal(v([30, 20, 16, 9, 5, 1], 5), '1 bod, skóre 20:10.'); assert.equal(v([30, 20, 16, 9, 2, 0], 4), '2 body, skóre 20:10.'); assert.equal(v([30, 20, 16, 9, 2, 0], 5, { skore: '' }), '0 bodů.');
  assert.equal(T.vetaTabulky(tab([9, 6, 3], -1)), '', 'bez našeho řádku nic');
  for (let n = 2; n <= 16; n++) for (let i = 0; i < n; i++) { const s = v(Array.from({ length: n }, (_, j) => 48 - 3 * j), i); assert.ok(s.endsWith('.') && !/undefined|null|NaN|posledn|  /.test(s), s); }
});

test('tabulka: hodnoty do šablon a ukázka', () => {
  const h = T.hodnotyTabulky(tab([22, 20, 18, 9, 5, 4], 2, 'B'));
  assert.equal(h.nadpis, 'TABULKA'); assert.equal(h.datum, 'B tým · 6. liga · po 9 zápasech'); assert.equal(h.text, 'Na druhé místo ztrácíme 2 body.'); assert.equal(h.tabulka.kdy, '2026-12-11');
  const nestejne = tab([9, 6, 3], 1); nestejne.radky[0].z = 8; assert.equal(T.hodnotyTabulky(nestejne).datum, 'A tým · 6. liga', 'různý počet zápasů se nepíše');
  const u = T.hodnotyTabulky(T.ukazkovaTabulka()); assert.ok(u.text && u.tabulka.radky.filter((r) => r.my).length === 1);
  const l = JSON.parse(fs.readFileSync(new URL('../studio/sablony.json', import.meta.url), 'utf8'));
  ['cela', 'kolem', 'misto'].forEach((jak) => ['pribeh', 'prispevek'].forEach((f) => assert.equal(l.find((s) => s.id === 'tabulka_' + jak)[f].filter((v) => v.t === 'tabulka' && v.jak === jak).length, 1, jak + ' ' + f)));
});

test('panter jde dát kamkoli, střed zůstane v obrázku', () => {
  const pozy = { gol: { rozmer: [800, 1000] }, vykukuje_nad: { rozmer: [900, 600], hrana_y: 500 } }, hrana = { t: 'panter', poza: 'vykukuje_nad', x: 700, hrana_y: 1000, h: 250 }, v = { t: 'panter', poza: 'gol', x: 100, y: 500, h: 500 };
  const a = polohaPantera(hrana, pozy, {}, 1080, 1920), b = polohaPantera(hrana, pozy, { dy: -300, vel: 1.5 }, 1080, 1920);
  assert.ok(b.y < a.y && b.h > a.h, 'i vykukující se posune nahoru a zvětší');
  const c = polohaPantera(v, pozy, { dx: 9000, dy: 9000 }, 1080, 1920); assert.equal(Math.round(c.x + c.w / 2), 1080); assert.equal(Math.round(c.y + c.h / 2), 1920); assert.ok(c.dx < 9000 && c.dy < 9000, 'vrátí skutečný posun');
  // jakmile se odtáhne z místa, patří nad karty a pruhy, ne pod ně
  assert.ok(!panterNavrch(hrana, {}) && !panterNavrch(hrana, { dx: 50 }) && panterNavrch(hrana, { dy: -80 }) && panterNavrch(v, { dx: 20 }));
});

test('kontrola uložení a vydání po řádcích', () => {
  const ted = 1e12, min = 6e4, kdy = (x) => '<' + (x - ted) / min + '>', k = (p, kam) => C.kontrolaVydani(p, kam || 'oboje', ted, kdy).map((r) => r.st + ': ' + r.text);
  assert.deepEqual(k({ stav: 'ceka', kdy: ted + 60 * min }), ['ok: Uloženo. Studio můžeš zavřít, vyjde to samo.', 'ceka: Příspěvek vyjde <60>, nejpozději o pár minut později. Příběh hned po něm.']);
  assert.ok(/během pár minut/.test(k({ stav: 'ceka', kdy: ted - 5 * min })[1])); assert.ok(/^pozor: Příběh měl vyjít <-40>/.test(k({ stav: 'ceka', kdy: ted - 40 * min }, 'pribeh')[1]), 'spouštěč neběží');
  assert.deepEqual(k({ stav: 'zverejnuji', kroky: { pribeh: ted } }), ['ok: Příspěvek vyšel.', 'bezi: Příběh se právě zveřejňuje.']);
  const hotovo = { stav: 'hotovo', zverejneno: ted - min, kroky: { zverejnuji: ted - 2 * min } };
  assert.deepEqual(k(hotovo), ['ok: Příspěvek vyšel <-2>.', 'ok: Příběh vyšel <-1>.']);
  assert.deepEqual(k(hotovo, 'prispevek'), ['ok: Příspěvek vyšel <-1>.']); assert.deepEqual(k(hotovo, 'pribeh'), ['ok: Příběh vyšel <-1>.']);
  // každá věc, kterou Instagram nevzal, je vidět zvlášť
  const vady = k(Object.assign({ pribehChyba: 'Zkouška', neoznaceni: ['hrac_ukazka2'], spoluautori: ['hrac_ukazka1'], vynechano: { spoluautori: 'x' } }, hotovo));
  assert.equal(vady.filter((x) => /^pozor/.test(x)).length, 3); assert.ok(/Příběh nevyšel: Zkouška/.test(vady[1]) && /@hrac_ukazka2/.test(vady[2]) && /nevzal/.test(vady[3]));
  assert.ok(/Musí ho přijmout/.test(k(Object.assign({ spoluautori: ['hrac_ukazka1'] }, hotovo)).pop()), 'přijetí pozvánky neumíme zjistit, řekne se to');
  // motor průběh starších věcí maže: co neví, netvrdí
  const stare = k({ stav: 'hotovo', zverejneno: ted - min, spoluautori: ['hrac_ukazka1'] });
  assert.ok(stare.length === 2 && /^ok: Příspěvek vyšel/.test(stare[0]) && /^info: Starší záznam/.test(stare[1]), stare.join(' | ')); assert.deepEqual(k({ stav: 'hotovo', zverejneno: ted - min }, 'prispevek'), ['ok: Příspěvek vyšel <-1>.']);
  // druhý pokus o příběh podle toho, jak opravdu dopadl
  const podruhe = (stav) => k(Object.assign({ pribehChyba: '', pribehZnovu: stav ? { stav, zverejneno: ted } : {} }, hotovo))[1];
  assert.deepEqual([podruhe('hotovo'), podruhe('chyba'), podruhe('')], ['ok: Příběh vyšel až napodruhé <0>.', 'pozor: Příběh nevyšel ani napodruhé.', 'ceka: Příběh šel ven znovu jako samostatná věc.']);
  assert.deepEqual(k({ stav: 'navrh' }), []); assert.deepEqual(k({ stav: 'chyba' }), []);
  // víc příběhů za sebou: kolik jich bude, jak dopadly a co šlo znovu
  const vic = (x, kam) => k(Object.assign({ pribehu: 4 }, x), kam);
  assert.ok(/Hned po něm 4 příběhy za sebou\.$/.test(vic({ stav: 'ceka', kdy: ted + 60 * min })[1])); assert.ok(!/příběh/.test(vic({ stav: 'ceka', kdy: ted + 60 * min }, 'prispevek')[1]), 'jen příspěvek o příbězích nemluví');
  assert.equal(vic({ stav: 'zverejnuji', kroky: { pribeh: ted } })[1], 'bezi: Příběhy se právě zveřejňují.');
  assert.equal(vic(hotovo)[1], 'ok: Příběhy vyšly <-1>, všech 4.');
  assert.equal(vic(Object.assign({ pribehuVenku: 2, pribehChyba: 'Vyšlo jen 2 z 4 příběhů: x' }, hotovo))[1], 'pozor: Vyšlo jen 2 z 4 příběhů: x');
  const zbyle = (x) => vic(Object.assign({ pribehuVenku: 2, pribehZnovu: x }, hotovo))[1];
  assert.deepEqual([zbyle({ stav: 'hotovo', zverejneno: ted }), zbyle({ stav: 'hotovo', pribehChyba: 'x' }), zbyle({})], ['ok: Zbylé příběhy vyšly až napodruhé <0>.', 'pozor: Ani napodruhé nevyšly všechny příběhy.', 'ceka: Zbylé příběhy šly ven znovu jako samostatná věc.']);
});

test('strany karuselu do příběhu: v pořadí karuselu, bez smazaných, přečte i starší jednu', () => {
  const p = (x) => U.vybraneStrany(Object.assign({ strany: ['a', 'b', 'c', 'd'] }, x));
  assert.deepEqual([p({}), p({ pribehStrana: 0 }), p({ pribehStrana: 2 }), p({ pribehStrana: 9 }), p({ pribehStrany: [3, 0, 3, 7] })], [[], [0], [2], [], [0, 3]]);
});

test('fronta pozná, co už v motoru opravdu je', () => {
  const ted = Date.now(), min = 6e4, x = { vzniklo: ted, data: { druh: 'prispevek', otisk: 'o1', popisek: 'Nový text', oznacit: ['hrac_ukazka1'], kdy: ted + 60 * min } };
  const je = (o) => U.jeOdeslana(x, Object.assign({ id: 's1', moje: true, druh: 'prispevek', otisk: 'o1', popisek: 'Nový text', oznacit: ['hrac_ukazka1'], vytvoreno: ted - 99 * min, plan: { stav: 'ceka', kdy: ted + 60 * min } }, o));
  assert.equal(je({}), true); assert.equal(je({ popisek: 'Nový text\n' }), true);
  // starší položka se stejným obrázkem, ale jiným zněním: zásilka čeká dál
  for (const jine of [{ popisek: 'Starý text' }, { oznacit: [] }, { spoluautori: ['hrac_ukazka2'] }, { plan: { stav: 'ceka', kdy: ted + 300 * min } }, { moje: false }, { otisk: 'o2' }]) assert.equal(je(jine), false, JSON.stringify(jine));
  // rozhoduje obsah a číslo zásilky, nikdy hodiny: čerstvá položka s jiným zněním je pořád jiná věc
  assert.equal(je({ popisek: 'Jiný text', vytvoreno: ted + min }), false); assert.equal(je({ kam: 'oboje' }), false); assert.equal(je({ kam: 'prispevek' }), true);
  x.data.zasilka = 'a'.repeat(24);
  assert.equal(je({ zasilka: 'a'.repeat(24), popisek: 'Upravený text', vytvoreno: ted - 99 * min }), true); assert.equal(je({ zasilka: 'b'.repeat(24) }), false, 'jiné číslo = jiné odeslání, i když obsah sedí'); assert.equal(je({}), true, 'starší motor číslo nevrací');
  x.data.nahrazuje = 's1'; assert.equal(je({ zasilka: 'a'.repeat(24) }), false);
});

console.log((process.exitCode ? 'NEPROŠLO, v pořádku ' : 'Studio: v pořádku ') + ok + ' testů');
