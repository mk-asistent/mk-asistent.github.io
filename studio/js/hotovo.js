// Studio – hotový obrázek z editoru: nakreslí ho v plné kvalitě pro zvolené formáty a otevře s ním společné okno vydání.
// Odtud jde sdílet do Instagramu (příběh s nálepkou Odkaz, hudbou, anketou), uložit, zveřejnit hned, naplánovat nebo poslat ke schválení.

import { IKONY } from '../../js/ikony.js';
import { nactiObrazek, ROZMERY } from './kresli.js';
import { naData, otiskObrazku, platnoDoPribehu, umiSdilet, stahniSoubory, prepniDoPribehu } from './ig.js';
import { oknoVydani, naPozadi, volbaZKam, kamZVolby } from './okno_vydani.js';
import { prohlizec, nahledyHtml } from './prohlizec.js';
import { polozka, opravovany, sleduj } from './polozky.js';
import { DRUHY } from './chysta_data.js';
import { S, $, esc, hooky, sablona, hodnotyStrany, pozaStrany, nactiPozu, velkaPoza, kresliStranu, pohybStrany, jeAnimace, nactiPismo, umi, zabalPraci, zapasNeboPrazdny, prubeh, youtube, motor, prevezmi, doFronty, zFronty, smiZverejnit, jePripojeno, ulozPraci, toast, kopiruj } from './jadro.js';
import { nactiPohyb, casKlidu, delkaVidea, zacatekVidea } from './pohyb.js';
import { vyrobVideo } from './video.js';
import * as U from './udaje.js';

const KVALITA = 0.92;
const naBlob = (c, q) => new Promise((ok, ne) => c.toBlob((b) => (b ? ok(b) : ne(new Error('Obrázek se nepodařilo uložit.'))), 'image/jpeg', q));

/** Kam obrázek jde: příběh vždycky, příspěvek jen když na něj vzhled má rozvržení. Karusel je příspěvek pokaždé. */
export function kamJde(p) {
  const s = sablona(p.strany[0].sablona) || {};
  return { pribeh: p.druh !== 'karusel' || !jePripojeno() || umi('oznacit'), prispevek: p.druh === 'karusel' || !!s.prispevek || jeAnimace(p) };
}
/** Volba Kam rozdělané práce, srovnaná s tím, co vzhled umí. */
export function volbaPrace(p) {
  const jde = kamJde(p), v = volbaZKam(p.kam || (p.druh === 'pribeh' ? 'pribeh' : 'prispevek'));
  v.pribeh = v.pribeh && jde.pribeh; v.prispevek = (v.prispevek && jde.prispevek) || p.druh === 'karusel';
  if (!v.pribeh && !v.prispevek) v[jde.prispevek ? 'prispevek' : 'pribeh'] = true;
  return v;
}

