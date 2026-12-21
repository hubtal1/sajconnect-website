---
title: "Your Own 5G Spectrum in Germany: What the Application Involves"
locale: "en"
description: "Local 5G licences in the 3.7–3.8 GHz band are assigned on application, with no auction. What you can apply for, what it costs and what it does not solve."
seoTitle: "Local 5G Spectrum in Germany: Application, Fees, Pitfalls"
seoDescription: "Local 5G licences in 3.7–3.8 GHz are assigned on application, no auction. What to apply for, how the fee works and what the licence does not solve."
author: "Sebastian Schweiger"
publishedAt: 2026-10-02
reviewedAt: 2026-12-21
tags: ["private-5g", "spectrum", "campus-network", "germany"]
sources: ["Bundesnetzagentur: Local networks, overview and application documents (German) | https://www.bundesnetzagentur.de/lokalesbreitband", "Bundesnetzagentur: Administrative rules for spectrum assignments for local spectrum usages, 3,700–3,800 MHz (PDF, English) | https://www.bundesnetzagentur.de/SharedDocs/Downloads/EN/Areas/Telecommunications/Companies/TelecomRegulation/FrequencyManagement/FrequencyAssignment/LocalBroadband3,7GHz.pdf?__blob=publicationFile", "Bundesnetzagentur: Assignment holders at 3.7 GHz, November 2025 (PDF, German) | https://www.bundesnetzagentur.de/SharedDocs/Downloads/DE/Sachgebiete/Telekommunikation/Unternehmen_Institutionen/Frequenzen/OffentlicheNetze/LokaleNetze/Zuteilungsinhaber3,7GHz.pdf", "Spectrum fee ordinance (BGebV-FreqZut), items B.0.10 and B.0.11 (German) | https://www.gesetze-im-internet.de/bnetzafreqzutbgebv/anlage.html", "Section 91 TKG: assignment and six-week deadline (German) | https://www.gesetze-im-internet.de/tkg_2021/__91.html", "Section 102 TKG: revocation (German) | https://www.gesetze-im-internet.de/tkg_2021/__102.html", "Spectrum protection contributions (FSBeitrV, German) | https://www.gesetze-im-internet.de/fsbeitrv/", "Bundesnetzagentur: Administrative rules, 26 GHz (PDF, German) | https://www.bundesnetzagentur.de/SharedDocs/Downloads/DE/Sachgebiete/Telekommunikation/Unternehmen_Institutionen/Frequenzen/OffentlicheNetze/LokaleNetze/Verwaltungsvorschrift26GHz_pdf.pdf"]
draft: false
---

Germany assigns part of the 3.7 GHz band to companies on application. There is no auction, and a company with a site of its own can hold a licence for a network on that site. Our article on [CBRS in the US](/en/blog/private-5g-spectrum/) describes a model where you can get on air without applying for anything. This article covers the German one.

The framework opened in late 2019. In the Bundesnetzagentur's list from November 2025, there are 484 applications and 484 assignments.

## What you can apply for

The band runs from 3,700 to 3,800 MHz. You can apply for 10 to 100 MHz of it, in steps of 10 MHz, for a defined area and for up to ten years, ending in 2040 at the latest. The amount you ask for should match what the network needs.

The licence is tied to the site and aimed at non-public networks for your own operations. A mobile service for the general public is not its purpose. If you want to serve tenants or contractors on the site as well, clarify that with the Bundesnetzagentur before you apply. Industrial parks, exhibition grounds and agricultural and forestry land are all covered. The spectrum is assigned technology-neutral, and on your own site you are free in how you plan the network.

## Who can apply

You need a right to the site. That can be ownership, another right of use such as a lease or rental agreement, or a commission from someone who holds one of those rights. Several owners in one industrial park can also apply together for the whole area. Check that your right lasts as long as the licence you ask for, since a ten-year licence on a site you have leased for five years is a problem to solve before you submit.

## What it costs

The fee follows a published formula. Bandwidth, duration and area all count, and built-up land costs six times as much per square kilometre as other land, because it needs more coordination with neighbouring users.

