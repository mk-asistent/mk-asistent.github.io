// Archero – je celá stránka ze stejného dne jako stav účtu? Spuštění: node testy/test_archero_aktualnost.mjs
// Michal 25. 12. 2026: „v asistentovi nemám aktualizované draky … proč to neděláš automaticky?“ Čísla byla nová, ale snímky,
// jejich popisky a celé odpovědi notebooku zůstaly staré. Po každém novém videu: nejdřív DATA.stav.kdy, pak opravovat,
// dokud tenhle test neprojde.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DATA } from '../js/archero_data.js';
import * as UKOLY from '../js/archero_ukoly_data.js';
import * as CIL from '../js/archero_cil_data.js';
import * as S from '../js/archero_stranky.js';
import { hledejArchero } from '../js/archero_hledat.js';

const KOREN = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const vysl = [];
const ok = (p, t) => vysl.push((p ? 'ok   ' : 'CHYBA ') + t);

const [, d, m, r] = /(\d+)\. (\d+)\. (\d{4})/.exec(DATA.stav.kdy) || [];
const den = r && r + '-' + m.padStart(2, '0') + '-' + d.padStart(2, '0');
ok(den, 'den stavu účtu: ' + den);

// všechny texty a názvy obrázků i s cestou, kde jsou
const texty = []; const obrazky = new Map();
(function projdi(x, kde) {
  if (typeof x === 'string') {
    texty.push([kde, x]);
    if (/^[a-z]+_\w+$/i.test(x) && fs.existsSync(path.join(KOREN, 'archero', x + '.jpg'))) obrazky.set(x, (obrazky.get(x) || []).concat(kde));
  } else if (x && typeof x === 'object' && x !== DATA.snimky && x !== DATA.snimkyVyjimky) {
    for (const k in x) projdi(x[k], kde + '.' + (x[k] && x[k].id ? x[k].id : k));
  }
})({ DATA, UKOLY, CIL }, '');

// 1) snímek účtu je z posledního videa, nebo má napsaný důvod, proč ne
const jeUcet = (n) => /^(s_|i_kolaz|k_kolaz|es_sipky|postava_)/.test(n);
for (const [n, kde] of obrazky) {
  if (!jeUcet(n)) continue;
  if (DATA.snimkyVyjimky[n]) continue;
  if (DATA.snimky[n] !== den) ok(false, 'snímek ' + n + ' je z ' + (DATA.snimky[n] || '?') + ', stav účtu z ' + den + ' (' + kde[0] + ')');
}
ok(true, 'snímků účtu: ' + [...obrazky.keys()].filter(jeUcet).length);
for (const n of Object.keys({ ...DATA.snimky, ...DATA.snimkyVyjimky })) ok(n === 'hrdina' ? DATA.snimky[n] === den : obrazky.has(n), 'snímek ' + n + ' se používá a soubor existuje');

// 2) žádné omluvy za starý obsah: starý snímek se vymění, neplatná rada se smaže
const OMLUVY = /starší snímek|snímek je starší|(dřív|včera) jsem|jsem (ti )?(radil|psal)|^Oprava:|celá odpověď je z/i;
for (const [kde, t] of texty) if (OMLUVY.test(t)) ok(false, 'zastaralý text ' + kde + ': ' + t.slice(0, 110));

// 3) každá stránka se dá celá přečíst na jednom místě: má oddíly, trvalá id se neopakují, vložený oddíl existuje (a nevkládá se do kruhu)
const stranky = S.vsechnyStranky(), dojdi = (c, kde) => {
  if (/^tab:/.test(c)) return ok(['dnes', 'postava', 'farma', 'zasoby'].includes(c.slice(4)), 'odkaz na záložku ' + c + ' (' + kde + ')');
  const { id, oddil } = S.rozlozCil(c), p = S.stranka(id);
  if (!p) return ok(false, 'odkaz na neexistující stránku ' + c + ' (' + kde + ')');
  if (oddil && !S.oddil(p, oddil)) ok(false, 'odkaz na neexistující oddíl ' + c + ' (' + kde + ')');
};
for (const p of stranky) {
  const ids = new Set(), bez = [];
  ok(S.oddily(p).length, 'stránka ' + p.id + ' má oddíly');
  for (const o of S.oddily(p)) {
    if (ids.has(o.id)) ok(false, 'dvakrát stejný oddíl ' + p.id + '/' + o.id); ids.add(o.id);
    if (o.chybi) ok(false, 'vložený oddíl neexistuje: ' + p.id + ' ← ' + o.vloz);
    if (!o.n || !(o.bloky || []).length) ok(false, 'prázdný oddíl ' + p.id + '/' + o.id);
    if (o.podrobne && !o.s) bez.push(o.id);
    if (o.adresaZNazvu) ok(false, 'oddíl bez pevného id (přejmenování by rozbilo odkaz): ' + p.id + '/' + o.id);
  }
  ok(!bez.length, 'stránka ' + p.id + ': podrobné oddíly mají stručný výtah' + (bez.length ? ', chybí ' + bez : ''));
  p.souvisi.forEach(([c]) => dojdi(c, p.id));
  (function jdi(x) { if (!x || typeof x !== 'object') return; if (x.kam) dojdi(x.kam, p.id); if (x.stranky) x.stranky.forEach((c) => dojdi(c, p.id)); for (const k in x) { if (['o', 'obr', 'foto', 'ikona'].includes(k) && typeof x[k] === 'string' && !fs.existsSync(path.join(KOREN, 'archero', x[k] + '.jpg'))) ok(false, 'obrázek ' + x[k] + ' (' + p.id + ')'); jdi(x[k]); } })(p.bloky);
  ok(fs.existsSync(path.join(KOREN, 'archero', p.ikona + '.jpg')), 'stránka ' + p.id + ' má ikonu ' + p.ikona);
}

