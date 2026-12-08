---
layout: post
title: "An RF Mains Filter with Mix 31 Ferrite: Keeping Switching Power Supply Noise out of the Shack"
tags: ['EMC', 'RFI', 'Common Mode', 'Chokes', 'Ferrite', 'FT240-31', 'Mix 31', 'Mains Filter', 'Noise Floor', 'Shack', 'Build', 'Beginners']
excerpt: "Laptop, three screens, HamClock, a hotspot and a charger all share one power strip in my shack, and every one of them has a switching power supply. This is how I built a small box with two common-mode chokes on FT240-31 rings to keep their noise off the mains cord: the reason, the theory, the full parts list, a step-by-step build with drawings and photos, and how to test it safely."
topics: ['Station & Equipment', 'Antennas & Measurement']
description: "How to build an RF mains filter with mix 31 ferrite (FT240-31) common-mode chokes to keep switching power supply noise from laptops, screens and chargers out of the ham radio shack. Theory, parts list, step-by-step build and safe testing."
keywords: "RF mains filter, common mode choke, mix 31 ferrite, FT240-31, switching power supply noise, SMPS interference, RFI, EMC, ham radio shack, noise floor, HF noise, power strip filter, W1JR crossover, ferrite toroid, amateur radio, DIY mains filter"
---
<!-- MAINS-FILTER 2026-12-08: new post. Revert by deleting this file, assets/images/mains-filter/ and assets/files/ON3VZ-mains-filter-box-build-plan-NL.pdf -->
<style>
/* MAINS-FILTER post styles, scoped to .fx-article; same base as the FT-65, FTM-510DE and AMT-920-UV posts */
.fx-article figure { margin: 1.8rem 0 2rem; }
.fx-article figure img { display: block; width: 100%; max-width: 860px; height: auto; margin: 0 auto; border-radius: 10px; border: 1px solid var(--c-border); background: #fff; }
.fx-article figcaption { font-size: .86rem; line-height: 1.5; color: var(--c-text-3); margin: .75rem auto 0; max-width: 720px; text-align: center; font-style: italic; }
.fx-article .fx-note { border-left: 3px solid var(--c-cyan, #1E6BA8); padding: .6rem 1rem; margin: 1.4rem 0; background: var(--c-surface); border-radius: 0 8px 8px 0; }
.fx-article .fx-note p { margin: 0; }
.fx-article .fx-warn { border-left: 3px solid var(--c-amber, #B8791A); padding: .6rem 1rem; margin: 1.4rem 0; background: var(--c-surface); border-radius: 0 8px 8px 0; }
.fx-article .fx-warn p { margin: 0; }
.fx-article .fx-how { border: 1px solid var(--c-border); background: var(--c-surface); border-radius: 10px; padding: .8rem 1.1rem; margin: 1.2rem 0 1.6rem; }
.fx-article .fx-how p.fx-how-label { font-family: var(--f-mono); font-size: .76rem; letter-spacing: .12em; text-transform: uppercase; color: var(--c-amber, #B8791A) !important; margin: 0 0 .4rem; }
.fx-article .fx-how ol, .fx-article .fx-how ul { margin-bottom: 0; }
.fx-article table thead th { color: var(--c-text) !important; }
.fx-article .fx-table { overflow-x: auto; }
.fx-article .fx-deep { border: 1px solid var(--c-border); border-radius: 10px; margin: 1.4rem 0 1.8rem; overflow: hidden; }
.fx-article .fx-deep > summary { cursor: pointer; list-style: none; padding: .9rem 3rem .9rem 1.1rem; position: relative; background: var(--c-surface); line-height: 1.45; }
.fx-article .fx-deep > summary::-webkit-details-marker { display: none; }
.fx-article .fx-deep > summary::after { content: "+"; position: absolute; right: 1.1rem; top: 50%; transform: translateY(-50%); font-family: var(--f-mono); font-size: 1.3rem; color: var(--c-cyan, #1E6BA8); }
.fx-article .fx-deep[open] > summary::after { content: "\2212"; }
.fx-article .fx-deep[open] > summary { border-bottom: 1px solid var(--c-border); }
.fx-article .fx-deep > :not(summary) { margin-left: 1.2rem; margin-right: 1.2rem; }
.fx-article .fx-chip { font-family: var(--f-mono); font-size: .7rem; letter-spacing: .1em; text-transform: uppercase; color: var(--c-amber, #B8791A); margin-right: .4rem; }
.fx-article pre.fx-label { font-size: .82rem; line-height: 1.45; }
</style>
<div class="fx-article" markdown="1">

Few things are as annoying as modern equipment built to a low standard. LED lamps, switching power supplies, plug-in adapters: they do what they are supposed to do, but unfortunately also more than that. They radiate.

A switching power supply chops the mains at a high frequency, typically somewhere between tens and hundreds of kHz. Those switching edges are very steep, and steep edges produce harmonics that reach far into the HF bands and often beyond. So the noise lands exactly on the frequencies a radio amateur wants to keep clean. It does not stay inside the device either: it leaks out along the mains cord, the house wiring acts as an antenna, and the receiver hears it as a higher noise floor, typically most on 80 and 40 m in the evening.

In my shack I already put a lot of effort into keeping unwanted signals out. There are chokes on the coax, so no common-mode current comes in along the antenna cable (see [When Theory Meets Practice: How a Layered Setup Keeps My 25 W Clean](/2026/10/07/when-theory-meets-practice-clean-25w/)). The mains supply is filtered, and the shack sits on its own filtered circuit. What remained were the switching power supplies inside the shack itself: the laptop, three screens, the [HamClock](/shack/), a hotspot and the charger of the portable station, all on one power strip.

With this small build project I wanted to neutralise their impact as much as possible. I built a filter box between the wall outlet and that power strip. Inside are two common-mode chokes, wound with the mains cores themselves on large ferrite rings of mix 31. No capacitors and no circuit board. This article shows what I built, how I built it, and why it works, so that anyone can build the same box:

1. [Why a filter box](#why-a-filter-box)
2. [The theory: what happens in the ferrite](#the-theory-what-happens-in-the-ferrite)
3. [Parts list and tools](#parts-list-and-tools)
4. [The build, step by step](#the-build-step-by-step)
5. [Testing it safely](#step-11-test-before-and-after-power)
6. [Safety summary](#safety-summary)

The full build plan is also available as a PDF (in Dutch) at the [end of this article](#download).

<figure>
<img src="/assets/images/mains-filter/photo-finished.jpg" alt="The finished filter box next to the six-way power strip" loading="lazy">
<figcaption>The finished filter box: input cord with the original plug on one side, the six-way power strip on the other.</figcaption>
</figure>

## Why a filter box

**In one sentence:** it is a filter in the mains cord that stops the radio noise of laptop, screens, HamClock and chargers from reaching the receiver through the mains wiring.

- **The problem.** Switching power supplies create HF noise. It leaks out over the mains wires, the house wiring radiates it, and the receiver hears a higher noise floor, mostly on 80 and 40 m.
- **The solution.** Line, neutral and earth go together as one bundle around ferrite rings of mix 31.
- **Mains power passes through untouched.** The 50 Hz current goes out on brown and back on blue. Those two fields cancel in the ring, so the devices notice nothing.
- **Noise is blocked.** The noise current flows on all three wires in the same direction (common mode). For that current the ring is a high impedance, several thousand ohms. The ferrite turns that energy into a little heat.
- **Two chokes in series.** Choke A (2 rings, 8 turns) works mostly on 80 and 40 m, choke B (1 ring, 5 turns) mostly on 20 to 10 m.
- **Safe by design.** No capacitors, and the earth simply passes through: no leakage current, so the residual current device (RCD) stays quiet.
- **What it does not do.** Noise from the neighbours or from street lighting enters through the antenna. This box does nothing about that.

<figure>
<img src="/assets/images/mains-filter/overview.png" alt="Overview: wall outlet, filter box with two chokes, power strip with six devices" loading="lazy">
<figcaption>The idea: the filter box sits between the wall outlet and the power strip, as close as possible to the power strip. The radio's own power supply stays on a separate outlet.</figcaption>
</figure>

<div class="fx-note" markdown="1">
**Where the box goes matters.** Put the filter box right next to the power strip, with a short output cord (30 to 50 cm). The piece of cord between the noisy devices and the filter should be as short as possible, because that piece is not filtered and can still radiate.
</div>

## The theory: what happens in the ferrite

The ring only "sees" the difference between the currents that pass through it. That one idea explains the whole box.

<figure>
<img src="/assets/images/mains-filter/theory-ferrite.png" alt="Left: mains current, fields cancel. Right: common-mode noise, fields add up" loading="lazy">
<figcaption>Left: the 50 Hz mains current goes out on brown and back on blue, the fields cancel. Right: common-mode noise flows on all three wires in the same direction, the fields add up and the ring becomes a high impedance.</figcaption>
</figure>

- **Mains current (50 Hz).** The current goes out on brown and comes back on blue: equal in size, opposite in direction. The magnetic fields in the ring cancel. The ring notices nothing: no impedance, no heat, your devices just work.
- **Interference (common mode).** The noise of a switching power supply flows on all three wires at the same time in the **same** direction. Now the fields add up and the ring is strongly magnetised. For that current the choke is a high impedance, several thousand ohms. Mix 31 ferrite is deliberately "lossy": it converts that energy into a little heat, and the noise gets no further.

<details class="fx-deep" markdown="1">
<summary><span class="fx-chip">Deep dive</span> <strong>Differential mode and common mode, in a bit more detail</strong></summary>

Any current on a cable can be split into two parts:

- **Differential mode:** equal and opposite currents on the conductors. This is the current that does the work: it powers your laptop. Because the currents are opposite, their magnetic fields cancel outside the cable, so differential current hardly radiates.
- **Common mode:** a current that flows in the same direction on all conductors at once, and returns some other way: through the earth wiring of the house, through stray capacitance, through the air. The cable as a whole then behaves like a wire antenna. This is the part that ends up in your receiver.

A common-mode choke is nothing more than the whole cable wound through a ferrite ring. Differential current does not magnetise the ring, so it passes. Common-mode current does magnetise it, so it meets an impedance. That is why line, neutral **and earth** must always go through the ring together, as one bundle. Leave one conductor out and the mains current no longer cancels in the ring.

</details>

<details class="fx-deep" markdown="1">
<summary><span class="fx-chip">Deep dive</span> <strong>Why mix 31, and why such large FT240 rings</strong></summary>

Ferrite comes in different "mixes", each with its own frequency behaviour. For a choke on HF you want a material that is **lossy** in the HF range: it should not just store the energy as inductance, it should turn it into heat. Then the choke works over a wide frequency range and its resonance is broad instead of sharp.

- **Mix 31** is lossy from roughly 1 to 30 MHz, with the emphasis on the lower half. That makes it the usual choice for chokes on 160 to 10 m.
- **Mix 43** works better higher up, from roughly 20 MHz, and is weaker on 80 and 40 m.

The **FT240** size (61 mm outside, 35.5 mm inside, 12.7 mm high) is chosen for practical reasons: the bundle of three 1.5 mm² cores is about 6.5 mm thick, and you need room for 8 turns plus a crossover through the hole. A smaller ring simply does not fit. Two stacked rings for choke A double the cross-section of the ferrite and so roughly double the impedance per turn.

</details>

### Why two chokes, and why 8 and 5 turns?

One choke cannot do the job well from 80 to 10 m.

<figure>
<img src="/assets/images/mains-filter/theory-two-chokes.png" alt="Sketch of the impedance of choke A, choke B and both in series over frequency" loading="lazy">
<figcaption>A sketch, not a measurement: choke A peaks low, choke B peaks high, and in series they cover 80 to 10 m.</figcaption>
</figure>

- **More turns means more impedance on the low bands.** That is why choke A has 8 turns on 2 stacked rings: a lot of impedance on 80 and 40 m.
- **But also more capacitance.** There is a little capacitance between neighbouring turns. Because of that, every choke has a **resonance**: there the impedance is highest, above it the impedance drops again. For choke A that resonance lies roughly around 10 to 15 MHz. So on 20 to 10 m, A blocks less.
- **Choke B fills that gap.** With only 5 turns on one ring there is much less capacitance, so the resonance sits higher, roughly around 20 to 30 MHz. On 80 m B does little, but on 20, 15 and 10 m B takes over from A.
- **In series they add up.** Together they give a high impedance over the whole range from 80 to 10 m.
- **Why exactly 5 turns for B?** Fewer than 5 gives too little impedance on 20 m. Many more than 5 pulls the resonance back down, and then B does roughly the same as A. Five turns on one FT240-31 is a common compromise for the higher HF bands.
- **Can B be left out?** Yes, if you only operate on 80 and 40 m. But laptops, screens and clocks often cause trouble on 20 m and above as well.

<details class="fx-deep" markdown="1">
<summary><span class="fx-chip">Deep dive</span> <strong>The crossover winding, and why it matters</strong></summary>

If you simply wind all the way around a ring, the start of the winding (the dirty side) and the end (the clean side) end up right next to each other. Between those two leads there is capacitance, and at HF the noise simply jumps across that capacitance and bypasses the choke.

The **crossover** (often called a W1JR-style crossover) solves that. You wind the first half of the turns on one half of the ring. Then the bundle crosses diagonally through the hole to the opposite side, and you wind the second half there. Start and end now sit on **opposite sides** of the ring, far apart, and the capacitance between them is much smaller. The crossover itself also counts as a turn, because it passes through the hole.

</details>

<div class="fx-note" markdown="1">
**Heat?** The mains current does not heat the ferrite, because its field cancels in the ring. Only the HF noise is turned into heat, and that is a tiny amount of energy. After a long transmission at the maximum power of your licence the rings should feel lukewarm at most.
</div>

## Parts list and tools

### Materials

<div class="fx-table" markdown="1">

| What | Exactly | Qty | Rough price |
| --- | --- | --- | --- |
| Enclosure | JSL J200B, 216 x 166 x 90 mm, IP66, IK08, grey, with stepped rubber grommets | 1 | DIY store |
| Power strip | Brennenstuhl Bremounta 6-way, Belgian pin earth, 3 m cord H05VV-F 3G1.5, with switch, no USB | 1 | DIY store |
| Winding wire | VTMB 3G1.5 (H05VV-F), bought by the metre | 2.5 m | about € 1.70 per metre |
| Connectors | Wago 221-412 (2 entries, up to 4 mm², 32 A, 450 V) | 6 | a few euros |
| Tape | ResQ tape, self-fusing silicone tape | 1 roll | DIY store |
| Cable ties | 2.5 x 100 mm and 200 mm | 1 pack each | a few euros |
| Adhesive mounts | 19 x 19 mm, 3M adhesive, for ties up to 4.8 mm | 8 used | a few euros |
| Ferrite rings | FT240-31 (61 x 35.5 x 12.7 mm, mix 31) | 3 | about € 14 each |
| Optional | Plastic cable gland that fits the grommet (I used one on the input) | 1 to 2 | a few euros |

</div>

<div class="fx-note" markdown="1">
**About the prices.** These are rough orders of magnitude from my own purchases in Belgium at the end of 2026, including VAT. Check current prices yourself. The ferrite rings are the biggest cost: three FT240-31 rings came to about € 42 plus shipping.
</div>

<figure>
<img src="/assets/images/mains-filter/photo-materials.jpg" alt="All parts laid out on the work mat" loading="lazy">
<figcaption>Everything ready on the work mat: the taped ring pair for choke A, the bare ring for choke B, cable glands, Wagos, adhesive mounts, cable ties, the multimeter and the loose cores from the VTMB cord.</figcaption>
</figure>

<figure>
<img src="/assets/images/mains-filter/photo-wago-mounts.jpg" alt="Wago 221 connectors and adhesive mounts close up" loading="lazy">
<figcaption>Wago 221 lever connectors and 19 x 19 mm adhesive mounts, close up.</figcaption>
</figure>

### Tools

Utility knife, wire stripper for 1.5 mm², side cutters, scissors, fine sandpaper, isopropyl alcohol and a cloth, a multimeter and a ruler. No drill, no soldering iron.

### Six outlets, seven devices

Laptop, three screens, HamClock, hotspot and the charger of the portable station are seven devices for six outlets. Two solutions, both fine:

- **Hotspot over USB** from the laptop or the HamClock: then it is also behind the filter and needs no outlet.
- **Plug the charger in only when you need it,** for example instead of the hotspot.

Do not add a second power strip or a double adapter behind the filter box. The current is no problem (all together roughly 2.5 A), but it stays clearer this way.

<div class="fx-warn" markdown="1">
**Not on this strip:** the power supply of the transceiver itself, heaters, kettles and other heavy loads. The radio supply gets its own outlet.
</div>

## The build, step by step

Count on 2 to 3 hours. Everything happens **without power**: the power strip is not plugged in anywhere until step 11. Read each step completely before you start it.

### Step 1: cut the power strip cord once

1. Pull the plug out of the wall outlet.
2. Decide where the filter box goes: **right next to the power strip**, for example under the desk. That keeps the cord between the noisy devices and the filter as short as possible.
3. Measure 40 cm from the power strip and cut the cord there with the side cutters.
4. The long piece with the plug is the **input cord**, the short piece on the power strip is the **output cord**.

<figure>
<img src="/assets/images/mains-filter/step1-cut-cord.png" alt="Cutting the power strip cord once, 40 cm from the strip" loading="lazy">
<figcaption>Step 1: one cut, about 40 cm from the power strip.</figcaption>
</figure>

<div class="fx-note" markdown="1">
Cutting the cord voids the warranty of the power strip. That is normal and not a safety problem, as long as the Wagos are fitted correctly and the tests in step 11 pass.
</div>

### Step 2: take the jacket off the VTMB cord

1. Lay the 2.5 m piece of VTMB flat on the table.
2. At one end, cut 3 cm lengthwise into the jacket with the utility knife. Hold the blade almost flat and do not push: draw the knife lightly over the jacket so you do not touch the cores.
3. Bend the jacket open and push the three cores out.
4. Pull the jacket off over the full length. If it sticks, cut another 20 cm, again very shallow.
5. Inspect every core over its full length. If you see a nick or scratch in the insulation, cut that piece off: that is what the spare length is for.

<figure>
<img src="/assets/images/mains-filter/step2-strip-vtmb.png" alt="Taking the jacket off the VTMB cord to get three loose cores" loading="lazy">
<figcaption>Step 2: three loose cores from the VTMB cord.</figcaption>
</figure>

You now have three cores of 2.5 m: brown (line L), blue (neutral N) and green-yellow (earth PE). You need about 1.6 m:

<div class="fx-table" markdown="1">

| Piece | Length |
| --- | --- |
| Input Wagos to choke A | about 15 cm |
| Choke A: 8 turns of about 10 cm | about 80 cm |
| Choke A to choke B | about 10 cm |
| Choke B: 5 turns of about 8 cm | about 40 cm |
| Choke B to output Wagos | about 15 cm |
| **Total** | **about 1.6 m, so 90 cm spare** |

</div>

### Step 3: wrap the rings in ResQ tape

The tape protects the insulation of the cores against the sharp edges of the ferrite. Mix 31 also conducts a little, so an extra layer of insulation is welcome.

1. **Choke A:** lay two rings exactly on top of each other. Push two 100 mm cable ties through the hole, one on each side, and pull them tight around both rings. Cut the tails short.
2. Peel the protective film off the ResQ tape. Start inside the hole and hold the start with your thumb.
3. Stretch the tape to about twice its length and wrap it around the rings: through the hole, around the outside, through the hole again. Each round overlaps the previous one by half.
4. Go all the way around once. **One layer is enough**: thicker makes the hole smaller.
5. Press the end down firmly. After a few minutes the tape fuses into one piece.
6. **Choke B:** wrap the third ring on its own, the same way.

<figure>
<img src="/assets/images/mains-filter/step3-tape-rings.png" alt="Wrapping the stacked rings in self-fusing tape" loading="lazy">
<figcaption>Step 3: one layer of ResQ tape, half overlapping, through the hole and around the outside.</figcaption>
</figure>

<figure>
<img src="/assets/images/mains-filter/photo-rings.jpg" alt="The bare ring for choke B, the taped ring pair for choke A and two cable glands" loading="lazy">
<figcaption>Left the bare ring for choke B, right the taped ring pair for choke A, with the two cable glands above.</figcaption>
</figure>

<div class="fx-warn" markdown="1">
**Learn from my build:** in my photos the ring of choke B is not taped. Do tape it. Without tape, the sharp edges of the ferrite can cut into the insulation over time, especially on the inside edge of the hole where the pressure is highest.
</div>

### Step 4: wind choke A, 8 turns with a crossover

**First the basics: how to lay one turn.** One turn is one pass through the hole. You always push the bundle into the hole **from the top**, pull it out underneath, and bring it back up along the outer edge.

<figure>
<img src="/assets/images/mains-filter/one-turn.png" alt="Cross-section showing how one turn is laid through the ring" loading="lazy">
<figcaption>How to lay one turn (cross-section). Count on the inside of the hole: every bundle there is one turn.</figcaption>
</figure>

**The bundle.** Lay the three cores side by side and twist them lightly, about one twist per 10 cm, so they stay together. All three cores always go through the hole together: never a core on its own.

**Practise first.** Do it once with a piece of string or one loose core around the ring, with the drawings next to you. Then it goes smoothly with the real bundle.

**How to read the drawings.** You look down on the ring, as in a photo, and you only see what lies on top.

- **Dark blue strip with a number:** the bundle lies on top of the ring here, on its way to the hole. **Every strip is one turn**, and the number sits on the strip itself. So you never see two strips in the same place.
- **White circle:** here the bundle comes up along the outer edge, from underneath.
- **Orange line:** the crossover. The bundle first runs **over the top** to the hole (a strip), then runs **inside** the hole diagonally to the far side.
- The underside is not drawn: the cross-section above shows how the bundle runs there.

**Is the lead doubled at turn 1?** No. The lead that runs on top to the hole **is** the top part of turn 1. After turn 1 the bundle comes up along the outer edge (circle 1) and runs on top diagonally to the hole for turn 2. So every turn has exactly one strip on top.

Lay the stacked rings flat in front of you and work like this:

<div class="fx-how" markdown="1">
<p class="fx-how-label">Winding choke A</p>

1. **Turn 1, top left.** Leave 15 cm free at the end of the bundle for the Wagos. Lay the bundle on top and push it through the hole at top left (about 10:30 on a clock face) **from the top**. Pull it out underneath and back up along the outer edge.
2. **Turns 2, 3 and 4 on the left half, working downwards.** Each time from the point where the bundle comes up: on top diagonally to the hole, a little lower than the previous one, in **from the top**, out underneath, up along the outer edge. After turn 4 the bundle comes up at bottom left (7:30).
3. **Turn 5 is the crossover.** Lay the bundle on top to the hole, a little lower than turn 4 (about 6:30), and push it in **from the top**. Pull it **diagonally inside the hole to the far side**, so it comes out underneath on the **right** side (1:30). Then out underneath and up along the right outer edge. That is turn 5.
4. **Turns 6, 7 and 8 on the right half, working downwards.** The same way as on the left: each time on top diagonally to the hole, a little lower, in **from the top**, out underneath, up along the outer edge.
5. **Out at bottom right.** After turn 8 the bundle comes up at bottom right (4:30). That is the end, going to choke B. Start (top left) and end (bottom right) are now on opposite sides.
6. **Count.** 8 strips on top: 4 on the left, the crossover strip at bottom left, and 3 on the right. On the inside of the hole you also count the bundle 8 times. At the top (12 o'clock) an open space remains: that is where the cable tie goes later.
</div>

**Why 4 and 3, and not 4 and 4?** The crossover is a turn itself: it enters the hole on the left and leaves it on the right. With 8 turns you therefore get 4 left, the crossover, and 3 right. An exactly equal split is impossible with an even number, and it makes no difference to how the choke works.

<figure>
<img src="/assets/images/mains-filter/crossover-detail.png" alt="Side view of the crossover through the middle of the hole" loading="lazy">
<figcaption>The crossover seen from the side: inside the hole the bundle runs diagonally from top left to bottom right. That puts the start of the choke on the left and the end on the right.</figcaption>
</figure>

<figure>
<img src="/assets/images/mains-filter/step4-choke-a.png" alt="Top view of choke A in four stages: turn 1, turns 2 to 4, the crossover, turns 6 to 8" loading="lazy">
<figcaption>Step 4: choke A in four stages, seen from the top.</figcaption>
</figure>

<figure>
<img src="/assets/images/mains-filter/photo-choke-a.jpg" alt="Choke A wound, with the crossover running diagonally over the middle" loading="lazy">
<figcaption>My choke A after winding. The crossover runs diagonally over the middle of the hole.</figcaption>
</figure>

<figure>
<img src="/assets/images/mains-filter/photo-choke-a-ruler.jpg" alt="Choke A next to the ruler on the work mat" loading="lazy">
<figcaption>Choke A next to the ruler on the work mat, to give an idea of the size.</figcaption>
</figure>

<div class="fx-table" markdown="1">

| Rule | Do | Do not |
| --- | --- | --- |
| Together | All three cores as one bundle through the hole | A core on its own around or beside the ring |
| Direction | Always into the hole from the top, also at the crossover | Switch from top to bottom halfway: then the turns cancel each other |
| Side by side | One layer, each turn next to the previous one | Turns on top of each other |
| Tension | Snug against the ring | Pulling so hard that the insulation creases or turns white |
| Counting | Only what passes through the hole counts | Counting loops on the outside |

</div>

### Step 5: wind choke B, 5 turns with a crossover

Choke B is wound the same way, but **from the bottom upwards**. That way the end of A (bottom right) connects straight to the start of B (bottom left), along the floor of the box. With 5 turns the split is symmetrical: **2 left, the crossover as turn 3, and 2 right.**

<div class="fx-how" markdown="1">
<p class="fx-how-label">Winding choke B</p>

1. Leave about 10 cm of bundle free after the end of choke A, and lay ring B flat **to the right of choke A**.
2. **Turn 1, bottom left (7:30):** bundle on top, through the hole **from the top**, out underneath, up along the outer edge.
3. **Turn 2,** a little higher (8:30), the same way.
4. **Turn 3 is the crossover:** on top to the hole, a little higher (about 9:30), in **from the top**, **diagonally inside the hole to the far side**, out underneath on the right (3:30), up along the right outer edge.
5. **Turns 4 and 5 on the right half, working upwards** (2:30 and 1:30), each time through the hole from the top.
6. **Out at top right (1:30):** that is the end, going to the output Wagos. Leave 15 cm free and only cut off the rest once everything is in the box.
7. **Count:** 5 strips on top (2 left, the crossover, 2 right) and the bundle 5 times on the inside of the hole.
</div>

<figure>
<img src="/assets/images/mains-filter/step5-choke-b.png" alt="Top view of choke B with 5 turns and a crossover" loading="lazy">
<figcaption>Step 5: choke B, 5 turns with a crossover, wound from the bottom upwards.</figcaption>
</figure>

<figure>
<img src="/assets/images/mains-filter/photo-chokes-a-b.jpg" alt="Choke A and choke B connected in series on the work mat" loading="lazy">
<figcaption>Choke A (left) and choke B (right) in series, ready to go into the box.</figcaption>
</figure>

### Step 6: cut the grommets to size

1. Choose one grommet on **each short side** of the box: left for the input, right for the output. Take the lower one of the two.
2. Cut the top off the grommet with the utility knife at the step of about **6 mm**, so smaller than the cord (about 8 mm). Better too small: you can always make it bigger, never smaller.
3. Push the cord through the grommet from the outside in. A little soapy water on the cord helps. The rubber should grip the cord tightly.
4. Leave the other grommets closed. Do not cut unused grommets.

<figure>
<img src="/assets/images/mains-filter/step6-grommet.png" alt="Side view of a stepped grommet with the cutting point marked" loading="lazy">
<figcaption>Step 6: cut the stepped grommet at the step of about 6 mm.</figcaption>
</figure>

### Step 7: lay out the box and stick the adhesive mounts

1. **Dry fit first.** Lay chokes, Wagos and cords in the box as in the drawing, without fixing anything. Shift things until everything fits and the lid presses on nothing.
   - Chokes flat on the bottom, low in the box, **at least 3 cm apart**.
   - Wagos at the top: the input side on the left, the output side on the right, with some space between them.
   - Input left, output right. Dirty and clean wires must never cross or touch.
2. **Mark the spots.** Put a small cross with a marker where the adhesive mounts go: 2 for strain relief, 2 for the Wagos, 2 for the chokes (at the top of each ring, at 12 o'clock). Then take everything out again.
3. **Prepare the bottom.** Sand each spot lightly with fine sandpaper. Wipe it clean with isopropyl alcohol on a cloth and let it dry. Many of these boxes are made of polypropylene, and adhesive only holds well on it if you do this.
4. **Stick the mounts.** Peel off the film, place the mount on the cross and press firmly for 30 seconds. Point the slot of the mount in the direction the cable tie has to run.
5. **Let it cure.** Preferably overnight, at least an hour, before you tighten any cable ties.

<figure>
<img src="/assets/images/mains-filter/step7-layout.png" alt="Top view of the box layout: chokes at the bottom, Wagos at the top, dirty side left, clean side right" loading="lazy">
<figcaption>Step 7: the layout. Chokes low in the box and at least 3 cm apart, Wagos at the top, dirty side left, clean side right.</figcaption>
</figure>

### Step 8: cords into the box and strain relief

Strain relief means: when someone pulls on the cord, that force must never reach the loose cores or the Wagos. That is done in two places.

1. **Input cord through the left grommet.** Push the cord with the plug through from the outside in and pull about 15 cm inside.
2. **Stop tie (1).** Pull a 100 mm cable tie **tight** around the jacket, 1 cm behind the wall, on the inside. Cut the tail short. That tie cannot slide back through the grommet: it acts as a stop.
3. **Tie on the mount (2).** Push a cable tie through the adhesive mount, around the jacket, and tighten it until the jacket no longer slides.
4. **Remove the jacket.** Mark the jacket 1 to 2 cm past tie 2. Score the jacket all around there, very shallow, bend until it breaks and pull the piece off. You keep three loose cores of about 10 cm.
5. **Output cord:** the same on the right side.
6. **Pull test.** Pull hard on both cords outside the box. Nothing may move, and the loose cores inside must not become taut.

<figure>
<img src="/assets/images/mains-filter/step8-strain-relief.png" alt="Side view of the cord through the grommet with a stop tie and a tie on an adhesive mount" loading="lazy">
<figcaption>Step 8: the cord through the grommet, the stop tie (1) and the tie on the adhesive mount (2).</figcaption>
</figure>

**Variant: with a cable gland.** In my box the input cord goes through a plastic cable gland fitted in the grommet, instead of only a cut grommet. The gland clamps the jacket all around, which is good strain relief. Tighten the nut on the inside well, and check that the gland does not turn when you twist the cord.

<figure>
<img src="/assets/images/mains-filter/photo-gland-box.jpg" alt="Empty box with a cable gland fitted in the grommet on the short side" loading="lazy">
<figcaption>The empty box with the cable gland in the grommet on the short side.</figcaption>
</figure>

<figure>
<img src="/assets/images/mains-filter/photo-gland-cord.jpg" alt="The cord through the cable gland, seen from outside" loading="lazy">
<figcaption>The cord through the cable gland, seen from the outside.</figcaption>
</figure>

### Step 9: connect the Wagos

Six connectors, three per side. Each connector takes **two wires of the same colour**: one from the cord, one from the choke bundle.

<div class="fx-table" markdown="1">

| Connector | Entry 1 | Entry 2 |
| --- | --- | --- |
| Input 1 | brown of the input cord | brown of choke A (start) |
| Input 2 | blue of the input cord | blue of choke A (start) |
| Input 3 | green-yellow of the input cord | green-yellow of choke A (start) |
| Output 4 | brown of choke B (end) | brown of the output cord |
| Output 5 | blue of choke B (end) | blue of the output cord |
| Output 6 | green-yellow of choke B (end) | green-yellow of the output cord |

</div>

1. **Strip:** set the wire stripper to 1.5 mm² and strip 11 mm. There is a mark on the side of the connector as a gauge.
2. **Twist the strands lightly** with your fingers so no loose strands stick out. **Do not tin** and do not use ferrules: solder creeps under clamping pressure, and after a while the wire comes loose.
3. **Lever up,** push the wire in until it stops, **lever down.**
4. **Look:** through the transparent housing the copper must reach all the way to the back, and no bare copper may stick out of the connector.
5. **Pull:** tug each wire. It must not come out.
6. **Secure:** bundle the three connectors of each side with a 100 mm cable tie on their adhesive mount.

<figure>
<img src="/assets/images/mains-filter/step9-wago.png" alt="Wago 221-412 connectors, colour to colour" loading="lazy">
<figcaption>Step 9: Wago 221-412, always colour to colour.</figcaption>
</figure>

<figure>
<img src="/assets/images/mains-filter/photo-before-wagos.jpg" alt="Chokes in place in the box, cores ready, Wagos not yet connected" loading="lazy">
<figcaption>Chokes in place and the cores ready. The Wagos are not connected yet.</figcaption>
</figure>

**The earth runs through the filter too.** Green-yellow goes together with brown and blue through all three rings, and sits in a Wago on both sides. That way the earth runs without interruption from the plug to the power strip. There is **no** extra earth wire to an earth bar: it would bypass the choke.

### Step 10: secure the chokes

1. Lay choke A and choke B in place, with the open spaces (12 o'clock) towards their adhesive mounts.
2. Push a 200 mm cable tie through the mount, through the hole of the ring at the open space at the top, and back to the mount.
3. Tighten it until the ring no longer slides, but **not** so tight that it presses into the insulation. Cut the tail off.
4. Route the connection between choke A and choke B neatly along the bottom.
5. Gently shake the box: nothing may move.

<figure>
<img src="/assets/images/mains-filter/step10-secure.png" alt="Securing a choke with a cable tie through an adhesive mount at the open space of the ring" loading="lazy">
<figcaption>Step 10: one cable tie per choke, through the adhesive mount and the open space at 12 o'clock.</figcaption>
</figure>

<figure>
<img src="/assets/images/mains-filter/photo-chokes-in-box.jpg" alt="Both chokes secured in the box with cable ties on adhesive mounts" loading="lazy">
<figcaption>Both chokes secured with cable ties on adhesive mounts.</figcaption>
</figure>

<figure>
<img src="/assets/images/mains-filter/photo-wired.jpg" alt="The fully wired box: input on the left, output on the right, Wagos colour to colour" loading="lazy">
<figcaption>The fully wired box. Input (dirty) on the left, output (clean) on the right, the Wagos colour to colour.</figcaption>
</figure>

Rubber under the rings is not needed: the tape protects the edges and the cable tie keeps the rings in place. Extra cable ties around the turns are fine, as long as they do not press into the insulation: you should still be able to slide a small screwdriver under them. And remove every loose snippet of wire from the box before you close it.

### Step 11: test, before and after power

#### First without power, with the multimeter

<figure>
<img src="/assets/images/mains-filter/step11-multimeter.png" alt="Five multimeter checks between the plug and the outlets of the power strip" loading="lazy">
<figcaption>Step 11: the five checks. Numbers 1 to 5 match the list below.</figcaption>
</figure>

<div class="fx-how" markdown="1">
<p class="fx-how-label">Preparation</p>

- Plug **out** of the wall. Nothing plugged into the power strip. Switch of the power strip **on**.
- Multimeter on Ω, lowest range (200 Ω), or on the continuity beeper.
- Touch the two probes together. You read for example 0.3 Ω: that is the resistance of your test leads. Subtract it from every reading.
</div>

**Where to find what (Belgian and French plugs, type E):**

- **Earth on the plug** is not a pin but the metal socket at the top, between the two pins. The earth pin of the wall outlet goes into it. Put your probe in that socket, against the metal.
- **Earth on the power strip** is the pin that sticks out of each outlet.
- **Pin A and pin B** are the two round pins. Type E plugs can go in either way round, so we simply call them A and B.
- The holes of the outlets have **child protection shutters**: they only open when you push into both holes at the same time. Use thin probe tips, or push a short piece of stripped wire into the hole and measure on that.

**Checks 1 to 3: continuity (should be almost 0)**

1. **Earth.** One probe in the earth socket of the plug, the other against the earth pin of each of the 6 outlets. Expect **below 1 Ω**.
2. **Pin A.** One probe on pin A, the other in a hole of each outlet. Find the hole that reads almost 0. Expect **below 1 Ω**, and on **the same side** in all 6 outlets.
3. **Pin B.** The same for pin B and the other hole. Expect **below 1 Ω**.

If you read OL or a high value in checks 1 to 3, there is an open connection. First check whether the wires sit properly in the Wagos: stripped 11 mm, pushed in all the way, lever closed. The Wago 221 has a small **test opening** at the top for your probe: that lets you measure per connector without undoing anything.

**Checks 4 and 5: no short circuit (should be OL)**

4. **Pin A to pin B**, switch on. Expect **OL**. The lamp in the switch of the Bremounta sits between A and B, so a high value (hundreds of kΩ or more) is also fine. Then switch it off and measure again: now it must read OL. If you read a few ohms: **short circuit, do not plug it in**.
5. **Pin A to the earth socket**, then **pin B to the earth socket**. Expect **OL** every time, also with the switch on.

**Pull test.** Pull hard on both cords once more, then quickly repeat check 1.

<figure>
<img src="/assets/images/mains-filter/photo-earth-test.jpg" alt="Multimeter reading 0.19 ohm between the plug earth socket and the earth pin of an outlet" loading="lazy">
<figcaption>Check 1 on my box: black probe in the earth socket of the plug, red probe on the earth pin of an outlet. The reading of 0.19 Ω, test leads included, is well below 1 Ω.</figcaption>
</figure>

<div class="fx-warn" markdown="1">
**What a multimeter cannot see.** A multimeter measures with a few volts. A scuffed insulation against the ferrite does not always show up that way. If you want to be sure, have an **insulation test at 500 V** done, for example by an electrician or an experienced club member with an installation tester: between A and B, A and earth, and B and earth you should measure more than 1 MΩ. The first time you plug it in, use a circuit protected by an RCD, with the lid closed and only a small device connected.
</div>

#### Then with power

1. Plug the box into the wall and switch on: the lamp lights.
2. Connect laptop, screens and HamClock and check that everything works normally.
3. **Compare the noise floor.** In the evening, with all devices on: note the S-meter and the noise floor on 80, 40 and 20 m without the filter (power strip straight into the wall, with another cord) and then with the filter. Every S-unit you gain is about 6 dB.
4. **Transmit test.** Transmit for 10 minutes at the maximum power of your licence on 40 m. Laptop, screens and HamClock must keep working normally. Then unplug and feel the rings: lukewarm is fine.

### Step 12: close the lid and add a label

1. Check that nothing gets pinched under the lid and that no wire lies against the edge.
2. Screw the lid shut.
3. Stick the label on the lid and the small strip on the power strip.

A label on the lid tells anyone who opens it later (including you, in two years) what is inside and what may be plugged in:

<pre class="fx-label"><code>RF MAINS FILTER, SHACK POWER STRIP                ON3VZ
230 V AC, 50 Hz  /  max. 16 A
Only: laptop, screens, HamClock, hotspot, charger
No heaters, kettles or radio power supply
-------------------------------------------------------
Choke A: 2 x FT240-31, 8 turns, with crossover
Choke B: 1 x FT240-31, 5 turns, with crossover
Cores VTMB 3G1.5. L, N and PE together through the cores
6 x Wago 221-412 inside. No extra earth
WARNING: do not open while plugged in. Unplug first.
Built: __/__/____   Checked: ____________
</code></pre>

And on the power strip:

<pre class="fx-label"><code>FILTERED: only laptop, screens, HamClock, hotspot, charger
</code></pre>

Print it on self-adhesive polyester or vinyl label paper, or on plain paper that you laminate and stick on with double-sided tape. Degrease the lid with alcohol first.

## Safety summary

<div class="fx-table" markdown="1">

| Topic | Choice | Why |
| --- | --- | --- |
| Connectors | 6 x Wago 221-412, behind the strain relief, on an adhesive mount | The strain relief makes sure a pull on the cord never reaches a connector |
| Wire size | 1.5 mm² everywhere | All devices together draw about 2.5 A. 1.5 mm² handles up to 16 A, the same as the power strip cord |
| Tinning | Never, no ferrules either | Solder creeps away under clamping pressure, and then the wire is loose |
| Cord entry | Rubber grommet (or a cable gland), stop tie and tie on a mount | The grommet seals, the ties take up the pulling force |
| Insulation | ResQ tape around the rings | Ferrite has sharp edges and mix 31 conducts a little |
| Extra earth | None | Green-yellow runs through the cores; an extra wire would bypass the filter |
| Heat | Not a problem | 50 Hz cancels in the core. Only the HF noise becomes a little heat |
| Enclosure | Always closed | The plastic box is the second layer of insulation around the loose cores |

</div>

<div class="fx-warn" markdown="1">
**Mains voltage can kill.** Only build this if you are comfortable working with mains wiring, and only ever work on it unplugged. If you have any doubt about something electrical, have the box checked by an electrician or an experienced club member with an installation tester before you use it.
</div>

## Download

The complete build plan, with all drawings and photos, is available as a PDF. It is written in Dutch, but the drawings and the step numbers match this article.

[Download the build plan (PDF, Dutch)](/assets/files/ON3VZ-mains-filter-box-build-plan-NL.pdf)

## Sources and further reading

- [Palomar Engineers: Ferrite Mix Selection](https://palomar-engineers.com/ferrite-cores/ferrite-mix-selection)
- [K9YC: A New Choke Cookbook for the 160-10M Bands](https://www.ure.es/wp-content/uploads/wpforo/attachments/4138/2861-2018CookbookchokeK9yccompressed.pdf)
- [K9YC: RFI and Ham Radio](https://www.qsl.net/on7dy/Documentation/Solving%20RF%20problems.pdf)
- [PA0NHC: Some secrets of Common Mode Chokes](https://pa0nhc.nl/CommonModeChokes/indexE.htm)
- [N1FD: Transmission lines part III, measurements on stacked FT240-31 rings with a W1JR crossover](https://www.n1fd.org/2022/12/04/transmission-lines-part-iii/)
- [ferrite-shop.nl: FT240-31 ferrite ring](https://ferrite-shop.nl/producten/ft240-31-ferriet-ringkern/)
- On this site: [When Theory Meets Practice: How a Layered Setup Keeps My 25 W Clean](/2026/10/07/when-theory-meets-practice-clean-25w/) and [Ferrite Mix 43 and the 49:1 UNUN](/2026/07/14/ferrite-mix-43-and-the-49-1-unun/)

73, ON3VZ Kristof Cornelis

</div>
