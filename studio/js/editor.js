// Studio – editor: plátno (tažením se posouvá fotka, dvěma prsty nebo kolečkem přibližuje), jiný vzhled se stejnými daty,
// texty, skóre se střelci, sestava, program víkendu, panter a strany karuselu. Ukládá se samo do zařízení.

import { IKONY } from '../../js/ikony.js';
import { S, $, $$, esc, hooky, zapasNeboPrazdny, zapas, prubeh, zmenPrubeh, sestava, sablona, format, novaStrana, hodnotyStrany, kresliStranu, kresliNahled, nahledy, pridejFotku, sFotkouTymu, ulozTymovou, ulozPraci, pripravZnaky, toast, okno, prejdi, vyberZapas, sadaTed } from './jadro.js';
import { ROZMERY, mistaFotek, posunFotku, prijmeni } from './kresli.js';
import { skoreHtml, klikSkore, piseSkore, dlHraci } from './prehled.js';
import * as U from './udaje.js';

let koren = null, cast = '', ktera = 1;
const prace = () => S.prace;
const strana = () => prace().strany[prace().aktivni];
const sab = () => sablona(strana().sablona);

// ---------------------------------------------------------------- otevření

function zacni(druh, ids) {
  S.prace = { druh, zapas: S.zapasId, aktivni: 0, strany: ids.map(novaStrana), popisek: '' };
  // po prohře se panter sám schová (jde znovu zapnout)
  const z = zapas();
  if (z && U.vysledekProNas(z, prubeh(z.id)) === 'prohra') S.prace.strany.forEach((s) => { s.panter.skryt = true; });
  cast = ''; ktera = 1;
  ulozPraci(); prejdi('editor');
}
export function otevri(id) { const s = sablona(id); if (s) zacni(s.pribeh ? 'pribeh' : s.skupina === 'karusel' ? 'karusel' : 'prispevek', [id]); }
export function otevriKarusel(id) {
  const z = zapas(), v = z ? U.vysledekProNas(z, prubeh(z.id)) : '', l = U.stranyKaruselu(id, v, sadaTed());
  zacni('karusel', l);
  if (l.length < U.stranyKaruselu(id, 'vyhra').length) toast('Skóre ještě není zadané. Stranu s výsledkem pak přidáš tlačítkem +.');
}

// ---------------------------------------------------------------- části panelu

const vrstvy = () => sab()[format(prace().druh)] || [];
function casti() {
  const s = sab(), p = (n) => U.maPole(s, n), ven = [];
  if (vrstvy().some((v) => v.t === 'foto')) ven.push(['fotka', 'Fotka']);
  if (U.maSkore(s)) ven.push(['skore', p('strelec') ? 'Střelec a skóre' : 'Skóre']);
  if (p('zaklad') || p('nahradnici')) ven.push(['sestava', 'Sestava']);
  if (p('zapasy')) ven.push(['zapasy', 'Zápasy']);
  if (poleTextu().length) ven.push(['texty', 'Texty']);
  ven.push(['vzhled', 'Jiný vzhled']);
  if (vrstvy().some((v) => v.t === 'panter')) ven.push(['panter', 'Panter']);
  return ven;
}

/** Texty, které jdou u šablony přepsat (střelec se mění ve skóre, rozestavení v sestavě). */
function poleTextu() {
  const s = sab();
  return Object.keys(U.POLE).filter((k) => (U.maPole(s, k) || (s.vychozi && s.vychozi[k] !== undefined)) && !(U.maSkore(s) && /^(strelec|minuta)$/.test(k)) && k !== 'rozestaveni');
}
function textyHtml() {
  const s = sab(), st = strana(), h = hodnotyStrany(st, prace().zapas), pole = poleTextu();
  const radek = (k) => {
    const v = st.texty[k] !== undefined ? st.texty[k] : (h[k] !== undefined && h[k] !== '' ? h[k] : (s.vychozi || {})[k]) || '';
    const vstup = U.POLE[k][1] === 'dlouhe' ? '<textarea rows="3" data-text="' + k + '">\n' + esc(v) + '</textarea>' : '<input autocomplete="off" data-text="' + k + '"' + (k === 'jmeno' ? ' list="dl-hraci"' : '') + ' value="' + esc(v) + '">';
    return '<label>' + U.POLE[k][0] + vstup + '</label>';
  };
  const vlastni = pole.filter((k) => U.POLE[k][1] !== 'zapas'), ze = pole.filter((k) => U.POLE[k][1] === 'zapas');
  return '<div class="formular">' + vlastni.map(radek).join('') + (ze.length ? '<details' + (vlastni.length ? '' : ' open') + '><summary>Údaje zápasu</summary><div class="formular">' + ze.map(radek).join('') + '</div></details>' : '') + '</div>' +
    (Object.keys(st.texty).length ? '<button class="odkazove" data-a="texty-zpet">Vrátit původní texty</button>' : '') + (pole.indexOf('jmeno') >= 0 && !U.maSkore(s) ? dlHraci() : '');
}

