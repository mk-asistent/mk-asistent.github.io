// Kreslení šablon Studia na plátno (Canvas 2D). Šablona = data (studio/sablony.json): seznam vrstev pro formát
// `pribeh` 1080 × 1920 nebo `prispevek` 1080 × 1350. Kreslí se vždy v plné velikosti, náhled zmenšuje CSS.
// Jen věci, které umí i starší Safari: žádné ctx.filter ani letterSpacing, prolínání přes globalCompositeOperation.

import { radkyKolem } from './tabulka.js';
import { hotovyPohyb, kresliSnimek } from './pohyb.js';

export const ROZMERY = { pribeh: [1080, 1920], prispevek: [1080, 1350] };
export const PISMO = '"Barlow Condensed","Arial Narrow",sans-serif';
const SKLON = Math.tan(8 * Math.PI / 180); // −8° jako písmo
const VERZALKY = 0.7;                      // výška verzálek Barlow Condensed vůči velikosti písma
const UCARI = 0.92;                        // účaří od horní hrany řádku (řádkování 1,04 – tak má y vrstva text)
const BARVY = { cervena: '#dc202c', tmavocervena: '#a6101c', inkoust: '#101115', bila: '#f7f7f4', papir: '#f0f0ed', seda: '#b8bbc0' };
const PRUHY = ['#b91a25', '#17181d', '#d91e29', '#141519', '#c61b26', '#17181c', '#aa1420'];
const STINY = {
  kontakt: [[2, 4, 5, 'rgba(0,0,0,.42)']],
  mekky: [[8, 17, 26, 'rgba(0,0,0,.36)']],
  zvedni: [[8, 17, 26, 'rgba(0,0,0,.36)'], [2, 4, 5, 'rgba(0,0,0,.42)']]
};

const barva = (b, jinak) => BARVY[b] || b || jinak || BARVY.bila;

function platno(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h));
  return c;
}

// ---------------------------------------------------------------- texty a podmínky

/** Doplní {zástupce}. Úsek mezi „ · “, kterému hodnota chybí, vypadne; text bez jediné hodnoty je prázdný. */
export function doplnText(vzor, h) {
  const useky = String(vzor == null ? '' : vzor).split(' · ').map((u) => {
    let chybi = false;
    const t = u.replace(/\{(\w+)\}/g, (m, k) => {
      const v = h[k];
      if (v === undefined || v === null || v === '') { chybi = true; return ''; }
      return String(v);
    });
    return chybi ? '' : t;
  });
  return useky.filter((u) => u.trim()).join(' · ');
}

export function plati(kdyz, h) {
  if (!kdyz) return true;
  return [].concat(kdyz).every((k) => {
    const ne = k[0] === '!', v = h[ne ? k.slice(1) : k];
    const je = Array.isArray(v) ? v.length > 0 : v !== undefined && v !== null && v !== '' && v !== false;
    return ne ? !je : je;
  });
}

const font = (vel, vaha, kurziva) => (kurziva ? 'italic ' : '') + (vaha || 700) + ' ' + vel + 'px ' + PISMO;

function sirkaTextu(ctx, t, mezery) {
  return ctx.measureText(t).width + (mezery ? mezery * Math.max(0, [...t].length - 1) : 0);
}

function pisRadek(ctx, t, x, y, mezery) {
  if (!mezery) { ctx.fillText(t, x, y); return; }
  for (const z of t) { ctx.fillText(z, x, y); x += ctx.measureText(z).width + mezery; }
}

function zalom(ctx, t, w, mezery) {
  const radky = [];
  t.split('\n').forEach((odst) => {
    let r = '';
    odst.split(/\s+/).filter(Boolean).forEach((s) => {
      const z = r ? r + ' ' + s : s;
      if (r && sirkaTextu(ctx, z, mezery) > w) { radky.push(r); r = s; } else r = z;
    });
    radky.push(r);
  });
  return radky;
}

/** Velikost a řádky: nejdřív jeden řádek zmenšený až na min, pak zalomení do `radku`, nakonec cokoli, co se vejde. */
export function vejdi(ctx, t, o) {
  const min = o.min || Math.round(o.vel * 0.6), max = Math.max(1, o.radku || 1), pevne = t.split('\n').length;
  const zkus = (vel, radku) => {
    ctx.font = font(vel, o.vaha, o.kurziva);
    const r = radku === 1 ? [t] : zalom(ctx, t, o.w, o.mezery);
    return r.length <= Math.max(radku, pevne) && r.every((x) => sirkaTextu(ctx, x, o.mezery) <= o.w) ? { vel, radky: r } : null;
  };
  if (pevne === 1) for (let v = o.vel; v >= min; v -= 1) { const r = zkus(v, 1); if (r) return r; }
  if (max > 1 || pevne > 1) for (let v = o.vel; v >= min; v -= 1) { const r = zkus(v, Math.max(max, pevne)); if (r) return r; }
  for (let v = min; v >= 14; v -= 1) { const r = zkus(v, Math.max(max, pevne)); if (r) return r; }
  return zkus(14, 99) || { vel: 14, radky: [t] };
}

/** y = horní hrana řádku; s `h` se text svisle vystředí do výšky; `odVerzalek` = y je horní hrana verzálek (složené vrstvy). */
function textVrstva(ctx, v, h, odVerzalek) {
  let t = doplnText(v.text, h);
  if (!t) return;
  if (v.velka) t = t.toLocaleUpperCase('cs');
  const kurziva = v.kurziva === undefined ? (v.vaha || 700) >= 800 : v.kurziva;
  const r = vejdi(ctx, t, { vel: v.vel, min: v.min, w: v.w, vaha: v.vaha, kurziva, mezery: v.mezery, radku: v.radku });
  ctx.font = font(r.vel, v.vaha, kurziva);
  ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  const krok = r.vel * (v.radkovani || 1.02);
  // zmenšený jednořádkový text zůstane svisle uprostřed původního řádku
  const ucari = v.h ? (v.h + r.vel * VERZALKY - (r.radky.length - 1) * krok) / 2 : odVerzalek ? r.vel * VERZALKY
    : r.radky.length === 1 ? v.vel * UCARI - (v.vel - r.vel) * VERZALKY / 2 : r.vel * UCARI;
  r.radky.forEach((radek, i) => {
    const s = sirkaTextu(ctx, radek, v.mezery);
    const x = v.x + (v.zarov === 'stred' ? (v.w - s) / 2 : v.zarov === 'vpravo' ? v.w - s : 0);
    const y = v.y + ucari + i * krok;
    if (v.objem) objemovyText(ctx, radek, x, y, r.vel, v.mezery, v.barva);
    else { ctx.fillStyle = barva(v.barva); pisRadek(ctx, radek, x, y, v.mezery); }
  });
}

/** Plastické písmo jako skóre v Rozběhu: měkký stín, bok z několika posunutých kopií, líc s přechodem. */
function objemovyText(ctx, t, x, y, vel, mezery, b) {
  const hl = Math.max(2, Math.round(vel * 0.026)), cervene = b === 'cervena' || b === 'tmavocervena';
  const bok = cervene ? ['#5e0a12', '#7d0f19'] : ['#7f8288', '#b3b5b9'];
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = vel * 0.1; ctx.shadowOffsetX = vel * 0.035; ctx.shadowOffsetY = vel * 0.075;
  ctx.fillStyle = bok[0]; pisRadek(ctx, t, x + hl * 0.4, y + hl, mezery);
  ctx.restore();
  for (let i = hl; i >= 1; i--) { ctx.fillStyle = i > hl / 2 ? bok[0] : bok[1]; pisRadek(ctx, t, x + i * 0.4, y + i, mezery); }
  const g = ctx.createLinearGradient(0, y - vel * VERZALKY, 0, y);
  (cervene ? [[0, '#ef3540'], [0.55, '#d61f2b'], [1, '#b31623']] : [[0, '#ffffff'], [0.6, '#f5f5f2'], [1, '#d6d7d9']]).forEach((s) => g.addColorStop(s[0], s[1]));
  ctx.fillStyle = g; pisRadek(ctx, t, x, y, mezery);
}

// ---------------------------------------------------------------- plochy, látka, fotky

function cesta(ctx, v) {
  ctx.beginPath();
  if (v.body) v.body.forEach((b, i) => (i ? ctx.lineTo(b[0], b[1]) : ctx.moveTo(b[0], b[1])));
  else if (v.sikmo) {
    const p = SKLON * v.h / 2;
    [[v.x + p, v.y], [v.x + v.w + p, v.y], [v.x + v.w - p, v.y + v.h], [v.x - p, v.y + v.h]].forEach((b, i) => (i ? ctx.lineTo(b[0], b[1]) : ctx.moveTo(b[0], b[1])));
  } else ctx.rect(v.x, v.y, v.w, v.h);
  ctx.closePath();
}

function obal(v) {
  if (v.body) {
    const x = v.body.map((b) => b[0]), y = v.body.map((b) => b[1]);
    const x0 = Math.min(...x), y0 = Math.min(...y);
    return { x: x0, y: y0, w: Math.max(...x) - x0, h: Math.max(...y) - y0 };
  }
  const p = v.sikmo ? SKLON * v.h / 2 : 0;
  return { x: v.x - p, y: v.y, w: v.w + 2 * p, h: v.h };
}

function prechod(ctx, o, zastavky, uhel) {
  const a = (uhel === undefined ? 180 : uhel) * Math.PI / 180, sx = Math.sin(a), sy = -Math.cos(a);
  const d = (Math.abs(o.w * sx) + Math.abs(o.h * sy)) / 2, cx = o.x + o.w / 2, cy = o.y + o.h / 2;
  const g = ctx.createLinearGradient(cx - sx * d, cy - sy * d, cx + sx * d, cy + sy * d);
  zastavky.forEach((z) => g.addColorStop(Math.min(1, Math.max(0, z[0])), barva(z[1])));
  return g;
}

