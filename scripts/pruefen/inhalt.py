"""Ausgelieferte Seiten gegen den lokalen Bau: Inhalt, CSP, noindex, Cache, Sitemap.
Aufruf: python scripts/pruefen/inhalt.py [adresse]"""

import glob
import os
import re
import sys
from collections import Counter
from concurrent.futures import ThreadPoolExecutor

from gemeinsam import DIST, LIVE, LOGIN_HOST, base_url, built_pages, curl, local_html

BASE = base_url()


def get(path):
    _, answer = curl("-i", BASE + path)
    head, _, body = answer.partition("\r\n\r\n")
    pairs = (line.split(":", 1) for line in head.split("\r\n")[1:] if ":" in line)
    return {name.lower(): value.strip() for name, value in pairs}, body


def normal(html):
    """Ohne Cloudflares Bot-Skript und ohne die Insel-Kennungen, die jeder Bau neu vergibt."""
    html = re.sub(r"<script>\(function\(\)\{function c\(\).*?</script>", "", html, flags=re.S)
    html = re.sub(r'(<astro-island uid=")[^"]*', r"\1", html)
    return re.sub(r"\s+", " ", html).strip()


def check(path):
    headers, body = get(path)
    if LOGIN_HOST in headers.get("location", ""):
        return path, []
    local = local_html(path)
    problems = []
    scripts = re.search(r"script-src ([^;]*)", headers.get("content-security-policy", ""))
    if not scripts or "unsafe-inline" in scripts[1] or "sha256-" not in scripts[1]:
        problems.append("CSP " + (scripts[1][:80] if scripts else "fehlt"))
    if normal(body) != normal(local):
        problems.append(f"Inhalt anders ({len(body)}/{len(local)} Zeichen)")
    # Vorschauen senden immer noindex, deshalb zählt der Header nur live.
    meta = 'name="robots" content="noindex' in local
    if BASE == LIVE and meta != ("noindex" in headers.get("x-robots-tag", "")):
        problems.append(f"noindex: Header {headers.get('x-robots-tag')}, Seite {meta}")
    return path, problems


def sitemap(xml):
    entry = r"<loc>https://www\.sajconnect\.com([^<]+)</loc>(?:<lastmod>([^<]+)</lastmod>)?"
    return {path: changed[:10] for path, changed in re.findall(entry, xml)}


with ThreadPoolExecutor(12) as pool:
    results = list(pool.map(check, built_pages()))
bad = [(path, problems) for path, problems in results if problems]
for path, problems in bad:
    print("ABWEICHUNG", path, problems)
print(f"{len(results) - len(bad)}/{len(results)} Seiten gleich dem lokalen Bau, CSP mit Prüfsummen")

script = os.path.basename(glob.glob(os.path.join(DIST, "_astro", "*.js"))[0])
image = os.path.basename(glob.glob(os.path.join(DIST, "_astro", "*.webp"))[0])
for path in ("/de/", f"/_astro/{script}", f"/_astro/{image}", "/logo.svg"):
    headers, _ = get(path)
    print("Cache", path, "|", headers.get("cache-control"), "|", headers.get("content-type"))

served = sitemap(get("/sitemap-0.xml")[1])
with open(os.path.join(DIST, "sitemap-0.xml"), encoding="utf-8") as file:
    same = served == sitemap(file.read())
print(f"Sitemap: {len(served)} Adressen, gleich dem lokalen Bau: {'ja' if same else 'NEIN'},", dict(Counter(served.values())))
sys.exit(1 if bad or not same else 0)
