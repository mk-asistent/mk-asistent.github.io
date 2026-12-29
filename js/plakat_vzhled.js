// Vzhled plakátu FK Agro Vnorovy ve stylu Rozběh (Michal 29. 12. 2026) – čisté funkce, testuje je i Node:
//   plakatHtml  = A3 na šířku ve dvou podobách: B „Dres“ (domácí zápasy na dresu) a A „Úsporný“ (skoro bez barevných ploch)
//   igStrany    = obrázky na Instagram: příspěvek 1080 × 1350 a příběh 1080 × 1920; plný víkend dvě strany po dnech
// Styly jsou v plakaty.css (třídy pt- = tisk, pi- = Instagram). Texty a znaky nesou data-pl-pole = cesta pole v editoru
// (klepnutí v náhledu → pole, plakaty.js skocNaPole). html2canvas neumí object-fit ani mix-blend-mode: znaky drží rámeček
// s max-width / max-height a látka dresu je předkreslený obrázek (plakat/latka/).

import { DNY, dm, esc, terminDatum, pridejDny } from './pomocne.js';

const pole = (cesta, text) => '<span data-pl-pole="' + cesta + '">' + esc(text) + '</span>';
const delka = (s) => (s.length > 19 ? ' pt-xlong' : s.length > 12 ? ' pt-long' : '');
/** „SO 14:30“ → ['SO', '14:30']; bez času na konci → ['', text] */
function denACas(s) {
  const x = /^(.*\S)\s+(\d{1,2}[:.]\d{2})$/.exec(String(s || '').trim());
  return x ? [x[1], x[2]] : ['', String(s || '')];
}
const DEN_KR = { 'NEDĚLE': 'NE', 'SOBOTA': 'SO', 'PÁTEK': 'PÁ' };
const kratce = (den) => { const d = String(den || '').split(' ')[0]; return DEN_KR[d] || d; };

// ---------------------------------------------------------------- A3 na šířku (1400 × 990 px)

/**
 * Obsah plakátu (do prvku .plakat.poster). cesty = { znaky: 'plakat/znaky/', qr: 'plakat/qr/instagram.png', ucet: 'fkagrovnorovy' },
 * podoba 'A' = Úsporný, jinak Dres. Velikosti řádků řeší CSS podle počtu zápasů; dlouhé názvy zmenší plakaty.js.
 */
