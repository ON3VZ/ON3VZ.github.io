---
layout: post
title: "SAQ Grimeton: Listening to a 1924 Machine on 17.2 kHz with ON5JK's Loop"
tags: ['SAQ', 'Grimeton', 'VLF', '17.2 kHz', 'Alexanderson alternator', 'Loop antenna', 'Spectrum Lab', 'SAQrx', 'CW', 'Heritage', 'ON5JK', 'Beginners']
excerpt: "Eddy ON5JK passed on his VLF loop. A complete beginner's guide to SAQ Grimeton: the history, how the 1924 Alexanderson alternator makes 17.2 kHz and how 200 kW is keyed, the start up ritual, how a tuned magnetic loop works and how to aim it from JO21EE, sound card software, reading the Morse by ear, the reception report and e-QSL, and when to listen. With a Dutch version, a Dutch PDF and a technical addendum: the build plan, the wiring of my receive chain with photos, and how to tune and aim at home."
description: "Listening to SAQ Grimeton on 17.2 kHz with a VLF loop: the 1924 Alexanderson alternator, how a tuned magnetic loop works, aiming it, and decoding the CW."
keywords: "SAQ, Grimeton, VLF, 17.2 kHz, Alexanderson alternator, loop antenna, magnetic loop, Spectrum Lab, SAQrx, CW, radio heritage"
---
<!-- SAQ 2026-11-15: new post. Revert by deleting this file, the folder assets/images/saq/ and assets/files/ON3VZ-SAQ-Grimeton-NL.pdf -->
<style>
/* SAQ 2026-11-15: post styles in the spirit of Eddy's CQ-QSO article. Revert by deleting this post */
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
@media (max-width: 640px) { .saq-pair { grid-template-columns: 1fr; } .saq-toc ol { columns: 1; } .saq-gallery { grid-template-columns: 1fr 1fr; } .saq-addendum { padding: 0 1rem 1rem; } .saq-addendum-head { margin: 0 -1rem 1.4rem; } .saq-mast-1 { font-size: 2rem; } .saq-mast-2 { font-size: 1.25rem; } }
</style>
<div class="saq-article" lang="en">
<div class="saq-langbar" role="group" aria-label="Language">
  <button type="button" data-saq-lang="en" aria-pressed="true">English</button>
  <button type="button" data-saq-lang="nl" aria-pressed="false">Nederlands</button>
  <a href="/assets/files/ON3VZ-SAQ-Grimeton-NL.pdf" download>Download PDF (Nederlands)</a>
  <a href="/assets/files/ON3VZ-SAQ-Loop-Build-Plan-EN.pdf" download>Build plan (EN, PDF)</a>
  <a href="/assets/files/ON3VZ-SAQ-Loop-Build-Plan-NL.pdf" download>Bouwplan (NL, pdf)</a>
</div>
<section class="saq-lang" data-lang="en" lang="en">
<div class="saq-masthead">
  <p class="saq-mast-1">SAQ</p>
  <p class="saq-mast-2">The wondrous world of yesteryear, passed on <span class="saq-by">By ON3VZ Kristof Cornelis</span></p>
</div>

<p class="saq-intro">In November 2026 Eddy, ON5JK, sent a message to all members of our UBA section WLD. For many years he had faithfully listened to the two regular transmissions a year of SAQ, a radio station in Sweden that still sends Morse code with a machine from 1924, on 17.2 kHz. He had built two loop antennas for it, one of them described in CQ-QSO in 2010. Because he is moving, he was looking for someone who would keep listening. Otherwise the antennas would go to the container park. I offered to adopt the first one and to try to carry on the tradition. This article is my attempt to pass on everything that comes with it: the machine, the antenna, the software, and the craft of reading Morse by ear.</p>

<!-- SAQ-RECEIVED 2026-12-24: link to the reception report. Revert: remove this box -->
<div class="saq-box saq-check">
  <p class="saq-box-label">Update, 24 December 2026</p>
  <p>It worked! I received SAQ on Christmas Eve with this loop. Read how: <a href="/2026/12/24/saq-grimeton-received-christmas-eve-17-2-khz/">SAQ Received: Hearing the 1924 Transmitter on Christmas Eve</a>.</p>
</div>

<div class="saq-box saq-why">
  <p class="saq-box-label">Why this article</p>
  <p>Some knowledge lives in people, not in books. How you start a 100 year old transmitter, how you wind a loop for a frequency your radio cannot even tune, how you hear a "V" in the noise. Eddy kept that knowledge alive for years. The volunteers in Grimeton keep the machine alive. Writing it down, step by step and without assuming any prior knowledge, is my small part in making sure it is not lost.</p>
</div>

<nav class="saq-toc">
  <strong>Contents</strong>
  <ol>
    <li><a href="#en-what">What is SAQ, in one minute</a></li>
    <li><a href="#en-history">A short history, 1924 to today</a></li>
    <li><a href="#en-machine">How the machine makes 17.2 kHz</a></li>
    <li><a href="#en-keying">How you key 200 kW with a Morse key</a></li>
    <li><a href="#en-grimeton-antenna">The antenna of Grimeton</a></li>
    <li><a href="#en-ritual">Starting a 100 year old transmitter</a></li>
    <li><a href="#en-loop">Why a small loop can hear 17.2 kHz</a></li>
    <li><a href="#en-build">ON5JK's loop: how it is built</a></li>
    <li><a href="#en-aim">Placing and aiming the loop from JO21EE</a></li>
    <li><a href="#en-pc">From antenna to PC</a></li>
    <li><a href="#en-software">Software: Spectrum Lab, SAQrx, Audacity, WebSDR</a></li>
    <li><a href="#en-cw">No Morse needed to start, but the art is your ear</a></li>
    <li><a href="#en-report">Sending a reception report and getting the e-QSL</a></li>
    <li><a href="#en-when">When can you listen?</a></li>
    <li><a href="#en-checklist">Checklist for transmission day</a></li>
    <li><a href="#en-sources">Sources and image credits</a></li>
  </ol>
  <p class="saq-toc-add"><strong>Addendum:</strong> <a href="#en-addendum">Technical file with the build plan, the wiring of my receive chain, tuning and aiming</a></p>
</nav>

<h2 id="en-what">1. What is SAQ, in one minute</h2>
<ul>
  <li><strong>SAQ</strong> is the call sign of the transmitter at <strong>Grimeton Radio Station</strong>, near Varberg on the west coast of Sweden.</li>
  <li>It transmits on <strong>17.2 kHz</strong>. That is VLF (very low frequency), far below the AM broadcast band. The wavelength is about <strong>17.4 km</strong>.</li>
  <li>The transmitter is not electronic. It is an <strong>Alexanderson alternator</strong>: a huge rotating machine that generates the radio frequency mechanically. It is the only one in the world that still works.</li>
  <li>It can only send <strong>Morse code (CW)</strong>, keyed by hand by a telegraphist.</li>
  <li>The station is a <strong>UNESCO World Heritage site</strong> since 2004 and is kept running by volunteers of the Alexander Grimeton Friendship Association.</li>
  <li>It goes on air only a few times a year, mainly on <strong>Alexanderson Day</strong> (a Sunday around 2 July) and on <strong>Christmas Eve</strong> in the morning.</li>
  <li>Anyone can listen. In Belgium you can receive it with a simple loop antenna and the sound card of a PC. Listeners send a reception report and receive an e-QSL.</li>
</ul>

<div class="saq-box saq-mean">
  <p class="saq-box-label">Alternator, not dynamo</p>
  <p>You will sometimes read "dynamo" in announcements. A dynamo makes direct current. The machine in Grimeton makes alternating current at 17,200 cycles per second. That is why the correct word is alternator.</p>
</div>

<h2 id="en-history">2. A short history, 1924 to today</h2>
<p>After the First World War, telegraph traffic between Europe and America was in high demand and the cables could not cope. Sweden wanted its own wireless link. The site at Grimeton was chosen for its open landscape towards the sea. The station was built from 1922 to 1924 with <strong>two</strong> Alexanderson alternators of 200 kW each, so one could be serviced while the other kept working.</p>
<ul>
  <li><strong>1 December 1924:</strong> commercial service starts. Messages go across the Atlantic to the receiving station at Riverhead on Long Island, New York. Replies come back from Rocky Point.</li>
  <li><strong>2 July 1925:</strong> official inauguration by the Swedish king, with Ernst Alexanderson himself present. The first official message went to US President Calvin Coolidge, who replied.</li>
  <li>The station was not operated from Grimeton itself. Messages were punched on paper tape in a so called America room in Gothenburg and sent to Grimeton over a telephone line.</li>
  <li>A telegram was expensive: one Swedish krona per word, roughly an hour's wage. People used it for weddings, deaths and business, not for chat.</li>
  <li>The technology was already outdated when it was installed: valve (tube) transmitters and short wave took over. From 1938 short wave was tested, and around 1945 it carried almost all traffic.</li>
  <li>During the Second World War, Grimeton was Sweden's only telecom link with the rest of the world.</li>
  <li>The Swedish Navy used SAQ to reach submerged submarines, because VLF penetrates into the top layer of seawater. That use continued until the mid 1990s and saved the station from demolition.</li>
  <li>In 1960 one of the two alternators was removed to make room for short wave transmitters. Many of its parts were kept as spares.</li>
  <li><strong>1996:</strong> the station becomes a protected monument and the Alexander Grimeton Friendship Association is founded by former staff and enthusiasts. <strong>2004:</strong> UNESCO World Heritage.</li>
  <li><strong>2024:</strong> one hundred years, celebrated on Alexanderson Day (30 June 2024) and with a special transmission on 1 December 2024.</li>
</ul>
<p>Grimeton is the last survivor of a network of large transatlantic long wave stations with Alexanderson alternators. It is also listed as an IEEE Milestone. A nice detail: on Christmas Eve 1906 an early Alexanderson alternator was used by Reginald Fessenden for an experimental broadcast with Christmas music.</p>

<figure class="saq-fig">
  <img src="/assets/images/saq/grimeton-main-building.jpg" alt="The main building of Grimeton Radio Station" loading="lazy">
  <figcaption>The main building of Grimeton Radio Station, with a log periodic antenna from the 1960s behind it. Photo: Wikimedia Commons.</figcaption>
</figure>

<h2 id="en-machine">3. How the machine makes 17.2 kHz</h2>
<p>The transmitter consists of three parts on one steel base, together about 50 tonnes:</p>
<ol>
  <li>An <strong>induction motor of 500 hp</strong> (about 370 kW) that turns at 711.3 revolutions per minute. It has a rare two phase winding: in the north east of the USA, two phase power was common at the time. The three phase grid is converted to two phase.</li>
  <li>A <strong>gearbox</strong> that speeds this up about three times, to <strong>2115 revolutions per minute</strong>.</li>
  <li>The <strong>alternator</strong> itself: the radio frequency generator.</li>
</ol>

<figure class="saq-fig">
  <img src="/assets/images/saq/grimeton-alternator-motor-tschuch.jpg" alt="The transmitter set at Grimeton: alternator, gearbox and drive motor on one base" loading="lazy">
  <figcaption>The complete set on its steel base: alternator, gearbox and drive motor. Photo: Gunther Tschuch, Wikimedia Commons, <a href="https://creativecommons.org/licenses/by/2.5/">CC BY 2.5</a>.</figcaption>
</figure>


<figure class="saq-fig">
  <img src="/assets/images/saq/saq-alternator-principle-en.svg" alt="Simplified principle of the Alexanderson alternator: tooth under the pole gives strong flux, slot gives weak flux" loading="lazy">
  <figcaption><span class="saq-figno">Fig. 1</span> The principle, simplified. A fixed coil fed with direct current makes a magnetic field. When an iron tooth of the rotor passes under the pole, the field is strong. When a slot passes, the field is weak. That rising and falling field induces an alternating voltage in the output coils. Drawing: ON3VZ.</figcaption>
</figure>

<p>The heart of the alternator is a <strong>steel disc of 1.6 m diameter</strong>, about 7.5 cm thick at the rim, with <strong>488 slots</strong> milled into its edge. The disc has <strong>no winding at all</strong>, so there are no sliding contacts that could wear or spark at high speed. The slots are filled with brass (not magnetic) to reduce air friction. The gap between disc and stator is only about 1 mm.</p>
<p>The magnetic field comes from a <strong>fixed field coil fed with direct current</strong>. On both sides of the disc sit the stator cores with <strong>64 armature windings</strong>, each delivering about 100 V and 30 A. Every time an iron tooth and then a brass filled slot pass a winding, the magnetic field through that winding swings from strong to weak and back. One tooth passing gives one full cycle of alternating voltage. The frequency is therefore simply the number of teeth times the revolutions per second:</p>
<p class="saq-formula">488 teeth x 2115 rpm / 60 = <strong>17,202 Hz</strong></p>
<p>That is how a motor, a gearbox and a disc produce a radio signal. The speed must be kept very constant, because any change in rpm is directly a change in frequency. The licence allows 17.2 kHz plus or minus 50 Hz. In practice the operators stay within a few hertz.</p>
<p>The speed is controlled with <strong>liquid resistors</strong>: large tanks of water with sodium carbonate, with electrodes in the rotor circuit of the motor. Raise the liquid level and the resistance drops. An automatic speed regulator senses the frequency and corrects it.</p>

<figure class="saq-fig saq-narrow">
  <img src="/assets/images/saq/grimeton-alternator-lindqvist.jpg" alt="The Alexanderson alternator in the transmitter hall at Grimeton" loading="lazy">
  <figcaption>The Alexanderson alternator in the transmitter hall at Grimeton. Photo: Hans Lindqvist, Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.</figcaption>
</figure>

<figure class="saq-fig">
  <img src="/assets/images/saq/saq-transmitter-chain-en.svg" alt="SAQ transmitter chain from mains supply to tuned antenna, with the Morse key acting on motor, transformers and antenna" loading="lazy">
  <figcaption><span class="saq-figno">Fig. 2</span> The complete chain. Grey is power and drive, orange the radio frequency path, green the keying. The Morse key acts in three places at once. Drawing: ON3VZ.</figcaption>
</figure>

<p>The 64 small voltages are added up in <strong>two summing transformers</strong>. Each has 32 primary windings and one secondary winding of about 2000 V. Both secondaries feed the antenna. The maximum power is 200 kW. Today the station normally runs at about 60 to 80 kW to spare the old machine.</p>

<h2 id="en-keying">4. How you key 200 kW with a Morse key</h2>
<p>You cannot switch 200 kW on and off with a contact: it would arc and burn. The engineers of 1924 found an elegant solution without any moving parts in the radio frequency path. I first found several contradicting explanations online. The one below is how the operators themselves explain it during their livestreams.</p>
<ul>
  <li>The Morse key operates a small relay of about 1 watt. That relay drives a larger contactor, which drives a larger one, and so on up to three big contactors.</li>
  <li>Each summing transformer has a <strong>third winding</strong> between the primary and the secondary. With the <strong>key up</strong> (no signal), this winding receives <strong>250 V direct current</strong>. That saturates the iron and blocks about 90 percent of the energy.</li>
  <li>At the antenna sit two <strong>transductors</strong>: iron cores with a direct current winding that act as adjustable coils in the antenna tuning. With the key up they push the antenna off resonance, so the remaining 10 percent hardly gets out. A sensitive receiver nearby still hears a weak carrier.</li>
  <li>With the <strong>key down</strong>, the direct current is blocked: the transformers pass everything and the antenna is in resonance. Full power.</li>
  <li>With the key down the machine is loaded more heavily and would slow down a little, which would lower the frequency. That is why the key also switches a <strong>compensation resistor</strong> in the motor circuit, to keep the speed and therefore the frequency constant.</li>
</ul>
<div class="saq-box saq-mean">
  <p class="saq-box-label">A myth explained</p>
  <p>You may read that "the key changes the motor speed, so the frequency moves out of the antenna's band". That is not how it works. The key does act on the motor, but to keep the frequency <em>constant</em>, not to shift it. The actual keying happens in the transformers and the antenna tuning.</p>
</div>
<p>The antenna is extremely narrow band. It needs tens of milliseconds to build up and to die out. That is why SAQ can only send Morse, never speech. A badly tuned machine even sounds like a chirp instead of a clean beep.</p>

<h2 id="en-grimeton-antenna">5. The antenna of Grimeton</h2>
<p>At 17.2 kHz a quarter wave antenna would be more than 4 km high. That is impossible, so Alexanderson designed a <strong>multiple tuned antenna</strong>:</p>
<ul>
  <li><strong>Six steel towers of 127 m</strong>, each with a 46 m cross arm. They were the highest structures in Sweden for decades.</li>
  <li>Between the towers run <strong>eight horizontal wires</strong> (originally twelve), about <strong>2.3 km</strong> from the first to the last tower.</li>
  <li>The horizontal wires mainly distribute the energy. The radiation comes from a <strong>vertical wire at each tower</strong>, with a large tuning coil at its base.</li>
  <li>Underground lies a <strong>ground network of about 200 km of copper wire</strong>. A good ground is essential.</li>
  <li>The antenna is fine tuned with a variometer (an adjustable coil) in the transmitter hall.</li>
</ul>
<p>The efficiency is low by modern standards but was a big step at the time: about 14 percent originally, against roughly 2 percent for the antennas of the day. Due to ageing it is now about 10 to 12 percent. So of about 80 kW, roughly 8 kW is actually radiated. According to the operators, with only one tower you would need 1.2 MW instead of 200 kW for the same signal in New York.</p>
<p>Rain changes the resonance of the antenna. That is why, before the message, a punched tape sends <strong>VVV DE SAQ</strong> for a while: to warm and dry the antenna and let the machine settle. The operators jokingly translate VVV as "hello".</p>


<figure class="saq-fig saq-tall">
  <img src="/assets/images/saq/grimeton-antenna-towers.jpg" alt="The 127 m antenna towers of Grimeton" loading="lazy">
  <figcaption>Two of the six 127 m towers, with the cross arms that carry the antenna wires. Photo: Wikimedia Commons (Grimetonmasterna.jpg), <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.</figcaption>
</figure>

<h2 id="en-ritual">6. Starting a 100 year old transmitter</h2>
<p>If you watch a livestream, you see the start up in real time. It takes about half an hour, and every step is done by hand, by ear and by feel. Based on four livestreams (2024 to 2026), the ritual goes like this:</p>
<ol class="saq-ritual">
  <li>Check all lubrication points.</li>
  <li>Switch on the high voltage remotely, after checking nobody is near the outdoor switchgear.</li>
  <li>Power the control panel. The alarm sounds: no oil pressure, no water pressure.</li>
  <li>Bleed the cooling water pump by listening until no air comes out, start it, and open the heavy valve some twenty turns until about 2 bar. Listen for cavitation.</li>
  <li>Check the water level in the liquid resistors and start their circulation pumps, with insulating gloves.</li>
  <li>Start the auxiliary oil pump. The alarm stops.</li>
  <li>Start the drive motor. The current first rises to about 140 to 150 A and then slowly drops to about 80 A.</li>
  <li>New alarm, "oil pressure too high": the internal pump in the gearbox has taken over. Switch off the auxiliary oil pump.</li>
  <li>Switch on the DC generators. The motor gets full voltage and speeds up.</li>
  <li>Raise the liquid level in the start and compensation resistors.</li>
  <li>Magnetise the alternator. The automatic speed control takes over, aiming for 17,200 Hz.</li>
  <li>Start the fan. It is very loud, but it cools the contactors so their contacts cannot weld together.</li>
  <li>A motor driven knife switch connects the alternator to the antenna.</li>
  <li>Test key and tune with the variometer and the compensation resistor.</li>
  <li>Run the punched tape "VVV DE SAQ" to dry the antenna.</li>
  <li>On the hour: the telegraphist sends the message by hand.</li>
</ol>
<p>After the transmission, the field and the motor are switched off. The disc of about one and a half tonnes keeps spinning for about nine minutes. Only when all shafts stand still is everything shut down. One operator summed it up well: if you change too many levers at once, you quickly lose your way.</p>

<div class="saq-box saq-why">
  <p class="saq-box-label">Knowledge passed on, in Grimeton too</p>
  <ul>
    <li>The association has about 700 members. Volunteers meet every third week to clean, fix oil and water leaks, replace lamps and take measurements, to understand the machine better.</li>
    <li>Every summer there is a two day course on the design and operation of the alternator. No prior knowledge required.</li>
    <li>The wiring diagram in the relay corridor is about three metres long.</li>
    <li>When a tape reader broke down, listeners from Germany and the Netherlands donated two new ones.</li>
    <li>In 2025 Grimeton even organised a scientific workshop, because some functions of the machine are still being studied with modern measurements.</li>
  </ul>
</div>

