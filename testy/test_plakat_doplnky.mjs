// Test doplňků plakátu (čisté funkce js/plakat_doplnky.js) – node testy/test_plakat_doplnky.mjs
// Zápasy jako ve FOTBAL.json, jména hráčů i trenérů vymyšlená.
process.env.TZ = 'Europe/Prague';
import assert from 'node:assert';
const D = await import('../js/plakat_doplnky.js');
const M = (await import('../js/plakat_data.js')).MLADEZ;

let ok = 0;
function test(nazev, fn) {
  try { fn(); ok++; console.log('  ✓ ' + nazev); } catch (e) { console.log('  ✗ ' + nazev + '\n    ' + e.message); process.exitCode = 1; }
}
const z = (id, tym, zacatek, domaci, hoste, navic) => Object.assign({ id, tym, zacatek, domaci, hoste, doma: /Vnorovy/.test(domaci), misto: '', vysledek: '', stav: 'naplanovano' }, navic);
const hrano = (vysledek) => ({ vysledek, stav: 'odehrano' });
const F = {
  zapasy: [
    z('a1', 'A', '2026-10-17T14:30:00+02:00', 'FK Agro Vnorovy', 'FK Milotice', hrano('2:1')),
    z('b1', 'B', '2026-10-18T14:30:00+02:00', 'Petrov', 'Vnorovy B', hrano('4:3')),
    z('d1', 'dorost', '2026-10-17T10:00:00+02:00', 'FK Hodonín "B"', 'FK Agro Vnorovy', hrano('0:5')),
    z('a2', 'A', '2027-03-28T15:00:00+02:00', 'FK Agro Vnorovy', 'FK Dubňany'),
    z('b2', 'B', '2027-03-28T15:00:00+02:00', 'Vnorovy B', 'Kozojídky'),
    z('d2', 'dorost', '2027-04-07T17:45:00+02:00', 'FK Agro Vnorovy', 'TJ Velká nad Veličkou', { puvodniTermin: '2027-04-04 15:30' }),
    z('a3', 'A', '2027-04-11T15:30:00+02:00', 'TJ Sokol Hroznová Lhota', 'FK Agro Vnorovy', { misto: 'Hroznová Lhota' })
  ],
  detaily: {
    a1: { goly: [{ min: 12, hrac: 'Novák Jan', strana: 'domaci' }, { min: 30, hrac: 'Cizí Petr', strana: 'hoste' }, { min: 67, hrac: 'Novák Jan', strana: 'domaci', pozn: 'penalta' }] },
    b1: { goly: [{ min: 5, hrac: 'Novák Jan', strana: 'hoste' }, { min: 8, hrac: 'Novák Petr', strana: 'hoste' }, { min: 33, hrac: 'Soupeř Karel', strana: 'hoste', pozn: 'vlastní' }] },
    d1: { goly: [{ min: 5, hrac: 'Mladý Ota', strana: 'hoste' }] }
  },
  tabulky: { A: { celkem: [{ poradi: 1, klub: 'FK Dubňany', body: 30 }, { poradi: 6, klub: 'FK Agro Vnorovy', body: 18 }] } }
};
const PO = Date.parse('2026-10-19T08:00:00+02:00'), ZIMA = Date.parse('2026-12-30T08:00:00+01:00');
const C = { znaky: '', qr: '', panter: '', ucet: 'klub_ukazka' };

