// Studio – co se chystá: z plánu motoru (studioPlan), položek Studia a fronty v zařízení složí krátké seznamy. Čisté funkce
// bez DOM (test testy/test_studio.mjs). Co už vyšlo, sem nepatří.

import { tvar } from '../../js/pomocne.js';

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
  return d.pribehDelka ? 'Do příběhu půjde krátká ukázka (' + delka(d.pribehDelka) + ').' : 'Reel má ' + delka(d.delka) + ' a příběh unese nejvýš 1:00, jde proto jen jako příspěvek.';
}
/** Jde díl i do příběhu? Delší reel jen s krátkou ukázkou. */
export const jdeDoPribehu = (d) => !d.reel || !(d.delka > PRIBEH_MAX_S + 0.5) || !!d.pribehDelka;
const POZDE = 20 * 6e4; // spouštěč motoru chodí po 10 minutách
/**
 * Co se s věcí děje, po řádcích: uložená · kdy vyjde · příspěvek a příběh zvlášť · co Instagram odmítl. `p` = průběh z motoru (+ oznacit,
 * spoluautori), `kdy(t)` napíše čas. `pribehZnovu` = průběh druhého pokusu o příběh ({} = nevíme).
 * Vrací [{ st: 'ok' | 'ceka' | 'bezi' | 'pozor' | 'info', text }]; návrh a chyba mají vlastní hlášku.
 */
export function kontrolaVydani(p, kam, ted, kdy) {
  const l = [], k = p.kroky || {}, obe = kam === 'oboje', pribeh = kam === 'pribeh', co = pribeh ? 'Příběh' : 'Příspěvek', dej = (st, text) => l.push({ st, text }), jmena = (x) => x.map((u) => '@' + u).join(', '), v = p.vynechano || {}, n = (obe || pribeh) && p.pribehu > 1 ? p.pribehu : 0; // n = kolik příběhů jde za sebou (0 = jen jeden)
  if (p.stav === 'ceka') {
    dej('ok', 'Uloženo. Studio můžeš zavřít, vyjde to samo.');
    if (p.kdy < ted - POZDE) dej('pozor', co + ' měl vyjít ' + kdy(p.kdy) + ' a zatím nevyšel.');
    else dej('ceka', co + (p.kdy > ted ? ' vyjde ' + kdy(p.kdy) + ', nejpozději o pár minut později.' : ' vyjde během pár minut.') + (n ? (obe ? ' Hned po něm ' + n + ' ' + tvar(n, 'příběh', 'příběhy', 'příběhů') + ' za sebou.' : ' Bude jich ' + n + ' za sebou.') : obe ? ' Příběh hned po něm.' : ''));
  } else if (p.stav === 'nahrava' || p.stav === 'zverejnuji') {
    if (k.pribeh && obe) dej('ok', 'Příspěvek vyšel.');
    dej('bezi', k.pribeh && obe ? (n ? 'Příběhy se právě zveřejňují.' : 'Příběh se právě zveřejňuje.') : p.stav === 'nahrava' ? 'Instagram to zpracovává, pak to vyjde samo.' : co + ' se právě zveřejňuje.');
    if (p.vypadek) dej('pozor', 'Instagram teď neodpovídá, za chvíli se to zkusí znovu.');
  } else if (p.stav === 'hotovo') {
    const t = p.zverejneno || p.kdy || 0, cas = (x) => (x ? ' ' + kdy(x) : ''), znovu = p.pribehZnovu, podrobne = !!p.kroky, spolu = p.spoluautori || []; // u starších věcí motor průběh maže, zbude jen čas vydání
    if (!pribeh) dej('ok', 'Příspěvek vyšel' + cas(obe ? k.zverejnuji || t : t) + '.');
    if (obe || pribeh) {
      if (znovu && n) { // z víc příběhů šly znovu jen ty, které nevyšly
        const co = p.pribehuVenku ? 'Zbylé příběhy' : 'Příběhy';
        if (znovu.stav === 'chyba' || znovu.pribehChyba) dej('pozor', 'Ani napodruhé nevyšly všechny příběhy.');
        else dej(znovu.stav === 'hotovo' ? 'ok' : 'ceka', znovu.stav === 'hotovo' ? co + ' vyšly až napodruhé' + cas(znovu.zverejneno) + '.' : co + ' šly ven znovu jako samostatná věc.');
      } else if (znovu) dej(znovu.stav === 'hotovo' ? 'ok' : znovu.stav === 'chyba' ? 'pozor' : 'ceka', znovu.stav === 'hotovo' ? 'Příběh vyšel až napodruhé' + cas(znovu.zverejneno) + '.' : znovu.stav === 'chyba' ? 'Příběh nevyšel ani napodruhé.' : 'Příběh šel ven znovu jako samostatná věc.');
      else if (p.pribehChyba) dej('pozor', /^Vyšl[ao] jen/.test(p.pribehChyba) ? p.pribehChyba : (n ? 'Příběhy nevyšly: ' : 'Příběh nevyšel: ') + p.pribehChyba);
      else if (pribeh || podrobne) dej('ok', (n ? 'Příběhy vyšly' : 'Příběh vyšel') + cas(t) + (n ? ', všech ' + n + '.' : '.'));
    }
    if (p.zminkyChyba) dej('pozor', 'V příběhu chybí označení lidí, Instagram ho nevzal.');
    if ((p.neoznaceni || []).length) dej('pozor', 'Instagram neoznačil: ' + jmena(p.neoznaceni) + '.');
    if (v.spoluautori) dej('pozor', 'Pozvání ke spolupráci Instagram nevzal, příspěvek vyšel bez něj.');
    else if (!pribeh && podrobne && spolu.length) dej('ceka', 'Pozvání ke spolupráci odešlo: ' + jmena(spolu) + '. Musí ho přijmout v Instagramu.');
    if (!podrobne && ((obe && !p.pribehChyba && !znovu) || spolu.length || (p.oznacit || []).length)) dej('info', 'Starší záznam: jak dopadl příběh, označení a spolupráce, už uložené není.');
    if (v.obalka) dej('pozor', 'Obálku reelu Instagram nevzal, vybral si vlastní.');
  }
  return l;
}
/** Jak daleko je díl, který se ještě vyrábí. */
export const ETAPY = { plan: 'v plánu', nachystano: 'klipy jsou nachystané, čeká na dráhy', drahy: 'dráhy jsou hotové, skládá se' };

