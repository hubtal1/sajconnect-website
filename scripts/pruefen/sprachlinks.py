"""Sprachlinks im ausgelieferten HTML aller Seiten, ohne JavaScript.
Fehlt eine Übersetzung, muss der Link auf die Blog-Übersicht der Sprache zeigen.
Aufruf: python scripts/pruefen/sprachlinks.py [adresse]"""

import re
import sys
from concurrent.futures import ThreadPoolExecutor

from gemeinsam import LANGS, base_url, built_pages, curl

BASE = base_url()
pages = [path for path in built_pages() if path.split("/")[1] in LANGS]


def check(path):
    _, html = curl(BASE + path)
    rest = re.sub(r"^/[^/]+/", "", path)
    links = [tag for tag in re.findall(r"<a\b[^>]*>", html) if "hreflang" in tag.lower()]
    found = {re.search(r'href="([^"]*)"', tag)[1] for tag in links}
    wanted = {f"/{lang}/{rest}" if f"/{lang}/{rest}" in pages else f"/{lang}/blog/" for lang in LANGS}
    return path, found, wanted


with ThreadPoolExecutor(8) as pool:
    results = list(pool.map(check, pages))
bad = [result for result in results if result[1] != result[2]]
for path, found, wanted in bad:
    print("ABWEICHUNG", path, "gefunden", sorted(found), "erwartet", sorted(wanted))
print(f"{len(results) - len(bad)}/{len(results)} Seiten liefern alle Sprachlinks im HTML")
sys.exit(1 if bad else 0)
