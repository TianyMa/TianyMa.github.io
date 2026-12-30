---
layout: journal-note
permalink: /posts/energy-path/
title: "A total is not a trajectory"
date: 2025-03-10 08:00:00 +0000
description: "A small Python error made me check both the units and the time axis of a dispatch model."
topic: "Model notebook"
edition: "Retrospective"
authors: [tianyi_ma]
comments: false
toc: false
---
I was working with 15-minute dispatch intervals. I wanted to plot cumulative energy, but I had used a sum that returned a single number. Taking its length raised a Python error.

Consider a battery drawing 4, 0, 8 and 4 MW in four consecutive intervals. Multiplying each reading by 0.25 hours gives energy increments of 1, 0, 2 and 1 MWh. Their sum is 4 MWh. The running total goes through **1, 1, 3 and 4 MWh**.

I needed `np.cumsum(power_mw * 0.25)` for that plot. The final value is a useful check against the ordinary sum. To plot the battery’s actual state of charge, I would also need its starting energy, discharge and losses.
