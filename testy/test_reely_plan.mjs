// Test čistých funkcí Plánu reelů (js/reely_plan.js) – vymyšlená data („Soupeř A“, „Hráč 1“).  node testy/test_reely_plan.mjs
import assert from 'node:assert/strict';
import * as RP from '../js/reely_plan.js';

let n = 0;
const test = (nazev, fn) => { fn(); n++; console.log('ok', nazev); };

const PLAN = {
  verze: 1, nazev: 'Zimní plán', editor: { pc: 'http://127.0.0.1:9/editor.html', mobil: 'http://pc.local:9/editor.html' },
  vlny: [{ id: 'v1', nazev: 'Vlna 1' }, { id: 'v2', nazev: 'Vlna 2' }],
  dily: [
    { id: 'a', nazev: 'Áčko – Soupeř A 3:0', popis: 'Hráč 1, Hráč 2', vlna: 'v1', termin: '2030-11-20', cas: '17:00', format: 'reel', tym: 'A', zapasy: ['z1'], klipu: 3, reel: 'reel_a-tym_soupera' },
    { id: 'b', nazev: 'Dorost – Soupeř B', vlna: 'v1', termin: '2030-11-24', format: 'reel', tym: 'dorost', zapasy: ['z2'], reel: 'reel_dorost_souperb', skupina: 'Vlna 1 dorost' },
    { id: 'c', nazev: 'Čísla', vlna: 'v2', termin: '2030-12-31', format: 'karusel' },
    { id: 'd', nazev: 'Jaro', vlna: 'v2', termin: null },
    { id: 'e', nazev: 'Už venku', vlna: 'v1', termin: '2030-11-10', reel: 'reel_venku', zapasy: ['z3'] },
    { id: 'BAD ID', nazev: 'x' }, { id: 'a', nazev: 'duplicita' }, { id: 'f', nazev: 'Neznámá vlna', vlna: 'zz', termin: '2030-02-30' }
  ],
  napady: [{ id: 'n1', nazev: 'Hattricky', popis: 'Hráč 3' }, { id: 'n2', nazev: 'Maskot' }]
};
const FOTBAL = {
  zapasy: [
    { id: 'z1', tym: 'A', zacatek: '2030-11-07T14:00:00+01:00', domaci: 'FK Agro Domov', hoste: 'TJ Sokol Soupeř A', doma: true, vysledek: '3:0' },
    { id: 'z2', tym: 'dorost', zacatek: '2030-11-01T10:00:00+01:00', domaci: 'FK Agro Domov', hoste: 'SK Soupeř B', doma: true, vysledek: '7:0' },
    { id: 'z3', tym: 'B', zacatek: '2030-10-01T10:00:00+02:00', domaci: 'FC Soupeř C', hoste: 'Domov B', doma: false, vysledek: '1:2' },
    { id: 'z4', tym: 'A', zacatek: '2030-09-01T10:00:00+02:00', domaci: 'FK Agro Domov', hoste: 'Soupeř D', doma: true, vysledek: '0:0' }
  ],
  detaily: { z1: { goly: [{ min: 27, hrac: 'Hráč Jedna', strana: 'domaci' }, { min: 31, hrac: 'Hráč Jedna', strana: 'domaci' }, { min: 85, hrac: 'Druhý Hráč', strana: 'domaci' }, { min: 50, hrac: 'Cizí Hráč', strana: 'hoste' }] },
    z3: { goly: [{ min: 10, hrac: 'Náš Hráč', strana: 'hoste' }, { min: 20, hrac: 'Cizí', strana: 'domaci' }] } }
};
const AUDIT = { zapasy: { z1: { veo: 'slug1', ig: null, stav: 'chybi' }, z2: { ig: null, stav: 'chybi' }, z3: { ig: '2030-10-02', stav: 'na_ig' }, z4: { stav: 'bez_zaznamu' } },
  mimo: [{ id: 'mimo_zaci', tym: 'zaci', tymNazev: 'Žáci', datum: '2030-11-08', domaci: 'Domov', hoste: 'Soupeř E', stav: 'chybi' }] };

const p = RP.plan(PLAN);

