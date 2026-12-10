---
title: "Die eigene 5G-Frequenz in den USA: So funktioniert CBRS"
locale: "de"
description: "Keine Lizenz, keine Auktion, keine Wartezeit: wie Unternehmen mit CBRS auf Sendung gehen, was ein SAS tut und wann sich eine PAL lohnt."
seoTitle: "Die eigene 5G-Frequenz in den USA: So funktioniert CBRS"
author: "SAJ Connect Team"
publishedAt: 2026-08-14
tags: ["private-5g", "spectrum", "cbrs", "usa"]
draft: false
---

In Deutschland beantragt ein Unternehmen bei der Bundesnetzagentur einen eigenen, exklusiven Frequenzbereich. In den USA sieht die Antwort auf dieselbe Frage völlig anders aus: Für die meisten privaten Netze gibt es überhaupt keine Lizenz. Das Band heißt CBRS, und zu verstehen, wie es funktioniert, ist die erste echte Planungsentscheidung jedes Campusnetzes in den USA.

## Was CBRS ist

CBRS (Citizens Broadband Radio Service) umfasst 150 MHz zwischen 3,55 und 3,7 GHz und ist in FCC Part 96 geregelt. Das Band wird in drei Stufen geteilt. Oben stehen die Bestandsnutzer, vor allem Marineradar und Satelliten-Bodenstationen. In der Mitte stehen die Priority Access Licenses (PALs), Lizenzen auf County-Ebene, die 2020 versteigert wurden. Unten steht General Authorized Access (GAA), und dort laufen die meisten Unternehmensnetze.

## Mit GAA auf Sendung gehen

GAA ist per Regel genehmigt: kein Antrag bei der FCC, keine Zuteilungsentscheidung, keine Wartezeit. Stattdessen meldet sich jede Basisstation (in der Sprache der FCC ein CBSD) bei einem Spectrum Access System an, einem Cloud-Dienst, den zertifizierte Betreiber wie Google, Federated Wireless oder Amdocs führen. Das SAS vergibt Kanäle und Sendeleistungen dynamisch und hält alle von den höheren Stufen fern.

In der Praxis ist ein privates Netz in den USA damit regulatorisch in wenigen Tagen startklar. Die eigentliche Vorlaufzeit steckt in Hardware-Lieferung und Integration, nicht im Papierkram. Zwei Dinge sind allerdings Pflicht: Die Funktechnik muss nach Part 96 zertifiziert sein, und Installationen im Außenbereich oder mit höherer Leistung muss ein Certified Professional Installer (CPI) abnehmen.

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

**Den CPI vergessen.** Installationen im Außenbereich und der Kategorie B brauchen einen Certified Professional Installer. Das ist ein Termin im Projektplan, keine Formalie.

## Fazit

Das US-Modell tauscht Sicherheit gegen Geschwindigkeit: Sie sind in Tagen auf Sendung, teilen sich aber das Band. Das deutsche Modell tauscht Geschwindigkeit gegen Sicherheit: erst ein förmlicher Antrag, dann gehört das Spektrum Ihnen allein. Keines ist für sich genommen besser. Aber Ihre Architektur, Ihre Redundanzplanung und Ihr Business Case müssen wissen, in welcher Welt sie leben. Wie der deutsche Antrag im Einzelnen läuft, beschreibt unser Artikel [Die eigene 5G-Frequenz in Deutschland](/de/blog/germany-local-5g-spectrum/).

Wir planen und betreiben private Netze auf beiden Seiten des Atlantiks. Wenn Sie ein Netz in den USA erwägen: [Sprechen wir über Ihr Vorhaben](/de/contact/).
