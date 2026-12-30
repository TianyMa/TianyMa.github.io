---
layout: journal-note
permalink: /posts/weaker-forecast/
title: "When does a weaker forecast help?"
date: 2026-12-30 07:00:00 +0000
description: "The same two forecasts can make a better or worse average depending on how their errors move together."
topic: "Worked example"
edition: "Illustrative calculation"
authors: [tianyi_ma]
comments: false
toc: false
---
Suppose I have two unbiased forecasts. The standard deviation of the first forecast’s errors is 1. The second is less accurate, with an error standard deviation of 1.2. I have to decide whether to average them.

The first forecast alone has a mean squared error of **1**. For an equal-weight average, the answer depends on the correlation ρ between the errors.

<div class="equation">MSE = (1 + 1.2² + 2 × 1.2 × ρ) / 4<br>= 0.61 + 0.60ρ</div>

With uncorrelated errors the average scores **0.61**. At a correlation of 0.90, it scores **1.15**. The second forecast’s accuracy has stayed the same in both examples. What changed was how much of the first forecast’s error it repeated.

At a correlation of 0.65 the equal-weight average ties the first forecast. Above that value I would test a smaller weight before discarding the second forecast. That is a different decision from accepting a 50–50 split.

These numbers illustrate the arithmetic. For real time series I would estimate the weights on past errors, freeze them, then compare the forecasts over a later period using only information available at each decision time.

[Explore the equal-variance case](/research/#forecast)