test('plan: neplatné a duplicitní díly pryč, neplatný termín a vlna vyčištěné', () => {
  assert.deepEqual(p.dily.map((d) => d.id), ['a', 'b', 'c', 'd', 'e', 'f']);
  const f = p.dily.find((d) => d.id === 'f');
  assert.equal(f.vlna, '');
  assert.equal(f.termin, null);
  assert.equal(p.dily.find((d) => d.id === 'b').cas, '17:00');
  assert.equal(p.editor.pc, 'http://127.0.0.1:9/editor.html');
  assert.equal(RP.plan({ editor: { pc: 'javascript:alert(1)' } }).editor.pc, '');
});

test('stavDilu: plán → nachystáno → dráhy → reel → naplánováno → vyvěšeno', () => {
  const d = p.dily[0];
  const ctx = { datumy: { z1: '2030-11-07' } };
  assert.equal(RP.stavDilu(d, ctx).stav, 'plan');
  ctx.vyroba = { 'reel_a-tym_soupera': { datum: '2030-11-07', klipu: 3, drahRucne: 1, deska: true, popisek: true, reel: false } };
  const s = RP.stavDilu(d, ctx);
  assert.equal(s.stav, 'nachystano');
  assert.deepEqual(s.vyroba, { klipu: 3, drahRucne: 1, deska: true, popisek: true, reel: false });
  assert.equal(RP.stavDilu(Object.assign({}, d, { drahyHotove: true }), ctx).stav, 'drahy');
  ctx.vyroba['reel_a-tym_soupera'].drahRucne = 3;
  assert.equal(RP.stavDilu(d, ctx).stav, 'drahy');
  ctx.reely = { 'reel_a-tym_soupera': { video: '' } };
  assert.equal(RP.stavDilu(d, ctx).stav, 'drahy', 'reel bez videa (jen popisek) ještě není hotový');
  ctx.reely['reel_a-tym_soupera'].video = 'reel_a-tym_soupera.mp4';
  assert.equal(RP.stavDilu(d, ctx).stav, 'reel');
  ctx.planIg = { 'reel_a-tym_soupera': { stav: 'ceka', kdy: 5 } };
  assert.deepEqual([RP.stavDilu(d, ctx).stav, RP.stavDilu(d, ctx).planKdy], ['naplanovano', 5]);
  ctx.planIg['reel_a-tym_soupera'].jenPribeh = true;
  assert.equal(RP.stavDilu(d, ctx).stav, 'reel', 'jen příběh není naplánovaný reel');
  ctx.planIg['reel_a-tym_soupera'] = { stav: 'hotovo' };
  assert.equal(RP.stavDilu(d, ctx).stav, 'vyveseno');
  delete ctx.planIg['reel_a-tym_soupera'];
  ctx.zverejneno = { 'reel_a-tym_soupera': '2030-11-21' };
  assert.deepEqual([RP.stavDilu(d, ctx).stav, RP.stavDilu(d, ctx).naIg], ['vyveseno', '2030-11-21']);
});

test('stavDilu: výroba jiného data se nebere, skupina má přednost, audit a ruční hotovo', () => {
  const a = p.dily[0];
  assert.equal(RP.stavDilu(a, { datumy: { z1: '2030-11-07' }, vyroba: { 'reel_a-tym_soupera': { datum: '2029-06-01', klipu: 1 } } }).stav, 'plan');
  const b = p.dily[1];
  const v = RP.stavDilu(b, { vyroba: { 'Vlna 1 dorost': { klipu: 7, drahRucne: 7 }, reel_dorost_souperb: { klipu: 1, deska: true } } });
  assert.deepEqual([v.stav, v.vyroba.klipu, v.vyroba.deska], ['drahy', 7, true]);
  assert.equal(RP.stavDilu(p.dily[4], { audit: { z3: { ig: '2030-10-02' } } }).stav, 'vyveseno');
  assert.equal(RP.stavDilu(Object.assign({}, p.dily[2], { hotovo: true }), {}).stav, 'vyveseno');
  assert.equal(RP.vyrobaDilu(b, { 'Vlna 1 dorost': { klipu: 2, drahRucne: 5 } }).drahRucne, 2, 'víc drah než klipů se nepočítá');
});

