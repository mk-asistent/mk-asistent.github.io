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

// 4) nabídky, které skončily před stavem účtu, na stránku nepatří
for (const s of DATA.nabidky) for (const n of s.polozky) if (n.konec && n.konec < den) ok(false, 'skončená nabídka ' + n.id + ' (' + n.konec + ')');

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
const nasazeni = Object.keys(DATA.draci);
const radek = DATA.systemy.find((x) => x.otazka === 'draci');
ok(nasazeni.every((j) => radek.stav.includes(j + ' ' + DATA.draci[j].level)), 'přehled účtu má stejné draky jako DATA.draci: ' + radek.stav);

console.log(vysl.filter((x) => !x.startsWith('ok')).join('\n') || 'vše z ' + den);
console.log(vysl.filter((x) => x.startsWith('ok')).length + ' ok, ' + vysl.filter((x) => !x.startsWith('ok')).length + ' chyb');
process.exit(vysl.some((x) => !x.startsWith('ok')) ? 1 : 0);
