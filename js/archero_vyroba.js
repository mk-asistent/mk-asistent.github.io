// Archero → výroba výbavy jako obrázkové schéma (2. 1. 2027, Michal: „nemůžeme to tam dát v tomhle stylu?“): stupeň, výsledný kus, šipka, z čeho se skládá.
// Čisté funkce data → řádky, text a HTML. Recepty jsou jen tady; stránka má blok
//   { vyroba: { druh: 's' | 'ss' | 'bezne', kus, slot, mam?, dal?, od?, do?, dva? } }   celý recept jednoho kusu
//     mam = stupeň, který Michal má · dal: false = další stupeň nedělat · od, do = jen část stupňů · dva = ze kterých dvou S kusů se SS kus kuje
//   { vyroba: { slot, cesta: [[výsledek, [položky], poznámka?]] } }                         vlastní postup shora dolů, každý řádek jeden krok
//     položka = [kus, stupeň, počet?] · ['?', stupeň] libovolný kus slotu · ['?S', stupeň] libovolný S kus slotu · ['void' | 'divinite' | 'ruda', počet]
// Zdroj: archero.wiki (S výbava, SS výbava, kování) a data hry (dqservice.fyi), ověřeno 2. 1. 2027.

const STUPNE = { E: ['Epic', 'e'], PE: ['Perfect Epic', 'pe'], LE: ['Legendary', 'le'], ALE: ['Ancient Legendary', 'ale'], M: ['Mythic', 'm'], M1: ['Mythic +1', 'm', 1], M2: ['Mythic +2', 'm', 2],
  TT: ['Titan Tales', 'tt'], TT1: ['Titan Tales +1', 'tt', 1], TT2: ['Titan Tales +2', 'tt', 2], TT3: ['Titan Tales +3', 'tt', 3], CH: ['Chaos', 'ch'] };
const SLOTY = { w: ['zbraň', 'libovolná'], a: ['zbroj', 'libovolná'], p: ['prsten', 'libovolný'], n: ['náramek', 'libovolný'], m: ['medailon', 'libovolný'], k: ['kniha', 'libovolná'], d: ['duch', 'libovolný'] };
const KUSY = { trident: ['Trident', 'SS'], warbracer: ['Warbracer', 'SS'], warsignet: ['Warsignet', 'SS'], warplate: ['Warplate', 'SS'], spear: ['Demon King Spearshield', 'S'], might: ['Celestial Might', 'S'], fist: ['Expedition Fist', 'S'],
  bracer: ['Celestial Bracer', 'S'], dkbracelet: ['Demon King Bracelet', 'S'], band: ['Celestial Band', 'S'], epring: ['Expedition Ring', 'S'], dkring: ['Demon King Ring', 'S'], dkplate: ['Demon King Warplate', 'S'], explate: ['Expedition Plate', 'S'],
  talisman: ['Celestial Talisman', 'S'], dring: ["Dragon's Ring", ''], book: ['Enlightenment', ''], bat: ['Laser Bat', ''], bone: ['Bone Warrior', ''] };
const SUROVINY = { void: ['Void Fragment', 'x_void_fragment.jpg'], divinite: ['Flawless Divinite', 'm_divinite.jpg'], ruda: ['Soulsmith Essence', 'm_ruda.jpg'] };

// co se přidá k předchozímu stupni: = stejný kus, ? libovolný kus slotu, ?S libovolný S kus slotu
const RECEPTY = {
  bezne: [['PE', '= E', '= E'], ['LE', '= PE', '= PE'], ['ALE', '? LE'], ['M', '= ALE'], ['M1', '? ALE'], ['M2', '? ALE'], ['TT', '= M', 'void 10'], ['TT1', '? M', 'void 20'], ['TT2', '? M', 'void 50'], ['TT3', '= M', 'void 100'], ['CH', '= M', 'void 200']],
  s: [['PE', '? E', '? E'], ['LE', '= PE', '? PE'], ['ALE', '= LE'], ['M', '?S ALE', '? LE'], ['M1', '? ALE'], ['M2', '? ALE'], ['TT', '= ALE', '? M', 'void 15'], ['TT1', '= ALE', '? ALE', 'void 30'], ['TT2', '= ALE', '? ALE', 'void 75'],
    ['TT3', '= ALE', '? M', 'void 100'], ['CH', '= M', '? M', 'void 300']],
  ss: [['M', '?S M', '?S M', 'ruda 2500'], ['M1', '?S ALE', '? ALE', 'divinite 1'], ['M2', '?S ALE', '? ALE', 'divinite 1'], ['TT', '?S M', '? M', 'divinite 2'], ['TT1', '?S ALE', '? M', 'divinite 3'], ['TT2', '?S M', '? M', 'divinite 4'],
    ['TT3', '?S ALE', '? M', 'divinite 5'], ['CH', '?S M', '? M', 'divinite 5']]
};
// kolik kusů v Epic stojí jeden kus od začátku: [S kusů, obyčejných]
const CENA = { b: { E: [0, 1], PE: [0, 3], LE: [0, 9], ALE: [0, 18], M: [0, 36] }, s: { E: [1, 0], PE: [1, 2], LE: [2, 7], ALE: [4, 14], M: [8, 37] } };

