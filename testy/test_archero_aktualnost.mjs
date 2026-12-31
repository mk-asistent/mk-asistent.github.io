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
import { PLNE } from '../js/archero_poradna_plne.js';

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

// 3) celá odpověď notebooku jen z posledního stavu účtu a žádná navíc
const pouzite = DATA.poradna.flatMap((o) => (o.plna ? [].concat(o.plna === true ? o.id : o.plna).map((k) => [o, k]) : []));
for (const [o, k] of pouzite) {
  ok(PLNE[k], 'celá odpověď ' + o.id + ' → ' + k + ' existuje');
  ok(o.plnaDen === den, 'celá odpověď ' + o.id + ' je z ' + o.plnaDen + ', stav účtu z ' + den);
}
for (const k of Object.keys(PLNE)) ok(pouzite.some(([, x]) => x === k), 'celá odpověď ' + k + ' patří k nějaké kartě');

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

// 6) nic není ztracené: každá karta má kudy na ni přijít, každý odkaz vede na existující kartu nebo záložku
const karty = new Set(DATA.poradna.map((o) => o.id));
const ZALOZKY = ['dnes', 'postava', 'farma', 'zasoby'], SEKCE = ['kniha', 'zdroje'], SKUPINY = ['Postava', 'Jak hrát', 'Farmení', 'Nákupy', 'Slovníky'];
const vede = new Set();
const cil = (id, kde) => {
  if (id.startsWith('tab:')) return ok(ZALOZKY.includes(id.slice(4)), 'odkaz na záložku ' + id + ' (' + kde + ')');
  if (id.startsWith('sekce:')) return ok(SEKCE.includes(id.slice(6)), 'odkaz na sekci ' + id + ' (' + kde + ')');
  if (!karty.has(id)) return ok(false, 'odkaz na zrušenou kartu ' + id + ' (' + kde + ')');
  if (!kde.includes(id)) vede.add(id);
};
(function odkazy(x, kde) {
  if (!x || typeof x !== 'object') return;
  for (const k in x) {
    const tady = kde + '.' + (x[k] && x[k].id ? x[k].id : k);
    if (k === 'odkaz' && Array.isArray(x[k])) x[k].forEach(([id]) => cil(id, kde));
    else if ((k === 'otazka' || k === 'karta') && typeof x[k] === 'string' && !kde.startsWith('.DATA.poradna')) cil(x[k], kde);
    else odkazy(x[k], tady);
  }
})({ DATA, UKOLY, CIL }, '');
for (const o of DATA.poradna) {
  ok(SKUPINY.includes(o.skupina), 'karta ' + o.id + ' má platnou skupinu: ' + o.skupina);
  ok(o.skupina !== 'Postava' || CIL.CIL.systemy.some((s) => s.karta === o.id) || vede.has(o.id), 'na kartu ' + o.id + ' vede dlaždice nebo odkaz');
  ok(o.kratce && o.kratce.length <= 220, 'karta ' + o.id + ' má krátkou odpověď (' + (o.kratce || '').length + ' znaků)');
}
const vsechnyUkoly = UKOLY.FRONTY.flatMap((f) => f.ukoly);
ok(new Set(vsechnyUkoly.map((u) => u.id)).size === vsechnyUkoly.length, 'id úkolů se neopakují: ' + vsechnyUkoly.length);
for (const u of vsechnyUkoly) for (const p of u.po || []) ok(vsechnyUkoly.some((x) => x.id === p), 'úkol ' + u.id + ' čeká na existující úkol ' + p);

console.log(vysl.filter((x) => !x.startsWith('ok')).join('\n') || 'vše z ' + den);
console.log(vysl.filter((x) => x.startsWith('ok')).length + ' ok, ' + vysl.filter((x) => !x.startsWith('ok')).length + ' chyb');
process.exit(vysl.some((x) => !x.startsWith('ok')) ? 1 : 0);
