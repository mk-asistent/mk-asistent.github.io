# Verze service workeru podle obsahu souborů aplikace – Python obdoba testy/sw_verze.js pro PC bez Node.js
# (pracovní PC). Otisk je stejný jako z Node (ověřeno 7. 10. 2026 na HEAD 0f44a36).
#   python testy/sw_verze.py            kontrola VERZE v sw.js
#   python testy/sw_verze.py --zapsat   přepíše VERZE v sw.js
#   python testy/sw_verze.py --head     otisk ze souborů posledního commitu (kontrola výpočtu proti Node)
import hashlib
import posixpath
import re
import subprocess
import sys
from pathlib import Path

KOREN = Path(__file__).resolve().parent.parent
Z_HEAD = '--head' in sys.argv
APLIKACE = [('sw.js', '', 'asistent-', []), ('studio/sw.js', 'studio/', 'studio-', ['pantery', 'pantery/male', 'znaky'])]  # Asistent a Studio


def cti(f):
    if Z_HEAD:
        cesta = f[2:] if f.startswith('./') else f
        return subprocess.run(['git', '-C', str(KOREN), 'show', 'HEAD:' + cesta], capture_output=True, check=True).stdout
    return (KOREN / f).read_bytes()


def vypis(slozka):
    if Z_HEAD:
        r = subprocess.run(['git', '-C', str(KOREN), 'ls-tree', '--name-only', 'HEAD:' + slozka], capture_output=True)
        return r.stdout.decode('utf-8').split('\n') if r.returncode == 0 else []
    return [x.name for x in (KOREN / slozka).iterdir()] if (KOREN / slozka).is_dir() else []


def otisk(sw, slozka, predpona, pozdeji):
    """VERZE a řádek OTISKY (jen Studio: otisk každého souboru zvlášť) – stejně jako sw_verze.js."""
    seznam = re.search(r"const SOUBORY = \[([\s\S]*?)\];", sw)
    if not seznam:
        raise SystemExit('V sw.js chybí seznam SOUBORY.')
    hned = [x[1:-1] for x in re.findall(r"'[^']+'", seznam.group(1)) if x != "'./'"]
    dal = [s + '/' + f for s in pozdeji for f in sorted(x for x in vypis(slozka + s) if x.endswith('.webp'))]
    h, kazdy = hashlib.sha1(), []
    for f in hned + [x for x in dal if x not in hned]:
        obsah = cti(posixpath.normpath(slozka + f))
        if not re.search(r"\.(png|jpe?g|webp|ico)$", f, re.I):
            obsah = obsah.decode('utf-8').replace('\r\n', '\n').encode('utf-8')  # konce řádků jako v Node
        h.update(f.encode('utf-8') + b'\0')
        h.update(obsah)
        h.update(b'\0')
        kazdy.append("'" + f + "': '" + hashlib.sha1(obsah).hexdigest()[:10] + "'")
    return predpona + h.hexdigest()[:12], 'const OTISKY = {' + ', '.join(kazdy) + '};' if pozdeji else ''


for soubor, slozka, predpona, pozdeji in APLIKACE:
    sw = cti(soubor).decode('utf-8')
    mel, otisky = otisk(sw, slozka, predpona, pozdeji)
    ma = re.search(r"const VERZE = '([^']+)';", sw).group(1)
    if '--zapsat' in sys.argv and not Z_HEAD:
        cesta = KOREN / soubor
        text = re.sub(r"const VERZE = '[^']+';", "const VERZE = '" + mel + "';", cesta.read_bytes().decode('utf-8'), count=1)
        cesta.write_bytes((re.sub(r'const OTISKY = \{[^}]*\};', lambda m: otisky, text, count=1) if otisky else text).encode('utf-8'))
        print('VERZE v ' + soubor + ': ' + mel)
    elif ma == mel and otisky in sw:
        print(soubor + ' VERZE sedí (' + ma + ')')
    else:
        print(soubor + ' VERZE nesedí s obsahem: je ' + ma + ', má být ' + mel + ' → python testy/sw_verze.py --zapsat')
        sys.exitcode = 1
sys.exit(getattr(sys, 'exitcode', 0))
