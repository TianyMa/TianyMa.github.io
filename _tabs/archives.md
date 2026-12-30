---
layout: home-professional
title: Research journal
icon: fas fa-book-open
permalink: /journal/
order: 4
description: Research notes by Tianyi Ma on forecast errors, valuation, model testing and doctoral research, with selected weekly entries from 2024 onwards.
---
{% assign years = site.posts | group_by_exp: 'entry', "entry.date | date: '%Y'" %}
<header class="sub journal-head">
  <h1>Research journal</h1>
  <p class="intro">Weekly notes from my PhD, published results and small experiments in forecasting and valuation.</p>
  <p class="meta">Earlier entries were edited in December 2026. Dates refer to the original notes, research milestones or code revisions.</p>
  <nav class="years" aria-label="Jump to year">{% for year in years %}<a href="#year-{{ year.name }}">{{ year.name }}</a>{% endfor %}<a href="/feed.xml">Atom feed</a></nav>
</header>
{% for year in years %}
<section class="year" id="year-{{ year.name }}">
  <h2>{{ year.name }}</h2>
  <ol class="log-list">
    {% for note in year.items %}
    <li><a href="{{ note.url }}">
      <time datetime="{{ note.date | date_to_xmlschema }}">{{ note.date | date: '%d %b' }}</time>
      <span class="log-text"><strong>{{ note.title | escape }}</strong><span>{{ note.description | escape }}</span></span>
      <span class="kind">{{ note.topic | escape }}</span>
    </a></li>
    {% endfor %}
  </ol>
</section>
{% endfor %}
<p class="back"><a href="#main">Back to the top ↑</a></p>
