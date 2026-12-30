---
layout: journal-note
permalink: /posts/what-to-measure/
title: "What should converge when I add more days?"
date: 2025-11-01 08:00:00 +0000
description: "A planning model can be judged against the decision it produces."
topic: "Optimisation"
edition: "Retrospective"
authors: [tianyi_ma]
comments: false
toc: false
---
I was comparing models built from different numbers of representative days. I needed a consistent way to judge how much error the simplification introduced.

For a positive annual cost benchmark, I can take the absolute gap between the reduced and full-year costs, then divide by the full-year cost. The comparison only works if both estimates use the same accounting period and prices. Near zero, a small change in the denominator can make a percentage misleading. I would report the absolute gap as well.

There is a second test I care about more. Fix the design chosen on the shorter sample and run it through the full year. Now a missed peak can show up as unmet demand, even if the two headline cost estimates look similar.

[How this developed in my PhD](/posts/representative-days/)
