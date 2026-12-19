---
layout: post
title: "Part 1/2 · Radioddity GD-88: Setup, CPEditor and a 423 Channel Belgian Codeplug"
series: 'GD-88'
series_part: 1
series_total: 2
tags: ['DMR', 'FM', 'Radioddity', 'GD-88', 'Codeplug', 'CPEditor', 'BrandMeister', 'APRS', 'Hotspot', 'VHF', 'UHF', 'Handheld', 'Beginners']
excerpt: "My third DMR handheld, the Radioddity GD-88, with GPS and APRS. Part 1 is the setup: what the radio can do, the cable lesson, CPEditor, the RX group trap, and how my HD1 and DM-1801 Pro layout became a 423 channel codeplug in 16 zones, built from a script and loaded as one JSON file."
topics: ['VHF/UHF & Digital Voice', 'Station & Equipment']
description: "Radioddity GD-88 for FM, DMR and APRS in Belgium: CPEditor, programming cable, the RX group trap, a 423 channel codeplug in 16 zones, QSY zone, hotspot zone and BrandMeister APRS."
keywords: "Radioddity GD-88, caller ID, Ham Contacts, CPEditor, DMR, codeplug, RX group, APRS, BrandMeister, 206999, hotspot, QSY, Belgium, ON3, beginners"
---
<!-- GD-88 2026-12-20: Ham Contacts chapter, narrow RX groups and key text added later (revert that commit to undo). -->
<!-- GD-88 2026-12-19: new posts (part 1 and 2). Revert by deleting both post files, assets/images/gd88/ and the GD-88 series entry in _data/manuals.yml -->
<style>
/* GD-88 post styles (copied from the HD1 post), scoped to .dm-article; follows the fresh light/dark tokens */
.dm-article { --dm-accent: var(--c-cyan, #1E6BA8); --dm-warm: var(--c-amber, #B8791A); --dm-ok: var(--c-primary, #0E8A50); --dm-red: #B3412E; }
.dm-kicker { font-family: var(--f-mono); font-size: .78rem; letter-spacing: .14em; text-transform: uppercase; color: var(--dm-warm) !important; margin: 0 0 .4rem !important; }
.dm-lead { font-size: 1.28rem; line-height: 1.5; color: var(--c-text) !important; font-weight: 300; margin: 0 0 .7rem !important; max-width: 760px; }
.dm-byline { font-family: var(--f-mono); font-size: .8rem; color: var(--c-text-3) !important; margin: 0 0 1.6rem !important; }
.dm-fig { margin: 1.6rem 0 2rem; }
.dm-fig img { display: block; width: 100%; height: auto; border: 1px solid var(--c-border); border-radius: 8px; }
.dm-fig.dm-narrow img { max-width: 560px; margin: 0 auto; }
.dm-fig.dm-phone img { max-width: 360px; margin: 0 auto; }
.dm-fig figcaption { font-size: .86rem; line-height: 1.5; color: var(--c-text-3); margin: .75rem auto 0; max-width: 680px; text-align: center; font-style: italic; }
.dm-box { margin: 1.4rem 0 1.6rem; padding: 1rem 1.4rem .25rem; border-radius: 12px; border: 1px solid var(--c-border); border-left: 4px solid var(--dm-accent); background: var(--c-surface-2); }
.dm-box-label { font-family: var(--f-mono); font-size: .76rem; letter-spacing: .12em; text-transform: uppercase; color: var(--dm-accent) !important; margin-bottom: .45rem !important; }
.dm-why { border-left-color: var(--dm-warm); }
.dm-why .dm-box-label { color: var(--dm-warm) !important; }
.dm-mean { border-left-color: #7A5BA8; }
.dm-mean .dm-box-label { color: #7A5BA8 !important; }
.dm-steps { border-left-color: var(--dm-ok); }
.dm-steps .dm-box-label { color: var(--dm-ok) !important; }
.dm-warn { border-left-color: var(--dm-red); }
.dm-warn .dm-box-label { color: var(--dm-red) !important; }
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
@media (max-width: 760px) { .dm-lead { font-size: 1.12rem; } .dm-box { padding: .9rem 1rem .2rem; } }
</style>

<div class="dm-article" markdown="1">

<p class="dm-kicker">ON3VZ · DMR for beginners · Radioddity GD-88</p>
<p class="dm-lead">A third DMR handheld, and the first one with a real GPS and APRS. The same Belgian codeplug logic as my Ailunce HD1 and Baofeng DM-1801 Pro, rebuilt for a radio with one very sneaky receive setting.</p>
<p class="dm-byline">ON3VZ Kristof Cornelis · December 2026</p>

<figure class="dm-fig dm-phone"><img src="/assets/images/gd88/radio-dual-display.jpg" alt="The Radioddity GD-88 with the hotspot channel HS 2061 on the upper line and the FM repeater ON0AND on the lower line" loading="lazy"><figcaption>The finished GD-88 on my desk: the hotspot channel on the upper line (zone 3), ON0AND on the lower line (zone 1)</figcaption></figure>

After the [Baofeng DM-1801 Pro]({% post_url 2026-10-29-dm1801pro-part-1-setup %}) and the [Retevis Ailunce HD1]({% post_url 2026-12-09-retevis-ailunce-hd1-setup-codeplug-daily-use %}), a Radioddity **GD-88** joined the desk. Why a third one? It has two real receivers, 7 W, a built-in GPS and, above all, it can send **APRS** positions both on 144.800 MHz and through BrandMeister. And I could not resist the challenge of giving it the same Belgian codeplug as the other two.

This is a two part post:

- **Part 1 (this page): setup.** What the radio does, the cable and software, the trap with RX groups, and how the codeplug was built and loaded.
- **Part 2: [daily use]({% post_url 2026-12-19-radioddity-gd-88-part-2-daily-use-qsy-hotspot-aprs %}).** Keys, dual display, zones, repeaters, the hotspot, QSY, APRS and the situations I actually use it in.

Two limits as always. My ON3 (class C) licence is **only valid in Belgium**, so the codeplug only holds Belgian repeaters. And the GD-88 does **FM and DMR only**: a C4FM or D-STAR repeater is just noise on it.

### How to read this post

<div class="dm-legend"><span class="l-what">What we do</span><span class="l-why">Why</span><span class="l-mean">What it means</span><span class="l-steps">Step plan</span><span class="l-warn">Watch out / lesson learned</span></div>

<div class="dm-toc" markdown="1">
1. [The radio in one table](#gd-1)
2. [Not for ON3 in Belgium: crossband and SFR](#gd-2)
3. [What you need before you start](#gd-3)
4. [Software: CPEditor](#gd-4)
5. [Cable and COM port: my lesson](#gd-5)
6. [Backup first](#gd-6)
7. [The RX group trap](#gd-7)
8. [How I designed the codeplug](#gd-8)
9. [The QSY zone and the hotspot zone](#gd-9)
10. [FM tones: when to listen with a tone](#gd-10)
11. [Building it with a script and loading one JSON file](#gd-11)
12. [Radio settings and keys](#gd-12)
13. [APRS: the set up](#gd-13)
14. [Writing to the radio and first checks](#gd-14)
15. [Callsigns on the screen: Ham Contacts](#gd-15)
</div>

<h2 id="gd-1">1. The radio in one table</h2>

| Item | Radioddity GD-88 |
|---|---|
| Bands | VHF 136 to 174 MHz, UHF 400 to 480 MHz (I only transmit in 144 to 146 and 430 to 440 MHz) |
| Modes | FM and DMR Tier II (analog + digital) |
| Power | High about 7 W, Low about 2.5 W (VHF and UHF) |
| Receivers | Two real receivers, so A and B can really listen at the same time |
| Memory | 4000 channels, **16 zones** with up to 250 channels each |
| Names | Channel and zone names **max 10 characters** |
| GPS and APRS | Built-in GPS, analog APRS (1200 baud, transmit only) and digital APRS via DMR |
| Battery | 7.4 V, 3000 mAh |
| My firmware | A: B49E.DBT.EOPSAB.023, B: B49C.DBT.EHRNAB.013, both 27 March 2025 |

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">What it means</p>
Only **16 zones** is the big difference with my HD1 (31 zones). And a channel lives **inside a zone**: a repeater that sits in three zones exists three times. Both facts decide how the codeplug is built.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: read your firmware version</p>

1. Radio on. Press the menu key and scroll to **Device Info**, then **Version**.
2. Write down the two lines (VFO A and VFO B).
3. Compare with the support page of Radioddity. Mine is from March 2025: no update needed. Firmware of 23 May 2024 or later also fixes the RX group problem of chapter 7 in part.
</div>

<h2 id="gd-2">2. Not for ON3 in Belgium: crossband and SFR</h2>

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Not for ON3 in Belgium</p>
The GD-88 has **crossband repeat** (receive on one band, retransmit on the other) and **SFR** (single frequency repeat, using the two timeslots). As a class C amateur I may **not** run an unattended or relayed station in Belgium, so I **do not use these functions**: they are not in my codeplug and not on a key. Relay mode is off on every channel. If you are unsure what your class allows, ask the BIPT before you transmit.
</div>

<h2 id="gd-3">3. What you need before you start</h2>

- A **DMR ID** from RadioID.net and a **BrandMeister account**: explained step by step in [the DM-1801 Pro post]({% post_url 2026-10-29-dm1801pro-part-1-setup %}). The same ID goes into every radio you own. Mine is **2060971**.
- The **programming cable** (K-type, goes into the speaker and microphone socket). More on that in chapter 5.
- A **Windows PC** and the free **CPEditor**.
- Optional: a **Pi-Star hotspot** (mine: 438.100 MHz, colour code 1).

<h2 id="gd-4">4. Software: CPEditor</h2>

<div class="dm-box" markdown="1">
<p class="dm-box-label">What we do</p>
We use **CPEditor** by MM7DBT (cpeditor.co.uk), not the original programming software. It is free, it is much easier, and it can import and export CSV and JSON.
</div>

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Why not the original software</p>
Since version 9.2.40 the original GD-88 software no longer imports or exports a channel CSV. CPEditor does, it sorts and moves channels, and it shows everything on clear tabs.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan</p>

1. Go to **cpeditor.co.uk** and download **CPEditor.exe** and **CPEUpdater.exe** into a folder of their own (for example `C:\CPEditor`).
2. Double-click **CPEditor.exe**. If Windows says you must install the **.NET Desktop Runtime**, click the link, install the **x64** version and start CPEditor again.
3. Run **CPEUpdater.exe** now and then to get the latest version. Mine shows version 09.15.2139.
4. The tabs at the top are: Device Info, Radio Settings, Menu Settings, Other Settings, DMR Settings, APRS Settings, Button Settings, Contacts, RX Groups, Scan Lists and Zones/Channels.
</div>

<h2 id="gd-5">5. Cable and COM port: my lesson</h2>

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Lesson learned: Unexpected Response From Radio</p>
My first **Read From Radio** gave the error **"Unexpected Response From Radio"**. Two causes, and I had both:

1. **The plug was not fully in the radio.** The plug of the GD-88 cable has to go in **all the way to the stop**. You think it is in, but it clicks the last millimetres. Push harder than feels comfortable.
2. **The first cable (a PL2303 type) did not work.** The Baofeng programming cable I already owned worked right away once pushed in. According to the manual, newer GD-88 cables are FTDI based, so a cable of the wrong chip type can fail.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan</p>

1. Radio **on**, cable plugged into the radio first, then into the PC. Use a USB port you can reuse (mine: the top USB port of the laptop).
2. Press **Windows key + X**, choose **Device Manager**, open **Ports (COM and LPT)**. Unplug and replug the cable: the entry that disappears and comes back is yours. Mine is **COM3**.
3. In CPEditor choose the port, then **Read From Radio**. Do not touch the radio until it is done.
</div>

<h2 id="gd-6">6. Backup first</h2>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan</p>

1. Radio on, cable in. **Read From Radio**.
2. **File, Save** as `GD88_factory_2026-12-19.json` in a folder of its own. CPEditor saves in **JSON**, a text file you can open in any editor.
3. Make a second copy on a USB stick or in the cloud, and never edit that file.
4. Work in a copy: **File, Save** as `GD88_v1.json`.
</div>

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Why</p>
The factory file also contains the defaults and calibration data of your unit. It also tells you exactly how every value must be written: I used it as a template for my own file (chapter 11).
</div>

<h2 id="gd-7">7. The RX group trap</h2>

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Watch out: no RX group, no sound</p>
On the GD-88, a digital channel has an **RX group**: the list of talkgroups you hear on that channel. If the talkgroup of the channel is **not in the RX group**, and Promiscuous mode is off, you hear **nothing**. The radio looks fine, the repeater is fine, and it is silent.
</div>

Newer firmware (from 23 May 2024) lets you hear the talkgroup that is assigned to the channel even without an RX group. I do not rely on that: in my codeplug **every digital channel has an RX group of its own, named like its talkgroup**, and that group holds **only that talkgroup plus 206112 (SOS)**. I checked this for all 230 DMR channels before I wrote the file.

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Why one talkgroup per RX group</p>
During a call the screen shows the **caller** and the **name of the RX group**, but not the talkgroup of the call. With one wide RX group on my hotspot I could hear a call on 206 while the channel was set to 2061. My PTT would then have gone to 2061, where the other station does not hear me. With a narrow group I only hear what I can answer, and because the group is named like its talkgroup I see on the screen where the call is. SOS is in every group on purpose: if it ever comes, I want to hear it.
</div>

| RX group | Contents | Used on |
|---|---|---|
| 206 BE | 206, 206112 | the 206 channels |
| 2061 VL | 2061, 206112 | the 2061 channels and HS 2061 |
| 2064 QSY | 2064, 206112 | the QSY channels of 2064, and so on for 2065 to 2069 and 20620 |
| 9 Lokaal | 9, 206112 | local talkgroup, and the two Parrot channels |
| 99 Simplex | 99, 206112 | DMR simplex |

That is **25 RX groups**, one per talkgroup, including the international ones on the hotspot (204, 208, 235, 262, 270, 901 to 903, 91, 92, 922 and 923). Do you want to hear another group on the hotspot? Turn to the channel of that group.

<h2 id="gd-8">8. How I designed the codeplug</h2>

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Why the same layout as the other radios</p>
A home zone, zones for places I visit, zones per province, one zone with every Belgian DMR repeater on 206, a zone for SvxLink nodes. If all my radios use the same names and zones, I never have to think "where was that repeater on this one".
</div>

**The building blocks:**

- **FM repeaters and simplex:** my club frequency WLD 144.675, the calling channels 145.500 and 433.500, and the Belgian FM repeaters with their tone.
- **25 DMR repeaters** from BrandMeister, each with **three channels**: `206` on timeslot 1, the regional group (`2061`, `2062` or `2063`) on the slot where the repeater carries it, and a `QSY` channel (2064) on timeslot 2.
- **28 contacts** (talkgroups and the two Parrot echo test IDs), **25 RX groups** (one per talkgroup) and **7 scan lists**.

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Why a channel for 2061 on a repeater without a static 2061</p>
A repeater only carries a talkgroup that is **static** there, or one that someone has just keyed. On a repeater without a static 2061 the channel still works as a **calling channel**: a short press on PTT opens the talkgroup on that repeater for a while. I checked the static lists on BrandMeister and put each regional channel on the right slot (TS2 at ON0AN, ON0SNW, ON0TLS and ON0VTI, TS1 at the others).
</div>

My 16 zones (the maximum of the GD-88):

| # | Zone | Channels | Contents |
|---|---|---|---|
| 1 | QTH Antw | 25 | WLD, FM repeaters around Antwerp, DMR ON0AN, ON0KB, ON0SNW, V40, U280 |
| 2 | Simplex | 5 | WLD, 145.500, 433.500, DMR 433.450 (TG 99), APRS 144.800 |
| 3 | Hotspot | 26 | 438.100 MHz, colour code 1, low power, 24 talkgroups plus 2 Parrots |
| 4 | QSY QTH | 28 | QSY talkgroups 2064 to 2069 and 20620 on four repeaters |
| 5 | Sinaai | 25 | places I visit |
| 6 | Leuven | 26 | places I visit |
| 7 | Hasselt | 26 | places I visit |
| 8 | Kust | 34 | the coast |
| 9 | Marche | 12 | holiday zone |
| 10 | Malmedy | 12 | holiday zone |
| 11 | SvxLink VL | 17 | Flemish SvxLink nodes |
| 12 | Onderweg | 25 | all Belgian DMR repeaters on 206 |
| 13 | P Antw-Lim | 40 | provinces Antwerp and Limburg |
| 14 | P Vlaander | 58 | East and West Flanders |
| 15 | P Brab-Bru | 23 | Flemish Brabant, Brussels, Walloon Brabant |
| 16 | Wallonie | 41 | Hainaut, Namur, Liege, Luxembourg |

**Total: 423 channels.** Compared with the HD1 I dropped the eight route zones and merged the provinces, but I kept Marche and Malmedy, my fixed holiday zones. Names are max 10 characters, so ON0SNW's channels are `SNW 206`, `SNW 2061` and `SNW QSY`, and the contact "206112 Nood" became **206112 SOS**.

<h2 id="gd-9">9. The QSY zone and the hotspot zone</h2>

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">What it means: QSY in Belgium</p>
In Belgium you call on **206** (timeslot 1), and after contact you move to a **QSY talkgroup on timeslot 2**, so 206 is free again. The groups are **2064 to 2069** plus **20620**, the chat talkgroup. They are on demand: a repeater carries them only after someone presses PTT on that group.
</div>

My zone **QSY QTH** has all of them on four repeaters near me: **AN, SNW, KB and TLS**. That is 4 repeaters times 7 talkgroups, 28 channels, all on timeslot 2, each with the RX group of its own talkgroup. A short press on PTT is enough to wake up a QSY group on that repeater.

The **Hotspot** zone is my own playground: one channel per talkgroup on 438.100 MHz, timeslot 2, colour code 1, low power, DMR Mode **Simplex**. It holds all Belgian groups, the QSY groups, **9** (local), the international groups **91** (world), **92** (Europe), **204** (NL), **208** (FR), **235** (UK), **262** (DE), **270** (LU), the English-speaking and Dutch-speaking overflow groups **901, 902, 903, 922** and **923**, plus the two Parrots (`HS Par BE` and `HS Par BM`).

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Why foreign talkgroups are allowed</p>
Talking to foreign stations through a talkgroup is no different from working a foreign station on HF. What my class C licence does not allow is operating a radio **in** a foreign country.
</div>

<h2 id="gd-10">10. FM tones: when to listen with a tone</h2>

For FM, every repeater needs a **tone on transmit** (CTCSS, for example 131.8 or 79.7) to open. On receive I keep the tone **off**, because a tone-squelch on receive keeps the squelch closed if the repeater does not send that tone, and then you hear nothing while someone is talking.

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">The exception: hybrid repeaters</p>
Some repeaters also send a tone on their output (they are shared analog and digital repeaters, and the tone filters out the digital noise). On those I set the **receive tone equal to the transmit tone**: ON0UBA (V and U), ON0DST, ON0GAL, ON0PAJ, ON0CRD, ON0NR (V and U), ON0RCA (V and U), ON0DV FM, ON0VHF and ON0KTK U. ON0LIR and ON0HRT stay without a receive tone.
</div>

The few repeaters that open with a **1750 Hz tone burst** (ON0HT, ON0CLR, ON0HTT, ON0PHI, ON0RBO) are opened with a key: see chapter 12.

<h2 id="gd-11">11. Building it with a script and loading one JSON file</h2>

<div class="dm-box" markdown="1">
<p class="dm-box-label">What we do</p>
Instead of typing 423 channels, I keep the whole codeplug in **one small script**. It writes a master list, checks the rules (names, RX groups, zones, limits) and builds the **JSON file** that CPEditor opens.
</div>

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Why</p>
If a repeater changes, I change it **once** in the script and rebuild. And the script checks what you easily miss: a name of 11 characters, a channel without its talkgroup in the RX group, more than 16 zones.
</div>

The steps behind the scenes:

1. **Learn the exact format.** I made a test export from CPEditor with a CTCSS tone on one analog channel, because the way a tone is written was not obvious. In the JSON it is `"Tone Type Tx": "CTCSS"` with `"Tone Tx": "110.9"`. Frequencies are in hertz.
2. **Remove every factory zone, contact, RX group and scan list.** A factory template contains default channels such as the American example repeaters. I replaced all of that with my own data.
3. **Build and check.** The script fills in channels, contacts, RX groups, zones and scan lists and stops with an error if anything breaks a rule.
4. **Open the file in CPEditor.** Check the counters.

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: open the file and check it</p>

1. In CPEditor: **File, Open**, choose the JSON file.
2. Check: **Contacts 28**, **Zones 16**, **Channels 423**.
3. Open the **Zones/Channels** tab and click a few channels: a DMR one (RX group, contact, slot, colour code) and an FM one (tone).
4. Save under a new name before you write to the radio.
</div>

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Lesson learned: the export CSV is not your codeplug</p>
CPEditor also exports the channels and contacts as CSV. Use that to **look** at your codeplug, or to compare, but keep the JSON as the real file: it contains every setting.
</div>

<h2 id="gd-12">12. Radio settings and keys</h2>

Most settings stay at factory value. What I set or checked:

| Setting | Mine | Why |
|---|---|---|
| Radio name and DMR ID | ON3VZ, 2060971 | identification |
| Key tone | Off | no beep on every key |
| Squelch level A and B | 5 | factory value, works fine |
| Timeout timer | 180 s | stops a stuck PTT (factory value) |
| GPS (DMR Settings) | Off | no automatic reports, see chapter 13 |
| Encryption | Off, and removed from the menu | not allowed on amateur bands |

**Keys.** P1 to P4 each have a short and a long press (long = 2 seconds):

| Key | Short press | Long press |
|---|---|---|
| P1 (side) | Monitor | Promiscuous mode |
| P2 (upper side key) | Zone switch | Scan |
| P3 (orange, top) | High / low power | 1750 Hz tone burst |
| P4 | GPS on / off | Talk around |

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Why these keys</p>
**Monitor** to check a frequency before I transmit. **Zone switch** to step through 16 zones without the menu. **High/low power** for the hotspot and for battery. **1750 Hz** for the old Walloon repeaters. **Talk around** is simply direct transmitting on the repeater output frequency, without a repeater in between. It is **not** crossband or relay. **GPS** to switch it off quickly.
</div>

In CPEditor the keys are on the **Button Settings** tab: pick the function in each dropdown. The names in the list are, for example, `MONITOR`, `PROMISCUOUS_MODE`, `ZONE_SWITCH`, `SCAN`, `HI_LO_POWER`, `TONEBURST_1750HZ`, `GPS_TOGGLE` and `RPTR_TALKAROUND`.

<h2 id="gd-13">13. APRS: the set up</h2>

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">What it means</p>
The GD-88 can send APRS two ways: **analog** (an AFSK packet on 144.800 MHz, like the FTM-510D does) and **digital** (a position report through a BrandMeister repeater, which BrandMeister puts on aprs.fi). The radio only **sends**: it does not decode APRS packets that it receives, so it is not an APRS receiver. Digital APRS needs a GPS fix or a fixed position.
</div>

**My choices:**

- **SSID -7.** My FTM-510D in the car uses ON3VZ-9, and -7 is the usual SSID for a handheld. Callsign: ON3VZ-7.
- **Digital APRS only on one channel** (ON0AN 2061), so the radio never beacons on other channels. To stop APRS quickly, select another channel.
- **GPS in the DMR menu stays Off.** That is the older method. APRS has its own settings.
- **Beacon location: GPS.** Latitude and longitude stay 0 and are not used. Do not test indoors without a GPS fix.

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Lesson learned: check the APRS tab before you write</p>
In the factory file of my radio, the analog APRS frequency was **480.00000 MHz**, and the first digital APRS line had **PTT = ON** with destination **0**. That is a transmitter sending data bursts on wrong settings. I changed it to **144.80000 MHz**, PTT **OFF**, and filled in the BrandMeister destination (below). Always look at the APRS Settings tab before your first write.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: digital APRS through BrandMeister</p>

1. In CPEditor, **APRS Settings**, **Digital APRS Channels**, row 1: Channel **Current Channel**, APRS Destination **206999**, Report Slot **TS2**, Call Type **PRIVATE**, PTT **OFF**.
   - 206999 is the country code of the BrandMeister master (206 for Belgium) followed by 999. The old destination 5057 was phased out in 2019. In Europe digital APRS goes on timeslot 2.
2. **Auto TX Interval**: I use 240 s. Longer is kinder to the repeater.
3. On the **Zones/Channels** tab, scroll right to the **APRS Channel** column and choose **Digital 1** on the channel where it may beacon (mine: `AN 2061`).
4. On the radio: menu, **Appendix, APRS**: type **DMR APRS**.
5. On BrandMeister (log in, then **SelfCare**, open your ID): **Brand = Chinese Radio**, **APRS Interval** 180 s, **APRS Callsign = ON3VZ-7**, **Save**. If no position shows up later, try Brand **ETSI**.
6. Go outside, wait for a GPS fix, select the channel, wait a few minutes and search ON3VZ-7 on aprs.fi.
</div>

<figure class="dm-fig"><img src="/assets/images/gd88/brandmeister-selfcare.png" alt="BrandMeister SelfCare with Brand Chinese Radio, APRS interval 180 seconds and APRS callsign ON3VZ-7" loading="lazy"><figcaption>BrandMeister SelfCare: Brand Chinese Radio, APRS callsign ON3VZ-7</figcaption></figure>

<h2 id="gd-14">14. Writing to the radio and first checks</h2>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan</p>

1. Save the file. Radio on, cable **fully pushed in**.
2. **Write To Radio**. Wait until it is done and the radio restarts.
3. **Read From Radio** again, to a new file, and compare the counters: **28** contacts, **16** zones, **423** channels.
4. On the radio, check the zone and channel names on the screen (see the photo at the top). The zone number in the little house icon is the zone: 1 is QTH Antw, 3 is Hotspot.
5. Test: first the **Parrot** on the hotspot (Part 2, chapter 6), then an FM repeater, then a DMR repeater.
</div>

<h2 id="gd-15">15. Callsigns on the screen: Ham Contacts</h2>

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Why you need this</p>
A DMR call only carries a **DMR ID**, a number such as `02064009`. The radio shows a callsign only when that ID is in its own list. Without a list you see numbers all day, and a number tells you nothing. CPEditor has a separate function for this: **Ham Contacts**, a list of DMR IDs with callsign (and optionally name, city and country) taken from RadioID.net.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan</p>

1. **Backup first.** Radio on, cable fully pushed in. **Tools, Read From Radio**, then **File, Save As** to a new file.
2. Open **Tools, Write HAM Contacts**. The window **Ham Contacts** opens, still empty.
3. Click **Get Latest DMRID Database**. CPEditor downloads the list from RadioID.net. For the whole world that is more than **320,000 contacts**.
4. Make the list smaller. I kept **Belgium, the Netherlands, Germany and France**: **27,727 contacts**. That is plenty for what I hear, and it writes faster.
5. Click **Write Ham Contacts To Radio**. A small window asks for the type:
   - **16 bytes**: DMR ID and callsign.
   - **128 bytes**: DMR ID, callsign, name, city, state and country.
6. Wait until the bar is full and **do not touch the cable**. Then switch the radio off and on again.
</div>

| Type | Whole world (320,208) | My list (27,727) |
|---|---|---|
| 16 bytes | about 8 min 20 s | about 43 s |
| 128 bytes | about 1 h 6 min | about 5 min 46 s |

I chose **128 bytes** for my short list. For a bigger list, 16 bytes is the sensible choice.

**It does not touch your codeplug.** The Ham Contacts are written separately. To be sure, I read the radio back afterwards and compared the file with the one from before: the only difference was one setting that I had changed myself on purpose. After this, a call should show the **callsign** where you saw a number before. Update the list now and then: new amateurs get a new DMR ID.

In Part 2 I use the radio: keys, dual display, repeaters, QSY, hotspot and APRS in real situations.

73 de ON3VZ

</div>