function fotkaHtml() {
  const mista = mistaFotek(sab(), format(prace().druh), Object.assign(hodnotyStrany(strana(), prace().zapas), { fotky: [{}, {}] }));
  const dve = new Set(mista.map((m) => m.ktera)).size > 1, f = strana().fotky[ktera - 1];
  return (dve ? '<div class="prepinac">' + [1, 2].map((n) => '<button data-a="ktera" data-n="' + n + '" class="' + (n === ktera ? 'je' : '') + '">' + n + '. fotka</button>').join('') + '</div>' : '') +
    '<div class="tlacitka"><button class="tl tl--hlavni" data-a="foto">' + IKONY.foto + (f ? 'Jiná fotka' : 'Vybrat fotku') + '</button>' + (f ? '<button class="tl" data-a="foto-pryc">' + IKONY.smazat + 'Odebrat</button>' : '') + '</div>' +
    (f ? '<label class="posuvnik">Přiblížení<input type="range" min="1" max="4" step="0.01" data-zoom value="' + (f.zoom || 1) + '"' + (f.cela ? ' disabled' : '') + '></label>' +
      '<label class="volba"><input type="checkbox" data-cela' + (f.cela ? ' checked' : '') + '>Celá fotka bez ořezu</label><p class="drobne">Fotku posuneš tažením v obrázku, přiblížíš dvěma prsty.</p>' : '') +
    (!sab().fotkaTymu ? '' : f ? '<button class="tl tl--male" data-a="foto-tymu">' + IKONY.lide + 'Zapamatovat pro ' + esc(tymTed()) + '</button><p class="drobne">Tahle fotka se pak u týmu nabídne sama.</p>' :
      '<p class="drobne">Sem patří společná fotka týmu. Uložíš ji jednou a příště se nabídne sama.</p>');
}
const tymTed = () => hodnotyStrany(strana(), prace().zapas).tym || 'tenhle tým';

function sestavaHtml() {
  const s = sestava(prace().zapas), k = s ? U.kontrolaSestavy(s) : [];
  const n = (l) => (l || []).filter((p) => p.jmeno).length;
  return '<p>' + (s ? n(s.zaklad) + ' v základu, ' + n(s.nahradnici) + ' náhradníků.' : 'Sestava zatím není zadaná.') + '</p>' + k.map((x) => '<p class="hlaska hlaska--pozor">' + IKONY.pozor + '<span>' + esc(x) + '</span></p>').join('') +
    '<button class="tl tl--hlavni" data-kam="sestava">' + IKONY.lide + (s ? 'Upravit sestavu' : 'Zadat sestavu') + '</button>';
}

function zapasyHtml() {
  const l = strana().zapasy || hodnotyStrany(strana(), prace().zapas).zapasy;
  const vys = sab().id === 'vysledky', i1 = (i, k, v, n, t) => '<input data-zap="' + i + '" data-co="' + k + '" aria-label="' + n + '" placeholder="' + n + '" autocomplete="off" class="' + (t || '') + '" value="' + esc(v || '') + '">';
  return '<div class="zapasy">' + l.map((z, i) => '<div class="zapas-radek"><div>' + i1(i, 'tym', z.tym, 'Tým') + i1(i, 'souper', z.souper, 'Soupeř') + '</div><div>' + (vys ? i1(i, 'skore', z.skore, 'Skóre', 'uzke') : i1(i, 'den', z.den, 'Den') + i1(i, 'cas', z.cas, 'Čas', 'uzke')) +
    '<label class="volba"><input type="checkbox" data-zap="' + i + '" data-co="doma"' + (z.doma ? ' checked' : '') + '>doma</label><button class="kulate" data-a="zap-pryc" data-i="' + i + '" aria-label="Odebrat zápas">×</button></div></div>').join('') + '</div>' +
    (l.length < 6 ? '<button class="tl tl--male" data-a="zap-pridat">' + IKONY.plus + 'Přidat zápas</button>' : '') + '<p class="drobne">Zápasy áčka, béčka a dorostu se vyplní samy, mládež se dopíše tady.</p>';
}

