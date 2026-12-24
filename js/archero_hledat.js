// Hledání na stránce Archero (13. 12. 2026): jedno místo pro hledání nad celou stránkou (Účet, Co teď, Poradna i celé
// odpovědi, Peníze, Kniha, Zdroje) a pro společné hledání Ctrl K (js/hledat.js). Bez diakritiky, všechna slova musí sedět.
// Cíl výsledku = { zalozka, otazka?, verze?, detail?, mod?, kus?, slova } – otevírá ho otevriVysledek() v js/archero.js.

import { esc } from './pomocne.js';
import { DATA } from './archero_data.js';
import { CIL } from './archero_cil_data.js';
import { STAGE } from './archero_stage.js';
import { FRONTY } from './archero_ukoly_data.js';

// znak po znaku, ať délka textu sedí a jde zvýraznit místo nálezu
export const norm = (s) => String(s == null ? '' : s).replace(/[^\x00-\x7f]/g, (z) => z.normalize('NFD').charAt(0)).toLowerCase();

// co Michal napíše česky, ale na stránce je to anglicky
const JINAK = { trojzubec: 'trident', tucnak: 'penguin', kapybara: 'capy', jednorozec: 'unicorn', medved: 'bear', zaba: 'frog', fenix: 'phoenix', liska: 'fox',
  hvezdy: '★', totemy: 'totem', dracak: 'dragon', legendarni: 'legendary', epicky: 'epic', mazlicek: 'mazlic', mazlicka: 'mazlic' };