test('zmen + spoj: termín, poznámka, vrácení podle plánu', () => {
  let m = RP.moje(null, p);
  m = RP.moje(RP.zmen(p, m, { dil: { id: 'a', zmeny: { termin: '2030-11-25', poznamka: '  hudba  ' } } }, 1), p);
  let s = RP.spoj(p, m).dily.find((d) => d.id === 'a');
  assert.deepEqual([s.termin, s.terminPlan, s.poznamkaMoje, s.poznamka], ['2030-11-25', '2030-11-20', 'hudba', undefined]);
  m = RP.moje(RP.zmen(p, m, { dil: { id: 'a', zmeny: { termin: '2030-11-20', poznamka: null } } }, 2), p);
  assert.deepEqual(m.dily, {}, 'shoda s plánem = žádná úprava');
  assert.throws(() => RP.zmen(p, m, { dil: { id: 'a', zmeny: { nazev: 'jiný' } } }, 3), /měnit nedá/);
  assert.throws(() => RP.zmen(p, m, { dil: { id: 'x', zmeny: { termin: null } } }, 3), /není/);
  assert.throws(() => RP.zmen(p, m, { dil: { id: 'a', zmeny: { termin: '2030-13-01' } } }, 3), /Termín/);
  assert.throws(() => RP.zmen(p, m, {}, 3), /Není co/);
  m = RP.moje(RP.zmen(p, m, { dil: { id: 'c', zmeny: { zruseno: true } } }, 4), p);
  assert.equal(RP.spoj(p, m).dily.find((d) => d.id === 'c').zruseno, true);
});

test('zmen: vlastní díl z nápadu, nápad zmizí; vlastní nápad a smazání', () => {
  let m = RP.moje(null, p);
  m = RP.moje(RP.zmen(p, m, { novy: { nazev: 'Hattricky', termin: '2031-01-05', vlna: 'v2', napad: 'n1' } }, 1000), p);
  const s = RP.spoj(p, m);
  const v = s.dily.find((d) => d.vlastni);
  assert.deepEqual([v.id, v.termin, v.vlna, v.popis, v.napad], ['m-rs', '2031-01-05', 'v2', 'Hráč 3', 'n1']);
  assert.deepEqual(s.napady.map((x) => x.id), ['n2']);
  m = RP.moje(RP.zmen(p, m, { dil: { id: 'm-rs', zmeny: { nazev: 'Hattricky podzimu', termin: null, poznamka: 'pozn' } } }, 1001), p);
  const v2 = RP.spoj(p, m).dily.find((d) => d.vlastni);
  assert.deepEqual([v2.nazev, v2.termin, v2.poznamkaMoje], ['Hattricky podzimu', null, 'pozn']);
  m = RP.moje(RP.zmen(p, m, { dil: { id: 'm-rs', zmeny: { zruseno: true } } }, 1002), p);
  assert.ok(RP.spoj(p, m).napady.some((x) => x.id === 'n1'), 'zrušený díl vrátí nápad do zásobníku');
  m = RP.moje(RP.zmen(p, m, { napad: { nazev: 'Vlastní nápad', popis: 'text' } }, 2000), p);
  assert.equal(m.napady[0].id, 'n-1jk');
  assert.ok(RP.spoj(p, m).napady.find((x) => x.id === 'n-1jk').vlastni);
  assert.throws(() => RP.zmen(p, m, { napad: { id: 'n1', smazat: true } }, 1), /jen vlastní/);
  m = RP.moje(RP.zmen(p, m, { napad: { id: 'n-1jk', smazat: true } }, 1), p);
  assert.equal(m.napady.length, 0);
  assert.throws(() => RP.zmen(p, m, { novy: { nazev: 'x', napad: 'neni' } }, 1), /Nápad/);
  assert.throws(() => RP.zmen(p, m, { novy: { nazev: ' ' } }, 1), /název/);
});

