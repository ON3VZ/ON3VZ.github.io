---
layout: post
title: "Part 2/2 · Radioddity GD-88: Daily Use, QSY, the Hotspot and APRS"
series: 'GD-88'
series_part: 2
series_total: 2
tags: ['DMR', 'FM', 'Radioddity', 'GD-88', 'BrandMeister', 'APRS', 'Hotspot', 'QSY', 'Pi-Star', 'VHF', 'UHF', 'Handheld', 'Beginners']
excerpt: "Part 2 of my Radioddity GD-88 story: keys, the two display lines, zones, an FM and a DMR call, the QSY zone, the Parrot test on my hotspot, APRS on and off, and how the GD-88 compares with my Ailunce HD1 and Baofeng DM-1801 Pro."
topics: ['VHF/UHF & Digital Voice', 'Station & Equipment']
description: "Daily use of the Radioddity GD-88 in Belgium: keys, dual display, zones, FM and DMR repeater calls, QSY talkgroups 2064 to 2069, hotspot Parrot test, APRS and a comparison with HD1 and DM-1801 Pro."
keywords: "Radioddity GD-88, DMR, QSY, hotspot, Parrot, APRS, BrandMeister, zones, monitor, promiscuous, Belgium, beginners"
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
<p class="dm-lead">Part 1 built the codeplug. This part is about using it: which key does what, how to call on FM and DMR, how to move to a QSY group, how I test the hotspot, and how to stop APRS in one move.</p>
<p class="dm-byline">ON3VZ Kristof Cornelis · December 2026</p>

<figure class="dm-fig dm-phone"><img src="/assets/images/gd88/radio-dual-display.jpg" alt="The GD-88 display with two lines: a DMR hotspot channel and an FM repeater channel" loading="lazy"><figcaption>Two lines on the display: upper HS 2061 (zone 3, Hotspot), lower ON0AND (zone 1, QTH Antw)</figcaption></figure>

This is Part 2 of 2. Part 1 ([setup, CPEditor and the codeplug]({% post_url 2026-12-19-radioddity-gd-88-part-1-setup-cpeditor-codeplug %})) explains how the 423 channels in 16 zones were built. Here I use them. The same limits as always: my ON3 (class C) licence is **valid only in Belgium**, and the GD-88 does **FM and DMR only**.

<div class="dm-legend"><span class="l-what">What we do</span><span class="l-why">Why</span><span class="l-mean">What it means</span><span class="l-steps">Step plan</span><span class="l-warn">Watch out / lesson learned</span></div>