const VYNECH = new Set(['o', 'z', 'd', 'obr', 'foto', 'id', 'ikona', 'odkaz', 'volne', 'ne', 'cislovat', 'url', 'znamka']);
/** Všechny texty bloku (tabulky, karty, seznamy); id skillů se převedou na názvy. */
function texty(b) {
  if (b == null || typeof b === 'boolean') return [];
  if (typeof b !== 'object') return [DATA.skilly[b] ? DATA.skilly[b][0] : String(b)];
  if (Array.isArray(b)) return b.flatMap(texty);
  return Object.entries(b).flatMap(([k, v]) => VYNECH.has(k) ? [] : texty(v));
}
const bezMd = (s) => String(s).replace(/[`*#>|]/g, ' ').replace(/\s+/g, ' ');

let rejstrik = null;
function zaznamy() {
  if (rejstrik) return rejstrik;
  const r = [];
  const pridej = (skupina, nazev, kusy, cil, obr) => { const text = kusy.join(' · '); r.push({ skupina, nazev, text, cil, obr, nn: norm(nazev), nt: norm(text) }); };
  CIL.systemy.forEach((s) => pridej('Cíl', s.n, [s.cil, s.ted, s.krok, s.chybi, s.nech, s.krmivo].filter(Boolean), { zalozka: 'cil' }, s.o));
  CIL.setri.forEach((k) => pridej('Cíl', k.n, [k.mam, k.az, k.proc, k.pojistka].filter(Boolean), { zalozka: 'cil' }, k.o));
  for (const o of DATA.poradna) pridej('Poradna', o.nazev, [o.otazka, o.kratce || ''].concat(texty(o.bloky), (o.obrazky || []).map((f) => f.popis)), { zalozka: 'poradna', otazka: o.id, verze: 'kratce' }, o.ikona);
  Object.entries(DATA.skilly).forEach(([id, s]) => pridej('Skilly', s[0], [s[2], s[3]], { zalozka: 'poradna', otazka: 'skilly', verze: 'kratce', detail: 'k:' + id }, 'sk_' + id));
  FRONTY.forEach((f) => {
    f.ukoly.forEach((u) => pridej('Co teď', u.co, [u.jak, u.kde, u.cena, u.zisk, u.az].filter(Boolean), { zalozka: 'ted', fronta: f.id }, u.o));
    f.nedelat.forEach((t) => pridej('Co teď', f.nazev + ': nedělat a hlídat', [t], { zalozka: 'ted', fronta: f.id }, f.o));
  });
  DATA.vybaveni.forEach((v, i) => pridej('Účet', v.nazev, [v.kratce].concat(texty(v.detail)), { zalozka: 'ucet', detail: 'v' + i }, v.obr));
  DATA.systemy.forEach((s, i) => pridej('Účet', s.nazev, [s.stav, s.tip].concat(texty(s.detail)), { zalozka: 'ucet', detail: 's' + i }, s.ikona));
  DATA.stav.cisla.forEach((x) => pridej('Účet', x[0], [x[1], x[2] || ''], { zalozka: 'ucet' }));
  DATA.kolekce.concat(DATA.zasoby).forEach((k) => pridej('Účet', k.nazev, [k.co], { zalozka: 'ucet' }, k.obr));
  DATA.nabidky.forEach((s) => s.polozky.forEach((n) => pridej('Peníze', n.nazev, [n.cena, n.kratce].concat(texty(n.detail)), { zalozka: 'penize', detail: n.id }, n.obr)));
  DATA.utraceni.otazky.forEach((o) => pridej('Peníze', o.otazka, texty(o.odpoved), { zalozka: 'penize' }));
  DATA.utraceni.varianty.forEach((v) => pridej('Peníze', v.nazev, texty(v.body), { zalozka: 'penize' }));
  DATA.kniha.forEach((k) => pridej('Kniha', k.nazev, [k.kratce].concat(texty(k.body)), { zalozka: 'kniha' }));
  DATA.zdroje.forEach((s) => s.polozky.forEach((z) => pridej('Zdroje', z.nazev, [z.co || ''], { zalozka: 'zdroje' })));
  rejstrik = r;
  return r;
}

let plneRejstrik = null;
function plneZaznamy(PLNE) {
  if (plneRejstrik || !PLNE) return plneRejstrik || [];
  plneRejstrik = DATA.poradna.filter((o) => o.plna).flatMap((o) => (Array.isArray(o.plna) ? o.plna : [o.id]).filter((k) => PLNE[k]).map((k) => {
    const text = bezMd(PLNE[k]);
    return { skupina: 'Celé odpovědi', nazev: o.nazev, text, nn: norm(o.nazev), nt: norm(text), cil: { zalozka: 'poradna', otazka: o.id, verze: 'plne' }, obr: o.ikona };
  }));
  return plneRejstrik;
}

const REZIM = { n: 'N', normal: 'N', h: 'H', hero: 'H', i: 'I', inferno: 'I' };
const JMENO = { N: 'Normal', H: 'Hero', I: 'Inferno' };
/** „H62“, „inferno 13“ → řádek z přehledu kapitol. */
function kapitola(q) {
  const m = /^(normal|hero|inferno|[nhi])\s*-?\s*(\d{1,3})$/.exec(norm(q).trim());
  if (!m) return [];
  const mod = REZIM[m[1]]; const k = STAGE[mod].find((r) => r[0] === Number(m[2]));
  if (!k) return [];
  return [{ skupina: 'Kapitola', nazev: JMENO[mod] + ' ' + k[0], ukazka: esc(k[1] + ' místností' + (k[6] ? ' · XP ' + k[6] + ' tis. · peří ' + k[7] + ' · Crystal Sand ' + k[8] : '')),
    cil: { zalozka: 'poradna', otazka: 'stage', verze: 'kratce', mod, radek: mod + k[0] }, obr: 'st_' + k[3][0] }];
}

/** Úryvek kolem nálezu se zvýrazněnými slovy (už jako bezpečné HTML). */
function ukazka(z, slova) {
  let i = slova.map((s) => z.nt.indexOf(s)).filter((x) => x >= 0).sort((a, b) => a - b)[0];
  if (i === undefined) i = 0;
  let od = Math.max(0, i - 45); if (od) { const m = z.text.indexOf(' ', od); if (m >= 0 && m < i) od = m + 1; }
  const usek = z.text.slice(od, od + 150); const nu = z.nt.slice(od, od + 150);
  const zn = new Array(usek.length).fill(false);
  slova.forEach((s) => { for (let p = nu.indexOf(s); p >= 0; p = nu.indexOf(s, p + s.length)) zn.fill(true, p, p + s.length); });
  let h = od ? '…' : ''; let a = 0;
  while (a < usek.length) { let b = a; while (b < usek.length && zn[b] === zn[a]) b++; const kus = esc(usek.slice(a, b)); h += zn[a] ? '<mark>' + kus + '</mark>' : kus; a = b; }
  return h + (od + 150 < z.text.length ? '…' : '');
}

function najdi(slova, PLNE) {
  const zacatekSlova = (t, s) => { const i = t.indexOf(s); return i >= 0 && (i === 0 || !/[a-z0-9]/.test(t[i - 1])); };
  return zaznamy().concat(plneZaznamy(PLNE)).map((z) => {
    if (!slova.every((s) => z.nn.includes(s) || z.nt.includes(s))) return null;
    const body = slova.reduce((b, s) => b + (zacatekSlova(z.nn, s) ? 10 : z.nn.includes(s) ? 6 : 0) + (zacatekSlova(z.nt, s) ? 2 : 1), 0) - (z.skupina === 'Celé odpovědi' ? 3 : 0);
    return { z, body };
  }).filter(Boolean).sort((a, b) => b.body - a.body);
}

/** Výsledky seřazené podle shody: [{ skupina, nazev, ukazka (HTML), cil, obr }]. PLNE = celé odpovědi, když už jsou načtené. */
export function hledejArchero(dotaz, PLNE) {
  const puvodni = norm(dotaz).split(/[\s,;„“"()]+/).filter((s) => s.length > 1 || /\d/.test(s)); // jednopísmenné předložky nic nezúží
  if (!puvodni.length) return [];
  let slova = puvodni.map((s) => JINAK[s] || s); let nalezy = najdi(slova, PLNE);
  if (!nalezy.length) { slova = puvodni.map((s) => JINAK[s] || (s.length > 5 ? s.slice(0, -2) : s.length > 4 ? s.slice(0, -1) : s)); nalezy = najdi(slova, PLNE); } // jiná koncovka
  return kapitola(dotaz).concat(nalezy.map(({ z }) => ({ skupina: z.skupina, nazev: z.nazev, ukazka: ukazka(z, slova), obr: z.obr, cil: Object.assign({ slova }, z.cil) })));
}
