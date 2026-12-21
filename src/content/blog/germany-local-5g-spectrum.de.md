---
title: "Die eigene 5G-Frequenz in Deutschland: Was der Antrag wirklich umfasst"
locale: "de"
description: "Lokale 5G-Frequenzen bei 3,7 bis 3,8 GHz gibt es auf Antrag, ohne Auktion. Was Sie beantragen können, was es kostet und was die Zuteilung nicht löst."
seoTitle: "Lokale 5G-Frequenz beantragen: Ablauf und Gebühr"
seoDescription: "Lokale 5G-Frequenzen (3,7–3,8 GHz) gibt es auf Antrag, ohne Auktion. Wer beantragen darf, wie sich die Gebühr berechnet und wie lange es dauert."
author: "Sebastian Schweiger"
publishedAt: 2026-10-02
reviewedAt: 2026-12-21
tags: ["private-5g", "spectrum", "campus-network", "germany"]
sources: ["Bundesnetzagentur: Lokale Netze, Übersicht und Antragsunterlagen | https://www.bundesnetzagentur.de/lokalesbreitband", "Bundesnetzagentur: Verwaltungsvorschrift für lokale Frequenzen 3.700–3.800 MHz (PDF) | https://www.bundesnetzagentur.de/SharedDocs/Downloads/DE/Sachgebiete/Telekommunikation/Unternehmen_Institutionen/Frequenzen/OffentlicheNetze/LokaleNetze/Verwaltungsvorschrift3.7-3.8GHz_pdf.pdf", "Bundesnetzagentur: Zuteilungsinhaber 3,7 GHz, Stand November 2025 (PDF) | https://www.bundesnetzagentur.de/SharedDocs/Downloads/DE/Sachgebiete/Telekommunikation/Unternehmen_Institutionen/Frequenzen/OffentlicheNetze/LokaleNetze/Zuteilungsinhaber3,7GHz.pdf", "Besondere Gebührenverordnung Frequenzzuteilungen (BGebV-FreqZut), Anlage B.0.10 und B.0.11 | https://www.gesetze-im-internet.de/bnetzafreqzutbgebv/anlage.html", "§ 91 Telekommunikationsgesetz: Zuteilung und Sechs-Wochen-Frist | https://www.gesetze-im-internet.de/tkg_2021/__91.html", "§ 102 Telekommunikationsgesetz: Widerruf der Zuteilung | https://www.gesetze-im-internet.de/tkg_2021/__102.html", "Frequenzschutzbeitragsverordnung (FSBeitrV) | https://www.gesetze-im-internet.de/fsbeitrv/", "Bundesnetzagentur: Verwaltungsvorschrift für lokale Frequenzen 26 GHz (PDF) | https://www.bundesnetzagentur.de/SharedDocs/Downloads/DE/Sachgebiete/Telekommunikation/Unternehmen_Institutionen/Frequenzen/OffentlicheNetze/LokaleNetze/Verwaltungsvorschrift26GHz_pdf.pdf"]
draft: false
---

Deutschland teilt einen Teil des 3,7-GHz-Bands Unternehmen auf Antrag zu. Es gibt keine Auktion, und wer ein Grundstück hat, kann für ein Netz auf diesem Grundstück eine Zuteilung halten. Unser Artikel zu [CBRS in den USA](/de/blog/private-5g-spectrum/) beschreibt ein Modell, bei dem man ohne Antrag auf Sendung gehen kann. Dieser Artikel behandelt das deutsche Modell.

Das Verfahren gibt es seit Ende 2019. In der Übersicht der Bundesnetzagentur vom November 2025 stehen 484 Anträge und 484 Zuteilungen.

## Was Sie beantragen können

Das Band reicht von 3.700 bis 3.800 MHz. Sie können 10 bis 100 MHz davon beantragen, in Schritten von 10 MHz, für ein festgelegtes Gebiet und für eine Laufzeit von bis zu zehn Jahren, längstens bis Ende 2040. Die beantragte Bandbreite sollte zu dem passen, was das Netz braucht. Wer fahrerlose Transportsysteme, Kameras und Sensorik plant, kommt mit 80 bis 100 MHz gut aus; für reine IoT-Anwendungen reicht oft weniger.

Innerhalb des zugeteilten Gebiets nutzt niemand sonst Ihre Frequenz. Genau das unterscheidet ein Campusnetz von jedem WLAN: Die Funkumgebung gehört Ihnen, per Bescheid.

Die Zuteilung ist an das Grundstück gebunden und auf nichtöffentliche Netze für den eigenen Betrieb ausgerichtet. Ein Mobilfunkangebot für jedermann ist nicht ihr Zweck. Ob Sie Mieter oder Dienstleister auf dem Gelände mitversorgen dürfen, klären Sie am besten vor dem Antrag mit der Bundesnetzagentur. Erfasst sind zum Beispiel Industrieparks, Messegelände sowie land- und forstwirtschaftliche Flächen. Die Frequenzen werden technologieneutral zugeteilt, und auf dem eigenen Grundstück sind Sie in der RF-Planung frei.