function skoreCast() {
  const z = zapas();
  if (!z) return '<p>Nejdřív vyber zápas.</p>';
  const s = sestava(z.id), jmena = s ? s.zaklad.concat(s.nahradnici).filter((p) => p.jmeno) : [], p = prubeh(z.id);
  const posledni = p && p.goly.length ? p.goly[p.goly.length - 1].jmeno : '';
  return (U.maPole(sab(), 'strelec') && jmena.length ? '<p class="drobne">Kdo dal gól?</p><div class="jmena">' + jmena.map((x) => '<button class="cip' + (x.jmeno === posledni ? ' je' : '') + '" data-a="strelec" data-id="' + esc(x.jmeno) + '">' + esc(prijmeni(x.jmeno)) + '</button>').join('') + '</div>' : '') + skoreHtml(z);
}

const pozaZrcadlit = () => vrstvy().filter((v) => v.t === 'panter').every((v) => /^vykukuje/.test(v.poza)); // panter se znakem na prsou se neotáčí
function panterHtml() {
  const u = strana().panter;
  return '<label class="volba"><input type="checkbox" data-panter="skryt"' + (u.skryt ? '' : ' checked') + '>Ukázat pantera</label>' + (u.skryt ? '' :
    (pozaZrcadlit() ? '<label class="volba"><input type="checkbox" data-panter="zrcadlit"' + (u.zrcadlit ? ' checked' : '') + '>Otočit na druhou stranu</label>' : '') +
    '<label class="posuvnik">Posun do strany<input type="range" min="-300" max="300" step="5" data-panter="dx" value="' + (u.dx || 0) + '"></label>');
}

/** Šablony, na které jde přepnout beze ztráty dat: stejná skupina a formát; u karuselu všechny, co mají příspěvek. */
function jine() {
  const f = format(prace().druh), z = zapas(), v = z ? U.vysledekProNas(z, prubeh(z.id)) : '';
  return U.sadaPrvni(S.sablony, sadaTed()).filter((s) => s[f] && (!s.stranou || s.id === sab().id) && (prace().druh === 'karusel' ? s.skupina === 'karusel' || s.skupina === sab().skupina : U.oddilSkupiny(s.skupina) === U.oddilSkupiny(sab().skupina) && (s.skupina === sab().skupina || sab().skupina !== 'sestava')) && U.hodiSeVysledku(s, v))
    .sort((a, b) => (b.skupina === sab().skupina) - (a.skupina === sab().skupina));
}
const vzhledHtml = () => '<div class="pas pas--male">' + jine().map((s) => '<button class="sab' + (s.id === sab().id ? ' je' : '') + '" data-a="vzhled" data-id="' + s.id + '"><canvas data-nahled="' + s.id + '"></canvas><span>' + esc(s.nazev.replace(/^\d+ — /, '')) + '</span></button>').join('') + '</div>';

const OBSAH = { fotka: fotkaHtml, skore: skoreCast, sestava: sestavaHtml, zapasy: zapasyHtml, texty: textyHtml, vzhled: vzhledHtml, panter: panterHtml };

// ---------------------------------------------------------------- vykreslení

export function vykresliEditor(el) {
  koren = el;
  if (!prace() || !prace().strany.every((s) => sablona(s.sablona))) { S.prace = null; prejdi('sablony'); return; }
  if (prace().zapas && prace().zapas !== S.zapasId) vyberZapas(prace().zapas);
  const d = prace().druh, s = sab(), seg = (k, n, jde) => '<button data-a="druh" data-id="' + k + '" class="' + (d === k ? 'je' : '') + '"' + (jde ? '' : ' disabled') + '>' + n + '</button>';
  el.innerHTML = '<div class="editor editor--' + format(d) + '"><header class="ed-hlava"><button class="kulate" data-kam="sablony" aria-label="Zpět na šablony">' + IKONY.zpet + '</button>' +
    '<div class="prepinac">' + seg('pribeh', 'Příběh', !!s.pribeh) + seg('prispevek', 'Příspěvek', !!s.prispevek) + seg('karusel', 'Karusel', !!s.prispevek) + '</div>' +
    '<button class="tl tl--hlavni" data-a="hotovo">Hotovo</button></header>' +
    '<div class="ed-scena"><canvas id="platno" aria-label="Náhled obrázku"></canvas></div>' + (d === 'karusel' ? '<div class="ed-strany"></div>' : '') + '<div class="ed-panel"></div></div>';
  gesta($('#platno', el));
  panel(); strany(); kresliHned();
}