/** Které strany karuselu jdou do příběhu: označené v pořadí karuselu, bez označení první. Starší motor umí jen jednu. */
const doPribehu = (p) => { const l = U.vybraneStrany(p); return !l.length ? [0] : umi('pribehy') ? l : l.slice(0, 1); };
/** Bez velké pózy by panter na obrázku i ve videu chyběl nebo byl rozmazaný. */
async function pozaVen(poza) {
  await nactiPozu(poza);
  if (poza && !velkaPoza(poza)) throw new Error('Nenačetl se panter. Zkontroluj signál a zkus to znovu.');
}
/** Strany práce v jednom formátu jako soubory. Kreslí se dopředu: iPhone sdílení pustí jen přímo v klepnutí, bez čekání. */
async function priprav(p, kde) {
  if (!(await nactiPismo())) throw new Error('Nenačetlo se klubové písmo a obrázek by vypadal jinak. Zkontroluj signál a otevři Studio znovu.');
  const druh = kde === 'pribeh' ? 'pribeh' : p.druh === 'karusel' ? 'karusel' : 'prispevek', c = document.createElement('canvas'), soubory = [], zaklad = 'vnorovy-' + sablona(p.strany[0].sablona).id.replace(/_/g, '-');
  const strany = kde === 'pribeh' ? doPribehu(p).map((i) => p.strany[i]) : p.strany;
  for (const s of strany) await pozaVen(pozaStrany(s, kde === 'pribeh' && !sablona(s.sablona).pribeh ? 'prispevek' : druh, p.zapas));
  for (let i = 0; i < strany.length; i++) {
    const naVysku = kde !== 'pribeh' || !!sablona(strany[i].sablona).pribeh; // vzhled bez rozvržení na výšku půjde celý na rozmazaném pozadí
    kresliStranu(c, strany[i], naVysku ? druh : 'prispevek', {}, p.zapas);
    const b = await naBlob(naVysku ? c : platnoDoPribehu(c), KVALITA);
    soubory.push(new File([b], zaklad + (kde === 'pribeh' ? '-pribeh' : '') + (strany.length > 1 ? '-' + (i + 1) : '') + '.jpg', { type: 'image/jpeg' }));
  }
  return { soubory, urls: soubory.map((s) => URL.createObjectURL(s)) };
}
/** Animovaný panter: krátké video na výšku a jeho úvodní snímek. Stejné video jde do příběhu i mezi příspěvky (jako reel). */
async function pripravVideo(p, naPostup, signal) {
  if (!(await nactiPismo())) throw new Error('Nenačetlo se klubové písmo a video by vypadalo jinak. Zkontroluj signál a otevři Studio znovu.');
  const st = p.strany[0], poza = pozaStrany(st, 'pribeh', p.zapas); await pozaVen(poza);
  const pohyb = await nactiPohyb(poza);
  if (!pohyb) throw new Error('Pohyb pantera se nenačetl. Zkontroluj signál a zkus to znovu.');
  const vrstvy = pohybStrany(st, 'pribeh', {}, p.zapas), c = document.createElement('canvas'), [W, H] = ROZMERY.pribeh, nazev = 'vnorovy-' + sablona(st.sablona).id.replace(/_/g, '-');
  c.width = W; c.height = H; vrstvy.kresli(c.getContext('2d'), casKlidu(pohyb));
  const obal = new File([await naBlob(c, KVALITA)], nazev + '.jpg', { type: 'image/jpeg' });
  try {
    const b = await vyrobVideo({ sirka: W, vyska: H, fps: 30, sekund: delkaVidea(pohyb), nakresli: (ctx, t) => vrstvy.kresli(ctx, t + zacatekVidea(pohyb)), naPostup, signal }), f = new File([b], nazev + '.mp4', { type: 'video/mp4' });
    return { soubory: [f], urls: [URL.createObjectURL(f)], obal };
  } finally { vrstvy.zahod(); }
}
async function malyNahled(soubor) {
  const url = URL.createObjectURL(soubor), m = document.createElement('canvas');
  try { const i = await nactiObrazek(url); m.width = 270; m.height = Math.round(270 * i.height / i.width); m.getContext('2d').drawImage(i, 0, 0, m.width, m.height); return m.toDataURL('image/jpeg', 0.6); } finally { URL.revokeObjectURL(url); }
}

