// Verze service workeru podle obsahu souborů aplikace (sw.js SOUBORY).
//   node testy/sw_verze.js            kontrola (test_aplikace.js ji volá taky)
//   node testy/sw_verze.js --zapsat   přepíše VERZE v sw.js
// Obojí platí i pro Studio (studio/sw.js) – sdílí s Asistentem moduly z js/, takže se jejich verze mění spolu.
// Service worker posílá aplikaci z jedné uložené verze – bez nové VERZE by se změna k nikomu nedostala.
// Studio má navíc OTISKY = otisk každého souboru zvlášť: nová verze pak stáhne jen to, co se změnilo (šetří data v telefonu), a pózy pantera
// (studio/pantery/*.webp, male/*.webp mimo SOUBORY) se berou až při použití.
// Konce řádků se sjednotí (git na Windows dává CRLF), takže otisk je stejný na obou PC i na GitHubu.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const KOREN = path.join(__dirname, '..');
const APLIKACE = [{ sw: 'sw.js', slozka: '', predpona: 'asistent-' }, { sw: 'studio/sw.js', slozka: 'studio', predpona: 'studio-', pozdeji: ['pantery', 'pantery/male', 'znaky'] }];

function soubory(sw) {
  const m = /const SOUBORY = \[([\s\S]*?)\];/.exec(sw);
  if (!m) throw new Error('V sw.js chybí seznam SOUBORY.');
  return (m[1].match(/'([^']+)'/g) || []).map((x) => x.slice(1, -1));
}

function otisk(a) {
  const h = crypto.createHash('sha1');
  seznam(a).forEach((f) => h.update(f + '\0').update(obsah(a, f)).update('\0'));
  return a.predpona + h.digest('hex').slice(0, 12);
}
/** Soubory aplikace a za nimi ty, které se stahují až při použití (podle abecedy). */
function seznam(a) {
  const hned = soubory(fs.readFileSync(path.join(KOREN, a.sw), 'utf8')).filter((f) => f !== './');
  return hned.concat((a.pozdeji || []).flatMap((s) => { const d = path.join(KOREN, a.slozka, s); return fs.existsSync(d) ? fs.readdirSync(d).filter((f) => /\.webp$/.test(f)).sort().map((f) => s + '/' + f) : []; }).filter((f) => !hned.includes(f)));
}
function obsah(a, f) {
  const o = fs.readFileSync(path.join(KOREN, a.slozka, f));
  return /\.(png|jpe?g|webp|ico)$/i.test(f) ? o : Buffer.from(o.toString('utf8').replace(/\r\n/g, '\n'), 'utf8');
}
/** Řádek OTISKY do sw.js ('' = aplikace je nemá). */
const otisky = (a) => (a.pozdeji ? 'const OTISKY = {' + seznam(a).map((f) => "'" + f + "': '" + crypto.createHash('sha1').update(obsah(a, f)).digest('hex').slice(0, 10) + "'").join(', ') + '};' : '');

/** Kontrola obou aplikací; `ma` a `mel` patří té první, která nesedí (jinak Asistentovi). */
function zkontroluj() {
  const v = APLIKACE.map((a) => {
    const sw = fs.readFileSync(path.join(KOREN, a.sw), 'utf8'), ma = (/const VERZE = '([^']+)';/.exec(sw) || [])[1], mel = otisk(a);
    return { ok: ma === mel && sw.includes(otisky(a)), ma, mel };
  });
  return v.find((x) => !x.ok) || v[0];
}

function zapis() {
  return APLIKACE.map((a) => {
    const soubor = path.join(KOREN, a.sw), nova = otisk(a);
    fs.writeFileSync(soubor, fs.readFileSync(soubor, 'utf8').replace(/const VERZE = '[^']+';/, "const VERZE = '" + nova + "';").replace(/const OTISKY = \{[^}]*\};/, () => otisky(a)));
    return nova;
  }).join(', ');
}

module.exports = { otisk, zkontroluj, zapis };

if (require.main === module) {
  if (process.argv.includes('--zapsat')) {
    console.log('VERZE v sw.js: ' + zapis());
  } else {
    const v = zkontroluj();
    console.log(v.ok ? 'sw.js VERZE sedí (' + v.ma + ')' : 'sw.js VERZE nesedí s obsahem: je ' + v.ma + ', má být ' + v.mel + ' → node testy/sw_verze.js --zapsat');
    if (!v.ok) process.exitCode = 1;
  }
}
