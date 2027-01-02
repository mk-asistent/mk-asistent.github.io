// Studio – stránky Šablony a Zápas: karta zápasu se soupeřem, tlačítka na hřiště (gól, inkasovali, poločas, konec),
// šablony, které se zrovna hodí, a všechny šablony po oddílech.

import { IKONY } from '../../js/ikony.js';
import { S, $, $$, esc, hooky, zapas, zapasy, prubeh, zmenPrubeh, smazPrubeh, oficialniSkore, sestava, vyberZapas, ulozVlastni, smazVlastni, youtube, sadaTed, vyberSadu, motor, prevezmi, znakPro, pripravZnaky, sablona,
  novaStrana, kresliNahled, nahledy, toast, okno, kopiruj, prejdi, jeMichal, jePripojeno, mojeFronta, hraci, umi, chybaHtml } from './jadro.js';
import * as U from './udaje.js';

// ---------------------------------------------------------------- karta zápasu

const souper = (z) => U.nazevSoupere(z.doma ? z.hoste : z.domaci), tymZapasu = (z) => U.TYMY[z.tym] || z.nazevTymu || z.tym;
/** Ke kterému zápasu se všechno vztahuje: nejbližší zápas každého týmu na jedno klepnutí, vybraný a výběr ze všech. Stejné na Vytvořit i na Zápase. */
function tymyHtml() {
  const l = U.nejblizsiZapasy(zapasy(), Date.now()), z = zapas();
  if (z && !l.some((x) => x.id === z.id)) l.unshift(z);
  return l.length ? '<nav class="cipy cipy--tymy" aria-label="Ke kterému zápasu">' + l.map((x) => '<button class="cip' + (x.id === S.zapasId ? ' je' : '') + '" data-a="zvol-zapas" data-id="' + esc(x.id) + '" aria-pressed="' + (x.id === S.zapasId) + '">' + esc(tymZapasu(x)) + ' <i>' + esc(souper(x)) + '</i></button>').join('') + '<button class="cip" data-a="vyber-zapas">Jiný zápas…</button></nav>' :
    '<p class="hlaska"><span>' + (S.nacitam ? 'Načítám zápasy…' : 'Žádný zápas není načtený.') + '</span><button class="tl tl--male" data-a="vlastni">' + IKONY.plus + 'Přidat zápas</button></p>';
}

const skoreText = (z) => { const s = U.skoreZapasu(z, prubeh(z.id)); return s ? s.join(':') : ''; };

export function kartaZapasu(z, plna) {
  if (!z) {
    return '<section class="zapas-karta zapas-karta--prazdna"><p>' + (S.nacitam ? 'Načítám zápasy…' : 'Žádný zápas není načtený.') + '</p>' +
      '<button class="tl tl--svetle" data-a="vlastni">' + IKONY.plus + 'Přidat vlastní zápas</button></section>';
  }
  const ted = Date.now(), f = U.faze(z, ted), h = U.hodnotyZapasu(z, prubeh(z.id)), sk = skoreText(z), hra = f === 'pred' || f === 'hraje' || f === 'po' || !!prubeh(z.id);
  const stitek = f === 'hraje' ? 'Hraje se' : U.kdyKratce(U.cas(z), ted);
  const tym = (n) => '<div class="zk__tym"><canvas data-znak="' + esc(n) + '" aria-hidden="true"></canvas><b>' + esc(n) + '</b></div>';
  return '<section class="zapas-karta"><header><span class="pilulka' + (f === 'hraje' ? ' pilulka--zive' : '') + '">' + esc(stitek) + '</span>' +
    '<button class="zk__vyber" data-a="vyber-zapas">' + esc([h.tym, h.kolo ? h.kolo + '. kolo' : h.soutez].filter(Boolean).join(' · ')) + IKONY.vpravo + '</button></header>' +
    '<div class="zk__tymy">' + tym(h.domaci) + '<strong class="zk__skore">' + (sk || '–:–') + '</strong>' + tym(h.hoste) + '</div>' +
    '<p class="zk__misto">' + esc([h.den, h.datum, h.cas].filter(Boolean).join(' ') + (h.misto ? ' · ' + h.misto : '')) + '</p>' + (z.vlastni ? '<button class="zk__vyber zk__uprav" data-a="vlastni" data-id="' + esc(z.id) + '">Upravit zápas</button>' : '') +
    (hra || plna ? '<div class="zk__akce"><button class="tl tl--gol" data-a="gol">GÓL!</button><button class="tl tl--tmave" data-a="inkasovali">Inkasovali</button>' +
      '<button class="tl tl--tmave" data-a="polocas">Poločas</button><button class="tl tl--tmave" data-a="konec">Konec</button></div>' : '') + '</section>';
}