Fee in EUR = 1,000 + B × t × 5 × (6 × a1 + a2)

B is the bandwidth in MHz, t the duration in years, a1 the area of settlement and transport land in square kilometres, and a2 all other area.

[[grafik:gebuehr]]

Take 100 MHz for ten years on a site with 0.5 km² of built-up area. That comes to 16,000 euro. A smaller case, 50 MHz for five years on 0.2 km², comes to 2,500 euro.

These are the one-off licence fees only. Annual contributions for spectrum use and EMC can come on top. For local networks they were set at zero euro from 2019 to 2023, and newer rates had not been published as of December 2026. Radio planning, the core network, devices and operations are paid for separately.

## How to apply

Applications go to the Bundesnetzagentur by e-mail, using its application forms. They include a spectrum usage concept, proof of your right to the site and a declaration on expertise, capability and reliability. Most of the effort sits in defining your area. You are responsible for the coordinates of the area and of the planned base stations, and they decide both the fee and who your neighbours are.

The Bundesnetzagentur publishes a list of assignment holders, so that applicants can find adjacent users early and agree on interference-free operation with them. Read it before you apply. The band also sits directly above the national operators' spectrum, and any guard band towards that adjacent use has to come from the local licence holder. Treat coordination with neighbours as part of the project and not as a formality at the end.

## How long it takes

Section 91 of the German Telecommunications Act (TKG) gives the Bundesnetzagentur six weeks to decide on a complete application. The word that matters is complete: if a document is missing, or an agreement with a neighbouring operator is still open, the clock has not started. Plan the time for radio design, paperwork and coordination before those six weeks.

## Conditions people overlook

A licence can be revoked if you have not started using the spectrum within a year of the assignment, or if it then goes unused for longer than a year. The regulator normally refrains from this if you can show credibly that the network will be built in the foreseeable future. The framework expects the network to be built, and spectrum held in reserve for later is a bad fit for it.

Close to the border, the Bundesnetzagentur has to coordinate with the neighbouring countries, and the result can limit what is possible at your site. If your site is anywhere near the Czech or Austrian border, ask early. Existing satellite earth station receivers in the band are protected, and so are some of the Bundesnetzagentur's own monitoring stations, so a few locations come with extra conditions.

## What the licence does not solve

The licence gives you spectrum. It does not give you a working network.

Coverage has to be designed for the site as it is, with its racking, its machinery and its walls. The building documents are not always right, and a simulation built on them inherits the mistake. In one project a wall was listed as drywall and turned out to be a fire wall, which the plan had not allowed for. A walk through the site finds that kind of thing before the radio planning does.

The core decides how the network connects to your IT, who can reach it, and how it can be segmented. That is expensive to change once the network runs.

Devices have to support the band, which here means n78. Not every industrial device does, and getting a device certified for a particular network is a small project of its own.

SIM management needs an owner for a network that will live for eight to ten years. And someone has to operate the network once the project team has moved on.

## The 26 GHz band

Germany also assigns local spectrum in the 26 GHz band, from 24.25 to 27.5 GHz. The procedure opened on 1 January 2021, and the Bundesnetzagentur still offers the application documents. It has its own administrative rule and its own fee formula, which makes it a separate application, and anyone can apply.

The blocks are much wider: 200 MHz steps are the norm, and 50, 100 or 150 MHz are possible for smaller needs. There is no fixed upper limit, but you have to justify more than 800 MHz. The fee factor is lower as well: 800 MHz for ten years on 0.5 km² of built-up area comes to about 16,100 euro, roughly what 100 MHz costs at 3.7 GHz under the same conditions.

Millimetre waves do not travel far, so this band suits short-range, high-capacity uses on compact sites. If your use case needs capacity more than coverage, it is worth a look.

## Where to start

Start with what the network has to do: which processes depend on it, what latency they need, how many devices it will carry, how the site will look in three years, and who will operate it. The spectrum application follows from those answers and takes an afternoon once you have them.

We plan and operate private networks in Germany and the US. If you are considering your own, [talk to us about your project](/en/contact/).
