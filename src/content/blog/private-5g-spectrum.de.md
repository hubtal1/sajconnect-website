---
title: "Die eigene 5G-Frequenz in den USA: So funktioniert CBRS"
locale: "de"
description: "Keine Einzellizenz, keine Auktion, keine Wartezeit: wie Unternehmen mit CBRS auf Sendung gehen, was ein SAS tut und wann sich eine PAL lohnt."
seoTitle: "Die eigene 5G-Frequenz in den USA: So funktioniert CBRS"
seoDescription: "Keine Einzellizenz, keine Auktion: wie Unternehmen in den USA mit CBRS auf Sendung gehen, was ein SAS tut und wann sich eine PAL lohnt."
author: "Sebastian Schweiger"
publishedAt: 2026-08-14
reviewedAt: 2026-12-21
tags: ["private-5g", "spectrum", "cbrs", "usa"]
sources: ["47 CFR Part 96: Citizens Broadband Radio Service (eCFR) | https://www.ecfr.gov/current/title-47/part-96", "FCC: Ergebnis der PAL-Auktion 105 nach Bietern (PDF) | https://docs.fcc.gov/public/attachments/DA-20-1009A2.pdf", "FCC: Stand der zugelassenen SAS-Betreiber, März 2026 (PDF) | https://docs.fcc.gov/public/attachments/DA-26-280A1.pdf", "FCC: Vorschlag zur Änderung der CBRS-Regeln, August 2024 (PDF) | https://docs.fcc.gov/public/attachments/FCC-24-86A1.pdf", "Google: Abschaltung des Spectrum Access System | https://docs.cloud.google.com/spectrum-access-system/docs/deprecated"]
draft: false
---

In Deutschland beantragt ein Unternehmen bei der Bundesnetzagentur einen eigenen, exklusiven Frequenzbereich. In den USA sieht die Antwort auf dieselbe Frage völlig anders aus: Die meisten privaten Netze brauchen gar keine eigene Lizenz. Das Band heißt CBRS, und zu verstehen, wie es funktioniert, ist die erste echte Planungsentscheidung jedes Campusnetzes in den USA.

## Was CBRS ist

CBRS (Citizens Broadband Radio Service) umfasst 150 MHz zwischen 3,55 und 3,7 GHz und ist in FCC Part 96 geregelt. Das Band wird in drei Stufen geteilt. Oben stehen die Bestandsnutzer, vor allem Marineradar und Satelliten-Bodenstationen. In der Mitte stehen die Priority Access Licenses (PALs), Lizenzen auf County-Ebene, die 2020 versteigert wurden. Unten steht General Authorized Access (GAA), und dort laufen die meisten Unternehmensnetze.

[[grafik:cbrs-stufen]]

Die FCC prüft seit August 2024 Änderungen an diesen Regeln, unter anderem höhere Sendeleistungen. Beschlossen war davon bis Dezember 2026 nichts.

## Mit GAA auf Sendung gehen

GAA ist per Regel genehmigt: kein Antrag bei der FCC, keine Zuteilungsentscheidung, keine Wartezeit. Stattdessen meldet sich jede Basisstation (in der Sprache der FCC ein CBSD) bei einem Spectrum Access System an, einem Cloud-Dienst, den zugelassene Betreiber wie Federated Wireless, Sony oder Nokia führen. Google stellt seinen Dienst zum 10. Juni 2027 ein und kommt für neue Netze nicht mehr in Frage. Das SAS vergibt Kanäle und Sendeleistungen dynamisch und hält alle von den höheren Stufen fern.

In der Praxis ist ein privates Netz in den USA damit regulatorisch in wenigen Tagen startklar. Die eigentliche Vorlaufzeit steckt in Hardware-Lieferung und Integration, nicht im Papierkram. Zwei Dinge sind allerdings Pflicht: Die Funktechnik muss nach Part 96 zertifiziert sein, und einen Teil der Geräte muss ein Certified Professional Installer (CPI) einrichten. Das betrifft Geräte der Kategorie B mit höherer Leistung, Außengeräte mit einer Antenne mehr als 6 Meter über dem mittleren Gelände und Geräte, die ihren Standort nicht selbst bestimmen können. Der letzte Punkt trifft auch viele Geräte in Hallen.

