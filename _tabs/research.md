---
layout: home-professional
icon: fas fa-diagram-project
order: 2
title: Research
description: Forecast combination, GPU rental forwards, the cost of power imbalances and stochastic optimisation. Research by Tianyi Ma.
---

<header class="sub"><p class="kicker"><span class="rule"></span>Selected work</p><h1>Research</h1>
<p class="intro">A forecast can look good on average and still be costly when it matters. I test models against the decisions they inform, from quoting a contract to choosing how much capacity to reserve.</p>
<nav class="links" aria-label="On this page"><a href="#forecast">Forecasts ↓</a><a href="#pricing">Pricing ↓</a><a href="#risk">Risk ↓</a><a href="#markets">Power markets ↓</a></nav></header>

<section class="block split" id="forecast">
  <div class="eyebrow"><span>01</span> Forecasting</div>
  <div class="essay">
    <h2>When should you keep a weaker forecast?</h2>
    <p>I compared nine forecasts across eight hourly series. When I dropped the least accurate forecast, the simple average became less accurate on seven series. The weaker forecast made different mistakes from the others, so it helped offset their errors.</p>
    <p>To test whether a model could learn useful weights, I trained boosted trees in successive time windows. At each forecast time I excluded recent errors whose outcomes were still unknown.</p>
    <aside class="example">
      <h3>A two-forecast example</h3>
      <p>Suppose two unbiased forecast errors each have variance 1 and correlation ρ. The variance of their average is</p>
      <div class="math">Var((ε₁ + ε₂) / 2) = (1 + ρ) / 2.</div>
      <p>At ρ = 0.98, averaging leaves 99% of the original variance. At ρ = 0.20, it leaves 60%. This illustration assumes equal variances. With unequal variances, the size of each error matters too.</p>
      <a href="/#model">Change the correlation →</a>
    </aside>
  </div>
</section>
<section class="block split" id="pricing">
  <div class="eyebrow"><span>02</span> Forward pricing</div>
  <div class="essay">
    <h2>How do you price three years of GPU rental?</h2>
    <p>For a hypothetical three-year rental contract for NVIDIA H100s, I estimated a forward price using the cost of new capacity, long-term rental quotes and the break-even rate for used hardware. I gave less weight to estimates with greater uncertainty.</p>
    <p>The buyer needs a workload completed at a given speed. A faster GPU can cost more per hour and still do that job more cheaply. I compared throughput at matched response speeds and used the cost of an equivalent workload to reprice the contract.</p>
    <p>To set the bid and offer, I simulated losses on both sides. The short position had higher average losses in the worst 2.5% of scenarios, so I allowed a wider margin on the offer.</p>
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
    <p>Over a ten-year horizon, I’ve also modelled Texas spot and forward electricity prices to study how much projected data centre demand the forward curve already reflects.</p>
  </div>
</section>
{% include invitation.html %}