export function plakatHtml(d, cesty, podoba) {
  const usporny = podoba === 'A';
  const znak = (z) => {
    const kam = ' data-pl-pole="' + z.p + (z.tyden ? '.souper' : '.logo') + '"'; // zápasy v týdnu výběr znaku v editoru nemají
    return z.logo ? '<div class="pt-logo"' + kam + '><img src="' + esc(cesty.znaky + z.logo) + '" alt="' + esc(z.souper) + '"></div>'
      : '<div class="pt-logo pt-blank"' + kam + '>/</div>';
  };
  const oddil = (nazev, pozn) => '<div class="pt-label">' + nazev + (pozn ? '<small>' + pozn + '</small>' : '') + '<i></i></div>';
  const seznam = (k) => d[k].map((z, i) => Object.assign({ p: k + '.' + i }, z));
  const doma = seznam('doma'), mladez = seznam('domaMladez'), venku = seznam('venku');
  const tyden = seznam('vTydnu').map((z) => Object.assign(z, { tyden: true }));
  const jenVenku = !doma.length && !mladez.length;

  // hlavní zápasy: domácí; bez nich u Dresu první z mládeže (jinak by pruh byl prázdný), při víkendu venku první výjezdy
  let hlavni = doma;
  if (jenVenku) hlavni = venku.splice(0, usporny ? 3 : 1);
  else if (!doma.length && !usporny) hlavni = mladez.splice(0, 1);
  const kdyHlavni = (z) => {
    const x = z.den ? [z.den, z.cas] : denACas(z.cas);
    return ['<span data-pl-pole="' + z.p + (z.den ? '.den' : '.cas') + '">' + esc(x[0]) + '</span>', '<b data-pl-pole="' + z.p + '.cas">' + esc(x[1]) + '</b>'].join('');
  };
  const kdo = (z) => pole(z.p + (z.tym ? '.tym' : '.kat'), z.tym || z.kat);
  const zbytek = mladez.length + venku.length + tyden.length;

  // ostatní zápasy ve dvou sloupcích; plný víkend: zápasy v týdnu jdou pod mládež, ať sloupce vyjdou stejně vysoké
  const plno = mladez.length > 0 && venku.length + tyden.length >= 6;
  const radek = (z) => '<div class="pt-row">' + znak(z) + '<div class="pt-desc"><div class="pt-cat">' + pole(z.p + '.kat', z.kat) +
    (z.tyden ? ' · ' + (z.doma ? 'DOMA' : 'VENKU') : '') + '</div><div class="pt-op' + delka(z.souper) + '">' + pole(z.p + '.souper', z.souper) + '</div></div>' +
    '<div class="pt-time">' + (z.den ? '<small>' + pole(z.p + '.den', plno ? DEN_KR[z.den] || z.den : z.den) + '</small>' : '') + pole(z.p + '.cas', z.cas) + '</div></div>';
  const sloupec = (skupiny, venkovni) => {
    const n = skupiny.reduce((a, s) => a + s[1].length, 0);
    return '<div class="pt-part' + (venkovni ? ' pt-away' : '') + (plno || n >= 6 ? ' pt-dense' : n <= 2 ? ' pt-roomy' : '') + '">' +
      skupiny.filter((s) => s[1].length).map((s) => oddil(s[0]) + '<div class="pt-rows" style="flex:' + s[1].length + '">' + s[1].map(radek).join('') + '</div>').join('') + '</div>';
  };
  let sloupce = [];
  if (plno) sloupce = [sloupec([['MLÁDEŽ DOMA', mladez], ['V TÝDNU', tyden]]), sloupec([['VENKU', venku]], true)];
  else {
    if (mladez.length) sloupce.push(sloupec([['MLÁDEŽ DOMA', mladez]]));
    if (!mladez.length && venku.length >= 4) {
      const pul = Math.ceil(venku.length / 2);
      sloupce.push(sloupec([['VENKU', venku.slice(0, pul)]], true), sloupec([['VENKU', venku.slice(pul)], ['V TÝDNU', tyden]], true));
    } else if (venku.length || tyden.length) sloupce.push(sloupec([['VENKU', venku], ['V TÝDNU', tyden]], true));
  }
  const ostatni = sloupce.length ? '<div class="pt-secondary' + (sloupce.length === 1 ? ' pt-one' : '') + '">' + sloupce.join('') + '</div>' : '';

  const hlavicka = '<div class="pt-hd"><div class="pt-logo" data-pl-pole="nasZnak"><img src="' + esc(cesty.znaky + d.nasZnak) + '" alt="FK Agro Vnorovy"></div>' +
    '<div class="pt-headtext"><div class="pt-club">FK AGRO VNOROVY</div><div class="pt-title">' + pole('nadpis', d.nadpis) + '</div></div>' +
    '<div class="pt-date"><b>' + pole('datum', d.datum) + '</b>' + pole('mesic', d.mesic) + '</div></div>';
  const ucet = '@' + esc(String(cesty.ucet || 'fkagrovnorovy').toUpperCase());
  const qr = '<img class="pt-qr" src="' + esc(cesty.qr) + '" alt="Instagram">';
  const misto = pole('paticka.misto', d.paticka.misto), vyzva = pole('vyzva', d.vyzva), dik = pole('paticka.podtitul', d.paticka.podtitul);

  if (usporny) {
    const n = hlavni.length;
    const v = !n ? 0 : !zbytek ? 593 : n === 1 ? (zbytek <= 2 ? 355 : zbytek <= 5 ? 293 : 229) : n === 2 ? (zbytek <= 2 ? 387 : zbytek <= 6 ? 330 : zbytek <= 9 ? 266 : 236)
      : jenVenku ? 550 : Math.min(593, zbytek <= 4 ? 390 : 330);
    const rezim = jenVenku ? ' pt-nodom' : v / Math.max(1, n) < 160 ? ' pt-tight' : n === 1 && v > 320 ? ' pt-big' : '';
    const radekHlavni = (z) => '<div class="pt-main"><div class="pt-kick">' + kdyHlavni(z) + '</div><div class="pt-who"><div class="pt-category"><b>' + kdo(z) + '</b>' +
      (z.soutez ? '<small>' + pole(z.p + '.soutez', z.soutez) + '</small>' : '') + '</div><div class="pt-op' + delka(z.souper) + '">' + pole(z.p + '.souper', z.souper) + '</div></div>' + znak(z) + '</div>';
    return '<div class="pt-a">' + hlavicka + '<div class="pt-body">' + (jenVenku ? oddil('HRAJEME VENKU', 'VÝJEZDY') : oddil('DOMÁCÍ ZÁPASY', misto)) +
      (n ? '<div class="pt-major' + rezim + '" style="height:' + v + 'px">' + hlavni.map(radekHlavni).join('') + '</div>' : '') + ostatni + '</div>' +
      '<div class="pt-ft"><div class="pt-thanks"><div class="pt-call">' + vyzva + '</div><div class="pt-sub">' + dik + '</div></div>' +
      '<div class="pt-handle"><small>' + misto + '</small>' + ucet + '</div>' + qr + '</div></div>';
  }
  const jeden = hlavni.length === 1;
  const dlazdice = (z) => {
    const kdy = '<div class="pt-when">' + kdyHlavni(z) + '</div>';
    return '<div class="pt-feature">' + znak(z) + '<div class="pt-info"><div class="pt-team">' + kdo(z) + '</div>' +
      (z.soutez ? '<div class="pt-comp">' + pole(z.p + '.soutez', z.soutez) + '</div>' : '') + '<div class="pt-opp' + delka(z.souper) + '">' + pole(z.p + '.souper', z.souper) + '</div>' +
      (jeden ? '' : kdy) + '</div>' + (jeden ? kdy : '') + '</div>';
  };
  return '<div class="pt-b">' + hlavicka + '<div class="pt-body"><div class="pt-hero' + (jeden ? ' pt-single' : '') + (zbytek >= 9 || hlavni.length > 2 ? ' pt-compact' : '') +
    '" style="height:' + (zbytek >= 9 ? 262 : zbytek >= 5 ? 290 : 325) + 'px"><div class="pt-jersey"></div><div class="pt-fabric"></div><div class="pt-shade"></div>' +
    '<div class="pt-heroTop"><b>' + (jenVenku ? 'HRAJEME VENKU' : 'HRAJEME DOMA') + '</b><span>' + (jenVenku ? 'VÝJEZD' : misto) + '</span></div>' +
    '<div class="pt-features">' + hlavni.map(dlazdice).join('') + '</div></div>' + ostatni + '</div>' +
    '<div class="pt-ft"><div class="pt-txt"><b>' + vyzva + '</b><div class="pt-sub">' + dik + '</div></div>' +
    '<div class="pt-handle"><span>' + misto + '</span>' + ucet + '</div>' + qr + '</div></div>';
}