const latky = new Map();
/** Látka dresu: svislé pruhy −8° a síťovina (hard-light), světlo zleva nahoře. Stejný rozměr se počítá jednou. */
function latka(w, h, d, textura) {
  const pruhu = Math.max(3, d.pruhu || 7), tma = d.tma || 0;
  const klic = [Math.round(w), Math.round(h), pruhu, tma, textura ? 1 : 0].join('x');
  if (latky.has(klic)) return latky.get(klic);
  const c = platno(w, h), x = c.getContext('2d'), s = w / pruhu, p = SKLON * h / 2;
  x.fillStyle = '#15161a'; x.fillRect(0, 0, w, h);
  for (let i = -Math.ceil(p / s) - 1; i < pruhu + Math.ceil(p / s) + 1; i++) {
    x.fillStyle = PRUHY[((i % PRUHY.length) + PRUHY.length) % PRUHY.length];
    x.beginPath(); x.moveTo(i * s + p, 0); x.lineTo((i + 1) * s + p + 1, 0); x.lineTo((i + 1) * s - p + 1, h); x.lineTo(i * s - p, h); x.fill();
  }
  if (textura) {
    x.globalCompositeOperation = 'hard-light'; x.globalAlpha = 0.82;
    const k = Math.max(w / textura.width, h / textura.height), tw = textura.width * k, th = textura.height * k;
    x.drawImage(textura, (w - tw) / 2, (h - th) / 2, tw, th);
    x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
  }
  const o = { x: 0, y: 0, w, h };
  x.fillStyle = prechod(x, o, [[0, 'rgba(255,255,255,.07)'], [0.37, 'rgba(255,255,255,0)'], [0.85, 'rgba(8,9,13,.25)'], [1, 'rgba(8,9,13,.3)']], 130); x.fillRect(0, 0, w, h);
  x.fillStyle = prechod(x, o, [[0, 'rgba(9,10,13,.19)'], [0.2, 'rgba(9,10,13,0)'], [0.77, 'rgba(9,10,13,0)'], [1, 'rgba(9,10,13,.25)']], 90); x.fillRect(0, 0, w, h);
  if (tma) { x.fillStyle = 'rgba(9,10,14,' + tma + ')'; x.fillRect(0, 0, w, h); }
  if (latky.size > 14) latky.delete(latky.keys().next().value);
  latky.set(klic, c);
  return c;
}

function plocha(ctx, v, zdroje) {
  const o = obal(v), vypln = v.vypln || 'inkoust';
  if (vypln.dres) {
    ctx.save(); cesta(ctx, v); ctx.clip();
    ctx.globalAlpha *= vypln.sila === undefined ? 1 : vypln.sila;
    ctx.drawImage(latka(o.w, o.h, vypln, zdroje.dres), o.x, o.y);
    ctx.restore();
    return;
  }
  ctx.fillStyle = vypln.prechod ? prechod(ctx, o, vypln.prechod, vypln.uhel) : barva(vypln);
  cesta(ctx, v); ctx.fill();
}

/** Výřez fotky do plochy: vyplní ji, posun x / y (−1 až 1) hýbe uvnitř přesahu, přiblížení 1 až 4. */
export function vyrezFotky(fw, fh, w, h, u) {
  const p = Math.max(1, (u && u.zoom) || 1), k = Math.max(w / fw, h / fh) * p;
  const dw = fw * k, dh = fh * k;
  const mez = (n) => Math.max(-1, Math.min(1, n || 0));
  return { x: (w - dw) / 2 * (1 + mez(u && u.x)), y: (h - dh) / 2 * (1 + mez(u && u.y)), w: dw, h: dh };
}

function foto(ctx, v, h, volby) {
  const f = (h.fotky || [])[(v.ktera || 1) - 1];
  const o = obal(v);
  ctx.save(); cesta(ctx, v); ctx.clip();
  if (f && f.img && f.cela) {
    // celá fotka bez ořezu: za ní tatáž fotka rozmazaná (zmenšení a zpětné zvětšení)
    const m = platno(24, 24 * o.h / o.w), mx = m.getContext('2d'), k = Math.max(m.width / f.img.width, m.height / f.img.height), k2 = Math.min(o.w / f.img.width, o.h / f.img.height);
    mx.drawImage(f.img, (m.width - f.img.width * k) / 2, (m.height - f.img.height * k) / 2, f.img.width * k, f.img.height * k);
    ctx.imageSmoothingQuality = 'high'; ctx.drawImage(m, o.x, o.y, o.w, o.h);
    ctx.fillStyle = 'rgba(12,13,17,.42)'; ctx.fillRect(o.x, o.y, o.w, o.h);
    ctx.drawImage(f.img, o.x + (o.w - f.img.width * k2) / 2, o.y + (o.h - f.img.height * k2) / 2, f.img.width * k2, f.img.height * k2);
  } else if (f && f.img) {
    const r = vyrezFotky(f.img.width, f.img.height, o.w, o.h, f);
    ctx.drawImage(f.img, o.x + r.x, o.y + r.y, r.w, r.h);
    if (v.seda) { ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = '#808080'; ctx.fillRect(o.x, o.y, o.w, o.h); ctx.globalCompositeOperation = 'source-over'; }
  } else if (volby.nahled) { ctx.fillStyle = '#2b2e35'; ctx.fillRect(o.x, o.y, o.w, o.h); }
  if (v.ztmav) { ctx.fillStyle = prechod(ctx, o, v.ztmav, v.uhel); ctx.fillRect(o.x, o.y, o.w, o.h); }
  ctx.restore();
}

/** Místa na fotky, která se u těchto hodnot opravdu kreslí: [{ktera, x, y, w, h}] – editor podle nich posouvá fotku. */
export function mistaFotek(sablona, format, h) {
  const hodnoty = Object.assign({}, sablona.vychozi, h, { foto: !!(h.fotky && h.fotky[0]), foto2: !!(h.fotky && h.fotky[1]) });
  return (sablona[format] || []).filter((v) => v.t === 'foto' && plati(v.kdyz, hodnoty)).map((v) => Object.assign({ ktera: v.ktera || 1 }, obal(v)));
}

/** Posun fotky tažením o dx, dy bodů plátna: nové x, y (−1 až 1). Kde fotka nepřesahuje, se nehýbe. */
export function posunFotku(f, fw, fh, misto, dx, dy) {
  const r = vyrezFotky(fw, fh, misto.w, misto.h, f), mez = (n) => Math.max(-1, Math.min(1, n));
  const jedna = (ted, d, ram, fotka) => (fotka - ram > 1 ? mez((ted || 0) + d / ((ram - fotka) / 2)) : 0);
  return { x: jedna(f.x, dx, misto.w, r.w), y: jedna(f.y, dy, misto.h, r.h) };
}

// ---------------------------------------------------------------- znaky a panter

function znakDo(ctx, img, nazev, x, y, w, h) {
  if (img) {
    const k = Math.min(w / img.width, h / img.height), dw = img.width * k, dh = img.height * k;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = h * 0.07; ctx.shadowOffsetX = h * 0.015; ctx.shadowOffsetY = h * 0.04;
    ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh); ctx.restore();
    return;
  }
  const r = Math.min(w, h) / 2 * 0.9, zkr = String(nazev || '?').split(/\s+/).map((s) => s[0]).join('').slice(0, 3).toLocaleUpperCase('cs');
  ctx.save(); ctx.fillStyle = '#2a2d34'; ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = Math.max(2, r * 0.05);
  ctx.beginPath(); ctx.arc(x + w / 2, y + h / 2, r, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = BARVY.bila; ctx.font = font(r * 0.85, 800); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(zkr, x + w / 2, y + h / 2 + r * 0.05); ctx.restore();
}

/** Kde panter leží: x, y, w, h podle polohy hrany v obrázku (pantery.json). */
export function mistoPantera(v, m, u, W) {
  const [mw, mh] = m.rozmer, h = v.h, w = h * mw / mh, otoc = !!v.zrcadlit !== !!(u && u.zrcadlit);
  const vod = (px) => (otoc ? 1 - px / mw : px / mw) * w;
  let x = v.x, y = v.y;
  if (v.hrana_y !== undefined && m.hrana_y !== undefined) y = v.hrana_y - m.hrana_y / mh * h;
  if (v.hrana_x !== undefined && m.hrana_x !== undefined) x = v.hrana_x - vod(m.hrana_x);
  if (v.loket && m.bod_lokte) { x = v.loket[0] - vod(m.bod_lokte[0]); y = v.loket[1] - m.bod_lokte[1] / mh * h; }
  if (x === undefined) x = (W - w) / 2;
  if (y === undefined) y = 0;
  return { x, y, w, h, otoc };
}

/** Vrstva s panterem: ze šablony, nebo volný panter, kterého si člověk přidal (kreslí se navrch, `paty` = kde stojí). Panter zpoza dlaždice
 *  (`u.za` = 'nahore' | 'vlevo' | 'vpravo') nese i panel, za kterým stojí; `h` = hodnoty strany (podle nich je panel velký). */
export function vrstvaPantera(sablona, format, u, h) {
  const v = (sablona[format] || []).find((x) => x.t === 'panter');
  const za = u && !u.skryt && u.za, panel = za && hranyPanelu(sablona, h, format);
  if (panel && panel.strany.length) {
    const strana = panel.strany.indexOf(za) < 0 ? panel.strany[0] : za;
    return { t: 'panter', poza: (v && v.poza) || 'gol', za: strana, panel: uvolniStranu(panel, strana, ROZMERY[format][0]), stin: 'zvedni' };
  }
  if (v || !u || !u.pridany) return v || null;
  // šablony s fotkou a šikmým řezem (panterMaly) mají skóre nízko – panter stojí menší pod ním
  const maly = sablona.panterMaly, [paty, vyska] = format === 'pribeh' ? (maly ? [[850, 1890], 380] : [[800, 1850], 540]) : maly ? [[940, 1340], 260] : [[890, 1340], 400];
  return { t: 'panter', poza: 'gol', paty, h: vyska, stin: 'zvedni' };
}
/** Vykukující panter drží hranu šablony: i zvětšený se jí drží, dokud ho člověk neodtáhne jinam. Jde otočit na druhou stranu. */
export const drziHranu = (v, u) => !v.za && /^vykukuje/.test(v.poza) && !(u && u.poza && u.poza !== v.poza);

