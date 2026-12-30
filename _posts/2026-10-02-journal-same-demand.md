---
layout: journal-note
permalink: /posts/same-demand/
title: "Two identical demand curves can imply different costs"
date: 2026-10-02 08:00:00 +0000
description: "A two-hour example of what demand-only clustering can miss."
topic: "Model notebook"
edition: "Retrospective"
authors: [tianyi_ma]
comments: false
toc: false
---
While checking how to group similar days, I kept coming back to the timing of the other variables. A perfect reconstruction of electricity demand can still hide a large change in cost.

Consider two hours with demand of 1 MWh each and electricity prices of £20 and £100 per MWh. There is 1 MWh of solar generation, no storage and no export. These are illustrative numbers.

If the sun supplies the first hour, the site buys the second hour’s electricity for **£100**. If the sun supplies the second hour instead, it spends **£20**. Both days have the same demand curve, total solar generation and price curve.

The £80 difference comes entirely from the timing of solar output. For a cost model, I want a representative day to preserve the relationship between net demand and price.

[The full-year comparison](/posts/representative-days/)