export function kresliZnaky(el) {
  $$('canvas[data-znak]', el).forEach((c) => {
    const img = znakPro(c.dataset.znak), x = c.getContext('2d');
    c.width = c.height = 160; x.imageSmoothingQuality = 'high';
    if (img) { const k = Math.min(160 / img.width, 160 / img.height); x.drawImage(img, (160 - img.width * k) / 2, (160 - img.height * k) / 2, img.width * k, img.height * k); return; }
    x.fillStyle = '#2f333b'; x.beginPath(); x.arc(80, 80, 66, 0, 7); x.fill(); x.fillStyle = '#fff'; x.font = '700 54px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText((c.dataset.znak || '?').slice(0, 1).toUpperCase(), 80, 84);
  });
}

// ---------------------------------------------------------------- dlaždice šablon

const dlazdice = (s) => '<button class="sab" data-a="sablona" data-id="' + s.id + '"><canvas data-nahled="' + s.id + '" class="' + (s.pribeh ? 'na-vysku' : '') + '"></canvas><span>' + esc(s.nazev.replace(/^Gól – /, 'Obrázek ke gólu: ')) + '</span></button>';
/** Výběr sady: celý zápas drží jeden vzhled. */
const sadaHtml = () => '<div class="prepinac prepinac--sady" role="group" aria-label="Vzhled zápasu">' + U.SADY.map((s) => '<button data-a="sada" data-id="' + s.id + '" aria-pressed="' + (s.id === sadaTed()) + '" class="' + (s.id === sadaTed() ? 'je' : '') + '">' + s.nazev + '</button>').join('') + '</div>';
const kresliDlazdici = (c) => { const s = sablona(c.dataset.nahled); kresliNahled(c, novaStrana(s.id), s.pribeh ? 'pribeh' : 'prispevek', S.zapasId, true); };

export function vykresliPrehled(el) {
  const z = zapas(), v = z ? U.vysledekProNas(z, prubeh(z.id)) : '', f = U.faze(z, Date.now());
  const hodi = U.hodiSe(f, v, sadaTed()).map(sablona).filter((s) => s && !s.stranou && s.skupina !== 'sestava'); // `stranou` = Michal nevybral, nenabízí se
  const oddil = S.oddil || U.ODDILY[0];
  const seznam = U.sadaPrvni(S.sablony.filter((s) => !s.stranou && U.oddilSkupiny(s.skupina) === oddil && U.hodiSeVysledku(s, v)), sadaTed());
  const ceka = jeMichal() && !umi('plan') ? ((S.data && S.data.polozky) || []).filter((p) => p.plan && p.plan.stav === 'navrh').length : 0;
  el.innerHTML = '<h1>Vytvořit</h1>' + chybaHtml() +
    tymyHtml() +
    (ceka ? '<button class="radek radek--dulezity" data-kam="odeslane"><b>' + (ceka === 1 ? '1 návrh čeká' : ceka + (ceka < 5 ? ' návrhy čekají' : ' návrhů čeká')) + ' na schválení</b>' + IKONY.vpravo + '</button>' : '') +
    (mojeFronta().length ? '<button class="radek radek--dulezity" data-kam="' + (umi('plan') ? 'chysta' : 'odeslane') + '"><b>Čeká na signál: ' + mojeFronta().length + '</b>' + IKONY.vpravo + '</button>' : '') +
    (S.prace ? '<button class="radek" data-kam="editor"><canvas data-prace></canvas><span><small>Rozdělané</small><b>' + esc((sablona(S.prace.strany[S.prace.aktivni].sablona) || {}).nazev || 'Obrázek') + '</b></span>' + IKONY.vpravo + '</button>' : '') +
    '<div class="hodi-hlava"><h2>Teď se hodí</h2>' + sadaHtml() + '</div><div class="pas">' + hodi.map(dlazdice).join('') + '</div>' +
    '<nav class="cipy" aria-label="Oddíly šablon">' + U.ODDILY.map((o) => '<button class="cip' + (o === oddil ? ' je' : '') + '" data-a="oddil" data-id="' + esc(o) + '">' + esc(o) + '</button>').join('') + '</nav>' +
    (oddil === 'Karusel' ? '<div class="karusely">' + U.KARUSELY.map((k) => '<button class="radek" data-a="karusel" data-id="' + k.id + '"><span><b>' + k.nazev + '</b><small>' + k.popis + '</small></span>' + IKONY.vpravo + '</button>').join('') + '</div><h3>Jednotlivé strany</h3>' : '') +
    '<div class="mrizka">' + seznam.map(dlazdice).join('') + '</div>';
  nahledy(el, kresliDlazdici);
  const p = $('canvas[data-prace]', el);
  if (p) kresliNahled(p, S.prace.strany[S.prace.aktivni], S.prace.druh, S.prace.zapas);
}