/** Poloha zvolené pózy. Jiná póza stojí nohama tam, kde stál (nebo se držel) panter šablony; `vel` ji mění od pat, u vykukující od
 *  hrany. dx a dy ho posouvají kamkoli, střed ale zůstane v obrázku (H = výška plátna) – i když se příspěvek změní na příběh. */
export function polohaPantera(v, pozy, u, W, H) {
  u = u || {};
  const poza = u.poza && pozy[u.poza] ? u.poza : v.poza, m = pozy[poza], k = u.vel || 1;
  if (!m) return null;
  if (v.za) return polohaZa(v.panel, v.za, m, u, W, H, poza);
  let r;
  if (drziHranu(v, u)) {
    const w = v.h * m.rozmer[0] / m.rozmer[1];
    r = mistoPantera(Object.assign({}, v, { h: v.h * k }, v.x === undefined ? null : { x: v.x + w * (1 - k) / 2 }, v.y === undefined ? null : { y: v.y + v.h * (1 - k) / 2 }), m, u, W);
  } else {
    if (poza === v.poza && !v.paty) r = mistoPantera(v, m, u, W);
    else {
      let p = v.paty;
      if (!p) { const o = mistoPantera(v, pozy[v.poza], null, W); p = [o.x + o.w / 2, v.hrana_y !== undefined ? v.hrana_y : o.y + o.h]; }
      const h = v.h * (/^vykukuje/.test(v.poza) ? 1.6 : 1), w = h * m.rozmer[0] / m.rozmer[1];
      r = { x: p[0] - w / 2, y: p[1] - h, w, h, otoc: false };
    }
    r = { x: r.x + r.w * (1 - k) / 2, y: r.y + r.h * (1 - k), w: r.w * k, h: r.h * k, otoc: r.otoc };
  }
  const posun = (d, stred, max) => (d ? Math.max(0, Math.min(max, stred + d)) - stred : 0), dx = posun(u.dx, r.x + r.w / 2, W), dy = posun(u.dy, r.y + r.h / 2, H || Infinity);
  return { x: r.x + dx, y: r.y + dy, w: r.w, h: r.h, otoc: r.otoc, poza, dx, dy };
}
/** Odtažený panter leží navrch, jinak by se ztratil za pruhem nebo tabulí. Vykukující posunutý jen do strany se dál drží hrany. */
export const panterNavrch = (v, u) => !!(v && u && !v.za && (v.paty || u.dy || (u.dx && !drziHranu(v, u))));

/** Číslo do plošky na dresu (čtyři rohy v bodech obrázku, pantery.json `cislo`). Ploška je malá, stačí rovnoběžník. */
function cisloNaDres(ctx, c, cislo) {
  const pul = (a, b, c2, d, i) => (a[i] - b[i] + c2[i] - d[i]) / 2;
  const x = [0, 1].map((i) => pul(c[1], c[0], c[2], c[3], i)), y = [0, 1].map((i) => pul(c[3], c[0], c[2], c[1], i)), s = [0, 1].map((i) => (c[0][i] + c[1][i] + c[2][i] + c[3][i]) / 4);
  ctx.transform(x[0] / 100, x[1] / 100, y[0] / 100, y[1] / 100, s[0] - (x[0] + y[0]) / 2, s[1] - (x[1] + y[1]) / 2);
  ctx.fillStyle = BARVY.bila; ctx.font = font(128, 800); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.fillText(String(cislo), 50, 50 + 128 * VERZALKY / 2, 104);
}

/** Panter i se stínem. `cas` (ms) = snímek pohybu, když ho póza má a je načtený, jinak statický obrázek; panter zpoza dlaždice se
 *  ořízne jejím tvarem. Kreslí se nejdřív zvlášť do plátna velkého jako on – stín pak platí pro celek a v pohybu to stíhá i telefon. */
function panter(ctx, v, h, zdroje, cas, W, H) {
  const pozy = zdroje.pantery || {};
  let u = h.panter || {};
  if (u.skryt) return;
  if (u.poza && !(pozy[u.poza] || {}).img) u = Object.assign({}, u, { poza: '' }); // ještě se načítá – zatím panter šablony
  const r = polohaPantera(v, pozy, u, W, H), m = r && pozy[r.poza];
  if (!m || !m.img) return;
  const p = cas === undefined ? null : hotovyPohyb(r.poza), [mw, mh] = m.rozmer, kx = r.w / mw, ky = r.h / mh, ram = p ? p.ram : [0, 0, mw, mh];
  const a = (r.uhel || 0) * Math.PI / 180, sx = r.x + r.w / 2, sy = r.y + r.h / 2;
  const rohy = [[0, 0], [1, 0], [0, 1], [1, 1]].map(([i, j]) => {
    const x = (r.otoc ? r.x + r.w - (ram[0] + i * ram[2]) * kx : r.x + (ram[0] + i * ram[2]) * kx) - sx, y = r.y + (ram[1] + j * ram[3]) * ky - sy;
    return [sx + x * Math.cos(a) - y * Math.sin(a), sy + x * Math.sin(a) + y * Math.cos(a)];
  });
  // jen kus, který je v obrázku (a kousek kolem, odkud ještě dopadne stín)
  const mez = (i, max) => [Math.floor(Math.max(-40, Math.min(...rohy.map((b) => b[i])) - 2)), Math.ceil(Math.min(max + 40, Math.max(...rohy.map((b) => b[i])) + 2))];
  const [x0, x1] = mez(0, W), [y0, y1] = mez(1, H);
  if (x1 <= x0 || y1 <= y0) return;
  const k = ctx.canvas.width / W, c = pomocne('panter', Math.ceil((x1 - x0) * k), Math.ceil((y1 - y0) * k)); // na menším plátně i míň práce
  c.scale(k, k); c.translate(-x0, -y0);
  c.save();
  if (a) { c.translate(sx, sy); c.rotate(a); c.translate(-sx, -sy); }
  if (r.otoc) { c.translate(r.x + r.w, r.y); c.scale(-kx, ky); } else { c.translate(r.x, r.y); c.scale(kx, ky); }
  let cislo = m.cislo;
  if (p) {
    const s = kresliSnimek(c, p, cas);
    cislo = p.cislo && p.cislo[s.i];
    if (cislo) { c.translate(ram[0], ram[1]); c.scale(ram[2] / s.w, ram[3] / s.h); }
  } else c.drawImage(m.img, 0, 0, mw, mh);
  if (cislo && u.cislo && !r.otoc) cisloNaDres(c, cislo, u.cislo);
  c.restore();
  if (v.za) stinHrany(c, v.panel, v.za, r, W, H);
  const otisk = () => ctx.drawImage(c.canvas, x0, y0, c.canvas.width / k, c.canvas.height / k);
  ctx.save();
  if (v.za) mimoPanel(ctx, v.panel, v.za, h, W, H);
  (STINY[v.stin] || []).forEach((s) => {
    ctx.save(); ctx.shadowOffsetX = s[0] * k; ctx.shadowOffsetY = s[1] * k; ctx.shadowBlur = s[2] * k; ctx.shadowColor = s[3]; // stín se s plátnem sám nezmenšuje
    otisk(); ctx.restore();
  });
  if (!STINY[v.stin]) otisk();
  ctx.restore();
}

// ---------------------------------------------------------------- panter zpoza dlaždice

/** Kde je v šabloně panel, za který se panter schová: { x, y, w, h, strany } (strany = odkud může vykouknout), nebo null. Panel = karty
 *  zápasů, tabulka nebo plocha pod skóre, sestavou či seznamem; u šikmého řezu pod fotkou drží panter řez. */
export function hranyPanelu(sablona, h, format) {
  const [W, H] = ROZMERY[format], hodnoty = sVychozimi(sablona, h || {}), vrstvy = sablona[format] || [];
  const jde = vrstvy.map((v, i) => ({ v, i })).filter((x) => plati(x.v.kdyz, hodnoty)), p = (vrstvy.find((v) => v.t === 'panter') || {});
  const sam = jde.find((x) => /^(karty|tabulka|hriste)$/.test(x.v.t));
  let n = sam && Object.assign({}, sam, { o: obalTvaru(sam.v, hodnoty) });
  if (!n) {
    const plochy = jde.filter(({ v }) => v.t === 'plocha' && !v.sikmo && !v.vytrat && !(v.vypln && v.vypln.dres)).map((x) => Object.assign({ o: obal(x.v) }, x))
      .filter(({ o }) => o.y > H * 0.2 && o.h >= H * 0.06 && o.w > W * 0.4);
    const pod = (t) => { const x = jde.find((y) => y.v.t === t); return x && plochy.filter(({ o, i }) => i < x.i && x.v.x >= o.x && x.v.x + x.v.w <= o.x + o.w && x.v.y >= o.y && x.v.y + x.v.h / 2 <= o.y + o.h).pop(); };
    n = plochy.find(({ o }) => p.hrana_y !== undefined ? o.y === p.hrana_y : p.hrana_x !== undefined && o.x + o.w === p.hrana_x) || pod('tabule') || pod('zapasy') || pod('seznam')
      || plochy.filter(({ v }) => v.stin === 'zvedni' || v.body).sort((a, b) => b.o.w * b.o.h - a.o.w * a.o.h)[0];
  }
  if (!n || !n.o.w) return null;
  const { o, v, i } = n, strany = (o.y > H * 0.14 ? ['nahore'] : []).concat(!v.body && o.x >= 20 ? ['vlevo'] : [], !v.body && o.x + o.w <= W - 20 ? ['vpravo'] : []);
  return { x: o.x, y: o.y, w: o.w, h: o.h, strany, vrstva: v, body: v.body, puvodni: o, volno: volnoNad(vrstvy, v, hodnoty, o, W) };
}