function panel() {
  const c = casti();
  if (!c.some((x) => x[0] === cast)) cast = c[0][0];
  const el = $('.ed-panel', koren);
  el.innerHTML = '<nav class="ed-zalozky">' + c.map((x) => '<button data-a="cast" data-id="' + x[0] + '" class="' + (x[0] === cast ? 'je' : '') + '">' + x[1] + '</button>').join('') + '</nav>' +
    c.map((x) => '<section class="karta ed-cast' + (x[0] === cast ? ' je' : '') + '" data-cast="' + x[0] + '"><h2>' + x[1] + '</h2>' + OBSAH[x[0]]() + '</section>').join('');
  nahledy(el, (c1) => kresliNahled(c1, Object.assign({}, strana(), { sablona: c1.dataset.nahled }), prace().druh, prace().zapas, true));
}

function strany() {
  const el = $('.ed-strany', koren);
  if (!el) return;
  const n = prace().strany.length, a = prace().aktivni;
  el.innerHTML = '<div class="pas pas--strany">' + prace().strany.map((s, i) => '<button data-a="strana" data-i="' + i + '" class="' + (i === a ? 'je' : '') + '" aria-label="Strana ' + (i + 1) + '"><canvas data-str="' + i + '"></canvas><i>' + (i + 1) + '</i></button>').join('') +
    (n < 10 ? '<button class="pridat" data-a="str-pridat" aria-label="Přidat stranu">' + IKONY.plus + '</button>' : '') + '</div>' +
    '<div class="tlacitka"><button class="kulate" data-a="str-vlevo" aria-label="Posunout stranu dopředu"' + (a ? '' : ' disabled') + '>' + IKONY.vlevo + '</button><button class="kulate" data-a="str-vpravo" aria-label="Posunout stranu dozadu"' + (a < n - 1 ? '' : ' disabled') + '>' + IKONY.vpravo + '</button>' +
    '<button class="tl tl--male" data-a="str-kopie"' + (n < 10 ? '' : ' disabled') + '>' + IKONY.kopirovat + 'Kopie</button><button class="tl tl--male" data-a="str-pryc"' + (n > 1 ? '' : ' disabled') + '>' + IKONY.smazat + 'Smazat</button></div>';
  $$('canvas[data-str]', el).forEach((c) => kresliNahled(c, prace().strany[+c.dataset.str], 'karusel', prace().zapas));
}

let snimek = 0, casStran = 0;
/** Překreslí plátno nejvýš jednou za snímek; malý náhled strany karuselu až po chvíli klidu. */
export function kresliHned() {
  if (!snimek) snimek = requestAnimationFrame(() => {
    snimek = 0;
    const c = $('#platno', koren);
    if (c && prace()) kresliStranu(c, strana(), prace().druh, { nahled: true }, prace().zapas);
  });
  clearTimeout(casStran);
  casStran = setTimeout(() => { const c = prace() && $('canvas[data-str="' + prace().aktivni + '"]', koren); if (c) kresliNahled(c, strana(), 'karusel', prace().zapas); }, 350);
}
function zmena(cely) { ulozPraci(); if (cely) panel(); kresliHned(); }

// ---------------------------------------------------------------- akce