// ---------------------------------------------------------------- stránka Zápas

export function skoreHtml(z) {
  const p = prubeh(z.id), h = U.hodnotyZapasu(z, p), goly = p ? p.goly : h.strelci, sk = U.skoreZapasu(z, p) || [0, 0];
  const strana = (kdo, n, nazev) => '<div class="skore__strana"><small>' + esc(nazev) + '</small><div><button class="kulate" data-a="skore" data-kdo="' + kdo + '" data-o="-1" aria-label="Ubrat gól: ' + esc(nazev) + '">−</button><b>' + n + '</b><button class="kulate" data-a="skore" data-kdo="' + kdo + '" data-o="1" aria-label="Přidat gól: ' + esc(nazev) + '">+</button></div></div>';
  return '<div class="skore">' + strana(z.doma ? 'nase' : 'jejich', sk[0], h.domaci) + strana(z.doma ? 'jejich' : 'nase', sk[1], h.hoste) + '</div>' +
    '<div class="goly">' + goly.map((g, i) => '<div class="gol-radek"><input class="uzke" inputmode="numeric" placeholder="min" aria-label="Minuta" data-gol="' + i + '" data-co="min" value="' + esc(g.min || '') + '">' +
      '<input list="dl-hraci" placeholder="Střelec" aria-label="Střelec" autocomplete="off" data-gol="' + i + '" data-co="jmeno" value="' + esc(g.jmeno) + '"><button class="kulate" data-a="gol-pryc" data-i="' + i + '" aria-label="Odebrat střelce">×</button></div>').join('') +
    '<button class="tl tl--male" data-a="gol-pridat">' + IKONY.plus + 'Přidat střelce</button></div>' +
    (oficialniSkore(z) ? '<button class="tl tl--male" data-a="skore-fotbal">Vzít výsledek z fotbal.cz (' + oficialniSkore(z).join(':') + ')</button>' : '') + dlHraci();
}
export const dlHraci = () => '<datalist id="dl-hraci">' + hraci().map((x) => '<option value="' + esc(x.jmeno) + '">').join('') + '</datalist>';

/** Klepnutí na skóre a střelce – společné pro stránku Zápas i editor. true = něco se změnilo a je potřeba překreslit. */
export function klikSkore(el) {
  const a = el.dataset.a;
  if (a === 'skore') zmenPrubeh((p) => { p[el.dataset.kdo] += +el.dataset.o; });
  else if (a === 'skore-fotbal') { const z = zapas(), o = oficialniSkore(z); zmenPrubeh((p) => { p.nase = z.doma ? o[0] : o[1]; p.jejich = z.doma ? o[1] : o[0]; }); } // střelci zůstanou
  else if (a === 'gol-pridat') zmenPrubeh((p) => { p.goly.push({ min: U.minutaGolu(zapas(), Date.now()), jmeno: '' }); });
  else if (a === 'gol-pryc') zmenPrubeh((p) => { p.goly.splice(+el.dataset.i, 1); });
  else return false;
  return true;
}
export function piseSkore(el) {
  if (el.dataset.gol === undefined) return false;
  zmenPrubeh((p) => { const g = p.goly[+el.dataset.gol]; if (g) g[el.dataset.co] = el.value.trim(); });
  return true;
}