const cislo = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0');
const rozloz = (t, kus) => { const [d, x] = t.split(' '); return SUROVINY[d] ? [d, +x] : [d === '=' ? kus : d, x]; };

/** Řádky schématu: [{ st (stupeň výsledku), kus, z: [položky], celkem, mam, dal, pozn }]. Celý recept jde od nejvyššího stupně, vlastní postup shora dolů. */
export function radkyVyroby(v) {
  if (v.cesta) return v.cesta.map(([vys, z, pozn], i) => ({ krok: i + 1, kus: vys[0], st: vys[1], z, pozn: pozn || '' }));
  const R = RECEPTY[v.druh], poradi = Object.keys(STUPNE), s = v.druh !== 'bezne'; let ep = s && v.druh === 's' ? [1, 0] : v.druh === 'ss' ? [0, 0] : [0, 1], vf = 0, ruda = 0, pred = v.druh === 'ss' ? '' : 'E';
  const radky = R.map(([st, ...co]) => {
    let z = co.map((t) => rozloz(t, v.kus));
    for (const [d, x] of z) {
      if (d === 'void') vf += x; else if (d === 'divinite') vf += 300 * x; else if (d === 'ruda') ruda = x;
      else { const c = CENA[d === '?' || !s ? 'b' : 's'][x]; ep = [ep[0] + c[0], ep[1] + c[1]]; }
    }
    if (v.dva && st === 'M') z = [[v.dva[0], 'M'], [v.dva[1], 'M'], ...z.slice(2)];
    if (pred) z = [[v.kus, pred], ...z]; pred = st;
    return { st, kus: v.kus, z, celkem: [ep[0] && ep[0] + '× S Epic', ep[1] + '× Epic', vf && cislo(vf) + '× Void'].filter(Boolean).join(', ') };
  });
  if (v.druh !== 'ss') radky.unshift({ st: 'E', kus: v.kus, z: [], celkem: '' });
  const jeDal = v.mam && v.dal !== false ? poradi[poradi.indexOf(v.mam) + 1] : '';
  return radky.filter((r) => (!v.od || poradi.indexOf(r.st) >= poradi.indexOf(v.od)) && (!v.do || poradi.indexOf(r.st) <= poradi.indexOf(v.do))).map((r) => ({ ...r, mam: r.st === v.mam, dal: r.st === jeDal })).reverse();
}

export const nazevKusu = (d) => KUSY[d][0];
const jmenoKusu = (d, slot) => (d === '?' ? 'obyčejn' + (SLOTY[slot][1] === 'libovolná' ? 'á ' : 'ý ') + SLOTY[slot][0] : KUSY[d][0]);
const nazevPolozky = ([d, x], slot) => SUROVINY[d] ? cislo(x) + '× ' + SUROVINY[d][0] : (d === '?' ? SLOTY[slot][1] + ' ' + SLOTY[slot][0] : d === '?S' ? SLOTY[slot][1] + ' S ' + SLOTY[slot][0] : KUSY[d][0]) + ' ' + STUPNE[x][0];
const vetaRadku = (r, slot) => (r.z.length ? r.z.map((p) => nazevPolozky(p, slot)).join(' + ') + ' → ' : 'Začátek: ') + jmenoKusu(r.kus, slot) + ' ' + STUPNE[r.st][0];
/** Schéma slovy – pro hledání, čtečku a export do notebooku. */
export const textyVyroby = (v) => radkyVyroby(v).map((r) => vetaRadku(r, v.slot) + (r.mam ? ' (máš)' : '') + (r.dal ? ' (další krok)' : '') + (r.celkem ? '. Od začátku ' + r.celkem : '') + (r.pozn ? '. ' + r.pozn : ''));
export const obrazkyVyroby = (v) => [...new Set(radkyVyroby(v).flatMap((r) => [[r.kus], ...r.z]).map(([d]) => soubor(d, v.slot)))];