/** Kam nad panelem postavit pantera, aby nezakryl nadpis ani čas: nejradši vpravo (osm desetin šířky), jinak kde překáží nejmíň. */
function volnoNad(vrstvy, panel, h, o, W) {
  const c = pomocne('mereni', 1, 1), texty = vrstvy.filter((v) => v.t === 'text' && v.w && v.y < o.y && plati(v.kdyz, h)).map((v) => {
    const t = doplnText(v.text, h), kurziva = v.kurziva === undefined ? (v.vaha || 700) >= 800 : v.kurziva, r = vejdi(c, v.velka ? t.toLocaleUpperCase('cs') : t, { vel: v.vel, min: v.min, w: v.w, vaha: v.vaha, kurziva, mezery: v.mezery, radku: v.radku });
    c.font = font(r.vel, v.vaha, kurziva);
    const w = t ? Math.max(...r.radky.map((x) => sirkaTextu(c, x, v.mezery))) : 0;
    return { x: v.x + (v.zarov === 'stred' ? (v.w - w) / 2 : v.zarov === 'vpravo' ? v.w - w : 0), y: v.y, w, h: w && r.radky.length * r.vel };
  });
  if (panel.jak === 'misto') texty.push({ x: panel.x, y: panel.y, w: panel.w * 0.84, h: panel.tab - panel.y });
  const cena = (x) => Math.abs(x - o.x - o.w * 0.8) * 20 + texty.reduce((s, t) => s + Math.max(0, Math.min(x + 125, t.x + t.w) - Math.max(x - 125, t.x)) * Math.max(0, Math.min(o.y, t.y + t.h) - Math.max(o.y - 240, t.y)), 0);
  let nej = null;
  for (let x = Math.min(o.x + o.w, W) - 130; x >= Math.max(0, o.x) + 130; x -= 20) if (nej === null || cena(x) < cena(nej)) nej = x;
  return nej === null ? o.x + o.w / 2 : nej;
}

/** Kolik místa vedle panelu má panter zboku aspoň mít; když tam tolik není, panel se zúží na druhou stranu. */
const MISTO_ZBOKU = 196;
function uvolniStranu(p, strana, W) {
  if (strana === 'nahore') return p;
  const volno = strana === 'vlevo' ? p.x : W - p.x - p.w, uber = Math.max(0, MISTO_ZBOKU - volno), k = (p.w - uber) / p.w, px = strana === 'vlevo' ? p.x + p.w : p.x, py = p.y + p.h / 2;
  return !uber ? p : Object.assign({}, p, { x: strana === 'vlevo' ? p.x + uber : p.x, w: p.w - uber, y: py - p.h * k / 2, h: p.h * k, zmena: { k, px, py } });
}
/** Vrstva leží na panelu, takže se s ním zmenší. */
function naPanelu(v, p) {
  const o = v.body ? obal(v) : { x: v.x, y: v.y, w: v.w || 0, h: v.h || 0 }, q = p.puvodni;
  return o.x >= q.x - 2 && o.x + o.w <= q.x + q.w + 2 && o.y >= q.y - 2 && o.y + Math.min(o.h, 20) <= q.y + q.h + 2;
}

/** Horní hrana panelu v místě x (u šikmého řezu se mění). */
function vrchPanelu(p, x) {
  if (!p.body) return p.y;
  const y = p.body.map((b, i) => [b, p.body[(i + 1) % p.body.length]]).filter(([a, b]) => a[0] !== b[0] && x >= Math.min(a[0], b[0]) && x <= Math.max(a[0], b[0])).map(([a, b]) => a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]));
  return y.length ? Math.min(...y) : p.y;
}

/** Poloha pantera za panelem. Hranu drží pořád: `vel` ho zvětší, dx a dy ho posunou podél hrany a víc nebo míň vytáhnou. Póza s vlastní hranou
 *  (`hrana_y`, `hrana_x`) se schová přesně po ni, stojící zhruba od pasu dolů; zboku se stojící nakloní, ať je vidět hlava. */
export function polohaZa(p, strana, m, u, W, H, poza) {
  const [mw, mh] = m.rozmer, k = (u && u.vel) || 1, mez = (n, od, po) => Math.max(od, Math.min(Math.max(od, po), n)), vysoky = H > 1500;
  if (strana === 'nahore') {
    const podil = m.hrana_y !== undefined ? m.hrana_y / mh : 0.52, V = Math.min(vysoky ? 252 : 216, m.hrana_y !== undefined ? 400 * m.hrana_y / mw : 999) * k, h = V / podil, w = h * mw / mh;
    const vychozi = p.volno, cx = mez(vychozi + ((u && u.dx) || 0), p.x + Math.min(w * 0.3, p.w / 2), p.x + p.w - Math.min(w * 0.3, p.w / 2));
    const hrana = vrchPanelu(p, cx), videt = mez(V - ((u && u.dy) || 0), V * 0.3, m.hrana_y !== undefined ? V : h * 0.97);
    return { x: cx - w / 2, y: hrana - videt, w, h, otoc: false, poza, dx: cx - vychozi, dy: V - videt };
  }
  const vlevo = strana === 'vlevo', hrana = vlevo ? p.x : p.x + p.w, s = vlevo ? -1 : 1, svou = m.hrana_x !== undefined;
  const h = (vysoky ? 430 : 380) * k, w = h * mw / mh, otoc = svou && !vlevo; // pózy s hranou vykukují doleva
  const ven = svou ? w * m.hrana_x / mw : w * 0.62, uhel = svou ? 0 : s * 16;
  const vychozi = Math.min(p.y + Math.min(p.h * 0.42, h * 0.75), p.y + p.h - h * 0.48), cy = mez(vychozi + ((u && u.dy) || 0), p.y - h * 0.1, p.y + p.h); // u nízkého panelu stojí na jeho spodku
  const videt = mez(ven + s * ((u && u.dx) || 0), ven * 0.4, svou ? ven : w * 0.92);
  return { x: vlevo ? hrana - videt : hrana + videt - w, y: cy - h / 2, w, h, otoc, uhel, poza, dx: s * (videt - ven), dy: cy - vychozi };
}

/** Tvar panelu jako seznam kusů { x, y, w, h, r } (karty, tabulka), jinak mnohoúhelník { body }. */
function tvarPanelu(v, h) {
  if (v.t === 'karty') {
    const m = rozmistiKarty(Math.min(MAX_KARET, (h.zapasy || []).length || 1), v.w, v.h);
    return m.map((k) => ({ x: v.x + k.x, y: v.y + k.y, w: k.w, h: k.h, r: rohKaret(m.sloupcu) }));
  }
  if (v.t === 'tabulka') { const m = mistoTabulky(v, h); return m ? [{ x: v.x, y: m.y, w: v.w, h: m.vyska, r: 24 }] : []; }
  return [{ body: v.body || [[v.x, v.y], [v.x + v.w, v.y], [v.x + v.w, v.y + v.h], [v.x, v.y + v.h]] }];
}
function obalTvaru(v, h) {
  const k = tvarPanelu(v, h);
  return obal({ body: k.length ? [].concat(...k.map((q) => q.body || [[q.x, q.y], [q.x + q.w, q.y + q.h]])) : [[0, 0]] });
}

/** Ořez „všude kromě panelu“: panter pod ním neprosvítá ani skrz průhlednou dlaždici a nevyleze na druhé straně. */
function mimoPanel(ctx, p, strana, h, W, H) {
  ctx.beginPath();
  ctx.rect(strana === 'vpravo' ? p.x : -99, -99, strana === 'vlevo' ? p.x + p.w + 99 : W + 198, strana === 'nahore' ? p.y + p.h + 99 : H + 198);
  ctx.save();
  if (p.zmena) zmensi(ctx, p.zmena);
  tvarPanelu(p.vrstva, h).forEach((k) => {
    if (!k.body) { zaobleny(ctx, k.x, k.y, k.w, k.h, k.r); return; }
    k.body.forEach((b, i) => (i ? ctx.lineTo(b[0], b[1]) : ctx.moveTo(b[0], b[1]))); ctx.closePath();
  });
  ctx.restore();
  ctx.clip('evenodd');
}
const zmensi = (ctx, z) => { ctx.translate(z.px, z.py); ctx.scale(z.k, z.k); ctx.translate(-z.px, -z.py); };

/** Kousek nad hranou je panter trochu tmavší, jako by na něj dlaždice vrhala stín – jinak vypadá nalepený před ní. */
function stinHrany(ctx, p, strana, r, W, H) {
  let a, n;
  if (strana === 'nahore') { const x0 = r.x, x1 = r.x + r.w, y0 = vrchPanelu(p, Math.max(p.x, x0)), y1 = vrchPanelu(p, Math.min(p.x + p.w, x1)), d = Math.hypot(x1 - x0, y1 - y0); a = [x0, y0]; n = [(y1 - y0) / d, -(x1 - x0) / d]; }
  else { a = [strana === 'vlevo' ? p.x : p.x + p.w, 0]; n = [strana === 'vlevo' ? -1 : 1, 0]; }
  const g = ctx.createLinearGradient(a[0], a[1], a[0] + n[0] * 54, a[1] + n[1] * 54);
  g.addColorStop(0, 'rgba(6,7,10,.5)'); g.addColorStop(1, 'rgba(6,7,10,0)');
  ctx.save(); ctx.globalCompositeOperation = 'source-atop'; ctx.fillStyle = g; ctx.fillRect(-40, -40, W + 80, H + 80); ctx.restore();
}

// ---------------------------------------------------------------- složené vrstvy

const T = (ctx, h, v) => textVrstva(ctx, v, h, true);

/** Znak a název klubu, pod ním tým (`pod`); bez týmu je název svisle uprostřed znaku. */
function hlavicka(ctx, v, h) {
  const pod = doplnText(v.pod, h);
  znakDo(ctx, h.znaky && h.znaky.nas, h.nas, v.x, v.y, 74, 94);
  T(ctx, h, { text: 'FK AGRO VNOROVY', x: v.x + 95, y: v.y + (pod ? 17 : 34), w: 420, vel: 36, vaha: 800, kurziva: false, mezery: 1.1, barva: v.barva });
  if (pod) T(ctx, h, { text: pod, x: v.x + 95, y: v.y + 56, w: 420, vel: 29, vaha: 600, kurziva: false, mezery: 3, velka: true, barva: v.barva || '#d6d7da' });
}