export function vykresliZapas(el) {
  const z = zapas(), s = sestava(), y = youtube(), v = z ? U.vysledekProNas(z, prubeh(z.id)) : '', zakl = s ? s.zaklad.filter((p) => p.jmeno).length : 0;
  el.innerHTML = '<h1>Zápas</h1>' + chybaHtml() + tymyHtml() + '<div class="zapas-str">' + '<div>' + kartaZapasu(z, true) + '</div>' + (z ? '<section class="karta"><h2>Skóre a střelci</h2>' + skoreHtml(z) +
      (prubeh(z.id) ? '<button class="odkazove" data-a="skore-smazat">Smazat skóre z hřiště</button>' : '') + '</section>' +
    '<section class="karta karta--sada"><h2>Vzhled zápasu</h2>' + sadaHtml() + '<p>' + U.sada(sadaTed()).popis + ' Drží od pozvánky po výsledek, jinou jde vybrat kdykoli.</p><div class="pas pas--male">' + U.celaSada(sadaTed(), v).map(sablona).map(dlazdice).join('') + '</div></section>' +
    '<section class="karta"><h2>Sestava</h2><p>' + (zakl ? zakl + ' v základu, ' + s.nahradnici.filter((p) => p.jmeno).length + ' náhradníků.' : 'Zatím není. Stačí nahrát snímek, kde je vypsaná.') + '</p><div class="pas pas--male">' + S.sablony.filter((x) => x.skupina === 'sestava' && !x.stranou).map(dlazdice).join('') + '</div><button class="tl" data-kam="sestava">' + IKONY.lide + (zakl ? 'Upravit sestavu' : 'Zadat sestavu') + '</button></section>' +
    '<section class="karta"><h2>Přenos na YouTube</h2><p>Odkaz platí jen pro tenhle zápas. Pak ho zkopíruješ do nálepky Odkaz v příběhu.</p>' +
      '<div class="pole-tl"><input type="url" inputmode="url" id="yt" placeholder="https://youtube.com/…" aria-label="Odkaz na přenos" value="' + esc(y) + '"><button class="tl" data-a="yt-ulozit">Uložit</button></div>' +
      '<div class="tlacitka">' + (y ? '<button class="tl tl--male" data-a="yt-kopie">' + IKONY.kopirovat + 'Zkopírovat</button>' : '') + '<button class="tl tl--male" data-a="sablona" data-id="' + U.sada(sadaTed()).stream[0] + '">' + IKONY.obrazek + 'Příběh s pozvánkou</button></div></section>' : '') + '</div>';
  kresliZnaky(el);
  nahledy(el, kresliDlazdici);
}

// ---------------------------------------------------------------- akce

export async function klikPrehled(el) {
  const a = el.dataset.a, id = el.dataset.id, z = zapas();
  if (klikSkore(el)) return hooky.prekresli();
  if (a === 'sablona') return hooky.otevri(id);
  if (a === 'karusel') return hooky.otevriKarusel(id);
  if (a === 'sada') { const y = scrollY; vyberSadu(id); hooky.prekresli(); return scrollTo(0, y); }
  if (a === 'oddil') { S.oddil = id; const y = scrollY; hooky.prekresli(); return scrollTo(0, y); }
  if (a === 'gol') { zmenPrubeh((p) => { p.nase++; p.goly.push({ min: U.minutaGolu(z, Date.now()), jmeno: '' }); }); return hooky.otevri(U.sablonaGolu(sadaTed(), prubeh().nase), { gol: true }); }
  if (a === 'inkasovali') { zmenPrubeh((p) => { p.jejich++; }); toast('Skóre ' + skoreText(z)); return hooky.prekresli(); }
  if (a === 'polocas') { zmenPrubeh(() => {}); return hooky.otevri(U.sada(sadaTed()).polocas[0]); }
  if (a === 'konec') { zmenPrubeh(() => {}); return hooky.otevri(U.sablonyKonce(U.vysledekProNas(z, prubeh()), sadaTed())[0]); }
  if (a === 'skore-smazat') { smazPrubeh(); return hooky.prekresli(); }
  if (a === 'yt-kopie') return kopiruj(youtube(), 'Odkaz');
  if (a === 'yt-ulozit') return ulozYoutube(el);
  if (a === 'vyber-zapas') return vyberOkno();
  if (a === 'zvol-zapas') return zvolZapas(id);
  if (a === 'vlastni') return vlastniOkno(id);
  return hooky.akce(el);
}

async function ulozYoutube(el) {
  const v = $('#yt').value.trim();
  if (v && !U.jeYoutube(v)) return toast('Tohle nevypadá jako odkaz na YouTube.', true);
  el.disabled = true;
  try { prevezmi(await motor('studioYoutube', { zapas: S.zapasId, odkaz: v })); toast(v ? 'Odkaz uložený' : 'Odkaz smazaný'); hooky.prekresli(); } catch (e) { toast(e.message, true); }
  el.disabled = false;
}

async function zvolZapas(id) { vyberZapas(id); hooky.prekresli(); await pripravZnaky(); hooky.prekresli(); }

