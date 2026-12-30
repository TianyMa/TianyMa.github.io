---
layout: journal-note
permalink: /posts/price-correlation/
title: "Where does the 0.65 correlation enter?"
date: 2026-08-11 08:00:00 +0000
description: "A parameter for simulated shocks and a statistic measured on price levels answer different questions."
topic: "Code notes"
edition: "Note on a public code revision"
authors: [tianyi_ma]
comments: false
toc: false
---
In my public electricity and carbon price example, I draw pairs of random shocks from a normal distribution with correlation **0.65**. That is an input to a simulation. I have made no estimate of the historical relationship between the two markets here.

Each price then moves towards its own long-run level and receives a scaled shock. The script also applies a floor to each price. A run of very low observations can therefore turn into repeated values at the floor.

To check the random generator, I would measure the correlation of the shocks before the price update. To study the paths a valuation model actually sees, I would measure the final series as well. The two sample correlations can differ even when the generator is working correctly.

[Inspect the price process](https://github.com/TianyMa/Uncertainty-Valuation/blob/4b5b7437219d2783b2c40be7dcf541b731544659/src/uncertainty.py#L61-L100)