/** Proč obrázek ještě nejde pustit ven: povinná fotka, nezadané skóre, výhra u jiného výsledku. */
function coChybi() {
  const p = S.prace, z = zapasNeboPrazdny(p.zapas), sk = U.skoreZapasu(z, prubeh(z.id)), v = U.vysledekProNas(z, prubeh(z.id));
  for (let i = 0; i < p.strany.length; i++) {
    const s = p.strany[i], t = sablona(s.sablona), kde = p.strany.length > 1 ? 'Strana ' + (i + 1) + ': ' : '', h = hodnotyStrany(s, p.zapas);
    if ((t.pole || []).indexOf('foto') >= 0 && !(s.fotky[0] && S.fotky.get(s.fotky[0].id))) return kde + 'chybí fotka. Klepni do obrázku a vyber ji.';
    if (U.maPole(t, 'zapasy') && !h.zapasy.length) return kde + 'není tu žádný zápas.';
    if (U.maPole(t, 'tabulka') && !h.tabulka) return kde + 'tabulka tohohle týmu není načtená.';
    if (U.maSkore(t) && !sk) return kde + 'není zadané skóre.';
    if (t.skupina === 'gol' && !(z.doma ? sk[0] : sk[1])) return kde + 've skóre ještě není náš gól. Přičti ho v části Skóre.';
    if (!U.hodiSeVysledku(t, v)) return kde + 'k výsledku ' + sk.join(':') + ' tahle šablona nesedí. Vyber jiný vzhled.';
  }
  return '';
}
/** Poslední kontrola před zveřejněním: řekne výsledek slovy. */
function otazka(p) {
  const z = zapasNeboPrazdny(p.zapas), veta = p.strany.map((s) => U.vetaVysledku(sablona(s.sablona), z, prubeh(z.id), hodnotyStrany(s, p.zapas).souper)).find(Boolean);
  return veta ? veta + '. Zveřejnit?' : 'Opravdu zveřejnit na klubový účet?';
}
/** Jak se věc jmenuje v seznamech: k čemu je a ke kterému zápasu, ne jak se jmenuje vzhled. */
export function nazevPrace(p) {
  const s = sablona(p.strany[0].sablona), h = hodnotyStrany(p.strany[0], p.zapas), z = zapasNeboPrazdny(p.zapas);
  const co = p.strany.length > 1 ? 'Karusel' : U.kCemu(s), ke = s.skupina === 'vikend' ? h.datum : s.skupina === 'klub' || (p.druh === 'karusel' && !z.id) ? h.jmeno || h.nadpis : z.id ? (U.TYMY[z.tym] || z.tym) + ' – ' + h.souper : '';
  return (co + (ke ? ' · ' + ke : '')).slice(0, 80);
}

