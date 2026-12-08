---
layout: post
title: "Part 1/3 · Yaesu FT-65E From Scratch: 67 FM Channels, 10 Banks and a File You Can Download"
tags: ['Yaesu', 'FT-65', 'Handheld', 'FM', 'Repeaters', 'CTCSS', 'SvxLink', 'Memory Programmer', 'VHF', 'UHF', 'Beginners']
excerpt: "My Yaesu FT-65E handheld had grown into a random list of channels. I wiped it and started again: only pure FM repeaters, the tone on transmit only, SvxLink marked with a star, and ten banks by region and by route. Part 1: the context, the rules, every bank, and the file to download."
topics: ['VHF/UHF & Digital Voice']
series: 'FT-65'
series_part: 1
series_total: 3
description: "Yaesu FT-65E from scratch part 1: 67 pure FM repeater channels in 10 banks by region and route, the design rules, and a memory file to download."
keywords: "Yaesu FT-65E, FT-65, handheld, memory banks, FM repeaters, CTCSS, SvxLink, channel list, download, VHF, UHF, beginners"
---
<!-- FT65-PART1 2026-11-30: new post. Revert by deleting this file, assets/images/ft65/ and assets/files/ft65e-on3vz-channels-2026-11.zip -->
<style>
/* FTM510D post styles, scoped to .fx-article; follows the fresh light/dark tokens */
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

The Yaesu FT-65E is the small handheld that goes everywhere with me: in the jacket, on a walk, on holiday, next to the bed during a net. The Yaesu FTM-510DE in the car got a complete overhaul in the [FTM-510DE series](/2026/11/23/ftm-510de-part-1-backup-firmware-every-setting/). The handheld deserved the same treatment.

Over time I had programmed it the way most beginners do: a channel here, a repeater someone mentioned there, a test that was never removed. It worked, more or less. But I could not tell you why a channel was set the way it was, and I never used the banks, the scan limits or the programmable keys.

So I wiped it and started again. This series is the result. It is written for beginners like me: what each choice is, why I made it, exactly which keys to press, and a file you can download and adapt.

<div class="fx-note" markdown="1">
I am a Belgian Class C radio amateur living in Hoboken, Antwerp. The radio is the Yaesu FT-65E, the European version. I programmed it with the Yaesu **FT-65 USA/EU Memory Programmer**, version 1.10.0, and a programming cable in the microphone jack. Key sequences were checked against the FT-65R/E Operating Manual and Advance Manual.
</div>

## The plan for this series

- **Part 1 (this post):** the context, the design rules, every bank, and how to load the file.
- **[Part 2](/2026/11/30/ft-65-part-2-every-setting-explained/):** every setting in Function Setup, VFO, Home, the scan limits, the P keys and the DTMF memories for EchoLink, with the value I chose and why.
- **[Part 3](/2026/11/30/ft-65-part-3-daily-use-when-and-how/):** daily use. Which bank when, scanning, EchoLink, the 1750 Hz tone, and what to do when a repeater does not answer.

## The starting point

A handheld is a different radio from a mobile. It has a small antenna, it is often used indoors or on foot, and you switch it on in places you do not know. That changes the questions:

- Which repeaters can I reach from **here**, today?
- Can I find them in a few key presses, without a list on paper?
- Will I **hear** the repeater, even if its tone settings are not what I think they are?

The same master list of repeaters that I built and checked for the FTM-510DE is the source for the handheld. One list, two radios, so a repeater that changes frequency is fixed in one place.

## The design rules

### 1. Only pure FM repeaters

The FT-65 is an analog FM radio. A repeater that also carries C4FM, DMR or D-STAR traffic on the same frequency gives you carriers and noise you cannot decode. On the FTM-510DE that is manageable with tone squelch. On the handheld I chose to leave them out completely.

So these are **not** in the FT-65: ON0AN (439.350), ON0ANR, ON0DP, ON0WAL, ON0UBA, ON0RCL, ON0GAL, ON0GRC, ON0CK, ON0DST, the 2 m ON0NR, ON0CRD, ON0LUS, ON0RCA, ON0LU, ON0PAJ, ON0MNS, the 2 m ON0ODR, the 70 cm ON0KTK, two ON0OST channels, ON0BAF, ON0NOL, ON0DV and ON0LGE.

Many of these are excellent repeaters. They are simply not for an FM-only handheld.

### 2. The tone on transmit only

