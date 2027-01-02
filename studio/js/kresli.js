// Kreslení šablon Studia na plátno (Canvas 2D). Šablona = data (studio/sablony.json): seznam vrstev pro formát
// `pribeh` 1080 × 1920 nebo `prispevek` 1080 × 1350. Kreslí se vždy v plné velikosti, náhled zmenšuje CSS.
// Jen věci, které umí i starší Safari: žádné ctx.filter ani letterSpacing, prolínání přes globalCompositeOperation.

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

/** Vrstva s panterem: ze šablony, nebo volný panter, kterého si člověk přidal (kreslí se navrch, `paty` = kde stojí). */
export function vrstvaPantera(sablona, format, u) {
  const v = (sablona[format] || []).find((x) => x.t === 'panter');
  if (v || !u || !u.pridany) return v || null;
  // šablony s fotkou a šikmým řezem (panterMaly) mají skóre nízko – panter stojí menší pod ním
  const maly = sablona.panterMaly, [paty, h] = format === 'pribeh' ? (maly ? [[850, 1890], 380] : [[800, 1850], 540]) : maly ? [[940, 1340], 260] : [[890, 1340], 400];
  return { t: 'panter', poza: 'gol', paty, h, stin: 'zvedni' };
}
/** Vykukující panter drží hranu šablony: i zvětšený se jí drží, dokud ho člověk neodtáhne jinam. Jde otočit na druhou stranu. */
export const drziHranu = (v, u) => /^vykukuje/.test(v.poza) && !(u && u.poza && u.poza !== v.poza);

/** Poloha zvolené pózy. Jiná póza stojí nohama tam, kde stál (nebo se držel) panter šablony; `vel` ji mění od pat, u vykukující od
 *  hrany. dx a dy ho posouvají kamkoli, střed ale zůstane v obrázku (H = výška plátna) – i když se příspěvek změní na příběh. */