// ---------------------------------------------------------------- Instagram: příspěvek 4 : 5 a příběh 9 : 16

const DNY_OD_SOBOTY = [['NE', 1], ['SO', 0], ['PA', -1], ['PO', 2], ['UT', 3], ['ST', 4], ['CT', 5]];
/** Den zápasu z textu plakátu: „SOBOTA 17. 10.“, „NEDĚLE“, „SO“, „PÁ 9. 4.“ → ms místní půlnoci, nepoznaný text = null. */
export function denZapasu(text, sobota) {
  const so = terminDatum(sobota), s = String(text || '').toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
  const x = /(\d{1,2})\.\s*(\d{1,2})\./.exec(s);
  if (x) return new Date(new Date(so).getFullYear(), Number(x[2]) - 1, Number(x[1])).getTime();
  const den = DNY_OD_SOBOTY.find((k) => s.indexOf(k[0]) === 0);
  return den ? pridejDny(so, den[1]) : null;
}

/** Všechny zápasy víkendu po dnech: [{ den: ms | null, nadpis, zapasy: [{ kat, souper, logo, cas, doma, hlavni }] }], ve dni podle času. */
export function podleDnu(d, sobota) {
  const vse = d.doma.map((z) => ({ kat: z.tym, souper: z.souper, logo: z.logo, den: z.den, cas: z.cas, doma: true, hlavni: true }))
    .concat(d.domaMladez.map((z) => ({ kat: z.kat, souper: z.souper, logo: z.logo, den: z.den, cas: z.cas, doma: true })))
    .concat(d.venku.map((z) => { const x = denACas(z.cas); return { kat: z.kat, souper: z.souper, logo: z.logo, den: x[0], cas: x[1], doma: false }; }))
    .concat(d.vTydnu.map((z) => ({ kat: z.kat, souper: z.souper, logo: z.logo, den: z.den, cas: z.cas, doma: !!z.doma })));
  const dny = [];
  vse.forEach((z) => {
    const t = denZapasu(z.den, sobota);
    let x = dny.find((y) => y.den === t);
    if (!x) dny.push(x = { den: t, nadpis: t == null ? 'DALŠÍ ZÁPASY' : DNY[new Date(t).getDay()].toUpperCase() + ' ' + dm(t), zapasy: [] });
    x.zapasy.push(z);
  });
  const minuty = (z) => { const x = /(\d{1,2})[:.](\d{2})/.exec(z.cas || ''); return x ? Number(x[1]) * 60 + Number(x[2]) : 1e4; };
  dny.forEach((x) => x.zapasy.sort((a, b) => minuty(a) - minuty(b)));
  return dny.sort((a, b) => (a.den == null ? 1 : b.den == null ? -1 : a.den - b.den));
}

