---
layout: home-professional
icon: fas fa-diagram-project
order: 2
title: Research
description: Forecast combination, compute pricing, the cost of power imbalances and stochastic optimisation. Research by Tianyi Ma.
---

<header class="sub"><p class="kicker"><span class="rule"></span>Selected work</p><h1>Research</h1>
<p class="intro">A forecast can look good on average and still be costly when it matters. I test models against the decisions they inform, from quoting a contract to choosing how much capacity to reserve.</p>
<nav class="links" aria-label="On this page"><a href="#forecast">Forecasts ↓</a><a href="#pricing">Pricing ↓</a><a href="#risk">Risk ↓</a><a href="#markets">Power markets ↓</a></nav></header>

<section class="block split" id="forecast">
  <div class="eyebrow"><span>01</span> Forecasting</div>
  <div class="essay">
    <h2>When should you keep a weaker forecast?</h2>
    <p>I study how much a forecast adds to the information already available. Two forecasts can have similar individual errors yet produce very different results when combined. It depends on how often they make the same mistakes.</p>
    <p>In a rolling test, I estimate the weights on past errors and evaluate the combination on the next period. An error becomes usable only when the outcome it refers to is known. A one-day lag can still let future information into a model if the outcome arrives later than that.</p>
    <a class="read-all" href="/posts/weaker-forecast/">Worked example with unequal variances →</a>
    <details class="demonstration">
      <summary>Explore the effect of error correlation</summary>
      <p>Here the two forecast errors are jointly normal, each with mean zero and variance one. The standard deviation of their average is √((1 + ρ) / 2). Move the slider to vary ρ. The surface height is scaled to its peak.</p>
  <figure id="model" aria-label="Combining two forecasts">
    <svg id="surface" viewBox="0 0 600 332" role="img" aria-labelledby="wire-title wire-description">
      <title id="wire-title">Joint density of two forecast errors</title>
      <desc id="wire-description">The surface illustrates two standard normal errors. As their correlation increases, the error of their average becomes more dispersed.</desc>
      <g id="mesh"></g>
    </svg>
    <figcaption>
      <div class="fig-head"><label for="corr">Forecast error correlation</label><output id="rho" for="corr">ρ = +0.45</output></div>
      <input id="corr" type="range" min="-90" max="90" value="45" step="1" aria-label="Correlation of the two forecast errors" aria-describedby="explain">
      <div class="fig-foot" id="explain"><span>Two standard normal errors</span><span>SD of mean <b id="sigma">0.851</b></span></div>
    </figcaption>
    <noscript><p>For two standard normal errors with correlation 0.45, the standard deviation of their mean is 0.851.</p></noscript>
  </figure>
    </details>
    <script defer src="/assets/js/surface.js"></script>
  </div>
</section>
<section class="block split" id="pricing">
  <div class="eyebrow"><span>02</span> Pricing</div>
  <div class="essay">
    <h2>What does a unit of compute cost?</h2>
    <p>I compare GPU rental prices at a fixed level of service. A buyer may need a certain number of requests completed within a response-time limit. An hourly quote alone tells me little about the cost of meeting that requirement.</p>
    <p>Take an illustrative example. A processor costs 50% more per hour but completes twice as many requests at the same response speed. At full utilisation its cost per request is 1.5 ÷ 2, or 75% of the original cost. If demand is limited to 1.5 times the original throughput, the saving disappears.</p>
    <p>For a forward price, I want to know when alternative hardware can actually enter service. A cheaper substitute available next year cannot meet demand today.</p>
  </div>
</section>
<section class="block split" id="risk">
  <div class="eyebrow"><span>03</span> Optimisation</div>
  <div class="essay">
    <h2>Can 36 days stand in for a year?</h2>
    <p>My PhD at UCL asked how much data a capacity model needs to preserve an investment decision. I compared plans built from representative days with a benchmark that used all 8,760 hours. In the cases studied, 24–36 days brought the results within 1–3% of the benchmark.</p>
    <p>The hard part was deciding which days to keep. Two days with similar demand can have very different solar output and electricity prices. Those differences change when it pays to charge a battery.</p>
    <p>In a related simulation, we held storage at 2 MWh and doubled discharge power from 250 to 500 kW. Unmet demand fell from 4.8 to 2.1 MWh. Doubling charging power produced a much smaller improvement.</p>
    <div class="links"><a class="out" href="https://discovery.ucl.ac.uk/id/eprint/10228672/">UCL thesis record</a><a class="out" href="https://doi.org/10.1049/icp.2025.4902">IET paper</a><a class="out" href="https://github.com/TianyMa/DCResilience">Python simulator</a></div>
  </div>
</section>
<section class="block split" id="markets">
  <div class="eyebrow"><span>04</span> Power markets</div>
  <div class="essay">
    <h2>What does a forecast error cost?</h2>
    <p>I model short-term spot prices for day-ahead power purchases. I evaluate a forecast by what it would cost to settle the difference in real time. The same volume error can be cheap in one hour and expensive in the next.</p>
    <p>In my work on Texas electricity markets, I’ve also studied how much expected demand growth is already reflected in forward prices. The timing of that growth matters when the cost of meeting demand varies across hours.</p>
    <div class="links"><a href="/posts/price-correlation/">Simulated prices →</a><a href="/posts/same-demand/">The cost of timing →</a></div>
  </div>
</section>
{% include invitation.html %}
