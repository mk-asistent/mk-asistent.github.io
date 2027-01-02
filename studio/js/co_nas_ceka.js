// Studio – stránka „Co nás čeká“: program na týden, měsíc a příprava, tabulka soutěže a víkend klubu. Všechno je rovnou vyplněné
// z rozpisu a z fotbal.cz; klepnutím se otevře v editoru a dá se vydat do příběhu i příspěvku.

import { IKONY } from '../../js/ikony.js';
import { vlastniOkno } from './prehled.js';
import { S, esc, hooky, zapasyVsech, zapas, sablona, novaStrana, kresliNahled, nahledy, maTabulky, pripravZnaky, chybaHtml } from './jadro.js';
import * as U from './udaje.js';

const dlazdice = (klic, nazev, popis) => '<button class="sab" data-a="prehled" data-id="' + esc(klic) + '"><canvas data-nahled="' + esc(klic) + '"></canvas><span>' + esc(nazev) + (popis ? '<small>' + esc(popis) + '</small>' : '') + '</span></button>';
const pocet = (n) => n + (n === 1 ? ' zápas' : n < 5 ? ' zápasy' : ' zápasů');

/** Klíč dlaždice → šablona a nastavení strany: „prehled|mesic|2027-03“, „tabulka_cela|A“. */
function strana(klic) {
  const [id, co, od] = klic.split('|');
  return { id, strana: id === 'prehled' ? { obdobi: { typ: co, od: od || '', tym: '' } } : co ? { tym: co } : {} };
}
export function vykresliCeka(el) {
  const ted = Date.now(), vse = zapasyVsech(), souperi = [];
  const obdobi = (typ, n) => U.obdobiSeZapasy(vse, typ, '', ted).slice(0, n).map((x) => {
    U.prehledZapasu(vse, { typ, od: x.klic }, ted, {}).zapasy.forEach((z) => souperi.push(z.souper));
    return dlazdice('prehled|' + typ + '|' + x.klic, x.nazev, pocet(x.pocet));
  });
  const ma = maTabulky(), z = zapas(), tym = ma.indexOf(S.tabulkaTym) >= 0 ? S.tabulkaTym : z && ma.indexOf(z.tym) >= 0 ? z.tym : ma[0] || '';
  const mesice = obdobi('mesic', 2), tydny = obdobi('tyden', 4), tabulky = S.sablony.filter((s) => /^tabulka_/.test(s.id));
  el.innerHTML = '<h1>Co nás čeká</h1>' + chybaHtml() + '<section class="chy-oddil"><h2>Program</h2><div class="mrizka mrizka--prehled">' + tydny.concat(mesice, U.prehledZapasu(vse, { typ: 'priprava' }, ted, {}).zapasy.length ? dlazdice('prehled|priprava', 'Příprava', 'přípravné zápasy') : '<button class="sab" data-a="vlastni"><i class="sab__prazdna">' + IKONY.plus + '</i><span>Příprava<small>přidej první zápas</small></span></button>').join('') + '</div></section>' +
    '<section class="chy-oddil"><div class="hodi-hlava"><h2>Tabulka</h2>' + (ma.length > 1 ? '<div class="prepinac">' + ma.map((t) => '<button data-a="tabulka" data-id="' + esc(t) + '" aria-pressed="' + (t === tym) + '" class="' + (t === tym ? 'je' : '') + '">' + esc(U.TYMY[t] || t) + '</button>').join('') + '</div>' : '') + '</div>' +
      (ma.length ? '' : '<p class="drobne">Takhle bude vypadat. Skutečná tabulka se doplní po připojení.</p>') + '<div class="mrizka mrizka--prehled">' + tabulky.map((s) => dlazdice(s.id + '|' + tym, s.nazev.replace(/^Tabulka: /, '').replace(/^./, (x) => x.toUpperCase()))).join('') + '</div></section>' +
    '<section class="chy-oddil"><h2>Víkend klubu</h2><div class="mrizka mrizka--prehled">' + ['program', 'vysledky'].map(sablona).filter(Boolean).map((s) => dlazdice(s.id, s.nazev)).join('') + '</div></section>';
  nahledy(el, (c) => { const x = strana(c.dataset.nahled); kresliNahled(c, Object.assign(novaStrana(x.id), x.strana), 'prispevek', S.zapasId, x.id !== 'prehled'); });
  // znaky všech soupeřů z nabízených období a celé tabulky až tady, jinde potřeba nejsou
  const kluby = souperi.concat(tym ? S.data.tabulky[tym].map((r) => r.klub) : []), klic = kluby.join('|');
  if (S.znakyCeka !== klic) { S.znakyCeka = klic; pripravZnaky(kluby).then(() => document.body.dataset.stranka === 'ceka' && hooky.prekresli()); }
}
export function klikCeka(el) {
  const a = el.dataset.a, id = el.dataset.id;
  if (a === 'tabulka') { S.tabulkaTym = id; const y = scrollY; hooky.prekresli(); return scrollTo(0, y); }
  if (a === 'vlastni') return vlastniOkno();
  if (a !== 'prehled') return hooky.akce(el);
  const x = strana(id); hooky.otevri(x.id, { strana: x.strana });
}
