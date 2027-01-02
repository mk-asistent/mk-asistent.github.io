// Video z plátna: H.264 přes WebCodecs a vlastní malý zápis MP4 (moov před daty, ať se přehrává hned). Zvuk je tichá stopa AAC –
// Instagram bere video bez zvukové stopy jako méně běžné a některé přehrávače ho odmítnou. Nic se nikam neposílá, všechno vzniká v zařízení.

const PROFILY = ['640028', '4d0028', '42e028']; // High, Main, Baseline; úroveň 4.0 stačí na 1080 × 1920 při 30 snímcích
const KLIC_S = 2, FRONTA = 6, CAS = 90000;      // klíčový snímek po 2 s, nejvíc snímků čekajících na zakódování, dílků za sekundu u obrazu
const ZVUK = 44100, RAMEC = 1024;
// jeden tichý rámec AAC-LC, 44,1 kHz stereo: dva prázdné kanály (ID_CPE, nulové max_sfb) a konec
const TICHO = Uint8Array.of(0x21, 0x00, 0x03, 0x40, 0x68, 0x1c), AAC_LC = [0x12, 0x10];

const nastaveni = (profil, sirka, vyska, fps) => ({ codec: 'avc1.' + profil, width: sirka, height: vyska, framerate: fps, bitrate: 8e6, bitrateMode: 'variable', latencyMode: 'quality', avc: { format: 'avc' } });

/** Nastavení kodéru, které zařízení zvládne, nebo null. */
async function vyberKoder(sirka, vyska, fps) {
  if (!self.VideoEncoder || !self.VideoFrame) return null;
  for (const p of PROFILY) {
    const n = nastaveni(p, sirka, vyska, fps);
    try { if ((await VideoEncoder.isConfigSupported(n)).supported) return n; } catch (e) { /* zkusí se další profil */ }
  }
  return null;
}
let umi = null;
/** Jde tady vyrobit video? (jednou zjištěné platí) */
export const umiVideo = () => (umi = umi || vyberKoder(1080, 1920, 30).then(Boolean));

/**
 * Vyrobí video: `nakresli(ctx, tMs)` kreslí jednotlivé snímky, `naPostup(0–1)` hlásí průběh, `signal` (AbortSignal) výrobu přeruší.
 * → Blob video/mp4. Mezi snímky se pouští stránka ke slovu a na kodér se čeká, takže telefon nezamrzne.
 */
export async function vyrobVideo({ sirka, vyska, fps, sekund, nakresli, naPostup, signal }) {
  const n = await vyberKoder(sirka, vyska, fps);
  if (!n) throw new Error('Tohle zařízení neumí vyrobit video.');
  const plno = document.createElement('canvas'), ctx = (plno.width = sirka, plno.height = vyska, plno.getContext('2d', { alpha: false }));
  const pocet = Math.max(1, Math.round(sekund * fps)), vzorky = [];
  let popis = null, plnyRozsah = false, chyba = null, koder = null;
  const zastav = () => { if (signal && signal.aborted) throw new DOMException('Výroba videa je zrušená.', 'AbortError'); if (chyba) throw chyba; };
  try {
    koder = new VideoEncoder({
      output(kus, m) {
        const d = new Uint8Array(kus.byteLength); kus.copyTo(d);
        const dc = m && m.decoderConfig;
        if (dc && dc.description) { popis = bajty(dc.description); plnyRozsah = !!(dc.colorSpace && dc.colorSpace.fullRange); } // grafické karty kódují jas 0–255
        vzorky.push({ d, klic: kus.type === 'key', t: kus.timestamp });
      },
      error(e) { chyba = e; }
    });
    koder.configure(n);
    let naposled = performance.now();
    for (let i = 0; i < pocet; i++) {
      zastav();
      nakresli(ctx, i * 1000 / fps);
      const snimek = new VideoFrame(plno, { timestamp: Math.round(i * 1e6 / fps), duration: Math.round(1e6 / fps) });
      koder.encode(snimek, { keyFrame: i % Math.round(KLIC_S * fps) === 0 });
      snimek.close();
      if (naPostup) naPostup(i / pocet);
      while (koder.encodeQueueSize > FRONTA && !chyba) { await oddech(koder); if (signal && signal.aborted) break; }
      if (performance.now() - naposled > 24) { await pust(); naposled = performance.now(); }
    }
    await koder.flush();
    zastav();
  } finally {
    if (koder && koder.state !== 'closed') koder.close();
    plno.width = plno.height = 1;
  }
  if (!popis || vzorky.length !== pocet) throw new Error('Video se nepodařilo zakódovat.');
  if (naPostup) naPostup(1);
  return new Blob(slozMp4({ sirka, vyska, fps, popis, plnyRozsah, vzorky }), { type: 'video/mp4' });
}