export function klikEditor(el) {
  const a = el.dataset.a, id = el.dataset.id, p = prace(), st = strana();
  if (klikSkore(el)) return zmena(true);
  if (a === 'cast') { cast = id; panel(); return; }
  if (a === 'hotovo') return hooky.hotovo();
  if (a === 'druh') {
    if (p.druh === 'karusel' && p.strany.length > 1 && id !== 'karusel') return toast('Karusel má víc stran. Nejdřív je odeber, nebo začni nový obrázek.', true);
    p.druh = id; ulozPraci(); return vykresliEditor(koren);
  }
  if (a === 'vzhled') { st.sablona = id; sFotkouTymu(st); ktera = 1; const y = $('.pas--male', koren).scrollLeft; zmena(true); $('.pas--male', koren).scrollLeft = y; return; }
  if (a === 'texty-zpet') { st.texty = {}; return zmena(true); }
  if (a === 'ktera') { ktera = +el.dataset.n; return panel(); }
  if (a === 'foto') return vyberFotku(false);
  if (a === 'foto-tymu') {
    const kdo = tymTed(); el.disabled = true;
    return ulozTymovou(st.fotky[0]).then((vsem) => toast(kdo + ': fotka uložená' + (vsem ? ' pro všechny' : ' v tomhle zařízení')), (e) => toast(e.message, true)).then(() => { el.disabled = false; });
  }
  if (a === 'foto-pryc') { if (ktera === 1) st.bezFotky = true; st.fotky[ktera - 1] = null; return zmena(true); }
  if (a === 'strelec') { zmenPrubeh((x) => { if (!x.goly.length) x.goly.push({ min: U.minutaGolu(zapas(), Date.now()), jmeno: '' }); x.goly[x.goly.length - 1].jmeno = id; }); return zmena(true); }
  if (a === 'zap-pridat' || a === 'zap-pryc') { const l = seznamZapasu(); if (a === 'zap-pryc') l.splice(+el.dataset.i, 1); else l.push({ tym: '', souper: '', doma: true, den: '', cas: '', skore: '' }); return zmena(true); }
  if (a === 'strana') { p.aktivni = +el.dataset.i; ktera = 1; ulozPraci(); strany(); panel(); return kresliHned(); }
  if (a === 'str-pridat') return pridatStranu();
  if (/^str-/.test(a)) {
    const i = p.aktivni;
    if (a === 'str-pryc') { p.strany.splice(i, 1); p.aktivni = Math.min(i, p.strany.length - 1); }
    if (a === 'str-kopie') { p.strany.splice(i + 1, 0, JSON.parse(JSON.stringify(st))); p.aktivni++; }
    if (a === 'str-vlevo' || a === 'str-vpravo') { const j = i + (a === 'str-vlevo' ? -1 : 1); p.strany.splice(j, 0, p.strany.splice(i, 1)[0]); p.aktivni = j; }
    strany(); return zmena(true);
  }
  return hooky.akce(el);
}

/** Vlastní úprava programu víkendu: od první změny drží stranu vlastní seznam (bez obrázků znaků). */
function seznamZapasu() {
  const st = strana();
  if (!st.zapasy) st.zapasy = hodnotyStrany(st, prace().zapas).zapasy.map((z) => { const k = Object.assign({}, z); delete k.znak; return k; });
  return st.zapasy;
}

let casZnaku = 0;
export function pisEditor(el) {
  const st = strana(), d = el.dataset;
  if (piseSkore(el)) return zmena();
  if (d.text) { st.texty[d.text] = el.value; if (/^(domaci|hoste|souper)$/.test(d.text)) znaky([el.value]); return zmena(); }
  if (d.zap !== undefined) { const z = seznamZapasu()[+d.zap]; z[d.co] = d.co === 'doma' ? el.checked : el.value; if (d.co === 'souper') znaky([el.value]); return zmena(); }
  if (d.zoom !== undefined) { st.fotky[ktera - 1].zoom = +el.value; return zmena(); }
  if (d.cela !== undefined) { st.fotky[ktera - 1].cela = el.checked; return zmena(true); }
  if (d.panter) { st.panter[d.panter] = d.panter === 'dx' ? +el.value : d.panter === 'skryt' ? !el.checked : el.checked; return zmena(d.panter === 'skryt'); }
}
function znaky(jmena) { clearTimeout(casZnaku); casZnaku = setTimeout(() => pripravZnaky(jmena).then(kresliHned), 500); }

function pridatStranu() {
  const l = S.sablony.filter((s) => s.prispevek && !s.stranou).sort((a, b) => (b.skupina === 'karusel') - (a.skupina === 'karusel'));
  const d = okno('<h2>Přidat stranu</h2><button class="tl" data-a="vic-fotek">' + IKONY.foto + 'Vybrat víc fotek naráz</button><div class="mrizka mrizka--male">' + l.map((s) => '<button class="sab" data-a="nova" data-id="' + s.id + '"><canvas data-nahled="' + s.id + '"></canvas><span>' + esc(s.nazev.replace(/^\d+ — /, '')) + '</span></button>').join('') + '</div>', (el) => {
    d.close();
    if (el.dataset.a === 'vic-fotek') return vyberFotku(true);
    const p = prace(); p.strany.splice(p.aktivni + 1, 0, novaStrana(el.dataset.id)); p.aktivni++; cast = ''; strany(); zmena(true);
  }, 'okno--siroke');
  nahledy(d, (c) => kresliNahled(c, novaStrana(c.dataset.nahled), 'prispevek', prace().zapas, true));
}

