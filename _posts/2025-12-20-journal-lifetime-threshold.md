---
layout: journal-note
permalink: /posts/lifetime-threshold/
title: "What if a cell never reaches the threshold?"
date: 2025-12-20 08:00:00 +0000
description: "An estimate beyond the end of a simulation deserves a different label."
topic: "Code notes"
edition: "Note on a public code revision"
authors: [tianyi_ma]
comments: false
toc: false
---
My public example generates voltage paths for 80 simulated electrolyser cells. It samples them every ten hours for 5,000 hours and looks for the first reading at or above 2.05 V.

There are three ways the script can produce a lifetime. It can find a crossing in the simulated record, extend a recent positive slope beyond the record, or return a fallback when the slope is too small. The last two values depend on assumptions about time the simulation never covered.

For a comparison with early voltage or its rate of change, I would keep a flag recording how each lifetime was obtained. A cell still below the threshold at hour 5,000 gives a lower bound. Treating every returned number as an observed failure time would overstate what the data tell us.

[Inspect the lifetime calculation](https://github.com/TianyMa/LifecycleValuation/blob/ead034a574274f93d86185ba113d2c994be60b63/degradation.py#L136-L212)
