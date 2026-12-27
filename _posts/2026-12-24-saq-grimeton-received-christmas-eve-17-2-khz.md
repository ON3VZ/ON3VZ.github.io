---
layout: post
title: "SAQ Received: Hearing the 1924 Transmitter on Christmas Eve with ON5JK's Loop"
tags: ['SAQ', 'Grimeton', 'VLF', '17.2 kHz', 'Loop antenna', 'Spectrum Lab', 'CW', 'Heritage', 'ON5JK', 'Beginners']
excerpt: "On 24 December 2026 I received SAQ Grimeton on 17.2 kHz from my own roof in Hoboken, with Eddy ON5JK's loop, a USB sound card and free software. How the station is set up, which settings worked, what I saw and heard, and how you can do the same."
topics: ['CW & Heritage', 'Antennas & Measurement']
description: "Receiving SAQ Grimeton on 17.2 kHz on Christmas Eve 2026 with a tuned loop on the roof, a USB sound card and Spectrum Lab: setup, settings and result."
keywords: "SAQ, Grimeton, 17.2 kHz, VLF reception, loop antenna, Spectrum Lab settings, USB sound card, bias-T, Alexanderson alternator, Christmas Eve, ON5JK, ON3VZ"
---
<!-- SAQ-RECEIVED 2026-12-24: new post. Revert by deleting this file and in assets/images/saq/: saq-2026-12-*.jpg, saq-hero-roof-2026.jpg, saq-loop-roof-dusk.jpg, saq-laptop-usb-card.jpg, saq-speclab-audio-io.png, saq-chain-2026-en.svg, grimeton-live-2026-*.jpg -->
<style>
/* SAQ-RECEIVED 2026-12-24: same styles as the SAQ post of 2026-11-15 */
.saq-article { --saq-blue: #1F6FB2; --saq-gold: #C9A227; --saq-green: var(--c-primary, #0E8A50); --saq-red: #B3412E; --saq-purple: #7A5BA8; }
.saq-langbar { display: flex; flex-wrap: wrap; gap: .6rem; align-items: center; margin: 0 0 1.6rem; }
.saq-langbar button, .saq-langbar a { font-family: var(--f-mono); font-size: .82rem; padding: .4rem .9rem; border-radius: 999px; border: 1px solid var(--saq-blue); background: transparent; color: var(--saq-blue) !important; cursor: pointer; text-decoration: none !important; }
.saq-langbar button[aria-pressed="true"] { background: var(--saq-blue); color: #fff !important; }
.saq-langbar a:hover { background: var(--saq-blue); color: #fff !important; }
.saq-masthead { margin: 0 0 1.2rem; }
.saq-mast-1 { font-size: 2.6rem; line-height: 1; font-weight: 700; color: var(--saq-blue) !important; margin: 0 !important; }
.saq-mast-2 { font-size: 1.6rem; line-height: 1.2; font-weight: 600; color: var(--saq-blue) !important; margin: .2rem 0 0 !important; }
.saq-by { display: inline-block; font-size: .85rem; font-weight: 400; font-style: italic; color: var(--c-text-3) !important; margin-left: .6rem; }
.saq-intro { font-style: italic; font-size: 1.08rem; line-height: 1.6; }
.saq-article h2 { color: var(--saq-blue) !important; scroll-margin-top: 90px; padding-top: 1.4rem; border-top: 1px solid var(--c-border); }
.saq-article h3 { color: var(--saq-blue) !important; scroll-margin-top: 90px; }
.saq-toc { margin: 1.2rem 0 2rem; padding: 1rem 1.4rem; border: 1px solid var(--c-border); border-radius: 12px; }
.saq-toc ol { margin: .3rem 0 .2rem 1.2rem; columns: 2; column-gap: 2rem; }
.saq-box { margin: 1.4rem 0 1.6rem; padding: 1rem 1.4rem .25rem; border-radius: 12px; border: 1px solid var(--c-border); border-left: 4px solid var(--saq-blue); background: var(--c-surface-2); }
.saq-box-label { font-family: var(--f-mono); font-size: .76rem; letter-spacing: .12em; text-transform: uppercase; color: var(--saq-blue) !important; margin-bottom: .45rem !important; }
.saq-why { border-left-color: var(--saq-gold); } .saq-why .saq-box-label { color: #A8861C !important; }
.saq-mean { border-left-color: var(--saq-purple); } .saq-mean .saq-box-label { color: var(--saq-purple) !important; }
.saq-steps, .saq-check { border-left-color: var(--saq-green); } .saq-steps .saq-box-label, .saq-check .saq-box-label { color: var(--saq-green) !important; }
.saq-warn { border-left-color: var(--saq-red); } .saq-warn .saq-box-label { color: var(--saq-red) !important; }
.saq-fig { margin: 1.6rem 0 2rem; }
.saq-fig img { display: block; width: 100%; height: auto; border: 1px solid var(--c-border); border-radius: 8px; background: #fff; }
.saq-fig.saq-narrow img { max-width: 520px; margin: 0 auto; }
.saq-fig.saq-tall img { max-width: 260px; margin: 0 auto; }
.saq-pair { display: grid; grid-template-columns: 1fr 1fr; gap: .8rem; }
.saq-pair > div { position: relative; }
.saq-pair figcaption { grid-column: 1 / -1; }
.saq-label { position: absolute; top: .5rem; left: .6rem; color: #fff; font-weight: 700; font-style: italic; font-size: .85rem; text-shadow: 0 1px 3px rgba(0,0,0,.8); }
.saq-fig figcaption { font-size: .86rem; line-height: 1.5; color: var(--c-text-3); margin: .75rem auto 0; max-width: 680px; text-align: center; font-style: italic; }
.saq-figno { font-weight: 700; color: var(--saq-blue); font-style: normal; margin-right: .3rem; }
.saq-formula { text-align: center; font-family: var(--f-mono); font-size: 1.1rem; padding: .7rem; border: 1px dashed var(--saq-blue); border-radius: 10px; }
.saq-morse { display: block; margin: .4rem 0; font-family: var(--f-mono); }
.saq-article table { font-size: .88rem !important; }
.saq-article table thead th { background: var(--saq-blue) !important; color: #fff !important; }
.saq-details { margin: 1rem 0 2rem; border: 1px solid var(--c-border); border-radius: 12px; padding: .6rem 1.2rem; }
.saq-details summary { cursor: pointer; font-weight: 700; color: var(--saq-blue); padding: .4rem 0; }
.saq-details[open] summary { margin-bottom: 1rem; border-bottom: 1px solid var(--c-border); }
.saq-details h4 { color: var(--saq-blue) !important; margin-top: 1.6rem; }
.saq-tablewrap { overflow-x: auto; }
.saq-details ul.check { list-style: none; padding-left: 0; } .saq-details ul.check li:before { content: "\2610  "; }
.saq-details ol.steps i { color: var(--saq-green); font-style: normal; font-weight: 700; }
.saq-sign { font-family: var(--f-mono); font-weight: 700; color: var(--saq-blue) !important; }
.saq-small { font-size: .82rem; color: var(--c-text-3) !important; }
.saq-toc-add { margin: .9rem 0 .2rem; padding-top: .7rem; border-top: 1px dashed var(--c-border); }
.saq-addendum { margin: 3.2rem 0 1.5rem; padding: 0 1.5rem 1.2rem; border: 2px solid var(--saq-blue); border-radius: 16px; background: var(--c-surface-2); }
.saq-addendum-head { margin: 0 -1.5rem 1.6rem; padding: 1.3rem 1.5rem 1rem; background: var(--saq-blue); border-radius: 13px 13px 0 0; }
.saq-addendum-head p, .saq-addendum-head li { color: #fff !important; }
.saq-addendum-label { font-family: var(--f-mono); font-size: .78rem; letter-spacing: .2em; text-transform: uppercase; opacity: .85; margin: 0 !important; }
.saq-article .saq-addendum-head h2 { color: #fff !important; border-top: 0; padding-top: 0; margin: .2rem 0 .7rem; font-size: 1.9rem; }
.saq-addendum-toc { margin: .5rem 0 .2rem 1.2rem; } .saq-addendum-toc a { color: #fff !important; text-decoration: underline; }
.saq-gallery { display: grid; grid-template-columns: repeat(3, 1fr); gap: .8rem; }
.saq-gallery img { aspect-ratio: 2 / 3; object-fit: cover; }
.saq-cellcap { font-size: .8rem; line-height: 1.4; color: var(--c-text-3); margin: .4rem 0 0 !important; }
.saq-cellcap b { color: var(--saq-blue); margin-right: .25rem; }
/* SAQ-RECEIVED 2026-12-24: hero, facts and photo grid */
.saq-hero { margin: 0 0 1.8rem; } .saq-hero img { display: block; width: 100%; height: auto; border-radius: 14px; }
.saq-hero figcaption { font-size: .82rem; color: var(--c-text-3); margin-top: .5rem; font-style: italic; text-align: center; }
.saq-facts { display: grid; grid-template-columns: repeat(4, 1fr); gap: .7rem; margin: 1.4rem 0 2rem; }
.saq-facts div { border: 1px solid var(--c-border); border-top: 4px solid var(--saq-blue); border-radius: 10px; padding: .7rem .8rem; background: var(--c-surface-2); }
.saq-facts b { display: block; font-size: 1.25rem; line-height: 1.2; color: var(--saq-blue); } .saq-facts span { font-size: .8rem; color: var(--c-text-3); }
.saq-grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: .8rem; } .saq-grid2 img { aspect-ratio: 8 / 5; object-fit: cover; }
@media (max-width: 640px) { .saq-facts { grid-template-columns: 1fr 1fr; } }
@media (max-width: 640px) { .saq-pair { grid-template-columns: 1fr; } .saq-toc ol { columns: 1; } .saq-gallery { grid-template-columns: 1fr 1fr; } .saq-addendum { padding: 0 1rem 1rem; } .saq-addendum-head { margin: 0 -1rem 1.4rem; } .saq-mast-1 { font-size: 2rem; } .saq-mast-2 { font-size: 1.25rem; } }
</style>

<div class="saq-article" lang="en" markdown="0">

<div class="saq-masthead">
  <p class="saq-mast-1">SAQ</p>
  <p class="saq-mast-2">Received! <span class="saq-by">By ON3VZ Kristof Cornelis</span></p>
</div>

<figure class="saq-hero">
  <img src="/assets/images/saq/saq-hero-roof-2026.jpg" alt="ON5JK's loop antenna on the roof in Hoboken against a pink evening sky">
  <figcaption>The loop on my roof, the evening before Christmas Eve. Photo: ON3VZ.</figcaption>
</figure>

<p class="saq-intro">On Christmas Eve 2026, a machine from 1924 sent a Christmas telegram from Sweden to the world. On my roof in Hoboken stood the loop antenna that Eddy, ON5JK, built years ago and passed on to me. At 07:56 UTC a thin dotted line appeared on my screen. In the first VVV I only heard "something" in the noise. With a narrow filter it was fine: Morse code, on 17.2 kHz, from Grimeton.</p>

<div class="saq-facts">
  <div><b>17.2 kHz</b><span>lower than most ham radios can tune</span></div>
  <div><b>1924</b><span>the year of the transmitter</span></div>
  <div><b>07:56 UTC</b><span>first seen on my screen</span></div>
  <div><b>RST 449</b><span>with a narrow filter</span></div>
</div>

<figure class="saq-fig saq-narrow">
  <img src="/assets/images/saq/saq-2026-12-24-zoom.jpg" alt="Waterfall around 17.2 kHz on 24 December 2026 with the keyed Morse signal of SAQ as a dotted vertical line" loading="lazy">
  <figcaption><span class="saq-figno">Fig. 1</span> SAQ on my own antenna, 24 December 2026, just before 08:00 UTC. The dotted line is the Morse code. The straight lines are local interference, the wide band at 16.4 kHz is the Norwegian station JXN. Time runs upwards. Screenshot: ON3VZ.</figcaption>
</figure>

<div class="saq-box saq-why">
  <p class="saq-box-label">New to SAQ?</p>
  <p>This article is about my reception. What SAQ is, how the 1924 alternator works, why it needs a loop and how that loop is built, is all in my earlier guide: <a href="/2026/11/15/saq-grimeton-listening-to-1924-on-17-2-khz/">SAQ Grimeton: Listening to a 1924 Machine on 17.2 kHz with ON5JK's Loop</a> (English and Dutch).</p>
</div>

<nav class="saq-toc">
  <strong>Contents</strong>
  <ol>
    <li><a href="#result">The result</a></li>
    <li><a href="#roof">The loop on the roof</a></li>
    <li><a href="#chain">From roof to laptop</a></li>
    <li><a href="#settings">The settings that worked</a></li>
    <li><a href="#test">Testing before the day</a></li>
    <li><a href="#morning">Christmas Eve, minute by minute</a></li>
    <li><a href="#hear">From seeing to hearing</a></li>
    <li><a href="#yourself">Do it yourself</a></li>
  </ol>
</nav>

<h2 id="result">1. The result</h2>
<div class="saq-tablewrap">
<table>
  <thead><tr><th>Item</th><th>My reception</th></tr></thead>
  <tbody>
    <tr><td>Station</td><td>SAQ, Grimeton, Sweden, 17.2 kHz CW</td></tr>
    <tr><td>Date</td><td>Thursday 24 December 2026</td></tr>
    <tr><td>First seen</td><td>07:56 UTC</td></tr>
    <tr><td>Christmas telegram</td><td>from 08:00 UTC</td></tr>
    <tr><td>Report</td><td>RST 449, with a narrow filter</td></tr>
    <tr><td>Location</td><td>Hoboken, Antwerp, Belgium, JO21EE</td></tr>
    <tr><td>Antenna</td><td>tuned loop, 107 cm from tip to tip, 25 turns, with amplifier, built by ON5JK</td></tr>
    <tr><td>Receiver</td><td>USB sound card and laptop with Spectrum Lab, no radio</td></tr>
  </tbody>
</table>
</div>
<p>RST 449 means: readable with little difficulty, a fair signal, and a clean tone. It was not a loud signal. But it was mine.</p>

<h2 id="roof">2. The loop on the roof</h2>
<figure class="saq-fig saq-narrow">
  <img src="/assets/images/saq/saq-loop-roof-dusk.jpg" alt="ON5JK's wooden square loop antenna on a flat roof at dusk, standing in a steel tube on a granite parasol base" loading="lazy">
  <figcaption><span class="saq-figno">Fig. 2</span> Eddy's loop on my flat roof. A granite parasol base with a steel tube holds it, so it needs no drilling and it can still be turned. On this photo of 23 December it still points in the wrong direction. Photo: ON3VZ.</figcaption>
</figure>
<p>The loop stands in the steel tube of a granite parasol base. That gives three things at once: weight, a tube of the right kind, and the freedom to turn the antenna by hand.</p>
<ul>
  <li><strong>Direction:</strong> a loop hears best along its edge, not through its open face. From Hoboken, Grimeton lies at about 35 degrees. So the horizontal slats of the frame point to 35 degrees, which is about 32 degrees on a magnetic compass here.</li>
  <li><strong>Compass:</strong> hold it in line with the horizontal slats, at least a metre away from the steel tube. Metal pulls the needle.</li>
  <li><strong>Mark it:</strong> once it is right, draw a line across the tube and the base. After a windy night you see at once whether it has moved.</li>
  <li><strong>It matters:</strong> 20 degrees off costs only about 6 percent of the voltage. A quarter turn off costs almost everything, and that happened to me, in spite of the compass. So check the direction on your screen too, with the naval stations of chapter 5.</li>
</ul>
<p>It is a normal city roof, with a chimney, my VHF antenna, solar panels and an air conditioning unit. Far from ideal for 17.2 kHz, and still it worked.</p>

<h2 id="chain">3. From roof to laptop</h2>
<figure class="saq-fig">
  <img src="/assets/images/saq/saq-chain-2026-en.svg" alt="Diagram of the receive chain from the loop and amplifier on the roof, through coax and a bias-T, to the USB sound card and laptop" loading="lazy">
  <figcaption><span class="saq-figno">Fig. 3</span> The complete receive chain. Only the loop and its amplifier are outdoors. Drawing: ON3VZ.</figcaption>
</figure>
<p>There is no radio in this chain. A sound card that samples 48,000 times per second can handle signals up to about 24 kHz, and 17.2 kHz fits in that range. The sound card is the receiver.</p>
<ol>
  <li><strong>Loop and amplifier</strong> on the roof.</li>
  <li><strong>20 metres of RG-58</strong> with BNC plugs, down to the shack.</li>
  <li><strong>The blue box</strong>, indoors. It sends the supply voltage up the same coax and passes the signal on to the laptop. This is called a bias-T.</li>
  <li><strong>The copper tube</strong>, with an old microphone transformer inside (600 ohm to about 10 kilohm). The low side faces the antenna, the high side the sound card, so the signal voltage goes up.</li>
  <li><strong>USB sound card</strong>, microphone input, and the laptop.</li>
</ol>
<figure class="saq-fig">
  <div class="saq-gallery">
    <div><a href="/assets/images/saq/saq-chain-photo-1-mast.jpg"><img src="/assets/images/saq/saq-chain-photo-1-mast.jpg" alt="Tuning box and amplifier box on the wooden mast" loading="lazy"></a><p class="saq-cellcap"><b>1</b>Tuning box and amplifier on the mast</p></div>
    <div><a href="/assets/images/saq/saq-chain-photo-2-blue-bnc.jpg"><img src="/assets/images/saq/saq-chain-photo-2-blue-bnc.jpg" alt="Blue box with BNC socket" loading="lazy"></a><p class="saq-cellcap"><b>2</b>Blue box: coax from the roof</p></div>
    <div><a href="/assets/images/saq/saq-chain-photo-3-blue-dc.jpg"><img src="/assets/images/saq/saq-chain-photo-3-blue-dc.jpg" alt="Blue box with DC socket and fixed cable" loading="lazy"></a><p class="saq-cellcap"><b>3</b>Other side: supply in, signal out</p></div>
    <div><a href="/assets/images/saq/saq-chain-photo-4-tube.jpg"><img src="/assets/images/saq/saq-chain-photo-4-tube.jpg" alt="Copper tube with audio adapter" loading="lazy"></a><p class="saq-cellcap"><b>4</b>Copper tube with audio adapter</p></div>
    <div><a href="/assets/images/saq/saq-chain-photo-5-cable.jpg"><img src="/assets/images/saq/saq-chain-photo-5-cable.jpg" alt="Audio cable with two RCA plugs and an orange jack plug" loading="lazy"></a><p class="saq-cellcap"><b>5</b>Audio cable to the sound card</p></div>
    <div><a href="/assets/images/saq/saq-chain-photo-6-adapter.jpg"><img src="/assets/images/saq/saq-chain-photo-6-adapter.jpg" alt="Blue box with its power adapter" loading="lazy"></a><p class="saq-cellcap"><b>6</b>The 15 V adapter</p></div>
  </div>
  <figcaption><span class="saq-figno">Fig. 4</span> The real parts, in the order of the signal. Click a photo to enlarge it. Photos: ON3VZ.</figcaption>
</figure>
<div class="saq-box saq-check">
  <p class="saq-box-label">Measure before you connect</p>
  <p>I did not want 15 volts in my sound card, so I measured first. Set the multimeter to DC, 20 V range. Plug in only the adapter and the blue box. Hold the red probe on the centre pin and the black probe on the outer ring.</p>
  <ul>
    <li><strong>Antenna socket:</strong> 14.7 V. That is the supply for the amplifier (my adapter is 15 V).</li>
    <li><strong>Cable to the laptop:</strong> 1.2 mV, so practically zero. Safe for the sound card.</li>
  </ul>
  <p>Then connect in this order: coax, cables, adapter, wait ten seconds, and plug into the sound card last. A short switch-on pulse then never reaches it.</p>
</div>

<h2 id="settings">4. The settings that worked</h2>
<figure class="saq-fig">
  <img src="/assets/images/saq/saq-laptop-usb-card.jpg" alt="Laptop with Spectrum Lab on screen and the USB sound card plugged in on the right" loading="lazy">
  <figcaption><span class="saq-figno">Fig. 5</span> The complete "receiver": a laptop, free software and a small USB sound card, on the right. This was the very first start, before any setting was right. Photo: ON3VZ.</figcaption>
</figure>
<h3>Windows</h3>
<ol>
  <li>Press Windows + R, type <code>mmsys.cpl</code> and press Enter.</li>
  <li>Open the tab Recording and double click the microphone of the USB sound card.</li>
  <li>Levels: <strong>100</strong>.</li>
  <li>Advanced: <strong>1 channel, 16 bit, 48000 Hz</strong>, and switch the audio enhancements <strong>off</strong>. They are made for voices and may suppress a weak steady tone.</li>
</ol>
<h3>Spectrum Lab</h3>
<figure class="saq-fig saq-narrow">
  <img src="/assets/images/saq/saq-speclab-audio-io.png" alt="Audio I/O tab in Spectrum Lab with USB microphone as input, 48000 as sample rate and speakers as output" loading="lazy">
  <figcaption><span class="saq-figno">Fig. 6</span> The Audio I/O tab: USB microphone in, 48000, speakers out. Screenshot: ON3VZ.</figcaption>
</figure>
<ol>
  <li>Options, tab <strong>Audio I/O</strong>. Input: the USB sound card. Sample rate: <strong>48000</strong>. Output: your speakers. Click Apply.</li>
  <li>Load the ready made SAQ profile: Quick Settings, <strong>Load &amp; Create user-def'd entries</strong>, or via the File menu. The file is <strong>SaqRcvr1.usr</strong> in the folder <code>configurations</code>.</li>
  <li>Check Audio I/O again afterwards. A profile can change it.</li>
  <li>Drag the <strong>red marker</strong> on the frequency scale to SAQ. The profile turns 17.2 kHz into a tone of about 650 Hz.</li>
  <li>Color Palette, slider <strong>B</strong>: move it until the background is dark blue. A weak line then stands out.</li>
  <li>Save everything under your own name. Mine is called SAQ-GELUID.</li>
</ol>
<div class="saq-box saq-warn">
  <p class="saq-box-label">Two small traps</p>
  <p><strong>Black screen?</strong> Spectrum Lab starts with 0 to 5 kHz on screen, where this loop hears almost nothing. Look around 17 kHz first.</p>
  <p><strong>Type 8000, not 8.</strong> In the field <code>sp</code> (span) a plain 8 was read as 8 Hz. With <code>sp</code> 8000 and <code>fc</code> 17200 you see 13.2 to 21.2 kHz.</p>
</div>

<h2 id="test">5. Testing before the day</h2>
<p>SAQ is on the air only a few times a year, so you cannot use it for testing. Luckily there are neighbours that transmit almost all the time: naval stations that send messages to submarines on VLF. If you see them, your whole chain works.</p>
<figure class="saq-fig">
  <img src="/assets/images/saq/saq-2026-12-23-vlf-test.jpg" alt="Waterfall from 13 to 21 kHz on the evening of 23 December with wide bands at 19.6 and 20.9 kHz" loading="lazy">
  <figcaption><span class="saq-figno">Fig. 7</span> The evening before, 17:21 UTC. The wide bands at 19.6 kHz (GBZ, United Kingdom) and 20.9 kHz (FTA, France) proved that everything worked. The thin lines, 100 Hz apart, are interference. Screenshot: ON3VZ.</figcaption>
</figure>
<table>
  <thead><tr><th>Frequency</th><th>Station</th><th>Country</th></tr></thead>
  <tbody>
    <tr><td>16.4 kHz</td><td>JXN</td><td>Norway</td></tr>
    <tr><td>19.6 kHz</td><td>GBZ</td><td>United Kingdom</td></tr>
    <tr><td>20.9 kHz</td><td>FTA</td><td>France</td></tr>
    <tr><td>21.75 kHz</td><td>HWU</td><td>France</td></tr>
  </tbody>
</table>
<p>My first problem that evening was not a big one but a small one: a loose plug. The picture came and went when I touched an adapter between two audio cables. So before you doubt the antenna, wiggle the little plugs, push them in firmly and fix them with tape.</p>

<h2 id="morning">6. Christmas Eve, minute by minute</h2>
<p>I followed the live stream from Grimeton next to my own screen. The times of the start up are as I noted them from the stream. All times are UTC, Belgian time is one hour later.</p>
<table>
  <thead><tr><th>UTC</th><th>What happened</th></tr></thead>
  <tbody>
    <tr><td>07:34</td><td>Water valves open, the pump runs</td></tr>
    <tr><td>07:36</td><td>The main motor is started</td></tr>
    <tr><td>07:42</td><td>Cooling</td></tr>
    <tr><td>07:43</td><td>The antenna is connected</td></tr>
    <tr><td>07:45</td><td>SAQ starts sending <code>VVV DE SAQ</code></td></tr>
    <tr><td>07:46</td><td>Nothing on my own screen yet</td></tr>
    <tr><td>07:50</td><td>SAQ is visible on the WebSDR of Twente, but not on my screen</td></tr>
    <tr><td>07:51 to 07:55</td><td>I turn the loop a quarter turn</td></tr>
    <tr><td><strong>07:56</strong></td><td><strong>SAQ on my own screen</strong></td></tr>
    <tr><td>07:57</td><td>Marker placed exactly on the signal</td></tr>
    <tr><td><strong>08:00</strong></td><td><strong>The Christmas telegram begins</strong></td></tr>
    <tr><td>08:05</td><td>The signature of the telegram</td></tr>
  </tbody>
</table>
<h3>Meanwhile in Grimeton</h3>
<p>What makes SAQ special is what you do not see on a waterfall: a hall full of iron, copper and oil that has to be woken up by hand.</p>
<figure class="saq-fig">
  <div class="saq-grid2">
    <div><a href="/assets/images/saq/grimeton-live-2026-panel.jpg"><img src="/assets/images/saq/grimeton-live-2026-panel.jpg" alt="Control panel with round meters and a red digital counter" loading="lazy"></a><p class="saq-cellcap"><b>a</b>The control panel, with a modern counter on top</p></div>
    <div><a href="/assets/images/saq/grimeton-live-2026-machine.jpg"><img src="/assets/images/saq/grimeton-live-2026-machine.jpg" alt="The transmitter set with its shafts" loading="lazy"></a><p class="saq-cellcap"><b>b</b>The transmitter set</p></div>
    <div><a href="/assets/images/saq/grimeton-live-2026-water.jpg"><img src="/assets/images/saq/grimeton-live-2026-water.jpg" alt="Water flowing from a row of pipes" loading="lazy"></a><p class="saq-cellcap"><b>c</b>Water is flowing</p></div>
    <div><a href="/assets/images/saq/grimeton-live-2026-ammeter.jpg"><img src="/assets/images/saq/grimeton-live-2026-ammeter.jpg" alt="Thomson ammeter by General Electric" loading="lazy"></a><p class="saq-cellcap"><b>d</b>Thomson ammeter, General Electric, Schenectady</p></div>
    <div><a href="/assets/images/saq/grimeton-live-2026-levers.jpg"><img src="/assets/images/saq/grimeton-live-2026-levers.jpg" alt="Switchboard with levers and copper contacts" loading="lazy"></a><p class="saq-cellcap"><b>e</b>Levers and copper switches</p></div>
    <div><a href="/assets/images/saq/grimeton-live-2026-pump.jpg"><img src="/assets/images/saq/grimeton-live-2026-pump.jpg" alt="Black ribbed machine with its motor" loading="lazy"></a><p class="saq-cellcap"><b>f</b>One of the auxiliary machines</p></div>
  </div>
  <figcaption><span class="saq-figno">Fig. 8</span> Stills from the live stream of 24 December 2026, cropped and brightened. Images: Alexander Grimeton Friendship Association.</figcaption>
</figure>
<h3>And on my side</h3>
<p>At first I saw nothing. On the WebSDR of the University of Twente, a receiver you use over the internet, SAQ was there, so the transmitter was working. JXN from Norway was strong there too, but missing on my screen, while GBZ from the United Kingdom was strong on mine. My loop was about a quarter turn off.</p>
<p>I turned it, and at 07:56 UTC there was a thin dotted line, right next to a line of interference. JXN was there too, and GBZ was gone. Interference runs on, but this line was interrupted: that was Morse code.</p>
<figure class="saq-fig saq-narrow">
  <img src="/assets/images/saq/saq-2026-12-24-before-after-turning.jpg" alt="Two waterfalls: at 07:46 UTC GBZ is visible but SAQ and JXN are not, at 07:56 UTC SAQ and JXN are visible and GBZ is gone" loading="lazy">
  <figcaption><span class="saq-figno">Fig. 9</span> My screen before and after turning the loop, 24 December 2026. The dotted line at the arrow is SAQ. The straight lines are interference, including the one right next to SAQ. Screenshots: ON3VZ.</figcaption>
</figure>
<figure class="saq-fig">
  <img src="/assets/images/saq/saq-2026-12-24-0757-waterfall.jpg" alt="Full Spectrum Lab screen at 07:57 UTC with the red marker on SAQ and the bands of JXN, FTA and HWU" loading="lazy">
  <figcaption><span class="saq-figno">Fig. 10</span> 07:57 UTC. The clock on the waterfall shows Belgian time, one hour later. The red marker sits on SAQ. JXN, FTA and HWU are there as well. The narrow part on the right shows the audio after the filter. Screenshot: ON3VZ.</figcaption>
</figure>

<h2 id="hear">7. From seeing to hearing</h2>
<p>I saw SAQ before I could really hear it. On the screen the dotted line was clear, but the first VVV was hard to make out: I heard "something", and mostly noise. The filter of the profile let through about 300 Hz, and that is a lot of noise for one thin tone.</p>
<div class="saq-box saq-steps">
  <p class="saq-box-label">What made the difference: a narrow filter</p>
  <ol>
    <li>Look at the small frequency scale on the right, above the audio waterfall.</li>
    <li>Drag the <strong>dark blue marker</strong> to the left.</li>
    <li>The bright band becomes narrower, in my case about 100 Hz wide, and the noise drops.</li>
    <li>Keep the tone in the middle of the band. If you lose it, move the red marker a little.</li>
  </ol>
</div>
<figure class="saq-fig">
  <img src="/assets/images/saq/saq-2026-12-24-0800-narrow-filter.jpg" alt="Spectrum Lab at 08:00 UTC with a narrow audio filter around 650 Hz while the Christmas telegram is being sent" loading="lazy">
  <figcaption><span class="saq-figno">Fig. 11</span> 08:00 UTC, the telegram has started. Compare the narrow bright band on the right with Fig. 10. With this filter I could hear the Morse. Screenshot: ON3VZ.</figcaption>
</figure>
<p>And then there it was: a soft tone, going on and off, in the calm rhythm of a hand on a key. Not a big signal. Just someone in Sweden, a machine of more than a hundred years old, and a wooden frame with 25 turns of wire on my roof.</p>

<h2 id="yourself">8. Do it yourself</h2>
<div class="saq-box saq-check">
  <p class="saq-box-label">Checklist</p>
  <ul>
    <li>Tuned loop, edge towards Grimeton, as far as possible from solar inverters and power supplies.</li>
    <li>Voltages measured before the sound card is connected.</li>
    <li>Sound card at 48000 Hz, enhancements off.</li>
    <li>Spectrum Lab with the SAQ profile, saved under your own name.</li>
    <li>A naval station visible the evening before. In Belgium: if you see GBZ but not JXN, look at the WebSDR of Twente. If JXN is there, your loop probably points the wrong way.</li>
    <li>Everything ready half an hour early. Then: first see, then narrow the filter, then hear.</li>
    <li>Send your report, also if you heard nothing.</li>
  </ul>
</div>
<p>Useful links:</p>
<ul>
  <li><a href="https://alexander.n.se/en/">Alexander Grimeton Friendship Association</a>: announcements, the report form and the e-QSL</li>
  <li><a href="https://www.youtube.com/channel/UC-83S-l9JKD1iuhsXx3XQ3g">Their YouTube channel</a> with the live streams</li>
  <li><a href="https://www.qsl.net/dl4yhf/spectra1.html">Spectrum Lab</a> by Wolfgang Buescher, DL4YHF</li>
  <li><a href="/qsl-wall/">My QSL wall</a>, with the e-QSL from SAQ</li>
  <li><a href="/2026/11/15/saq-grimeton-listening-to-1924-on-17-2-khz/">My complete SAQ guide</a>, with the build plan of the loop</li>
</ul>

<figure class="saq-fig">
  <a href="/qsl-wall/"><img src="/assets/images/qsl/saq-2026-12-24.jpg" alt="e-QSL from SAQ to ON3VZ confirming reception on 17.2 kHz on 24 December 2026" loading="lazy"></a>
  <figcaption><span class="saq-figno">Fig. 12</span> The confirmation arrived: my e-QSL from SAQ, with the text of the Christmas telegram. It also hangs on <a href="/qsl-wall/">my QSL wall</a>. Card: Alexander Grimeton Friendship Association.</figcaption>
</figure>

<p>Eddy, thank you. Your antenna is on the air again, or better: it is listening again. And thank you to the volunteers in Grimeton, who got up early on Christmas Eve to start a machine that by all logic should have been silent for decades.</p>
<p class="saq-sign">73 de ON3VZ</p>

</div>