## Wer beantragen darf

Sie brauchen ein Recht am Grundstück. Das kann Eigentum sein, ein anderes Nutzungsrecht wie Miete oder Pacht oder eine Beauftragung durch jemanden, der ein solches Recht hat. Mehrere Eigentümer eines Gewerbegebiets können auch gemeinsam für die ganze Fläche beantragen. Prüfen Sie, ob Ihr Recht so lange reicht wie die Zuteilung, die Sie beantragen. Eine Zuteilung über zehn Jahre auf einem Grundstück, das Sie nur fünf Jahre gemietet haben, sollten Sie vor dem Antrag klären.

## Was es kostet

Die Gebühr folgt einer veröffentlichten Formel. Bandbreite, Laufzeit und Fläche gehen ein, und Siedlungs- und Verkehrsfläche kostet pro Quadratkilometer das Sechsfache anderer Flächen, weil dort mehr Abstimmung mit Nachbarn nötig ist.

Gebühr in Euro = 1.000 + B × t × 5 × (6 × a1 + a2)

B ist die Bandbreite in MHz, t die Laufzeit in Jahren, a1 die Siedlungs- und Verkehrsfläche in Quadratkilometern und a2 alle übrige Fläche.

[[grafik:gebuehr]]

Ein Beispiel: 100 MHz über zehn Jahre auf einem Gelände mit 0,5 km² Siedlungsfläche ergeben 16.000 Euro. Ein kleinerer Fall, 50 MHz über fünf Jahre auf 0,2 km², ergibt 2.500 Euro.

Das sind nur die einmaligen Zuteilungsgebühren. Dazu können jährliche Beiträge für Frequenznutzung und EMV kommen. Für lokale Netze lagen sie von 2019 bis 2023 bei null Euro, neuere Sätze waren im Dezember 2026 noch nicht veröffentlicht. RF-Planung, Core Network, Endgeräte und Betrieb kosten ein Vielfaches davon: Verglichen mit Hardware, Integration und Betrieb ist die Frequenz fast immer der kleinste Posten. Wer ein Campusnetz aus Kostengründen verwirft, sollte es jedenfalls nicht wegen der Lizenz tun.

## So stellen Sie den Antrag

Anträge gehen per E-Mail an die Bundesnetzagentur, mit deren Antragsformblättern. Dazu gehören ein Frequenznutzungskonzept, ein Nachweis über Ihr Recht am Grundstück und eine Erklärung zu Fachkunde, Leistungsfähigkeit und Zuverlässigkeit. Der meiste Aufwand steckt in der Abgrenzung des Gebiets. Für die Koordinaten des Gebiets und der geplanten Basisstationen sind Sie selbst verantwortlich, und sie bestimmen sowohl die Gebühr als auch, wer Ihre Nachbarn sind.

Die Bundesnetzagentur veröffentlicht eine Liste der Zuteilungsinhaber, damit Antragsteller angrenzende Nutzer früh finden und mit ihnen einen störungsfreien Betrieb abstimmen können. Lesen Sie die Liste vor dem Antrag. Das Band liegt außerdem direkt über dem Spektrum der bundesweiten Mobilfunknetze, und ein möglicher Schutzabstand zu dieser angrenzenden Nutzung muss vom lokalen Zuteilungsinhaber kommen. Behandeln Sie die Abstimmung mit den Nachbarn als Teil des Projekts und nicht als Formalie am Ende.

## Wie lange es dauert

Über einen vollständigen Antrag muss die Bundesnetzagentur nach § 91 Telekommunikationsgesetz innerhalb von sechs Wochen entscheiden. Entscheidend ist das Wort „vollständig“: Fehlt eine Unterlage oder steht eine Einigung mit einem benachbarten Betreiber noch aus, läuft diese Frist noch nicht. Rechnen Sie die Zeit für RF-Planung, Nachweise und Abstimmung also vor die sechs Wochen.

## Bedingungen, die man leicht übersieht

Eine Zuteilung kann widerrufen werden, wenn Sie nicht innerhalb eines Jahres nach der Zuteilung mit der Nutzung beginnen oder die Frequenz danach länger als ein Jahr ungenutzt bleibt. In der Regel sieht die Behörde davon ab, wenn Sie glaubhaft machen, dass das Netz in absehbarer Zeit entsteht. Das Verfahren geht davon aus, dass gebaut wird. Frequenzen auf Vorrat passen schlecht dazu.

