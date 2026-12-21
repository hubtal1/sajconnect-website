# Prüfskripte

Prüfen den fertigen Bau, eine Cloudflare-Vorschau oder die Live-Seite. Es wird nur gelesen; das
Kontaktformular wird abgefangen und nichts verschickt.

```bash
npm run build                                                  # dist/ ist der Vergleichsstand
node scripts/pruefen/alles.mjs https://www.sajconnect.com      # oder Vorschau-Adresse
```

`dist/` muss aus demselben Stand gebaut sein wie die geprüfte Adresse. Alle Skripte aus dem
Projektordner starten. Bei Abweichungen enden sie mit Code 1.

| Skript | Prüft |
|---|---|
| `alles.mjs <adresse>` | startet alle folgenden Prüfungen gleichzeitig |
| `bau.py` | `dist/`: Titel, Beschreibungen, Sprachverweise, strukturierte Daten, tote Links, Sitemap |
| `editor.mjs` | Beiträge und Stellen überstehen Öffnen und Speichern in `/verwaltung/` unverändert |
| `adressen.py <adresse>` | Statuscode und Ziel aller Seiten und Weiterleitungen, Ketten |
| `inhalt.py <adresse>` | Seiten gleich `dist/`, Sicherheitsregeln, noindex, Cache, Sitemap |
| `sprachlinks.py <adresse>` | drei Sprachlinks im HTML jeder Seite |
| `sprachmenue.mjs <adresse>` | Sprachmenü auf Handy und Desktop |
| `bedienung.mjs <adresse> [ordner]` | Konsole, Hauptknopf, Cookie-Hinweis, hell/dunkel, Formular, Widerspruch |
| `ladezeit.mjs <pfad> <adresse> …` | größtes Element (LCP) und Verschiebungen auf gedrosseltem Handy |
| `bilder.mjs <adresse> <ordner> <breite> <light\|dark> <pfad> …` | Bildschirmfotos ganzer Seiten |
| `server.mjs [port]` | zeigt `dist/` lokal mit den Regeln aus `_headers` |

Pfade für `ladezeit.mjs` und `bilder.mjs` in Git Bash ohne führenden Schrägstrich angeben, zum
Beispiel `de/about/`.

## Voraussetzungen

Node, Python 3, curl und für die Browser-Prüfungen Playwright. Es ist bewusst keine feste
Abhängigkeit, damit der Bau bei Cloudflare schlank bleibt:

```bash
npm install --no-save playwright
npx playwright install chromium
```

Ist Playwright schon woanders installiert, genügt dessen `index.mjs` in der Umgebungsvariablen
`PLAYWRIGHT_MODUL`, als Pfad oder `file://`-Adresse.
