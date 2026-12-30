---
layout: journal-note
permalink: /posts/starting-energy/
title: "The extra 5 kWh I gave the larger battery"
date: 2026-08-10 08:00:00 +0000
description: "How a seemingly fair starting condition can bias a sizing comparison."
topic: "Code notes"
edition: "Note on a public code revision"
authors: [tianyi_ma]
comments: false
toc: false
---
Imagine two batteries rated at 10 and 20 kWh. Start both half full. The smaller battery starts with 5 kWh, the larger with 10 kWh. Before the model makes its first decision, I have given the larger battery an extra 5 kWh.

A half-full start makes sense if the question is what happens during an outage at that state of charge. It complicates a different question. How well can each design serve the same demand using the energy available during the simulation?

For that comparison, my sizing routine rejects capacity-dependent starting inventory. A test deliberately passes a 50% initial charge and checks that the routine raises an error. This catches the assumption before it can affect the ranking.

[Read the sizing test](https://github.com/TianyMa/DCResilience/blob/68d5fc9ffb1452f32d931e6aae5418a3a5f03555/tests/test_sizing.py#L33-L88)