function pata(ctx, v, h) {
  const t = (doplnText(v.text, h) || 'Od mala za Agro.').toLocaleUpperCase('cs'), b = v.barva ? barva(v.barva) : BARVY.bila;
  ctx.font = font(28, 700); const l = 'FK AGRO VNOROVY', lw = sirkaTextu(ctx, l, 3), pw = sirkaTextu(ctx, t, 3);
  ctx.fillStyle = b; pisRadek(ctx, l, v.x, v.y + 20, 3);
  ctx.save(); ctx.globalAlpha *= 0.75; pisRadek(ctx, t, v.x + v.w - pw, v.y + 20, 3);
  ctx.globalAlpha *= 0.35; ctx.fillRect(v.x + lw + 23, v.y + 9, Math.max(0, v.w - lw - pw - 46), 2); ctx.restore();
}

function tabule(ctx, v, h) {
  const bok = v.w * 0.29, stred = v.w - 2 * bok, znakH = v.h * 0.64, mezi = v.h * 0.09, b = v.svetla ? 'inkoust' : 'bila';
  const jm = { w: bok, vel: Math.round(v.h * 0.135), min: Math.round(v.h * 0.095), radku: 2, vaha: 700, kurziva: false, mezery: 1 };
  // znak a jméno se na výšku vystředí podle delšího z obou jmen (jeden nebo dva řádky)
  const vyska = Math.max(...['domaci', 'hoste'].map((k) => { const r = vejdi(ctx, String(h[k] || '–').toLocaleUpperCase('cs'), jm); return r.vel * (VERZALKY + (r.radky.length - 1) * 1.02); }));
  const y0 = v.y + Math.max(0, (v.h - znakH - mezi - vyska) / 2);
  [['domaci', v.x], ['hoste', v.x + v.w - bok]].forEach(([kdo, x]) => {
    znakDo(ctx, h.znaky && h.znaky[kdo], h[kdo], x, y0, bok, znakH);
    T(ctx, h, Object.assign({ text: '{' + kdo + '}', x, y: y0 + znakH + mezi, zarov: 'stred', velka: true, barva: b }, jm));
  });
  const vel = Math.round(v.h * 0.82);
  ctx.font = font(vel, 800, true);
  const text = doplnText(v.text || '{skore}', h), sk = vejdi(ctx, text, { w: stred - 16, vel, min: 60, vaha: 800, kurziva: true }).vel;
  T(ctx, h, { text, x: v.x + bok + 8, y: v.y + (v.h - sk * VERZALKY) / 2, w: stred - 16, vel: sk, min: 60, vaha: 800, kurziva: true, zarov: 'stred', barva: v.svetla ? 'tmavocervena' : 'bila', objem: true });
}

function strelci(ctx, v, h) {
  const s = (h.strelci || []).slice(0, 8);
  if (!s.length) return;
  const sl = s.length > 4 && v.w > 800 ? 2 : 1, radku = Math.ceil(s.length / sl), druhy = v.druhy || v.x + v.w / 2 + 20, w = sl === 1 ? v.w : v.x + v.w - Math.max(druhy, v.x + v.w / 2); // víc než čtyři góly do dvou sloupců
  const krok = Math.min(v.vel * 1.45, v.h / radku), vel = Math.min(v.vel, krok / 1.2);
  s.forEach((g, i) => {
    const x = i < radku ? v.x : druhy, y = v.y + (i % radku) * krok + (krok - vel * VERZALKY) / 2;
    T(ctx, h, { text: g.min || g.min === 0 ? g.min + '′' : '', x, y, w: vel * 1.7, vel, vaha: 800, kurziva: true, barva: v.minuty || (v.svetla || jeTmava(v.barva) ? 'tmavocervena' : 'cervena') });
    T(ctx, h, { text: g.jmeno, x: x + vel * 1.9, y, w: w - vel * 1.9, vel, min: Math.round(vel * 0.6), vaha: 700, kurziva: false, barva: v.barva });
  });
}

const jeTmava = (b) => { const m = /^#(..)(..)(..)/.exec(barva(b)); return !!m && parseInt(m[1], 16) + parseInt(m[2], 16) + parseInt(m[3], 16) < 330; };

function seznam(ctx, v, h) {
  const l = h[v.kdo] || [];
  if (!l.length) return;
  const sl = Math.max(1, v.sloupcu || 1), radku = Math.ceil(l.length / sl), mez = v.mezera === undefined ? 28 : v.mezera;
  const sw = (v.w - mez * (sl - 1)) / sl, krok = Math.min(v.h / radku, v.vel * 1.95), vel = Math.min(v.vel, krok / 1.12), cw = vel * 1.25;
  const maCisla = l.some((p) => p.cislo);
  l.forEach((p, i) => {
    const s = Math.floor(i / radku), r = i % radku, x = v.x + s * (sw + mez), y0 = v.y + r * krok, y = y0 + (krok - vel * VERZALKY) / 2;
    if (v.linky && r) { ctx.save(); ctx.globalAlpha *= 0.16; ctx.fillStyle = barva(v.barva); ctx.fillRect(x, y0 - 1, sw, 2); ctx.restore(); }
    if (maCisla) T(ctx, h, { text: p.cislo ? String(p.cislo) : '–', x, y, w: cw, vel, vaha: 800, kurziva: true, barva: v.cislo || 'cervena' });
    T(ctx, h, { text: jmenoHrace(p), x: x + (maCisla ? cw : 0), y, w: sw - (maCisla ? cw : 0), vel, min: Math.round(vel * 0.62), vaha: 700, kurziva: false, barva: v.barva });
  });
}

const jmenoHrace = (p) => p.jmeno + (p.kapitan ? ' (K)' : '') + (p.brankar ? ' (B)' : '');

/** Rozestavení „4-3-3“ → poloha 11 hráčů (podíl šířky a délky, brankář dole, kolik jich je v řadě) v pořadí sestavy. */
export function rozestav(vzor) {
  const f = String(vzor || '4-4-2').split('-').map(Number).filter((n) => n > 0);
  const rady = f.reduce((a, b) => a + b, 0) === 10 ? f : [4, 4, 2];
  const ven = [[0.5, 0.92, 1]];
  rady.forEach((n, i) => {
    const y = 0.74 - i * (0.62 / Math.max(1, rady.length - 1));
    for (let j = 0; j < n; j++) ven.push([n === 1 ? 0.5 : 0.5 + (j / (n - 1) - 0.5) * (n >= 4 ? 0.78 : n === 3 ? 0.64 : 0.4), y + (n >= 4 && (j === 0 || j === n - 1) ? -0.025 : 0), n]);
  });
  return ven;
}

function hriste(ctx, v, h, zdroje) {
  const { x, y, w, h: H } = v, svetle = v.styl === 'svetle', car = svetle ? 'rgba(16,17,21,.28)' : 'rgba(255,255,255,.3)';
  if (v.styl === 'dres') plocha(ctx, { x, y, w, h: H, vypln: { dres: true, tma: 0.45 } }, zdroje);
  else { ctx.fillStyle = prechod(ctx, { x, y, w, h: H }, svetle ? [[0, '#ffffff'], [1, '#e6e6e2']] : [[0, '#23262c'], [1, '#121318']], 160); ctx.fillRect(x, y, w, H); }
  ctx.save(); ctx.strokeStyle = car; ctx.lineWidth = 3; const o = 14;
  ctx.strokeRect(x + o, y + o, w - 2 * o, H - 2 * o);
  ctx.beginPath(); ctx.moveTo(x + o, y + H / 2); ctx.lineTo(x + w - o, y + H / 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + w / 2, y + H / 2, w * 0.12, 0, 7); ctx.stroke();
  [0, 1].forEach((d) => { const bh = H * 0.13, yy = d ? y + H - o - bh : y + o; ctx.strokeRect(x + w * 0.24, yy, w * 0.52, bh); ctx.strokeRect(x + w * 0.37, d ? y + H - o - bh * 0.38 : y + o, w * 0.26, bh * 0.38); });
  ctx.restore();
  const l = (h.zaklad || []).slice(0, 11), mista = rozestav(h.rozestaveni), vel = v.vel || 34, r = vel * 0.95;
  l.forEach((p, i) => {
    const m = mista[i]; if (!m) return;
    const cx = x + o + m[0] * (w - 2 * o), cy = y + o + m[1] * (H - 2 * o) - vel * 0.4;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 12; ctx.shadowOffsetX = 3; ctx.shadowOffsetY = 6;
    ctx.fillStyle = i ? BARVY.cervena : (svetle ? '#17181d' : BARVY.bila);
    if (v.dres === 'triko') { trikoCesta(ctx, cx, cy, r * 1.25); ctx.fill(); } else { ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill(); }
    ctx.restore();
    const cislo = p.cislo ? String(p.cislo) : '';
    T(ctx, h, { text: cislo, x: cx - r, y: cy - vel * 0.38, w: 2 * r, vel: Math.round(vel * 1.08), vaha: 800, kurziva: true, zarov: 'stred', barva: i || svetle ? 'bila' : 'inkoust' });
    const sirka = Math.min((w - 2 * o) * (m[2] >= 5 ? 0.185 : 0.244), 2 * Math.min(cx - x - 4, x + w - 4 - cx));
    T(ctx, h, { text: prijmeni(p.jmeno) + (p.kapitan ? ' (K)' : ''), x: cx - sirka / 2, y: cy + r * 1.25, w: sirka, vel, min: Math.round(vel * 0.6), vaha: 700, kurziva: false, zarov: 'stred', barva: svetle ? 'inkoust' : 'bila' });
  });
}

function trikoCesta(ctx, x, y, r) {
  ctx.beginPath();
  [[-0.42, -0.85], [0.42, -0.85], [1.05, -0.45], [0.82, 0.05], [0.58, -0.08], [0.58, 0.9], [-0.58, 0.9], [-0.58, -0.08], [-0.82, 0.05], [-1.05, -0.45]]
    .forEach((b, i) => (i ? ctx.lineTo(x + b[0] * r, y + b[1] * r) : ctx.moveTo(x + b[0] * r, y + b[1] * r)));
  ctx.closePath();
}

/** Příjmení ze „Křestní Příjmení“; dvouslovné zůstane celé, jednoslovné beze změny. */
export function prijmeni(j) { const s = String(j || '').trim().split(/\s+/); return s.length > 1 ? s.slice(1).join(' ') : s[0]; }

function zapasy(ctx, v, h) {
  const l = (h.zapasy || []).slice(0, 6);
  if (!l.length) return;
  const krok = Math.min(v.h / l.length, v.vel * 3.9), vel = Math.min(v.vel * 1.25, krok / 2.05), maly = Math.round(vel * 0.62), zh = Math.min(krok * 0.66, vel * 1.75);
  l.forEach((z, i) => {
    const y = v.y + i * krok, st = y + krok / 2, vpravo = v.w * 0.27;
    if (i) { ctx.save(); ctx.globalAlpha *= 0.16; ctx.fillStyle = barva(v.barva); ctx.fillRect(v.x, y - 1, v.w, 2); ctx.restore(); }
    znakDo(ctx, z.znak, z.souper, v.x, st - zh / 2, zh, zh);
    const tx = v.x + zh + vel * 0.5, tw = v.w - zh - vel * 0.5 - vpravo - 16;
    T(ctx, h, { text: [z.tym, z.doma ? 'doma' : 'venku'].filter(Boolean).join(' · '), x: tx, y: st - vel * 0.92, w: tw, vel: maly, vaha: 700, kurziva: false, velka: true, mezery: 2, barva: jeTmava(v.barva) ? 'tmavocervena' : 'seda' });
    T(ctx, h, { text: z.souper, x: tx, y: st - vel * 0.12, w: tw, vel, min: Math.round(vel * 0.6), vaha: 700, kurziva: false, barva: v.barva });
    if (v.druh === 'vysledky') T(ctx, h, { text: z.skore || '–', x: v.x + v.w - vpravo, y: st - vel * 0.56, w: vpravo, vel: Math.round(vel * 1.6), vaha: 800, kurziva: true, zarov: 'vpravo', barva: v.barva });
    else {
      T(ctx, h, { text: z.den, x: v.x + v.w - vpravo, y: st - vel * 0.92, w: vpravo, vel: maly, vaha: 700, kurziva: false, zarov: 'vpravo', velka: true, mezery: 1, barva: v.barva });
      T(ctx, h, { text: z.cas, x: v.x + v.w - vpravo, y: st - vel * 0.12, w: vpravo, vel: Math.round(vel * 1.1), vaha: 800, kurziva: true, zarov: 'vpravo', barva: jeTmava(v.barva) ? 'tmavocervena' : v.barva });
    }
  });
}

// ---------------------------------------------------------------- zaoblené poloprůhledné plochy

/** Obdélník se zaoblenými rohy; r = číslo, nebo [vlevo nahoře, vpravo nahoře, vpravo dole, vlevo dole]. Starší Safari nemá roundRect. */
function zaobleny(ctx, x, y, w, h, r) {
  const [a, b, c, d] = Array.isArray(r) ? r : [r, r, r, r];
  ctx.moveTo(x + a, y);
  ctx.arcTo(x + w, y, x + w, y + h, b); ctx.arcTo(x + w, y + h, x, y + h, c);
  ctx.arcTo(x, y + h, x, y, d); ctx.arcTo(x, y, x + w, y, a);
  ctx.closePath();
}

/** Co už je na plátně, rozmazané (dvojí zmenšení) – prosvítá pod skleněnými kartami. */
function rozmazane(ctx) {
  let z = ctx.canvas;
  [3, 9].forEach((k) => {
    const c = platno(ctx.canvas.width / k, ctx.canvas.height / k), x = c.getContext('2d');
    x.imageSmoothingQuality = 'high'; x.drawImage(z, 0, 0, c.width, c.height); z = c;
  });
  return z;
}

// Výplň skla: černý text i tmavě červený čas mají i nad černým a bílým pozadím kontrast aspoň 4,5 : 1 (test_studio.mjs).
export const SKLO = { nahore: [255, 255, 255, 0.9], dole: [248, 248, 245, 0.81], doma: [220, 32, 44, 0.94], venku: [44, 47, 55, 0.9], cas: '#960d18', den: '#33363e', text: '#101115' };
const rgba = (b) => 'rgba(' + b.join(',') + ')';

/** Poloprůhledná karta: stín jen kolem ní (pod sklem by ho zašpinil), rozmazané pozadí, světlá výplň, `uvnitr` a světlá hrana. */
function sklo(ctx, pozadi, x, y, w, h, r, uvnitr) {
  const W = ctx.canvas.width, H = ctx.canvas.height;
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); zaobleny(ctx, x, y, w, h, r); ctx.clip('evenodd');
  [[3, 6, 'rgba(0,0,0,.28)'], [12, 26, 'rgba(0,0,0,.34)']].forEach((s) => {
    ctx.shadowOffsetY = s[0]; ctx.shadowBlur = s[1]; ctx.shadowColor = s[2]; ctx.fillStyle = '#000';
    ctx.beginPath(); zaobleny(ctx, x, y, w, h, r); ctx.fill();
  });
  ctx.restore();
  ctx.save(); ctx.beginPath(); zaobleny(ctx, x, y, w, h, r); ctx.clip();
  // dvakrát přes sebe se sčítáním: sklo pozadí zesvětlí, pruhy dresu i fotka jsou pod ním dobře vidět a karta nezešedne
  ctx.imageSmoothingQuality = 'high'; ctx.drawImage(pozadi, 0, 0, W, H); ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(pozadi, 0, 0, W, H); ctx.globalCompositeOperation = 'source-over';
  const g = ctx.createLinearGradient(x, y, x + w * 0.35, y + h); g.addColorStop(0, rgba(SKLO.nahore)); g.addColorStop(1, rgba(SKLO.dole));
  uvnitr(g);
  ctx.strokeStyle = 'rgba(255,255,255,.42)'; ctx.lineWidth = 4; ctx.beginPath(); zaobleny(ctx, x, y, w, h, r); ctx.stroke(); // polovina čáry je za ořezem
  ctx.restore();
}

