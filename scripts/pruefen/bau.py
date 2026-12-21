"""Prüft dist/: Titel, Beschreibungen, Sprachverweise, strukturierte Daten, Links, Sitemap, Beiträge.
Aufruf: python scripts/pruefen/bau.py"""

import glob
import html
import json
import os
import re
import sys
from collections import Counter, defaultdict

from gemeinsam import DIST, LIVE

IGNORED = ("/", "/verwaltung/", "/404.html")


def find(pattern, text):
    match = re.search(pattern, text, re.S)
    return html.unescape(match[1]) if match else ""


pages = {}
for file in glob.glob(DIST + "/**/*.html", recursive=True):
    path = "/" + os.path.relpath(file, DIST).replace("\\", "/")
    with open(file, encoding="utf-8") as content:
        pages[re.sub(r"index\.html$", "", path)] = content.read()
with open(DIST + "/sitemap-0.xml", encoding="utf-8") as content:
    sitemap = {url.replace(LIVE, "") for url in re.findall(r"<loc>(.*?)</loc>", content.read())}

errors, posts = [], 0
incoming, titles, descriptions = defaultdict(set), defaultdict(list), defaultdict(list)
for path, page in sorted(pages.items()):
    if path in IGNORED:
        continue
    noindex = "noindex" in find(r'<meta name="robots" content="([^"]*)"', page)
    title = find(r"<title>(.*?)</title>", page)
    description = find(r'<meta name="description" content="([^"]*)"', page)
    titles[title].append(path)
    descriptions[description].append(path)
    if not 0 < len(title) <= 60:
        errors.append(f"Titel mit {len(title)} Zeichen: {path}")
    if not 70 <= len(description) <= 160:
        errors.append(f"Beschreibung mit {len(description)} Zeichen: {path}")
    if len(re.findall(r"<h1\b", page)) != 1:
        errors.append(f"nicht genau eine Hauptüberschrift: {path}")
    if find(r'<link rel="canonical" href="([^"]*)"', page) != LIVE + path:
        errors.append(f"canonical falsch: {path}")
    if (path in sitemap) == noindex:
        errors.append(f"Sitemap und noindex widersprechen sich: {path}")

    for lang, url in re.findall(r'<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"', page):
        target = pages.get(url.replace(LIVE, ""))
        if target is None:
            errors.append(f"Sprachverweis ins Leere: {path} -> {url}")
        elif lang != "x-default" and f'href="{LIVE + path}"' not in "".join(re.findall(r"<link rel=\"alternate\"[^>]*>", target)):
            errors.append(f"Sprachverweis nur in eine Richtung: {path} -> {url}")

    data = [json.loads(block) for block in re.findall(r'<script type="application/ld\+json"[^>]*>(.*?)</script>', page, re.S)]
    nodes = [node for block in data for node in block.get("@graph", [block])]
    if path.count("/") > 2 and not any(node["@type"] == "BreadcrumbList" for node in nodes):
        errors.append(f"Brotkrumen fehlen: {path}")

    for link in {html.unescape(href) for href in re.findall(r'<a\b[^>]*href="([^"]+)"', page)}:
        target = link.replace(LIVE, "", 1).split("#")[0].split("?")[0]
        if target.startswith("/"):
            if target not in pages:
                errors.append(f"toter Link: {path} -> {link}")
            elif target != path:
                incoming[target].add(path)

    if re.search(r"/blog/.+/$", path):
        posts += 1
        post = next((node for node in nodes if node["@type"] == "BlogPosting"), {})
        if not post.get("author", {}).get("name"):
            errors.append(f"Beitrag ohne Autor: {path}")
        if len(post.get("citation", [])) < 2:
            errors.append(f"Beitrag mit weniger als zwei Quellen: {path}")
        if "[[" in find(r"<main\b[^>]*>(.*)</main>", page):
            errors.append(f"Grafik nicht ersetzt: {path}")

for values in (titles, descriptions):
    errors += [f"doppelt auf {', '.join(paths)}: {text[:70]}" for text, paths in values.items() if len(paths) > 1]
errors += [f"kein interner Link auf {path}" for path in sorted(sitemap) if not incoming[path]]

print("\n".join(errors) if errors else "keine Fehler")
print(f"{len(pages)} Seiten, davon {posts} Beiträge und {len(sitemap)} in der Sitemap")
sys.exit(1 if errors else 0)