In Grenznähe muss die Bundesnetzagentur sich mit den Nachbarländern abstimmen, und das Ergebnis kann einschränken, was an Ihrem Standort möglich ist. Liegt Ihr Standort in der Nähe der tschechischen oder österreichischen Grenze, fragen Sie früh nach. Bestehende, koordinierte Satelliten-Erdfunkempfänger im Band sind geschützt, ebenso einige Messstellen der Bundesnetzagentur. An einzelnen Standorten gelten deshalb zusätzliche Auflagen.

## Stolpersteine aus der Praxis

**Das Gebiet ist zu groß.** Wer großzügig die halbe Gemarkung einzeichnet, zahlt für Fläche, die das Netz nie ausleuchtet. Erst die RF-Planung, dann die Gebietsgrenzen.

**Der Nachbar hat auch ein Campusnetz.** Angrenzende Zuteilungen müssen sich vertragen. In der Praxis heißt das: TDD-Frames synchronisieren und Leistungswerte an der Grundstücksgrenze einhalten. Das ist lösbar, gehört aber vor den Antrag, nicht danach.

**Die Jahresfrist rutscht durch.** Ein Jahr bis zur Nutzung klingt lang. Wenn Hardware-Lieferzeiten, Integration und Abnahme dazwischenliegen, ist es das nicht. Der Antrag gehört deshalb in den Projektplan, abgestimmt auf Lieferung und Inbetriebnahme.

**Die Laufzeit passt nicht zur Abschreibung.** Zehn Jahre Zuteilung zu fünf Jahren Hardware-Lifecycle oder umgekehrt: Beides lässt sich planen, wenn man es vorher durchrechnet.

## Was die Zuteilung nicht löst

Die Zuteilung gibt Ihnen Frequenzen. Ein funktionierendes Netz bekommen Sie dadurch noch nicht.

Die RF-Planung muss zum Gelände passen, wie es ist, mit Regalen, Maschinen und Wänden. Die Bauunterlagen stimmen nicht immer, und eine Simulation, die darauf aufbaut, übernimmt den Fehler. In einem Projekt war eine Wand als Trockenbau eingetragen und stellte sich als Brandschutzwand heraus, mit der die Planung nicht gerechnet hatte. Eine Begehung findet so etwas, bevor es die RF-Planung tut.

Das Core Network entscheidet, wie das Netz an Ihre IT angebunden ist, wer darauf zugreifen kann und wie es sich segmentieren lässt. Das ist teuer zu ändern, sobald das Netz läuft.

Endgeräte müssen das Band unterstützen, hier ist das n78. Nicht jedes Industriegerät tut das, und ein Gerät für ein bestimmtes Netz zertifizieren zu lassen ist ein kleines Projekt für sich.

Das SIM-Management braucht einen Verantwortlichen für ein Netz, das acht bis zehn Jahre lebt. Und jemand muss das Netz betreiben, wenn das Projektteam weitergezogen ist.

## Das 26-GHz-Band

Deutschland teilt lokale Frequenzen auch im 26-GHz-Band zu, von 24,25 bis 27,5 GHz. Das Antragsverfahren läuft seit dem 1. Januar 2021, und die Bundesnetzagentur stellt die Antragsunterlagen weiterhin bereit. Es hat eine eigene Verwaltungsvorschrift und eine eigene Gebührenformel und ist damit ein eigener Antrag. Antragsberechtigt ist jede natürliche oder juristische Person.

Die Blöcke sind deutlich breiter: Üblich sind Schritte von 200 MHz, für kleineren Bedarf gehen auch 50, 100 oder 150 MHz. Eine feste Obergrenze gibt es nicht, mehr als 800 MHz müssen Sie begründen. Auch der Gebührenfaktor ist niedriger: 800 MHz über zehn Jahre auf 0,5 km² Siedlungsfläche ergeben etwa 16.100 Euro, ungefähr so viel wie 100 MHz bei 3,7 GHz unter denselben Bedingungen.

Millimeterwellen reichen nicht weit. Das Band eignet sich deshalb für kurze Strecken und hohen Kapazitätsbedarf auf kompakten Geländen. Wenn Ihr Use Case mehr Kapazität als Reichweite braucht, lohnt ein Blick darauf.

## Wo Sie anfangen

Fangen Sie bei der Aufgabe des Netzes an: Welche Prozesse hängen davon ab, welche Latency sie brauchen, wie viele Geräte das Netz trägt, wie das Gelände in drei Jahren aussieht und wer das Netz betreibt. Der Frequenzantrag ergibt sich aus diesen Antworten und ist mit ihnen in einem Nachmittag erledigt.

Wir planen und betreiben private Netze in Deutschland und den USA. Wenn Sie ein eigenes erwägen: [Sprechen wir über Ihr Vorhaben](/de/contact/).
