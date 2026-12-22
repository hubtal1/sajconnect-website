# CLAUDE.md: Website www.sajconnect.com

Marketing-Website der SAJ Connect GmbH in Deutsch, Englisch und brasilianischem Portugiesisch.
**Dieses Repository ist öffentlich:** keine Passwörter, Schlüssel, Kundennamen oder internen
Notizen eintragen.

## Aufbau

Statische Seite mit Astro 5 und Tailwind 4. React nur im Kontaktformular und in der Verwaltung.
Gehostet als Cloudflare Worker (nicht Pages).

| Ort | Inhalt |
|---|---|
| `src/i18n/{de,en,pt-br}.json` | Alle Texte der festen Seiten, dieselben Schlüssel in jeder Datei |
| `src/pages/[lang]/` | Seiten je Sprache |
| `src/content/blog/`, `jobs/` | Beiträge und Stellen als `<name>.<sprache>.md`, Felder in `src/content/config.ts` |
| `src/config/` | `company.ts` Firmendaten, `people.ts` genannte Personen |
| `src/figures/figures.mjs` | Grafiken für Beiträge, eingefügt mit `[[grafik:name]]` |
| `src/lib/seo.ts` | Titel, Beschreibungen, strukturierte Daten |
| `src/styles/global.css` | Farben, Schrift, Bausteine |
| `src/components/admin/` | Editor unter `/verwaltung/`, Anleitung in `docs/CMS-GUIDE.md` |
| `integrations/` | Sicherheits-Header, Änderungsdatum der Sitemap, Weiterleitungen beim Bauen |
| `public/_redirects`, `_headers` | Weiterleitungen und Header für Cloudflare |
| `scripts/pruefen/` | Prüfungen für Bau, Vorschau und Live-Seite |
| `werkzeuge/firmenabfrage/` | Internes Recherchewerkzeug (OpenRegister), nicht Teil der Website, siehe README dort |
| `worker/index.js` | Nur `/api/*` (Kontaktformular); Zugangsdaten liegen in Cloudflare |

## Befehle

```bash
npm install
npm run dev      # http://localhost:4321
npm run check    # Typen und Inhalte, muss 0 Fehler melden
npm run build    # baut nach dist/
npm run preview  # zeigt dist/ lokal, ohne Cloudflare-Header und ohne /api/
node scripts/pruefen/alles.mjs <adresse>  # prüft Vorschau oder Live-Seite, siehe README dort
```

## Veröffentlichen

`main` ist live: Jeder Push auf `main` geht nach etwa 2 Minuten online, auch reine Dokumentation.

1. Zweig von `main` anlegen, ändern, `npm run check` und `npm run build`.
2. Zweig pushen. Cloudflare baut eine Vorschau; die Adresse steht auf GitHub am Commit unter
   „Workers Builds“ als „Preview URL“.
3. Vorschau mit `scripts/pruefen/alles.mjs` prüfen und neue Bereiche ansehen: hell und dunkel,
   Handy (375 px) und Desktop. Vorschauen sind immer auf `noindex`.
4. Diff und Vorschau zeigen und auf das OK warten.
5. Mit `git merge --no-ff` in `main` übernehmen und pushen.
6. Dieselbe Prüfung live wiederholen. In der ersten Minute kommt teils noch die alte Fassung:
   Abweichungen einmal wiederholen.
7. Bei einem echten Fehler sofort in Cloudflare auf die vorherige Version zurückrollen
   (Worker → Deployments) und berichten.

Speichern in `/verwaltung/` schreibt direkt auf `main`. Vor jeder Arbeit deshalb `git pull`.

## Stolperfallen

- Neue Skripte direkt im HTML brauchen einen Neubau, sonst sperrt sie die Sicherheitsregel (CSP).
- `_redirects`: feste Regeln vor solche mit `*` oder `:name`, davon höchstens 100.
- Cloudflares eigenes Bot-Skript erzeugt live eine CSP-Meldung je Seite. Das ist bekannt und harmlos.