/** Mřížka pro n kartiček do plochy w × h: tolik sloupců, aby karta vyšla co největší. */
export function mrizkaKaret(n, w, h) {
  let r = null;
  for (let s = 1; s <= 4; s++) {
    const radku = Math.ceil(n / s), mezera = s > 2 ? 18 : 24;
    const kw = (w - mezera * (s - 1)) / s, kh = Math.min((h - mezera * (radku - 1)) / radku, kw * 1.16), skore = Math.min(kw, kh * 1.1);
    if (!r || skore > r.skore * 1.05) r = { sloupcu: s, radku, kw, kh, mezera, skore };
  }
  return r;
}
export const MAX_KARET = 16;
const rohKaret = (sloupcu) => [0, 24, 24, 18, 16][sloupcu];

/** Místa pro n karet: [{ x, y, w, h }]. Každý řádek vyplní celou šířku – zbylé karty posledního jsou širší, u tří zápasů je
 *  přes celou šířku ta první. */
export function rozmistiKarty(n, w, h) {
  const m = mrizkaKaret(n, w, h), rady = Array.from({ length: m.radku }, (_, i) => Math.min(m.sloupcu, n - i * m.sloupcu)), ven = [];
  if (n === 3 && m.sloupcu === 2) rady.reverse();
  const y0 = (h - m.radku * m.kh - (m.radku - 1) * m.mezera) / 2;
  rady.forEach((k, r) => {
    const kw = (w - m.mezera * (k - 1)) / k;
    for (let i = 0; i < k; i++) ven.push({ x: i * (kw + m.mezera), y: y0 + r * (m.kh + m.mezera), w: kw, h: m.kh });
  });
  return Object.assign(ven, { sloupcu: m.sloupcu });
}

/** Přehled zápasů v kartičkách: proužek s týmem (nebo kolem) a doma / venku, znak soupeře, název, den a čas. Doma červeně. */
function karty(ctx, v, h) {
  let l = (h.zapasy || []).slice(0, MAX_KARET);
  if (!l.length) return;
  const mista = rozmistiKarty(l.length, v.w, v.h), r = rohKaret(mista.sloupcu), pozadi = rozmazane(ctx);
  if (l.length === 3 && mista[0].w > mista[1].w) { // přes celou šířku domácí zápas, nejdřív áčka
    const hlavni = l.find((z) => z.doma && z.tym === 'A tým') || l.find((z) => z.doma) || l[0];
    l = [hlavni].concat(l.filter((z) => z !== hlavni));
  }
  l.forEach((z, i) => { const m = mista[i]; karta(ctx, h, z, pozadi, v.x + m.x, v.y + m.y, m.w, m.h, r); });
}