/**
 * → { cekaNaTebe, vyjde, keSchvaleni, pripravene, vyroba }, každý řádek { klic, typ: 'dil' | 'jine' | 'polozka' | 'fronta' | 'pozadi', id, nazev,
 *     nahled, druh, tym?, stav: 'signal' | 'navrh' | 'chyba' | 'plan' | 'bezi' | 'uklada' | 'pripraveno' | 'vyroba', kdy, kam?, ucty?, kdo?, chyba?, prosly? }.
 * `odesila` = co se právě ukládá na pozadí ({ pro: klíč řádku, tise?, chyba?, … }); nahradí řádek, kterého se týká (s `tise` zůstane, jak byl).
 */
export function chystaSe(plan, polozky, fronta, michal, ted, odesila) {
  const v = { cekaNaTebe: [], vyjde: [], keSchvaleni: [], pripravene: [], vyroba: [] }, sDilem = {}, prava = (odesila || []).filter((x) => !x.tise || x.chyba), naCeste = (klic) => prava.some((x) => x.pro === klic);
  /** Podle stavu plánu vydání: návrh schvaluje jen Michal, ostatním jen čeká. false = vydání naplánované není. */
  const zarad = (r, p) => {
    if (!p || !p.stav || p.stav === 'hotovo') return false;
    Object.assign(r, { kdy: p.kdy || 0, kam: p.kam, ucty: (p.oznacit || []).length, kdo: p.kdo || r.kdo || '' });
    if (p.stav === 'navrh') { r.stav = 'navrh'; (michal ? v.cekaNaTebe : v.keSchvaleni).push(r); return true; }
    if (p.stav === 'chyba') { r.stav = 'chyba'; r.chyba = p.chyba || ''; v.cekaNaTebe.push(r); return true; }
    if (!BEZI.test(p.stav)) return false;
    r.stav = p.stav === 'ceka' ? 'plan' : 'bezi'; v.vyjde.push(r);
    return true;
  };
  ((plan && plan.dily) || []).forEach((d) => {
    const r = { klic: 'dil:' + d.id, typ: 'dil', id: d.id, nazev: d.nazev, nahled: d.nahled || '', druh: jeKarusel(d) ? 'karusel' : 'reel', tym: d.tym || '', kdy: terminDilu(d) };
    if (d.studio) sDilem[d.studio.id] = true;
    if (naCeste(r.klic) || zarad(r, vydaniDilu(d))) return;
    r.stav = maMedia(d) ? 'pripraveno' : 'vyroba'; r.etapa = d.stav || ''; r.prosly = r.kdy > 0 && r.kdy < ted; r.vzkaz = d.vzkaz || null;
    (maMedia(d) ? v.pripravene : v.vyroba).push(r);
  });
  ((plan && plan.jine) || []).forEach((x) => zarad({ klic: x.typ + ':' + x.id, typ: 'jine', id: x.id, nazev: x.nazev, nahled: x.nahled || '', druh: x.druh || x.typ, kdo: x.kdo || '', kde: x.typ }, x));
  (polozky || []).filter((p) => !sDilem[p.id] && !naCeste('polozka:' + p.id)).forEach((p) => zarad({ klic: 'polozka:' + p.id, typ: 'polozka', id: p.id, nazev: p.nazev, nahled: p.nahled || '', druh: p.druh, kdo: p.kdo || '' },
    Object.assign({ stav: 'navrh', kam: p.kam, oznacit: p.oznacit }, p.plan)));
  (fronta || []).filter((x) => !naCeste('fronta:' + x.id)).forEach((x) => v.cekaNaTebe.push({ klic: 'fronta:' + x.id, typ: 'fronta', id: x.id, nazev: x.data.nazev, nahled: x.data.nahled, druh: x.data.druh, stav: 'signal', kdy: x.data.kdy > ted ? x.data.kdy : 0,
    kam: x.data.druh === 'pribeh' ? 'pribeh' : x.data.pribeh ? 'oboje' : 'prispevek', ucty: (x.data.oznacit || []).length }));
  prava.forEach((x) => (x.chyba ? v.cekaNaTebe : v.vyjde).push(Object.assign({}, x, { typ: 'pozadi', stav: x.chyba ? 'neulozeno' : 'uklada' })));
  const podleCasu = (a, b) => (a.kdy || Infinity) - (b.kdy || Infinity) || String(a.nazev).localeCompare(String(b.nazev), 'cs'), poradi = ['neulozeno', 'signal', 'navrh', 'chyba'];
  v.cekaNaTebe.sort((a, b) => poradi.indexOf(a.stav) - poradi.indexOf(b.stav) || podleCasu(a, b));
  [v.vyjde, v.keSchvaleni, v.pripravene, v.vyroba].forEach((l) => l.sort(podleCasu));
  return v;
}