const soubor = (d, slot) => SUROVINY[d] ? SUROVINY[d][1] : 'v_' + (d[0] === '?' ? 'q_' + slot : d) + '.webp';
export function dilek([d, x], slot) {
  if (SUROVINY[d]) return '<span class="ar-vk ar-vk--sur"><img src="archero/' + soubor(d) + '" alt="" loading="lazy" width="48" height="48"><b class="cisla">×' + cislo(x) + '</b></span>';
  const [, trida, plus] = STUPNE[x], s = d === '?S' ? 'S' : d === '?' ? '' : KUSY[d][1];
  return '<span class="ar-vk ar-vk--' + trida + '"><img src="archero/' + soubor(d, slot) + '" alt="" loading="lazy" width="48" height="48">' + (d[0] === '?' ? '<i class="ar-vk__q">?</i>' : '') + (plus ? '<i class="ar-vk__p cisla">' + plus + '</i>' : '') + (s ? '<i class="ar-vk__s">' + s + '</i>' : '') + '</span>';
}
const SIPKA = '<svg class="ar-vy__sip" viewBox="0 0 30 20" width="26" height="18" aria-hidden="true"><path d="M12 1 1 10l11 9v-5h17V6H12z" fill="currentColor"/></svg>';
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function vyrobaHtml(v) {
  const R = radkyVyroby(v), slot = v.slot, jmeno = (r) => v.cesta ? jmenoKusu(r.kus, slot).replace(/^o/, 'O') : STUPNE[r.st][0];
  const kvality = [...new Set(R.flatMap((r) => [[r.kus, r.st], ...r.z]).filter(([d]) => !SUROVINY[d]).map(([, x]) => STUPNE[x][1]))];
  const LEG = [['e', 'Epic'], ['pe', 'Perfect Epic'], ['le', 'Legendary'], ['ale', 'Ancient Legendary'], ['m', 'Mythic'], ['tt', 'Titan Tales'], ['ch', 'Chaos']].filter(([t]) => kvality.includes(t));
  const jsou = (d) => R.some((r) => r.z.some((p) => p[0] === d)), N = SLOTY[slot];
  return '<div class="ar-vy' + (v.cesta ? ' ar-vy--cesta' : '') + '"><ol class="ar-vy__r">' + R.map((r) => '<li class="' + (r.mam ? 'je-mam' : r.dal ? 'je-dal' : '') + '"><span class="skryte-pole">' + esc(vetaRadku(r, slot)) + '</span>' +
      '<span class="ar-vy__n"><b>' + (r.krok ? '<i class="ar-vy__k cisla">' + r.krok + '</i>' : '') + esc(jmeno(r)) + '</b>' + (r.mam ? '<em>tohle máš</em>' : r.dal ? '<em>další krok</em>' : '') + (r.krok ? '<small>' + STUPNE[r.st][0] + '</small>' : '') + (r.celkem ? '<small class="cisla">' + r.celkem + '</small>' : '') + '</span>' +
      '<span class="ar-vy__o" aria-hidden="true">' + dilek([r.kus, r.st], slot) + (r.z.length ? SIPKA + '<span class="ar-vy__z">' + r.z.map((p) => dilek(p, slot)).join('<i class="ar-vy__plus">+</i>') + '</span>' : '<small>tady se začíná</small>') + '</span>' +
      (r.pozn ? '<span class="ar-vy__p">' + esc(r.pozn) + '</span>' : '') + '</li>').join('') + '</ol>' +
    '<p class="ar-vy__leg">' + LEG.map(([t, n]) => '<span><i class="ar-vk ar-vk--' + t + '"></i>' + n + '</span>').join('') + '</p>' +
    '<ul class="ar-vy__vys">' + (jsou('?') ? '<li>Otazník je ' + N[1] + ' ' + N[0] + ' v té kvalitě.</li>' : '') + (jsou('?S') ? '<li>Otazník se značkou S musí být S ' + N[0] + ', ' + (N[1] === 'libovolná' ? 'která, na tom' : 'který, na tom') + ' nezáleží.</li>' : '') +
      (R.some((r) => r.celkem) ? '<li>Šedá čísla u stupně sčítají všechno od úplného začátku.</li>' : '') + (jsou('divinite') ? '<li>Jeden Flawless Divinite je 300 Void Fragment.</li>' : '') + '</ul></div>';
}
