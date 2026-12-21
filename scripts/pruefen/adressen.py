"""Statuscodes und Weiterleitungen aller Adressen, samt Ketten bis zum Ziel.
Aufruf: python scripts/pruefen/adressen.py [adresse]"""

import os
import sys
from concurrent.futures import ThreadPoolExecutor

from gemeinsam import DIST, EDITOR, LIVE, LOGIN_HOST, base_url, built_pages, curl

BASE = base_url()


def first(path):
    _, out = curl("-o", os.devnull, "-I", "-w", "%{http_code} %{redirect_url}", BASE + path)
    code, _, target = out.strip().partition(" ")
    return code, target.replace(BASE, "").split("?")[0]


def follow(path):
    form = "%{http_code} %{num_redirects} %{url_effective}"
    status, out = curl("-o", os.devnull, "-L", "--max-redirs", "10", "-w", form, BASE + path)
    code, hops, end = (out.strip().split(" ", 2) + ["", "", ""])[:3]
    return status, code, int(hops or 0), end.replace(BASE, "").split("?")[0]


checks = []
with open(os.path.join(DIST, "_redirects"), encoding="utf-8") as rules:
    for line in rules:
        if line.strip() and not line.startswith("#"):
            source, target, code = line.split()
            if "*" not in source and ":" not in source:
                checks.append((source, code, target))
checks += [(path, "200", "") for path in built_pages()]
checks += [(path, "200", "") for path in ("/llms.txt", "/robots.txt", "/sitemap-index.xml", "/sitemap-0.xml")]
checks += [(path, "404", "") for path in ("/pt-br/blog/welcome/", "/admin/", "/gibt-es-nicht/")]

with ThreadPoolExecutor(16) as pool:
    answers = list(pool.map(lambda check: first(check[0]), checks))
    chains = list(pool.map(lambda check: follow(check[0]), checks))

wrong = broken = longest = 0
for (path, code, target), (got, where), (status, end_code, hops, end) in zip(checks, answers, chains):
    good = got == code and where == target
    if path.startswith(EDITOR):
        login = got == "302" and LOGIN_HOST in where
        good = login if BASE == LIVE else login or good
    if not good:
        wrong += 1
        print(f"FEHLER {path} erwartet {code} {target} bekommen {got} {where}")
    longest = max(longest, hops)
    if status or end_code != ("404" if code == "404" else "200") or hops > 2:
        broken += 1
        print(f"KETTE  {path} curl-Code {status}, Ende {end_code} nach {hops} Sprüngen bei {end}")
print(f"{len(checks) - wrong}/{len(checks)} Adressen richtig")
print(f"{len(checks) - broken}/{len(checks)} enden sauber, längste Kette {longest} Sprünge")
sys.exit(1 if wrong or broken else 0)
