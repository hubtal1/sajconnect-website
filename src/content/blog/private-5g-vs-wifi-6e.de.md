---
title: "Private 5G oder Wi-Fi 6E in der Fabrik? Ein ehrlicher Entscheidungsleitfaden"
locale: "de"
description: "Wann sich ein Campusnetz lohnt, wann Wi-Fi die bessere Wahl ist — und warum die Antwort oft ‚beides‘ lautet. Mit Prüffragen für Ihre Entscheidung."
seoTitle: "5G-Campusnetz oder WLAN (Wi-Fi 6E) in der Fabrik: Leitfaden"
seoDescription: "Wann sich ein Campusnetz lohnt, wann WLAN die bessere Wahl ist und warum die Antwort oft „beides“ lautet. Mit Prüffragen zur Entscheidung."
author: "Sebastian Schweiger"
publishedAt: 2026-07-10
reviewedAt: 2026-12-21
tags: ["private-5g", "wifi", "industry"]
sources: ["Bundesnetzagentur: Allgemeinzuteilung WLAN 5.945–6.425 MHz, Vfg. 76/2025 (PDF) | https://www.bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Frequenzen/Allgemeinzuteilungen/_DL/MobilfunkDectWlanCBFunk/vfg76_2025.pdf?__blob=publicationFile&v=5", "Bundesnetzagentur: Verwaltungsvorschrift für lokale Frequenzen 3.700–3.800 MHz (PDF) | https://www.bundesnetzagentur.de/SharedDocs/Downloads/DE/Sachgebiete/Telekommunikation/Unternehmen_Institutionen/Frequenzen/OffentlicheNetze/LokaleNetze/Verwaltungsvorschrift3.7-3.8GHz_pdf.pdf", "Gebühren für lokale Frequenzen (BGebV-FreqZut), Anlage B.0.10 | https://www.gesetze-im-internet.de/bnetzafreqzutbgebv/anlage.html", "3GPP TS 38.101-1: 5G-Bänder, darunter n78 (ETSI, PDF) | https://www.etsi.org/deliver/etsi_ts/138100_138199/13810101/18.15.00_60/ts_13810101v181500p.pdf"]
draft: false
---

Die Frage kommt in fast jedem Erstgespräch zur Fabrikvernetzung: „Brauchen wir wirklich Private 5G — oder reicht modernes WLAN?“ Die ehrliche Antwort: Es kommt auf Ihre Prozesse an, nicht auf die Technologie. Beide Welten haben sich weiterentwickelt, und wer heute pauschal zu einer Seite rät, hat entweder etwas zu verkaufen oder nicht genau hingeschaut.

Hier ist der Entscheidungsrahmen, mit dem wir selbst arbeiten.

## Wo Wi-Fi 6E gewinnt

Wi-Fi bleibt für viele Anwendungen die wirtschaftlichste Lösung — und mit 6E (zusätzliches 6-GHz-Band) hat es an genau den Stellen aufgeholt, an denen altes WLAN in Hallen scheiterte: mehr Spektrum, weniger Überlappung, weniger Interferenz.

**Wi-Fi ist meist die richtige Wahl, wenn:**

- die Endgeräte ohnehin Wi-Fi sprechen (Notebooks, Tablets, Scanner, Drucker) — das Ökosystem ist konkurrenzlos breit und günstig
- Ihre Anwendungen **stationär oder langsam beweglich** sind: Arbeitsplätze, Terminals, Sensorik an Maschinen
- die Fläche überschaubar ist und sich mit einem sauber geplanten Access-Point-Raster abdecken lässt
- Ihr IT-Team WLAN-Betrieb bereits beherrscht — kein neues Betriebsmodell, kein SIM-Management

Kurz: Für das „Büro in der Halle“ und stationäre Datenanbindung ist Wi-Fi 6E schwer zu schlagen.

## Wo Private 5G gewinnt

Ein Campusnetz spielt seine Stärken dort aus, wo WLAN physikalisch und konzeptionell an Grenzen stößt:

- **Mobilität mit harten Anforderungen.** Fahrerlose Transportsysteme (FTS/AGV), Stapler-Terminals, mobile Robotik: Beim Zellwechsel bleibt eine 5G-Verbindung praktisch unterbrechungsfrei — das Handover steuert das Netz, nicht das Endgerät. WLAN-Roaming ist auch mit 802.11r in der Praxis eine häufige Störungsquelle — genau dann, wenn sich das Gerät bewegt, also im kritischsten Moment.
- **Lizenziertes Spektrum.** Im 3,7–3,8-GHz-Band funken in Ihrem Zuteilungsgebiet nur Sie. Kein Gastgerät, keine Mikrowelle — und Nachbarnetze sind koordiniert statt zufällig. Für Prozesse, die deterministisch funktionieren müssen, ist Interferenzhoheit der eigentliche Kaufgrund.
- **Große und schwierige Flächen.** Außenbereiche, Hochregale, Metallumgebungen: 5G deckt sie mit deutlich weniger Funkzellen ab als ein WLAN-Raster — und Outdoor ist für Wi-Fi 6E regulatorisch ohnehin eng.
- **Priorisierung und Quality of Service.** Wenn der Not-Halt-Befehl und das Software-Update über dasselbe Netz laufen, wollen Sie festlegen können, wer Vorrang hat. Quality-of-Service ist in 5G Architekturprinzip, nicht Zubehör.
- **SIM-basierte Identität.** Ein Gerät ohne Ihre SIM kommt nicht ins Netz — ein anderes Sicherheitsmodell als jedes Passwort- oder Zertifikats-WLAN.

## Die Kostenwahrheit — auf beiden Seiten

Beim Geld wird selten sauber verglichen. Die Punkte, die in Angeboten gern fehlen:

**Bei Private 5G:** Endgeräte und Router mit 5G-Modul kosten spürbar mehr als Wi-Fi-Pendants. SIM-/Profilverwaltung ist ein neuer Betriebsprozess. Und ein Campusnetz will betrieben werden — die Frage „wer macht Day-2?“ gehört in jede Kalkulation. Die Frequenzzuteilung der Bundesnetzagentur ist dagegen der kleinste Posten: eine überschaubare Verwaltungsgebühr, abhängig von Fläche, Bandbreite und Laufzeit — typisch vier- bis niedrig fünfstellig für zehn Jahre.

**Bei Wi-Fi:** In anspruchsvollen Hallen wird das Access-Point-Raster dicht — Verkabelung, Switches und Montage summieren sich. Und die Kosten wiederkehrender Interference-Probleme tauchen in keinem Angebot auf, sondern erst im Betrieb: als Stillstand, Fehlersuche und Frust.

## Die Prüffragen für Ihre Entscheidung

1. Bewegen sich Ihre kritischen Geräte — und reißt ein Prozess ab, wenn die Verbindung 2 Sekunden hakt?
2. Teilen Sie sich die Funkumgebung mit Nachbarn, Gästen oder eigenen Altsystemen?
3. Müssen Außenflächen, Höfe oder Hochregallager abgedeckt werden?
4. Gibt es Anwendungen, die garantierte Latency oder Priorisierung brauchen?
5. Sind Ihre Endgeräte überhaupt mit 5G-Modulen verfügbar — oder wäre alles Nachrüstung?
6. Wer betreibt das Netz in drei Jahren — Ihr Team, ein Partner, der Ausrüster?

Dreimal oder öfter „ja“ bei 1–4: Rechnen Sie Private 5G ernsthaft durch. Überwiegend „nein“ und Frage 5 dagegen: Ein gut geplantes Wi-Fi 6E wird Sie glücklicher und günstiger machen.

[[grafik:entscheidung]]

## Die realistische Antwort heißt oft: beides

Die meisten Fabriken, die wir sehen, fahren am Ende hybrid: Wi-Fi für Büro, Commodity-Geräte und stationäre Anbindung — Private 5G für die mobilen und kritischen Prozesse. Entscheidend ist nicht die Religionsfrage „5G oder WLAN“, sondern eine saubere Zuordnung: Welcher Prozess braucht welche Eigenschaften, und was kostet ein Ausfall wirklich?

Genau diese Zuordnung ist der erste Schritt in unserer Methodik — vor jeder Technologie-Entscheidung steht die Analyse. Wenn Sie gerade vor dieser Frage stehen: [Sprechen wir über Ihr Vorhaben](/de/contact/) — ein Erstgespräch klärt meist schon, in welche Richtung Ihre Fabrik tendiert.