<div class="dm-toc" markdown="1">
1. [Keys and screen](#gp-1)
2. [Two lines, zones and channels](#gp-2)
3. [An FM repeater call](#gp-3)
4. [A DMR call on a repeater](#gp-4)
5. [Moving to a QSY group](#gp-5)
6. [The hotspot at home](#gp-6)
7. [APRS: on and off](#gp-7)
8. [Monitor, promiscuous, talk around and 1750 Hz](#gp-8)
9. [Scanning](#gp-9)
10. [Situations: which zone, which channel](#gp-10)
11. [How the GD-88 compares](#gp-11)
</div>

<h2 id="gp-1">1. Keys and screen</h2>

My four programmable keys (long press = 2 seconds):

| Key | Short press | Long press |
|---|---|---|
| P1 | Monitor | Promiscuous mode |
| P2 (upper side key) | Zone switch | Scan |
| P3 (orange, top) | High / low power | 1750 Hz tone burst |
| P4 | GPS on / off | Talk around |

**The screen** (see the photo): each line shows the **zone number** in the little house icon, the **channel number**, the channel **name**, the zone name and the mode (digital or `FM`). In my codeplug zone 1 is QTH Antw, zone 2 Simplex and zone 3 Hotspot. A red **PTT** mark shows which line you transmit on, and the word **CTRL** shows which line you control.

**Two keys under the screen decide this:**

| Key | Short press | Long press |
|---|---|---|
| **A/B** (right softkey, below the screen) | Choose the line you **control** (CTRL) | Channel settings (ChnAttr), leave with Back |
| **Red L-shaped key** (right, below A/B) | Choose the line you **transmit** on (PTT) | Switch between channel mode and VFO mode |

CPEditor has no function for these two, so they cannot go on P1 to P4.

<h2 id="gp-2">2. Two lines, zones and channels</h2>

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">What it means</p>
The GD-88 has **two lines (A and B)**, each with its own zone and channel, and it has **two real receivers**, so both lines can really receive at the same time. That is different from my HD1, which has to switch quickly between its two bands. **A/B** moves the control (CTRL), the **red key** moves the transmit line (PTT). They are two separate keys, so CTRL can be on one line and PTT on the other. Look which line carries the red PTT mark before you press PTT: you transmit on that line. The long press on the red key is easy to hit by accident. If the display looks strange afterwards, long press it again.

Prefer to listen on one line only? Go to **Menu, Local Set, Display Mode, Single Mode**. **Dual Mode** brings the second line back.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: home on one line, hotspot on the other</p>

1. Make the first line active and press **P2 (short)** until the zone name is **QTH Antw**. Turn the channel knob to WLD or ON0AND.
2. Make the second line active and press **P2** until you reach the zone **Hotspot**. Turn to **HS 2061** or another hotspot channel.
3. Before you transmit, check the PTT mark.
</div>

<h2 id="gp-3">3. An FM repeater call</h2>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan</p>

1. Choose the zone and the repeater, for example **ON0AND** (438.9875 MHz, tone 131.8) in QTH Antw.
2. **Listen first.** Hold **P1** (Monitor) for a moment: that opens the squelch so you hear if someone is talking, even a weak station.
3. Frequency quiet: press PTT, say "ON3VZ test", release.
4. The repeater answers with a short tail or beep. If not: check the tone on the repeater list, move to a better spot, use High power.
</div>

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Hybrid repeaters</p>
On the hybrid repeaters (ON0UBA, ON0DST, ON0GAL and the others of part 1, chapter 10) the radio also listens with the tone. If a hybrid repeater is silent while the channel is right, hold P1 (Monitor) to see if the signal is there.
</div>

<h2 id="gp-4">4. A DMR call on a repeater</h2>

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">What it means</p>
A DMR repeater has two timeslots. Each of my channels fixes the repeater, the slot and the talkgroup you call. In Belgium **206 on TS1** is the national calling group.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan</p>

1. Choose a zone with a repeater you reach, for example **QTH Antw**, channel **AN 206** (ON0AN) or **SNW 206** (ON0SNW).
2. Listen. Quiet: press PTT, wait for the permit tone, then "ON3VZ listening on 206".
3. Not sure which repeater you reach? Use the zone **Onderweg**: every Belgian DMR repeater on 206. Turn the knob and watch which one you hear.
</div>

During a call the screen shows the **caller**: the DMR ID, or the callsign once you loaded Ham Contacts (Part 1, chapter 15). Under it you see the name of the RX group, which in my codeplug is the name of the talkgroup.

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Watch out: hear nothing on a regional channel?</p>
The 2061 channel works as a calling channel on repeaters without a static 2061. Press PTT **briefly**: that opens the talkgroup on that repeater for a while. Then listen again. On ON0AN, ON0SNW, ON0TLS and ON0VTI the 2061 channel is on timeslot 2, because that is where those repeaters carry it.
</div>

<h2 id="gp-5">5. Moving to a QSY group</h2>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan</p>

1. Call and agree on a QSY group: "QSY 2064?" or 2065 to 2069.
2. For 2064 use the channel **xxx QSY** of the same repeater (for example `SNW QSY`). For **2065 to 2069 and 20620**, step to the zone **QSY QTH**: its channels are named `AN 2065`, `SNW 2067`, `KB 20620`, `TLS 2069` and so on (timeslot 2).
3. Press PTT briefly on that channel to wake up the group, say who you are, and wait for your partner.
</div>

On the Wednesday round on 2067 I use **SNW 2067** or the same group on the hotspot.

<h2 id="gp-6">6. The hotspot at home</h2>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: the Parrot test</p>

1. Hotspot on and connected to BrandMeister (check the Pi-Star dashboard).
2. Select the zone **Hotspot** and the channel **HS Par BE** (Parrot 206997, Belgian). The other Parrot, `HS Par BM`, is 9990.
3. Press PTT, say "ON3VZ test", release. After a few seconds the Parrot plays your voice back.
4. Works? Your DMR ID, colour code and slot are right. Go to **HS 206** to listen to Belgium.
</div>

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">What it means: one talkgroup per channel</p>
A hotspot channel hears **only its own talkgroup** (plus 206112 SOS). If I listen on HS 2061 I do not hear a call on 206. That is on purpose: the screen does not show the talkgroup of an incoming call, and my PTT always goes to the talkgroup of the channel. To hear 206, turn to **HS 206**.
</div>

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Watch out</p>
- Keep the radio **2 to 3 m from the hotspot**, **Low** power (already set on these channels).
- The hotspot channels have DMR Mode **Simplex**, as in the manual for a simplex hotspot. If your hotspot does not react, open the channel in CPEditor and try **Double Slot** with timeslot 2.
</div>

<h2 id="gp-7">7. APRS: on and off</h2>

**On.** Select the channel **AN 2061** (zone QTH Antw), outside, with a GPS fix. The radio then sends a position report every 240 seconds through ON0AN to BrandMeister, which forwards it to aprs.fi as **ON3VZ-7**. Give it a few minutes before you look.

**Off, from easy to complete:**

1. **Select any other channel.** APRS is linked to AN 2061 only, so the radio stays silent everywhere else. This is my normal state.
2. **P4 short:** GPS on/off. Without GPS there is no position to send.
3. **Menu, Appendix, APRS:** set the type to **Off**. Set it back to **DMR APRS** when you want to beacon again.

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">What it means</p>
The analog APRS channel (144.800, zone Simplex, low power) can **send** a position, but the GD-88 does not decode APRS packets from others. For viewing the APRS map I use aprs.fi on my phone.
</div>

<h2 id="gp-8">8. Monitor, promiscuous, talk around and 1750 Hz</h2>

- **Monitor (P1 short).** Opens the squelch as long as you hold the key. Use it before you transmit and to hear weak or tone-less signals.
- **Promiscuous mode (P1 long).** On a DMR channel you hear **every talkgroup** on that slot, not only those in the RX group. Handy to see what is on a repeater or to check a codeplug. Switch it off again afterwards, or you hear everything. Your PTT still calls the talkgroup of the channel.
- **Talk around (P4 long).** Transmit on the repeater **output** frequency, direct to another radio nearby. This is simplex, not a relay.
- **1750 Hz (P3 long).** For repeaters that open with a tone burst: hold PTT, give a long press on P3, release P3 and speak.

<h2 id="gp-9">9. Scanning</h2>

**P2 long** starts a scan. The GD-88 uses **scan lists**: I made seven, with the FM channels of the home zone and of the six local zones (Sinaai, Leuven, Hasselt, Kust, Marche, Malmedy), max 12 per list. The scan stops on activity, and you answer with PTT.

<h2 id="gp-10">10. Situations: which zone, which channel</h2>

| Situation | What I do |
|---|---|
| Evening at home | Line 1: QTH Antw on WLD or ON0AND. Line 2: Hotspot on HS 206. |
| Wednesday 2067 round | HS 2067 on the hotspot or SNW 2067 on the repeater. |
| Visiting Sinaai, Leuven, Hasselt, the coast | The local zone, with FM repeaters first. |
| Holiday in the Ardennes | Zone Marche or Malmedy. Low power saves battery on nearby repeaters, High for far ones. |
| No idea which DMR repeater I reach | Zone Onderweg. |
| Somewhere else in Belgium | The province zone (P Antw-Lim, P Vlaander, P Brab-Bru, Wallonie). |
| Quick check of a frequency | Hold P1. |
| I want to stop beaconing | Choose another channel (APRS only on AN 2061). |

<h2 id="gp-11">11. How the GD-88 compares</h2>

| | GD-88 | Ailunce HD1 | Baofeng DM-1801 Pro |
|---|---|---|---|
| Modes | FM + DMR | FM + DMR | FM + DMR |
| Power | about 7 W | 10 W VHF / 8 W UHF | 5 W |
| Weather | IP54 | IP67 | not sealed |
| My codeplug | 423 channels, 16 zones | 635 channels, 31 zones | 210 channels, 32 zones |
| Receivers | two, listening at the same time | one, switching between bands | one |
| GPS and APRS | yes: analog and digital APRS (send only) | GPS version only | no |
| Scanning | 7 scan lists | Scan Add per channel | 32 scan lists |
| Programming | CPEditor, JSON and CSV | CSV import, zones by hand | CPS with CSV |
| Roaming | yes (off in my codeplug) | no | yes |

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">My conclusion</p>
The **GD-88** is the radio for **GPS, APRS and two simultaneous receivers**. The **HD1** stays the one for **power and bad weather** (IP67, 10 W). The **DM-1801 Pro** stays the light one for the pocket. Because all three share names and zones, switching between them takes no thinking, and CPEditor with a script made the GD-88 the easiest of the three to build.
</div>

### Sources

- CPEditor wiki, APRS Settings tab (cpeditor.co.uk).
- Radioddity extended manual for the DB25-D, DB40-D and GD-88, v3.4.
- Radioddity, "How to Set Up APRS" for the DB25-D (digital APRS on timeslot 2, Brand Chinese Radio).
- BrandMeister news, "GPS 5057 destination" (country code plus 999).
- Repeater data: ON0.be, RepeaterBook and BrandMeister (static talkgroups per repeater), as described in [the DM-1801 Pro post]({% post_url 2026-10-29-dm1801pro-part-1-setup %}).

73 de ON3VZ

</div>