const bajty = (b) => (b instanceof ArrayBuffer ? new Uint8Array(b.slice(0)) : new Uint8Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)));
/** Počká, až kodér něco zpracuje (starší Safari událost dequeue nemá, proto i časovač). */
const oddech = (koder) => new Promise((ok) => { const t = setTimeout(ok, 20); koder.addEventListener('dequeue', () => { clearTimeout(t); ok(); }, { once: true }); });
/** Pustí stránku ke slovu; zpráva kanálem na rozdíl od setTimeout nečeká a běží i v zakryté záložce. */
const pust = () => new Promise((ok) => { const k = new MessageChannel(); k.port1.onmessage = () => { k.port1.close(); ok(); }; k.port2.postMessage(0); });

// ---------------------------------------------------------------- zápis MP4

const u32 = (...c) => c.reduce((v, n) => v.concat((n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255), []), u16 = (...c) => c.reduce((v, n) => v.concat((n >>> 8) & 255, n & 255), []);
const znaky = (s) => Array.from(s, (z) => z.charCodeAt(0)), nuly = (n) => new Array(n).fill(0);
/** Krabička MP4: délka, název, obsah (pole čísel nebo bajtů). */
function box(nazev, ...obsah) {
  const delka = 8 + obsah.reduce((s, x) => s + x.length, 0), v = new Uint8Array(delka);
  v.set(u32(delka), 0); v.set(znaky(nazev), 4);
  let i = 8; obsah.forEach((x) => { v.set(x, i); i += x.length; });
  return v;
}
const plny = (nazev, verze, ...obsah) => box(nazev, u32(verze), ...obsah); // krabička s verzí a příznaky
const MATICE = u32(0x10000, 0, 0, 0, 0x10000, 0, 0, 0, 0x40000000);

/** Z délek po sobě [a, a, a, b] skupiny [počet, hodnota] pro stts. */
const skupiny = (l) => l.reduce((v, x) => { const p = v[v.length - 1]; if (p && p[1] === x) p[0]++; else v.push([1, x]); return v; }, []);

function stopa(s) {
  const obraz = s.druh === 'vide', casti = skupiny(s.trvani), klice = s.klice && s.klice.length < s.velikosti.length ? [plny('stss', 0, u32(s.klice.length, ...s.klice))] : [];
  // kodér smí snímky přeházet (B snímky) – pak je u každého posun proti pořadí v souboru
  const posuny = skupiny(s.posuny || []), poradi = posuny.some((p) => p[1]) ? [box('ctts', u32(0x1000000, posuny.length, ...[].concat(...posuny)))] : [];
  return box('trak',
    plny('tkhd', 3, u32(0, 0, s.cislo, 0, s.delkaFilmu), nuly(8), u16(0, obraz ? 0 : 1, obraz ? 0 : 0x100, 0), MATICE, u32(s.sirka * 65536, s.vyska * 65536)),
    box('mdia',
      plny('mdhd', 0, u32(0, 0, s.dilku, s.trvani.reduce((a, b) => a + b, 0)), u16(0x55c4, 0)), // jazyk neurčený
      plny('hdlr', 0, u32(0), znaky(s.druh), nuly(12), znaky(obraz ? 'Obraz' : 'Zvuk'), [0]),
      box('minf', obraz ? plny('vmhd', 1, nuly(8)) : plny('smhd', 0, nuly(4)),
        box('dinf', plny('dref', 0, u32(1), plny('url ', 1))),
        box('stbl',
          plny('stsd', 0, u32(1), s.popis),
          plny('stts', 0, u32(casti.length, ...[].concat(...casti))), ...poradi, ...klice,
          plny('stsc', 0, u32(s.bloky.length), ...s.bloky.map((b, i) => u32(i + 1, b.pocet, 1))),
          plny('stsz', 0, u32(0, s.velikosti.length), ...s.velikosti.map((v) => u32(v))),
          plny('stco', 0, u32(s.bloky.length), ...s.bloky.map((b) => u32(b.misto)))))));
}

/** Dvě stopy prokládané po sekundě. → části souboru pro Blob */
export function slozMp4({ sirka, vyska, fps, popis, plnyRozsah, vzorky }) {
  const krok = Math.round(CAS / fps), FILM = 1000, delkaFilmu = Math.round(vzorky.length / fps * FILM), ramcu = Math.ceil(vzorky.length / fps * ZVUK / RAMEC);
  const obrazBloky = [], zvukBloky = [], data = [];
  let delka = 0, hotovoZvuku = 0;
  for (let i = 0; i < vzorky.length; i += fps) {
    const kus = vzorky.slice(i, i + fps);
    obrazBloky.push({ misto: delka, pocet: kus.length }); kus.forEach((v) => { data.push(v.d); delka += v.d.length; });
    const doZvuku = i + fps >= vzorky.length ? ramcu : Math.min(ramcu, Math.ceil((i + fps) / fps * ZVUK / RAMEC)), n = doZvuku - hotovoZvuku;
    if (n > 0) { zvukBloky.push({ misto: delka, pocet: n }); for (let j = 0; j < n; j++) data.push(TICHO); delka += n * TICHO.length; hotovoZvuku = doZvuku; }
  }
  const avc1 = box('avc1', nuly(6), u16(1), nuly(16), u16(sirka, vyska), u32(0x480000, 0x480000, 0), u16(1), nuly(32), u16(24, 0xffff),
    box('avcC', popis), box('colr', znaky('nclx'), u16(1, 1, 1), [plnyRozsah ? 0x80 : 0]), box('pasp', u32(1, 1)));
  const popisovac = (znacka, ...o) => { const d = [].concat(...o); return [znacka, d.length].concat(d); };
  const mp4a = box('mp4a', nuly(6), u16(1), nuly(8), u16(2, 16, 0, 0), u32(ZVUK * 65536),
    plny('esds', 0, popisovac(3, u16(2), [0], popisovac(4, [0x40, 0x15, 0, 0, 0], u32(128000, 2000), popisovac(5, AAC_LC)), popisovac(6, [2]))));
  const moov = (posun) => {
    const s = (b) => b.map((x) => ({ pocet: x.pocet, misto: x.misto + posun }));
    return box('moov',
      plny('mvhd', 0, u32(0, 0, FILM, delkaFilmu, 0x10000), u16(0x100), nuly(10), MATICE, nuly(24), u32(3)),
      stopa({ druh: 'vide', cislo: 1, dilku: CAS, delkaFilmu, sirka, vyska, popis: avc1, trvani: vzorky.map(() => krok), posuny: vzorky.map((v, i) => (Math.round(v.t * fps / 1e6) - i) * krok), velikosti: vzorky.map((v) => v.d.length), klice: vzorky.reduce((a, v, i) => (v.klic ? a.concat(i + 1) : a), []), bloky: s(obrazBloky) }),
      stopa({ druh: 'soun', cislo: 2, dilku: ZVUK, delkaFilmu, sirka: 0, vyska: 0, popis: mp4a, trvani: new Array(ramcu).fill(RAMEC), velikosti: new Array(ramcu).fill(TICHO.length), bloky: s(zvukBloky) }));
  };
  const ftyp = box('ftyp', znaky('isom'), u32(0x200), znaky('isomiso2avc1mp41')), velikostHlavy = ftyp.length + moov(0).length + 8;
  return [ftyp, moov(velikostHlavy), Uint8Array.from(u32(delka + 8).concat(znaky('mdat')))].concat(data);
}