/** Nahoře nejbližší zápas každého týmu, zbytek sbalený po týmech. */
function vyberOkno() {
  const ted = Date.now(), l = zapasy().slice().sort((a, b) => U.cas(a) - U.cas(b)), brzy = U.nejblizsiZapasy(l, ted), dalsi = l.filter((z) => U.cas(z) > ted && brzy.indexOf(z) < 0), drive = l.filter((z) => U.cas(z) <= ted && brzy.indexOf(z) < 0).reverse();
  const radek = (z) => '<button class="radek' + (z.id === S.zapasId ? ' je' : '') + '" data-a="zvol" data-id="' + esc(z.id) + '"><span><b>' + esc(souper(z)) + '</b><small>' + esc(tymZapasu(z)) + ' · ' + (z.doma ? 'doma' : 'venku') + ' · ' + esc(U.kdyKratce(U.cas(z), ted)) + '</small></span><i>' + esc(skoreText(z)) + '</i></button>';
  const sbalene = (nazev, x) => (x.length ? '<details><summary>' + esc(nazev) + ' <i>' + x.length + '</i></summary><div class="seznam">' + x.map(radek).join('') + '</div></details>' : '');
  const d = okno('<h2>Který zápas?</h2><div class="seznam">' + brzy.map(radek).join('') + '</div>' + [...new Set(dalsi.map(tymZapasu))].map((t) => sbalene(t + ': další', dalsi.filter((z) => tymZapasu(z) === t))).join('') + sbalene('Odehrané', drive) +
    '<button class="tl" data-a="vlastni">' + IKONY.plus + 'Zápas mimo rozpis (příprava, turnaj)</button>', (el) => {
    d.close();
    return el.dataset.a === 'vlastni' ? vlastniOkno() : zvolZapas(el.dataset.id);
  }, 'okno--zapasy');
}

/** Zápas mimo rozlosování: nový, nebo úprava už zadaného (`id`). */
function vlastniOkno(id) {
  const stary = id && zapasy().find((z) => z.id === id && z.vlastni), z = stary || { tym: 'A', doma: true };
  const d = okno('<h2>' + (stary ? 'Upravit zápas' : 'Zápas mimo rozpis') + '</h2><p>Příprava, turnaj nebo mládež. ' + (umi('zapasy') ? 'Uvidí ho každý, kdo Studio používá.' : 'Zůstane v tomhle zařízení.') + '</p><form class="formular">' +
    '<label>Soupeř<input name="souper" required autocomplete="off" value="' + esc(stary ? (z.doma ? z.hoste : z.domaci) : '') + '"></label>' +
    '<label>Tým<select name="tym">' + Object.keys(U.TYMY).concat(U.MLADEZ).map((t) => '<option value="' + t + '"' + (z.tym === t ? ' selected' : '') + '>' + (U.TYMY[t] || t) + '</option>').join('') + '</select></label>' +
    '<label>Kdy<input name="kdy" type="datetime-local" required value="' + esc((z.zacatek || '').slice(0, 16)) + '"></label>' +
    '<label>Kde<select name="doma"><option value="1">Doma</option><option value=""' + (z.doma ? '' : ' selected') + '>Venku</option></select></label>' +
    '<label>Místo<input name="misto" autocomplete="off" placeholder="nepovinné" value="' + esc(z.misto || '') + '"></label><label>Soutěž<input name="soutez" autocomplete="off" placeholder="třeba Přípravný zápas" value="' + esc(z.soutez || '') + '"></label>' +
    '<div class="tlacitka">' + (stary ? '<button type="button" class="tl tl--male" data-a="smazat">Smazat</button>' : '') + '<button class="tl tl--hlavni">Uložit zápas</button></div></form>', async (el) => {
    if (!el.dataset.jiste) { el.dataset.jiste = '1'; el.textContent = umi('zapasy') ? 'Opravdu smazat všem?' : 'Opravdu smazat?'; return; }
    el.disabled = true;
    try { await smazVlastni(stary.id); if (S.zapasId === stary.id) vyberZapas(); d.close(); hooky.prekresli(); } catch (e) { toast(e.message, true); el.disabled = false; }
  });
  $('form', d).addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target)), doma = !!f.doma, nas = 'FK Agro Vnorovy';
    const novy = { id: stary ? stary.id : 'v' + Date.now().toString(36), tym: f.tym, zacatek: f.kdy, domaci: doma ? nas : f.souper.trim(), hoste: doma ? f.souper.trim() : nas, doma, misto: f.misto.trim(), soutez: f.soutez.trim(), vysledek: '', vlastni: true };
    ulozVlastni(novy); vyberZapas(novy.id); d.close(); await pripravZnaky(); hooky.prekresli();
  });
}
export { vlastniOkno };