Most Belgian repeaters only open when your radio sends a sub-audible CTCSS tone, for example 79.7 Hz or 131.8 Hz. That is **tone encode**. The radio can also use the tone on receive, so the squelch only opens when the repeater sends the tone back. That is **tone squelch** (decode).

I use the tone **only on transmit**. In the software that is **SQL Type: T-Tone** with **CTCSS Decode: Off**.

Why? Because not every repeater sends the tone back, and some do it only part of the time. With tone squelch on, you then hear nothing while somebody is actually talking. On a handheld I would rather hear a little noise than miss a call.

<div class="fx-how" markdown="1">
<p class="fx-how-label">In the Memory Programmer</p>
- **CTCSS Encode:** the repeater tone, for example 131.8
- **CTCSS Decode:** Off
- **SQL Type:** T-Tone
- **Offset Direction:** Minus (most repeaters), Plus (the 430 MHz repeaters), Simplex (direct)
</div>

### 3. Shift, step and bandwidth

- **2 m repeaters:** minus 0.6 MHz.
- **70 cm repeaters (438 to 440 MHz):** minus 7.6 MHz.
- **A few 430 MHz repeaters** (ON0VBT, ON0WTO, ON0CLR U, ON0HTT): **plus 1.6 MHz**. They listen on 432 MHz. These are the ones to double-check after loading a file.
- **Step:** 12.5 kHz everywhere. That is the Belgian channel raster.
- **Wide or narrow:** per repeater, as the repeater uses it. Many newer repeaters are narrow (12.5 kHz). If people say you sound quiet, the repeater is probably wide and your channel is narrow, or the other way round.

### 4. SvxLink repeaters start with a star

In Flanders and Wallonia a growing number of FM repeaters are linked through **SvxLink**. One call on ON0DEN is heard on ON0ORA, ON0BXL, the coast and more. That is great, but it also means your test call goes out on a whole network.

So every SvxLink repeater has a **\*** in front of its name: \*ON0DEN, \*ON0ORA, \*ON0BXL. One glance at the display and you know: keep it short, the whole network hears you.

### 5. Names of eight characters

The FT-65 shows eight characters. I use the callsign, plus **V** (VHF, 2 m) or **U** (UHF, 70 cm) when a site has both: ON0LG V and ON0LG U. **EL** stands for an EchoLink simplex node, like EL VOS.

### 6. Banks by region and by route

The FT-65 has 200 memories and 10 banks. A channel can be in more than one bank. I used that: seven banks by **region**, two banks by **route**, and one bank with all **SvxLink** repeaters. Every channel is in at least one bank.

## The simplex channels

| Ch | Name | Frequency | Why |
|---|---|---|---|
| 1 | WLD 2m | 144.675 | My club, WLD |
| 2 | WLD 70cm | 438.625 | Club 70 cm simplex |
| 3 | CALL 2m | 145.500 | IARU FM calling frequency on 2 m |
| 4 | CALL 70 | 433.500 | IARU FM calling frequency on 70 cm |

The calling channels are in almost every bank. Wherever you are, you can always fall back to them.

## The ten banks

| Bank | Name | What is in it |
|---|---|---|
| 1 | Antwerp (home) | WLD 2m and 70cm, both calling channels, ON0AND, ON0BEL, ON0LIR, ON0HRT, ON0KVG, ON0WL, \*ON0DEN, \*ON0ORA, \*ON0BXL |
| 2 | Waasland | WLD 2m, CALL 2m, ON0AND, ON0BEL, ON0WL, \*ON0DEN, ON0DEN V, \*ON0APS, ON0GBN V, ON0OV, ON0ZTM, \*ON0ORA, \*ON0BXL |
| 3 | Brussels-Leuven | CALL 2m, ON0AND, ON0BEL, ON0ZK V/U1/U2, ON0VBT, ON0TLO, \*ON0ORA, ON0HAL, ON0BA, \*ON0HOE, ON0BT, ON0MSF, \*ON0BXL, ON0BTS |
| 4 | Kempen-Limburg | CALL 2m, ON0BEL, ON0HRT, ON0KVG, ON0ZK V/U1/U2, ON0TLO, \*ON0BXL, ON0NL, ON0LB V, \*ON0LB, EL LIL, EL VOS |
| 5 | Coast-West | CALL 2m, ON0BEL, ON0WV, \*ON0OSB, ON0KTK, ON0FF V/U, \*ON0OST, \*ON0UHF, \*ON0ONZ, ON0HVL, ON0VHF, and western Hainaut: ON0HC, ON0HT, ON0CLR V/U, ON0HTT |
| 6 | Ardennes | CALL 2m, ON0BEL, \*ON0NR, ON0HSB, ON0CS, ON0PHI, ON0LTV, ON0CDZ, EL LUS, EL NR |
| 7 | East Cantons | CALL 2m, ON0LG V/U, ON0RBO, ON0EPL, ON0TB V/U, ON0LTV |
| 8 | Route West | Antwerp to Ghent to the coast (20 channels) |
| 9 | Route South | Antwerp to Brussels to Namur to the Ardennes (19 channels) |
| 10 | SvxLink | All 13 SvxLink repeaters with a star |