test('zmen: přesun dílu z plánu do jiné vlny a zpět; neznámá vlna neprojde', () => {
  let m = RP.moje(null, p);
  m = RP.moje(RP.zmen(p, m, { dil: { id: 'c', zmeny: { vlna: 'v1', termin: '2030-11-26' } } }, 1), p);
  let s = RP.spoj(p, m).dily.find((d) => d.id === 'c');
  assert.deepEqual([s.vlna, s.vlnaPlan, s.termin], ['v1', 'v2', '2030-11-26']);
  assert.ok(RP.vlnySloupce(RP.spoj(p, m).dily, p.vlny).find((x) => x.id === 'v1').dily.some((d) => d.id === 'c'), 'sloupec nové vlny');
  assert.throws(() => RP.zmen(p, m, { dil: { id: 'c', zmeny: { vlna: 'zz' } } }, 2), /vlna/);
  assert.equal(RP.moje({ dily: { c: { vlna: 'zz' } } }, p).dily.c, undefined, 'neznámá vlna v souboru se zahodí');
  m = RP.moje(RP.zmen(p, m, { dil: { id: 'c', zmeny: { vlna: 'v2' } } }, 3), p);
  s = RP.spoj(p, m).dily.find((d) => d.id === 'c');
  assert.deepEqual([s.vlna, s.vlnaPlan, m.dily.c.vlna], ['v2', undefined, undefined], 'zpět do vlny z plánu = bez úpravy vlny');
});

test('zmen: posun vlny a vybraných dílů (naplánované, vyvěšené, zrušené a bez termínu zůstanou)', () => {
  let m = RP.moje(null, p);
  m = RP.moje(RP.zmen(p, m, { posun: { vlna: 'v1', dni: 7 } }, 1, { a: 'nachystano', b: 'plan', e: 'vyveseno' }), p);
  const s = RP.spoj(p, m).dily;
  assert.deepEqual(['a', 'b', 'e'].map((id) => s.find((d) => d.id === id).termin), ['2030-11-27', '2030-12-01', '2030-11-10']);
  m = RP.moje(RP.zmen(p, m, { posun: { ids: ['a', 'd'], dni: -7 } }, 1, {}), p);
  assert.equal(m.dily.a, undefined, 'zpět na termín plánu = bez úpravy');
  assert.throws(() => RP.zmen(p, m, { posun: { ids: ['d'], dni: 3 } }, 1, {}), /Žádný díl/);
  assert.throws(() => RP.zmen(p, m, { posun: { vlna: 'v1', dni: 1.5 } }, 1, {}), /celý počet/);
  assert.equal(RP.pridejDny('2030-12-30', 7), '2031-01-06');
});

test('zmen: požádáno o reel', () => {
  const m = RP.moje(RP.zmen(p, RP.moje(null, p), { pozadano: 'a' }, 12345), p);
  assert.equal(RP.spoj(p, m).dily[0].pozadano, 12345);
});

test('vystup: zápasy se střelci, auditem, díly a reely; bilance; mimo', () => {
  const v = RP.vystup({ plan: p, moje: RP.moje(null, p), audit: AUDIT, fotbal: FOTBAL,
    reely: [{ id: 'reel_venku', video: true, zapasy: [{ datum: '2030-10-01', tym: 'B' }] }], zverejneno: {}, planIg: {},
    vyroba: { dily: { 'reel_a-tym_soupera': { datum: '2030-11-07', klipu: 3, drahRucne: 0, deska: true, popisek: true } } } });
  const z1 = v.zapasy.find((z) => z.id === 'z1');
  assert.deepEqual([z1.domaci, z1.hoste, z1.stavIg, z1.veo, z1.dily], ['Domov', 'Soupeř A', 'chybi', 'slug1', ['a']]);
  assert.equal(RP.strelciText(z1.strelci), 'Hráč 2×, Druhý');
  assert.equal(RP.strelciText(v.zapasy.find((z) => z.id === 'z3').strelci), 'Náš');
  assert.equal(v.zapasy.find((z) => z.id === 'z3').reel, 'reel_venku');
  assert.deepEqual(v.bilance, { zapasu: 4, natoceno: 3, naIg: 1, chybi: 2, bezZaznamu: 1, nedavat: 0 });
  assert.equal(v.mimo[0].id, 'mimo_zaci');
  assert.equal(v.dily.find((d) => d.id === 'a').stav, 'nachystano');
  assert.equal(v.dily.find((d) => d.id === 'e').stav, 'vyveseno');
  assert.equal(RP.stitekZapasu(v.zapasy.find((z) => z.id === 'z3')), 'Na IG 2. 10.');
  const sl = RP.zapasySloupce(v.zapasy, v.mimo);
  assert.deepEqual(sl.map((x) => [x.tym, x.zapasy.length]), [['A', 2], ['dorost', 1], ['B', 1], ['mimo', 1]]);
  assert.deepEqual(sl[0].zapasy.map((z) => z.id), ['z4', 'z1']);
});