/** `w` = hodnoty, se kterými se to minule nepodařilo poslat. */
export async function otevriHotovo(w) {
  const p = S.prace, chybi = coChybi();
  if (chybi) return toast(chybi.charAt(0).toUpperCase() + chybi.slice(1), true);
  const s = sablona(p.strany[0].sablona), z = zapasNeboPrazdny(p.zapas), h = hodnotyStrany(p.strany[0], p.zapas), navrhy = U.popisky(s, h, z), jde = kamJde(p), sit = jePripojeno(), ted = Date.now();
  // nepřepsaný návrh se drží skóre a údajů; vlastní text zůstává a jen upozorní na starý výsledek
  if (!p.popisek && p.navrh === undefined) p.navrh = 0;
  if (p.navrh !== undefined) p.popisek = navrhy[p.navrh];
  const stareSkore = p.navrh === undefined && U.maSkore(s) && p.skorePopisku && p.skorePopisku !== h.skore && p.popisek.indexOf(p.skorePopisku) >= 0;
  const mel = p.nahrazuje, puvodni = opravovany(p), st = puvodni && ((puvodni.plan || {}).stav || 'navrh'), y = youtube();
  const vhodny = p.kdy === undefined ? U.vhodnyCas(s.skupina, z, ted) : p.kdy;
  if (mel && !puvodni) p.puvodniVyslo = true; // zůstane u práce, ať se to neztratí zavřením okna
  const ven = {}, veta = otazka(p), hybe = jeAnimace(p), stop = new AbortController(); // ven = { pribeh?, prispevek?, video?: { soubory, urls } }
  let skupiny = [];

  const nahledVidea = (kde, tl) => {
    if (!ven.video) vyrob();
    const o = ven.video;
    skupiny = [{ id: 'video' }];
    if ($('video', kde)) return; // změna Kam video nepřeruší
    kde.innerHTML = '<section class="vyd__format"><h3>Video</h3><div class="vyd__jeden">' + (o.urls ? '<video src="' + o.urls[0] + '" autoplay loop muted playsinline controls></video>' : o.chyba ? '<p class="hlaska hlaska--pozor"><span>' + esc(o.chyba) + '</span><button type="button" class="tl tl--male" data-a="video-znovu">Zkusit znovu</button></p>' : '<div class="kostra kostra--pribeh"></div><p class="drobne" data-postup>Vyrábím video…</p>') + '</div><div class="vyd__akce">' + tl('video') + '</div></section>';
  };
  const vyrob = () => {
    const moje = ven.video = {};
    moje.slib = (async () => {
      await new Promise((ok) => setTimeout(ok, 30)); // okno se nejdřív ukáže
      const r = await pripravVideo(p, (x) => { const e = d && $('[data-postup]', d); if (e) e.textContent = 'Vyrábím video… ' + Math.round(x * 100) + ' %'; }, stop.signal);
      ven.video = r; if (d.isConnected) d.vydani.nahled();
      return r;
    })();
    moje.slib.catch((e) => { if (e.name !== 'AbortError' && d.isConnected) { ven.video = { chyba: e.message }; d.vydani.nahled(); } });
  };
  const nahled = (kde, v) => {
    const tl = (k) => { const o = ven[k], je = o && o.soubory; return (!je || umiSdilet(o.soubory) ? '<button type="button" class="tl tl--male" data-a="sdilet" data-id="' + k + '"' + (je ? '' : ' disabled') + '>' + IKONY.odeslat + 'Sdílet</button>' : '') + '<button type="button" class="tl tl--male" data-a="ulozit" data-id="' + k + '"' + (je ? '' : ' disabled') + '>' + IKONY.stahnout + 'Stáhnout</button>'; };
    if (hybe) return nahledVidea(kde, tl);
    const obr = (k) => (ven[k] && ven[k].urls) || (k === 'pribeh' ? doPribehu(p) : p.strany).map(() => '');
    skupiny = [v.pribeh ? { id: 'pribeh', nazev: 'Příběh', obrazky: obr('pribeh'), akce: tl('pribeh') } : null, v.prispevek ? { id: 'prispevek', nazev: p.druh === 'karusel' ? 'Karusel' : 'Příspěvek', obrazky: obr('prispevek'), akce: tl('prispevek'), pribeh: p.druh === 'karusel' && v.pribeh && p.strany.length > 1 ? doPribehu(p) : undefined } : null].filter(Boolean);
    kde.innerHTML = nahledyHtml(skupiny);
    skupiny.forEach((x) => { if (!ven[x.id]) nakresli(x.id); });
  };
  // `slib` = ještě se kreslí; na tlačítko se kvůli tomu nečeká, odeslání si na obrázky počká samo
  const nakresli = (k) => {
    const moje = ven[k] = {};
    moje.slib = (async () => {
      await new Promise((ok) => setTimeout(ok, 30));
      const r = await priprav(p, k);
      if (ven[k] === moje) ven[k] = r; else r.urls.forEach((u) => URL.revokeObjectURL(u));
      if (d.isConnected) d.vydani.nahled();
      return r;
    })();
    moje.slib.catch((e) => d.isConnected && toast(e.message, true));
  };

  let d = null, odeslano = false;
  d = oknoVydani({
    klic: 'nove', nazev: nazevPrace(p), meta: [p.druh === 'karusel' ? DRUHY.karusel + ' · ' + p.strany.length + ' ' + (p.strany.length < 5 ? 'strany' : 'stran') : '', puvodni ? 'nahradí to, co už je odeslané' : ''].filter(Boolean).join(' · '),
    stav: st === 'ceka' ? 'plan' : st === 'navrh' && !smiZverejnit() ? 'navrh' : 'novy', jde, pevne: p.druh === 'karusel' ? 'prispevek' : '',
    v: Object.assign(volbaPrace(p), { popisek: p.popisek, ucty: (p.ucty || []).slice(), spolu: (p.spolu || []).slice(), rezim: vhodny > ted ? 'cas' : 'ted', cas: vhodny > ted ? vhodny : ted + 36e5 }, w || {}),
    hlaska: p.puvodniVyslo ? ['pozor', 'Původní obrázek už na Instagramu je. Tohle vyjde jako další příspěvek, původní tam smaž.'] : null,
    navrhy, sUcty: sit && umi('oznacit'), pribehu: () => (hybe ? 1 : doPribehu(p).length), nahled, otazka: () => veta, meni: { kam: true, popisek: true, ucty: true, kdy: sit },
    popisKam: (v) => (hybe ? (v.prispevek ? 'Video vyjde mezi příspěvky jako reel' + (v.pribeh ? ' a hned po něm i v příběhu.' : '.') : 'Hudbu nebo anketu přidáš jen přes Sdílet.') : !jde.prispevek ? 'Tenhle vzhled je jen na výšku, do příspěvku vyber jiný.' : v.pribeh && v.prispevek ? 'Vyjde obojí naráz: nejdřív příspěvek, hned po něm ' + (doPribehu(p).length > 1 ? 'příběhy za sebou.' : 'příběh.') + (p.druh === 'karusel' && umi('pribehy') && doPribehu(p).length < 2 ? ' Do příběhu můžeš označit víc stran.' : '') : v.pribeh ? 'Nálepku, hudbu nebo anketu přidáš jen přes Sdílet.' : ''),
    pred: stareSkore ? '<p class="hlaska hlaska--pozor" data-stare>' + IKONY.pozor + '<span>V popisku je pořád ' + p.skorePopisku + '.</span><button type="button" class="tl tl--male" data-a="popisek-skore">Opravit na ' + h.skore + '</button></p>' : '',
    navic: s.skupina === 'stream' ? '<section class="postup"><h3>Odkaz na přenos</h3>' + (y ? '<p class="drobne">Odkaz jde do příběhu jen jako nálepka: zkopíruj ho, dej Sdílet a v Instagramu přidej nálepku Odkaz.</p><button type="button" class="tl tl--male" data-a="yt">' + IKONY.kopirovat + 'Zkopírovat odkaz</button>' : '<p class="drobne">Ještě není zadaný. Přidáš ho na stránce Zápas.</p>') + '</section>' : '',
    brani: () => (hybe && !umi('video') ? 'Animaci zatím jde jen sdílet nebo stáhnout.' : (ven.video || {}).chyba || ''),
    psal: (v) => { // rozdělané se pamatuje i po zavření okna
      const i = navrhy.indexOf(v.popisek); p.popisek = v.popisek; p.kam = kamZVolby(v); p.ucty = v.ucty; p.spolu = v.spolu;
      if (i >= 0) p.navrh = i; else { delete p.navrh; p.skorePopisku = h.skore; }
      if (v.casZmenen || v.rezim === 'ted') p.kdy = v.rezim === 'ted' ? 0 : v.cas;
      ulozPraci();
    },
    klik(a, el) {
      const k = el.dataset.id;
      if (a === 'zvetsit') return prohlizec(skupiny.find((x) => x.id === el.dataset.skupina).obrazky, +el.dataset.i);
      if (a === 'video-znovu') { delete ven.video; return d.vydani.nahled(); }
      if (a === 'do-pribehu') { p.pribehStrany = prepniDoPribehu(doPribehu(p), +k); delete p.pribehStrana; ulozPraci(); ((ven.pribeh || {}).urls || []).forEach((u) => URL.revokeObjectURL(u)); delete ven.pribeh; return d.vydani.nahled(); }
      if (a === 'sdilet') { // bez jediného await před share()
        return navigator.share({ files: ven[k].soubory }).then(() => toast('Předáno')).catch((e) => { if (e.name !== 'AbortError') toast('Sdílení neprošlo. Podrž prst na obrázku a ulož ho do Fotek.', true); });
      }
      if (a === 'ulozit') return stahniSoubory(ven[k].soubory);
      if (a === 'yt') return kopiruj(y, 'Odkaz');
      if (a === 'popisek-skore') { d.vydani.popisek(p.popisek.split(p.skorePopisku).join(h.skore)); p.skorePopisku = h.skore; return $('[data-stare]', d).remove(); }
    },
    poslat: sit ? (v) => { odeslano = true; posli(p, v, ven, veta); } : null
  });
  d.addEventListener('close', () => odeslano || stop.abort());
  d.addEventListener('close', () => setTimeout(() => Object.values(ven).forEach((x) => (x.urls || []).forEach((u) => URL.revokeObjectURL(u))), 6e4)); // odesílání na pozadí je ještě čte
}

