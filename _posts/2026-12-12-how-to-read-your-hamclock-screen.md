---
layout: post
title: "How to Read Your HamClock: Every Pane, Every Number, Explained with Real Screens"
tags: ['HamClock', 'Propagation', 'Space Weather', 'VOACAP', 'DX Cluster', 'Live Spots', 'POTA', 'Beginners', 'Shack']
excerpt: "A practical companion to my HamClock guide: what every number and setting on the screen means (SSN, SFI, Kp, A, DRAP, VOACAP, Live Spots, HF Bands, DX Cluster, On The Air, the map and the info bar), how to interpret them, and two worked examples with real screens from my own clock."
topics: ['Station & Equipment', 'Tools & Software']
description: "How to read a HamClock: every pane, parameter and number explained, with real screens and worked examples for beginners."
alt_lang_url: /nl/hamclock-scherm-lezen/
alt_lang: nl
keywords: "HamClock, how to read, SFI, Kp, A index, DRAP, VOACAP, Live Spots, PSKReporter, HF band conditions, DX cluster, POTA, beginners"
---
<!-- HAMCLOCK-READ 2026-12-12: new post. Revert by deleting this file and assets/images/hamclock/hc-read-*.jpg -->
<style>
/* HAMCLOCK-READ 2026-12-12: post styles (copied from the HamClock guide), same tokens and boxes as the DMR series */
.dm-article { --dm-accent: var(--c-cyan, #1E6BA8); --dm-warm: var(--c-amber, #B8791A); --dm-ok: var(--c-primary, #0E8A50); --dm-red: #B3412E; }
.dm-kicker { font-family: var(--f-mono); font-size: .78rem; letter-spacing: .14em; text-transform: uppercase; color: var(--dm-warm) !important; margin: 0 0 .4rem !important; }
.dm-lead { font-size: 1.28rem; line-height: 1.5; color: var(--c-text) !important; font-weight: 300; margin: 0 0 .7rem !important; max-width: 760px; }
.dm-byline { font-family: var(--f-mono); font-size: .8rem; color: var(--c-text-3) !important; margin: 0 0 1.6rem !important; }
.dm-fig { margin: 1.6rem 0 2rem; }
.dm-fig img { display: block; width: 100%; height: auto; border: 1px solid var(--c-border); border-radius: 8px; }
.dm-fig.dm-narrow img { max-width: 560px; margin: 0 auto; }
.dm-fig.dm-phone img { max-width: 340px; margin: 0 auto; }
.dm-fig figcaption { font-size: .86rem; line-height: 1.5; color: var(--c-text-3); margin: .75rem auto 0; max-width: 680px; text-align: center; font-style: italic; }
.dm-box { margin: 1.4rem 0 1.6rem; padding: 1rem 1.4rem .25rem; border-radius: 12px; border: 1px solid var(--c-border); border-left: 4px solid var(--dm-accent); background: var(--c-surface-2); }
.dm-box-label { font-family: var(--f-mono); font-size: .76rem; letter-spacing: .12em; text-transform: uppercase; color: var(--dm-accent) !important; margin-bottom: .45rem !important; }
.dm-why { border-left-color: var(--dm-warm); } .dm-why .dm-box-label { color: var(--dm-warm) !important; }
.dm-mean { border-left-color: #7A5BA8; } .dm-mean .dm-box-label { color: #7A5BA8 !important; }
.dm-steps { border-left-color: var(--dm-ok); } .dm-steps .dm-box-label { color: var(--dm-ok) !important; }
.dm-check { border-left-color: var(--dm-ok); border-style: dashed; border-left-style: solid; } .dm-check .dm-box-label { color: var(--dm-ok) !important; }
.dm-warn { border-left-color: var(--dm-red); } .dm-warn .dm-box-label { color: var(--dm-red) !important; }
.dm-toc { margin: 1.2rem 0 2rem; padding: 1rem 1.4rem; border: 1px solid var(--c-border); border-radius: 12px; }
.dm-toc ol { margin: .3rem 0 .2rem 1.2rem; }
.dm-article h2 { scroll-margin-top: 90px; padding-top: 1.4rem; border-top: 1px solid var(--c-border); }
.dm-article h3 { scroll-margin-top: 90px; }
.dm-article table { font-size: .88rem !important; }
.dm-article table thead th { background: #153B5C !important; color: #FFFFFF !important; border-bottom: 0 !important; }
.dm-article code { font-size: .88em; }
.dm-legend { display: flex; flex-wrap: wrap; gap: .5rem; margin: .8rem 0 1.6rem; font-family: var(--f-mono); font-size: .78rem; }
.dm-legend span { padding: .25rem .6rem; border-radius: 6px; border: 1px solid var(--c-border); border-left-width: 4px; }
.dm-legend .l-what { border-left-color: var(--dm-accent); } .dm-legend .l-why { border-left-color: var(--dm-warm); } .dm-legend .l-mean { border-left-color: #7A5BA8; } .dm-legend .l-steps { border-left-color: var(--dm-ok); } .dm-legend .l-warn { border-left-color: var(--dm-red); }
/* new in Part 4 */
.qo-routes { display: grid; grid-template-columns: repeat(3, 1fr); gap: .8rem; margin: 1.2rem 0 1.8rem; }
.qo-routes a { display: block; padding: .9rem 1rem; border: 1px solid var(--c-border); border-top: 4px solid var(--dm-accent); border-radius: 10px; text-decoration: none !important; color: var(--c-text) !important; background: var(--c-surface-2); }
.qo-routes a:nth-child(2) { border-top-color: var(--dm-ok); } .qo-routes a:nth-child(3) { border-top-color: var(--dm-warm); }
.qo-routes a strong { display: block; font-size: 1rem; margin-bottom: .25rem; }
.qo-routes a span { font-size: .85rem; color: var(--c-text-3); }
.qo-skip { display: inline-block; margin: .2rem 0 1rem; padding: .35rem .8rem; border-radius: 999px; border: 1px solid var(--dm-ok); font-family: var(--f-mono); font-size: .8rem; text-decoration: none !important; color: var(--dm-ok) !important; }
.qo-skip:hover { background: var(--dm-ok); color: #fff !important; }
.qo-series ul { columns: 2; column-gap: 1.6rem; }
.qo-shot { display: grid; grid-template-columns: minmax(0, 340px) minmax(0, 1fr); gap: 1.4rem; align-items: start; margin: 1.4rem 0 2rem; }
.qo-shot .dm-fig { margin: 0; }
.qo-tr table { font-size: .8rem !important; margin: 0 !important; }
.qo-tr p { font-size: .9rem; }
.dm-article details { margin: 1rem 0 1.6rem; border: 1px solid var(--c-border); border-left: 4px solid var(--dm-red); border-radius: 12px; background: var(--c-surface-2); padding: .2rem 1.4rem; }
.dm-article details summary { cursor: pointer; padding: .7rem 0; font-weight: 600; }
.qo-side details { border: 0 !important; background: none !important; padding: 0 !important; margin: 0 !important; }
.qo-side details summary { padding: 0 !important; font-weight: 400; border: 0 !important; }
.dm-article details[open] summary { border-bottom: 1px solid var(--c-border); margin-bottom: .8rem; }
.dm-article details.qo-help { border-left-color: var(--dm-accent); }
.qo-cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; margin: 1.2rem 0 2rem; }
.qo-card { border: 1px solid var(--c-border); border-radius: 12px; padding: .9rem 1.1rem .4rem; background: var(--c-surface-2); }
.qo-card h3 { margin: 0 0 .5rem !important; padding: 0 !important; border: 0 !important; font-size: 1.05rem; }
.qo-card dl { margin: 0; font-size: .86rem; }
.qo-card dt { font-family: var(--f-mono); font-size: .7rem; letter-spacing: .1em; text-transform: uppercase; color: var(--c-text-3); margin-top: .5rem; }
.qo-card dd { margin: .1rem 0 0; }
.qo-badge { font-family: var(--f-mono); font-size: .68rem; padding: .05rem .4rem; border-radius: 5px; border: 1px solid var(--c-border); margin-left: .3rem; vertical-align: middle; }
.qo-badge.exp { border-color: var(--dm-warm); color: var(--dm-warm) !important; }
.qo-badge.ok { border-color: var(--dm-ok); color: var(--dm-ok) !important; }
.qo-next { display: grid; grid-template-columns: repeat(3, 1fr); gap: .8rem; margin: 1rem 0 1.4rem; }
.qo-next a { display: block; padding: .8rem 1rem; border-radius: 10px; border: 1px solid var(--dm-accent); text-decoration: none !important; color: var(--c-text) !important; }
.qo-next a span { display: block; font-size: .82rem; color: var(--c-text-3); }
/* side menu, only in this post */
.qo-layout { display: grid; grid-template-columns: 215px minmax(0, 1fr); gap: 2.2rem; align-items: start; }
.qo-side { position: sticky; top: 96px; max-height: calc(100vh - 116px); overflow-y: auto; font-size: .86rem; line-height: 1.35; padding-right: .3rem; }
.qo-side summary { font-family: var(--f-mono); font-size: .74rem; letter-spacing: .12em; text-transform: uppercase; color: var(--dm-warm); cursor: pointer; list-style: none; margin-bottom: .6rem; }
.qo-side summary::-webkit-details-marker { display: none; }
.qo-side ol { list-style: none; margin: 0 !important; padding: 0 !important; counter-reset: qo; }
.qo-side li { margin: 0 !important; counter-increment: qo; }
.qo-side li.qo-sub { counter-increment: none; }
.qo-side li.qo-sub a { padding-left: 1.6rem; font-size: .8rem; }
.qo-side li.qo-sub a::before { content: "\21B3  "; }
.qo-side a { display: block; padding: .32rem .55rem; border-left: 3px solid var(--c-border); color: var(--c-text-3) !important; text-decoration: none !important; }
.qo-side a::before { content: counter(qo) ". "; font-family: var(--f-mono); font-size: .75rem; }
.qo-side a:hover { color: var(--c-text) !important; border-left-color: var(--dm-accent); }
.qo-side a.active { color: var(--c-text) !important; border-left-color: var(--dm-warm); font-weight: 600; background: var(--c-surface-2); }
.qo-main { min-width: 0; }
.dm-article details.qo-more { border-left-color: var(--dm-accent); }
.dm-article details summary { list-style: none; }
.dm-article details summary::-webkit-details-marker { display: none; }
.dm-article details:not(.qo-more) > summary::before { content: "\25B8  "; color: var(--dm-red); }
.dm-article details:not(.qo-more)[open] > summary::before { content: "\25BE  "; }
.qo-side details > summary::before { content: none !important; }
.dm-article details.qo-more summary::before { content: "+ "; font-family: var(--f-mono); color: var(--dm-accent); }
.dm-article details.qo-more[open] summary::before { content: "\2212 "; }
@media (max-width: 1000px) {
  .qo-layout { grid-template-columns: 1fr; gap: 0; }
  .qo-side { position: static; max-height: none; border: 1px solid var(--c-border); border-radius: 12px; padding: .8rem 1rem; margin-bottom: 1.6rem; }
  .qo-side summary { margin-bottom: 0; }
  .qo-side details[open] summary { margin-bottom: .6rem; }
}
@media (max-width: 760px) {
  .dm-lead { font-size: 1.12rem; } .dm-box { padding: .9rem 1rem .2rem; }
  .qo-routes, .qo-next, .qo-cards, .qo-shot { grid-template-columns: 1fr; }
  .qo-series ul { columns: 1; }
}
/* HAMCLOCK 2026-11-14: additions for this post */
.hc-legend-list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .3rem 1.4rem; margin: .4rem 0 1.6rem; padding: 0 !important; list-style: none; font-size: .9rem; }
.hc-legend-list li { margin: 0 !important; }
.hc-legend-list b { display: inline-block; min-width: 1.6rem; height: 1.6rem; line-height: 1.6rem; text-align: center; border-radius: 50%; background: #F2C200; color: #111 !important; font-size: .82rem; margin-right: .4rem; }
.hc-path { font-family: var(--f-mono); font-size: .8rem; color: var(--c-text-3) !important; margin: -.2rem 0 .8rem !important; }
.hc-pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.2rem; margin: 1.2rem 0 1.8rem; }
.hc-pair .dm-fig { margin: 0; }
.dm-article h4 { margin-top: 1.8rem; }
@media (max-width: 760px) { .hc-legend-list, .hc-pair { grid-template-columns: 1fr; } }

/* HAMCLOCK-NL 2026-12-13: language switch button to the Dutch version. Revert: remove this rule. */
.hc-lang { margin: -.2rem 0 1rem !important; }
.hc-lang a { display: inline-block; padding: .35rem .85rem; border: 1px solid var(--c-border); border-radius: 999px; background: var(--c-surface-2); font-size: .88rem; font-weight: 600; text-decoration: none !important; color: var(--c-text) !important; }
.hc-lang a:hover { border-color: var(--dm-accent); }
</style>
<div class="dm-article qo-layout" markdown="1">

<nav class="qo-side" aria-label="Chapters of this post">
<details open>
<summary>Contents</summary>
<ol>
<li><a href="#rd-1">How to use this post</a></li>
<li><a href="#rd-2">The screen in five glances</a></li>
<li><a href="#rd-3">Space weather numbers</a></li>
<li><a href="#rd-4">Live Spots</a></li>
<li><a href="#rd-5">HF Bands</a></li>
<li><a href="#rd-6">VOACAP DE-DX</a></li>
<li><a href="#rd-7">DX Cluster</a></li>
<li><a href="#rd-8">On The Air</a></li>
<li><a href="#rd-9">The map</a></li>
<li><a href="#rd-10">Top left: clock and info bar</a></li>
<li><a href="#rd-11">Worked examples</a></li>
<li><a href="#rd-12">Cheat sheet</a></li>
<li><a href="#rd-13">Sources</a></li>
</ol>
</details>
</nav>

<div class="qo-main" markdown="1">

<p class="dm-kicker">ON3VZ · Shack · HamClock, part 2</p>

<p class="hc-lang"><a href="/nl/hamclock-scherm-lezen/" hreflang="nl" lang="nl">🇧🇪 Lees dit artikel in het Nederlands</a></p>

<p class="dm-lead">A HamClock shows dozens of numbers, colours and lines at once. This post goes through the screen pane by pane: what every parameter means, where it comes from, what is good and what is bad, and how I read it to decide which band to try. With real screens from my own clock, taken on 11 and 12 December 2026.</p>
<p class="dm-byline">ON3VZ Kristof Cornelis · December 2026 · HamClock version 4.34</p>

<figure class="dm-fig"><img src="/assets/images/hamclock/hc-real-layout.jpg" alt="My HamClock: callsign and UTC clock, On The Air, Live Spots, HF Bands, the space weather column, the DX Cluster and the world map" loading="lazy"><figcaption>My clock on 11 December 2026. By the end of this post, every number on it should make sense.</figcaption></figure>

<h2 id="rd-1">1. How to use this post</h2>

This is the companion to my big [HamClock guide](/2026/11/14/hamclock-for-beginners-complete-guide/). That guide explains what a HamClock is, how to connect it and how to set it up. This post is only about **reading** the screen.

Every pane gets the same treatment:

1. **A photo** of the pane on my own clock.
2. **A parameter table:** every label, number and colour, what it means and where you change it.
3. **How to interpret it:** what is good, what is bad, and the traps.
4. **My reading** of that exact screen.

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">The one rule that matters most</p>
A HamClock shows two kinds of information. **Forecasts** (HF Bands, VOACAP) are calculated from the sun and a model of the ionosphere. **Measurements** (Live Spots, DX Cluster, On The Air) show what other radio amateurs actually hear right now. When they disagree, **believe the measurement**. You will see this happen twice in the examples below.
</div>

Where I could not confirm something in the official documentation, I say so.

<h2 id="rd-2">2. The screen in five glances</h2>

My layout (how to set it up is in [the guide, My daily dashboard](/2026/11/14/hamclock-for-beginners-complete-guide/#hc-11-0)) answers five questions, in this order:

| Glance | Look at | Question |
|---|---|---|
| 1 | Top left: clock and info bar | Is the clock healthy? Right date, server, version |
| 2 | Space weather column | Is the sun helping or disturbing today? |
| 3 | Live Spots | Which bands are **really** open from my area, right now? |
| 4 | HF Bands and VOACAP | What do the forecasts say, in general and towards my target? |
| 5 | DX Cluster, On The Air and the map | Who is on the air, where, on which frequency? |

After a few days this takes less than a minute. The rest of this post explains each glance in detail.

<h2 id="rd-3">3. The space weather numbers</h2>

<div class="hc-pair" markdown="1">
<figure class="dm-fig"><img src="/assets/images/hamclock/hc-read-spacewx.jpg" alt="Space weather column: SSN 64, SFI 111, Kp 1.7, DRAP 1" loading="lazy"><figcaption>12 December 2026, 13:34 UTC: SSN 64, SFI 111, Kp 1.7, DRAP 1.</figcaption></figure>
<div markdown="1">

The column at the top right ("Space Wx stats") shows four numbers about the sun and the earth's magnetic field. Together they tell you whether today is a normal day, a good day or a disturbed day for HF.

**Where you set it:** click the top of the column to choose which numbers are shown. With Auto, HamClock ranks them by impact.

**Colours:** each number has a colour. The guide says the Kp colours follow NOAA, but it gives no thresholds for the other numbers. My advice: read the number, not the colour. On my screen a perfectly quiet Kp of 1.7 is shown in yellow.

</div>
</div>

#### The parameters

| Label | Full name | What it measures | Source |
|---|---|---|---|
| **SSN** | Sunspot number | How many sunspots (and groups) are on the sun today | SIDC, Brussels |
| **SFI** | Solar flux index | Radio noise from the sun at 10.7 cm (2800 MHz), a measure of solar activity | National Research Council Canada |
| **Kp** | Planetary K index | Disturbance of the earth's magnetic field over the last 3 hours, scale 0 to 9 | NOAA |
| **DRAP** | D-Region Absorption Prediction | The highest frequency (MHz) that was damped by at least 1 dB anywhere on earth in the last 24 hours | NOAA |

The cluster pane adds one more line, from the DX cluster itself, for example `WCY K2 A15 SFI111 R56`:

| Part | Meaning |
|---|---|
| WCY | A space weather report that the cluster network distributes (it originates from the German station DK0WCY) |
| K2 | The K index: magnetic disturbance, 0 to 9 |
| A15 | The A index: the **daily average** of magnetic disturbance, 0 to 400 |
| SFI111 | Solar flux, the same as in the side column |
| R56 | The sunspot number in that report. It differs a bit from SSN because it comes from another source and moment |

#### How to interpret them

**SFI and SSN: how high can you go?** More solar activity means more ionisation and a higher maximum usable frequency (MUF). Rules of thumb, not laws:

| SFI | What it usually means by day |
|---|---|
| below 80 | Low. 20 m and below; 15 to 10 m mostly closed |
| 80 to 100 | Moderate. 20 and 17 m fine, 15 m sometimes |
| 100 to 150 | Good. 15 m regularly open, 12 and 10 m on good days |
| above 150 | Very good. 10 m open worldwide |

**Kp and A: is the field disturbed?** Low is good. A disturbed magnetic field mainly hurts paths over the poles (from Belgium: Japan, Alaska, the US west coast) and the low bands at night.

| Kp | NOAA storm scale | What it means for you | A index (roughly) |
|---|---|---|---|
| 0 to 1 | none | Quiet. All paths open | 0 to 7 |
| 2 to 3 | none | Unsettled. Still fine | 8 to 15 |
| 4 | none | Active. Polar paths start to suffer | 16 to 29 |
| 5 | G1, minor storm | Polar paths poor; aurora possible in the north | 30 to 49 |
| 6 to 7 | G2 to G3 | HF poor at higher latitudes; choose southern paths | 50 to 99 |
| 8 to 9 | G4 to G5 | HF may be unusable for hours | 100 and more |

**Kp is "now", A is "today".** If A is higher than Kp suggests, the day started more disturbed than it is now. The bands may still be recovering.

**DRAP: is a solar flare swallowing the bands?** A flare makes the D layer on the daylight side absorb radio waves. DRAP tells you up to which frequency. DRAP 1 means nothing worth mentioning. If DRAP shows 10, 15 or more, frequencies up to that value are damped somewhere on the daylight side, and the lower the frequency the stronger: 80 and 40 m can go quiet by day, sometimes 20 m too. It usually lasts minutes to a few hours.

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">My reading, 12 December 13:34 UTC</p>
SFI 111 and SSN 64: a good day, 15 m should open, 10 m possible. Kp 1.7: quiet now. But the cluster line says **A15**: the last 24 hours were unsettled. DRAP 1: no flare. Conclusion: a normal to good day; polar paths may be a bit weak after the unsettled night.
</div>

<h2 id="rd-4">4. Live Spots: what is really open</h2>

<figure class="dm-fig"><img src="/assets/images/hamclock/hc-read-livespots.jpg" alt="Live Spots of JO21, PSK, 15 minutes, Max distance in km: 160m 0, 80m 0, 60m 0, 40m 2896, 30m 2929, 20m 18796, 17m 16955, 15m 16985, 12m 2920, 10m 9827, 6m 0, 2m 491" loading="lazy"><figcaption>Live Spots on 12 December, in "Max distance" mode: the farthest station that heard someone in my grid square, per band.</figcaption></figure>

This is the most honest pane on the screen. It does not predict anything: it counts what was actually received.

#### The parameters

| On the screen | Meaning | Where you change it |
|---|---|---|
| **of JO21** | Spots **of** stations in grid square JO21: others heard someone in my area. The alternative, **by**, shows what stations in my area heard | Click in the middle of the pane |
| JO21 (grid) or callsign | Grid uses the 4-character square, so you see what is open from your area even when you do not transmit yourself. Callsign shows only your own signals | Same menu |
| **PSK** | Source: PSKReporter (FT8, FT4 and other digital modes). Other choices are WSPR and RBN (the Reverse Beacon Network, CW skimmers; RBN only works with spots of your call) | Same menu |
| **15 mins** | Maximum age of the spots that are counted | Same menu |
| **Counts** or **Max distance (km)** | Per band either the number of spots, or the distance to the farthest spot | Same menu |
| Coloured bands | The bands that are also drawn on the map, in their band colour | Same menu |

On the map, Live Spots are drawn as lines: a **circle** at the transmitting end, a **square** at the receiving end, and the farthest path per band marked with a target.

#### How to interpret it

**Counts** tells you how **busy** a band is from your area. **Max distance** tells you how **far** a band reaches. I switch between both.

| Max distance | Means |
|---|---|
| 0 | Nothing heard: the band is closed from here (or nobody nearby is on it) |
| up to about 3,000 km | Europe and the Mediterranean |
| 5,000 to 10,000 km | North America, South America, Middle East, Asia |
| 15,000 to 20,000 km | The other side of the world: Australia, New Zealand. 20,000 km is the maximum on earth |

Two traps:

- **Digital is not phone.** FT8 decodes signals far below the noise. A band that is open in FT8 is not always open for SSB with 25 W. Read it as "this direction works", not as "my SSB call will be answered".
- **Zero can mean nobody.** 6 m with 0 can mean the band is closed, or that nobody in your grid square was on 6 m.

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">My reading, 12 December 13:34 UTC</p>
20 m (18,796 km), 17 m (16,955 km) and 15 m (16,985 km) reach almost the other side of the world: the map shows lines to Australia and Tasmania. 10 m reaches 9,827 km: South and North America. 40, 30 and 12 m stay around 3,000 km: Europe. 80, 60 and 160 m are 0: normal in the middle of the day. 2 m reaches 491 km, a good but normal distance for FT8 on 2 m.
</div>

<h2 id="rd-5">5. HF Bands: the general forecast</h2>

<figure class="dm-fig"><img src="/assets/images/hamclock/hc-read-hfbands.jpg" alt="HF Bands from HamQSL: day 80-40 Fair, 30-20 Good, 17-15 Fair, 12-10 Poor; night 80-40 Good, 30-20 Good, 17-15 Fair, 12-10 Poor; MUF NoRpt; Noise S0-S1; HamQSL.com N0NBH" loading="lazy"><figcaption>HF Bands on 12 December. A quick, general forecast for the whole world.</figcaption></figure>

#### The parameters

| On the screen | Meaning |
|---|---|
| Rows 80-40, 30-20, 17-15, 12-10 | Band groups |
| Sun column | Conditions on the daylight side of the earth |
| Moon column | Conditions on the night side |
| **Good / Fair / Poor** | Green, yellow, red: a rating per band group |
| **MUF** bar | The maximum usable frequency from a measuring station, when available. **NoRpt** means no report |
| **Noise S0-S1** | Expected background noise level in S-units. S0-S1 is very quiet |
| HamQSL.com, N0NBH | The source: the well-known solar and band conditions data by Paul Herrman, N0NBH |

#### How to interpret it

HF Bands is a **world-wide average**, calculated from solar flux and the K index. It says nothing about one specific direction, and nothing about your antenna or your local noise. Use it as a first impression, then check Live Spots.

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">My reading, 12 December</p>
By day: 30-20 Good, 80-40 and 17-15 Fair, 12-10 Poor. But Live Spots shows 10 m reaching 9,827 km and the cluster is full of 10 m spots from the Americas. **The forecast is wrong for 10 m today.** It was a contest weekend (the ARRL 10-Meter Contest), many stations were active, and the band was clearly open across the Atlantic. Measurement beats forecast.
</div>

<h2 id="rd-6">6. VOACAP DE-DX: the forecast towards your target</h2>

<figure class="dm-fig"><img src="/assets/images/hamclock/hc-read-voacap.jpg" alt="VOACAP DE-DX graph: bands 10 to 80 vertically, 24 hours horizontally starting now; 80 m green all day, 40 m green by day and yellow-red at night, 30 m green by day, 20 m red around noon; bottom line 100W,SSB,TOA>3,SP,S=64" loading="lazy"><figcaption>VOACAP on 12 December, with my DX target only a few hundred kilometres away in England. Note what that does to the graph.</figcaption></figure>

VOACAP is a propagation model, originally developed for broadcasters. HamClock uses it to predict, for the next 24 hours, how likely a contact is from **DE** (you) to **DX** (the place you clicked on the map).

#### The parameters

| On the screen | Meaning | Where you change it |
|---|---|---|
| **DE-DX** | From your location to the current DX target (the green marker on the map) | Click a place on the map or a spot |
| Rows 10 to 80 | Bands in metres | |
| Columns | The next 24 hours, one column per hour. **Now is always at the left edge** | |
| **▲** at the bottom left | Marks the current hour | |
| **DE** and the numbers 16, 20, 0, 4, 8, 12 | The hours, in DE local time (orange). Click the time line to switch between UTC and local | Click the time line |
| Green | Reliability above 66 % | |
| Yellow | 33 to 66 % | |
| Red | 10 to 33 % | |
| Black (empty) | Below 10 % | |
| **100W** | Transmit power assumed | Click it |
| **SSB** | Mode assumed (CW, SSB, digital modes need different signal-to-noise) | Click it |
| **TOA>3** | Take-off angle: only paths leaving your antenna at more than 3 degrees above the horizon are counted | |
| **SP** | Short path (the direct way round). LP is the long path | Click it |
| **S=64** | The sunspot number used for the calculation, here the same as SSN | |

**Clicking a band row:** the left half turns the map into a **reliability map** for that band (from your station to everywhere). The right half shows a **take-off angle** map. To return to the normal map, click the map style button at the top left of the map and choose your style again.

#### How to interpret it

1. **First choose the target, then read VOACAP.** The graph is always for one path. With the wrong target, the graph is useless.
2. **Set your real power and mode.** With 25 W in SSB the chances are clearly lower than with the default 100 W in CW.
3. **Read across a row** to see when a band opens and closes. **Read down a column** to see which band is best at that hour.
4. **Remember the antenna.** VOACAP assumes a reasonable antenna in a quiet location. A wire in the city usually does worse.

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">My reading, 12 December: a lesson in skip distance</p>
My DX target was in England, only a few hundred kilometres away. Result: 80 m green all day, 40 m green by day but yellow and red in the evening and night, 30 m only by day, 20 m only red around midday, and 17 to 10 m empty. **Why?** For such a short distance you need a high, steep path. At night on 40 m the signal comes back to earth too far away: it skips over England (the "skip zone"). The higher bands skip over it all day. That is why the graph looks so different from Live Spots, which shows those same high bands reaching Australia. Nothing is wrong: VOACAP answers a different question. **And it still says 100W: I had not changed it to my real 25 W yet.**
</div>

<h2 id="rd-7">7. DX Cluster</h2>

<div class="hc-pair" markdown="1">
<figure class="dm-fig"><img src="/assets/images/hamclock/hc-read-cluster.jpg" alt="DX Cluster pane: CLR, FLT, dxspider.co.uk:7300 in green, up arrow 83, a list of spots mostly on 28 MHz in pink, and at the bottom WCY K2 A15 SFI111 R56" loading="lazy"><figcaption>The cluster on 12 December: filtered, mostly 10 m spots during the ARRL 10-Meter Contest.</figcaption></figure>
<div markdown="1">

The DX cluster is a worldwide network where radio amateurs report ("spot") stations they hear. HamClock connects to one cluster server and lists the spots.

**My reading:** almost all spots are pink (10 m), on 28.3 to 28.5 MHz, from the Americas (AA4NC, VY2TT, PP5RT, PW2K) and Europe (HB2Y, F6KRK, TM1W). That is the 10 m contest at work. In between: IT9AOI on 15 m, EN35UAR on 20 m, a portable SP4AW/P on 20 m, and an Italian club station on 40 m. The newest spot is at the bottom (2 seconds old).

</div>
</div>

#### The parameters

| On the screen | Meaning |
|---|---|
| Server name, e.g. `dxspider.co.uk:7300` | The cluster server. **Green** = connected, **red** = no connection |
| **CLR** | Clears the list |
| **FLT** | A filter (watch list) is active: you only see spots that match it |
| **▲83** | 83 more spots above the visible part. Click to scroll. A red arrow means one of them matches a "Red" watch list |
| Frequency in kHz | Coloured per band (colours set on setup page 6) |
| Callsign | The station that was spotted. Click it and it becomes your DX target |
| Age | 1m = one minute, 57s = 57 seconds. Only the latest spot of a call on the same frequency is shown |
| Small letter after a call | Marks a special activity, for example P for a park activation. I could not find a full list of these letters in the documentation |
| **WCY** line | Space weather report from the cluster network (see [section 3](#rd-3)) |

#### How to interpret it

- **Fresh is what counts.** A spot of 1 minute is gold, a spot of 30 minutes may be gone.
- **A spot is not proof you can hear it.** The spotter may be thousands of kilometres from you. That is why I filter on spots from Europe where possible ([guide, 11.0](/2026/11/14/hamclock-for-beginners-complete-guide/#hc-11-0)).
- **Many spots on one band** = the band is open somewhere and busy. Check Live Spots to see whether it is open **from here**.

<h2 id="rd-8">8. On The Air</h2>

<div class="hc-pair" markdown="1">
<figure class="dm-fig"><img src="/assets/images/hamclock/hc-read-onta.jpg" alt="On The Air pane: header P+S+I+G+L+WT+T, up arrow 26, spots such as 14274 KR4KR US-1928 FL, 7198 NJ9L US-8054 NJ, 21255 F4IQU FR-11418 FR" loading="lazy"><figcaption>On The Air on 12 December: mostly US parks on 20 m, one French park on 15 m.</figcaption></figure>
<div markdown="1">

On The Air lists **activators**: stations operating from a park, a summit, an island or another special place, for programmes such as POTA (Parks on the Air), SOTA (Summits on the Air) and WWFF (World Wide Flora and Fauna).

**My reading:** seven activators, six of them in US parks (Florida, Tennessee, New Jersey, Pennsylvania, Georgia) on 20 and 40 m, and F4IQU in a French park on 15 m (21255 kHz). With 10 m wide open to the Americas and 20 m long, the US parks on 20 m are worth a try.

</div>
</div>

#### The parameters

| On the screen | Meaning |
|---|---|
| Header, e.g. **P+S+I+G+L+WT+T** | The programmes you selected, abbreviated: P is POTA, S is SOTA, the others are further programmes. The **+** means all selected programmes are shown together in one list; without + they take turns. Click the header to see and change the full selection |
| **▲26** | 26 more entries above the visible part |
| Frequency in kHz | Coloured per band |
| Callsign | The activator. Click it to make it your DX target |
| Reference, e.g. US-1928 | The park, summit or area. The format tells you the programme (see below) |
| Code at the right, e.g. FL, FR | The region: a US state, or a country code |

**Reading the reference.** This helps when you hunt for one programme only:

| Format | Programme | Example |
|---|---|---|
| Country code, dash, number | POTA | US-1928, FR-11418, ON-01464 |
| Country prefix with FF, dash, number | WWFF | ONFF-0001, FFF-1234, GFF-0123 |
| Association/region-number | SOTA | ON/ON-001, F/AB-123 |

Many places are both a POTA park and a WWFF area, with a different reference in each programme.

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">I got this wrong at first</p>
On 11 December I saw ON3EM on ON-01464 and called it a WWFF reference. It is a POTA park reference: Belgian WWFF references start with ONFF. If you hunt WWFF only, make sure WWFF is ticked in the header menu and look for the ...FF- references.
</div>

<h2 id="rd-9">9. The map</h2>

<figure class="dm-fig"><img src="/assets/images/hamclock/hc-read-map.jpg" alt="World map, terrain style, with many pink lines from Europe to North and South America, yellow and green lines to Indonesia and Tasmania, an orange line to Siberia; a sun symbol over the South Atlantic and a dark moon over southern Africa" loading="lazy"><figcaption>The map on 12 December: pink (10 m) to the Americas, yellow (20 m) and green (17 m) to Indonesia and Tasmania.</figcaption></figure>

#### The parameters

| On the map | Meaning |
|---|---|
| **Terrain** button | The map style. Click for styles (Terrain, MUF, DRAP, Aurora and more), projection, grid and layers such as Night |
| **Borders On/Off** | Country borders on the map |
| **ADS-B** | Aircraft positions, if available |
| Lines | Spots (cluster, Live Spots, On The Air), in the colour of the band |
| Circles and squares on lines | For Live Spots: circle = transmitter, square = receiver |
| Labels (KK6, PP7, VK7) | Prefix or callsign of the spotted station |
| Green circle | Your DX target |
| Orange circle | Your own location (DE) |
| Sun symbol | The point where the sun is straight overhead now |
| Moon symbol | The point where the moon is overhead; it shows the moon's phase, so around new moon it is almost dark |
| Shadow (with Night on) | The night side. The soft edge is the grey line |
| Info table at the top left | Appears when you move the mouse over the map or a spot: grid, zones, prefix, call, mode, frequency, age, bearing and distance |

#### How to interpret it

- **Colour = band, direction = where it works.** One look tells you which band goes where.
- **Many lines from your own area** matter more than lines elsewhere in the world.
- **The sun symbol** shows where it is noon. The opposite side of the earth is at midnight. Bands like 10 to 15 m work best along daylight paths, 40 and 80 m along night paths and the grey line.

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">My reading, 12 December</p>
Dozens of pink 10 m lines from Western Europe to the US, the Caribbean (6Y5, HK) and South America (PP, LU): 10 m is wide open across the Atlantic. Yellow 20 m and green 17 m lines to Indonesia (YC1) and Tasmania (VK7): the long haul works too. An orange 40 m line to Siberia (RA9): the night side of Asia. The sun is over the South Atlantic: early afternoon in Europe, morning in the Americas. All consistent with Live Spots.
</div>

<h2 id="rd-10">10. Top left: the clock and the info bar</h2>

<figure class="dm-fig dm-narrow"><img src="/assets/images/hamclock/hc-real-first-working.jpg" alt="Top left of the clock: ON3VZ, the info bar, 11:06:48 UTC, Fri 11 Dec 2026, envelope, book, padlock and UTC block" loading="lazy"><figcaption>The top left corner tells you whether the clock itself is healthy.</figcaption></figure>

| On the screen | Meaning | What you can do |
|---|---|---|
| Callsign | Your call, or a title of your choice | Click the left or right of it to change colours; the middle to show a message instead |
| Info bar, left: **Up 1h 12m** | How long HamClock has been running | |
| Info bar, middle (alternating) | Local IP, public IP (if enabled), backend server name and IP, **CPU** temperature, **Disk** use, Wi-Fi strength | Watch it for a few seconds to see all items |
| Info bar, right: **V4.34** | The version. **Red** = an update is available | Click: update, or show the release notes |
| Big clock and date | UTC (or local time). A large **?** means the time is not synchronised; a date in **1970** means the same on my box | Click the time to shift it, the date for other formats |
| Alarm clock symbol | Filled when an alarm is set | Click to set an alarm |
| **Envelope** | Red = a message from the backend team | Click to read it on the map |
| **Book** | Link to the latest user guide, with a QR code | Click |
| **Padlock** | The lock menu: lock screen, configurations, restart, exit | Click |
| **UTC** block | Click: the clock switches to local time, the block turns blue and reads **LCL**. A red **OFF** means the time was manipulated and deviates from UTC | Click to toggle |

**What is healthy?** Today's date, a server name such as `ohb.hamclock.app`, a version of 4.24 or higher, a CPU temperature that stays stable (mine runs around 58 °C) and plenty of free disk space (mine: 22 % used).

<h2 id="rd-11">11. Worked examples</h2>

<h3 id="rd-11-1">Example 1: Friday 11 December, 11:48 UTC, an ordinary weekday</h3>

| Glance | What I saw | What it tells me |
|---|---|---|
| Health | 11:48 UTC, Fri 11 Dec 2026, V4.34, ohb.hamclock.app | Clock fine |
| Space weather | SSN 66, SFI 119, Kp 0.7, DRAP 2 | Quiet, decent day |
| Live Spots (counts, 15 min) | 40 m 554, 20 m 494, 17 m 443, 12 m 172, 15 m 144, 10 m 85, 80 m 0 | Busiest: 40, 20 and 17 m. 12 m better than expected |
| HF Bands | 30-20 Good, 17-15 Fair, 12-10 Poor | Forecast more pessimistic than reality on 17 and 12 m |
| Cluster and On The Air | Spots on 20 and 40 m; ON3EM on POTA ON-01464 on 7197 kHz | A Belgian park on 40 m: easy contact from home |

**Decision:** 40 m for the Belgian park, then 20 m for DX.

<h3 id="rd-11-2">Example 2: Saturday 12 December, 13:34 UTC, a contest weekend</h3>

| Glance | What I saw | What it tells me |
|---|---|---|
| Space weather | SSN 64, SFI 111, Kp 1.7, DRAP 1, cluster says A15 | Good day, slightly unsettled night behind us |
| Live Spots (max distance) | 20 m 18,796 km, 15 m 16,985 km, 17 m 16,955 km, 10 m 9,827 km | 20 to 15 m reach Australia; 10 m reaches the Americas |
| HF Bands | 12-10 Poor | Wrong today: measurement says 10 m is open |
| VOACAP | Only low bands, target in England | Target too close, so not useful for DX: click a DX target first |
| Cluster | Full of 10 m spots from the Americas | The ARRL 10-Meter Contest |
| Map | Pink lines across the Atlantic, yellow and green to VK7 and YC1 | Confirms the directions |

**Decision:** 10 m SSB towards North and South America while the contest is on; a quick exchange counts for them and gives me new countries. For Australia: 20 m, in FT8 with my 25 W.

<h3 id="rd-11-3">Example 3: the evening and the grey line</h3>

This example follows: a screen around sunset with Night switched on, to show how 40 and 80 m come alive along the grey line. Until then, see [the grey line in the guide](/2026/11/14/hamclock-for-beginners-complete-guide/#hc-12-3).

<h2 id="rd-12">12. Cheat sheet</h2>

<div class="dm-box" markdown="1">
<p class="dm-box-label">HamClock at a glance</p>

| Number or pane | Good | Watch out |
|---|---|---|
| SFI | above 100 (15 to 10 m open) | below 80 (stay on 20 m and lower) |
| Kp | 0 to 3 | 5 and higher: polar paths poor, choose southern paths |
| A | below 15 | above 30: disturbed day |
| DRAP | 0 to 5 | 10 and higher: low bands damped by day (flare) |
| Live Spots | many spots, long distances from your grid | 0 = closed, or nobody there |
| HF Bands | Good | world-wide average only |
| VOACAP | green on your band at your hour | only after choosing the right target and your real power |
| Cluster | fresh spots (minutes) | a spot is not proof you can hear it |
| Map | many lines from your own area | colour = band |
| Clock | today's date, server, version 4.24+ | 1970 or ? = no internet |

**Order of reading:** health, sun, Live Spots, forecasts, who is on the air. **When forecast and measurement disagree: believe the measurement.**
</div>

<h2 id="rd-13">13. Sources</h2>

- [HamClock 4.24 User's Guide](https://ohb.works/wp-content/uploads/2026/05/HamClockV4.24-User-Guide.pdf), Open HamClock Backend: panes, Live Spots, VOACAP colours, cluster and On The Air columns.
- HamClock User's Guide V4.32 by Udo Koch, N0LSR (September 2026): info area, scroll controls, the side pane.
- NOAA Space Weather Prediction Center: the K index and the G storm scale.
- HamQSL.com, N0NBH: the band conditions in the HF Bands pane.
- My own clock, version 4.34, on 11 and 12 December 2026.
- And the big [HamClock guide](/2026/11/14/hamclock-for-beginners-complete-guide/) on this site, for setup and background.

Questions or corrections? Use the [contact page](/contact/). I would rather correct a mistake than leave it here.

73, Kristof ON3VZ

</div>
</div>

<script>
/* HAMCLOCK-READ 2026-12-12: side menu highlight and collapse on small screens (same as the HamClock guide) */
(function () {
  var nav = document.querySelector('.qo-side');
  if (!nav) return;
  var det = nav.querySelector('details');
  if (window.matchMedia('(max-width: 1000px)').matches && det) det.removeAttribute('open');
  var links = nav.querySelectorAll('a[href^="#rd-"]');
  var map = {};
  links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
  var heads = document.querySelectorAll('.qo-main h2[id^="rd-"], .qo-main h3[id^="rd-"]');
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting && map[e.target.id]) {
        links.forEach(function (l) { l.classList.remove('active'); });
        map[e.target.id].classList.add('active');
      }
    });
  }, { rootMargin: '-90px 0px -70% 0px' });
  heads.forEach(function (h) { io.observe(h); });
  links.forEach(function (a) { a.addEventListener('click', function () { if (window.matchMedia('(max-width: 1000px)').matches && det) det.removeAttribute('open'); }); });
})();
</script>