test('aplikace: řazení, sloupce, filtr, akce, datum, editor', () => {
  const dily = [{ id: 'x', termin: null, stav: 'plan' }, { id: 'y', termin: '2030-11-24', stav: 'drahy', format: 'reel', reel: 'reel_y' },
    { id: 'z', termin: '2030-11-20', stav: 'plan' }, { id: 'w', termin: '2030-11-21', stav: 'plan', zruseno: true }];
  assert.deepEqual(RP.serad(dily).map((d) => d.id), ['z', 'w', 'y', 'x']);
  const sl = RP.sloupce(dily);
  assert.deepEqual(sl.map((s) => s.dily.length), [2, 0, 1, 0, 0, 0]);
  assert.deepEqual(sl[0].dily.map((d) => d.id), ['z', 'x']);
  assert.equal(RP.filtruj(dily, { stav: 'drahy' }).length, 1);
  assert.equal(RP.filtruj(dily, { zrusene: true }).length, 4);
  assert.deepEqual(RP.akce(dily[1], true), ['udelatReel', 'editor', 'posun', 'poznamka']);
  assert.deepEqual(RP.akce(Object.assign({}, dily[1], { pozadano: 1 }), false), ['cekaNaReel', 'posun', 'poznamka']);
  assert.deepEqual(RP.akce({ stav: 'reel', format: 'reel', reel: 'reel_y' }, true), ['naplanovat', 'otevritReel', 'posun', 'poznamka']);
  assert.deepEqual(RP.akce({ stav: 'plan', format: 'karusel' }, true), ['hotovo', 'posun', 'poznamka']);
  assert.equal(RP.denADatum('2030-11-24', Date.UTC(2030, 0, 1)), 'Ne 24. 11.');
  assert.equal(RP.denADatum('2031-01-01', Date.UTC(2030, 0, 1)), 'St 1. 1.');
  assert.equal(RP.denADatum('2033-01-01', Date.UTC(2030, 0, 1)), 'So 1. 1. 2033');
  assert.equal(RP.denADatum(null), 'bez termínu');
  assert.equal(RP.drahyText({ vyroba: { klipu: 3, drahRucne: 2 } }), 'dráhy 2/3');
  assert.equal(RP.drahyText({ klipu: 9 }), '9 klipů');
  assert.equal(RP.editorOdkaz(PLAN.editor, false), 'http://pc.local:9/editor.html');
  assert.equal(RP.editorOdkaz(PLAN.editor, true, { skupina: 'Vlna 2 dorost' }), 'http://127.0.0.1:9/editor.html?skupina=Vlna%202%20dorost');
  assert.equal(RP.editorOdkaz(PLAN.editor, false, {}, '2030-11-07'), 'http://pc.local:9/editor.html?tyden=2030-11-07');
  assert.equal(RP.kratkyKlub('TJ Sokol Soupeř'), 'Soupeř');
  const vl = RP.vlnySloupce([{ id: 'a', vlna: 'v2', termin: '2030-12-01', stav: 'plan' }, { id: 'b', vlna: 'v1', termin: '2030-11-20', stav: 'vyveseno' },
    { id: 'c', vlna: 'v1', termin: '2030-11-27', stav: 'drahy' }, { id: 'd', vlna: '', termin: null, stav: 'plan', vlastni: true }, { id: 'e', vlna: 'v1', termin: '2030-11-21', stav: 'plan', zruseno: true }],
  [{ id: 'v1', nazev: 'Vlna 1' }, { id: 'v2', nazev: 'Vlna 2' }, { id: 'v3', nazev: 'Prázdná' }]);
  assert.deepEqual(vl.map((s) => [s.id, s.dily.map((x) => x.id).join(''), s.venku, s.celkem, RP.rozsah(s.od, s.do)]),
    [['v1', 'bc', 1, 2, '20. 11. – 27. 11.'], ['v2', 'a', 0, 1, '1. 12.'], ['', 'd', 0, 1, 'bez termínu']]);
  assert.equal(vl[2].nazev, 'Ostatní');
  assert.equal(RP.naRade([{ id: 'x', termin: null, stav: 'plan' }, { id: 'y', termin: '2030-11-20', stav: 'vyveseno' }, { id: 'z', termin: '2030-11-25', stav: 'drahy' }]).id, 'z');
  assert.equal(RP.naRade([]), null);
});

