---
layout: post
title: "Part 4/6 · Yaesu FT-450D in the Field: From IC-7300 to FT-450D, Where Is Everything?"
tags: ['Yaesu', 'FT-450D', 'Icom', 'IC-7300', 'DSP', 'Filters', 'Noise Reduction', 'Notch', 'Beginners']
excerpt: "Notch, noise reduction, twin PBT, filters, compression, RF gain, AGC, preamp, RIT, split, VOX, monitor: on the IC-7300 my hands find them without looking. Part 4 is the translation table, function by function, with the exact keys on the FT-450D."
topics: ['Station & Equipment', 'HF & DX']
series: 'FT-450D'
series_part: 4
series_total: 6
description: "From IC-7300 to Yaesu FT-450D: a translation table for notch, noise reduction, filters, compression, RF gain, AGC, preamp, RIT, split, VOX and CW."
keywords: "Yaesu FT-450D, Icom IC-7300, comparison, DSP, notch, noise reduction, filters, AGC, RIT, split, VOX, beginners"
---
<!-- FT450D-PART4 2026-12-02: new post. Revert by deleting this file -->
<style>
/* FT450D post styles, scoped to .fx-article; follows the fresh light/dark tokens */
.fx-article figure { margin: 1.8rem 0 2rem; }
.fx-article figure img { display: block; width: 100%; max-width: 860px; height: auto; margin: 0 auto; border-radius: 10px; border: 1px solid var(--c-border); }
.fx-article figcaption { font-size: .86rem; line-height: 1.5; color: var(--c-text-3); margin: .75rem auto 0; max-width: 720px; text-align: center; font-style: italic; }
.fx-article .fx-note { border-left: 3px solid var(--c-cyan, #1E6BA8); padding: .6rem 1rem; margin: 1.4rem 0; background: var(--c-surface); border-radius: 0 8px 8px 0; }
.fx-article .fx-note p { margin: 0; }
.fx-article .fx-how { border: 1px solid var(--c-border); background: var(--c-surface); border-radius: 10px; padding: .8rem 1.1rem; margin: 1.2rem 0 1.6rem; }
.fx-article .fx-how p.fx-how-label { font-family: var(--f-mono); font-size: .76rem; letter-spacing: .12em; text-transform: uppercase; color: var(--c-amber, #B8791A) !important; margin: 0 0 .4rem; }
.fx-article .fx-how ol, .fx-article .fx-how ul { margin-bottom: 0; }
.fx-article table thead th { color: var(--c-text) !important; }
.fx-article .fx-table { overflow-x: auto; }
</style>
<div class="fx-article" markdown="1">

After months on the IC-7300 MK II, some things have become automatic: a tap on NR, a turn of the PBT knobs, AN when a carrier appears. On the FT-450D those buttons are not where my hands expect them. This part is the translation table I wished I had on the first evening.

<div class="fx-note" markdown="1">
**In this part:** [Before the table: three differences in thinking](#before-the-table-three-differences-in-thinking) · [The general pattern for every DSP function](#the-general-pattern-for-every-dsp-function) · [The translation table: receive](#the-translation-table-receive) · [The translation table: transmit](#the-translation-table-transmit) · [The translation table: frequency, VFOs and memories](#the-translation-table-frequency-vfos-and-memories) · [The translation table: CW](#the-translation-table-cw) · [Quick reference: "I want to..."](#quick-reference-i-want-to) · [Next](#next)
</div>

The numbers in brackets refer to the [front panel map in Part 1](/2026/12/02/ft-450d-part-1-front-panel-menu-first-settings/#the-front-panel-at-a-glance).

## Before the table: three differences in thinking

<div class="fx-note" markdown="1">
**1. One knob for all DSP.** The IC-7300 has a key or a touch field per function. The FT-450D has one **DSP** button (2) to choose the function and one **DSP/SEL** knob (11) to switch it on and set it. The small **>** in the DSP graphic shows which function the knob is controlling.
</div>

<div class="fx-note" markdown="1">
**2. Fewer levels, more choices.** Where the Icom has a level from 0 to 15 or 0 to 100, the FT-450D often has a few fixed steps or a set of algorithms. Noise reduction is not "stronger or weaker" but "algorithm 1 to 11".
</div>

<div class="fx-note" markdown="1">
**3. IPO is the reverse of P.AMP.** On the Icom you switch the preamp **on**. On the FT-450D the preamp is on by default, and **IPO ON** switches it **off**. More on that below.
</div>

## The general pattern for every DSP function

You will use this all the time. It works for CONTOUR, NOTCH and DNR. WIDTH is the exception: it is always active, so you only turn the knob.

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to use any DSP function</p>

1. Press **DSP** (2) until the **>** stands next to the function in the DSP graphic (display area B).
2. Press **DSP/SEL** (11) once: the function switches **on**. Its graphic appears.
3. Turn **DSP/SEL** to adjust it.
4. Press **DSP/SEL** again to switch it **off**.
5. Press **DSP** until the **>** disappears, so the knob tunes again.
</div>

## The translation table: receive

<div class="fx-table" markdown="1">

| On the IC-7300 | On the FT-450D | How |
|---|---|---|
| **NR** (noise reduction, level 0 to 15) | **DNR** (Digital Noise Reduction, 11 algorithms) | DSP until **>** at DNR, press DSP/SEL (on), turn DSP/SEL to pick algorithm 1 to 11 by ear. Press DSP/SEL to switch off. |
| **NB** (noise blanker, with level, depth, width) | **NB** (on or off, no settings) | Press **NB** (4). Block diagram shows NB ON. |
| **MN** (manual notch) | **NOTCH** (IF notch) | DSP until **>** at NOTCH, press DSP/SEL (on), turn DSP/SEL slowly until the whistle disappears. |
| **AN** (auto notch) | *not available* | Use the manual NOTCH, or SHIFT and WIDTH to push the carrier out of the passband. |
| **Twin PBT** (two knobs, narrow the passband from both sides) | **WIDTH** plus **SHIFT** | WIDTH: DSP until **>** at WIDTH, turn DSP/SEL (left is narrower). SHIFT: turn the **SHIFT** knob (10), ±1 kHz. |
| **FIL1 / FIL2 / FIL3** (three filter widths) | **WIDTH**, three steps per mode | SSB: 1.8, 2.4, 3.0 kHz. CW: 300 Hz, 500 Hz, 2.4 kHz. DATA: 300 Hz, 2.4, 3.0 kHz. AM: 3, 6, 9 kHz. |
| **APF** (audio peak filter for CW) | **CONTOUR** set to **peak** | DSP until **>** at CONTOUR, press DSP/SEL (on), **hold** DSP/SEL to toggle null and peak, turn DSP/SEL to place the peak on the CW note. |
| Audio tone shaping on receive | **CONTOUR** set to **null** | Same, but with null: removes a band of frequencies (boomy bass, harsh treble) from inside the passband. |
| **RF/SQL** knob | **SQL/RF GAIN** knob (20) | Factory setting: RF gain. Fully clockwise is full sensitivity. Menu `SQL/RFG` turns it into squelch. |
| **AGC** F / M / S, with adjustable times | **AGC** AUTO / FAST / SLOW | Press **AGC** (5). AUTO is SLOW for SSB, FAST for CW and DATA. **Hold** AGC for AGC off. |
| **P.AMP 1 / P.AMP 2** | **IPO OFF** (preamp on) / **IPO ON** (preamp off) | Press **IPO/ATT** (3) until the block diagram shows what you want. |
| **ATT** 20 dB | **ATT** 20 dB | Same button **IPO/ATT** (3), four combinations. |
| **IP+** (better strong signal handling) | Closest: **IPO ON** | Bypassing the preamp improves strong signal handling, at the cost of sensitivity. |
| **RIT** | **CLAR** (clarifier) | Press **CLAR** (15), turn MAIN DIAL, up to ±9.99 kHz. **Hold** CLAR to clear. |
| **Spectrum scope / waterfall** | *not available* | See Part 6. |
| **Audio scope** | *not available* | |

</div>

### The four IPO/ATT combinations

Each press of **IPO/ATT** goes to the next line. The block diagram (display area C) shows the result.

| Display | Preamp | Attenuator | When |
|---|---|---|---|
| IPO OFF, ATT OFF | **on** | off | Quiet bands, weak signals. Highest sensitivity. Typical on 20 m and up. |
| IPO ON, ATT OFF | off | off | Busy or noisy bands. Typical on 80 m and 40 m in the evening. |
| IPO OFF, ATT ON | on | -20 dB | Rarely useful. |
| IPO ON, ATT ON | off | -20 dB | A very strong station nearby, or a contest next door. |

<div class="fx-note" markdown="1">
**Rule of thumb:** if switching IPO on makes the noise drop but the signal stays readable, leave IPO on. You lose nothing you need, and the receiver has more headroom.
</div>

## The translation table: transmit

<div class="fx-table" markdown="1">

| On the IC-7300 | On the FT-450D | How |
|---|---|---|
| **RF POWER** | Menu **`RFPOWER`** (5 to 100 W) | Hold [F], `RFPOWER`. Faster: set menu `SELDIAL` to RFPOWER, then a **press** of DSP/SEL gives direct access (Part 5). |
| **MIC GAIN** (0 to 100) | Menu **`MICGAIN`**: LOW / NOR / HIGH | NOR for the supplied microphone. HIGH for a quiet microphone. |
| **COMP** (speech compressor, level 0 to 10) | **Speech processor**, no level | Automatically on in SSB with `MICGAIN` on NOR or HIGH. `MICGAIN` LOW switches it off. |
| **TBW** and TX tone (bass, treble) | **MIC EQ**, 10 presets (0 to 9) | **Hold DSP** for one second: jumps straight to menu `MIC EQ`. 0 is flat. |
| **VOX** | **VOX** | **[F]** then **STO/VOX** (25). Menus `VOXGAIN` and `VOX DLY`. |
| **MONI** (monitor) | **MONI** on the C.S key | Menu `PNL-C.S` = MONI. Then **C.S** (22) toggles the monitor. Use headphones. |
| **Meter** Po / SWR / ALC / COMP / Id / Vd | **METER** (9): PO / ALC / SWR | Press **METER**. Supply voltage: C.S with `PNL-C.S` = **VCC**. |
| **TUNER** | **TUNE** (7) | Tap: tuner in or out. **Hold**: start tuning. |
| **Voice TX memory** | **VM1 / VM2**, 10 seconds together | Assign VM1REC, VM1MONI, VM1TX to C.S (menu `PNL-C.S`). |
| **Voice recorder** | **Digital voice recorder**, 20 seconds of receive audio | Menu `PNL-C.S` = P/B. **Hold** C.S to record, tap to play. |
| **TOT** | Menu **`TOT`** | 1 to 20 minutes, or OFF. |
| **USB-D** (data mode) | **DATA** with menu `D TYPE` = **USER-U** | Part 3. |

</div>

## The translation table: frequency, VFOs and memories

<div class="fx-table" markdown="1">

| On the IC-7300 | On the FT-450D | How |
|---|---|---|
| **SPLIT** | **SPLIT** (26) | Set TX on VFO-B, RX on VFO-A, press SPLIT. |
| **Quick split** (hold SPLIT) | **Quick split** (hold SPLIT) | **Hold SPLIT**: VFO-B becomes RX frequency plus 5 kHz (menu `QSPL F`, -20 to +20 kHz). Hold again: another +5 kHz. |
| **XFC** (listen on TX frequency) | **TXW** on the C.S key | Menu `PNL-C.S` = TXW. Hold C.S to listen on your TX frequency in split. |
| **A/B**, **A=B** | **A/B** (18), **A=B** (13) | Same idea. |
| **TS** (tuning step) | **FAST** (16), menu `DIALSTP`, **[F]** then **SPLIT/STEP** | FAST: ten times faster. DIALSTP: 1, 10 or 20 Hz for the main dial. [F] STEP: step of the DSP/SEL knob. |
| **MPAD** (memo pad) | **QMB** (Quick Memory Bank) | **STO** (25) stores, **RCL** (24) recalls. One channel, instant. |
| **Memory channels** (99) | **500 memories**, up to 10 groups, with names | **[F]** then **V/M** to write, **V/M** to recall. See Part 5. |
| **Lock** | **LOCK** (19) | Menu `LOCKMOD`: FREQ, PANEL or ALL. |

</div>

## The translation table: CW

<div class="fx-table" markdown="1">

| On the IC-7300 | On the FT-450D | How |
|---|---|---|
| **KEY SPEED** | Menu **`CWSPEED`** | 4 to 60 wpm. Faster: menu `SELDIAL` = CWSPEED. |
| **CW PITCH** | Menu **`CWPITCH`** | 400 to 800 Hz in 100 Hz steps. |
| **BK-IN** semi / full | **[F]** then **STO/VOX**, delay in menu **`CW DLY`** | `CW DLY` 30 to 3000 ms for semi break-in, or **FULL** for full break-in. |
| **Electronic keyer** | **KEYER** (14) | On or off. |
| **Paddle reverse** | Menu **`CW KEY`** | NOR or REV. |
| **AUTO TUNE** (zero beat) | **SPOT**: hold **IPO/ATT** in CW mode | You hear the spot tone; tune the dial until the received note matches it. |
| **CW-R** (reverse sideband) | **Hold MODE** in CW mode | Toggles between USB and LSB injection. |
| **Keyer memories M1 to M8** | **Beacon texts 1 to 3**, sent with PLAY1 / PLAY2 / PLAY3 on C.S | Part 5. |
| **Sidetone level** | Menu **`CWSTONE`** | Fixed level or linked to AF GAIN. |

</div>

## Quick reference: "I want to..."

| I want to... | Do this |
|---|---|
| remove a whistle | NOTCH (DSP, DSP/SEL on, turn) |
| reduce hiss | DNR (DSP, DSP/SEL on, try algorithms) |
| reduce clicks and pops | NB |
| get rid of a station next to mine | WIDTH narrower, then SHIFT away from it |
| make a weak CW signal pop out | WIDTH 500 or 300 Hz, CONTOUR peak on the note |
| calm a noisy band | IPO on, then RF GAIN a bit back |
| tune again with DSP/SEL | DSP until the **>** is gone |

## Next

In **[Part 5](/2026/12/02/ft-450d-part-5-what-the-yaesu-does-that-the-icom-does-not/)**: the things the FT-450D does that the IC-7300 does not, and the tips that make it pleasant in the field.

73 de ON3VZ

</div>
