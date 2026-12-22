# Firmenabfrage

Internes Werkzeug zur Firmenrecherche über [OpenRegister](https://docs.openregister.de): Suche,
Stammdaten, Leitung, Eigentümer, Beteiligungen, Netzwerk, Kennzahlen, Dokumente. Es gehört nicht
zur Website und wird nicht mit ihr veröffentlicht.

## Auf dem eigenen Rechner

Braucht Node 22 oder neuer, keine Pakete.

```bash
cd werkzeuge/firmenabfrage
node server.mjs --demo                                # erfundene Beispieldaten, ohne Schlüssel
echo 'OPENREGISTER_API_KEY=<schlüssel>' > .env        # .env steht in .gitignore
node server.mjs                                       # http://localhost:4400
```

Den Schlüssel gibt es unter <https://openregister.de/keys>. Er gehört nie ins Repository.

## Als eigener Cloudflare Worker

```bash
cd werkzeuge/firmenabfrage
npx wrangler deploy
npx wrangler secret put ZUGANG_PASSWORT        # langes Passwort, Benutzername ist beliebig
npx wrangler secret put OPENREGISTER_API_KEY
```

Ohne `ZUGANG_PASSWORT` antwortet der Worker nur mit einer Fehlermeldung.

## Kosten je Abruf (Stand Dezember 2026)

| Abruf | Credits |
|---|---|
| Suche nach Namen | 1 |
| Suche mit Filtern, je Seite | 10 |
| Firmenprofil, Personenprofil | je 10 |
| Eigentümer, Beteiligungen, Bilanzdaten, Dokument | je 10 |
| Wirtschaftlich Berechtigte | 25 |

Der freie Tarif enthält 500 Credits im Monat. Personen brauchen einen bezahlten Tarif.
Bereits geladene Ergebnisse bleiben bis zum Neuladen der Seite erhalten und kosten nicht erneut.

## Prüfen

```bash
node --test
```