test('dráhy z webu: šířka výřezu, kontrola dráhy, spojení klipy.json s webovými dráhami, Dráhy hotové i z webu', () => {
  assert.equal(RP.sirkaVyrezu(1920, 1080), 810);
  assert.equal(RP.sirkaVyrezu(640, 360), 270);
  const k = { sirka: 1920, vyska: 1080, delka_s: 25 };
  assert.deepEqual(RP.zkontrolujDrahu(k, { klice: [{ t: 2.005, x: 1110.4 }, { t: 1, x: 0 }], od: 10, do: 9999 }),
    { klice: [{ t: 1, x: 0 }, { t: 2.01, x: 1110 }], od: 10, do: null });
  [{ klice: [] }, { klice: [{ t: 0, x: 1200 }] }, { klice: [{ t: 27, x: 0 }] }, { klice: [{ t: 0, x: 0 }], od: 5, do: 4 }, { klice: [{ t: 0, x: 0 }], od: 25 }]
    .forEach((d) => assert.throws(() => RP.zkontrolujDrahu(k, d)));
  const kj = { klipy: [{ id: 'a', dil: 'reel_x', sirka: 1920, vyska: 1080, delka_s: 25, klice: [{ t: 0, x: 5 }], rucne: true },
    { id: 'b', dil: 'reel_x', sirka: 1920, vyska: 1080, delka_s: 25, klice: [] }, { id: 'c', dil: 'jiny', sirka: 1920, vyska: 1080, delka_s: 25 }, { id: '../x', sirka: 1 }] };
  const s = RP.klipySDrahami(kj, { b: { klice: [{ t: 1, x: 100 }], od: 9, do: 18, kdy: 'x' }, a: { klice: [{ t: 0, x: 99999 }] } }, 'reel_x');
  assert.deepEqual(s.map((x) => [x.id, x.drahaZWebu, x.od]), [['a', false, 0], ['b', true, 9]], 'neplatná webová dráha se nebere');
  const p2 = RP.plan({ vlny: [{ id: 'v', nazev: 'V' }], dily: [{ id: 'd', nazev: 'D', vlna: 'v', termin: '2030-01-01', reel: 'reel_x' }] });
  const v = RP.vystup({ plan: p2, moje: RP.moje(null, p2), vyroba: { dily: { reel_x: { klipu: 2, drahRucne: 1 } } }, klipy: s });
  assert.deepEqual([v.dily[0].stav, v.dily[0].webKlipu, v.dily[0].vyroba.drahRucne], ['drahy', 2, 2]);
});

test('mimo plán: reel bez dílu jako díl „mimo“, sloupec Mimo plán poslední (nejnovější nahoře), akce jen reelové', () => {
  const p2 = RP.plan({ vlny: [{ id: 'v', nazev: 'V' }], dily: [{ id: 'd', nazev: 'D', vlna: 'v', termin: '2030-01-01', reel: 'reel_x' }] });
  const v = RP.vystup({ plan: p2, moje: RP.moje(null, p2), reely: [{ id: 'reel_x', video: true }, { id: 'reel_stary', nazev: 'Starý', tymy: ['B'], video: true, datum: '2029-09-01' },
    { id: 'reel_starsi', nazev: 'Starší', video: true, datum: '2029-08-01' }], zverejneno: { reel_stary: '2029-09-02', reel_starsi: '2029-08-02' } });
  const mimo = v.dily.filter((x) => x.mimo);
  assert.deepEqual(mimo.map((x) => [x.id, x.tym, x.stav]), [['reel_stary', 'B', 'vyveseno'], ['reel_starsi', undefined, 'vyveseno']]);
  const sl = RP.vlnySloupce(v.dily, p2.vlny);
  assert.deepEqual(sl.map((s) => [s.id, s.dily.map((x) => x.id).join(',')]), [['v', 'd'], ['__mimo', 'reel_stary,reel_starsi']]);
  assert.deepEqual(RP.akce(Object.assign({}, mimo[0], { stav: 'reel' }), true, true), ['naplanovat']);
  assert.deepEqual(RP.akce(mimo[0], true, true), []);
});