/**
 * Obrázky na Instagram jako pole stran (obsah prvku .plakat-ig, u příběhu .plakat-ig.pi-pribeh). Běžný víkend = jedna strana
 * doma / venku / v týdnu. Plný víkend by na telefonu nebyl čitelný → dvě strany po dnech (Michal 29. 12.: „dvě strany, ale ať
 * to tam je po dnech“): do soboty a od neděle. jednaStrana = nerozdělovat (motor, který dvě strany neumí zveřejnit).
 */
export function igStrany(d, druh, sobota, cesty, jednaStrana) {
  const H = druh === 'pribeh' ? 980 : 940; // místo na zápasy (px), zbytek je hlavička a patička
  const obr = (logo, trida) => (logo ? '<span class="' + trida + '"><img src="' + esc(cesty.znaky + logo) + '" alt=""></span>' : '<span class="' + trida + ' pi-bz"><i></i></span>');
  const strana = (vpravo, u, obsah) => '<div class="pi-hlava"><div class="pi-latka"></div><div class="pi-zav"></div><div class="pi-zn">' + obr(d.nasZnak, 'pi-nas') + 'FK AGRO VNOROVY<span>' +
    esc(vpravo) + '</span></div><div class="pi-nad">' + esc(d.nadpis) + '</div><div class="pi-dat">' + esc(d.datum) + ' ' + esc(d.mesic) + '</div></div>' +
    '<div class="pi-list" style="font-size:' + u.toFixed(1) + 'px">' + obsah + '</div><div class="pi-pata"><div class="pi-latka"></div></div>';
  const oddil = (nazev, pozn, trida) => '<div class="pi-sk' + (trida || '') + '"><b>' + nazev + '</b><span' + (pozn.length > 20 ? ' class="pi-dl"' : '') + '>' + pozn + '</span></div>';
  const radek = (z, kat) => '<div class="pi-r">' + obr(z.logo, 'pi-z') + '<div class="pi-t"><small>' + (kat || esc(z.kat)) + '</small><b>' + esc(z.souper) + '</b></div>' +
    '<div class="pi-k">' + esc(z.den || '') + '<b>' + esc(z.cas) + '</b></div></div>';
  const karta = (z, kat) => '<div class="pi-h">' + obr(z.logo, 'pi-z') + '<div class="pi-t"><small>' + (kat || esc(z.kat)) + '</small><b>' + esc(z.souper) + '</b></div>' +
    '<div class="pi-k">' + esc(z.den || '') + '<b>' + esc(z.cas) + '</b></div></div>';

  const venku = d.venku.map((v) => { const x = denACas(v.cas); return { kat: v.kat, souper: v.souper, logo: v.logo, den: x[0], cas: x[1] }; });
  const mladez = d.domaMladez.map((m) => Object.assign({}, m, { den: kratce(m.den) }));
  const tyden = d.vTydnu.map((t) => ({ kat: t.kat + (t.doma ? ' · DOMA · ' : ' · VENKU · ') + t.den, souper: t.souper, logo: t.logo, den: '', cas: t.cas }));
  const n = d.doma.length;
  const oddilu = (n + mladez.length ? 1 : 0) + (venku.length ? 1 : 0) + (tyden.length ? 1 : 0);
  const radku = (poDvou) => [mladez, venku, tyden].reduce((a, x) => a + Math.ceil(x.length / (poDvou ? 2 : 1)), 0) + oddilu * 1.27;
  const hlMin = n ? (n === 1 ? 190 : n * 150 + (n - 1) * 12) : 0;
  // jeden sloupec, dokud řádek neklesne pod 84 px; pak ostatní zápasy po dvou vedle sebe
  const dva = (H - hlMin) / radku(false) < 84;
  const vyska = (misto) => Math.min(dva ? 104 : n ? 116 : 166, Math.max(62, (misto - hlMin) / (radku(dva) || 1)));
  const u = vyska(H);

  if (vyska(940) < 88 && !jednaStrana) { // podle příspěvku i u příběhu – oba mají stejně stran
    const dny = podleDnu(d, sobota), so = terminDatum(sobota);
    const pulky = [dny.filter((x) => x.den != null && x.den <= so), dny.filter((x) => x.den == null || x.den > so)];
    if (pulky[0].length && pulky[1].length) {
      return pulky.map((cast, i) => {
        const dilku = cast.reduce((a, x) => a + 1.27 + x.zapasy.reduce((b, z) => b + (z.hlavni ? 1.5 : 1), 0), 0);
        const v = Math.min(124, H / dilku);
        const kde = (z) => '<i class="' + (z.doma ? 'pi-doma' : 'pi-venku') + '">' + (z.doma ? 'DOMA' : 'VENKU') + '</i>' + esc(z.kat);
        return strana((i + 1) + ' / 2', v, cast.map((x) => oddil(x.nadpis, '', '') + x.zapasy.map((z) => {
          const bezDne = Object.assign({}, z, { den: '' });
          return z.hlavni ? '<div class="pi-hd">' + karta(bezDne, kde(z)) + '</div>' : radek(bezDne, kde(z));
        }).join('')).join(''));
      });
    }
  }

  // velký domácí zápas: zbude-li místo, znaky proti sobě
  const zbyva = H - u * radku(dva), velky = n === 1 ? zbyva > 300 : n === 2 && zbyva > 430, zn = Math.round(Math.min(n === 1 ? 290 : 190, zbyva - (n === 1 ? 50 : 250)));
  const soutez = (z) => esc(z.tym) + ' · ' + esc(String(z.soutez || '').split(' DOSP')[0]);
  const velka = (z) => (n === 1
    ? '<div class="pi-h pi-sam" style="--zn:' + zn + 'px">' + obr(d.nasZnak, 'pi-z') + '<div class="pi-t"><small>' + soutez(z) + '</small><b>' + esc(z.souper) + '</b><div class="pi-k">' + esc(z.den) + '<b>' + esc(z.cas) + '</b></div></div>' + obr(z.logo, 'pi-z') + '</div>'
    : '<div class="pi-h pi-vel" style="--zn:' + zn + 'px"><small>' + soutez(z) + '</small><div class="pi-duel">' + obr(d.nasZnak, 'pi-z') + '<i></i>' + obr(z.logo, 'pi-z') + '</div><div class="pi-t"><b>' + esc(z.souper) + '</b></div>' +
      '<div class="pi-k"><span>' + esc(kratce(z.den)) + '</span><b>' + esc(z.cas) + '</b></div></div>');
  const seznam = (l) => '<div class="pi-mr' + (dva ? ' pi-dva' : '') + '">' + l.map((z) => radek(z)).join('') + '</div>';
  return [strana(String(d.vyzva).replace(/!+$/, ''), u,
    (n || mladez.length ? oddil('DOMA', 'AGRO ARÉNA') + (n ? '<div class="pi-hl' + (velky && n > 1 ? ' pi-vedle' : '') + '">' +
      d.doma.map((z) => (velky ? velka(z) : karta(Object.assign({}, z, { den: kratce(z.den) })))).join('') + '</div>' : '') + (mladez.length ? seznam(mladez) : '') : '') +
    (venku.length ? '<div class="pi-v">' + oddil('VENKU', n || mladez.length ? '' : 'TENTO VÍKEND HRAJEME JEN VENKU', ' pi-v') + seznam(venku) + '</div>' : '') +
    (tyden.length ? '<div class="pi-v">' + oddil('V TÝDNU', '', ' pi-v') + seznam(tyden) + '</div>' : ''))];
}
