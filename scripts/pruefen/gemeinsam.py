"""Gemeinsame Helfer der Python-Prüfungen."""

import glob
import os
import subprocess
import sys

DIST = "dist"
LIVE = "https://www.sajconnect.com"
LANGS = ("de", "en", "pt-br")
# Der Editor liegt hinter einer Anmeldung bei Cloudflare.
EDITOR = "/verwaltung"
LOGIN_HOST = ".cloudflareaccess.com"


def base_url():
    return (sys.argv[1] if len(sys.argv) > 1 else LIVE).rstrip("/")


def built_pages():
    """Adressen aller gebauten Seiten, ohne die Startadresse (sie leitet weiter)."""
    files = glob.glob(os.path.join(DIST, "**", "index.html"), recursive=True)
    paths = ("/" + os.path.relpath(os.path.dirname(f), DIST).replace("\\", "/") + "/" for f in files)
    return sorted(p for p in paths if p != "/./")


def local_html(path):
    with open(os.path.join(DIST, path.strip("/"), "index.html"), encoding="utf-8") as file:
        return file.read()


def curl(*args):
    result = subprocess.run(["curl", "-s", "--compressed", "-m", "30", *args], capture_output=True)
    return result.returncode, result.stdout.decode("utf-8", "replace")