test('nachystat klipy: odkaz na Veo, poznámka, akce a štítek', () => {
  assert.equal(RP.veoOdkaz('https://app.veo.co/matches/test-zapas-1/#t=06:22'), 'https://app.veo.co/matches/test-zapas-1/');
  assert.equal(RP.veoOdkaz('https://app.veo.co/matches/test-zapas-1?x=1'), 'https://app.veo.co/matches/test-zapas-1/');
  ['https://app.veo.co/matches/ab', 'https://www.veo.co/matches/test-zapas-1', 'https://app.veo.co/matches/TEST-zapas', 'x'].forEach((s) => assert.equal(RP.veoOdkaz(s), '', s));
  assert.equal(RP.poznamkaKlipu('--- bez\npenalt\u0007'), 'bez penalt');
  const d = { stav: 'plan', format: 'reel', reel: 'reel_x', zapasy: ['z1'] };
  assert.equal(RP.akce(d, false, false, true)[0], 'nachystat');
  assert.equal(RP.akce(Object.assign({}, d, { chystaSe: 1000 }), false, false, true, 2000)[0], 'cekaNaKlipy');
  assert.equal(RP.akce(Object.assign({}, d, { chystaSe: 1000 }), false, false, true, 1000 + RP.ZNOVU_PO_MS + 1)[0], 'nachystat');
  assert.ok(RP.akce(d, false, false, false).indexOf('nachystat') < 0, 'starý motor');
  assert.ok(RP.akce(Object.assign({}, d, { zapasy: [] }), false, false, true).indexOf('nachystat') < 0, 'bez zápasu');
  assert.ok(RP.akce(Object.assign({}, d, { stav: 'nachystano' }), false, false, true).indexOf('nachystat') < 0, 'klipy už jsou');
  const p2 = RP.plan({ vlny: [{ id: 'v', nazev: 'V' }], dily: [{ id: 'a', nazev: 'A', vlna: 'v', termin: '2030-01-01', reel: 'reel_x', zapasy: ['z1'] }] });
  const m = RP.moje(RP.zmen(p2, RP.moje(null, p2), { chystat: 'a' }, 5000), p2);
  const v = RP.vystup({ plan: p2, moje: m, audit: { zapasy: { z1: { veo: 'test-zapas-1' } } } });
  assert.deepEqual([v.dily[0].chystaSe, v.dily[0].veo], [5000, 'https://app.veo.co/matches/test-zapas-1/']);
});