// ---------------------------------------------------------------- fotky

const vstup = document.getElementById('vstup-foto'); // stálé pole mimo překreslované HTML (iPhone)
function vyberFotku(vic) { vstup.multiple = !!vic; vstup.value = ''; vstup.click(); }
vstup.addEventListener('change', async () => {
  const soubory = Array.from(vstup.files || []), p = prace();
  if (!soubory.length || !p) return;
  toast('Načítám fotku…');
  try {
    if (vstup.multiple) {
      const vejdeSe = soubory.slice(0, 10 - p.strany.length);
      for (const s of vejdeSe) { const f = await pridejFotku(s); p.strany.splice(++p.aktivni, 0, Object.assign(novaStrana('k_foto_cela'), { fotky: [f] })); }
      if (vejdeSe.length < soubory.length) toast('Karusel unese 10 stran, přidal jsem prvních ' + vejdeSe.length + ' fotek.'); else toast('Fotky přidané');
      strany();
    } else { strana().fotky[ktera - 1] = await pridejFotku(soubory[0]); if (ktera === 2 && !strana().fotky[0]) strana().fotky[0] = null; toast('Fotka přidaná'); }
  } catch (e) { toast(e.message, true); }
  zmena(true);
});

function gesta(c) {
  const prsty = new Map(); let pohnul = false, roztec = 0;
  const bod = (e) => { const r = c.getBoundingClientRect(), [W, H] = ROZMERY[format(prace().druh)]; return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; };
  const mista = () => mistaFotek(sab(), format(prace().druh), Object.assign(hodnotyStrany(strana(), prace().zapas), { fotky: [{}, {}] })); // i místa, kam fotka teprve přijde
  const misto = (b) => mista().filter((m) => !b || (b.x >= m.x && b.x <= m.x + m.w && b.y >= m.y && b.y <= m.y + m.h)).pop();
  const mojeMisto = () => mista().filter((m) => m.ktera === ktera).pop();
  const foto = () => strana().fotky[ktera - 1];
  const zoom = (k) => { const f = foto(); if (!f || f.cela) return; f.zoom = Math.max(1, Math.min(4, (f.zoom || 1) * k)); const r = $('[data-zoom]', koren); if (r) r.value = f.zoom; zmena(); };
  c.addEventListener('pointerdown', (e) => {
    const b = bod(e), m = misto(b);
    if (!prsty.size) { pohnul = false; if (m && m.ktera !== ktera) { ktera = m.ktera; panel(); } }
    prsty.set(e.pointerId, b); roztec = 0; c.setPointerCapture(e.pointerId);
  });
  c.addEventListener('pointermove', (e) => {
    const stary = prsty.get(e.pointerId);
    if (!stary) return;
    const b = bod(e), dx = b.x - stary.x, dy = b.y - stary.y;
    if (!pohnul && Math.hypot(dx, dy) < 10 && prsty.size === 1) return;
    pohnul = true; prsty.set(e.pointerId, b);
    if (prsty.size === 2) { const [p, q] = [...prsty.values()], r = Math.hypot(p.x - q.x, p.y - q.y); if (roztec) zoom(r / roztec); roztec = r; return; }
    const f = foto(), img = f && S.fotky.get(f.id), m = mojeMisto();
    if (!img || !m || f.cela) return;
    Object.assign(f, posunFotku(f, img.width, img.height, m, dx, dy)); zmena();
  });
  const konec = (e) => { prsty.delete(e.pointerId); roztec = 0; };
  c.addEventListener('pointerup', konec); c.addEventListener('pointercancel', konec);
  // klepnutí na prázdné místo pro fotku otevře výběr
  c.addEventListener('click', (e) => { if (pohnul) return; const m = misto(bod(e)); if (m && !strana().fotky[m.ktera - 1]) { ktera = m.ktera; vyberFotku(false); } });
  c.addEventListener('wheel', (e) => { if (!foto()) return; e.preventDefault(); zoom(Math.exp(-e.deltaY / 600)); }, { passive: false });
}