### Why region banks and route banks?

A **region bank** is for when you stay somewhere: at home, a day in Leuven, a week in the Ardennes. You scan one bank and hear only what is reachable there.

A **route bank** is for when you are moving: in the train or as a passenger in the car. The repeaters are roughly in the order you pass them, so you step down the list as you travel. ON0BEL appears in many banks because its simulcast network covers a large part of the country.

The **SvxLink bank** is the "who is on the network" bank. Scan it and you hear the linked network from wherever you have coverage.

<!-- REPEATER-MAP 2026-12-08: bank map. Revert: remove this block up to the end marker -->
### The banks on a map

Choose a bank and the map shows every repeater in it, with a circle that **estimates** how far you reach it with the FT-65E and its standard antenna. The other repeaters of the radio stay grey. Click anywhere on the map, or press **Where am I?** on your phone, to see which repeaters of that bank should work from that spot. That is the quickest way to pick the right bank before a trip.

{% include repeater-map.html device="ft65" %}
<!-- REPEATER-MAP end -->

## The core channels I checked one by one

For the channels I use most, I compared three things: the old handheld, the FTM-510DE that works, and current online sources.

| Ch | Name | RX | Shift | Tone (TX) | Width |
|---|---|---|---|---|---|
| 1 | WLD 2m | 144.675 | simplex | none | Wide |
| 5 | ON0AND (Oudaan, Antwerp) | 438.9875 | minus 7.6 | 131.8 | Narrow |
| 6 | ON0BEL (Bosto tower, Antwerp) | 438.650 | minus 7.6 | 131.8 | Wide |
| 10 | ON0WL | 438.775 | minus 7.6 | 79.7 | Wide |
| 11 | \*ON0DEN (Dendermonde) | 439.0375 | minus 7.6 | 79.7 | Narrow |
| 34 | \*ON0ORA (Opwijk) | 438.800 | minus 7.6 | 131.8 | Wide |
| 41 | \*ON0BXL (Brussels) | 439.550 | minus 7.6 | 131.8 | Narrow |

## Download

You can download my file as an example: [ft65e-on3vz-channels-2026-11.zip](/assets/files/ft65e-on3vz-channels-2026-11.zip). It contains:

- **ON3VZ_FT65_BASIS_2026-11.dat:** the complete file for the Memory Programmer, with all channels, banks and the settings from Part 2.
- **ON3VZ_FT65_channels_2026-11.csv:** the same channel list as a spreadsheet.
- **README.txt**

<div class="fx-note" markdown="1">
This file is made for my radio and my area. Repeaters change frequency, tone and mode. Check every repeater against current sources (ON0.be, RepeaterBook, the club websites) before you rely on it.
</div>

## Loading the file, safely

<div class="fx-how" markdown="1">
<p class="fx-how-label">Step by step</p>
1. **Make a backup first.** Radio off, cable in the microphone jack, radio on. In the Memory Programmer: **Program > Read from Radio**, then **File > Save as**, for example `FT65_old.dat`. If anything goes wrong, this file brings your radio back.
2. **File > Open** the downloaded `.dat` file.
3. **Check before writing:**
   - the core channels against the table above;
   - channels 38, 42, 50 and 51: **Offset Direction** must show **Plus**;
   - the **Bank Channel** window: bank 1 has 13 channels, bank 10 has 13;
   - **Set > Function Setup:** the settings from Part 2.
4. **Program > Write to Radio.**
5. **Test** a few repeaters you know (Part 3 explains how).
</div>

If you want to change the file: change it in the software, save it, and write it again. Avoid editing channels on the radio itself, because then the file on your computer no longer matches the radio.

In [Part 2](/2026/11/30/ft-65-part-2-every-setting-explained/) we go through every setting: Function Setup field by field, VFO and Home, the scan limits, the four P keys, and the DTMF memories that make EchoLink one key press.

73 de ON3VZ

</div>