test('poznámky ke snímkům karuselu: uložit, změnit, smazat, poslat, vyřízení, vlastní díl, výstup se stavy', () => {
  const p = RP.plan({ vlny: [{ id: 'v', nazev: 'V' }], dily: [{ id: 'k', nazev: 'Karusel', vlna: 'v', termin: '2030-01-01', format: 'karusel' }] });
  let m = RP.moje(null, p);
  m = RP.moje(RP.zmen(p, m, { snimek: { id: 'k', cislo: 2, text: ' - Větší\nčíslo ' } }, 1000), p);
  m = RP.moje(RP.zmen(p, m, { snimek: { id: 'k', cislo: '5', text: 'Fotka' } }, 1100), p);
  assert.deepEqual(m.dily.k.snimky, { 2: { text: 'Větší číslo', kdy: 1000 }, 5: { text: 'Fotka', kdy: 1100 } });
  assert.throws(() => RP.zmen(p, m, { snimek: { id: 'k', cislo: 41, text: 'a' } }, 1), /Neplatné číslo/);
  assert.throws(() => RP.zmen(p, m, { snimek: { id: 'k', cislo: 1, text: 'x'.repeat(501) } }, 1), /500/);
  assert.throws(() => RP.zmen(p, m, { snimek: { id: 'zz', cislo: 1, text: 'a' } }, 1), /není/);
  m = RP.moje(RP.zmen(p, m, { snimek: { id: 'k', cislo: 5, text: '' } }, 1200), p);
  assert.deepEqual(Object.keys(m.dily.k.snimky), ['2']);
  m = RP.moje(RP.zmen(p, m, { poslatSnimky: 'k' }, 2000), p);
  assert.equal(m.dily.k.snimky['2'].odeslano, 2000);
  assert.throws(() => RP.zmen(p, m, { poslatSnimky: 'k' }, 2100), /Není co poslat/);
  // výstup: odesláno → hotovo po novějším vyřízení
  let v = RP.vystup({ plan: p, moje: m, snimky: { k: 3 }, zmenaSnimku: { k: 777 } }).dily[0];
  assert.deepEqual([v.snimku, v.snimkyZmena, v.poznamkySnimku[0].stav, v.snimkyNeodeslano, v.snimkyNevyrizeno, v.snimkyMoje], [3, 777, 'odeslano', 0, 1, undefined]);
  v = RP.vystup({ plan: p, moje: m, vyrizeno: { k: { 2: { kdy: new Date(3000).toISOString(), text: 'Hotovo, číslo je větší.' } } } }).dily[0];
  assert.deepEqual([v.poznamkySnimku[0].stav, v.poznamkySnimku[0].odpoved, v.snimkyNevyrizeno], ['hotovo', 'Hotovo, číslo je větší.', 0]);
  v = RP.vystup({ plan: p, moje: m, vyrizeno: { k: { 2: { kdy: new Date(1500).toISOString(), text: 'staré' } } } }).dily[0];
  assert.equal(v.poznamkySnimku[0].stav, 'odeslano', 'vyřízení starší než odeslání se nepočítá');
  // smazání poslední poznámky smaže i prázdný záznam dílu
  m = RP.moje(RP.zmen(p, m, { snimek: { id: 'k', cislo: 2, text: null } }, 4000), p);
  assert.equal(m.dily.k, undefined);
  // vlastní díl nese poznámky přímo v sobě
  let m2 = RP.moje(RP.zmen(p, RP.moje(null, p), { novy: { nazev: 'Můj karusel', format: 'karusel' } }, 5000), p);
  const id = m2.vlastni[0].id;
  m2 = RP.moje(RP.zmen(p, m2, { snimek: { id, cislo: 1, text: 'Jiné barvy' } }, 5100), p);
  assert.deepEqual(m2.vlastni[0].snimky, { 1: { text: 'Jiné barvy', kdy: 5100 } });
  assert.equal(RP.vystup({ plan: p, moje: m2 }).dily.find((x) => x.id === id).poznamkySnimku[0].text, 'Jiné barvy');
});

test('oprava dráhy klepnutím: projde přesně body, okolí dotáhne plynule, daleko se nic nemění', () => {
  const k = Array.from({ length: 51 }, (_, i) => ({ t: i / 2, x: 555 }));
  const r = RP.opravDrahu(k, [{ t: 11, x: 300 }, { t: 15.2, x: 820 }], 25, 1110);
  assert.deepEqual([11, 15.2].map((t) => RP.drahaVCase(r, t)), [300, 820]);
  assert.ok(Math.abs(RP.drahaVCase(r, 0) - 555) <= 3, 'daleko od opravy beze změny');
  assert.ok(r.every((b, i) => !i || b.t > r[i - 1].t), 'časy rostou');
  assert.ok(Math.max(...r.map((b, i) => (i ? Math.abs(b.x - r[i - 1].x) / (b.t - r[i - 1].t) : 0))) < 300, 'žádný skok');
  assert.ok(r.every((b) => b.x >= 0 && b.x <= 1110));
  assert.deepEqual(RP.opravDrahu([{ t: 0, x: 555 }], [{ t: 1, x: 100 }], 2, 1110).map((b) => b.t), [0, 0.5, 1, 1.5, 2], 'řídká dráha se zahustí');
  assert.deepEqual([RP.casyOpravy(10, 19), RP.casyOpravy(5.36, 17), RP.casyOpravy(0, 9)], [[11, 15, 18], [11, 15, 16.8], [1.5, 4.5, 7.5]]);
  assert.deepEqual(['2026-11-07', '2027-03-28'].map((datum) => RP.sirkaZaberu({ datum, sirka: 1920, vyska: 1080 })), [810, 608]);
});

console.log(`\n${n} testů prošlo`);