/** Odeslání na pozadí: člověk je hned zpátky na Chystá se a vidí řádek „Ukládám…“. */
function posli(p, v, ven, veta) {
  const smi = smiZverejnit(), jenPribeh = v.kam === 'pribeh', hotove = async (k) => (ven[k] && (ven[k].slib || ven[k])) || priprav(p, k), nazev = nazevPrace(p), druh = jenPribeh ? 'pribeh' : p.strany.length > 1 ? 'karusel' : 'prispevek';
  Object.assign(p, { kam: v.kam, ucty: v.ucty, spolu: v.spolu, kdy: v.hned ? 0 : v.kdy });
  if (p.druh !== 'karusel') p.druh = jenPribeh ? 'pribeh' : p.druh === 'pribeh' && v.kam === 'prispevek' ? 'prispevek' : p.druh;
  hooky.prejdi(umi('plan') ? 'chysta' : 'odeslane');
  naPozadi({ klic: 'nove:' + Date.now(), nazev, nahled: '', druh, kdy: v.kdy, kam: v.kam, ucty: v.ucty.length }, async (r) => {
    const video = ven.video && await hotove('video'), hlavni = video ? { soubory: [video.obal] } : await hotove(jenPribeh ? 'pribeh' : 'prispevek');
    const obrazky = await Promise.all(hlavni.soubory.map(naData)), otisk = await otiskObrazku(obrazky), nahled = await malyNahled(hlavni.soubory[0]);
    r.nahled = nahled; hooky.prekresli();
    const data = { druh, nazev, obrazky, nahled, otisk, popisek: jenPribeh ? '' : v.popisek, kdy: v.kdy };
    if (v.ucty.length) data.oznacit = v.ucty;
    if (v.spolu.length) data.spoluautori = v.spolu;
    if (video) data.video = await naData(video.soubory[0]);
    if (v.kam === 'oboje') {
      const [prvni, ...dalsi] = video ? [true] : await Promise.all((await hotove('pribeh')).soubory.map(naData));
      data.pribeh = prvni; if (dalsi.length) data.pribehDalsi = dalsi;
    }
    if (umi('upravit')) { // ať jde obrázek i po odeslání znovu otevřít a opravit
      const z = zapasNeboPrazdny(p.zapas), sk = U.skoreZapasu(z, prubeh(z.id)), zabaleno = zabalPraci(p);
      Object.assign(data, z.id ? { zapas: z.id } : null, sk && p.strany.some((s) => /^(konec|hrac)$/.test(sablona(s.sablona).skupina)) ? { skore: sk.join(':') } : null, // gól a poločas mají skóre své chvíle, to nezastará
        zabaleno ? { prace: zabaleno } : null, p.nahrazuje ? { nahrazuje: p.nahrazuje } : null); // jestli ještě jde nahradit, rozhodne motor
    }
    const zasilka = { vzniklo: Date.now(), otazka: veta, data }, ulozeno = await doFronty(zasilka); // dřív než odejde: iPhone může stránku kdykoli ukončit
    if (ulozeno) { r.pro = 'fronta:' + zasilka.id; if (p.zasilka && p.zasilka !== zasilka.id) await zFronty(p.zasilka); } // opravená verze nahrazuje tu, která čekala na signál
    try {
      const o = await motor('studioUlozit', data);
      await zFronty(zasilka.id); prevezmi({ polozky: o.polozky }); delete p.zasilka; delete p.nahrazuje; delete p.puvodniVyslo;
      if (S.prace === p && umi('upravit')) S.prace = null; // odeslané se otevírá z Chystá se, ne jako rozdělané
      ulozPraci();
      if (smi && v.hned) sleduj(o.id);
      return !smi ? 'Posláno ke schválení' : v.hned ? 'Zveřejňuji…' : data.nahrazuje ? 'Oprava uložená' : 'Naplánováno na ' + U.kdyKratce(v.kdy, Date.now());
    } catch (e) {
      // bez signálu (nebo se ztracenou odpovědí) zůstane ve frontě a po návratu se nabídne; sám nikdy neodejde
      if (ulozeno && /^(sit|format)$/.test(e.kod)) { toast('Bez signálu. Uložil jsem to, odešleš později.', true); return ''; }
      if (ulozeno) { await zFronty(zasilka.id); r.pro = r.klic; }
      if (/^Původní obrázek mezitím vyšel/.test(e.message)) { delete p.nahrazuje; p.puvodniVyslo = true; ulozPraci(); }
      throw e;
    }
  }, () => { S.prace = p; ulozPraci(); hooky.pokracuj(); otevriHotovo(v); });
}