<h2 id="en-loop">7. Why a small loop can hear 17.2 kHz</h2>
<h3>How VLF travels</h3>
<p>At 17.2 kHz the wave is about 17.4 km long. Such long waves travel between the earth's surface and the lower layers of the ionosphere, as if in a giant waveguide. The signal follows the curve of the earth and is very stable. That is why SAQ, with only a few kW actually radiated, is heard all over Europe and sometimes as far away as Alaska and Tasmania. Hoboken lies about 840 km from Grimeton, so for us it is a relatively strong signal.</p>
<h3>Magnetic, not electric</h3>
<p>A radio wave has an electric part and a magnetic part. A loop that is tiny compared to the wavelength (1 metre against 17,400 metres) reacts mainly to the <strong>magnetic part</strong>. Eddy calls it magnetic reception. The principle is the same as in a transformer or a bicycle dynamo:</p>
<ul>
  <li>The magnetic field of the wave changes 17,200 times per second.</li>
  <li>When that changing field passes <strong>through</strong> the loop, it induces a small voltage in the wire (Faraday's law).</li>
  <li>The voltage grows with the <strong>number of turns</strong>, the <strong>area</strong> of the loop and the strength of the field. That is why ON5JK's loop has 25 turns instead of one.</li>
</ul>
<h3>Tuning: why the capacitor matters</h3>
<p>The coil of the loop (about 1.6 mH, measured by Eddy) and a capacitor (60 nF) form a <strong>resonant circuit</strong>. At its resonant frequency the circuit builds up the voltage far more than at other frequencies. That has two advantages:</p>
<ul>
  <li><strong>More signal</strong> at 17.2 kHz.</li>
  <li><strong>Less of everything else</strong>: Eddy measured that the response is 20 dB lower at 9.6 kHz and at 30 kHz (Fig. 8). Hum harmonics, other stations and much of the noise are suppressed before they reach the sound card.</li>
</ul>
<p>In Eddy's experience a tuned loop receives much better than a miniwhip or any random wire. In practice a magnetic loop is also often quieter near houses, because much local interference is mainly electric.</p>
<h3>Directional: a figure of eight</h3>
<p>The magnetic field of the wave lies horizontal and at right angles to the direction of travel. The loop picks up the most when that field passes straight through it. Translated into practice:</p>
<ul>
  <li><strong>Maximum</strong> when the transmitter lies <strong>in the plane of the loop</strong>. Standing behind the loop and looking towards Grimeton, you see the loop edge on, as a thin line.</li>
  <li><strong>Minimum (null)</strong> when the transmitter looks at the <strong>face</strong> of the loop.</li>
  <li>The pattern is a figure of eight: two broad maxima and two sharp nulls. Front and back are identical, so 35 degrees and 215 degrees give the same result.</li>
</ul>

<figure class="saq-fig">
  <img src="/assets/images/saq/saq-loop-aiming-en.svg" alt="Top view of the loop aimed at 35 degrees towards Grimeton, with figure of eight pattern" loading="lazy">
  <figcaption><span class="saq-figno">Fig. 3</span> Top view. The plane of the loop (green) points at 35 degrees towards Grimeton. The pattern (orange) has its maxima along the plane and sharp nulls at right angles. Drawing: ON3VZ.</figcaption>
</figure>

<h2 id="en-build">8. ON5JK's loop: how it is built</h2>
<p>The loop I adopted is exactly the one Eddy described in CQ-QSO 05/06-2010 ("SAQ, De wondere wereld van weleer"). UBA members can read the original in the <a href="https://www.uba.be/nl/onthaal/e-cq-qso/cq-qso">CQ-QSO archive</a>. He was inspired by the article "Logging SAQ" by ON5EX in CQ-QSO 3-4/2008, and he credits Guido ON6RL and Luc ON4AOL for bringing him to it. His build, in his own order:</p>

<h3>The cross</h3>
<ul>
  <li>Wooden laths of about 7 x 35 mm, left over from wall panelling: four of 56 cm and two of 112 cm.</li>
  <li>A centre block cut from a 50 x 50 mm beam. Lying flat on the table, the four 56 cm laths are glued against the four sides of the block: that makes the cross.</li>
  <li>About 30 cm from the centre, each lath gets a small hole. A nylon cord through the holes, with knots, keeps the cross exactly square. Check by measuring the sides.</li>
  <li>The two long laths of 112 cm go parallel on the block. They are the mounting to the mast.</li>
</ul>
<figure class="saq-fig saq-pair">
  <div><img src="/assets/images/saq/saq-eddy-fig2-cross-centre.jpg" alt="Centre of the wooden cross with the core block and the long laths" loading="lazy"><span class="saq-label">Fig. 4</span></div>
  <div><img src="/assets/images/saq/saq-eddy-fig3-winding-guide.jpg" alt="Corner of the loop with a threaded plastic tube as winding guide" loading="lazy"><span class="saq-label">Fig. 5</span></div>
  <figcaption>Fig. 4: the centre of the cross. Fig. 5: a corner with the threaded plastic tube that keeps the 25 turns apart. Photos: Eddy ON5JK, CQ-QSO 05/06-2010.</figcaption>
</figure>

<h3>The winding</h3>
<ul>
  <li>Wire: old transformer wire (enamelled copper).</li>
  <li>Spacers: four short pieces of 5/8 inch plastic electrical conduit with M16 thread cut on them, giving about 25 grooves: 25 turns. With today's metric conduit: M20 thread on 20 mm tube.</li>
  <li>The pieces are sawn open lengthwise, clamped over the ends of the laths and glued.</li>
  <li>Start and end of the coil go through two small holes in the lower lath, twice through the hole to fix them.</li>
  <li>Measured inductance: 1.6 mH.</li>
</ul>

<h3>Feed box and tuning</h3>
<ul>
  <li>A small plastic box at the lower tip holds the tuning capacitors, in parallel with the coil, and a BNC connector. A brass nut and a piece of plastic tube make the connector watertight.</li>
  <li>Eddy's tuning method: measure the inductance, calculate the capacitor for 17.2 kHz, then fine tune by measuring. He fed a signal from an LF generator through a 2 kohm series resistor into the loop and measured the voltage across it with a millivoltmeter at different frequencies.</li>
  <li>Result: 33 nF + 27 nF = <strong>60 nF</strong>, with the peak at 17.2 kHz (Fig. 8).</li>
</ul>
<figure class="saq-fig saq-pair">
  <div><img src="/assets/images/saq/saq-eddy-fig4-feed-box.jpg" alt="Lower tip of the loop with the feed box" loading="lazy"><span class="saq-label">Fig. 6</span></div>
  <div><img src="/assets/images/saq/saq-eddy-fig5-boxes-coax.jpg" alt="Tuning box and amplifier box on the support lath with coax" loading="lazy"><span class="saq-label">Fig. 7</span></div>
  <figcaption>Fig. 6: the lower tip with the feed through and the tuning box. Fig. 7: later a second box with a FET amplifier was added. Photos: Eddy ON5JK, CQ-QSO 05/06-2010.</figcaption>
</figure>
<figure class="saq-fig saq-narrow">
  <img src="/assets/images/saq/saq-eddy-fig6-resonance-curve.jpg" alt="Measured resonance curve of the loop with a peak at 17.2 kHz" loading="lazy">
  <figcaption><span class="saq-figno">Fig. 8</span> Eddy's measured resonance curve: peak at 17.2 kHz, about 20 dB lower at 9.6 and 30 kHz. Graph: Eddy ON5JK, CQ-QSO 05/06-2010.</figcaption>
</figure>

<h3>The optional amplifier</h3>
<p>Later Eddy added a FET amplifier based on the Miniwhip by PA0RDT, without the small antenna plate. The loop is coupled to the amplifier through 56 nF, so the loop itself (about 2 kohm output impedance) is no longer loaded. The amplifier is powered with 9 to 12 V DC through the coax; with an adjustable adapter you can vary the sensitivity a little. Eddy stresses that good reception is possible without it too.</p> <p>How I wire the whole receive chain, with a schematic and photos of the real parts, is in <a href="#en-chain">Addendum B</a>.</p>

<figure class="saq-fig saq-narrow">
  <img src="/assets/images/saq/saq-eddy-fig7-finished-loop.jpg" alt="Eddy's finished diamond shaped loop in front of a garage door" loading="lazy">
  <figcaption><span class="saq-figno">Fig. 9</span> The finished loop, mounted as a diamond. The frame measures 107 cm from tip to tip; Eddy's second loop measures 127 cm. Photo: Eddy ON5JK, CQ-QSO 05/06-2010.</figcaption>
</figure>

<h2 id="en-aim">9. Placing and aiming the loop from JO21EE</h2>
<div class="saq-box saq-steps">
  <p class="saq-box-label">Bearing from Hoboken (JO21EE)</p>
  <p>Grimeton lies at about <strong>35 degrees</strong> (north east), about <strong>840 km</strong> away (great circle, calculated from the centre of JO21EE). The plane of the loop must point at 35 degrees, which is the same as 215 degrees.</p>
</div>
<h3>Where to put it</h3>
<ul>
  <li><strong>High and outside</strong> is best. Eddy clamped the support tube to the balustrade of his garden stairs, at about 6 m.</li>
  <li><strong>Away from noise sources:</strong> power lines, solar panel inverters, LED drivers, chargers and the PC itself.</li>
  <li><strong>Rotatable:</strong> the loop is mounted on a 50 cm aluminium tube that slides into or over the mast, so you can turn it. That is essential.</li>
</ul>
<h3>How to aim it, step by step</h3>
<ol>
  <li><strong>Rough aim with a compass.</strong> Open a compass app on your phone, stand behind the loop and look towards 35 degrees. Turn the loop until you see it edge on. The magnetic declination at Hoboken is about 2.6 degrees east, so 35 degrees true reads about 32 degrees on a magnetic compass. That is small enough to ignore here.</li>
  <li><strong>Or use a map.</strong> Draw a line from your house towards Grimeton on an online map, pick a landmark on that line (a church tower, a crane) and point the edge of the loop at it.</li>
  <li><strong>Fine tune on the null.</strong> Nulls are much sharper than maxima. During the VVV period, slowly turn the loop until SAQ almost disappears from the waterfall. Note that position and turn the loop exactly 90 degrees. Now you are on the maximum.</li>
  <li><strong>Test before the big day.</strong> Other VLF stations transmit continuously. The German navy station DHO38 on 23.4 kHz lies at about 45 degrees from Hoboken, roughly 300 km away. It sends data, so it shows as a wide band on the waterfall, not as Morse. It is near the upper limit of a 48 kHz sound card, so you may need 96 kHz sampling to see it. Practising the null method on it is a good dry run.</li>
</ol>

<p>Tuning at home and an easy way to set the aim once and mark it are in <a href="#en-tune">Addendum C</a>.</p>

<h2 id="en-pc">10. From antenna to PC</h2>
<figure class="saq-fig">
  <img src="/assets/images/saq/saq-receive-chain-en.svg" alt="Receiving chain from tuned loop through coax and transformer to sound card, software and your ears" loading="lazy">
  <figcaption><span class="saq-figno">Fig. 10</span> The receiving chain. No radio needed: the sound card of the PC is the receiver. Drawing: ON3VZ.</figcaption>
</figure>
<p>My own wiring, with a schematic and photos of the real parts, is in <a href="#en-chain">Addendum B</a>.</p>
<p>No ordinary receiver goes down to 17.2 kHz. But a PC sound card does: at a sample rate of 48 kHz it handles frequencies up to about 24 kHz. So the sound card, with the right software, becomes your receiver.</p>
<ul>
  <li><strong>Coax:</strong> RG-58 from the loop to the shack. Its own capacitance adds to the tuning, but according to Eddy that makes little difference.</li>
  <li><strong>Transformer:</strong> between coax and sound card Eddy used an old 600 / 10,000 ohm microphone transformer. It steps up the voltage and isolates the antenna galvanically from the PC, which protects the sound card.</li>
  <li><strong>Simple alternative protection:</strong> two small diodes in anti parallel across the input (a tip from the German DARC).</li>
  <li><strong>Mic or line input?</strong> Sources disagree. The association and DL4YHF advise the microphone input with gain at maximum; others prefer line in. Try both. Some built in inputs filter away everything above about 16 to 20 kHz. If you see no noise at all around 17 kHz, try the other input or a USB sound card.</li>
</ul>
<div class="saq-box saq-steps">
  <p class="saq-box-label">Sound card settings in Windows, step by step</p>
  <ol>
    <li>Plug the antenna cable into the sound card input.</li>
    <li>Open Settings, System, Sound. Under Input, select the input you use and open its properties. (In older Windows: right click the speaker icon, Sounds, tab Recording, select the input, Properties.)</li>
    <li>Set the format to <strong>48,000 Hz</strong> (or 96,000 Hz if offered). In the classic window this is on the tab Advanced, Default Format.</li>
    <li>Switch off all <strong>audio enhancements</strong>, noise suppression and automatic gain. They can remove exactly the signal you are looking for.</li>
    <li>Set the input volume high. Spectrum Lab cannot change the Windows mixer itself, so this is done here.</li>
  </ol>
  <p>Menu names differ a little between Windows versions.</p>
</div>

<h2 id="en-software">11. Software: Spectrum Lab, SAQrx, Audacity, WebSDR</h2>
<h3>Spectrum Lab (DL4YHF), the one Eddy uses</h3>
<p>Free, from Wolfgang Buescher, DL4YHF. It shows the spectrum as a <strong>waterfall</strong>, on which you literally see the Morse appear as short and long marks.</p>
<ol>
  <li>Download it from the DL4YHF website and install it.</li>
  <li>Load the ready made SAQ profile <strong>SaqRcvr1.usr</strong>, included since version 1.65. In DL4YHF's own description (from 2001) this is under the menu Quick Settings, User defined menus, Import. Menu names may differ in the current version.</li>
  <li>The profile mixes 17.2 kHz down to an audible <strong>650 Hz tone</strong> (local oscillator at 16,550 Hz) and filters it with a bandwidth of 100 Hz.</li>
  <li>Look for the line at 17.2 kHz in the waterfall. Fine tune by dragging the red marker on the frequency scale.</li>
  <li>Red blocks in the circuit window mean the PC is too slow or the sound card is not supported.</li>
</ol>
<figure class="saq-fig saq-narrow">
  <img src="/assets/images/saq/saq-eddy-fig8-waterfall-2009.jpg" alt="Spectrum Lab waterfall of SAQ on Christmas Eve 2009 with visible dots and dashes" loading="lazy">
  <figcaption><span class="saq-figno">Fig. 11</span> SAQ in Spectrum Lab on Christmas Eve 2009, received by Eddy with this loop: Morse 25 to 30 dB above the noise. You can read the dots and dashes on the screen. Screenshot: Eddy ON5JK, CQ-QSO 05/06-2010.</figcaption>
</figure>

<h3>SAQrx (SM6LKM), the simplest</h3>
<p>Written by Johan, SM6LKM, for the Christmas transmission of 2006. One file, no installation, nothing written to the registry. A sound card receiver from 0 to 22 kHz in USB with filters of 300, 1000 or 2400 Hz. Tune to 17.2 kHz and you hear the Morse as a tone. There is also an extended version by SWL Roland with higher sample rates and recording to a .wav file.</p>

<h3>Audacity, if you only want to record</h3>
<ol>
  <li>Record at 48,000 samples per second (at least 44,100).</li>
  <li>Use Analyze, Plot Spectrum: look for a peak at 17,200 Hz.</li>
  <li>Filter around that peak and shift the pitch from 17,200 Hz down to about 750 Hz.</li>
  <li>Listen, or read the marks visually.</li>
</ol>

<h3>No antenna? Use a WebSDR</h3>
<p>The WebSDR of the University of Twente (Netherlands) covers VLF. Type 17.2 as frequency, choose CW narrow, and set the waterfall contrast high. The official report form explicitly allows this, as long as you tick "Web- or Kiwi-SDR & remote antenna". And you can always watch the machine at work on the association's YouTube livestream.</p>

<h2 id="en-cw">12. No Morse needed to start, but the art is your ear</h2>
<p><strong>You do not need to know Morse code to listen to SAQ.</strong> You can record the transmission, look at the waterfall, and send a report. Your report is welcome even if you did not hear anything.</p>
<p>But this is the place to be honest: the real experience is reading it yourself. The message is sent by hand by a telegraphist, at about 15 words per minute, with a human rhythm. That is the same Morse that crossed the Atlantic in 1924. Hearing it and turning it into letters in your own head connects you to a hundred years of operators.</p>
<div class="saq-box saq-steps">
  <p class="saq-box-label">How to prepare, even as a beginner</p>
  <ol>
    <li><strong>Learn the opening first.</strong> Every transmission starts with VVV DE SAQ. That is only five characters:
      <span class="saq-morse">V <code>...-</code> &nbsp; D <code>-..</code> &nbsp; E <code>.</code> &nbsp; S <code>...</code> &nbsp; A <code>.-</code> &nbsp; Q <code>--.-</code></span>
      Learn them as sounds (di di di dah), not as dots and dashes on paper.</li>
    <li><strong>Practise with a Koch trainer</strong> in the weeks before. See my article on <a href="/2026/03/24/learning-cw/">learning CW</a>.</li>
    <li><strong>On the day, write down what you hear,</strong> letter by letter, with a gap where you missed one. Do not stop when you miss something; just continue.</li>
    <li><strong>Record everything</strong> (Spectrum Lab, SAQrx or Audacity), so you can listen again.</li>
    <li><strong>Only afterwards</strong> compare with a decoder (fldigi or a CW decoder app) or with the published text. The decoder is your check, not your ears.</li>
  </ol>
</div>
<p>Decoders often struggle with hand sent rhythm and static. Your brain is surprisingly good at it. Every letter you catch yourself is worth more than a perfect printout.</p>

<h2 id="en-report">13. Sending a reception report and getting the e-QSL</h2>
<p>The association asks for reception reports after every transmission, including "not heard". They use them to build a list and a world map of listeners. For the transmission of 16 November 2022 they received 396 reports, of which 357 heard SAQ. Among the regular listeners is Hugo Matten from Veurne, with a 385 m Beverage antenna.</p>
<ul>
  <li>Use the <strong>official online form</strong>. The current link is on alexander.n.se, under the announcement of the transmission. Only reports through the form are guaranteed an e-QSL; e-mail or post are not.</li>
  <li><strong>One report</strong> per transmission day, even if there were two transmissions.</li>
  <li>The form is open for a few weeks after the transmission.</li>
</ul>
<table>
  <thead><tr><th>Field</th><th>What to fill in</th></tr></thead>
  <tbody>
    <tr><td>E-mail, name</td><td>Required. You receive a copy of your answers.</td></tr>
    <tr><td>Transmission</td><td>Choose the transmission. One report, even with two transmissions on the same day.</td></tr>
    <tr><td>Street, postcode, city, country</td><td>Required, for the listener map. Do <strong>not</strong> enter a locator or coordinates here.</td></tr>
    <tr><td>Call sign</td><td>Optional. It is printed on your e-QSL.</td></tr>
    <tr><td>Reception quality</td><td>Free text: for example RST 579, or "Unheard".</td></tr>
    <tr><td>Equipment</td><td>Choose one: Radio receiver &amp; local antenna, SDR- or Kiwi-SDR &amp; local antenna, or Web- or Kiwi-SDR &amp; remote antenna. A PC sound card with software counts as SDR, so with a loop choose "SDR- or Kiwi-SDR &amp; local antenna".</td></tr>
    <tr><td>Equipment details, additional info</td><td>Optional: loop, sound card, software, locator, links to your recording or screenshot.</td></tr>
  </tbody>
</table>
<div class="saq-box saq-mean">
  <p class="saq-box-label">RST in one line</p>
  <p>R = readability (1 to 5), S = strength (1 to 9), T = tone (1 to 9). 599 means perfectly readable, very strong, pure tone. Be honest; a 449 with a real recording says more than a 599 out of habit.</p>
</div>

<h2 id="en-when">14. When can you listen?</h2>
<ul>
  <li><strong>Christmas Eve, 24 December:</strong> the traditional morning transmission. In 2025 the pattern was: livestream 07:20 UTC, start up 07:30 UTC, message <strong>08:00 UTC</strong> (09:00 Belgian time). Test transmissions took place a few days before, in the afternoon.</li>
  <li><strong>Alexanderson Day:</strong> a Sunday around 2 July, usually with a morning and an afternoon transmission.</li>
  <li><strong>Special days:</strong> for example UN Day (24 October 2026) and anniversaries such as 1 December 2024.</li>
</ul>
<div class="saq-box saq-warn">
  <p class="saq-box-label">Status at the time of writing (15 November 2026)</p>
  <p>The Christmas Eve 2026 transmission (Thursday 24 December) has <strong>not been officially announced yet</strong>. If it follows tradition, the message will be at 08:00 UTC. Alexanderson Day 2027 would then fall on Sunday 4 July, but that is my own calculation, not an announcement. Always check alexander.n.se: transmissions can be changed or cancelled at short notice. This is living heritage.</p>
</div>
<p>During many transmissions the amateur station <strong>SK6SAQ</strong> is also active on the HF bands in CW and SSB, with its own QSL.</p>

<h2 id="en-checklist">15. Checklist for transmission day</h2>
<div class="saq-box saq-check">
  <p class="saq-box-label">The day before</p>
  <ul>
    <li>Loop up, aimed at 35 degrees, connections dry.</li>
    <li>PC: sound card at 48 kHz, enhancements off, software started, noise visible on the waterfall.</li>
    <li>Test on another VLF station or on the SAQ test transmission if there is one.</li>
    <li>Clock set to UTC. Paper and pencil ready.</li>
  </ul>
  <p class="saq-box-label">During the transmission</p>
  <ul>
    <li>Start recording well before the start up.</li>
    <li>During VVV DE SAQ: fine tune the frequency and the null, then turn back 90 degrees.</li>
    <li>Note the UTC times, an RST, the conditions and the letters you read yourself.</li>
    <li>Take a screenshot of the waterfall.</li>
  </ul>
  <p class="saq-box-label">Afterwards</p>
  <ul>
    <li>Compare your notes with a decoder or the published text.</li>
    <li>Fill in the official form, once.</li>
    <li>Wait for your e-QSL, and tell someone else how it went. That is how knowledge gets passed on.</li>
  </ul>
</div>

<!-- QUOTE SLOT: a short quote from Eddy ON5JK on why he passes this on. -->
<p>Thank you, Eddy, for the antenna, the article and the push. I hope to hear the VVV coming through the noise on Christmas Eve, and to report back here.</p>
<p class="saq-sign">73 de ON3VZ</p>

<h2 id="en-sources">16. Sources and image credits</h2>
<h3>Sources</h3>
<ul class="saq-sources">
  <li>Alexander Grimeton Friendship Association: <a href="https://alexander.n.se/en/">alexander.n.se</a> (transmitter, reception, transmissions, forum, report form).</li>
  <li>Livestreams of the association: Alexanderson Day 2024, Christmas Eve 2024, Alexanderson Day 2025, UN Day 2026 (<a href="https://www.youtube.com/channel/UC-83S-l9JKD1iuhsXx3XQ3g">YouTube channel</a>).</li>
  <li>Grimeton Radio Station, World Heritage: <a href="https://grimeton.org/">grimeton.org</a>.</li>
  <li>Robert Petersson, "Generating 200 kW of CW in the 1920s", CWRF 2026, Lund.</li>
  <li>FHT, "History of antennas in Sweden".</li>
  <li>Eddy ON5JK, "SAQ, De wondere wereld van weleer", CQ-QSO 05/06-2010, pages 22 to 23, in the <a href="https://www.uba.be/nl/onthaal/e-cq-qso/cq-qso">UBA CQ-QSO archive</a> (UBA members only).</li>
  <li>ON5EX, "Logging SAQ", CQ-QSO 3-4/2008.</li>
  <li>DL4YHF, "Using a PC with soundcard as a VLF receiver" and Spectrum Lab: <a href="https://www.qsl.net/dl4yhf/spectra1.html">qsl.net/dl4yhf</a>.</li>
  <li>SM6LKM, SAQrx VLF receiver: <a href="https://sites.google.com/site/sm6lkm/saqrx-vlf-receiver">sites.google.com/site/sm6lkm</a>.</li>
  <li>University of Twente WebSDR: <a href="http://websdr.ewi.utwente.nl:8901/">websdr.ewi.utwente.nl</a>.</li>
  <li>UBA news (ON4CAS) on the 100 year and Christmas 2025 transmissions; VERON news, 19 December 2022.</li>
  <li>Wikipedia: Grimeton Radio Station; Alexanderson alternator.</li>
</ul>
<h3>Image credits</h3>
<ul class="saq-sources">
  <li>Fig. 1, 2, 3, 10, A1 to A4 and the build plan: drawings by ON3VZ for this article, after the design of Eddy ON5JK.</li>
  <li>Fig. A5 and A6: photos by ON3VZ.</li>
  <li>Fig. 4 to 9 and 11: Eddy ON5JK, from CQ-QSO 05/06-2010.</li>
  <li>Photos of Grimeton: Hans Lindqvist (CC BY-SA 3.0), Gunther Tschuch (CC BY 2.5), Grimetonmasterna.jpg (CC BY-SA 3.0) and the main building photo, all via Wikimedia Commons.</li>
</ul>
<p class="saq-small">Bearing and distance calculated from the centre of locator JO21EE. All figures about the machine come from the association and its operators; where sources disagreed, I used the operators' own numbers or kept the wording deliberately approximate.</p>

<div class="saq-addendum" id="en-addendum">
<div class="saq-addendum-head">
  <p class="saq-addendum-label">Addendum</p>
  <h2 id="en-addendum-title">Technical file</h2>
  <p>Everything above is the story. This is the workshop. It is for the person who wants to build the loop, wire it up and tune it. You do not need any of it to enjoy the article.</p>
  <ul class="saq-addendum-toc">
    <li><a href="#en-buildplan">A. Build plan: the engineering drawings</a></li>
    <li><a href="#en-chain">B. My receive chain, wired step by step, with photos</a></li>
    <li><a href="#en-tune">C. Tuning at home and aiming on the day</a></li>
  </ul>
</div>
<!--BP-START-->
<h2 id="en-buildplan">A. Build plan: the engineering drawings</h2>
<p>For anyone who wants to build this loop, I worked Eddy's article out into a technical build plan, as an engineer would: a general arrangement drawing with all dimensions, detail drawings, a bill of materials with item numbers, the electrical schematic, the design calculation, build steps with a check after each step, a tuning procedure, troubleshooting and a final inspection list.</p>
<div class="saq-langbar">
  <a href="/assets/files/ON3VZ-SAQ-Loop-Build-Plan-EN.pdf" download>Download build plan (English, PDF)</a>
  <a href="/assets/files/ON3VZ-SAQ-Loop-Build-Plan-NL.pdf" download>Download bouwplan (Nederlands, PDF)</a>
</div>
<figure class="saq-fig">
  <img src="/assets/images/saq/saq-loop-sheet1-en.svg" alt="General arrangement drawing of the SAQ loop antenna with front view, side view and bill of materials" loading="lazy">
  <figcaption><span class="saq-figno">Fig. A1</span> General arrangement, sheet 1 of 3. Drawing: ON3VZ, after the design of Eddy ON5JK.</figcaption>
</figure>
<figure class="saq-fig">
  <img src="/assets/images/saq/saq-loop-sheet2-en.svg" alt="Sheet 2 of 3: details A hub, B wire guide, C mast clamp, D tuning box." loading="lazy">
  <figcaption><span class="saq-figno">Fig. A2</span> Sheet 2 of 3: details A hub, B wire guide, C mast clamp, D tuning box. Drawing: ON3VZ, after the design of Eddy ON5JK.</figcaption>
</figure>
<figure class="saq-fig">
  <img src="/assets/images/saq/saq-loop-sheet3-en.svg" alt="Sheet 3 of 3: electrical schematic, tuning set-up and design data." loading="lazy">
  <figcaption><span class="saq-figno">Fig. A3</span> Sheet 3 of 3: electrical schematic, tuning set-up and design data. Drawing: ON3VZ, after the design of Eddy ON5JK.</figcaption>
</figure>
<div class="saq-box saq-mean">
  <p class="saq-box-label">Three things the drawing revealed</p>
  <ul>
    <li><strong>107 cm explained.</strong> The four 56 cm arms are glued against the sides of the 50 mm block like a pinwheel, so each arm end lies 535 mm from the centre: 1070 mm tip to tip, exactly the 107 cm Eddy mentions.</li>
    <li><strong>The block is as deep as the tube is wide.</strong> The two long laths sit on the front and back of the block, and the 35 to 36 mm mast tube is clamped between them. Laths, block and tube form one sandwich.</li>
    <li><strong>Calculate first, then measure.</strong> The coil formula gives about 1.33 mH, Eddy measured 1.6 mH. With 60 nF that works out at about 17.8 kHz and 16.2 kHz. The peak Eddy measured lies in between, at 17.2 kHz, and that measurement counts. The measured curve corresponds to a loaded Q of about 8, so roughly 2 kHz of bandwidth: wide enough to be forgiving, narrow enough to block hum and other stations.</li>
  </ul>
</div>

<h3>1. Purpose and documents</h3>
<p>This file describes the tuned loop antenna of Eddy ON5JK in a way that makes it reproducible to build, tune and check. It goes with the drawings in this section:</p>
<div class="saq-tablewrap"><table><tr><th>Drawing</th><th>Content</th></tr>
<tr><td>ON3VZ-SAQ-LOOP-01</td><td>General arrangement: front and side view 1:10, bill of materials, notes</td></tr>
<tr><td>ON3VZ-SAQ-LOOP-02</td><td>Details: A hub, B wire guide, C mast clamp, D tuning box</td></tr>
<tr><td>ON3VZ-SAQ-LOOP-03</td><td>Electrical schematic passive and active, test set-up, design data</td></tr></table></div>
<div class="saq-box saq-steps"><b>Evidence level of every value.</b> Values without brackets come from the article. Values <b>(in brackets)</b> are derived (calculated from source values) or a suggestion where the source says nothing. You may adapt the latter to your material.</div>

<h3>2. The design in short</h3>
<ul>
<li>Four wooden arms (item 1) as a <b>pinwheel</b> against the four sides of a hub block (item 2), all in one plane. Each arm rests along the full 50 mm of the block and sticks out 510 mm.</li>
<li>Each arm end is therefore 535 mm from the centre: <b>1070 mm tip to tip</b>. That is the "107 cm" Eddy uses for this antenna. Opposite arms are offset 57 mm sideways: the "50 mm" the article calls acceptable.</li>
<li>The coil (item 11) has 25 turns in the grooves of four wire guides (item 4) on the arm ends. The turns lie side by side at a 2 mm pitch, at right angles to the loop plane.</li>
<li>Two support laths (item 3) sit on the front and back face of the hub. The aluminium mast tube (item 6) is clamped between them with two bolts. The hub is therefore <b>(35) mm</b> deep: exactly the tube diameter. Laths, hub and tube form one sandwich (detail C).</li>
<li>Electrically: a parallel circuit L1 with C1 + C2 = 60 nF, via BNC and RG-58 to the shack, and there via a 600 ohm / 10 kohm microphone transformer to the sound card. Optionally a FET buffer at the antenna.</li>
</ul>

<h3>3. Design calculation</h3>
<div class="saq-tablewrap"><table><tr><th>Quantity</th><th>Value</th><th>Origin</th></tr>
<tr><td>Arm end from centre</td><td>560 - 25 = 535 mm</td><td>derived</td></tr>
<tr><td>Wire position at the tip</td><td>(about 543 mm, 8 mm outside the lath)</td><td>derived</td></tr>
<tr><td>Loop side (wire)</td><td>(769 mm)</td><td>derived</td></tr>
<tr><td>Wire per turn / total</td><td>(3.08 m / 77 m; buy 90 m)</td><td>derived</td></tr>
<tr><td>Loop area</td><td>(0.59 m²)</td><td>derived</td></tr>
<tr><td>Inductance calculated (Grover, square coil, 25 turns, winding width 50 mm)</td><td>(1.33 mH)</td><td>derived</td></tr>
<tr><td>Inductance measured by Eddy</td><td>1.6 mH</td><td>source</td></tr>
<tr><td>Required C for 17.2 kHz: C = 1 / ((2&pi;f)² L)</td><td>(53.5 nF at 1.6 mH; 64 nF at 1.33 mH)</td><td>derived</td></tr>
<tr><td>C used</td><td>33 nF + 27 nF = 60 nF</td><td>source</td></tr>
<tr><td>Measured response</td><td>peak 17.2 kHz; -20 dB at 9.6 and 30 kHz</td><td>source</td></tr>
<tr><td>Loaded quality factor Q (from the -20 dB points)</td><td>(about 8)</td><td>derived</td></tr>
<tr><td>-3 dB bandwidth = f0 / Q</td><td>(about 2 kHz)</td><td>derived</td></tr>
<tr><td>Loop output impedance</td><td>about 2 kohm</td><td>source</td></tr></table></div>
<p><b>Conclusion.</b> The calculated 1.33 mH and the measured 1.6 mH differ by about 20 percent. With 60 nF they give about 17.8 kHz and 16.2 kHz, while the curve Eddy measured peaks at 17.2 kHz. Hence Eddy's rule: <b>calculate as a starting point, tune by measuring</b>.</p>

<h3>4. Bill of materials</h3>
<div class="saq-tablewrap"><table><tr><th>Item</th><th>Qty</th><th>Description</th><th>Material / size</th><th>Origin</th></tr>
<tr><td>1</td><td>4</td><td>Arm</td><td>Wood 7 x 35 x 560 mm</td><td>source</td></tr>
<tr><td>2</td><td>1</td><td>Hub block</td><td>Wood 50 x 50 mm, depth (35)</td><td>source, depth derived</td></tr>
<tr><td>3</td><td>2</td><td>Support lath</td><td>Wood 7 x 35 x 1120 mm</td><td>source</td></tr>
<tr><td>4</td><td>4</td><td>Wire guide</td><td>PVC conduit 5/8" with M16 thread (or 20 mm with M20), length (55), split lengthwise</td><td>source, length derived</td></tr>
<tr><td>5</td><td>1</td><td>Bracing cord</td><td>Nylon, (3 m)</td><td>source</td></tr>
<tr><td>6</td><td>1</td><td>Mast tube</td><td>Aluminium, diameter 35 to 36 mm, 500 mm</td><td>source</td></tr>
<tr><td>7</td><td>2 + 1</td><td>Bolt, washers, nut</td><td>Stainless, through (M6 x 70); 1 extra as locking bolt in the mast</td><td>source, size suggested</td></tr>
<tr><td>8</td><td>1</td><td>Tuning box</td><td>Plastic (about 100 x 80 x 50 mm, IP54)</td><td>source, size suggested</td></tr>
<tr><td>9</td><td>1</td><td>BNC chassis socket</td><td>Central nut fixing</td><td>source</td></tr>
<tr><td>10</td><td>1</td><td>Rain cap</td><td>Brass hose nut + about 100 mm plastic tube 1"</td><td>source</td></tr>
<tr><td>11</td><td>1</td><td>Coil L1</td><td>Enamelled copper (transformer wire), 25 turns, (0.5 to 0.8 mm diameter)</td><td>source, diameter suggested</td></tr>
<tr><td>12</td><td>1 + 1</td><td>C1, C2</td><td>33 nF and 27 nF, (film, 5 %, 100 V or more); (set of 1 to 4.7 nF for trimming)</td><td>source, type suggested</td></tr>
<tr><td>13</td><td>-</td><td>Coax</td><td>RG-58 with BNC plugs</td><td>source</td></tr>
<tr><td>14</td><td>1</td><td>Microphone transformer</td><td>600 ohm / 10 kohm, in the shack</td><td>source</td></tr>
<tr><td>15</td><td>1</td><td>Amplifier box (option)</td><td>FET buffer after the PA0RDT Miniwhip, without the antenna plate; 56 nF coupling; 9 to 12 V via the coax</td><td>source</td></tr>
<tr><td>16</td><td>-</td><td>Glue, sealant</td><td>Outdoor glue or mounting kit (article: TEK7), silicone</td><td>source</td></tr></table></div>

<h3>5. Cutting list and tolerances</h3>
<div class="saq-tablewrap"><table><tr><th>Part</th><th>Size (mm)</th><th>Tolerance / check</th></tr>
<tr><td>4 arms</td><td>560 x 35 x 7</td><td>(&plusmn; 1). Equal length within the set matters more than the absolute size.</td></tr>
<tr><td>2 support laths</td><td>1120 x 35 x 7</td><td>(&plusmn; 2)</td></tr>
<tr><td>Hub block</td><td>50 x 50 x (35)</td><td>Depth = tube diameter, so the tube clamps.</td></tr>
<tr><td>Mast tube</td><td>500, diameter 35-36</td><td>Straight, deburr the ends.</td></tr>
<tr><td>4 wire guides</td><td>(55) with M16, (65) with M20</td><td>At least 25 good grooves; M16 pitch 2.0 mm gives 50 mm, M20 pitch 2.5 mm gives 62.5 mm.</td></tr>
<tr><td>Rain cap</td><td>(100), tube 1"</td><td>Open at the bottom so water can drain.</td></tr></table></div>

<h3>6. Tools</h3>
<p>Fine saw, square, tape measure, glue clamps; drill with bits of 0.5 mm (coil wire), 2 to 3 mm (cord) and for the bolts; M16 or M20 die with a vice; soldering iron, multimeter. For tuning: an LCR or L/C meter, an LF generator, a 2 kohm resistor and a millivoltmeter or oscilloscope. Eddy used the L/C meter built in the WLD section and an HP339A.</p>

<h3>7. Build steps</h3>
<ol class="steps">
<li><b>Dry fit hub and arms (items 1, 2, detail A).</b> Lay the block flat. Place each arm on its edge (35 mm high) against a different side of the block, with the arm end flush with the corner of the block: the cross turns like a pinwheel. <i>Check:</i> tip to tip 1070 mm in both directions, equal within 2 mm.</li>
<li><b>Glue.</b> Glue the four arms to the block and clamp until cured. Keep everything flat on the table so the arms lie in one plane. <i>Check:</i> no glue where the wire will run.</li>
<li><b>Square up with the cord (item 5).</b> Drill a 2 to 3 mm hole in each arm, 300 mm from the centre. Thread the nylon cord around, tension evenly and knot. <i>Check:</i> measure the four sides of the cord diamond; they are equal. Then the cross is square.</li>
<li><b>Make the wire guides (item 4, detail B).</b> Cut the thread along the full length of four pieces of tube, saw them in half lengthwise, deburr the grooves. <i>Check:</i> four identical halves with at least 25 good grooves each.</li>
<li><b>Fit the wire guides.</b> Open each half slightly and clamp it over an arm end, with the grooves at right angles to the loop plane. Fix with a little glue. <i>Check:</i> groove 1 is on the same side (for example the front) at all four tips.</li>
<li><b>Support laths and mast tube (items 3, 6, 7, detail C).</b> Glue or screw the two support laths to the front and back face of the hub, parallel to the lower arm and pointing down. Slide the tube between the laths so that 250 mm sticks out below them. Drill two holes through lath, tube and lath and fit the stainless bolts. <i>Check:</i> no play, tube in line with the lower arm.</li>
<li><b>Holes for the coil wire.</b> Drill two 0.5 mm holes in the lower arm, just above the wire guide. <i>Check:</i> the enamelled wire passes twice without damaging the enamel.</li>
<li><b>Wind the coil (item 11).</b> Pass the start of the wire twice through the first hole. Lay turn 1 in groove 1 at all four tips, turn 2 in groove 2, and so on up to 25. Keep light tension, never cross turns. Fix the end in the second hole. <i>Check:</i> 25 turns, enamel intact (multimeter: continuity from start to end, no contact with tube or bolts).</li>
<li><b>Tuning box (items 8, 9, 10, detail D).</b> Mount the box on the support lath level with the lower tip. Drill two 0.5 mm holes for the coil wires and a hole for the BNC socket. Fit two solder tags opposite each other inside. Put the brass nut between box and BNC below the box and seal with glue or silicone.</li>
<li><b>Wiring (item 12).</b> Scrape or sand the enamel off the wire ends and solder start and end to one tag each. Solder C1 (33 nF) and C2 (27 nF) between the two tags, in parallel with the coil. Connect the BNC centre pin to one tag and the BNC ground to the other. Keep all leads short.</li>
<li><b>Seal.</b> After connecting the coax, slide the 1" tube over the brass nut as a rain cap. Make a drip loop in the coax. <i>Check:</i> water can drain downwards, the weight of the coax does not pull on the BNC.</li>
<li><b>Option: FET buffer (item 15).</b> A second box below the first, with a PA0RDT Miniwhip board without the antenna plate. Couple the tuned circuit to the FET input via 56 nF and feed 9 to 12 V through the coax (bias tee in the shack). Use a complete, checked Miniwhip schematic for this; the article gives no component values.</li>
</ol>

<h3>8. Tuning to 17.2 kHz</h3>
<ol class="steps">
<li><b>Measure the inductance.</b> Measure L between start and end of the coil with the capacitors disconnected. Expect 1.3 to 1.6 mH. Write it down.</li>
<li><b>Calculate the starting capacitance.</b> C = 1 / ((2&pi; x 17200)² x L). At 1.6 mH that is 53.5 nF. After measuring, Eddy ended at 60 nF. Start with 60 nF.</li>
<li><b>Test set-up (sheet 3).</b> LF generator through a 2 kohm series resistor onto the loop circuit, millivoltmeter across the loop circuit. Connect the final coax: it is part of the tuning.</li>
<li><b>Sweep.</b> Turn the generator slowly from 9 to 35 kHz and note the voltage at every kHz. Find the frequency with the highest voltage.</li>
<li><b>Adjust.</b> Peak too low: remove capacitance. Peak too high: add a small capacitor (1 to 4.7 nF) in parallel. Repeat until the peak is at 17.2 kHz.</li>
<li><b>Check.</b> At 9.6 and 30 kHz the voltage should be about 20 dB (a factor 10) below the peak. Record L, C, coax length, peak frequency and date.</li>
</ol>
<div class="saq-box saq-steps">No instruments? You can also tune on the signal itself: watch the Spectrum Lab waterfall during a test transmission or on another VLF station, and keep the capacitor value that gives the strongest signal.</div>

<h3>9. Installation and aiming</h3>
<ul>
<li>Mount outdoors and as high as is safe; Eddy used about 6 m, with the support tube clamped to the balustrade of his garden stairs.</li>
<li>Slide the free 250 mm of tube into or over the mast and lock it with a cross bolt. The antenna must be able to rotate.</li>
<li>From JO21EE: <b>the plane of the loop towards 35 degrees</b> (or 215 degrees, which is the same). Fine tune on the null, then turn back 90 degrees.</li>
<li>Away from mains wiring, solar inverters, LED drivers and chargers. Work at height with two people. Disconnect the coax during thunderstorms.</li>
</ul>

<h3>10. Troubleshooting</h3>
<div class="saq-tablewrap"><table><tr><th>Symptom</th><th>Likely cause</th><th>Action</th></tr>
<tr><td>No continuity between coil ends</td><td>Enamel not removed, broken wire</td><td>Measure directly on the wire ends, repair, relieve strain.</td></tr>
<tr><td>Peak below 17.2 kHz</td><td>Too much C, or more L than expected</td><td>Reduce capacitance.</td></tr>
<tr><td>Peak above 17.2 kHz</td><td>Too little C</td><td>Add a small capacitor in parallel.</td></tr>
<tr><td>Very broad, low peak</td><td>Too heavy load, moisture, shorted turn</td><td>Measure without coax and transformer; inspect box and turns.</td></tr>
<tr><td>Line at 15.625 kHz in the waterfall</td><td>CRT television or switching supply nearby</td><td>Turn the loop to null it, or switch the source off.</td></tr>
<tr><td>No noise above 16 kHz in the waterfall</td><td>Sound card input filters high tones</td><td>Other input or a USB sound card, 48 kHz sample rate or more.</td></tr>
<tr><td>Active stage oscillates or is noisy</td><td>Supply, bias tee or layout</td><td>Test passively first; check the amplifier schematic.</td></tr></table></div>

<h3>11. Final inspection</h3>
<ul class="check">
<li>Arms square, in one plane, 1070 mm tip to tip; cord tensioned.</li>
<li>25 turns in the grooves, not crossed, enamel intact.</li>
<li>Coil ends mechanically anchored and well soldered.</li>
<li>C1 and C2 in parallel, values and any trimming capacitors recorded.</li>
<li>BNC, box and rain cap strain relieved and watertight, opening downwards.</li>
<li>Mast tube held by two bolts, 250 mm free, locking bolt present, antenna rotatable.</li>
<li>Resonance measured at 17.2 kHz with the final coax.</li>
<li>With the active option: supply voltage and polarity checked and labelled.</li>
</ul>

<h3>12. Sources and revision</h3>
<p>Eddy ON5JK (WLD section), "SAQ, De wondere wereld van weleer", CQ-QSO 05/06-2010, pp. 22-23 (UBA members: CQ-QSO archive on uba.be). Inductance formula: F. W. Grover, Inductance Calculations, square multilayer coil (Rosa/Grover formula). Miniwhip: PA0RDT. Revision A, 16 November 2026: first issue. Full article and background on SAQ: on3vz.github.io, blog "SAQ Grimeton".</p>
<!--BP-END-->

<h2 id="en-chain">B. My receive chain, wired step by step</h2>
<p>Alongside the loop came a handful of loose parts: a blue box, a copper tube, a splitter, a grey cable and a wall adapter. This is how I connect them, from the antenna to the laptop. Fig. A4 shows the chain and the photos show the real parts. A question mark means that it is my reading of a part. I confirm those by measuring before I connect the antenna, see the checks below.</p>
<figure class="saq-fig">
  <img src="/assets/images/saq/saq-chain-en.svg" alt="Schematic of the receive chain: loop antenna, amplifier box, 20 m coax, blue bias-T box, copper tube, grey cable, USB sound card and laptop, with the adapter feeding DC power up the coax" loading="lazy">
  <figcaption><span class="saq-figno">Fig. A4</span> The receive chain as wired at ON3VZ. Solid green: signal. Dashed amber: DC power for the amplifier, which travels up the same coax. Drawing: ON3VZ.</figcaption>
</figure>
<figure class="saq-fig">
  <img src="/assets/images/saq/saq-chain-floor.jpg" alt="The parts of the receive chain laid out on a tiled floor: blue box, copper tube with splitter, grey cable and coax" loading="lazy">
  <figcaption><span class="saq-figno">Fig. A5</span> The parts laid out in the order in which they will be connected. Photo: ON3VZ.</figcaption>
</figure>
<figure class="saq-fig">
  <div class="saq-gallery">
  <div><img src="/assets/images/saq/saq-chain-photo-1-mast.jpg" alt="Two boxes on the support lath of the loop, a grey one on top and an aluminium one below" loading="lazy"><p class="saq-cellcap"><b>a</b> Two boxes on the support lath of the loop. The BNC socket sits on the underside of the aluminium box.</p></div>
  <div><img src="/assets/images/saq/saq-chain-photo-2-blue-bnc.jpg" alt="Blue box seen from the BNC end" loading="lazy"><p class="saq-cellcap"><b>b</b> Blue box, BNC end. The 20 m coax from the antenna goes here.</p></div>
  <div><img src="/assets/images/saq/saq-chain-photo-3-blue-dc.jpg" alt="Blue box seen from the other end with a DC jack and a black cable" loading="lazy"><p class="saq-cellcap"><b>c</b> Blue box, other end: DC jack for the adapter and the fixed black cable to the copper tube.</p></div>
  <div><img src="/assets/images/saq/saq-chain-photo-4-tube.jpg" alt="Copper tube with a BNC plug at the bottom and an RCA splitter on top" loading="lazy"><p class="saq-cellcap"><b>d</b> Copper tube: BNC at the bottom, RCA splitter on top.</p></div>
  <div><img src="/assets/images/saq/saq-chain-photo-5-cable.jpg" alt="Grey cable with two RCA plugs and one 3.5 mm plug" loading="lazy"><p class="saq-cellcap"><b>e</b> Grey cable: two RCA plugs on one end, a 3.5 mm plug on the other.</p></div>
  <div><img src="/assets/images/saq/saq-chain-photo-6-adapter.jpg" alt="Blue box with its black cable, the coax and a wall adapter on a table" loading="lazy"><p class="saq-cellcap"><b>f</b> The blue box with its black cable, the coax and the wall adapter, as received.</p></div>
  </div>
  <figcaption><span class="saq-figno">Fig. A6</span> The real parts. Photos: ON3VZ.</figcaption>
</figure>

<h3>What each part does</h3>
<div class="saq-tablewrap"><table><tr><th>Part</th><th>What it does</th><th>Connections</th></tr>
<tr><td>Loop and amplifier box</td><td>The loop picks up the magnetic field and is tuned by 60 nF. The FET stage after it buffers the signal. Its DC power arrives through the coax.</td><td>BNC socket (female) under the aluminium box</td></tr>
<tr><td>20 m RG-58 coax</td><td>Signal goes down, DC goes up.</td><td>BNC plug at both ends. Fits the amplifier box and the blue box without adapters.</td></tr>
<tr><td>Blue box</td><td>A bias-T: puts the DC of the adapter on the coax and keeps it away from the output.</td><td>BNC socket in, DC jack, fixed black cable out</td></tr>
<tr><td>Copper tube</td><td>Probably Eddy's 600 / 10,000 ohm transformer: steps up the voltage and isolates the loop from the PC.</td><td>BNC plug in, RCA splitter out</td></tr>
<tr><td>Grey cable</td><td>Two RCA plugs to one 3.5 mm plug.</td><td>Splitter on the tube, sound card</td></tr>
<tr><td>USB sound card</td><td>Digitises the signal. My laptop has only a combined headset jack, which is no clean microphone input, so I add a USB card with a mic input.</td><td>3.5 mm plug in, USB to the laptop</td></tr>
<tr><td>Adapter</td><td>DC for the amplifier. Eddy's article gives 9 to 12 V; my adapter is 15 V.</td><td>DC jack of the blue box</td></tr></table></div>

<h3>Check before you connect the antenna</h3>
<div class="saq-box saq-steps">
  <p class="saq-box-label">Four checks, five minutes</p>
  <ol>
    <li><strong>Read the adapter label.</strong> It must give DC (a straight line with a dashed line under it, not a wave). Eddy's article gives 9 to 12 V; my adapter is 15 V. The polarity symbol should show plus on the centre pin. The plug is usually 5.5 mm outside and 2.1 mm inside. Do not force it if it does not fit.</li>
    <li><strong>Measure the DC at the blue box.</strong> Leave the antenna coax disconnected. Plug the adapter into the DC jack and into the mains. Set the multimeter to DC volts (20 V range). Put the red probe on the centre pin of the BNC socket and the black probe on its metal ring. Expect roughly the voltage of your adapter (I measured 14.7 V with a 15 V adapter). Then measure the same way on the BNC at the end of the black cable: expect about 0 V. If it is the other way round, the box sits the other way round, so stop and ask Eddy.</li>
    <li><strong>Measure the copper tube.</strong> Multimeter on ohms, adapter disconnected. Between the centre pin of the BNC and its outer ring a transformer winding shows tens of ohms. Between the centre pin of the RCA socket and its outer ring expect hundreds of ohms to a few kilo-ohms. No reading at all means a capacitor or a DC block instead, and 0 ohm means a straight through adapter.</li>
    <li><strong>Use one RCA plug only.</strong> The microphone input of a sound card is mono. On a 3.5 mm plug the tip is the left channel and the ring is the right channel, and on many cards the ring carries the microphone bias voltage. Put only the white (left) RCA plug in the splitter, so the signal reaches the tip only. If you see no noise at all in Spectrum Lab, try the red one instead.</li>
  </ol>
</div>

<h3>Connect in this order</h3>
<ol>
  <li>Do everything mechanical first, with the adapter out of the mains.</li>
  <li>Plug the 3.5 mm plug into the microphone input (pink) of the USB sound card and the card into the laptop. Set it to 48 kHz as in chapter 10.</li>
  <li>Connect the 20 m coax to the amplifier box and to the BNC socket of the blue box.</li>
  <li>Put the adapter in the DC jack and plug it into the mains last. To disconnect, go in reverse and unplug the adapter first.</li>
</ol>

<h3>Outdoors: protect the connector and plan the length</h3>
<ul>
  <li>The BNC sits on the underside of the box, which is good, because water runs off. Wrap self amalgamating tape around the joint, with PVC tape over it. Let the cable make a drip loop before it climbs up to the connector, and fix it so the weight of the cable does not hang on the BNC.</li>
  <li>My route is about 8 m down, a few metres over the roof and about 5 m indoors, so roughly 16 m plus slack for the drip loop. One 20 m cable covers that without a joint. Measure your own route with a string and add 2 m.</li>
</ul>

<h3>Do I need a ferrite or a choke?</h3>
<div class="saq-box saq-mean">
  <p class="saq-box-label">Not at first</p>
  <p>A normal clip-on ferrite for HF does almost nothing at 17 kHz. A real choke for this frequency is a coil: about 8 to 10 loose turns of the coax through a large nanocrystalline or mix 75/77 ring core, with only a modest effect. The transformer in the copper tube already breaks the DC path between the coax shield and the PC, which is probably why Eddy used one.</p>
  <p>The bigger noise source is usually the adapter. A switch mode adapter pollutes 17 to 23 kHz, so use a linear adapter or a battery, and keep it away from the loop. Add a choke only if the noise in Spectrum Lab changes when you touch or move the cable, or when the laptop is on the mains. Put one choke at the shack end, close to the blue box, and compare the spectrum with and without it.</p>
</div>

<h2 id="en-tune">C. Tuning at home and aiming on the day</h2>
<p>On the day itself there is little time and no test transmission to tune on. So the work is done in advance: tune at home, aim once, mark everything, and on the day only switch on.</p>

<h3>Tune at home with white noise</h3>
<p>Noise makes the response of the loop show up as a hump in the spectrum, and the top of the hump is the resonance. A single tone would only show louder or softer, not which way to go.</p>
<ol class="steps">
<li><b>Make the noise.</b> In Audacity choose Generate, Noise, White, one minute, low volume, and play it in a loop.</li>
<li><b>Couple it to the loop.</b> Lay an earphone or a small loudspeaker flat against the windings. Its voice coil makes a magnetic field that excites the loop. If that is too weak, use a loop of five turns of wire with a 100 ohm to 1 kohm resistor in series with the headphone output.</li>
<li><b>Use the whole chain.</b> Final 20 m coax, amplifier powered, sound card at 48 kHz, Spectrum Lab running.</li>
<li><b>Read the hump.</b> Look at the spectrum around 17 kHz. The top of the hump is your resonant frequency.</li>
<li><b>Adjust.</b> Peak above 17.2 kHz: add capacitance. Peak below: remove capacitance. As a rule of thumb 1 nF moves the peak by about 140 Hz, and 2 nF by about 300 Hz.</li>
<li><b>Write it down.</b> Note which capacitors give the peak at 17.2 kHz, tape them in place and photograph the box.</li>
</ol>

<h3>Aim: the plane of the loop along 35 and 215 degrees</h3>
<p>A loop hears best along its own plane and worst from the front or back, where the null sits. So the <strong>edge</strong> of the frame must point along the line 35 degrees to 215 degrees. The face of the frame then looks towards 125 or 305 degrees. If the face looks at 35 degrees, SAQ sits in the null and you hear the least. Both ends of the line are maxima, so the opposite direction does no harm.</p>
<ol>
<li>Lay your phone with a compass app flat against the top edge of the frame.</li>
<li>Turn the loop until the edge reads 35 degrees true north. A magnetic compass reads about 32 degrees, because the declination at Hoboken is about 2.6 degrees east.</li>
<li>Mark that position with tape on the mast, so you can set it again in seconds.</li>
</ol>
<p>Do not fuss over a few degrees: 20 degrees off costs only about 6% of the signal. Fine tune on the null as described in chapter 9.</p>

<h3>The day itself, in order</h3>
<div class="saq-box saq-check">
  <p class="saq-box-label">Two minutes of work, if you prepared</p>
  <ol>
    <li>Loop on the mast, edge on the tape mark (35 and 215 degrees).</li>
    <li>Coax connected and taped, adapter in the mains last.</li>
    <li>Laptop on its battery if possible, sound card at 48 kHz, Spectrum Lab running with the settings of chapter 11.</li>
    <li>Look for the noise hump around 17.2 kHz in the waterfall. If it is there, you are ready.</li>
  </ol>
  <p>Practise the whole routine a few days earlier on DHO38 at 23.4 kHz. That needs 96 kHz sampling, as explained in chapter 9.</p>
</div>
</div>

</section>
<section class="saq-lang" data-lang="nl" lang="nl" hidden>
<div class="saq-masthead">
  <p class="saq-mast-1">SAQ</p>
  <p class="saq-mast-2">De wondere wereld van weleer, doorgegeven <span class="saq-by">Door ON3VZ Kristof Cornelis</span></p>
</div>

<p class="saq-intro">In november 2026 stuurde Eddy, ON5JK, een bericht naar alle leden van onze UBA-sectie WLD. Jarenlang had hij trouw geluisterd naar de twee vaste uitzendingen per jaar van SAQ, een radiostation in Zweden dat nog altijd morse uitzendt met een machine uit 1924, op 17,2 kHz. Hij bouwde er twee raamantennes voor, waarvan één beschreven in CQ-QSO in 2010. Omdat hij verhuist, zocht hij iemand die zou blijven luisteren. Anders gingen de antennes naar het containerpark. Ik bood aan de eerste te adopteren en te proberen de traditie verder te zetten. Dit artikel is mijn poging om alles door te geven wat daarbij hoort: de machine, de antenne, de software, en het ambacht van morse lezen op het gehoor.</p>

<!-- SAQ-RECEIVED 2026-12-24: link to the reception report. Revert: remove this box -->
<div class="saq-box saq-check">
  <p class="saq-box-label">Update, 24 december 2026</p>
  <p>Het is gelukt! Op kerstavond ontving ik SAQ met dit raam. Lees hoe: <a href="/2026/12/24/saq-grimeton-received-christmas-eve-17-2-khz/">SAQ Received: Hearing the 1924 Transmitter on Christmas Eve</a> (in het Engels).</p>
</div>

<div class="saq-box saq-why">
  <p class="saq-box-label">Waarom dit artikel</p>
  <p>Sommige kennis zit in mensen, niet in boeken. Hoe je een zender van 100 jaar oud opstart, hoe je een raam wikkelt voor een frequentie die je radio niet eens kan ontvangen, hoe je een "V" hoort in de ruis. Eddy hield die kennis jarenlang levend. De vrijwilligers in Grimeton houden de machine levend. Het stap voor stap opschrijven, zonder enige voorkennis te veronderstellen, is mijn kleine bijdrage om te zorgen dat het niet verloren gaat.</p>
</div>

<nav class="saq-toc">
  <strong>Inhoud</strong>
  <ol>
    <li><a href="#nl-what">Wat is SAQ, in één minuut</a></li>
    <li><a href="#nl-history">Korte geschiedenis, van 1924 tot vandaag</a></li>
    <li><a href="#nl-machine">Hoe de machine 17,2 kHz maakt</a></li>
    <li><a href="#nl-keying">Hoe je 200 kW seint met een seinsleutel</a></li>
    <li><a href="#nl-grimeton-antenna">De antenne van Grimeton</a></li>
    <li><a href="#nl-ritual">Een zender van 100 jaar opstarten</a></li>
    <li><a href="#nl-loop">Waarom een klein raam 17,2 kHz kan horen</a></li>
    <li><a href="#nl-build">Raamantenne van ON5JK: zo is ze gebouwd</a></li>
    <li><a href="#nl-aim">Het raam plaatsen en richten vanuit JO21EE</a></li>
    <li><a href="#nl-pc">Van antenne naar pc</a></li>
    <li><a href="#nl-software">Software: Spectrum Lab, SAQrx, Audacity, WebSDR</a></li>
    <li><a href="#nl-cw">Geen morse nodig om te starten, maar de kunst is je oor</a></li>
    <li><a href="#nl-report">Een luisterrapport sturen en de e-QSL krijgen</a></li>
    <li><a href="#nl-when">Wanneer kan je luisteren?</a></li>
    <li><a href="#nl-checklist">Checklist voor de uitzenddag</a></li>
    <li><a href="#nl-sources">Bronnen en beeldvermelding</a></li>
  </ol>
  <p class="saq-toc-add"><strong>Addendum:</strong> <a href="#nl-addendum">Technisch dossier met het bouwplan, de aansluiting van mijn ontvangstketen, afstemmen en richten</a></p>
</nav>

<h2 id="nl-what">1. Wat is SAQ, in één minuut</h2>
<ul>
  <li><strong>SAQ</strong> is de roepnaam van de zender van <strong>Grimeton Radio Station</strong>, bij Varberg aan de westkust van Zweden.</li>
  <li>Hij zendt uit op <strong>17,2 kHz</strong>. Dat is VLF (very low frequency), ver onder de middengolf. De golflengte is ongeveer <strong>17,4 km</strong>.</li>
  <li>De zender is niet elektronisch. Het is een <strong>Alexanderson-alternator</strong>: een enorme draaiende machine die het hoogfrequent signaal mechanisch opwekt. Het is de enige ter wereld die nog werkt.</li>
  <li>Hij kan alleen <strong>morse (CW)</strong> uitzenden, met de hand geseind door een telegrafist.</li>
  <li>Het station is sinds 2004 <strong>UNESCO Werelderfgoed</strong> en wordt draaiende gehouden door vrijwilligers van de Alexander Grimeton Friendship Association.</li>
  <li>Hij komt maar een paar keer per jaar in de lucht, vooral op <strong>Alexanderson Day</strong> (een zondag rond 2 juli) en op <strong>kerstavond</strong> 's morgens.</li>
  <li>Iedereen mag luisteren. In België ontvang je hem met een eenvoudige raamantenne en de geluidskaart van een pc. Luisteraars sturen een luisterrapport en krijgen een e-QSL.</li>
</ul>

<div class="saq-box saq-mean">
  <p class="saq-box-label">Alternator, geen dynamo</p>
  <p>In aankondigingen lees je soms "dynamo". Een dynamo maakt gelijkstroom. De machine in Grimeton maakt wisselstroom met 17.200 perioden per seconde. Daarom is het juiste woord alternator.</p>
</div>

<h2 id="nl-history">2. Korte geschiedenis, van 1924 tot vandaag</h2>
<p>Na de Eerste Wereldoorlog was er grote nood aan telegraafverkeer tussen Europa en Amerika, en de kabels konden het niet aan. Zweden wilde een eigen draadloze verbinding. Grimeton werd gekozen om het open landschap richting zee. Het station werd gebouwd van 1922 tot 1924, met <strong>twee</strong> Alexanderson-alternators van elk 200 kW, zodat de ene onderhouden kon worden terwijl de andere bleef werken.</p>
<ul>
  <li><strong>1 december 1924:</strong> start van de commerciële dienst. Berichten gaan over de Atlantische Oceaan naar het ontvangststation Riverhead op Long Island, New York. Antwoorden komen terug vanuit Rocky Point.</li>
  <li><strong>2 juli 1925:</strong> officiële inhuldiging door de Zweedse koning, in aanwezigheid van Ernst Alexanderson zelf. Het eerste officiële bericht ging naar de Amerikaanse president Calvin Coolidge, die antwoordde.</li>
  <li>Het station werd niet vanuit Grimeton zelf bediend. Berichten werden op ponsband gezet in een zogenaamde Amerika-kamer in Göteborg en per telefoonlijn naar Grimeton gestuurd.</li>
  <li>Een telegram was duur: één Zweedse kroon per woord, ongeveer een uurloon. Mensen gebruikten het voor huwelijken, overlijdens en zaken, niet om te babbelen.</li>
  <li>De techniek was bij de installatie al verouderd: buizenzenders en kortegolf namen het over. Vanaf 1938 werd kortegolf getest, rond 1945 liep bijna al het verkeer daarlangs.</li>
  <li>Tijdens de Tweede Wereldoorlog was Grimeton de enige telecomverbinding van Zweden met de rest van de wereld.</li>
  <li>De Zweedse marine gebruikte SAQ om ondergedoken onderzeeërs te bereiken, omdat VLF een eind in zeewater doordringt. Dat gebruik liep tot midden jaren 1990 en redde het station van de sloop.</li>
  <li>In 1960 werd één van de twee alternators weggehaald om plaats te maken voor kortegolfzenders. Veel onderdelen werden als reserve bewaard.</li>
  <li><strong>1996:</strong> het station wordt beschermd monument en de Alexander Grimeton Friendship Association wordt opgericht door oud-medewerkers en liefhebbers. <strong>2004:</strong> UNESCO Werelderfgoed.</li>
  <li><strong>2024:</strong> honderd jaar, gevierd op Alexanderson Day (30 juni 2024) en met een speciale uitzending op 1 december 2024.</li>
</ul>
<p>Grimeton is de laatste overlevende van een netwerk van grote trans-Atlantische langegolfstations met Alexanderson-alternators. Het staat ook op de lijst van IEEE Milestones. Mooi detail: op kerstavond 1906 gebruikte Reginald Fessenden een vroege Alexanderson-alternator voor een experimentele uitzending met kerstmuziek.</p>

<figure class="saq-fig">
  <img src="/assets/images/saq/grimeton-main-building.jpg" alt="Het hoofdgebouw van Grimeton Radio Station" loading="lazy">
  <figcaption>Het hoofdgebouw van Grimeton Radio Station, met erachter een log-periodische antenne uit de jaren 1960. Foto: Wikimedia Commons.</figcaption>
</figure>

<h2 id="nl-machine">3. Hoe de machine 17,2 kHz maakt</h2>
<p>De zender bestaat uit drie delen op één stalen sokkel, samen ongeveer 50 ton:</p>
<ol>
  <li>Een <strong>inductiemotor van 500 pk</strong> (ongeveer 370 kW) die 711,3 toeren per minuut draait. Hij heeft een zeldzame tweefasige wikkeling: in het noordoosten van de VS was tweefasestroom toen gebruikelijk. Het driefasige net wordt omgezet naar tweefase.</li>
  <li>Een <strong>tandwielkast</strong> die dat ongeveer drie keer sneller maakt, tot <strong>2115 toeren per minuut</strong>.</li>
  <li>De <strong>alternator</strong> zelf: de hoogfrequentgenerator.</li>
</ol>

<figure class="saq-fig">
  <img src="/assets/images/saq/grimeton-alternator-motor-tschuch.jpg" alt="De zenderset in Grimeton: alternator, tandwielkast en aandrijfmotor op één sokkel" loading="lazy">
  <figcaption>De volledige set op haar stalen sokkel: alternator, tandwielkast en aandrijfmotor. Foto: Gunther Tschuch, Wikimedia Commons, <a href="https://creativecommons.org/licenses/by/2.5/">CC BY 2.5</a>.</figcaption>
</figure>


<figure class="saq-fig">
  <img src="/assets/images/saq/saq-alternator-principle-nl.svg" alt="Vereenvoudigd principe van de Alexanderson-alternator: tand onder de pool geeft sterke flux, gleuf geeft zwakke flux" loading="lazy">
  <figcaption><span class="saq-figno">Fig. 1</span> Het principe, vereenvoudigd. Een vaste spoel gevoed met gelijkstroom maakt een magneetveld. Staat er een ijzeren tand van de rotor onder de pool, dan is het veld sterk. Staat er een gleuf, dan is het zwak. Dat stijgende en dalende veld wekt een wisselspanning op in de uitgangsspoelen. Tekening: ON3VZ.</figcaption>
</figure>

<p>Het hart van de alternator is een <strong>stalen schijf van 1,6 m diameter</strong>, ongeveer 7,5 cm dik aan de rand, met <strong>488 gleuven</strong> in de rand gefreesd. De schijf heeft <strong>helemaal geen wikkeling</strong>, dus geen sleepcontacten die bij hoge snelheid zouden slijten of vonken. De gleuven zijn opgevuld met messing (niet magnetisch) om de luchtwrijving te beperken. De luchtspleet tussen schijf en stator is maar ongeveer 1 mm.</p>
<p>Het magneetveld komt van een <strong>vaste veldspoel, gevoed met gelijkstroom</strong>. Aan beide kanten van de schijf zitten de statorkernen met <strong>64 ankerwikkelingen</strong>, elk goed voor ongeveer 100 V en 30 A. Telkens een ijzeren tand en daarna een gleuf met messing langs een wikkeling schuiven, gaat het magneetveld door die wikkeling van sterk naar zwak en terug. Eén passerende tand geeft één volledige periode wisselspanning. De frequentie is dus gewoon het aantal tanden maal het aantal toeren per seconde:</p>
<p class="saq-formula">488 tanden x 2115 tpm / 60 = <strong>17.202 Hz</strong></p>
<p>Zo maken een motor, een tandwielkast en een schijf een radiosignaal. Het toerental moet heel constant blijven, want elke verandering in toeren is meteen een verandering in frequentie. De vergunning laat 17,2 kHz plus of min 50 Hz toe. In de praktijk blijven de operators binnen enkele hertz.</p>
<p>Het toerental wordt geregeld met <strong>vloeistofweerstanden</strong>: grote tanks met water en natriumcarbonaat, met elektroden in de rotorkring van de motor. Hoger vloeistofniveau betekent minder weerstand. Een automatische snelheidsregeling voelt de frequentie en stuurt bij.</p>

<figure class="saq-fig saq-narrow">
  <img src="/assets/images/saq/grimeton-alternator-lindqvist.jpg" alt="De Alexanderson-alternator in de zenderhal van Grimeton" loading="lazy">
  <figcaption>De Alexanderson-alternator in de zenderhal van Grimeton. Foto: Hans Lindqvist, Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.</figcaption>
</figure>

<figure class="saq-fig">
  <img src="/assets/images/saq/saq-transmitter-chain-nl.svg" alt="Zenderketen van SAQ van net tot afgestemde antenne, met de seinsleutel die ingrijpt op motor, transformatoren en antenne" loading="lazy">
  <figcaption><span class="saq-figno">Fig. 2</span> De volledige keten. Grijs is voeding en aandrijving, oranje het hoogfrequent pad, groen het seinen. De seinsleutel grijpt op drie plaatsen tegelijk in. Tekening: ON3VZ.</figcaption>
</figure>

<p>De 64 kleine spanningen worden opgeteld in <strong>twee optel-transformatoren</strong>. Elk heeft 32 primaire wikkelingen en één secundaire wikkeling van ongeveer 2000 V. Beide secundaire wikkelingen voeden de antenne. Het maximale vermogen is 200 kW. Vandaag draait het station normaal op ongeveer 60 tot 80 kW, om de oude machine te sparen.</p>

<h2 id="nl-keying">4. Hoe je 200 kW seint met een seinsleutel</h2>
<p>Je kan geen 200 kW aan- en uitschakelen met een contact: dat zou vonken en verbranden. De ingenieurs van 1924 vonden een elegante oplossing zonder bewegende delen in het hoogfrequent pad. Online vond ik eerst verschillende tegenstrijdige uitleggen. Wat volgt is hoe de operators het zelf uitleggen tijdens hun livestreams.</p>
<ul>
  <li>De seinsleutel bedient een klein relais van ongeveer 1 watt. Dat stuurt een grotere contactor, die een nog grotere stuurt, en zo verder tot drie grote contactoren.</li>
  <li>Elke optel-transformator heeft een <strong>derde wikkeling</strong> tussen de primaire en de secundaire. Bij <strong>sleutel op</strong> (geen teken) krijgt die wikkeling <strong>250 V gelijkstroom</strong>. Daardoor raakt het ijzer verzadigd en wordt ongeveer 90 procent van de energie tegengehouden.</li>
  <li>Aan de antenne zitten twee <strong>transductoren</strong>: ijzerkernen met een gelijkstroomwikkeling die werken als regelbare spoelen in de afstemming van de antenne. Bij sleutel op zetten ze de antenne naast haar resonantie, zodat de resterende 10 procent nauwelijks naar buiten gaat. Een gevoelige ontvanger dichtbij hoort nog een zwakke draaggolf.</li>
  <li>Bij <strong>sleutel neer</strong> wordt de gelijkstroom geblokkeerd: de transformatoren laten alles door en de antenne is in resonantie. Vol vermogen.</li>
  <li>Bij sleutel neer wordt de machine zwaarder belast en zou ze wat vertragen, waardoor de frequentie zakt. Daarom schakelt de sleutel ook een <strong>compensatieweerstand</strong> in de motorkring, om het toerental en dus de frequentie constant te houden.</li>
</ul>
<div class="saq-box saq-mean">
  <p class="saq-box-label">Een fabel verklaard</p>
  <p>Je leest soms dat "de sleutel het motortoerental verandert, zodat de frequentie buiten de band van de antenne valt". Zo werkt het niet. De sleutel grijpt wel in op de motor, maar om de frequentie <em>constant</em> te houden, niet om ze te verschuiven. Het echte seinen gebeurt in de transformatoren en de afstemming van de antenne.</p>
</div>
<p>De antenne is extreem smalbandig. Ze heeft tientallen milliseconden nodig om op te bouwen en uit te sterven. Daarom kan SAQ alleen morse uitzenden, nooit spraak. Een slecht afgestemde machine klinkt zelfs als een tjilp in plaats van een zuivere biep.</p>

<h2 id="nl-grimeton-antenna">5. De antenne van Grimeton</h2>
<p>Op 17,2 kHz zou een kwartgolfantenne meer dan 4 km hoog zijn. Dat kan niet, dus ontwierp Alexanderson een <strong>meervoudig afgestemde antenne</strong> (multiple tuned antenna):</p>
<ul>
  <li><strong>Zes stalen torens van 127 m</strong>, elk met een dwarsarm van 46 m. Ze waren decennialang de hoogste bouwwerken van Zweden.</li>
  <li>Tussen de torens lopen <strong>acht horizontale draden</strong> (oorspronkelijk twaalf), ongeveer <strong>2,3 km</strong> van de eerste tot de laatste toren.</li>
  <li>De horizontale draden verdelen vooral de energie. De straling komt van een <strong>verticale draad aan elke toren</strong>, met onderaan een grote afstemspoel.</li>
  <li>Onder de grond ligt een <strong>aardnet van ongeveer 200 km koperdraad</strong>. Een goede aarde is essentieel.</li>
  <li>De fijnafstemming gebeurt met een variometer (een regelbare spoel) in de zenderhal.</li>
</ul>
<p>Het rendement is laag naar moderne normen, maar was toen een grote stap: oorspronkelijk ongeveer 14 procent, tegenover zo'n 2 procent voor de antennes van die tijd. Door veroudering is het nu ongeveer 10 tot 12 procent. Van ongeveer 80 kW wordt dus ruwweg 8 kW echt uitgestraald. Volgens de operators zou je met maar één toren 1,2 MW nodig hebben in plaats van 200 kW, voor hetzelfde signaal in New York.</p>
<p>Regen verandert de resonantie van de antenne. Daarom laat een ponsband voor de boodschap een tijdje <strong>VVV DE SAQ</strong> lopen: om de antenne op te warmen en te drogen en de machine tot rust te laten komen. De operators vertalen VVV lachend als "hallo".</p>

<figure class="saq-fig saq-tall">
  <img src="/assets/images/saq/grimeton-antenna-towers.jpg" alt="De antennetorens van 127 m in Grimeton" loading="lazy">
  <figcaption>Twee van de zes torens van 127 m, met de dwarsarmen die de antennedraden dragen. Foto: Wikimedia Commons (Grimetonmasterna.jpg), <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.</figcaption>
</figure>

<h2 id="nl-ritual">6. Een zender van 100 jaar opstarten</h2>
<p>Wie een livestream bekijkt, ziet het opstarten live. Het duurt ongeveer een half uur, en elke stap gebeurt met de hand, op het gehoor en op gevoel. Op basis van vier livestreams (2024 tot 2026) gaat het ritueel zo:</p>
<ol class="saq-ritual">
  <li>Alle smeerpunten controleren.</li>
  <li>Hoogspanning op afstand inschakelen, na controle dat niemand bij het buitenschakelveld staat.</li>
  <li>Het bedieningspaneel onder spanning zetten. Het alarm gaat af: geen oliedruk, geen waterdruk.</li>
  <li>De koelwaterpomp ontluchten door te luisteren tot er geen lucht meer komt, starten, en de zware afsluiter een twintigtal slagen opendraaien tot ongeveer 2 bar. Luisteren naar cavitatie.</li>
  <li>Het waterniveau in de vloeistofweerstanden controleren en hun circulatiepompen starten, met isolerende handschoenen.</li>
  <li>De hulp-oliepomp starten. Het alarm stopt.</li>
  <li>De aandrijfmotor starten. De stroom stijgt eerst tot ongeveer 140 à 150 A en zakt dan langzaam naar ongeveer 80 A.</li>
  <li>Nieuw alarm, "oliedruk te hoog": de interne pomp in de tandwielkast heeft het overgenomen. De hulp-oliepomp gaat uit.</li>
  <li>De gelijkstroomgeneratoren inschakelen. De motor krijgt volle spanning en versnelt.</li>
  <li>Het vloeistofniveau in de start- en compensatieweerstand verhogen.</li>
  <li>De alternator magnetiseren. De automatische snelheidsregeling neemt over, met 17.200 Hz als doel.</li>
  <li>De ventilator starten. Die is zeer luid, maar koelt de contactoren zodat hun contacten niet aan elkaar lassen.</li>
  <li>Een motorgestuurde messchakelaar verbindt de alternator met de antenne.</li>
  <li>Testsleutel en afstemmen met de variometer en de compensatieweerstand.</li>
  <li>De ponsband "VVV DE SAQ" laten lopen om de antenne te drogen.</li>
  <li>Op het uur: de telegrafist seint de boodschap met de hand.</li>
</ol>
<p>Na de uitzending gaan het veld en de motor uit. De schijf van ongeveer anderhalve ton draait nog zo'n negen minuten uit. Pas als alle assen stilstaan, wordt alles uitgeschakeld. Een operator vatte het goed samen: als je te veel hendels tegelijk verandert, ben je snel de weg kwijt.</p>

<div class="saq-box saq-why">
  <p class="saq-box-label">Kennis doorgeven, ook in Grimeton</p>
  <ul>
    <li>De vereniging telt ongeveer 700 leden. Vrijwilligers komen elke derde week samen om te poetsen, olie- en waterlekken te herstellen, lampen te vervangen en metingen te doen, om de machine beter te begrijpen.</li>
    <li>Elke zomer is er een tweedaagse cursus over het ontwerp en de bediening van de alternator. Geen voorkennis nodig.</li>
    <li>Het bedradingsschema in de relaisgang is ongeveer drie meter lang.</li>
    <li>Toen een ponsbandlezer het begaf, schonken luisteraars uit Duitsland en Nederland er twee nieuwe.</li>
    <li>In 2025 organiseerde Grimeton zelfs een wetenschappelijke workshop, omdat sommige functies van de machine nog altijd met moderne metingen bestudeerd worden.</li>
  </ul>
</div>

<h2 id="nl-loop">7. Waarom een klein raam 17,2 kHz kan horen</h2>
<h3>Hoe VLF zich voortplant</h3>
<p>Op 17,2 kHz is de golf ongeveer 17,4 km lang. Zulke lange golven reizen tussen het aardoppervlak en de lagere lagen van de ionosfeer, als in een reusachtige golfgeleider. Het signaal volgt de kromming van de aarde en is zeer stabiel. Daarom wordt SAQ, met maar enkele kW echt uitgestraald, in heel Europa gehoord en soms zelfs tot in Alaska en Tasmanië. Hoboken ligt ongeveer 840 km van Grimeton, dus voor ons is het een relatief sterk signaal.</p>
<h3>Magnetisch, niet elektrisch</h3>
<p>Een radiogolf heeft een elektrisch en een magnetisch deel. Een raam dat piepklein is tegenover de golflengte (1 meter tegenover 17.400 meter) reageert vooral op het <strong>magnetische deel</strong>. Eddy noemt het magnetische ontvangst. Het principe is hetzelfde als bij een transformator of een fietsdynamo:</p>
<ul>
  <li>Het magneetveld van de golf verandert 17.200 keer per seconde.</li>
  <li>Als dat veranderende veld <strong>door</strong> het raam gaat, wekt het een kleine spanning op in de draad (wet van Faraday).</li>
  <li>De spanning wordt groter met het <strong>aantal windingen</strong>, de <strong>oppervlakte</strong> van het raam en de sterkte van het veld. Daarom heeft het raam van ON5JK 25 windingen in plaats van één.</li>
</ul>
<h3>Afstemmen: waarom de condensator telt</h3>
<p>De spoel van het raam (ongeveer 1,6 mH, gemeten door Eddy) en een condensator (60 nF) vormen een <strong>resonantiekring</strong>. Op haar resonantiefrequentie bouwt de kring de spanning veel sterker op dan op andere frequenties. Dat heeft twee voordelen:</p>
<ul>
  <li><strong>Meer signaal</strong> op 17,2 kHz.</li>
  <li><strong>Minder van al de rest</strong>: Eddy mat dat het niveau 20 dB lager ligt op 9,6 kHz en op 30 kHz (Fig. 8). Bromharmonischen, andere zenders en veel ruis worden onderdrukt voor ze de geluidskaart bereiken.</li>
</ul>
<p>In Eddy's ervaring ontvangt een afgestemd raam veel beter dan een miniwhip of eender welke draad. In de praktijk is een magnetisch raam ook vaak stiller dicht bij huizen, omdat veel lokale storing vooral elektrisch is.</p>
<h3>Richtingsgevoelig: een acht</h3>
<p>Het magneetveld van de golf ligt horizontaal en haaks op de richting waarin de golf reist. Het raam vangt het meest op als dat veld er recht doorheen gaat. Vertaald naar de praktijk:</p>
<ul>
  <li><strong>Maximum</strong> als de zender <strong>in het vlak van het raam</strong> ligt. Sta je achter het raam en kijk je naar Grimeton, dan zie je het raam van de zijkant, als een dunne lijn.</li>
  <li><strong>Minimum (nul)</strong> als de zender tegen de <strong>voorkant</strong> van het raam kijkt.</li>
  <li>Het patroon is een acht: twee brede maxima en twee scherpe nulpunten. Voor en achter zijn gelijk, dus 35 graden en 215 graden geven hetzelfde resultaat.</li>
</ul>

<figure class="saq-fig">
  <img src="/assets/images/saq/saq-loop-aiming-nl.svg" alt="Bovenaanzicht van het raam gericht op 35 graden naar Grimeton, met achtvormig patroon" loading="lazy">
  <figcaption><span class="saq-figno">Fig. 3</span> Bovenaanzicht. Het vlak van het raam (groen) wijst op 35 graden naar Grimeton. Het patroon (oranje) heeft zijn maxima langs het vlak en scherpe nulpunten haaks erop. Tekening: ON3VZ.</figcaption>
</figure>

<h2 id="nl-build">8. Raamantenne van ON5JK: zo is ze gebouwd</h2>
<p>Het raam dat ik adopteerde is exact het raam dat Eddy beschreef in CQ-QSO 05/06-2010 ("SAQ, De wondere wereld van weleer"). UBA-leden kunnen het origineel lezen in het <a href="https://www.uba.be/nl/onthaal/e-cq-qso/cq-qso">CQ-QSO-archief</a>. Hij werd geïnspireerd door het artikel "Logging SAQ" van ON5EX in CQ-QSO 3-4/2008, en hij bedankt Guido ON6RL en Luc ON4AOL die hem er eigenlijk toe brachten. Zijn bouw, in zijn eigen volgorde:</p>

<h3>Het kruis</h3>
<ul>
  <li>Houten latjes van ongeveer 7 x 35 mm, overschot van wandbekleding: vier van 56 cm en twee van 112 cm.</li>
  <li>Een kernblokje uit een balkje van 50 x 50 mm. Plat op tafel worden de vier latjes van 56 cm tegen de vier zijden van het blokje gelijmd: zo ontstaat het kruis.</li>
  <li>Op ongeveer 30 cm van het centrum krijgt elke lat een klein gaatje. Een nylon draadje door de gaatjes, met knoopjes, houdt het kruis exact haaks. Controleer door de zijden te meten.</li>
  <li>De twee lange latten van 112 cm komen evenwijdig op het blokje. Zij vormen de bevestiging op de mast.</li>
</ul>
<figure class="saq-fig saq-pair">
  <div><img src="/assets/images/saq/saq-eddy-fig2-cross-centre.jpg" alt="Centrum van het houten kruis met het kernblokje en de lange latten" loading="lazy"><span class="saq-label">Fig. 4</span></div>
  <div><img src="/assets/images/saq/saq-eddy-fig3-winding-guide.jpg" alt="Hoek van het raam met een plastic buisje met schroefdraad als wikkelgeleider" loading="lazy"><span class="saq-label">Fig. 5</span></div>
  <figcaption>Fig. 4: het centrum van het kruis. Fig. 5: een hoek met het plastic buisje met schroefdraad dat de 25 windingen uit elkaar houdt. Foto's: Eddy ON5JK, CQ-QSO 05/06-2010.</figcaption>
</figure>

<h3>De wikkeling</h3>
<ul>
  <li>Draad: oude transformatordraad (gelakt koperdraad).</li>
  <li>Afstandhouders: vier stukjes plastic installatiebuis van 5/8 duim met M16-schroefdraad erop getapt, goed voor ongeveer 25 groefjes: 25 windingen. Met de huidige metrische buis: M20-schroefdraad op 20 mm buis.</li>
  <li>De stukjes worden in de lengte doorgezaagd, over de uiteinden van de latten geklemd en vastgelijmd.</li>
  <li>Begin en einde van de spoel gaan door twee kleine gaatjes in de onderste lat, twee keer door het gaatje om ze vast te zetten.</li>
  <li>Gemeten zelfinductie: 1,6 mH.</li>
</ul>

<h3>Aansluitdoosje en afstemming</h3>
<ul>
  <li>Een klein plastic doosje aan de onderste punt bevat de afstemcondensatoren, parallel over de spoel, en een BNC-connector. Een messing moer en een stukje plastic buis maken de connector waterdicht.</li>
  <li>Eddy's werkwijze: zelfinductie meten, de condensator voor 17,2 kHz berekenen, en dan fijnregelen door te meten. Hij stuurde een signaal van een LF-generator via een serieweerstand van 2 kOhm in het raam en mat de spanning erover met een millivoltmeter op verschillende frequenties.</li>
  <li>Resultaat: 33 nF + 27 nF = <strong>60 nF</strong>, met de piek op 17,2 kHz (Fig. 8).</li>
</ul>
<figure class="saq-fig saq-pair">
  <div><img src="/assets/images/saq/saq-eddy-fig4-feed-box.jpg" alt="Onderste punt van het raam met het aansluitdoosje" loading="lazy"><span class="saq-label">Fig. 6</span></div>
  <div><img src="/assets/images/saq/saq-eddy-fig5-boxes-coax.jpg" alt="Afstemdoosje en versterkerdoosje op de steunlat met coax" loading="lazy"><span class="saq-label">Fig. 7</span></div>
  <figcaption>Fig. 6: de onderste punt met de doorvoer en het afstemdoosje. Fig. 7: later kwam er een tweede doosje met een FET-versterker bij. Foto's: Eddy ON5JK, CQ-QSO 05/06-2010.</figcaption>
</figure>
<figure class="saq-fig saq-narrow">
  <img src="/assets/images/saq/saq-eddy-fig6-resonance-curve.jpg" alt="Gemeten resonantiecurve van het raam met een piek op 17,2 kHz" loading="lazy">
  <figcaption><span class="saq-figno">Fig. 8</span> Eddy's gemeten resonantiecurve: piek op 17,2 kHz, ongeveer 20 dB lager op 9,6 en 30 kHz. Grafiek: Eddy ON5JK, CQ-QSO 05/06-2010.</figcaption>
</figure>

<h3>De optionele versterker</h3>
<p>Later voegde Eddy een FET-versterker toe, gebaseerd op de Miniwhip van PA0RDT, zonder het kleine antenneplaatje. Het raam is via 56 nF aan de versterker gekoppeld, zodat het raam zelf (ongeveer 2 kOhm uitgangsimpedantie) niet meer belast wordt. De versterker krijgt 9 à 12 V gelijkspanning via de coax; met een regelbare adapter kan je de gevoeligheid een beetje regelen. Eddy benadrukt dat goede ontvangst ook zonder kan. Hoe ik de hele ontvangstketen aansluit, met een schema en foto's van de echte onderdelen, staat in <a href="#nl-chain">Addendum B</a>.</p>

<figure class="saq-fig saq-narrow">
  <img src="/assets/images/saq/saq-eddy-fig7-finished-loop.jpg" alt="Eddy's afgewerkte ruitvormige raamantenne voor een garagepoort" loading="lazy">
  <figcaption><span class="saq-figno">Fig. 9</span> Het afgewerkte raam, als ruit gemonteerd. Het frame meet 107 cm van punt tot punt; Eddy's tweede raam meet 127 cm. Foto: Eddy ON5JK, CQ-QSO 05/06-2010.</figcaption>
</figure>

<h2 id="nl-aim">9. Het raam plaatsen en richten vanuit JO21EE</h2>
<div class="saq-box saq-steps">
  <p class="saq-box-label">Richting vanuit Hoboken (JO21EE)</p>
  <p>Grimeton ligt op ongeveer <strong>35 graden</strong> (noordoost), op ongeveer <strong>840 km</strong> (grootcirkel, berekend vanuit het midden van JO21EE). Het vlak van het raam moet naar 35 graden wijzen, wat hetzelfde is als 215 graden.</p>
</div>
<h3>Waar zet je het</h3>
<ul>
  <li><strong>Hoog en buiten</strong> is het best. Eddy klemde de draagbuis aan de balustrade van zijn tuintrap, op ongeveer 6 m.</li>
  <li><strong>Weg van storingsbronnen:</strong> hoogspanningslijnen, omvormers van zonnepanelen, LED-voedingen, laders en de pc zelf.</li>
  <li><strong>Draaibaar:</strong> het raam zit op een aluminium buis van 50 cm die in of over de mast schuift, zodat je het kan draaien. Dat is essentieel.</li>
</ul>
<h3>Zo richt je het, stap voor stap</h3>
<ol>
  <li><strong>Grof richten met een kompas.</strong> Open een kompas-app op je gsm, ga achter het raam staan en kijk naar 35 graden. Draai het raam tot je het van de zijkant ziet. De magnetische declinatie in Hoboken is ongeveer 2,6 graden oost, dus 35 graden ware noord is ongeveer 32 graden op een magnetisch kompas. Dat is klein genoeg om hier te negeren.</li>
  <li><strong>Of gebruik een kaart.</strong> Trek op een online kaart een lijn van je huis naar Grimeton, kies een herkenningspunt op die lijn (een kerktoren, een kraan) en richt de zijkant van het raam erop.</li>
  <li><strong>Fijnregelen op het nulpunt.</strong> Nulpunten zijn veel scherper dan maxima. Draai tijdens de VVV-periode het raam langzaam tot SAQ bijna verdwijnt uit de waterval. Onthoud die stand en draai het raam precies 90 graden. Nu zit je op het maximum.</li>
  <li><strong>Test voor de grote dag.</strong> Andere VLF-zenders zenden continu uit. Het Duitse marinestation DHO38 op 23,4 kHz ligt op ongeveer 45 graden vanuit Hoboken, op zo'n 300 km. Het zendt data, dus je ziet het als een brede band in de waterval, niet als morse. Het zit aan de bovengrens van een geluidskaart op 48 kHz, dus misschien heb je 96 kHz nodig om het te zien. De nulpuntmethode erop oefenen is een goede generale repetitie.</li>
</ol>

<p>Thuis afstemmen en een gemakkelijke manier om de richting eenmalig in te stellen en te markeren staan in <a href="#nl-tune">Addendum C</a>.</p>

<h2 id="nl-pc">10. Van antenne naar pc</h2>
<figure class="saq-fig">
  <img src="/assets/images/saq/saq-receive-chain-nl.svg" alt="Ontvangstketen van afgestemd raam via coax en transformator naar geluidskaart, software en je oren" loading="lazy">
  <figcaption><span class="saq-figno">Fig. 10</span> De ontvangstketen. Geen radio nodig: de geluidskaart van de pc is de ontvanger. Tekening: ON3VZ.</figcaption>
</figure>
<p>Mijn eigen aansluiting, met een schema en foto's van de echte onderdelen, staat in <a href="#nl-chain">Addendum B</a>.</p>
<p>Geen gewone ontvanger gaat tot 17,2 kHz. Een geluidskaart wel: op een samplefrequentie van 48 kHz verwerkt ze frequenties tot ongeveer 24 kHz. Met de juiste software wordt de geluidskaart dus je ontvanger.</p>
<ul>
  <li><strong>Coax:</strong> RG-58 van het raam naar de shack. De eigen capaciteit van de coax telt mee in de afstemming, maar volgens Eddy maakt dat weinig uit.</li>
  <li><strong>Transformator:</strong> tussen coax en geluidskaart gebruikte Eddy een oude microfoontransformator van 600 / 10.000 ohm. Die transformeert de spanning op en scheidt de antenne galvanisch van de pc, wat de geluidskaart beschermt.</li>
  <li><strong>Eenvoudige alternatieve bescherming:</strong> twee kleine diodes antiparallel over de ingang (een tip van de Duitse DARC).</li>
  <li><strong>Microfoon- of lijningang?</strong> De bronnen zijn het niet eens. De vereniging en DL4YHF raden de microfooningang aan met de versterking op maximum; anderen verkiezen line-in. Probeer beide. Sommige ingebouwde ingangen filteren alles boven ongeveer 16 tot 20 kHz weg. Zie je helemaal geen ruis rond 17 kHz, probeer dan de andere ingang of een USB-geluidskaart.</li>
</ul>
<div class="saq-box saq-steps">
  <p class="saq-box-label">Instellingen van de geluidskaart in Windows, stap voor stap</p>
  <ol>
    <li>Steek de antennekabel in de ingang van de geluidskaart.</li>
    <li>Open Instellingen, Systeem, Geluid. Kies onder Invoer de ingang die je gebruikt en open de eigenschappen. (In oudere Windows: rechtsklik op het luidsprekericoon, Geluiden, tabblad Opnemen, kies de ingang, Eigenschappen.)</li>
    <li>Zet de indeling op <strong>48.000 Hz</strong> (of 96.000 Hz als dat kan). In het klassieke venster staat dat onder het tabblad Geavanceerd, Standaardindeling.</li>
    <li>Schakel alle <strong>geluidsverbeteringen</strong>, ruisonderdrukking en automatische versterking uit. Die kunnen net het signaal wegfilteren dat je zoekt.</li>
    <li>Zet het invoervolume hoog. Spectrum Lab kan de Windows-mixer zelf niet regelen, dus dat gebeurt hier.</li>
  </ol>
  <p>Menunamen verschillen een beetje tussen Windows-versies.</p>
</div>

<h2 id="nl-software">11. Software: Spectrum Lab, SAQrx, Audacity, WebSDR</h2>
<h3>Spectrum Lab (DL4YHF), wat Eddy gebruikt</h3>
<p>Gratis, van Wolfgang Buescher, DL4YHF. Het toont het spectrum als een <strong>waterval</strong>, waarop je de morse letterlijk ziet verschijnen als korte en lange streepjes.</p>
<ol>
  <li>Download het van de website van DL4YHF en installeer het.</li>
  <li>Laad het kant-en-klare SAQ-profiel <strong>SaqRcvr1.usr</strong>, meegeleverd sinds versie 1.65. In de beschrijving van DL4YHF zelf (uit 2001) staat dat onder het menu Quick Settings, User defined menus, Import. In de huidige versie kunnen de menunamen anders zijn.</li>
  <li>Het profiel mengt 17,2 kHz omlaag naar een hoorbare <strong>toon van 650 Hz</strong> (lokale oscillator op 16.550 Hz) en filtert met een bandbreedte van 100 Hz.</li>
  <li>Zoek de lijn op 17,2 kHz in de waterval. Fijnafstemmen doe je door de rode markering op de frequentieschaal te verslepen.</li>
  <li>Rode blokken in het circuitvenster betekenen dat de pc te traag is of dat de geluidskaart niet ondersteund wordt.</li>
</ol>
<figure class="saq-fig saq-narrow">
  <img src="/assets/images/saq/saq-eddy-fig8-waterfall-2009.jpg" alt="Waterval in Spectrum Lab van SAQ op kerstavond 2009 met zichtbare punten en strepen" loading="lazy">
  <figcaption><span class="saq-figno">Fig. 11</span> SAQ in Spectrum Lab op kerstavond 2009, door Eddy ontvangen met dit raam: morse 25 tot 30 dB boven de ruis. Je kan de punten en strepen op het scherm lezen. Schermafdruk: Eddy ON5JK, CQ-QSO 05/06-2010.</figcaption>
</figure>

<h3>SAQrx (SM6LKM), de eenvoudigste</h3>
<p>Geschreven door Johan, SM6LKM, voor de kerstuitzending van 2006. Eén bestand, geen installatie, er wordt niets in het register geschreven. Een geluidskaartontvanger van 0 tot 22 kHz in USB, met filters van 300, 1000 of 2400 Hz. Stem af op 17,2 kHz en je hoort de morse als een toon. Er is ook een uitgebreide versie van SWL Roland, met hogere samplefrequenties en opname naar een .wav-bestand.</p>

<h3>Audacity, als je alleen wil opnemen</h3>
<ol>
  <li>Neem op met 48.000 samples per seconde (minstens 44.100).</li>
  <li>Gebruik Analyseren, Spectrum tekenen: zoek een piek op 17.200 Hz.</li>
  <li>Filter rond die piek en verschuif de toonhoogte van 17.200 Hz naar ongeveer 750 Hz.</li>
  <li>Luister, of lees de streepjes visueel.</li>
</ol>

<h3>Geen antenne? Gebruik een WebSDR</h3>
<p>De WebSDR van de Universiteit Twente (Nederland) gaat tot in VLF. Tik 17.2 in als frequentie, kies CW smal en zet het contrast van de waterval hoog. Het officiële rapportformulier laat dat uitdrukkelijk toe, zolang je "Web- or Kiwi-SDR &amp; remote antenna" aanduidt. En je kan de machine altijd aan het werk zien op de YouTube-livestream van de vereniging.</p>

<h2 id="nl-cw">12. Geen morse nodig om te starten, maar de kunst is je oor</h2>
<p><strong>Je hoeft geen morse te kennen om naar SAQ te luisteren.</strong> Je kan de uitzending opnemen, naar de waterval kijken en een rapport sturen. Je rapport is welkom, ook als je niets hoorde.</p>
<p>Maar hier mag ik eerlijk zijn: de echte ervaring is het zelf lezen. De boodschap wordt met de hand geseind door een telegrafist, aan ongeveer 15 woorden per minuut, met een menselijk ritme. Dat is dezelfde morse die in 1924 de Atlantische Oceaan overstak. Ze horen en in je eigen hoofd omzetten in letters verbindt je met honderd jaar operators.</p>
<div class="saq-box saq-steps">
  <p class="saq-box-label">Zo bereid je je voor, ook als beginner</p>
  <ol>
    <li><strong>Leer eerst de opening.</strong> Elke uitzending begint met VVV DE SAQ. Dat zijn maar vijf tekens:
      <span class="saq-morse">V <code>...-</code> &nbsp; D <code>-..</code> &nbsp; E <code>.</code> &nbsp; S <code>...</code> &nbsp; A <code>.-</code> &nbsp; Q <code>--.-</code></span>
      Leer ze als klanken (di di di dah), niet als punten en strepen op papier.</li>
    <li><strong>Oefen met een Koch-trainer</strong> in de weken ervoor. Zie mijn artikel over <a href="/2026/03/24/learning-cw/">CW leren</a> (in het Engels).</li>
    <li><strong>Schrijf op de dag zelf op wat je hoort,</strong> letter per letter, met een open plek waar je er een mist. Stop niet als je iets mist; ga gewoon verder.</li>
    <li><strong>Neem alles op</strong> (Spectrum Lab, SAQrx of Audacity), zodat je opnieuw kan luisteren.</li>
    <li><strong>Pas achteraf</strong> vergelijk je met een decoder (fldigi of een CW-decoder-app) of met de gepubliceerde tekst. De decoder is je controle, niet je oren.</li>
  </ol>
</div>
<p>Decoders hebben het vaak moeilijk met handgeseind ritme en statische ruis. Je hersenen zijn daar verrassend goed in. Elke letter die je zelf opvangt, is meer waard dan een perfecte afdruk.</p>

<h2 id="nl-report">13. Een luisterrapport sturen en de e-QSL krijgen</h2>
<p>De vereniging vraagt na elke uitzending luisterrapporten, ook "niet gehoord". Daarmee maken ze een lijst en een wereldkaart van luisteraars. Voor de uitzending van 16 november 2022 kregen ze 396 rapporten, waarvan 357 SAQ hoorden. Onder de vaste luisteraars is Hugo Matten uit Veurne, met een Beverage-antenne van 385 m.</p>
<ul>
  <li>Gebruik het <strong>officiële online formulier</strong>. De actuele link staat op alexander.n.se, bij de aankondiging van de uitzending. Alleen rapporten via het formulier krijgen gegarandeerd een e-QSL; e-mail of post niet.</li>
  <li><strong>Eén rapport</strong> per uitzenddag, ook als er twee uitzendingen waren.</li>
  <li>Het formulier blijft enkele weken open na de uitzending.</li>
</ul>
<table>
  <thead><tr><th>Veld</th><th>Wat vul je in</th></tr></thead>
  <tbody>
    <tr><td>E-mail, naam</td><td>Verplicht. Je krijgt een kopie van je antwoorden.</td></tr>
    <tr><td>Uitzending</td><td>Kies de uitzending. Eén rapport, ook bij twee uitzendingen op dezelfde dag.</td></tr>
    <tr><td>Straat, postcode, stad, land</td><td>Verplicht, voor de luisteraarskaart. Vul hier <strong>geen</strong> locator of coördinaten in.</td></tr>
    <tr><td>Roepnaam</td><td>Optioneel. Die wordt op je e-QSL gedrukt.</td></tr>
    <tr><td>Ontvangstkwaliteit</td><td>Vrije tekst: bijvoorbeeld RST 579, of "Unheard".</td></tr>
    <tr><td>Uitrusting</td><td>Kies één: Radio receiver &amp; local antenna, SDR- or Kiwi-SDR &amp; local antenna, of Web- or Kiwi-SDR &amp; remote antenna. Een geluidskaart met software telt als SDR, dus met een raam kies je "SDR- or Kiwi-SDR &amp; local antenna".</td></tr>
    <tr><td>Details uitrusting, bijkomende info</td><td>Optioneel: raam, geluidskaart, software, locator, links naar je opname of schermafdruk.</td></tr>
  </tbody>
</table>
<div class="saq-box saq-mean">
  <p class="saq-box-label">RST in één regel</p>
  <p>R = leesbaarheid (1 tot 5), S = sterkte (1 tot 9), T = toon (1 tot 9). 599 betekent perfect leesbaar, zeer sterk, zuivere toon. Wees eerlijk; een 449 met een echte opname zegt meer dan een 599 uit gewoonte.</p>
</div>

<h2 id="nl-when">14. Wanneer kan je luisteren?</h2>
<ul>
  <li><strong>Kerstavond, 24 december:</strong> de traditionele ochtenduitzending. In 2025 was het patroon: livestream 07:20 UTC, opstart 07:30 UTC, boodschap <strong>08:00 UTC</strong> (09:00 Belgische tijd). Enkele dagen vooraf waren er testuitzendingen, in de namiddag.</li>
  <li><strong>Alexanderson Day:</strong> een zondag rond 2 juli, meestal met een uitzending in de voor- en in de namiddag.</li>
  <li><strong>Speciale dagen:</strong> bijvoorbeeld VN-dag (24 oktober 2026) en verjaardagen zoals 1 december 2024.</li>
</ul>
<div class="saq-box saq-warn">
  <p class="saq-box-label">Stand van zaken bij het schrijven (15 november 2026)</p>
  <p>De kerstuitzending 2026 (donderdag 24 december) is <strong>nog niet officieel aangekondigd</strong>. Als de traditie gevolgd wordt, komt de boodschap om 08:00 UTC. Alexanderson Day 2027 zou dan op zondag 4 juli vallen, maar dat is mijn eigen berekening, geen aankondiging. Kijk altijd op alexander.n.se: uitzendingen kunnen kort vooraf gewijzigd of afgelast worden. Dit is levend erfgoed.</p>
</div>
<p>Tijdens veel uitzendingen is ook het amateurstation <strong>SK6SAQ</strong> actief op de HF-banden in CW en SSB, met een eigen QSL.</p>

<h2 id="nl-checklist">15. Checklist voor de uitzenddag</h2>
<div class="saq-box saq-check">
  <p class="saq-box-label">De dag ervoor</p>
  <ul>
    <li>Raam opgehangen, gericht op 35 graden, aansluitingen droog.</li>
    <li>Pc: geluidskaart op 48 kHz, verbeteringen uit, software gestart, ruis zichtbaar in de waterval.</li>
    <li>Testen op een andere VLF-zender of op de testuitzending van SAQ als die er is.</li>
    <li>Klok op UTC. Papier en potlood klaar.</li>
  </ul>
  <p class="saq-box-label">Tijdens de uitzending</p>
  <ul>
    <li>Start de opname ruim voor het opstarten.</li>
    <li>Tijdens VVV DE SAQ: frequentie en nulpunt fijnregelen, dan 90 graden terugdraaien.</li>
    <li>Noteer de tijden in UTC, een RST, de omstandigheden en de letters die je zelf las.</li>
    <li>Maak een schermafdruk van de waterval.</li>
  </ul>
  <p class="saq-box-label">Achteraf</p>
  <ul>
    <li>Vergelijk je notities met een decoder of de gepubliceerde tekst.</li>
    <li>Vul het officiële formulier in, één keer.</li>
    <li>Wacht op je e-QSL, en vertel iemand anders hoe het ging. Zo wordt kennis doorgegeven.</li>
  </ul>
</div>

<p>Dank je, Eddy, voor de antenne, het artikel en het duwtje. Ik hoop op kerstavond de VVV door de ruis te horen komen, en hier verslag uit te brengen.</p>
<p class="saq-sign">73 de ON3VZ</p>

<h2 id="nl-sources">16. Bronnen en beeldvermelding</h2>
<h3>Bronnen</h3>
<ul class="saq-sources">
  <li>Alexander Grimeton Friendship Association: <a href="https://alexander.n.se/en/">alexander.n.se</a> (zender, ontvangst, uitzendingen, forum, rapportformulier).</li>
  <li>Livestreams van de vereniging: Alexanderson Day 2024, kerstavond 2024, Alexanderson Day 2025, VN-dag 2026 (<a href="https://www.youtube.com/channel/UC-83S-l9JKD1iuhsXx3XQ3g">YouTube-kanaal</a>).</li>
  <li>Grimeton Radio Station, Werelderfgoed: <a href="https://grimeton.org/">grimeton.org</a>.</li>
  <li>Robert Petersson, "Generating 200 kW of CW in the 1920s", CWRF 2026, Lund.</li>
  <li>FHT, "History of antennas in Sweden".</li>
  <li>Eddy ON5JK, "SAQ, De wondere wereld van weleer", CQ-QSO 05/06-2010, pagina 22 en 23, in het <a href="https://www.uba.be/nl/onthaal/e-cq-qso/cq-qso">CQ-QSO-archief van de UBA</a> (enkel voor UBA-leden).</li>
  <li>ON5EX, "Logging SAQ", CQ-QSO 3-4/2008.</li>
  <li>DL4YHF, "Using a PC with soundcard as a VLF receiver" en Spectrum Lab: <a href="https://www.qsl.net/dl4yhf/spectra1.html">qsl.net/dl4yhf</a>.</li>
  <li>SM6LKM, SAQrx VLF receiver: <a href="https://sites.google.com/site/sm6lkm/saqrx-vlf-receiver">sites.google.com/site/sm6lkm</a>.</li>
  <li>WebSDR Universiteit Twente: <a href="http://websdr.ewi.utwente.nl:8901/">websdr.ewi.utwente.nl</a>.</li>
  <li>UBA-nieuws (ON4CAS) over de uitzendingen voor 100 jaar en kerst 2025; VERON-nieuws, 19 december 2022.</li>
  <li>Wikipedia: Grimeton Radio Station; Alexanderson alternator.</li>
</ul>
<h3>Beeldvermelding</h3>
<ul class="saq-sources">
  <li>Fig. 1, 2, 3, 10, A1 tot A4 en het bouwplan: tekeningen van ON3VZ voor dit artikel, naar het ontwerp van Eddy ON5JK.</li>
  <li>Fig. A5 en A6: foto's van ON3VZ.</li>
  <li>Fig. 4 tot 9 en 11: Eddy ON5JK, uit CQ-QSO 05/06-2010.</li>
  <li>Foto's van Grimeton: Hans Lindqvist (CC BY-SA 3.0), Gunther Tschuch (CC BY 2.5), Grimetonmasterna.jpg (CC BY-SA 3.0) en de foto van het hoofdgebouw, allemaal via Wikimedia Commons.</li>
</ul>
<p class="saq-small">Richting en afstand berekend vanuit het midden van locator JO21EE. Alle cijfers over de machine komen van de vereniging en haar operators; waar bronnen elkaar tegenspraken, gebruikte ik de cijfers van de operators zelf of hield ik de formulering bewust benaderend.</p>

<div class="saq-addendum" id="nl-addendum">
<div class="saq-addendum-head">
  <p class="saq-addendum-label">Addendum</p>
  <h2 id="nl-addendum-title">Technisch dossier</h2>
  <p>Alles hierboven is het verhaal. Dit is de werkplaats. Het is voor wie het raam wil bouwen, aansluiten en afstemmen. Je hebt er niets van nodig om van het artikel te genieten.</p>
  <ul class="saq-addendum-toc">
    <li><a href="#nl-buildplan">A. Bouwplan: de technische tekeningen</a></li>
    <li><a href="#nl-chain">B. Mijn ontvangstketen, stap voor stap aangesloten, met foto's</a></li>
    <li><a href="#nl-tune">C. Thuis afstemmen en richten op de dag zelf</a></li>
  </ul>
</div>
<!--BP-START-->
<h2 id="nl-buildplan">A. Bouwplan: de technische tekeningen</h2>
<p>Voor wie dit raam wil nabouwen, werkte ik Eddy's artikel uit tot een technisch bouwplan, zoals een ingenieur dat zou doen: een overzichtstekening met alle maten, detailtekeningen, een stuklijst met positienummers, het elektrisch schema, de ontwerpberekening, bouwstappen met een controle na elke stap, een afregelprocedure, foutzoeken en een eindcontrole.</p>
<div class="saq-langbar">
  <a href="/assets/files/ON3VZ-SAQ-Loop-Build-Plan-NL.pdf" download>Download bouwplan (Nederlands, pdf)</a>
  <a href="/assets/files/ON3VZ-SAQ-Loop-Build-Plan-EN.pdf" download>Download build plan (English, PDF)</a>
</div>
<figure class="saq-fig">
  <img src="/assets/images/saq/saq-loop-sheet1-nl.svg" alt="Overzichtstekening van de SAQ-raamantenne met vooraanzicht, zijaanzicht en stuklijst" loading="lazy">
  <figcaption><span class="saq-figno">Fig. A1</span> Overzichtstekening, blad 1 van 3. Tekening: ON3VZ, naar het ontwerp van Eddy ON5JK.</figcaption>
</figure>
<figure class="saq-fig">
  <img src="/assets/images/saq/saq-loop-sheet2-nl.svg" alt="Blad 2 van 3: details A kernblok, B draadgeleider, C mastklem, D afstemdoos." loading="lazy">
  <figcaption><span class="saq-figno">Fig. A2</span> Blad 2 van 3: details A kernblok, B draadgeleider, C mastklem, D afstemdoos. Tekening: ON3VZ, naar het ontwerp van Eddy ON5JK.</figcaption>
</figure>
<figure class="saq-fig">
  <img src="/assets/images/saq/saq-loop-sheet3-nl.svg" alt="Blad 3 van 3: elektrisch schema, meetopstelling en ontwerpgegevens." loading="lazy">
  <figcaption><span class="saq-figno">Fig. A3</span> Blad 3 van 3: elektrisch schema, meetopstelling en ontwerpgegevens. Tekening: ON3VZ, naar het ontwerp van Eddy ON5JK.</figcaption>
</figure>
<div class="saq-box saq-mean">
  <p class="saq-box-label">Drie dingen die de tekening blootlegde</p>
  <ul>
    <li><strong>De 107 cm verklaard.</strong> De vier armen van 56 cm zijn als een molenwiek tegen de zijden van het blok van 50 mm gelijmd, dus elk armuiteinde ligt op 535 mm van het centrum: 1070 mm van punt tot punt, precies de 107 cm die Eddy noemt.</li>
    <li><strong>Het blok is even diep als de buis breed.</strong> De twee lange latten zitten voor en achter het blok, en de mastbuis van 35 tot 36 mm zit ertussen geklemd. Latten, blok en buis vormen één sandwich.</li>
    <li><strong>Eerst berekenen, dan meten.</strong> De spoelformule geeft ongeveer 1,33 mH, Eddy mat 1,6 mH. Met 60 nF kom je dan uit op ongeveer 17,8 kHz en 16,2 kHz. De piek die Eddy gemeten heeft, ligt ertussen, op 17,2 kHz, en die meting telt. De gemeten curve komt overeen met een belaste Q van ongeveer 8, dus zo'n 2 kHz bandbreedte: breed genoeg om vergevingsgezind te zijn, smal genoeg om brom en andere zenders tegen te houden.</li>
  </ul>
</div>

<h3>1. Doel en documenten</h3>
<p>Dit dossier beschrijft de afgestemde raamantenne van Eddy ON5JK zo dat ze reproduceerbaar te bouwen, af te regelen en te controleren is. Het hoort bij de tekeningen in dit hoofdstuk:</p>
<div class="saq-tablewrap"><table><tr><th>Tekening</th><th>Inhoud</th></tr>
<tr><td>ON3VZ-SAQ-LOOP-01</td><td>Overzichtstekening: voor- en zijaanzicht 1:10, stuklijst, opmerkingen</td></tr>
<tr><td>ON3VZ-SAQ-LOOP-02</td><td>Details: A kernblok, B draadgeleider, C mastklem, D afstemdoos</td></tr>
<tr><td>ON3VZ-SAQ-LOOP-03</td><td>Elektrisch schema passief en actief, meetopstelling, ontwerpgegevens</td></tr></table></div>
<div class="saq-box saq-steps"><b>Bewijsniveau van elke waarde.</b> Waarden zonder haakjes komen uit het artikel. Waarden <b>(tussen haakjes)</b> zijn afgeleid (berekend uit bronwaarden) of een voorstel waar de bron niets zegt. Die laatste mag je aanpassen aan je materiaal.</div>

<h3>2. Ontwerp in het kort</h3>
<ul>
<li>Vier houten armen (pos. 1) als <b>molenwiek</b> tegen de vier zijden van een kernblok (pos. 2), allemaal in één vlak. Elke arm ligt over de volle 50 mm tegen het blok en steekt 510 mm uit.</li>
<li>Daardoor ligt elk armuiteinde op 535 mm van het centrum: <b>1070 mm van punt tot punt</b>. Dat is de "107 cm" waarmee Eddy deze antenne aanduidt. Tegenoverliggende armen liggen 57 mm zijwaarts verschoven: de "50 mm" die het artikel aanvaardbaar noemt.</li>
<li>De spoel (pos. 11) telt 25 windingen in de groeven van vier draadgeleiders (pos. 4) op de armuiteinden. De windingen liggen naast elkaar met een spoed van 2 mm, haaks op het raamvlak.</li>
<li>Twee steunlatten (pos. 3) zitten op voor- en achtervlak van het kernblok. De aluminium mastbuis (pos. 6) zit ertussen geklemd met twee bouten. Het kernblok is daarom <b>(35) mm</b> diep: precies de buisdiameter. Latten, blok en buis vormen zo één sandwich (detail C).</li>
<li>Elektrisch: een parallelkring L1 met C1 + C2 = 60 nF, via BNC en RG-58 naar de shack, en daar via een microfoontransformator 600 ohm / 10 kohm naar de geluidskaart. Optioneel een FET-buffer aan de antenne.</li>
</ul>

<h3>3. Ontwerpberekening</h3>
<div class="saq-tablewrap"><table><tr><th>Grootheid</th><th>Waarde</th><th>Herkomst</th></tr>
<tr><td>Armuiteinde vanaf centrum</td><td>560 - 25 = 535 mm</td><td>afgeleid</td></tr>
<tr><td>Draadpositie aan de punt</td><td>(ongeveer 543 mm, 8 mm buiten de lat)</td><td>afgeleid</td></tr>
<tr><td>Zijde van het raam (draad)</td><td>(769 mm)</td><td>afgeleid</td></tr>
<tr><td>Draad per winding / totaal</td><td>(3,08 m / 77 m; koop 90 m)</td><td>afgeleid</td></tr>
<tr><td>Oppervlak van het raam</td><td>(0,59 m²)</td><td>afgeleid</td></tr>
<tr><td>Zelfinductie berekend (Grover, vierkante spoel, 25 wdg, wikkelbreedte 50 mm)</td><td>(1,33 mH)</td><td>afgeleid</td></tr>
<tr><td>Zelfinductie gemeten door Eddy</td><td>1,6 mH</td><td>bron</td></tr>
<tr><td>Nodige C voor 17,2 kHz: C = 1 / ((2&pi;f)² L)</td><td>(53,5 nF bij 1,6 mH; 64 nF bij 1,33 mH)</td><td>afgeleid</td></tr>
<tr><td>Gebruikte C</td><td>33 nF + 27 nF = 60 nF</td><td>bron</td></tr>
<tr><td>Gemeten respons</td><td>piek 17,2 kHz; -20 dB op 9,6 en 30 kHz</td><td>bron</td></tr>
<tr><td>Belaste kwaliteitsfactor Q (uit de -20 dB-punten)</td><td>(ongeveer 8)</td><td>afgeleid</td></tr>
<tr><td>-3 dB bandbreedte = f0 / Q</td><td>(ongeveer 2 kHz)</td><td>afgeleid</td></tr>
<tr><td>Uitgangsimpedantie van het raam</td><td>ongeveer 2 kohm</td><td>bron</td></tr></table></div>
<p><b>Conclusie.</b> De berekende 1,33 mH en de gemeten 1,6 mH verschillen ongeveer 20 procent. Met 60 nF geven ze ongeveer 17,8 kHz en 16,2 kHz, terwijl de curve die Eddy gemeten heeft op 17,2 kHz piekt. Daarom geldt de regel van Eddy: <b>bereken als startpunt, regel af door te meten</b>.</p>

<h3>4. Stuklijst</h3>
<div class="saq-tablewrap"><table><tr><th>Pos</th><th>Aantal</th><th>Omschrijving</th><th>Materiaal / maat</th><th>Herkomst</th></tr>
<tr><td>1</td><td>4</td><td>Arm</td><td>Hout 7 x 35 x 560 mm</td><td>bron</td></tr>
<tr><td>2</td><td>1</td><td>Kernblok</td><td>Hout 50 x 50 mm, diepte (35)</td><td>bron, diepte afgeleid</td></tr>
<tr><td>3</td><td>2</td><td>Steunlat</td><td>Hout 7 x 35 x 1120 mm</td><td>bron</td></tr>
<tr><td>4</td><td>4</td><td>Draadgeleider</td><td>PVC-installatiebuis 5/8" met M16-draad (of 20 mm met M20), lengte (55), overlangs gezaagd</td><td>bron, lengte afgeleid</td></tr>
<tr><td>5</td><td>1</td><td>Schoorkoord</td><td>Nylon, (3 m)</td><td>bron</td></tr>
<tr><td>6</td><td>1</td><td>Mastbuis</td><td>Aluminium, diameter 35 tot 36 mm, 500 mm</td><td>bron</td></tr>
<tr><td>7</td><td>2 + 1</td><td>Bout, ringen, moer</td><td>Inox, doorlopend (M6 x 70); 1 extra als borgbout in de mast</td><td>bron, maat voorstel</td></tr>
<tr><td>8</td><td>1</td><td>Afstemdoos</td><td>Kunststof (ongeveer 100 x 80 x 50 mm, IP54)</td><td>bron, maat voorstel</td></tr>
<tr><td>9</td><td>1</td><td>BNC-chassisdeel</td><td>Met centrale moerbevestiging</td><td>bron</td></tr>
<tr><td>10</td><td>1</td><td>Regenkap</td><td>Messing slangmoer + ongeveer 100 mm kunststofbuis 1"</td><td>bron</td></tr>
<tr><td>11</td><td>1</td><td>Spoel L1</td><td>Gelakt koperdraad (transformatordraad), 25 windingen, (diameter 0,5 tot 0,8 mm)</td><td>bron, diameter voorstel</td></tr>
<tr><td>12</td><td>1 + 1</td><td>C1, C2</td><td>33 nF en 27 nF, (folie, 5 %, 100 V of meer); (set 1 tot 4,7 nF om bij te regelen)</td><td>bron, type voorstel</td></tr>
<tr><td>13</td><td>-</td><td>Coax</td><td>RG-58 met BNC-stekkers</td><td>bron</td></tr>
<tr><td>14</td><td>1</td><td>Microfoontransformator</td><td>600 ohm / 10 kohm, in de shack</td><td>bron</td></tr>
<tr><td>15</td><td>1</td><td>Versterkerdoos (optie)</td><td>FET-buffer volgens PA0RDT Miniwhip, zonder antenneplaatje; koppeling 56 nF; voeding 9 tot 12 V via coax</td><td>bron</td></tr>
<tr><td>16</td><td>-</td><td>Lijm, kit</td><td>Buitenlijm of montagekit (artikel: TEK7), silicone</td><td>bron</td></tr></table></div>

<h3>5. Zaaglijst en toleranties</h3>
<div class="saq-tablewrap"><table><tr><th>Onderdeel</th><th>Maat (mm)</th><th>Tolerantie / controle</th></tr>
<tr><td>4 armen</td><td>560 x 35 x 7</td><td>(&plusmn; 1). Gelijke lengte binnen de set is belangrijker dan de absolute maat.</td></tr>
<tr><td>2 steunlatten</td><td>1120 x 35 x 7</td><td>(&plusmn; 2)</td></tr>
<tr><td>Kernblok</td><td>50 x 50 x (35)</td><td>Diepte = buisdiameter, zodat de buis klemt.</td></tr>
<tr><td>Mastbuis</td><td>500, diameter 35-36</td><td>Recht, randen ontbramen.</td></tr>
<tr><td>4 draadgeleiders</td><td>(55) bij M16, (65) bij M20</td><td>Minstens 25 gave groeven; M16 spoed 2,0 mm geeft 50 mm, M20 spoed 2,5 mm geeft 62,5 mm.</td></tr>
<tr><td>Regenkap</td><td>(100), buis 1"</td><td>Open naar beneden, water moet weg kunnen.</td></tr></table></div>

<h3>6. Gereedschap</h3>
<p>Fijne zaag, winkelhaak, rolmaat, lijmklemmen; boormachine met boortjes 0,5 mm (spoeldraad), 2 tot 3 mm (koord) en voor de bouten; snijplaat M16 of M20 met bankschroef; soldeerbout, multimeter. Voor het afregelen: een LCR- of L/C-meter, een LF-generator, een weerstand van 2 kohm en een mV-meter of oscilloscoop. Eddy gebruikte de L/C-meter die in de sectie WLD gebouwd werd en een HP339A.</p>

<h3>7. Bouwstappen</h3>
<ol class="steps">
<li><b>Kernblok en armen droog passen (pos. 1, 2, detail A).</b> Leg het blok plat. Leg elke arm op zijn kant (35 mm hoog) tegen een andere zijde van het blok, met het armeinde gelijk met de hoek van het blok: zo draait het kruis als een molenwiek. <i>Controle:</i> tip tot tip in beide richtingen 1070 mm, gelijk binnen 2 mm.</li>
<li><b>Verlijmen.</b> Lijm de vier armen tegen het blok en klem tot de lijm uitgehard is. Houd alles plat op tafel, zodat de armen in één vlak liggen. <i>Controle:</i> geen lijm op de plaatsen waar de draad straks loopt.</li>
<li><b>Haaks zetten met koord (pos. 5).</b> Boor in elke arm op 300 mm van het centrum een gaatje van 2 tot 3 mm. Rijg het nylon koord rond, trek gelijkmatig aan en knoop vast. <i>Controle:</i> meet de vier zijden van de koordruit; ze zijn gelijk. Dan staat het kruis haaks.</li>
<li><b>Draadgeleiders maken (pos. 4, detail B).</b> Snijd op vier stukjes buis de draad over de volle lengte, zaag ze in de lengte doormidden, ontbraam de groeven. <i>Controle:</i> vier identieke helften met elk minstens 25 gave groeven.</li>
<li><b>Draadgeleiders plaatsen.</b> Trek elke helft wat open en klem ze over een armuiteinde, met de groeven haaks op het raamvlak. Zet vast met een beetje lijm. <i>Controle:</i> groef 1 ligt op alle vier punten aan dezelfde kant (bijvoorbeeld de voorkant).</li>
<li><b>Steunlatten en mastbuis (pos. 3, 6, 7, detail C).</b> Lijm of schroef de twee steunlatten op voor- en achtervlak van het kernblok, evenwijdig met de onderste arm en naar beneden gericht. Schuif de buis tussen de latten, zodat 250 mm onder de latten uitsteekt. Boor twee doorlopende gaten door lat, buis en lat en monteer de inox bouten. <i>Controle:</i> geen speling, buis in het verlengde van de onderste arm.</li>
<li><b>Gaatjes voor de spoeldraad.</b> Boor in de onderste arm, net boven de draadgeleider, twee gaatjes van 0,5 mm. <i>Controle:</i> de lakdraad kan er twee keer door zonder dat de lak beschadigt.</li>
<li><b>Spoel wikkelen (pos. 11).</b> Steek het begin van de draad twee keer door het eerste gaatje. Leg de eerste winding in groef 1 op alle vier punten, de tweede in groef 2, en zo verder tot 25. Houd de draad licht gespannen, laat geen windingen kruisen. Zet het einde vast in het tweede gaatje. <i>Controle:</i> 25 windingen, lak overal intact (meet met de multimeter: doorgang tussen begin en einde, geen contact met de buis of bouten).</li>
<li><b>Afstemdoos (pos. 8, 9, 10, detail D).</b> Monteer de doos op de steunlat ter hoogte van de onderste punt. Boor twee gaatjes van 0,5 mm voor de spoeldraden en een gat voor het BNC-chassisdeel. Plaats binnen twee soldeerlippen tegenover elkaar. Zet onder de doos de messing moer tussen doos en BNC, dicht af met lijm of silicone.</li>
<li><b>Bedraden (pos. 12).</b> Schraap of schuur de lak van de draadeinden en soldeer begin en einde elk op een soldeerlip. Soldeer C1 (33 nF) en C2 (27 nF) tussen de twee lippen, parallel over de spoel. Verbind de BNC-middenpen met de ene lip en de BNC-massa met de andere. Houd alle verbindingen kort.</li>
<li><b>Afdichten.</b> Schuif na het aansluiten van de coax de 1"-buis als regenkap over de messing moer. Maak een druppellus in de coax. <i>Controle:</i> water kan naar beneden weg, het gewicht van de coax trekt niet aan de BNC.</li>
<li><b>Optie: FET-buffer (pos. 15).</b> Een tweede doos onder de eerste, met een Miniwhip-print van PA0RDT zonder het antenneplaatje. Koppel de afgestemde kring via 56 nF aan de FET-ingang, voed met 9 tot 12 V via de coax (bias-T in de shack). Volg daarvoor een volledig, nagekeken Miniwhip-schema; het artikel geeft geen componentwaarden.</li>
</ol>

<h3>8. Afregelen op 17,2 kHz</h3>
<ol class="steps">
<li><b>Zelfinductie meten.</b> Meet L tussen begin en einde van de spoel, met de condensatoren losgekoppeld. Verwacht tussen 1,3 en 1,6 mH. Noteer de waarde.</li>
<li><b>Startcapaciteit berekenen.</b> C = 1 / ((2&pi; x 17200)² x L). Bij 1,6 mH is dat 53,5 nF. Eddy kwam na meten op 60 nF uit. Begin met 60 nF.</li>
<li><b>Meetopstelling (blad 3).</b> LF-generator via een serieweerstand van 2 kohm op de raamkring, mV-meter over de raamkring. Sluit de definitieve coax aan: die telt mee in de afstemming.</li>
<li><b>Sweepen.</b> Draai de generator langzaam van 9 naar 35 kHz en noteer bij elke kHz de spanning. Zoek de frequentie met de hoogste spanning.</li>
<li><b>Bijregelen.</b> Piek te laag: haal capaciteit weg. Piek te hoog: zet een kleine condensator (1 tot 4,7 nF) parallel. Herhaal tot de piek op 17,2 kHz ligt.</li>
<li><b>Controle.</b> Op 9,6 en 30 kHz hoort de spanning ongeveer 20 dB (factor 10) lager te liggen dan op de piek. Noteer L, C, coaxlengte, piekfrequentie en datum.</li>
</ol>
<div class="saq-box saq-steps">Geen meettoestellen? Dan kan je ook afregelen op het signaal zelf: kijk tijdens een testuitzending of bij een andere VLF-zender in de waterval van Spectrum Lab en kies de condensatorwaarde met het sterkste signaal.</div>

<h3>9. Installatie en richten</h3>
<ul>
<li>Monteer buiten en zo hoog als veilig kan; Eddy gebruikte ongeveer 6 m, met de draagbuis geklemd aan de balustrade van zijn tuintrap.</li>
<li>Schuif de vrije 250 mm buis in of over de draagmast en borg met een dwarsbout. De antenne moet kunnen draaien.</li>
<li>Vanuit JO21EE: <b>het vlak van het raam naar 35 graden</b> (of 215 graden, dat is hetzelfde). Fijnregelen op het nulpunt en dan 90 graden terugdraaien.</li>
<li>Ver van netleidingen, PV-omvormers, ledvoedingen en laders. Werk op hoogte met twee personen. Koppel de coax los bij onweer.</li>
</ul>

<h3>10. Foutzoeken</h3>
<div class="saq-tablewrap"><table><tr><th>Symptoom</th><th>Waarschijnlijke oorzaak</th><th>Actie</th></tr>
<tr><td>Geen doorgang tussen spoeleinden</td><td>Lak niet verwijderd, draadbreuk</td><td>Meet rechtstreeks op de draadeinden, herstel, ontlast de draad.</td></tr>
<tr><td>Piek onder 17,2 kHz</td><td>Te veel C, of meer L dan verwacht</td><td>Capaciteit verlagen.</td></tr>
<tr><td>Piek boven 17,2 kHz</td><td>Te weinig C</td><td>Kleine condensator parallel bijzetten.</td></tr>
<tr><td>Zeer brede, lage piek</td><td>Te zware belasting, vocht, kortgesloten winding</td><td>Meet zonder coax en trafo; kijk de doos en de windingen na.</td></tr>
<tr><td>Lijn op 15,625 kHz in de waterval</td><td>Beeldbuis-tv of schakelende voeding in de buurt</td><td>Draai het raam op die storing of schakel de bron uit.</td></tr>
<tr><td>Geen ruis boven 16 kHz in de waterval</td><td>Geluidskaartingang filtert hoge tonen weg</td><td>Andere ingang of USB-geluidskaart, samplefrequentie 48 kHz of meer.</td></tr>
<tr><td>Actieve trap oscilleert of ruist</td><td>Voeding, bias-T of opbouw</td><td>Eerst passief testen; versterkerschema nakijken.</td></tr></table></div>

<h3>11. Eindcontrole</h3>
<ul class="check">
<li>Armen haaks, in één vlak, 1070 mm punt tot punt; koord gespannen.</li>
<li>25 windingen in de groeven, niet gekruist, lak intact.</li>
<li>Spoeleinden mechanisch verankerd en goed gesoldeerd.</li>
<li>C1 en C2 parallel, waarden en eventuele bijregelcondensatoren genoteerd.</li>
<li>BNC, doos en regenkap trekontlast en waterdicht, opening naar beneden.</li>
<li>Mastbuis met twee bouten vast, 250 mm vrij, borgbout aanwezig, antenne draaibaar.</li>
<li>Resonantie met de definitieve coax gemeten op 17,2 kHz.</li>
<li>Bij de actieve optie: voedingsspanning en polariteit gecontroleerd en gelabeld.</li>
</ul>

<h3>12. Bronnen en revisie</h3>
<p>Eddy ON5JK (sectie WLD), "SAQ, De wondere wereld van weleer", CQ-QSO 05/06-2010, p. 22-23 (UBA-leden: CQ-QSO-archief op uba.be). Inductantieformule: F. W. Grover, Inductance Calculations, vierkante meerlaagspoel (formule volgens Rosa/Grover). Miniwhip: PA0RDT. Revisie A, 16 november 2026: eerste uitgave. Volledig artikel en uitleg over SAQ: on3vz.github.io, blog "SAQ Grimeton".</p>
<!--BP-END-->

<h2 id="nl-chain">B. Mijn ontvangstketen, stap voor stap aangesloten</h2>
<p>Bij het raam zat een handvol losse onderdelen: een blauw doosje, een koperen buis, een splitter, een grijze kabel en een stekkervoeding. Zo sluit ik ze aan, van de antenne tot de laptop. Fig. A4 toont de keten en de foto's tonen de echte onderdelen. Een vraagteken betekent dat het mijn lezing van een onderdeel is. Die bevestig ik door te meten voor ik de antenne aansluit, zie de controles hieronder.</p>
<figure class="saq-fig">
  <img src="/assets/images/saq/saq-chain-nl.svg" alt="Schema van de ontvangstketen: raamantenne, versterkerdoos, coax van 20 m, blauwe bias-T-doos, koperen buis, grijze kabel, USB-geluidskaart en laptop, met de adapter die gelijkspanning via de coax naar boven voedt" loading="lazy">
  <figcaption><span class="saq-figno">Fig. A4</span> De ontvangstketen zoals aangesloten bij ON3VZ. Volle groene lijn: signaal. Gestippeld oranje: gelijkspanning voor de versterker, die via dezelfde coax naar boven gaat. Tekening: ON3VZ.</figcaption>
</figure>
<figure class="saq-fig">
  <img src="/assets/images/saq/saq-chain-floor.jpg" alt="De onderdelen van de ontvangstketen op een betegelde vloer: blauw doosje, koperen buis met splitter, grijze kabel en coax" loading="lazy">
  <figcaption><span class="saq-figno">Fig. A5</span> De onderdelen uitgelegd in de volgorde waarin ze aangesloten worden. Foto: ON3VZ.</figcaption>
</figure>
<figure class="saq-fig">
  <div class="saq-gallery">
  <div><img src="/assets/images/saq/saq-chain-photo-1-mast.jpg" alt="Twee dozen op de steunlat van het raam, een grijze bovenaan en een aluminium eronder" loading="lazy"><p class="saq-cellcap"><b>a</b> Twee dozen op de steunlat van het raam. De BNC-bus zit aan de onderkant van de aluminium doos.</p></div>
  <div><img src="/assets/images/saq/saq-chain-photo-2-blue-bnc.jpg" alt="Blauw doosje gezien vanaf de BNC-kant" loading="lazy"><p class="saq-cellcap"><b>b</b> Blauw doosje, BNC-kant. Hier komt de coax van 20 m van de antenne.</p></div>
  <div><img src="/assets/images/saq/saq-chain-photo-3-blue-dc.jpg" alt="Blauw doosje van de andere kant met een DC-bus en een zwarte kabel" loading="lazy"><p class="saq-cellcap"><b>c</b> Blauw doosje, andere kant: DC-bus voor de adapter en de vaste zwarte kabel naar de koperen buis.</p></div>
  <div><img src="/assets/images/saq/saq-chain-photo-4-tube.jpg" alt="Koperen buis met onderaan een BNC-stekker en bovenaan een RCA-splitter" loading="lazy"><p class="saq-cellcap"><b>d</b> Koperen buis: onderaan BNC, bovenaan de RCA-splitter.</p></div>
  <div><img src="/assets/images/saq/saq-chain-photo-5-cable.jpg" alt="Grijze kabel met twee RCA-pluggen en een 3,5 mm plug" loading="lazy"><p class="saq-cellcap"><b>e</b> Grijze kabel: aan de ene kant twee RCA-pluggen, aan de andere kant een 3,5 mm plug.</p></div>
  <div><img src="/assets/images/saq/saq-chain-photo-6-adapter.jpg" alt="Blauw doosje met zwarte kabel, de coax en een stekkervoeding op een tafel" loading="lazy"><p class="saq-cellcap"><b>f</b> Het blauwe doosje met zijn zwarte kabel, de coax en de stekkervoeding, zoals ontvangen.</p></div>
  </div>
  <figcaption><span class="saq-figno">Fig. A6</span> De echte onderdelen. Foto's: ON3VZ.</figcaption>
</figure>

<h3>Wat elk onderdeel doet</h3>
<div class="saq-tablewrap"><table><tr><th>Onderdeel</th><th>Wat het doet</th><th>Aansluitingen</th></tr>
<tr><td>Raam en versterkerdoos</td><td>Het raam vangt het magnetische veld op en wordt afgestemd met 60 nF. De FET-trap erna buffert het signaal. De gelijkspanning komt via de coax binnen.</td><td>BNC-bus (female) onder de aluminium doos</td></tr>
<tr><td>Coax RG-58, 20 m</td><td>Het signaal gaat naar beneden, de gelijkspanning naar boven.</td><td>BNC-stekker aan beide kanten. Past zonder tussenstukken op de versterkerdoos en op het blauwe doosje.</td></tr>
<tr><td>Blauw doosje</td><td>Een bias-T: zet de gelijkspanning van de adapter op de coax en houdt ze weg van de uitgang.</td><td>BNC-bus in, DC-bus, vaste zwarte kabel uit</td></tr>
<tr><td>Koperen buis</td><td>Waarschijnlijk Eddy's transformator van 600 / 10.000 ohm: transformeert de spanning op en scheidt het raam galvanisch van de pc.</td><td>BNC-stekker in, RCA-splitter uit</td></tr>
<tr><td>Grijze kabel</td><td>Twee RCA-pluggen naar een 3,5 mm plug.</td><td>Splitter op de buis, geluidskaart</td></tr>
<tr><td>USB-geluidskaart</td><td>Digitaliseert het signaal. Mijn laptop heeft enkel een gecombineerde headset-aansluiting, geen propere microfooningang, dus voeg ik een USB-kaart met micingang toe.</td><td>3,5 mm plug in, USB naar de laptop</td></tr>
<tr><td>Adapter</td><td>Gelijkspanning voor de versterker. Het artikel van Eddy geeft 9 à 12 V; mijn adapter is 15 V.</td><td>DC-bus van het blauwe doosje</td></tr></table></div>

<h3>Controleer voor je de antenne aansluit</h3>
<div class="saq-box saq-steps">
  <p class="saq-box-label">Vier controles, vijf minuten</p>
  <ol>
    <li><strong>Lees het label van de adapter.</strong> Hij moet gelijkspanning (DC) geven: een rechte streep met een stippellijn eronder, geen golfje. Het artikel van Eddy geeft 9 à 12 V; mijn adapter is 15 V. Het polariteitssymbool moet plus aan de middenpin tonen. De plug is meestal 5,5 mm buiten en 2,1 mm binnen. Forceer niets als hij niet past.</li>
    <li><strong>Meet de gelijkspanning aan het blauwe doosje.</strong> Laat de coax naar de antenne losgekoppeld. Steek de adapter in de DC-bus en in het stopcontact. Zet de multimeter op gelijkspanning (DC, bereik 20 V). Rode meetpen op de middenpin van de BNC-bus, zwarte meetpen op de metalen rand. Verwacht ongeveer de spanning van je adapter (ik mat 14,7 V met een adapter van 15 V). Meet daarna op dezelfde manier op de BNC aan het einde van de zwarte kabel: daar verwacht je ongeveer 0 V. Is het omgekeerd, dan zit het doosje omgekeerd. Stop dan en vraag het aan Eddy.</li>
    <li><strong>Meet de koperen buis.</strong> Multimeter op ohm, adapter losgekoppeld. Tussen de middenpin van de BNC en de buitenring toont een transformatorwikkeling enkele tientallen ohm. Tussen de middenpin van de RCA-bus en de buitenring verwacht je honderden ohm tot enkele kilo-ohm. Helemaal niets meten wijst op een condensator of DC-blokker, en 0 ohm op een rechte doorverbinding.</li>
    <li><strong>Gebruik maar een RCA-plug.</strong> De microfooningang van een geluidskaart is mono. Op een 3,5 mm plug is de tip het linkerkanaal en de ring het rechterkanaal, en op veel kaarten voert de ring de microfoonvoeding (bias). Steek enkel de witte (linker) RCA-plug in de splitter, zodat het signaal alleen de tip bereikt. Zie je geen enkele ruis in Spectrum Lab, probeer dan de rode.</li>
  </ol>
</div>

<h3>Sluit aan in deze volgorde</h3>
<ol>
  <li>Doe eerst alles mechanisch, met de adapter uit het stopcontact.</li>
  <li>Steek de 3,5 mm plug in de microfooningang (roze) van de USB-geluidskaart en de kaart in de laptop. Stel ze in op 48 kHz, zoals in hoofdstuk 10.</li>
  <li>Sluit de coax van 20 m aan op de versterkerdoos en op de BNC-bus van het blauwe doosje.</li>
  <li>Zet de adapter als laatste in de DC-bus en in het stopcontact. Om los te koppelen ga je omgekeerd te werk: haal eerst de adapter uit het stopcontact.</li>
</ol>

<h3>Buiten: bescherm de connector en plan de lengte</h3>
<ul>
  <li>De BNC zit aan de onderkant van de doos, en dat is goed, want het water loopt eraf. Wikkel zelfklevend vulcaniserend tape om de verbinding en PVC-tape erover. Laat de kabel een druppellus maken voor hij naar de connector omhoog gaat, en zet hem vast zodat het gewicht van de kabel niet aan de BNC hangt.</li>
  <li>Mijn traject is ongeveer 8 m naar beneden, enkele meters over het dak en ongeveer 5 m binnen, dus ruwweg 16 m plus speling voor de druppellus. Een kabel van 20 m dekt dat zonder verbinding. Meet je eigen traject met een touw en tel er 2 m bij.</li>
</ul>

<h3>Heb ik een ferriet of een choke nodig?</h3>
<div class="saq-box saq-mean">
  <p class="saq-box-label">In het begin niet</p>
  <p>Een gewone clip-on ferriet voor HF doet bij 17 kHz bijna niets. Een echte choke voor deze frequentie is een spoel: ongeveer 8 tot 10 losse windingen van de coax door een grote ring van nanokristallijn materiaal of mix 75/77, met maar een bescheiden effect. De transformator in de koperen buis onderbreekt al het gelijkstroompad tussen coaxmantel en pc, en dat is waarschijnlijk waarom Eddy er een gebruikte.</p>
  <p>De grotere stoorbron is meestal de adapter. Een schakelende voeding vervuilt 17 tot 23 kHz, dus gebruik een lineaire adapter of een batterij en houd ze uit de buurt van het raam. Voeg enkel een choke toe als de ruis in Spectrum Lab verandert wanneer je de kabel aanraakt of beweegt, of wanneer de laptop aan het stopcontact hangt. Zet er dan een aan het shack-uiteinde, vlak bij het blauwe doosje, en vergelijk het spectrum met en zonder.</p>
</div>

<h2 id="nl-tune">C. Thuis afstemmen en richten op de dag zelf</h2>
<p>Op de dag zelf is er weinig tijd en is er geen proefuitzending om op af te stemmen. Het werk gebeurt dus vooraf: thuis afstemmen, eenmalig richten, alles markeren, en op de dag zelf enkel nog inschakelen.</p>

<h3>Thuis afstemmen met witte ruis</h3>
<p>Met ruis verschijnt de respons van het raam als een bult in het spectrum, en de top van de bult is de resonantie. Een enkele toon zou enkel luider of zachter tonen, niet in welke richting je moet bijsturen.</p>
<ol class="steps">
<li><b>Maak de ruis.</b> Kies in Audacity Genereren, Ruis, Wit, een minuut, laag volume, en speel ze in een lus af.</li>
<li><b>Koppel ze aan het raam.</b> Leg een oortelefoon of een klein luidsprekertje plat tegen de windingen. De spreekspoel maakt een magnetisch veld dat het raam aanstoot. Is dat te zwak, gebruik dan een lus van vijf windingen draad met een weerstand van 100 ohm tot 1 kohm in serie met de koptelefoonuitgang.</li>
<li><b>Gebruik de hele keten.</b> Definitieve coax van 20 m, versterker gevoed, geluidskaart op 48 kHz, Spectrum Lab draaiend.</li>
<li><b>Lees de bult.</b> Bekijk het spectrum rond 17 kHz. De top van de bult is je resonantiefrequentie.</li>
<li><b>Stel bij.</b> Top boven 17,2 kHz: capaciteit toevoegen. Top eronder: capaciteit wegnemen. Als vuistregel verschuift 1 nF de top met ongeveer 140 Hz, en 2 nF met ongeveer 300 Hz.</li>
<li><b>Schrijf het op.</b> Noteer welke condensatoren de top op 17,2 kHz geven, plak ze vast met tape en fotografeer de doos.</li>
</ol>

<h3>Richten: het vlak van het raam langs 35 en 215 graden</h3>
<p>Een raam hoort het best langs zijn eigen vlak en het slechtst van voor of achter, waar de nul zit. De <strong>rand</strong> van het frame moet dus langs de lijn 35 graden naar 215 graden wijzen. De voorkant van het frame kijkt dan naar 125 of 305 graden. Kijkt de voorkant naar 35 graden, dan zit SAQ in de nul en hoor je het minst. Beide uiteinden van de lijn zijn maxima, dus de tegenovergestelde richting schaadt niet.</p>
<ol>
<li>Leg je gsm met een kompas-app plat tegen de bovenrand van het frame.</li>
<li>Draai het raam tot de rand 35 graden ware noord aangeeft. Een magnetisch kompas toont ongeveer 32 graden, omdat de declinatie in Hoboken ongeveer 2,6 graden oost is.</li>
<li>Markeer die stand met tape op de mast, zodat je hem in seconden opnieuw kunt instellen.</li>
</ol>
<p>Maak je niet druk om enkele graden: 20 graden ernaast kost maar ongeveer 6% van het signaal. Stel fijn af op de nul zoals beschreven in hoofdstuk 9.</p>

<h3>De dag zelf, in volgorde</h3>
<div class="saq-box saq-check">
  <p class="saq-box-label">Twee minuten werk, als je voorbereid bent</p>
  <ol>
    <li>Raam op de mast, rand op de tapemarkering (35 en 215 graden).</li>
    <li>Coax aangesloten en getaped, adapter als laatste in het stopcontact.</li>
    <li>Laptop zo mogelijk op batterij, geluidskaart op 48 kHz, Spectrum Lab draaiend met de instellingen van hoofdstuk 11.</li>
    <li>Zoek de ruisbult rond 17,2 kHz in de waterval. Is ze er, dan ben je klaar.</li>
  </ol>
  <p>Oefen de hele routine enkele dagen eerder op DHO38 op 23,4 kHz. Daarvoor is bemonstering op 96 kHz nodig, zoals uitgelegd in hoofdstuk 9.</p>
</div>
</div>

</section>
</div>
<script>
/* SAQ 2026-11-15: language toggle EN / NL */
(function () {
  var secs = document.querySelectorAll('.saq-lang');
  var btns = document.querySelectorAll('[data-saq-lang]');
  function set(lang) {
    secs.forEach(function (s) { s.hidden = s.getAttribute('data-lang') !== lang; });
    btns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-saq-lang') === lang ? 'true' : 'false'); });
    document.querySelector('.saq-article').setAttribute('lang', lang);
    try { localStorage.setItem('saq-lang', lang); } catch (e) {}
  }
  btns.forEach(function (b) { b.addEventListener('click', function () { set(b.getAttribute('data-saq-lang')); }); });
  var start = 'en';
  if (/[?&]lang=nl/.test(location.search) || /^#nl-/.test(location.hash)) { start = 'nl'; }
  else { try { if (localStorage.getItem('saq-lang') === 'nl') { start = 'nl'; } } catch (e) {} }
  set(start);
})();
</script>
