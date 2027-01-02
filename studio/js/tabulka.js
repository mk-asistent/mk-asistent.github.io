// Studio – tabulka soutěže do šablon (čisté funkce bez prohlížeče, test testy/test_studio.mjs): řádky z fotbal.cz →
// zkrácené názvy, náš řádek, výřez kolem nás a jedna věta pod tabulku. Kreslí ji vrstva `tabulka` v kresli.js.

import { nazevSoupere, kratkaSoutez, TYMY } from './udaje.js';

const PORADI = ['', 'první', 'druhé', 'třetí', 'čtvrté', 'páté', 'šesté', 'sedmé', 'osmé', 'deváté', 'desáté', 'jedenácté', 'dvanácté', 'třinácté', 'čtrnácté', 'patnácté', 'šestnácté', 'sedmnácté', 'osmnácté'];
const PRED = (i) => (PORADI[i] || '').replace(/é$/, 'ým').replace(/í$/, 'ím'); // před druhým, před třetím
const bodu = (n) => (n === 1 ? 'bod' : n + (n > 1 && n < 5 ? ' body' : ' bodů'));
const cislo = (x) => (x === '' || x === null || x === undefined || !Number.isFinite(Number(x)) ? null : Number(x));

/** „5. liga starší dorost JmKFS (C)“ → „5. liga“, jiná soutěž zůstane celá */
const liga = (s) => { const k = kratkaSoutez(s).replace(/\s*JmKFS\b/, ''), m = /^\d+\. liga/.exec(k); return m ? m[0] : k; };
/** „FK Hodonín "B"“ → „Hodonín B“, „TJ Sokol Hroznová Lhota“ → „Hroznová Lhota“, „FK Agro Vnorovy“ → „Vnorovy“ */
export const kratkyKlub = (nazev) => nazevSoupere(String(nazev || '').replace(/\s+/g, ' ').trim());

/**
 * Řádky tabulky z fotbal.cz [{ poradi, klub, z, skore, body }] → { tym, nazevTymu, soutez, radky: [{ poradi, klub, z, skore, body, my? }], kdy }.
 * Náš řádek je ten s Vnorovy; když jsou v soutěži oba naše týmy, rozhodne B na konci názvu. Chybějící hodnota je null.
 */
export function pripravTabulku(radky, tym, o) {
  const l = (Array.isArray(radky) ? radky : []).filter((r) => r && r.klub), nase = l.filter((r) => /vnorov/i.test(r.klub));
  const jeB = (r) => /\bB$/.test(kratkyKlub(r.klub)), my = nase.find((r) => jeB(r) === (tym === 'B')) || nase[0];
  return {
    tym: tym || '', nazevTymu: (o && o.nazevTymu) || TYMY[tym] || tym || '', soutez: liga(o && o.soutez), kdy: (o && o.kdy) || '',
    radky: l.map((r, i) => Object.assign({ poradi: cislo(r.poradi) || i + 1, klub: kratkyKlub(r.klub), z: cislo(r.z), skore: /\d+\s*:\s*\d+/.test(r.skore || '') ? String(r.skore).replace(/\s/g, '') : '', body: cislo(r.body) }, r === my ? { my: true } : null))
  };
}

const kdeJsme = (t) => t.radky.findIndex((r) => r.my);

/** n řádků s námi uprostřed, na kraji tabulky se výřez posune dovnitř. */
export function radkyKolem(t, n) {
  const i = Math.max(0, kdeJsme(t)), od = Math.max(0, Math.min(i - Math.floor(n / 2), t.radky.length - n));
  return t.radky.slice(od, od + n);
}

/** Jedna ověřená věta pod tabulku, nikdy ne hodnocení: odstup od vyššího místa, náskok, dole v tabulce jen body a skóre. */
export function vetaTabulky(t) {
  const l = t.radky, i = kdeJsme(t), my = l[i];
  if (!my || my.body === null) return '';
  const rozdil = (r) => (r && r.body !== null ? r.body - my.body : null), nad = rozdil(l[i - 1]), pod = rozdil(l[i + 1]);
  const jen = velke(my.body === 1 ? '1 bod' : bodu(my.body)) + (my.skore ? ', skóre ' + my.skore : '') + '.';
  if (i === 0) return pod === null ? jen : pod ? 'Vedeme tabulku o ' + bodu(-pod) + '.' : 'Vedeme tabulku, stejně bodů má i druhý tým.';
  if (i >= l.length - Math.max(2, Math.round(l.length / 5)) || nad === null || nad < 0) return jen;
  if (nad > 0 && nad <= 6) return 'Na ' + PORADI[i] + ' místo ztrácíme ' + bodu(nad) + '.';
  if (nad > 6) return pod ? 'Před ' + PRED(i + 2) + ' místem máme ' + bodu(-pod) + ' k dobru.' : jen;
  // stejně bodů jako místo nad námi: kolik chybí na nejbližší vyšší, které má víc
  let j = i - 1;
  while (j >= 0 && rozdil(l[j]) === 0) j--;
  const vic = j >= 0 ? rozdil(l[j]) : null, stejne = 'Stejně bodů jako ' + PORADI[i] + ' místo';
  return stejne + (vic > 0 && vic <= 6 ? ', na ' + PORADI[j + 1] + ' ztrácíme ' + bodu(vic) : '') + '.';
}
const velke = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/** Hodnoty pro šablony tabulky: sama tabulka, nadpis, řádek pod ním a věta (`text`). „Po 13 zápasech“ jen když je mají všichni. */
export function hodnotyTabulky(t) {
  const z = t.radky.length ? t.radky[0].z : null, stejne = z && t.radky.every((r) => r.z === z);
  return { tabulka: t, nadpis: 'TABULKA', datum: [t.nazevTymu, t.soutez, stejne ? 'po ' + z + (z === 1 ? ' zápase' : ' zápasech') : ''].filter(Boolean).join(' · '), text: vetaTabulky(t) };
}

/** Vymyšlená tabulka do náhledů šablon, dokud skutečná není. */
export const ukazkovaTabulka = () => pripravTabulku(['Horní Ves', 'Dolní Lhota', 'FK Agro Vnorovy', 'Nová Hora', 'Lipnice', 'Záhoří', 'Podlesí', 'Stará Říčka', 'Lužany', 'Kamenec'].map((klub, i) => (
  { poradi: i + 1, klub, z: 13, skore: (38 - 3 * i) + ':' + (12 + 2 * i), body: 31 - 3 * i })), 'A', { soutez: '6. liga' });
