---
title: "Your Own 5G Spectrum in the US: How CBRS Actually Works"
locale: "en"
description: "No individual licence, no auction, no waiting: how enterprises get on air with CBRS, what a SAS does, and when a PAL is worth the money."
seoTitle: "CBRS Explained: Your Own 5G Spectrum in the US"
seoDescription: "No individual licence, no auction: how enterprises get on air with CBRS in the US, what a SAS does and when a PAL is worth the money."
author: "Sebastian Schweiger"
publishedAt: 2026-08-14
reviewedAt: 2026-12-21
tags: ["private-5g", "spectrum", "cbrs", "usa"]
sources: ["47 CFR Part 96: Citizens Broadband Radio Service (eCFR) | https://www.ecfr.gov/current/title-47/part-96", "FCC: PAL auction 105, winning bidders (PDF) | https://docs.fcc.gov/public/attachments/DA-20-1009A2.pdf", "FCC: status of approved SAS administrators, March 2026 (PDF) | https://docs.fcc.gov/public/attachments/DA-26-280A1.pdf", "FCC: proposed changes to the CBRS rules, August 2024 (PDF) | https://docs.fcc.gov/public/attachments/FCC-24-86A1.pdf", "Google: shutdown of the Spectrum Access System | https://docs.cloud.google.com/spectrum-access-system/docs/deprecated"]
draft: false
---

In Germany, a company applies to the regulator and receives its own exclusive slice of spectrum. In the United States, the answer to the same question looks completely different: most private networks need no licence of their own at all. The band is called CBRS, and understanding how it works is the first real planning decision of any US campus network.

## What CBRS is

CBRS (Citizens Broadband Radio Service) covers 150 MHz between 3.55 and 3.7 GHz, governed by FCC Part 96. The band is shared across three tiers. At the top sit incumbents, mainly naval radar and satellite ground stations. In the middle sit Priority Access Licenses (PALs), county-level licences auctioned in 2020. At the bottom sits General Authorized Access (GAA), and that is where most enterprise networks live.

[[grafik:cbrs-stufen]]

The FCC has been reviewing changes to these rules since August 2024, higher power levels among them. As of December 2026 none of them had been adopted.

## Getting on air with GAA

GAA is licensed by rule: no application to the FCC, no allocation decision, no waiting period. Instead, every base station (a CBSD in FCC language) registers with a Spectrum Access System, a cloud service run by approved administrators such as Federated Wireless, Sony or Nokia. Google is shutting its service down on 10 June 2027 and is no longer an option for new networks. The SAS assigns channels and power levels dynamically and keeps everyone clear of the tiers above.

In practice this means a US private network is regulatorily ready in days. The real lead time sits in hardware delivery and integration, not in paperwork. Two things are mandatory, though: the radios must be Part 96 certified, and some of them must be installed by a Certified Professional Installer (CPI). That covers higher-power Category B devices, outdoor devices with an antenna more than 6 metres above average terrain, and devices that cannot determine their own location. The last point catches many indoor units too.

## What GAA does not give you

This is the part German readers should slow down for. GAA gives you spectrum access, not spectrum ownership. There is no exclusivity and no protection: the SAS can reassign your channels at any time, incumbents and PAL holders take precedence, and if another company next door deploys GAA as well, you share what is left. Near the coasts, radar activity can shift channels dynamically.

For an office, a warehouse or most factory floors, this works far better than it sounds — the band is wide and the SAS is good at its job. But it is a fundamentally different promise than a German allocation.

## When a PAL is worth it

If you need guaranteed spectrum — dense urban locations, mission-critical processes, no tolerance for channel moves — you can lease PAL spectrum from the companies that won it in 2020 (Verizon, Dish, Charter and various utilities among them). PALs run ten years, are renewable, and are tradable on the secondary market. Most enterprises never need one. The ones that do usually find out through a site survey, not a brochure.

## What it costs

There is no one-off spectrum fee. Instead you pay an ongoing SAS subscription per radio. Public list prices barely exist; as a planning figure, expect a per-access-point amount in the low hundreds of dollars per year, depending on provider and device category. As in Germany, spectrum is the smallest line in the project budget — hardware, integration and operations dominate.

## The pitfalls we see in practice

**Treating GAA like licensed spectrum.** If your business case assumes exclusivity, it assumes something CBRS does not sell. Design for coexistence, or price in a PAL lease.

**Skipping the spectrum survey.** In dense areas, GAA can be busy. An hour of measurement before the design phase beats a surprise after the rollout.

**Forgetting the CPI.** Category B devices, high outdoor antennas and devices that cannot locate themselves need a Certified Professional Installer. That is a scheduling item, not a formality.

## Bottom line

The US model trades certainty for speed: you get on air in days, but you share the band. The German model trades speed for certainty: a formal application, then the spectrum is yours alone. Neither is better in the abstract — but your architecture, your redundancy planning and your business case need to know which world they live in. How the German application works in detail is covered in [Your Own 5G Spectrum in Germany](/en/blog/germany-local-5g-spectrum/).

We plan and operate private networks on both sides of the Atlantic. If you are weighing up a US deployment: [let's talk about your project](/en/contact/).