console.log('Doplňky plakátu');
test('pole datetime-local ↔ čas, i přes změnu času', () => {
  assert.strictEqual(D.doPole(D.zPole('2027-03-28T15:00')), '2027-03-28T15:00');
  assert.strictEqual(D.zPole('2027-04-04 15:30'), Date.parse('2027-04-04T15:30:00+02:00'));
  assert.strictEqual(D.zPole(''), null);
  ['2027-03-28T02:30', '2027-02-31T15:00', '2027-04-04T25:00'].forEach((s) => assert.strictEqual(D.zPole(s), null, s + ' neexistuje'));
});
test('změna: přeložený zápas první a má oba termíny; ostatním se nový doplní ručně', () => {
  const v = D.zapasyKeZmene(F, {}, ZIMA);
  assert.deepStrictEqual(v.map((x) => x.id), ['d2', 'a2', 'b2', 'a3']);
  assert.match(v[0].popis, /^přeloženo · st 7\. 4\. 17:45 · DOROST – VELKÁ/);
  const d = D.zmenaZeZapasu(F, 'd2', {});
  assert.deepStrictEqual([d.puvodne, d.nove, d.doma, d.logo], ['2027-04-04T15:30', '2027-04-07T17:45', true, 'velka-nad-velickou.png']);
  const a = D.zmenaZeZapasu(F, 'a3', {});
  assert.deepStrictEqual([a.puvodne, a.nove, a.doma, a.misto], ['2027-04-11T15:30', '', false, 'HROZNOVÁ LHOTA']);
});
test('změna: nový den / jen nový čas / odloženo / zrušeno', () => {
  const d = D.zmenaZeZapasu(F, 'd2', {}), html = (x) => D.strany('zmena', Object.assign({}, d, x), 'prispevek', C)[0];
  assert.match(html({}), /ZMĚNA TERMÍNU.*NOVÝ TERMÍN.*STŘEDA 7\. 4\..*17:45.*NEDĚLE 4\. 4\..*15:30/);
  assert.match(html({ nove: '2027-04-04T17:00' }), /ZMĚNA ČASU.*NOVÝ ČAS VÝKOPU/);
  assert.match(html({ typ: 'odlozeno', duvod: 'nezpůsobilý terén' }), /ODLOŽENO.*Náhradní termín oznámíme\..*NEZPŮSOBILÝ TERÉN/);
  assert.match(html({ typ: 'zruseno' }), /ZRUŠENO.*Utkání se neodehraje\./);
  assert.ok(!/<script/.test(html({ souper: '<script>x' })), 'text se ošetří');
});
test('střelci: víc gólů, stejné příjmení s iniciálou, vlastní gól soupeře', () => {
  assert.strictEqual(D.strelci(F.detaily.a1, true), 'Novák 12, 67');
  assert.strictEqual(D.strelci(F.detaily.b1, false), 'Novák J. 5, Novák P. 8, vlastní 33');
  assert.strictEqual(D.strelci(null, true), '');
  assert.strictEqual(D.strelci({ goly: [{ min: 9, hrac: '', strana: 'domaci' }, { min: 20, hrac: 'Novák Jan', strana: 'domaci' }] }, true), 'Novák 20', 'gól bez jména');
});
test('výsledky: naše góly první, dorost bez jmen, mládež z rozlosování čeká na skóre, tabulka jen u posledního víkendu', () => {
  assert.deepStrictEqual(D.vikendySVysledky(F, {}, PO), ['2026-10-17']);
  const v = D.vysledkyVikendu('2026-10-17', F, {}, PO), t = v.zapasy.map((x) => x.tym + ' ' + x.skore + ' ' + x.strelci);
  assert.deepStrictEqual(t.slice(0, 3), ['A-TÝM 2:1 Novák 12, 67', 'BENFIKA 3:4 Novák J. 5, Novák P. 8, vlastní 33', 'DOROST 5:0 ']);
  assert.ok(v.zapasy.length > 3 && v.zapasy.slice(3).every((x) => !x.skore));
  assert.deepStrictEqual(v.tabulky, [{ tym: 'A-TÝM', misto: '6.', body: '18' }]);
  assert.strictEqual(v.datum, '17.–18. ŘÍJNA');
  const pozdeji = Object.assign({}, F, { zapasy: F.zapasy.concat(z('a9', 'A', '2026-10-24T14:30:00+02:00', 'FK Agro Vnorovy', 'Kyjov', hrano('1:1'))) });
  assert.strictEqual(D.vysledkyVikendu('2026-10-17', pozdeji, {}, Date.parse('2026-10-26T08:00:00+01:00')).tabulky.length, 0);
});
test('výsledky: v neděli odpoledne ještě bez skóre; když přijde, doplní se jen prázdné a ruční úpravy zůstanou', () => {
  const bez = Object.assign({}, F, { zapasy: F.zapasy.map((x) => (x.id === 'a1' || x.id === 'b1' ? Object.assign({}, x, { vysledek: '', stav: 'naplanovano' }) : x)) });
  const moje = D.vysledkyVikendu('2026-10-17', bez, {}, PO);
  assert.strictEqual(moje.zapasy[0].skore, '');
  moje.zapasy[1].skore = '9:9';
  const d = D.doplnVysledky(moje, D.vysledkyVikendu('2026-10-17', F, {}, PO));
  assert.deepStrictEqual([d.zapasy[0].skore, d.zapasy[0].strelci, d.zapasy[1].skore], ['2:1', 'Novák 12, 67', '9:9']);
  // střelci přijdou až po skóre, které Michal napsal sám; smazaní střelci se nevrátí
  moje.zapasy[0].skore = '2:1';
  assert.strictEqual(D.doplnVysledky(moje, D.vysledkyVikendu('2026-10-17', F, {}, PO)).zapasy[0].strelci, 'Novák 12, 67');
  d.zapasy[0].strelci = '';
  assert.strictEqual(D.doplnVysledky(d, D.vysledkyVikendu('2026-10-17', F, {}, PO)).zapasy[0].strelci, '');
});
test('výsledky: v sobotu jen odehrané, nedělní zápas přibude i do rozepsaných, smazaný se nevrátí a ručně přidaný se nezdvojí', () => {
  const sobota = Date.parse('2026-10-17T18:00:00+02:00'), po = D.vysledkyVikendu('2026-10-17', F, {}, PO), so = D.vysledkyVikendu('2026-10-17', F, {}, sobota);
  assert.deepStrictEqual(so.zapasy.slice(0, 2).map((x) => x.tym), ['A-TÝM', 'DOROST']);
  assert.ok(so.zapasy.length < po.zapasy.length - 1, 'nedělní mládež v sobotu ještě ne: ' + so.zapasy.length + ' / ' + po.zapasy.length);
  assert.ok(D.vysledkyVikendu('2026-10-17', F, {}, Date.parse('2026-10-17T05:00:00+02:00')).zapasy.every((x) => /ŽÁCI|PŘÍPRAVKA/.test(x.tym)), 'ráno nic z víkendu');
  const moje = JSON.parse(JSON.stringify(so));
  moje.zapasy.splice(1, 1);
  const d = D.doplnVysledky(moje, po), t = d.zapasy.map((x) => x.tym);
  assert.ok(t.indexOf('BENFIKA') >= so.zapasy.length - 1 && t.indexOf('DOROST') < 0, 'přibyla Benfika, dorost zůstal smazaný: ' + t);
  assert.deepStrictEqual(D.doplnVysledky(JSON.parse(JSON.stringify(d)), po).zapasy, JSON.parse(JSON.stringify(d.zapasy)), 'podruhé se nic nemění');
  assert.match(D.popisky('vysledky', d)[0], /A-tým[^\n]*\nBenfika/, 'v popisku i na obrázku Benfika hned za áčkem');
  const rucne = JSON.parse(JSON.stringify(so));
  rucne.zapasy.push({ tym: 'BENFIKA', souper: 'PETROV', logo: '', doma: false, skore: '3:4', strelci: '' });
  const r = D.doplnVysledky(rucne, po).zapasy.filter((x) => x.tym === 'BENFIKA');
  assert.deepStrictEqual(r.map((x) => [x.skore, x.strelci]), [['3:4', 'Novák J. 5, Novák P. 8, vlastní 33']]);
});
test('výsledky: mládež hodinu po výkopu i v neděli, kdy se mění čas', () => {
  M['2026-10-24'] = { doma: [['ST. PŘÍPRAVKA', 'LIPOV', '', 'NEDĚLE', '10:00']], venku: [['ML. ŽÁCI', 'KYJOV', '', 'SO 9:00']], tyden: [] };
  const v = (s) => D.vysledkyVikendu('2026-10-24', F, {}, Date.parse(s)).zapasy.map((x) => x.tym).join();
  assert.strictEqual(v('2026-10-24T09:59:00+02:00'), '');
  assert.strictEqual(v('2026-10-25T10:59:00+01:00'), 'ML. ŽÁCI');
  assert.strictEqual(v('2026-10-25T11:00:00+01:00'), 'ST. PŘÍPRAVKA,ML. ŽÁCI');
});
test('výsledky na obrázku: jen se skóre, přípravka jako odehráno, prohra nijak neoznačená, nic se neztratí', () => {
  const r = (tym, skore, strelci) => ({ tym, souper: 'KYJOV', logo: '', doma: true, skore, strelci: strelci || '' });
  const kresli = (zapasy, f) => D.strany('vysledky', { nadpis: 'VÝSLEDKY VÍKENDU', datum: 'X', zapasy, tabulky: [] }, f || 'prispevek', C);
  assert.strictEqual(kresli([r('ST. ŽÁCI', '')]).length, 0);
  const h = kresli([r('A-TÝM', '0:6'), r('ST. PŘÍPRAVKA', ''), r('ST. ŽÁCI', ''), r('DOROST', '3:0')]).join('');
  assert.match(h, /0:6.*ODEHRÁNO.*3:0/);
  const deti = [r('ST. PŘÍPRAVKA', '9:1', 'Malý 5')], pd = D.popisky('vysledky', { datum: 'X', zapasy: deti }).join();
  assert.ok(!/9:1|Malý/.test(kresli(deti).join() + pd) && /odehráno/.test(pd), 'přípravka nikdy se skóre');
  assert.match(D.popisky('vysledky', { datum: 'X', zapasy: [r('A-TÝM', ' 2 : 1 ')] })[0], /Kyjov 2:1/);
  assert.ok(!/ST\. ŽÁCI/.test(h) && !/PROHRA|VÝHRA/.test(h));
  assert.ok(/data-pd-pole="zapasy\.3\.skore"/.test(h), 'cesta míří do původního pořadí');
  for (const f of ['prispevek', 'pribeh']) for (let n = 1; n <= 14; n++) {
    const s = kresli(Array.from({ length: n }, (_, i) => r('T' + i, '1:0', i < 3 ? 'Novotný 5, 18, 52, Svoboda 27, 77, Dvořáček 44, Procházka 60, Kučera 88' : '')), f), vse = s.join('');
    for (let i = 0; i < n; i++) assert.strictEqual(vse.split('>T' + i + '<').length, 2, f + ' ' + n + ' zápasů: T' + i);
    assert.ok(s.length <= (n <= 6 ? 1 : n <= 12 ? 2 : 4), f + ' ' + n + ' zápasů na ' + s.length + ' stran');
  }
});
test('nábor: bez jmen a telefonů v kódu, chybějící údaje se vypíšou, čas zvlášť', () => {
  const d = D.naborVychozi();
  assert.ok(d.skupiny.every((g) => !g.trener && !g.tel && !g.kdy));
  assert.strictEqual(D.naborChybi(d).length, 4);
  Object.assign(d.skupiny[0], { kdy: 'úterý a čtvrtek 16.30', trener: 'Jan Vymyšlený', tel: '777 000 000' });
  assert.strictEqual(D.naborChybi(d).length, 3);
  assert.match(D.naborChybi({ skupiny: [Object.assign({}, d.skupiny[0], { kat: '' })] })[0], /název/);
  assert.match(D.strany('nabor', d, 'a3', C)[0], /POJĎ HRÁT<br>FOTBAL!.*ÚTERÝ A ČTVRTEK.*16:30.*Jan Vymyšlený.*777 000 000/);
  d.skupiny.length = 1;
  assert.match(D.strany('nabor', d, 'pribeh', C)[0], /pdn-single.*VOLEJTE TRENÉROVI/);
});
test('rozpis: domácí zápasy jara, výběr týmů, předběžný; víkend zůstane na jedné straně', () => {
  const d = D.rozpisDoma(F, {}, {}, ZIMA);
  assert.deepStrictEqual([d.nadpis, d.sezona, d.predbezne], ['JARO DOMA', 'JARO 2027', true]);
  assert.deepStrictEqual(d.zapasy.map((x) => x.den + ' ' + x.datum + ' ' + x.cas + ' ' + x.tym), ['NE 28. 3. 15:00 A-TÝM', 'NE 28. 3. 15:00 BENFIKA', 'ST 7. 4. 17:45 DOROST']);
  assert.match(D.strany('rozpis', d, 'a3', C)[0], /PŘEDBĚŽNÝ ROZPIS/);
  assert.ok(!/PŘEDBĚŽNÝ/.test(D.strany('rozpis', D.rozpisDoma(F, {}, { sezona: 'JARO 2027', predbezne: false }, ZIMA), 'a3', C)[0]));
  const loni = D.rozpisDoma(F, {}, { sezona: 'PODZIM 2026', predbezne: false, nadpis: 'PODZIM U NÁS' }, ZIMA);
  assert.deepStrictEqual([loni.predbezne, loni.nadpis], [true, 'JARO DOMA'], 'volby minulé sezóny neplatí');
  assert.deepStrictEqual(D.rozpisDoma(F, {}, { tymy: ['dorost'] }, ZIMA).zapasy.map((x) => x.tym), ['DOROST']);
  assert.strictEqual(D.rozpisDoma(F, {}, { tymy: ['A'] }, ZIMA).zapasy.length, 1);
  const mnoho = Array.from({ length: 17 }, (_, i) => Object.assign({}, d.zapasy[0], { t: d.zapasy[0].t + Math.floor(i / 2) * 7 * 864e5 }));
  const s = D.strankuj(mnoho, 8);
  assert.ok(s.every((x) => x.length <= 8) && s.reduce((n, x) => n + x.length, 0) === 17);
  assert.ok(s.every((x, i) => !i || x[0].t !== s[i - 1][s[i - 1].length - 1].t), 'víkend rozdělený na dvě strany');
});
test('popisky: vždy dva různé, bez hodnocení prohry, předběžný rozpis to říká', () => {
  const v = D.vysledkyVikendu('2026-10-17', F, {}, PO);
  [['zmena', D.zmenaZeZapasu(F, 'd2', {})], ['vysledky', v], ['nabor', D.naborVychozi()], ['rozpis', D.rozpisDoma(F, {}, {}, ZIMA)]].forEach(([druh, d]) => {
    const p = D.popisky(druh, d);
    assert.ok(p.length === 2 && p[0] !== p[1] && p.every((x) => x.length < 2200 && /#fkagrovnorovy/.test(x) && !/undefined|NaN/.test(x)), druh);
  });
  assert.match(D.popisky('zmena', D.zmenaZeZapasu(F, 'd2', {}))[0], /Dorost doma – Velká nad Veličkou\nNově se hraje: středa 7\. 4\. v 17:45\./);
  assert.match(D.popisky('vysledky', v)[0], /Benfika – Petrov 3:4/);
  assert.ok(!/ST\. |žáci/i.test(D.popisky('vysledky', v)[0]), 'zápas bez skóre v popisku není');
  assert.match(D.popisky('rozpis', D.rozpisDoma(F, {}, {}, ZIMA))[0], /předběžný/);
});
console.log(ok + ' testů prošlo' + (process.exitCode ? ', některé selhaly' : ''));