## Was GAA Ihnen nicht gibt

Hier sollten Leser aus Deutschland genauer hinsehen. GAA gibt Ihnen Zugang zum Spektrum, kein Eigentum daran. Es gibt keine Exklusivität und keinen Schutz: Das SAS kann Ihre Kanäle jederzeit neu zuweisen, Bestandsnutzer und PAL-Inhaber haben Vorrang, und wenn das Unternehmen nebenan ebenfalls GAA nutzt, teilen Sie sich, was übrig bleibt. In Küstennähe kann Radaraktivität die Kanäle dynamisch verschieben.

Für ein Büro, ein Lager oder die meisten Werkshallen funktioniert das weit besser, als es klingt: Das Band ist breit, und das SAS macht seine Arbeit gut. Es ist aber ein grundlegend anderes Versprechen als eine deutsche Zuteilung.

## Wann sich eine PAL lohnt

Wer garantiertes Spektrum braucht, etwa an dicht bebauten Standorten, für Mission-Critical-Prozesse oder ohne Toleranz für Kanalwechsel, kann PAL-Spektrum von den Unternehmen mieten, die es 2020 ersteigert haben, darunter Verizon, Dish, Charter und verschiedene Versorger. PALs laufen zehn Jahre, sind verlängerbar und auf dem Sekundärmarkt handelbar. Die meisten Unternehmen brauchen nie eine. Wer eine braucht, merkt es meist bei der Begehung vor Ort, nicht beim Lesen einer Broschüre.

## Was es kostet

Eine einmalige Frequenzgebühr gibt es nicht. Stattdessen zahlen Sie laufend ein SAS-Abonnement je Funkzelle. Öffentliche Listenpreise gibt es kaum; als Planungsgröße können Sie je Access Point mit einem niedrigen dreistelligen Dollarbetrag pro Jahr rechnen, abhängig von Anbieter und Gerätekategorie. Wie in Deutschland ist das Spektrum der kleinste Posten im Projektbudget. Hardware, Integration und Betrieb bestimmen die Kosten.

## Die Stolpersteine aus der Praxis

**GAA wie lizenziertes Spektrum behandeln.** Wenn Ihr Business Case von Exklusivität ausgeht, setzt er etwas voraus, das CBRS nicht verkauft. Planen Sie für Coexistence, oder rechnen Sie eine PAL-Miete ein.

**Die Spektrummessung auslassen.** In dicht bebauten Gegenden kann GAA ausgelastet sein. Eine Stunde Messung vor der Designphase ist besser als eine Überraschung nach dem Rollout.

**Den CPI vergessen.** Geräte der Kategorie B, hohe Außenantennen und Geräte ohne eigene Standortbestimmung brauchen einen Certified Professional Installer. Das ist ein Termin im Projektplan, keine Formalie.

## Fazit

Das US-Modell tauscht Sicherheit gegen Geschwindigkeit: Sie sind in Tagen auf Sendung, teilen sich aber das Band. Das deutsche Modell tauscht Geschwindigkeit gegen Sicherheit: erst ein förmlicher Antrag, dann gehört das Spektrum Ihnen allein. Keines ist für sich genommen besser. Aber Ihre Architektur, Ihre Redundanzplanung und Ihr Business Case müssen wissen, in welcher Welt sie leben. Wie der deutsche Antrag im Einzelnen läuft, beschreibt unser Artikel [Die eigene 5G-Frequenz in Deutschland](/de/blog/germany-local-5g-spectrum/).

Wir planen und betreiben private Netze auf beiden Seiten des Atlantiks. Wenn Sie ein Netz in den USA erwägen: [Sprechen wir über Ihr Vorhaben](/de/contact/).