export function polohaPantera(v, pozy, u, W, H) {
  u = u || {};
  const poza = u.poza && pozy[u.poza] ? u.poza : v.poza, m = pozy[poza], k = u.vel || 1;
  if (!m) return null;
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
export const panterNavrch = (v, u) => !!(v && u && (v.paty || u.dy || (u.dx && !drziHranu(v, u))));

/** Číslo do plošky na dresu (čtyři rohy v bodech obrázku, pantery.json `cislo`). Ploška je malá, stačí rovnoběžník. */
function cisloNaDres(ctx, c, cislo) {
  const pul = (a, b, c2, d, i) => (a[i] - b[i] + c2[i] - d[i]) / 2;
  const x = [0, 1].map((i) => pul(c[1], c[0], c[2], c[3], i)), y = [0, 1].map((i) => pul(c[3], c[0], c[2], c[1], i)), s = [0, 1].map((i) => (c[0][i] + c[1][i] + c[2][i] + c[3][i]) / 4);
  ctx.transform(x[0] / 100, x[1] / 100, y[0] / 100, y[1] / 100, s[0] - (x[0] + y[0]) / 2, s[1] - (x[1] + y[1]) / 2);
  ctx.fillStyle = BARVY.bila; ctx.font = font(128, 800); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.fillText(String(cislo), 50, 50 + 128 * VERZALKY / 2, 104);
}

function panter(ctx, v, h, zdroje) {
  const pozy = zdroje.pantery || {};
  let u = h.panter || {};
  if (u.skryt) return;
  if (u.poza && !(pozy[u.poza] || {}).img) u = Object.assign({}, u, { poza: '' }); // ještě se načítá – zatím panter šablony
  const r = polohaPantera(v, pozy, u, ctx.canvas.width, ctx.canvas.height), m = r && pozy[r.poza];
  if (!m || !m.img) return;
  ctx.save();
  if (r.otoc) { ctx.translate(r.x + r.w, r.y); ctx.scale(-1, 1); } else ctx.translate(r.x, r.y);
  ctx.drawImage(m.img, 0, 0, r.w, r.h);
  if (m.cislo && u.cislo && !r.otoc) { ctx.scale(r.w / m.rozmer[0], r.h / m.rozmer[1]); cisloNaDres(ctx, m.cislo, u.cislo); }
  ctx.restore();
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

/** Mřížka pro n kartiček do plochy w × h: tolik sloupců, aby karta vyšla co největší; neúplný řádek se pak dá na střed. */
export function mrizkaKaret(n, w, h) {
  let r = null;
  for (let s = 1; s <= 4; s++) {
    const radku = Math.ceil(n / s), mezera = Math.round(w * (s > 2 ? 0.02 : 0.026));
    let kw = (w - mezera * (s - 1)) / s, kh = (h - mezera * (radku - 1)) / radku;
    kh = Math.min(kh, kw * 1.16); kw = Math.min(kw, kh * 1.55);
    if (!r || Math.min(kw, kh * 1.1) > Math.min(r.kw, r.kh * 1.1) + 1) r = { sloupcu: s, radku, kw, kh, mezera };
  }
  return r;
}
export const MAX_KARET = 16;

/** Přehled zápasů v kartičkách: proužek s týmem (nebo kolem) a doma / venku, znak soupeře, název, den a čas. Doma červeně. */
function karty(ctx, v, h) {
  const l = (h.zapasy || []).slice(0, MAX_KARET);
  if (!l.length) return;
  const m = mrizkaKaret(l.length, v.w, v.h), { kw, kh } = m, y0 = v.y + (v.h - m.radku * kh - (m.radku - 1) * m.mezera) / 2, hl = kh * 0.17, kraj = kw * 0.055;
  l.forEach((z, i) => {
    const r = Math.floor(i / m.sloupcu), vRade = Math.min(m.sloupcu, l.length - r * m.sloupcu);
    const x = v.x + (v.w - vRade * kw - (vRade - 1) * m.mezera) / 2 + (i % m.sloupcu) * (kw + m.mezera), y = y0 + r * (kh + m.mezera), b = z.doma ? BARVY.cervena : '#3b3e46';
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 9; ctx.fillStyle = '#fbfbf9'; ctx.fillRect(x, y, kw, kh); ctx.restore();
    const g = ctx.createLinearGradient(x, y, x + kw, y + kh); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#e9e9e5'); ctx.fillStyle = g; ctx.fillRect(x, y, kw, kh);
    ctx.fillStyle = b; ctx.fillRect(x, y, kw, hl);
    const vel = hl * 0.62, pw = kw * 0.3;
    T(ctx, h, { text: z.stitek || z.tym, x: x + kraj, y, h: hl, w: kw - 2 * kraj - pw - 8, vel, min: vel * 0.55, vaha: 800, kurziva: true, velka: true });
    T(ctx, h, { text: z.doma ? 'doma' : 'venku', x: x + kw - kraj - pw, y, h: hl, w: pw, vel: vel * 0.8, vaha: 700, kurziva: false, velka: true, mezery: 1, zarov: 'vpravo' });
    const zh = kh * 0.43;
    znakDo(ctx, z.znak, z.souper, x + kraj, y + hl + kh * 0.035, kw - 2 * kraj, zh);
    T(ctx, h, { text: z.souper, x: x + kraj, y: y + hl + zh + kh * 0.06, h: kh * 0.14, w: kw - 2 * kraj, vel: kh * 0.135, min: kh * 0.07, vaha: 800, kurziva: false, velka: true, zarov: 'stred', barva: 'inkoust' });
    const dy = y + kh * 0.815, dh = kh * 0.145;
    ctx.fillStyle = 'rgba(16,17,21,.13)'; ctx.fillRect(x + kraj, dy, kw - 2 * kraj, 2);
    if (z.den && z.cas) {
      T(ctx, h, { text: z.den, x: x + kraj, y: dy + kh * 0.012, h: dh, w: kw * 0.5, vel: kh * 0.098, min: kh * 0.06, vaha: 700, kurziva: false, velka: true, barva: '#3b3e46' });
      T(ctx, h, { text: z.cas, x: x + kw * 0.57, y: dy + kh * 0.012, h: dh, w: kw * 0.43 - kraj, vel: kh * 0.128, min: kh * 0.07, vaha: 800, kurziva: true, zarov: 'vpravo', barva: z.doma ? 'tmavocervena' : 'inkoust' });
    } else T(ctx, h, { text: z.den || z.cas || 'termín upřesníme', x: x + kraj, y: dy + kh * 0.012, h: dh, w: kw - 2 * kraj, vel: kh * 0.1, min: kh * 0.06, vaha: 700, kurziva: false, velka: true, zarov: 'stred', barva: '#3b3e46' });
  });
}

// ---------------------------------------------------------------- hlavní smyčka

function vrstva(ctx, v, h, zdroje, volby) {
  switch (v.t) {
    case 'plocha': plocha(ctx, v, zdroje); break;
    case 'foto': foto(ctx, v, h, volby); break;
    case 'text': textVrstva(ctx, v, h); break;
    case 'znak': znakDo(ctx, h.znaky && h.znaky[v.kdo], h[v.kdo], v.x, v.y, v.w, v.h); break;
    case 'panter': panter(ctx, v, h, zdroje); break;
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
    default: break; // neznámá vrstva z novější šablony se přeskočí
  }
}

let pomocne = null;

/**
 * Nakreslí šablonu do plátna. `h` = hodnoty: texty pro {zástupce}, fotky [{img, x, y, zoom}], znaky {nas, souper, domaci,
 * hoste}, panter {skryt, zrcadlit, dx, dy, vel, poza, pridany, cislo}, strelci, zaklad, nahradnici, rozestaveni, zapasy. `zdroje` = { dres, pantery }.
 */
export function kresli(canvas, sablona, format, h, zdroje, volby) {
  const [W, H] = ROZMERY[format];
  if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = BARVY.inkoust; ctx.fillRect(0, 0, W, H);
  const hodnoty = Object.assign({}, sablona.vychozi, h, { foto: !!(h.fotky && h.fotky[0]), foto2: !!(h.fotky && h.fotky[1]) });
  const vP = vrstvaPantera(sablona, format, h.panter), vrstvy = sablona[format] || [];
  (panterNavrch(vP, h.panter) ? vrstvy.filter((v) => v !== vP).concat(vP) : vrstvy).forEach((v) => {
    if (!plati(v.kdyz, hodnoty)) return;
    const alfa = v.alfa === undefined ? 1 : v.alfa;
    if (!v.vytrat && !v.stin && alfa === 1) { ctx.save(); vrstva(ctx, v, hodnoty, zdroje, volby || {}); ctx.restore(); return; }
    // průhlednost, vytrácení a stín platí pro vrstvu jako celek → nejdřív do pomocného plátna
    if (!pomocne) pomocne = platno(W, H);
    if (pomocne.width !== W || pomocne.height !== H) { pomocne.width = W; pomocne.height = H; }
    const p = pomocne.getContext('2d');
    p.setTransform(1, 0, 0, 1, 0, 0); p.globalCompositeOperation = 'source-over'; p.globalAlpha = 1; p.clearRect(0, 0, W, H);
    p.save(); vrstva(p, v, hodnoty, zdroje, volby || {}); p.restore();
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
      ctx.drawImage(pomocne, 0, 0); ctx.restore();
    });
    if (!STINY[v.stin]) ctx.drawImage(pomocne, 0, 0);
    ctx.restore();
  });
  if (volby && volby.nahled && (sablona.pole || []).indexOf('foto') >= 0) vyzvaKFotce(ctx, mistaFotek(sablona, format, Object.assign({}, h, { fotky: [{}, {}] })), h.fotky || []);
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