const den = (t) => new Date(t).toDateString();
/** Co jiného vychází ve stejný den (jeden příspěvek denně; samotné příběhy nevadí): název, nebo ''. */
export function kolizeDne(chysta, klic, kdy) {
  const x = chysta.vyjde.find((r) => r.klic !== klic && r.kdy && r.kam !== 'pribeh' && den(r.kdy) === den(kdy));
  return x ? x.nazev : '';
}

/** První den od `od` (nejdřív zítra), kdy ještě žádný příspěvek nevychází, ve stejnou hodinu. */
export function volnyDen(chysta, klic, od, ted, obsazeno) {
  const z = new Date(od > 0 ? od : ted), h = od > 0 ? [z.getHours(), z.getMinutes()] : [17, 0], d = new Date(Math.max(od || 0, ted));
  if (!(od > ted)) d.setDate(d.getDate() + 1);
  for (let i = 0; i < 60; i++, d.setDate(d.getDate() + 1)) { d.setHours(h[0], h[1], 0, 0); if (!kolizeDne(chysta, klic, d.getTime()) && !(obsazeno || []).some((t) => den(t) === den(d))) break; }
  return d.getTime();
}
/** Prošlé termíny dílů na volné dny za sebou: [{ id, kdy }] – volno bere ohled na naplánované věci i na termíny ostatních dílů. */
export function posunProsle(chysta, ted) {
  const dily = chysta.pripravene.concat(chysta.vyroba).filter((r) => r.typ === 'dil'), obsazeno = dily.filter((r) => r.kdy > ted).map((r) => r.kdy);
  return dily.filter((r) => r.prosly).sort((a, b) => a.kdy - b.kdy).map((r) => { const kdy = volnyDen(chysta, r.klic, r.kdy, ted, obsazeno); obsazeno.push(kdy); return { id: r.id, kdy }; });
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
