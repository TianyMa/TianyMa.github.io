---
layout: home-professional
title: Archive
icon: fas fa-archive
order: 4
description: Selected notes from Tianyi Ma’s research and academic exchanges.
---
<header class="sub"><p class="kicker"><span class="rule"></span>Field notes</p><h1>Archive</h1>
<p class="intro">Notes from conferences, academic visits and my time at university. Each entry reflects the work as it stood on that date.</p></header>
<section class="block split"><h2>Writing</h2><div class="items">
{% for post in site.posts %}
  <article><div class="meta"><time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: '%d %b %Y' }}</time></div><h3><a href="{{ post.url | relative_url }}">{{ post.title | escape }} →</a></h3></article>
{% endfor %}
</div></section>
