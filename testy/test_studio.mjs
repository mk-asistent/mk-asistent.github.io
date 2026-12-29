// Studio – čisté funkce (studio/js/udaje.js) a data šablon. Spuštění: node testy/test_studio.mjs
// Jména hráčů jsou vymyšlená.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as U from '../studio/js/udaje.js';
import { rozestav, plati, doplnText, vyrezFotky, posunFotku } from '../studio/js/kresli.js';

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

test('šablony: metadata, formáty, pole', () => {
  const l = JSON.parse(fs.readFileSync(new URL('../studio/sablony.json', import.meta.url), 'utf8')), ids = l.map((s) => s.id);
  const pozy = Object.keys(JSON.parse(fs.readFileSync(new URL('../studio/pantery/pantery.json', import.meta.url), 'utf8')));
  assert.equal(new Set(ids).size, ids.length);
  const skupiny = new Set(U.SKUPINY.map((s) => s[0]));
  const zname = new Set(Object.keys(U.POLE).concat('foto', 'foto2', 'zaklad', 'nahradnici', 'rozestaveni', 'strelci', 'zapasy'));
  l.forEach((s) => {
    assert.ok(skupiny.has(s.skupina), s.id + ': skupina ' + s.skupina); assert.ok(s.pribeh || s.prispevek, s.id);
    s.pole.forEach((p) => assert.ok(zname.has(U.nazevPole(p)), s.id + ': pole ' + p));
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

console.log((process.exitCode ? 'NEPROŠLO, v pořádku ' : 'Studio: v pořádku ') + ok + ' testů');