function karta(ctx, h, z, pozadi, x, y, kw, kh, r) {
  const hl = Math.round(kh * 0.175), siroka = kw > kh * 1.9, kraj = Math.min(kw * 0.055, kh * 0.085), vel = hl * 0.62;
  sklo(ctx, pozadi, x, y, kw, kh, r, (vypln) => {
    ctx.fillStyle = rgba(z.doma ? SKLO.doma : SKLO.venku); ctx.fillRect(x, y, kw, hl);
    ctx.fillStyle = vypln; ctx.fillRect(x, y + hl, kw, kh - hl);
  });
  const pw = Math.min(kw * 0.3, vel * 4);
  T(ctx, h, { text: z.stitek || z.tym, x: x + kraj, y, h: hl, w: kw - 2 * kraj - pw - 8, vel, min: vel * 0.55, vaha: 800, kurziva: true, velka: true, barva: '#ffffff' });
  T(ctx, h, { text: z.doma ? 'doma' : 'venku', x: x + kw - kraj - pw, y, h: hl, w: pw, vel: vel * 0.82, vaha: 700, kurziva: false, velka: true, mezery: 1, zarov: 'vpravo', barva: '#ffffff' });
  const jm = { text: z.souper, vaha: 800, kurziva: false, velka: true, barva: SKLO.text }, den = { text: z.den, vaha: 700, kurziva: false, velka: true, barva: SKLO.den }, cas = { text: z.cas, vaha: 800, kurziva: true, zarov: 'vpravo', barva: z.doma ? SKLO.cas : SKLO.text };
  const cara = (cx, cy, cw) => { ctx.fillStyle = 'rgba(16,17,21,.16)'; ctx.fillRect(cx, cy, cw, 2); };
  // termín: den vlevo, čas vpravo; když něco chybí, jen jedna věc
  const termin = (tx, ty, tw, th, s) => {
    if (z.den && z.cas) {
      T(ctx, h, Object.assign(den, { x: tx, y: ty, h: th, w: tw * 0.56, vel: kh * 0.104 * s, min: kh * 0.06 }));
      T(ctx, h, Object.assign(cas, { x: tx + tw * 0.56, y: ty, h: th, w: tw * 0.44, vel: kh * 0.134 * s, min: kh * 0.07 }));
    } else T(ctx, h, Object.assign(den, { text: z.den || z.cas || 'termín upřesníme', x: tx, y: ty, h: th, w: tw, vel: kh * 0.104 * s, min: kh * 0.06, zarov: siroka ? 'vlevo' : 'stred' }));
  };
  const telo = kh - hl;
  if (siroka) { // znak vlevo, vpravo jméno a termín
    const zw = Math.min(telo * 1.05, kw * 0.34), tx = x + kraj * 1.6 + zw + kraj, tw = x + kw - kraj * 1.6 - tx;
    znakDo(ctx, z.znak, z.souper, x + kraj * 1.6, y + hl + telo * 0.12, zw, telo * 0.76);
    T(ctx, h, Object.assign(jm, { x: tx, y: y + hl + telo * 0.14, h: telo * 0.38, w: tw, vel: kh * 0.225, min: kh * 0.1 }));
    cara(tx, y + hl + telo * 0.58, tw);
    termin(tx, y + hl + telo * 0.62, tw, telo * 0.28, Math.min(1.42, 1.42 * tw / kh));
    return;
  }
  const zh = kh * 0.42;
  znakDo(ctx, z.znak, z.souper, x + kraj, y + hl + kh * 0.04, kw - 2 * kraj, zh);
  T(ctx, h, Object.assign(jm, { x: x + kraj, y: y + hl + zh + kh * 0.06, h: kh * 0.14, w: kw - 2 * kraj, vel: kh * 0.14, min: kh * 0.07, zarov: 'stred' }));
  cara(x + kraj, y + kh * 0.815, kw - 2 * kraj);
  termin(x + kraj, y + kh * 0.822, kw - 2 * kraj, kh * 0.15, 1);
}

// ---------------------------------------------------------------- tabulka soutěže

/** Tabulka (`h.tabulka` z tabulka.js): `jak` cela | kolem (pět řádků s námi uprostřed) | misto (obří pořadí, pod ním tři řádky od `tab`). */
function tabulka(ctx, v, h) {
  const t = h.tabulka;
  if (!t || !t.radky || !t.radky.length) return;
  if (v.jak === 'misto') {
    nasePoradi(ctx, v, h, t);
    radkyTabulky(ctx, h, radkyKolem(t, 3), { x: v.x, y: v.tab, w: v.w, h: v.y + v.h - v.tab, zahlavi: v.zahlavi });
  } else radkyTabulky(ctx, h, v.jak === 'kolem' ? radkyKolem(t, 5) : t.radky, v);
}

/** Kolik místa v ploše vrstvy tabulka opravdu zabere: { y, vyska }. */
function mistoTabulky(v, h) {
  const t = h.tabulka, n = t && t.radky ? Math.min(t.radky.length, { kolem: 5, misto: 3 }[v.jak] || Infinity) : 0, y = v.jak === 'misto' ? v.tab : v.y, hl = v.zahlavi || 60;
  return n ? { y, vyska: hl + n * Math.min((v.y + v.h - y - hl) / n, (v.jak !== 'misto' && v.krok) || 148) } : null;
}

/** Řádky vyplní výšku plochy, jen u málo týmů se nenatahují přes `krok`. Náš řádek je červený a o kousek přečnívá. */
function radkyTabulky(ctx, h, l, v) {
  const hl = v.zahlavi || 60, krok = Math.min((v.h - hl) / l.length, v.krok || 148), k = v.w / 972, W = { poradi: 76 * k, znak: 84 * k, z: 78 * k, skore: 170 * k, body: 116 * k };
  const sl = { poradi: v.x + 8, znak: v.x + W.poradi + 8 }, pozadi = rozmazane(ctx), vyska = hl + krok * l.length;
  sl.klub = sl.znak + W.znak + 14; sl.body = v.x + v.w - W.body - 10; sl.skore = sl.body - W.skore; sl.z = sl.skore - W.z;
  const klubW = sl.z - sl.klub - 8;
  sklo(ctx, pozadi, v.x, v.y, v.w, vyska, 24, (vypln) => {
    ctx.fillStyle = rgba(SKLO.venku); ctx.fillRect(v.x, v.y, v.w, hl);
    ctx.fillStyle = vypln; ctx.fillRect(v.x, v.y + hl, v.w, vyska - hl);
    l.forEach((r, i) => { if (i && !r.my && !l[i - 1].my) { ctx.fillStyle = 'rgba(16,17,21,.13)'; ctx.fillRect(v.x + 24, v.y + hl + i * krok - 1, v.w - 48, 2); } });
  });
  const popis = (text, x, w, zarov) => T(ctx, h, { text, x, y: v.y, h: hl, w, vel: Math.round(hl * 0.46), vaha: 700, kurziva: false, mezery: 2, zarov, barva: '#dcdde0' });
  popis('KLUB', sl.klub, klubW); popis('Z', sl.z, W.z, 'stred'); popis('SKÓRE', sl.skore, W.skore, 'stred'); popis('BODY', sl.body, W.body, 'stred');
  const vk = Math.min(krok * 0.56, v.klub || 52), vb = Math.min(krok * 0.7, v.klub ? v.klub * 1.3 : 68), zh = Math.min(krok * 0.74, 104);
  l.forEach((r, i) => {
    const y = v.y + hl + i * krok, b = r.my ? '#ffffff' : SKLO.text, tlum = r.my ? '#ffffff' : SKLO.den;
    if (r.my) {
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6;
      const g = ctx.createLinearGradient(v.x, y, v.x + v.w, y); g.addColorStop(0, '#dc202c'); g.addColorStop(1, '#b4131f');
      ctx.fillStyle = g; ctx.beginPath(); zaobleny(ctx, v.x - 14, y - 3, v.w + 28, krok + 6, 16); ctx.fill(); ctx.restore();
    }
    const bunka = (text, x, w, o) => T(ctx, h, Object.assign({ text: text === null || text === '' || text === undefined ? '–' : String(text), x, y, h: krok, w, vaha: 700, kurziva: false, zarov: 'stred', barva: tlum, vel: vk * 0.92 }, o));
    bunka(r.poradi + '.', sl.poradi, W.poradi, { vaha: 800, kurziva: true, vel: vk * 1.04, barva: b });
    znakDo(ctx, r.znak, r.klub, sl.znak, y + (krok - zh) / 2, W.znak, zh);
    bunka(r.klub, sl.klub, klubW, { vaha: 800, vel: vk, min: Math.round(vk * 0.6), zarov: 'vlevo', velka: true, barva: b });
    bunka(r.z, sl.z, W.z); bunka(r.skore, sl.skore, W.skore);
    bunka(r.body, sl.body, W.body, { vaha: 800, kurziva: true, vel: vb, barva: b });
  });
}

/** „10.“ přes půl šířky, vedle MÍSTO a pod ním body a skóre. */
function nasePoradi(ctx, v, h, t) {
  const my = t.radky.find((r) => r.my);
  if (!my) return;
  const vel = v.cislo, cap = vel * VERZALKY, text = my.poradi + '.';
  ctx.font = font(vel, 800, true);
  const r = vejdi(ctx, text, { vel, min: Math.round(vel * 0.6), w: v.w * 0.56, vaha: 800, kurziva: true });
  T(ctx, h, { text, x: v.x - 6, y: v.y, h: cap, w: v.w * 0.56, vel: r.vel, vaha: 800, kurziva: true, objem: true });
  ctx.font = font(r.vel, 800, true);
  const x = v.x + ctx.measureText(text).width + vel * 0.1, w = v.x + v.w - x, misto = vel * 0.34;
  T(ctx, h, { text: 'MÍSTO', x, y: v.y, w, vel: misto, vaha: 800, kurziva: true, barva: 'bila' });
  ctx.fillStyle = BARVY.cervena; ctx.fillRect(x + 4, v.y + cap * 0.43, Math.min(w, misto * 1.95), 8);
  const radek = (co, popis, y) => { // číslo a vedle něj na stejném účaří popis
    const vc = vel * 0.2, vp = vc * 0.46; ctx.font = font(vc, 800, true); const s = ctx.measureText(co).width;
    T(ctx, h, { text: co, x, y, w, vel: vc, vaha: 800, kurziva: true, barva: 'bila' });
    T(ctx, h, { text: popis, x: x + s + vc * 0.18, y: y + (vc - vp) * VERZALKY, w: w - s - vc * 0.18, vel: vp, vaha: 700, kurziva: false, mezery: 2, barva: 'seda' });
  };
  if (my.body !== null) radek(String(my.body), my.body === 1 ? 'BOD' : my.body > 1 && my.body < 5 ? 'BODY' : 'BODŮ', v.y + cap * 0.535);
  if (my.skore) radek(my.skore, 'SKÓRE', v.y + cap * 0.8);
}

// ---------------------------------------------------------------- hlavní smyčka