// 4) akce, která skončila před stavem účtu, na stránku nepatří
for (const a of DATA.akce) if (a.do && a.do < den) ok(false, 'skončená akce ' + a.n + ' (' + a.do + ')');

// 5) draci: co je splněné, nesmí být nikde jako cíl (level nebo kvalita, kterou už mají)
const KVALITA = ['Epic', 'Perfect Epic', 'Legendary', 'Ancient Legendary', 'Mythic'];
for (const [jmeno, s] of Object.entries(DATA.draci)) {
  for (const [kde, t] of texty) {
    for (const x of t.matchAll(new RegExp(jmeno + ' (?:na|zvednout na|povýšit na) (?:(Ancient Legendary|Perfect Epic|Legendary|Epic|Mythic)|Lv\\.?\\s?(\\d+))', 'g'))) {
      const splneno = x[1] ? KVALITA.indexOf(x[1]) <= KVALITA.indexOf(s.kvalita) : Number(x[2]) <= s.level + 1;
      if (splneno) ok(false, 'splněný nebo zbytečný cíl draka ' + kde + ': ' + t.slice(0, 110));
    }
  }
}
const radek = CIL.CIL.systemy.find((x) => x.id === 'draci');
ok(Object.keys(DATA.draci).every((j) => radek.ted.includes(j) && radek.ted.includes(String(DATA.draci[j].level))), 'přehled postavy má stejné draky jako DATA.draci: ' + radek.ted);

// 6) nic není ztracené: na každou kartu se dá dojít a má krátkou odpověď, každý úkol, systém a slot vede na existující stránku
const SKUPINY = ['Postava', 'Výbava', 'Jak hrát', 'Bossové', 'Farmení', 'Nákupy', 'Slovníky'];
for (const o of DATA.poradna) {
  ok(SKUPINY.includes(o.skupina), 'karta ' + o.id + ' má platnou skupinu: ' + o.skupina);
  ok(o.kratce && o.kratce.length <= 220, 'karta ' + o.id + ' má krátkou odpověď (' + (o.kratce || '').length + ' znaků)');
}
CIL.CIL.systemy.forEach((s) => dojdi(s.karta, 'systém ' + s.id));
Object.keys(CIL.CIL.postava.sloty).forEach((s) => ok(S.strankaSlotu(s), 'slot ' + s + ' má stránku'));
UKOLY.FRONTY.forEach((f) => { dojdi(f.otazka, 'fronta ' + f.id); f.ukoly.forEach((u) => [].concat(u.stranka || u.otazka || []).forEach((c) => dojdi(c, 'úkol ' + u.id))); });
DATA.akce.forEach((a) => a.otazka && dojdi(a.otazka, 'akce ' + a.n));
// 7) hledání: název stránky otevře tu stránku, skloněné a české slovo taky, „trident barva“ rovnou oddíl
const prvni = (q) => { const v = hledejArchero(q)[0]; return v ? v.cil.stranka : ''; };
ok(!stranky.filter((p) => prvni(p.nazev) !== p.id).length, 'hledání: každá stránka je první na svůj název, kromě: ' + stranky.filter((p) => prvni(p.nazev) !== p.id).map((p) => p.nazev));
Object.entries({ Tridentu: 'trident', 'Athény': 'athena', 'trojzubec': 'trident', 'trident barva': 'trident/barvy', 'trident dýky': 'trident/dyky', 'trident boss': 'trident/bossove-postup', 'trident skilly': 'trident/skilly', shadex: 'draci', 'deštník': 'boss-giant-umbrella', Warbraceru: 'warbracer', pavouk: 'boss-savage-spider', houba: 'boss-giant-mushroom' })
  .forEach(([q, c]) => ok(prvni(q) === c, 'hledání „' + q + '“ → ' + c + ', teď ' + prvni(q)));
const vsechnyUkoly = UKOLY.FRONTY.flatMap((f) => f.ukoly);
ok(new Set(vsechnyUkoly.map((u) => u.id)).size === vsechnyUkoly.length, 'id úkolů se neopakují: ' + vsechnyUkoly.length);
for (const u of vsechnyUkoly) for (const p of u.po || []) ok(vsechnyUkoly.some((x) => x.id === p), 'úkol ' + u.id + ' čeká na existující úkol ' + p);

console.log(vysl.filter((x) => !x.startsWith('ok')).join('\n') || 'vše z ' + den);
console.log(vysl.filter((x) => x.startsWith('ok')).length + ' ok, ' + vysl.filter((x) => !x.startsWith('ok')).length + ' chyb');
process.exit(vysl.some((x) => !x.startsWith('ok')) ? 1 : 0);
