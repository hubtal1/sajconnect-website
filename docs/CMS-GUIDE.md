# SAJ Connect: Inhalte pflegen

Blog-Artikel und Stellenanzeigen pflegst du im Browser unter
https://www.sajconnect.com/verwaltung/. Jedes Speichern ist ein Commit auf `main`,
danach baut Cloudflare die Website automatisch neu (etwa 2 Minuten).

## Anmeldung

Vor der Seite steht eine Anmeldung von Cloudflare (Access). Hinein kommt nur, wer in der Regel
„Verwaltung: nur freigegebene Personen“ steht. Die Anmeldung gilt 24 Stunden.

Weitere Personen: Cloudflare → Zero Trust → Access controls → Policies → Regel öffnen →
E-Mail-Adresse ergänzen.

## Einmalig: Zugriffsschlüssel

Zum Speichern brauchst du zusätzlich einen GitHub-Schlüssel:

1. GitHub → Settings → Developer settings → Fine-grained personal access tokens → **Generate new token**
2. **Repository access:** nur `hubtal1/sajconnect-website`
3. **Permissions:** Contents → Read and write
4. Schlüssel in der Verwaltung eintragen und **Speichern** klicken

Der Schlüssel bleibt nur in diesem Browser. Wer ihn hat, kann die Website ändern:
nicht weitergeben, auf fremden Rechnern nicht eintragen, bei Verlust auf GitHub löschen.

## Blog-Artikel

- **Neuer Artikel** oder vorhandenen Eintrag bearbeiten, je Sprache Titel, Beschreibung und Text
- **Autor:** Voreinstellung „Sebastian Schweiger“. Kurztext und LinkedIn-Link unter dem Beitrag
  kommen aus `src/config/people.ts` und `people` in den Sprachdateien. Ein Name, der dort fehlt,
  erscheint ohne Profil
- **Grafik:** als eigener Absatz, zum Beispiel `[[grafik:gebuehr]]`. Vorhandene Namen stehen in
  `src/figures/figures.mjs`
- **Als Entwurf speichern:** Der Artikel erscheint nicht auf der Website

Zwei Angaben stehen nur im Kopf der Datei `src/content/blog/<name>.<sprache>.md`. Die Verwaltung
behält sie beim Speichern:

- `reviewedAt: 2026-12-21`: Datum der letzten fachlichen Prüfung, sichtbar im Beitrag
- `sources: ["Bezeichnung | https://…", "…"]`: mindestens zwei Primärquellen je Fachbeitrag,
  alles in einer Zeile

## Stellenanzeigen

Titel, Standort, Anstellungsart, Abteilung, Kurzbeschreibung und Text je Sprache.
Solange es keine Stelle gibt, steht die Karriereseite auf `noindex`; mit der ersten
veröffentlichten Stelle ändert der Build das von selbst.

## Seitentexte

Überschriften, Knöpfe und Texte der festen Seiten stehen in `src/i18n/de.json`, `en.json` und
`pt-br.json`. Nur die Werte ändern, nie die Schlüssel, und immer alle drei Sprachen.
Danach `npm run check` und `npm run build`.