function vrstva(ctx, v, h, zdroje, volby) {
  switch (v.t) {
    case 'plocha': plocha(ctx, v, zdroje); break;
    case 'foto': foto(ctx, v, h, volby); break;
    case 'text': textVrstva(ctx, v, h); break;
    case 'znak': znakDo(ctx, h.znaky && h.znaky[v.kdo], h[v.kdo], v.x, v.y, v.w, v.h); break;
    case 'cara': ctx.fillStyle = barva(v.barva); ctx.fillRect(v.x, v.y, v.w, v.h); break;
    case 'lomitko': plocha(ctx, { x: v.x, y: v.y, w: Math.max(8, v.h * 0.33), h: v.h, sikmo: true, vypln: v.barva || 'cervena' }, zdroje); break;
    case 'hlavicka': hlavicka(ctx, v, h); break;
    case 'pata': pata(ctx, v, h); break;
    case 'tabule': tabule(ctx, v, h); break;
    case 'strelci': strelci(ctx, v, h); break;
    case 'seznam': seznam(ctx, v, h); break;
    case 'hriste': hriste(ctx, v, h, zdroje); break;
    case 'zapasy': zapasy(ctx, v, h); break;
    case 'karty': karty(ctx, v, h); break;
    case 'tabulka': tabulka(ctx, v, h); break;
    default: break; // neznámá vrstva z novější šablony se přeskočí
  }
}

const sklad = {};
/** Vyčištěné pomocné plátno (každý účel má svoje, ať se pořád nezakládá nové) → jeho kontext. */
function pomocne(ucel, w, h) {
  const c = sklad[ucel] = sklad[ucel] || platno(w, h);
  if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  const x = c.getContext('2d');
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.clearRect(0, 0, w, h);
  return x;
}

const sVychozimi = (sablona, h) => Object.assign({}, sablona.vychozi, h, { foto: !!(h.fotky && h.fotky[0]), foto2: !!(h.fotky && h.fotky[1]) });

function nakresliVrstvu(ctx, v, h, zdroje, volby, W, H) {
  if (!plati(v.kdyz, h)) return;
  const alfa = v.alfa === undefined ? 1 : v.alfa, sama = (c) => { c.save(); if (v.zmena) zmensi(c, v.zmena); vrstva(c, v, h, zdroje, volby); c.restore(); };
  if (!v.vytrat && !v.stin && alfa === 1) { sama(ctx); return; }
  // průhlednost, vytrácení a stín platí pro vrstvu jako celek → nejdřív do pomocného plátna
  const p = pomocne('vrstva', W, H);
  sama(p);
  if (v.vytrat) {
    const o = v.body || v.w ? obal(v) : { x: 0, y: 0, w: W, h: H }, od = v.vytrat.od || 0, d = v.vytrat.do === undefined ? 1 : v.vytrat.do;
    const uhel = { doprava: 90, doleva: 270, nahoru: 0, dolu: 180 }[v.vytrat.smer] || 180;
    p.globalCompositeOperation = 'destination-in';
    p.fillStyle = prechod(p, o, [[od, 'rgba(0,0,0,1)'], [Math.max(od + 0.001, d), 'rgba(0,0,0,0)']], uhel);
    p.fillRect(0, 0, W, H);
  }
  ctx.save(); ctx.globalAlpha = alfa;
  (STINY[v.stin] || []).forEach((s) => {
    ctx.save(); ctx.shadowOffsetX = s[0]; ctx.shadowOffsetY = s[1]; ctx.shadowBlur = s[2]; ctx.shadowColor = s[3];
    ctx.drawImage(p.canvas, 0, 0); ctx.restore();
  });
  if (!STINY[v.stin]) ctx.drawImage(p.canvas, 0, 0);
  ctx.restore();
}

/** Pořadí vrstev: { pod, panter, nad }. Odtažený panter leží navrch; panter zpoza dlaždice hned nad panelem, který ho ořízne – sklo
 *  panelu tak rozmazává jen pozadí bez něj a v pohybu se nemusí kreslit znovu. */
function poradiVrstev(sablona, format, h) {
  const vrstvy = sablona[format] || [], vP = vrstvaPantera(sablona, format, h.panter, h), jinak = vrstvy.filter((v) => v.t !== 'panter');
  let i = jinak.length, l = jinak;
  if (vP && vP.za) {
    const P = vP.panel;
    i = jinak.indexOf(P.vrstva) + 1;
    if (P.zmena) l = jinak.map((v, j) => (j === i - 1 || (j >= i && naPanelu(v, P)) ? Object.assign({}, v, { zmena: P.zmena }) : v));
  } else if (vP && vrstvy.indexOf(vP) >= 0 && !panterNavrch(vP, h.panter)) i = vrstvy.indexOf(vP);
  return { pod: l.slice(0, i), panter: vP && plati(vP.kdyz, h) ? vP : null, nad: l.slice(i) };
}

/**
 * Nakreslí šablonu do plátna. `h` = hodnoty: texty pro {zástupce}, fotky [{img, x, y, zoom}], znaky {nas, souper, domaci,
 * hoste}, panter {skryt, zrcadlit, dx, dy, vel, poza, pridany, cislo, za}, strelci, zaklad, nahradnici, rozestaveni, zapasy. `zdroje` = { dres, pantery }.
 * volby.cas (ms) = panter v pohybu (načtený přes pohyb.js), bez něj statická póza.
 */
export function kresli(canvas, sablona, format, h, zdroje, volby) {
  const [W, H] = ROZMERY[format], o = volby || {}, hodnoty = sVychozimi(sablona, h);
  if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
  const ctx = canvas.getContext('2d'), r = poradiVrstev(sablona, format, hodnoty), jedna = (v) => nakresliVrstvu(ctx, v, hodnoty, zdroje, o, W, H);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = BARVY.inkoust; ctx.fillRect(0, 0, W, H);
  r.pod.forEach(jedna);
  if (r.panter) { ctx.save(); panter(ctx, r.panter, hodnoty, zdroje, o.cas, W, H); ctx.restore(); }
  r.nad.forEach(jedna);
  vyzva(ctx, sablona, format, h, o);
}

/** Totéž pro přehrávání a video: všechno kromě pantera se nakreslí jednou (pod ním a nad ním), pak už jen snímky.
 *  → { kresli(ctx, cas), zahod() }; `ctx` smí mít plátno i menší, obrázek se do něj zmenší. Pohyb musí být načtený (nactiPohyb). */
export function pripravPohyb(sablona, format, h, zdroje, volby) {
  const [W, H] = ROZMERY[format], o = volby || {}, hodnoty = sVychozimi(sablona, h), pod = platno(W, H), nad = platno(W, H), a = pod.getContext('2d'), b = nad.getContext('2d');
  const r = poradiVrstev(sablona, format, hodnoty);
  a.fillStyle = BARVY.inkoust; a.fillRect(0, 0, W, H);
  r.pod.forEach((v) => nakresliVrstvu(a, v, hodnoty, zdroje, o, W, H));
  r.nad.forEach((v) => nakresliVrstvu(b, v, hodnoty, zdroje, o, W, H));
  vyzva(b, sablona, format, h, o);
  return {
    kresli(ctx, cas) {
      ctx.setTransform(ctx.canvas.width / W, 0, 0, ctx.canvas.height / H, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(pod, 0, 0);
      if (r.panter) { ctx.save(); panter(ctx, r.panter, hodnoty, zdroje, cas || 0, W, H); ctx.restore(); }
      ctx.drawImage(nad, 0, 0);
    },
    zahod() { pod.width = pod.height = nad.width = nad.height = 1; } // Safari paměť pláten jinak drží dlouho
  };
}

function vyzva(ctx, sablona, format, h, volby) {
  if (volby.nahled && (sablona.pole || []).indexOf('foto') >= 0) vyzvaKFotce(ctx, mistaFotek(sablona, format, Object.assign({}, h, { fotky: [{}, {}] })), h.fotky || []);
}

/** Jen v editoru: povinná fotka ještě chybí → výzva přímo na jejím místě. */
function vyzvaKFotce(ctx, mista, fotky) {
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = font(46, 700);
  mista.filter((m) => !fotky[m.ktera - 1]).forEach((m) => {
    const x = m.x + m.w / 2, y = m.y + m.h / 2;
    ctx.fillStyle = 'rgba(16,17,21,.86)'; ctx.fillRect(x - 230, y - 46, 460, 92);
    ctx.fillStyle = '#fff'; ctx.fillText('Klepni a vyber fotku', x, y);
  });
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

// ---------------------------------------------------------------- obrázky

export function nactiObrazek(src) {
  return new Promise((ok, ne) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ne(new Error('Obrázek se nenačetl: ' + src)); i.src = src; });
}

/** Znak s bílým pozadím (JPEG): bílá od okrajů zprůhlední, bílá uvnitř znaku zůstane. */
export function ocistiZnak(img) {
  const c = platno(img.width, img.height), x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(img, 0, 0);
  const W = c.width, H = c.height, d = x.getImageData(0, 0, W, H), p = d.data;
  const bila = (i) => p[i + 3] > 200 && p[i] > 232 && p[i + 1] > 232 && p[i + 2] > 232;
  if (![0, (W - 1) * 4, (H - 1) * W * 4, (W * H - 1) * 4].every(bila)) return img;
  const videno = new Uint8Array(W * H), fronta = [];
  const pridej = (n) => { if (!videno[n] && bila(n * 4)) { videno[n] = 1; fronta.push(n); } };
  for (let i = 0; i < W; i++) { pridej(i); pridej((H - 1) * W + i); }
  for (let j = 0; j < H; j++) { pridej(j * W); pridej(j * W + W - 1); }
  while (fronta.length) {
    const n = fronta.pop(), a = n % W;
    p[n * 4 + 3] = 0;
    if (a) pridej(n - 1); if (a < W - 1) pridej(n + 1); if (n >= W) pridej(n - W); if (n < W * (H - 1)) pridej(n + W);
  }
  x.putImageData(d, 0, 0);
  // tenký bílý okraj: tmavé linky znaku by na tmavém podkladu zmizely
  const r = Math.max(2, Math.round(Math.max(W, H) * 0.012)), bily = platno(W, H), b = bily.getContext('2d'), ven = platno(W + 2 * r, H + 2 * r), v = ven.getContext('2d');
  b.drawImage(c, 0, 0); b.globalCompositeOperation = 'source-in'; b.fillStyle = '#fff'; b.fillRect(0, 0, W, H);
  for (let i = 0; i < 16; i++) v.drawImage(bily, r + r * Math.cos(i * Math.PI / 8), r + r * Math.sin(i * Math.PI / 8));
  v.drawImage(c, r, r);
  return ven;
}
