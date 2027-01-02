// Studio – co se chystá: z plánu motoru (studioPlan), položek Studia a fronty v zařízení složí čtyři krátké seznamy. Čisté funkce
// bez DOM (test testy/test_studio.mjs). Co už vyšlo, sem nepatří.

export const DRUHY = { reel: 'Reel', karusel: 'Karusel', prispevek: 'Příspěvek', pribeh: 'Příběh', plakat: 'Plakát' };
export const KAM = { prispevek: 'Příspěvek', oboje: 'Příspěvek + příběh', pribeh: 'Jen příběh' };
export const PRIBEH_MAX_S = 60; // delší video Instagram do příběhu nevezme (motor IG_PRIBEH_VIDEO_S)
const BEZI = /^(ceka|nahrava|zverejnuji)$/;

export const jeKarusel = (d) => d.format === 'karusel' && !d.reel;
/** Je co vydat: hotové video, nebo aspoň dva snímky. */
export const maMedia = (d) => !!d.reel || (d.format === 'karusel' && d.snimku > 1);
/** Termín dílu v milisekundách, 0 = žádný. */
export const terminDilu = (d) => (d.termin ? Date.parse(d.termin + 'T' + (d.cas || '17:00')) || 0 : 0);
/** Plán vydání dílu: naplánovaný reel, nebo položka Studia (karusel, návrh ke schválení). */
export const vydaniDilu = (d) => d.ig || d.studio || null;

export const delka = (s) => Math.floor(s / 60) + ':' + ('0' + Math.round(s % 60)).slice(-2);
/** Co bude s příběhem u delšího reelu ('' = vejde se). */
export function pribehReelu(d) {
  if (!d.reel || !(d.delka > PRIBEH_MAX_S + 0.5)) return '';
  return d.pribehDelka ? 'Do příběhu půjde krátká ukázka (' + delka(d.pribehDelka) + ').' : 'Reel má ' + delka(d.delka) + ' a příběh unese nejvýš 1:00, vyjde proto jen příspěvek.';
}

/**
 * → { cekaNaTebe, vyjde, pripravene, vyroba }, každý řádek { klic, typ: 'dil' | 'jine' | 'polozka' | 'fronta', id, nazev, nahled, druh,
 *     stav: 'signal' | 'navrh' | 'chyba' | 'plan' | 'bezi' | 'pripraveno' | 'vyroba', kdy, kam?, ucty?, kdo?, chyba? }.
 */
export function chystaSe(plan, polozky, fronta, michal, ted) {
  const v = { cekaNaTebe: [], vyjde: [], pripravene: [], vyroba: [] }, sDilem = {};
  /** Podle stavu plánu vydání: návrh schvaluje jen Michal, ostatním jen čeká. false = vydání naplánované není. */
  const zarad = (r, p) => {
    if (!p || !p.stav || p.stav === 'hotovo') return false;
    Object.assign(r, { kdy: p.kdy || 0, kam: p.kam, ucty: (p.oznacit || []).length, kdo: p.kdo || r.kdo || '' });
    if (p.stav === 'navrh') { r.stav = 'navrh'; (michal ? v.cekaNaTebe : v.vyjde).push(r); return true; }
    if (p.stav === 'chyba') { r.stav = 'chyba'; r.chyba = p.chyba || ''; v.cekaNaTebe.push(r); return true; }
    if (!BEZI.test(p.stav)) return false;
    r.stav = p.stav === 'ceka' ? 'plan' : 'bezi'; v.vyjde.push(r);
    return true;
  };
  ((plan && plan.dily) || []).forEach((d) => {
    const r = { klic: 'dil:' + d.id, typ: 'dil', id: d.id, nazev: d.nazev, nahled: d.nahled || '', druh: jeKarusel(d) ? 'karusel' : 'reel', kdy: terminDilu(d) };
    if (d.studio) sDilem[d.studio.id] = true;
    if (zarad(r, vydaniDilu(d))) return;
    r.stav = maMedia(d) ? 'pripraveno' : 'vyroba';
    (maMedia(d) ? v.pripravene : v.vyroba).push(r);
  });
  ((plan && plan.jine) || []).forEach((x) => zarad({ klic: x.typ + ':' + x.id, typ: 'jine', id: x.id, nazev: x.nazev, nahled: x.nahled || '', druh: x.druh || x.typ, kdo: x.kdo || '', kde: x.typ }, x));
  (polozky || []).filter((p) => !sDilem[p.id]).forEach((p) => zarad({ klic: 'polozka:' + p.id, typ: 'polozka', id: p.id, nazev: p.nazev, nahled: p.nahled || '', druh: p.druh, kdo: p.kdo || '' },
    Object.assign({ stav: 'navrh', kam: p.kam, oznacit: p.oznacit }, p.plan)));
  (fronta || []).forEach((x) => v.cekaNaTebe.push({ klic: 'fronta:' + x.id, typ: 'fronta', id: x.id, nazev: x.data.nazev, nahled: x.data.nahled, druh: x.data.druh, stav: 'signal', kdy: x.data.kdy > ted ? x.data.kdy : 0,
    kam: x.data.druh === 'pribeh' ? 'pribeh' : x.data.pribeh ? 'oboje' : 'prispevek', ucty: (x.data.oznacit || []).length }));
  const podleCasu = (a, b) => (a.kdy || Infinity) - (b.kdy || Infinity) || String(a.nazev).localeCompare(String(b.nazev), 'cs'), poradi = ['signal', 'navrh', 'chyba'];
  v.cekaNaTebe.sort((a, b) => poradi.indexOf(a.stav) - poradi.indexOf(b.stav) || podleCasu(a, b));
  [v.vyjde, v.pripravene, v.vyroba].forEach((l) => l.sort(podleCasu));
  return v;
}

const den = (t) => new Date(t).toDateString();
/** Co jiného vychází ve stejný den (jeden příspěvek denně; samotné příběhy nevadí): název, nebo ''. */
export function kolizeDne(chysta, klic, kdy) {
  const x = chysta.vyjde.find((r) => r.klic !== klic && r.kdy && r.kam !== 'pribeh' && den(r.kdy) === den(kdy));
  return x ? x.nazev : '';
}

/** Předvyplněný čas vydání: termín dílu, dokud nezačal; jinak zítra v 17:00. */
export function vychoziCas(d, ted) {
  const t = terminDilu(d);
  if (t > ted) return t;
  const z = new Date(ted); z.setDate(z.getDate() + 1); z.setHours(17, 0, 0, 0);
  return z.getTime();
}
/** Hodnota pro <input type="datetime-local"> v místním čase. */
export const doPole = (t) => new Date(t - new Date(t).getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
