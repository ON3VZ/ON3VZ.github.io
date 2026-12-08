---
layout: post
title: "Using a Baofeng DM-1801 Pro Day to Day: FM, DMR, Zones, Scanning and the Hotspot (Part 2)"
tags: ['DMR', 'FM', 'Baofeng', 'DM-1801 Pro', 'BrandMeister', 'Talkgroups', 'Roaming', 'EchoLink', 'Hotspot', 'Beginners']
excerpt: "The radio is programmed, now what? A practical guide for someone who knows nothing about DMR: the keys and the screen, A and B, dual watch, zones, scanning, an FM QSO, a DMR call, who hears what, QSY, roaming, DTMF for EchoLink and using the hotspot. Always a situation, then a step plan with the exact keys and menus."
topics: ['VHF/UHF & Digital Voice']
series: 'Digital Voice'
series_part: 2
series_total: 4
description: "Using a Baofeng DM-1801 Pro day to day: keys and screen, dual watch, zones, scanning, FM and DMR calls, talkgroups, roaming, EchoLink DTMF and the hotspot."
keywords: "Baofeng DM-1801 Pro, DMR, talkgroups, BrandMeister, zones, scanning, roaming, EchoLink, DTMF, hotspot, FM, beginners"
---
<!-- DM1801PRO-PART2 2026-10-29: new post. Revert by deleting this file (images are shared with part 1 in assets/images/dm1801pro/) -->
<style>
/* DM1801PRO post styles, scoped to .dm-article; follows the fresh light/dark tokens */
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
.dm-check { border-left-color: var(--dm-ok); border-style: dashed; border-left-style: solid; }
.dm-check .dm-box-label { color: var(--dm-ok) !important; }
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

<p class="dm-kicker">ON3VZ · DMR for beginners · Part 2 of 2: using it</p>
<p class="dm-lead">In Part 1 I built the codeplug. This part is the user guide I wished I had: what each key does, what the screen tells you, and for every everyday situation a step plan with the exact keys and menus.</p>
<p class="dm-byline">ON3VZ Kristof Cornelis · October 2026</p>

This guide follows my own codeplug from [Part 1]({% post_url 2026-10-29-dm1801pro-part-1-setup %}): zones per place and per route, three channels per DMR repeater (206, regional, QSY) plus a QSY zone for the repeaters I reach, hotspot channels on 438.100 MHz, and my key setting. If you programmed your radio differently, the principles are the same, only the names differ. Chapter numbers like "manual 6.2.4" refer to the [Baofeng DM-1801 Pro user manual](https://baofeng.s3.amazonaws.com/Baofeng_DM-1801_Pro_User_Manual_EN_20260916.pdf).

The same coloured boxes as in Part 1:

<div class="dm-legend"><span class="l-what">Situation</span><span class="l-why">Why</span><span class="l-mean">What it means</span><span class="l-steps">Step plan</span><span class="l-warn">Watch out</span></div>

Where something is marked **(to be tested)** I have not yet confirmed it on the air; I will update the post.

<div class="dm-toc" markdown="1">
**Contents**

0. [The map: how to read the radio](#dm-p2-0)
1. [The keys and what I put on them](#dm-p2-1)
2. [The screen and the LED](#dm-p2-2)
3. [A and B: two channels, one main channel](#dm-p2-3)
4. [Changing channel and zone](#dm-p2-4)
5. [Which zone in which situation](#dm-p2-5)
6. [An FM repeater QSO](#dm-p2-6)
7. [Scanning](#dm-p2-7)
8. [DMR in plain words: who hears what](#dm-p2-8)
9. [A DMR call: calling, answering, closing](#dm-p2-9)
10. [QSY on DMR](#dm-p2-10)
11. [Other ways to pick a talkgroup, private calls and the Parrot](#dm-p2-11)
12. [Roaming on the road](#dm-p2-12)
13. [Using the hotspot](#dm-p2-13)
14. [DTMF: EchoLink and SvxLink](#dm-p2-14)
15. [Useful extras, each with a step plan](#dm-p2-15)
16. [Good habits on Belgian DMR](#dm-p2-16)
17. [When it does not work](#dm-p2-17)
</div>

<h2 id="dm-p2-0">The map: how to read the radio</h2>

<figure class="dm-fig">
<img src="/assets/images/dm1801pro/hierarchy-use.svg" alt="Usage hierarchy: radio, zone, line A and B, main channel, channel, analog or digital">
<figcaption>The order in which you meet things on the radio. The build order (the other way around) is in <a href="{% post_url 2026-10-29-dm1801pro-part-1-setup %}#dm-p1-7">Part 1, chapter 7</a>.</figcaption>
</figure>

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">What it means</p>
You choose a **zone** (a folder of channels). The screen has two lines, **A** and **B**, and each line shows one channel of its zone; the two lines may even use different zones. One of the two lines is the **main channel**: PTT always transmits there. The **channel** itself is **analog** (FM, tone and shift) or **digital** (DMR, timeslot, colour code, talkgroup). **Scanning** is an action on the channel you are on (it uses that channel's scan list), and **Dual Watch** listens to A and B at the same time.
</div>

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Why this helps</p>
When something does not work, the map tells you where to look. You cannot hear anything? Check the line (A or B), the zone and the channel. You hear it but cannot answer? Check which line is the main channel. DMR is silent while FM works? Look at the digital part: timeslot, colour code, RX group list. Always work from the top down.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Example: from switching on to a DMR call</p>

1. Pick the **zone** you need (TK long, or [MENU] > Zone).
2. Pick the **line**: [A/B] to make A or B the main channel.
3. Press **[▲] / [▼]** to the **channel**, for example ON0SNW 206.
4. Look at the type: DMR channels show a talkgroup or caller ID, FM channels only the name.
5. Listen. If you want to talk, check the marker on the main channel, then press PTT.
</div>

<h2 id="dm-p2-1">1. The keys and what I put on them</h2>

| Key | Short press | Long press |
|---|---|---|
| **PTT** (big side key) | Transmit while held | |
| **SK1** (side key above or below PTT) | Display Mode: cycles Single Mode, Double Wait, Single Wait | Switch Main Channel (A or B) |
| **SK2** (second side key) | Monitor: open the squelch | TBST Send: 1750 Hz tone burst |
| **TK** (orange top key) | Scan on / off | Zone Up: next zone |
| **Volume knob** (top, the only knob) | On / off and volume | |
| **[MENU]** | Open the menu, confirm | |
| **[BACK]** | Back one level, exit the menu, delete a character | Switch between channel mode (MR) and frequency mode (VFO) |
| **[▲] / [▼]** | Channel up / down; move in menus | |
| **[A/B]** | Make the other line the main channel | |
| **[VFO/MR]** | Switch between channel mode and frequency mode | |
| **[#]** | Digital channel: manual dial (and in there toggle group / private call). Analogue channel: DTMF dial window | |
| **[*]** | | Lock the keypad (unlock: [MENU] then [*]) |
| **0 to 9** | Type numbers; DTMF digits while transmitting | |

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Why these choices</p>
**SK1** handles the two lines, because I listen on FM and DMR at the same time. **SK2 short = Monitor** is the key you use most: to check a channel is free and to find out whether a repeater sends a tone. **SK2 long = 1750 Hz** for the handful of repeaters that need it. **TK short = Scan** and **TK long = Zone Up**, because those are the two things you do most often on the road. The setup is in Part 1, chapter 8.3. Pick what suits you: someone who never goes to Wallonia does not need the tone burst.
</div>

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">Moving through the menu</p>
[MENU] opens the menu and confirms, [▲]/[▼] move, [BACK] goes one level back, and **PTT leaves the menu at once**. You can also jump with numbers: [MENU], then the number of the menu item (manual "Menu Quick Use").
</div>

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">Short and long</p>
A long press is 2 seconds (I set "Long Press Time" to 2 in the CPS). Hold the key until you hear or see the reaction.
</div>

<h2 id="dm-p2-2">2. The screen and the LED</h2>

The screen shows two lines, **A (top) and B (bottom)**, each with a channel name. In my codeplug after start up: **A = ON0AND** (FM, Antwerp) and **B = ON0SNW 206** (DMR, talkgroup 206 via Sint-Niklaas).

| What you see | Meaning |
|---|---|
| The small marker in front of a line | That line is the **main channel**: PTT transmits there |
| Icon "analogue" / "digital" / mixed in front of a channel | FM channel, DMR channel, or a mixed channel (manual 3.3) |
| **DW** | Double Wait (dual watch) is on: you hear both lines |
| **H / M / L** | Transmit power High / Middle / Low |
| **CT** / **DCS** | A CTCSS / DCS tone is set on this FM channel |
| **N** | Narrow FM (12.5 kHz) |
| **+ / -** | Shift direction (repeater channel) |
| **VFO** | You are in frequency mode, not channel mode. [VFO/MR] brings you back |
| Signal bars, battery | Received signal strength, battery level |
| Monitor icon | Monitor (SK2 short) is open |
| Scan icon | The radio is scanning |
| Arrows with a call | Digital: incoming call / outgoing call. The screen shows the ID, name or talkgroup |

| LED on top | Meaning |
|---|---|
| Red | Transmitting |
| Green | Receiving |
| Orange, slowly blinking | Scanning |

On an incoming DMR call the screen shows who is speaking (callsign or ID, name if known) and on which talkgroup. That information comes from the other station's Talker Alias and the network.

<h2 id="dm-p2-3">3. A and B: two channels, one main channel</h2>

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">What it means</p>
The radio can **listen** on A and B at the same time (Double Wait), but it always **transmits** on one: the main channel. There are three display modes, cycled with **SK1 short**:

| Mode | What you see | What you hear | When |
|---|---|---|---|
| Double Wait | A and B, DW icon | Both lines | At home: follow the FM repeater and TG 206 at the same time |
| Single Wait | A and B, no DW icon | Only the main channel | You want to see B but not hear it (a busy talkgroup, briefly) |
| Single Mode | Only the main channel, large | Only the main channel | One channel, a calm screen |
</div>

<div class="dm-box" markdown="1">
<p class="dm-box-label">Situation</p>
You are on Double Wait, A (ON0AND) is the main channel, and someone calls on B (ON0SNW 206).
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: answer on B</p>

1. You hear the call on B. If you press PTT now, you transmit on **A**. Do not.
2. Press **[A/B]** (or SK1 long). The marker jumps to B: B is now the main channel.
3. Press PTT and answer. Within the Call Hold Time (5 s) after the other station stops, PTT answers on **their** talkgroup.
4. After the QSO: **[A/B]** again to make A the main channel.
5. Habit: **look at the marker before every PTT.**
</div>

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Watch out (to be tested)</p>
After a signal on B the radio stays on B for the Dual Watch Hang Time (500 ms). Whether PTT within that half second already transmits on B, I still have to confirm. Do not count on it: use [A/B].
</div>

<div class="dm-box" markdown="1">
<p class="dm-box-label">Situation: listen on A and B, recognise the line, then hear only that one</p>
You want to monitor two signals (for example the FM repeater on A and TG 206 on B). When something comes in, you first want to know **on which line**, then hear only that line, and if it is B, answer there.
</div>

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Why it is confusing</p>
In Double Wait the radio jumps to the line that receives, but only while the signal lasts. After the Dual Watch Hang Time (500 ms) it falls back to the main channel. If the other station has already stopped when you press [A/B], you end up on the wrong line. So: look and press **while the signal is still active**.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: listen on two, recognise, narrow down, answer</p>

1. Press **SK1 short** until the **DW** icon shows and both A and B are visible. Now you hear both lines. (Menu alternative: [MENU] > Settings > Radio Settings > Display Func > Dual Watch.)
2. Wait for a signal. Recognise the line by: the **green LED**, the **signal bars** on that line only, and for DMR the **callsign or ID and talkgroup** on that line. The main channel marker may also jump to it.
3. Is it on **A**? Nothing to switch: PTT already answers on A.
4. Is it on **B** and you want to answer? Press **[A/B]** (or SK1 long) while the signal is still active. B is now the main channel and PTT transmits on B.
5. To hear **only this line** from now on: press **SK1 short** until the DW icon disappears (Single Wait: both shown, only the main channel heard). Press again for Single Mode (only the main channel shown).
6. When finished: **SK1 short** back to Double Wait, and **[A/B]** to make A the main channel again.
7. Habit: **look at the marker before every PTT.**
</div>

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Tip and watch out (to be tested)</p>
If the radio falls back too fast for you, raise **Dual Watch Hang Time** in the CPS under Option Feature > Work Mode (try 2 to 3 seconds, if the list allows it) and write it back. The order in which SK1 cycles through the three modes, and whether PTT inside the hang time already transmits on B, I still have to confirm on the radio.
</div>

<h2 id="dm-p2-4">4. Changing channel and zone</h2>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: change channel</p>

1. Make the line you want to change the main channel ([A/B]).
2. Press **[▲] / [▼]**. You move through the channels of the current zone of that line.
3. Do you see "VFO" on the screen? Press **[VFO/MR]** to return to channel mode.
4. Or key in the channel number (to be tested: I expect the number is the position inside the zone).
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: change zone</p>

Quick: **TK long** (Zone Up) until you see the zone name. Via the menu (manual, "Select a zone"):

1. Make the right line the main channel first ([A/B]). The zone changes for the main channel.
2. **[MENU] > Zone**, [MENU].
3. **[▲] / [▼]** to the zone, [MENU].
4. Choose **Apply** with [▲] / [▼] and confirm with [MENU].
5. The radio jumps to the first channel of that zone.
</div>

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">A and B in different zones</p>
A and B can each be in their own zone: for example A in "Ant-Kust" (FM along the motorway) and B in "Onderweg BE 206" (DMR, national). Set the zone for A, press [A/B], set the zone for B.
</div>

<h2 id="dm-p2-5">5. Which zone in which situation</h2>

| Situation | A (FM) | B (DMR) |
|---|---|---|
| At home in Hoboken | QTH Antwerpen: WLD, ON0AND, ON0BEL... | QTH Antwerpen: ON0SNW 206 (or HS 206 via the hotspot) |
| Club evening WLD / Waasland | Sinaai Waasland (WLD first) | Sinaai Waasland: ON0SNW 206 |
| In the car to the coast, Ghent, Leuven, Hasselt, Namur, Marche, Malmedy, Breda | Ant-Kust, Ant-Gent, Ant-Leuven, Ant-Hasselt, Ant-Namen, Ant-Marche, Ant-Malmedy, Ant-Breda | Onderweg BE 206, or roaming (chapter 12) |
| Arrived | Leuven, Hasselt, Kust, Marche Famenne, Malmedy | Same zone: the 206 channel of the local repeater |
| You want many repeaters at once | SvxLink VL: one call is heard on all linked repeaters | |
| Elsewhere in Belgium | Prov ... (all repeaters of that province) | Prov ... |
| DMR at home | | Hotspot (HS 206, HS 2061, HS Parrot BM...) |
| Direct, no repeater | Simplex: WLD, 145.500, 433.500 | Simplex: DMR S 433.450 |
| Just listening to PMR446 | Alleen ontvangen (transmit blocked) | |

<!-- REPEATER-MAP 2026-12-08: zone map. Revert: remove this block up to the end marker -->
**The zones on a map.** Choose a zone and the map shows its repeaters: orange for 2 m FM, blue for 70 cm FM, purple with a dashed circle for DMR. The circle is an **estimate** of how far a handheld reaches the repeater. Click anywhere on the map, or press **Where am I?** on your phone, to see which repeaters of that zone should work from that spot. The hotspot, simplex and PMR446 zones have no fixed repeaters, so they are not on the map.

{% include repeater-map.html device="dmr" %}
<!-- REPEATER-MAP end -->

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: before a trip</p>

1. Before you leave: A = the zone of your route (for example Ant-Kust), B = Onderweg BE 206.
2. Double Wait on (SK1 short until you see DW).
3. On A, press [▲] / [▼] to the repeater you hear best; the channels are in driving order. Or scan (chapter 7).
4. On B, press [▲] / [▼] to the 206 channel of the DMR repeater nearest to you, or use roaming.
5. Arrived: TK long to the local zone.
6. **Do not operate while driving.** Set it up before you leave, or let a passenger do it.
</div>

<h2 id="dm-p2-6">6. An FM repeater QSO</h2>

<div class="dm-box" markdown="1">
<p class="dm-box-label">Situation</p>
You want to call on ON0AND, answer someone, and close the contact.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: calling</p>

1. Choose the channel (A = ON0AND) and check that A is the main channel.
2. **Listen** for at least half a minute. Not sure it is free? **SK2 short** (Monitor).
3. Press PTT, wait half a second for the repeater to open, speak calmly with the radio 2.5 to 5 cm from your mouth: "ON3VZ listening on ON0AND".
4. Release PTT. You hear the repeater drop (a short tail or beep).
5. No answer: try again in a few minutes.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: answering</p>

1. You hear "ON1ABC listening on ON0AND". If it is on B: press [A/B] first.
2. PTT: "ON1ABC, this is ON3VZ, Kristof, QTH Hoboken. Back to you, ON1ABC from ON3VZ." Release.
3. During the QSO: let the repeater drop after every turn before you answer, so someone else can break in. Keep turns short: the radio stops transmitting by itself after 180 s (time out timer). Give your callsign at least at the start, at the end and every 10 minutes.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: closing</p>

1. "Thanks for the QSO, 73, ON1ABC from ON3VZ."
2. Leave the repeater free. You stay listening on the channel.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: a repeater with 1750 Hz (ON0HT, ON0HTT, ON0CLR, ON0PHI, ON0RBO)</p>

1. Choose the channel.
2. Hold PTT, press **SK2 long** (TBST Send) briefly: the radio sends the 1750 Hz whistle.
3. Keep PTT pressed and speak. The repeater stays open while it hears you.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: checking a repeater (does it open, which tone, narrow or wide?)</p>

1. Choose the channel and listen. Hear nothing? **SK2 short** (Monitor). If you only hear it with Monitor, the decode tone on that channel does not match (in my codeplug decode is None everywhere, so you should hear it).
2. **Output tone**, while the repeater is active (someone talks, or you key it briefly): **[MENU] > Scan > Scan CTCSS**. The radio shows the tone it finds. Nothing? **[MENU] > Scan > Scan DCS**.
3. **Store it** if you want (manual 2.7): [MENU] > Scan > Scan Memory > RX CTCSS/DCS > [MENU]. Also note it, so you can put it in the CPS.
4. **Does it open?** Short PTT: "ON3VZ test". A kerchunk or beacon back means the input tone is right. Nothing: wrong tone, 1750 Hz needed, or out of range.
5. **Narrow or wide?** Loud and distorted on your channel: the repeater is wide while your channel is narrow, or the other way round when it sounds thin and quiet. Best: ask a station how you sound. Too quiet means the repeater is wide; distorted means it is narrow.
</div>

<h2 id="dm-p2-7">7. Scanning</h2>

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">What it means</p>
Scanning means the radio checks a list of channels by itself, one after the other, and stops when it hears a signal. You do not turn through the channels, the radio does. It is the way to find out **who is on the air** without knowing where to look.
</div>

### Zone or scan list: why two things?

This is the part that confuses everyone at first, so here it is in one picture.

| | Zone | Scan list |
|---|---|---|
| What it is | A folder of channels **you step through** with the keys | A list of channels **the radio steps through** by itself |
| Who moves | You, with ▲ and ▼ | The radio |
| Size in my codeplug | 5 to 41 channels, FM and DMR mixed | 3 to 12 channels, FM only |
| Where it is chosen | The zone you select ([chapter 4](#dm-p2-4)) | Per **channel**: every channel points to one scan list |

The radio has **no function "scan my current zone"**. A scan always uses a scan list, and the list comes from the channel you are standing on. That is why the two are separate, and why I made them different on purpose:

- **A zone is built for choosing, a scan list for listening.** My zone Ant-Kust has 41 channels, with DMR channels in it. If the radio scanned all 41, it would be slow, and a DMR channel gives you nothing while scanning. The scan list Scan Kust has only the 12 FM repeaters of the coast that are worth hearing.
- **One list can serve many zones.** The route zones (Ant-Breda, Ant-Gent, Ant-Kust and so on) start with the repeaters around Antwerp. Those channels all point to **Scan QTH**, so scanning from there searches the Antwerp area, not the whole route.
- **The list you want depends on where you are, not on the zone you chose.** You drive to the coast with zone Ant-Kust selected, but at the coast you want to hear the coast repeaters. That is the moment you pick another list: **Scan Kust**.

So, in one sentence: the zone decides which channels you can reach with the keys, the scan list decides which channels the radio searches. When they match, you do not notice the difference. When you travel, they do not.

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">When do I scan, and with which list?</p>

| Situation | Scan list | Why |
|---|---|---|
| At home, who is on the local repeaters? | Scan QTH (12 repeaters around Antwerp) | You hear who is active without trying every repeater |
| At a club evening in Waasland | Scan Sinaai | Starts with the Waasland repeaters |
| Arriving in Leuven, Hasselt, the coast, Marche or Malmedy | Scan Leuven, ScanHasselt, Scan Kust, Scan Marche, ScanMalmedy | The repeaters of the place you are in, whatever zone you left home with |
| Simplex: is anyone on the calling frequencies? | ScanSimplex (WLD, 145.500, 433.500) | Three channels, fast |
| DMR | None, use [roaming](#dm-p2-12) | See the box at the end of this chapter |

I do not scan to talk to a friend: for that I know the repeater. I scan when I arrive somewhere new, when I am on the road and curious, or when the band seems quiet and I want to know whether it really is.
</div>

### Start a scan and answer a call

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: scan the list of the channel you are on</p>

1. Go to an **FM** channel of the area you want to scan, for example ON0AND (list Scan QTH). Not on a DMR channel: scanning is for FM.
2. Start the scan: **TK short** (the orange top key), or [MENU] > Scan > Scan Switch > On. The LED blinks orange slowly and the scan icon appears.
3. The radio runs through the list. On a signal it **stops** and you hear the call.
4. Want to answer? Press **PTT while the scan is stopped**. You transmit on the channel where it stopped, not on the channel where you started. That is the setting Talkback on, Scan TX Mode "Current Channel", set in the CPS (Part 1, chapter 8.7).
5. After the signal ends, the radio waits **3 seconds** (the hang time) before it moves on. That gives the other station time to reply.
6. Stop the scan: **TK short** again, or change channel.

**Nothing happens when you start the scan?** Then the channel you are on points to scan list **None**. That is the case for several channels outside my home area, for example ON0KB, ON0BXL and the Hainaut channels. Choose a list as described below, or go to a channel that has one.
</div>

### Choose another scan list

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: use the list of another region</p>

1. Press [MENU] and go to **Scan** with ▲ / ▼.
2. Open **Scan List**.
3. Choose the list you want, for example **Scan Kust**.
4. Confirm with **Apply**.
5. Start the scan (TK short). The radio now searches the list you chose, not the list of the channel you are on.
6. Stop the scan with TK short.
</div>

### Fine tuning (in the CPS, once)

These settings are in the CPS, window Public > Scan > Scan Information, and are explained field by field in [Part 1, chapter 8.7]({% post_url 2026-10-29-dm1801pro-part-1-setup %}#dm-p1-8):

| Setting | What it does | My value |
|---|---|---|
| Hang Time | How long the scan waits after a signal ends | 3.0 s |
| Talkback | PTT during a stop answers on that channel | on |
| Scan TX Mode | Where you transmit while the scan is stopped | Current Channel |
| CTC Scan Mode | How selective the scan is for tones | Detection CTC |
| Priority Channel 1/2 | A channel that is checked more often | None |

A channel that keeps stopping the scan (a beacon, noise)? Assign **Nuisance Temporary Delete** to a key. It removes that channel from the scan until you restart the radio.

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Why only FM</p>
Scanning DMR over many repeaters and two timeslots is slow, and you miss calls. DMR audio only exists while someone talks on your talkgroup and timeslot, so a scan that moves on is rarely there at the right moment. For DMR on the road, roaming ([chapter 12](#dm-p2-12)) is the better tool.
</div>

<h2 id="dm-p2-8">8. DMR in plain words: who hears what</h2>

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">The basics</p>

- Your voice becomes bits (AMBE+2 codec) and goes out in packets. Weak signal: the voice becomes "robotic" or drops; there is no noise like on FM.
- A DMR repeater carries **two conversations at once**, one per timeslot (TS1 and TS2). Your radio transmits and listens only in the timeslot of the channel.
- The **colour code** must match, or the repeater ignores you. Flanders CC1, Wallonia CC2, my hotspot CC1.
- A **talkgroup** is the conversation group. Through BrandMeister, everyone on that talkgroup hears each other, on every repeater and hotspot where it is active.
</div>

### Side 1: what does the repeater send out?

- **Static talkgroups** are always on that repeater. For example on ON0SNW: 206 on TS1, 2061 on TS2. Everything anyone says on 206 anywhere in Belgium comes out of ON0SNW on TS1.
- **Dynamic talkgroups** only come on when someone calls them on that repeater (PTT on that talkgroup). They stay active a while and drop after a few minutes without traffic. Example: you key 2064 on ON0SNW TS2; from then on 2064 comes out of ON0SNW for everybody listening there.
- **TG 9** stays local on that one repeater.
- One conversation per timeslot. If TS1 is busy with 206, nobody else can transmit on TS1; TS2 is still free.

### Side 2: what does your radio let through?

Your radio plays a call when **all three** match:

1. frequency and colour code, **and**
2. the timeslot of your channel, **and**
3. the talkgroup is in the **RX group list** of your channel (or equals its TX Contact).

| You are on | You hear | Why |
|---|---|---|
| ON0SNW 206 (TS1, RX VL) | Every call on 206 in Belgium | 206 is static on TS1 and in RX VL |
| ON0SNW 2061 (TS2, RX VL) | Flemish calls on 2061 | 2061 is static on TS2 of ON0SNW |
| ON0SNW QSY (TS2, RX QSY) | Any QSY group (2064 to 2069) that is active on ON0SNW, and 2061 | Those groups are in RX QSY |
| ON0SNW 206, while two people talk on 2064 via Bruges | Nothing | 2064 is not active on ON0SNW, and it is on TS2 anyway |

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Answering versus calling</p>
Answering **within 5 seconds** (Call Hold Time) after someone stops goes back on **their** talkgroup. Starting a new call later goes on the **TX Contact of your channel**. So if you hear 2061 on the 206 channel and you answer late, you call on 206.
</div>

<h2 id="dm-p2-9">9. A DMR call: calling, answering, closing</h2>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: calling on 206</p>

1. B = **ON0SNW 206** (TS1, TG 206). Make B the main channel ([A/B]).
2. Listen first. If you see a callsign or ID coming in, the talkgroup is busy: wait.
3. Press PTT and **wait for the short beep** (talk permit tone). Speaking before the beep loses your first words.
4. "ON3VZ listening on 206." Release.
5. No beep, or an error tone: the repeater did not hear you (too far, wrong colour code, slot busy). See chapter 17.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: answering</p>

1. **Group call** (someone calls on a talkgroup): while the screen still shows the caller, you have 5 seconds to press PTT and answer on the same talkgroup.
2. **Private call** (someone calls you directly): the radio rings and shows the caller. PTT answers that person (manual 9.3).
3. **Missed it?** [MENU] > Call Log > Missed > the caller > PTT.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: closing</p>

1. "73, ON1ABC from ON3VZ."
2. If you were on a QSY group: go back to **ON0SNW 206**, so you can be called again. Nothing to "log off": a dynamic group drops by itself after a few quiet minutes.
</div>

<h2 id="dm-p2-10">10. QSY on DMR</h2>

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">What it means</p>
QSY is the old Q code for "change frequency". On DMR it means: move **together to another talkgroup** to continue the conversation. The Belgian QSY groups are **2064 to 2069**, used on **TS2**.
</div>

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Why</p>
206 and the regional groups are static on many repeaters across Belgium. A 20 minute chat on 206 blocks that timeslot on all of them, and nobody else in Belgium can call. A QSY group is dynamic: it only comes out of the repeaters where it is called, so your chat only occupies your repeater and your partner's, and only TS2.
</div>

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">The default: propose 2064</p>
When someone asks to QSY, you always **propose 2064**. Every DMR repeater in every zone has a channel "... QSY" whose transmit contact is 2064, and it sits right after the 206 and regional channels. So you never have to change zone or dial a number: you press [▲] / [▼] to the QSY channel and key up. Only when the other station wants **another talkgroup** (2065 to 2069), or when 2064 is busy, you change zone to **QSY QTH DMR** (see below).
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: QSY after a call on 206</p>

1. You called on ON0SNW 206 and ON1ABC answered.
2. Agree briefly: "ON1ABC, shall we QSY to 2064?" He confirms.
3. Press [▲] / [▼] to **ON0SNW QSY** (in every zone it sits right after ON0SNW 2061).
4. Check the screen: TG 2064, slot 2.
5. PTT, wait for the beep: "ON1ABC from ON3VZ on 2064." This first call activates 2064 on ON0SNW.
6. Release and wait. ON1ABC does the same on his repeater. From then on you hear each other on 2064.
7. Nothing after 30 seconds: call again, or go back to ON0SNW 206 and agree again.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: another talkgroup than 2064 (2065 to 2069)</p>

1. Agree on the talkgroup: "ON1ABC, shall we QSY to 2067?" Say the number clearly, both stations must end up on the same group.
2. **Change zone** to **QSY QTH DMR** on the main line (TK long, or [MENU] > Zone, see chapter 3).
3. [▲] / [▼] to the channel of your repeater and talkgroup: **SNW 2067** for Sint-Niklaas, **KB 2067** for Bornem.
4. Check the screen: slot 2, and the channel name shows the talkgroup.
5. PTT, wait for the beep: "ON1ABC from ON3VZ on 2067." This first call activates 2067 on that repeater, for about 15 minutes, and the timer restarts with every transmission.
6. Done? Change back to your normal zone (for example QTH Antwerpen) and to the 206 channel, so you can be called again.

A repeater that is not in the zone QSY QTH DMR (all other repeaters): stay on its **QSY channel** and use manual dial: **[#]** short, check that it says Group Call (press [#] again to toggle), type 2067, PTT. Or **[MENU] > Talk Group > Contact List** > "2067 QSY".
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: 2064 is busy</p>

1. On ON0SNW QSY you already hear another conversation on 2064. Agree on 2065 (or another free QSY group).
2. Follow the step plan above for another talkgroup.
3. (To be tested) Whether the radio stays on the dialled talkgroup for the next PTT when you use manual dial, or falls back to 2064 after the hold time. Answer within the hold time or dial again.
</div>

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Does the repeater open it?</p>
Calling a QSY group opens it dynamically on that repeater. A repeater can refuse dynamic talkgroups, or have TS2 busy with another static group. Then your call does not appear in BrandMeister Last Heard under that repeater. In that case ask the sysop or the local hams. Note that the zone QSY QTH DMR only contains the two repeaters I reach from home.
</div>

<h2 id="dm-p2-11">11. Other ways to pick a talkgroup, private calls and the Parrot</h2>

| Method | How | When |
|---|---|---|
| Via the channel (easiest) | Press [▲] / [▼]: ON0SNW 206, ON0SNW 2061, ON0SNW QSY; HS 206, HS 2061... | Always the first choice |
| Contact list | [MENU] > Talk Group > Contact List > talkgroup > PTT (manual 9.2) | 2065 to 2069, 9 |
| Manual dial | [#] short on a digital channel, [#] toggles group / private, type the number, PTT | A talkgroup that is not in your list |
| Call back | [MENU] > Call Log > a call > PTT | Answering later |

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Mind the timeslot</p>
Use QSY groups on a **QSY channel (TS2)**. A QSY group on TS1 blocks the national and regional groups for everybody on that repeater.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: test with the Parrot</p>

1. Via the hotspot: channel **HS Parrot BM** (9990) or **HS Parrot BE** (206997). Via a repeater: on a TS1 channel, [MENU] > Talk Group > Contact List > 206997 Parrot (private call).
2. PTT, say a few words, release.
3. You hear yourself back after a few seconds. That proves your DMR ID, colour code and timeslot are right, and that the network hears you.
4. Check on [brandmeister.network](https://brandmeister.network) > Last Heard: your callsign must appear.
5. Never test with short "kerchunks" on 206, 2061 or 2062: that disturbs other modes on multimode repeaters. That is what the Parrot is for.
</div>

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Emergency</p>
TG **206112** is in all my RX groups, so you hear an emergency call. Only use it yourself for a real emergency.
</div>

<h2 id="dm-p2-12">12. Roaming on the road</h2>

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">What it means</p>
Roaming searches a list of DMR repeaters (a roaming zone) for the strongest one and switches to it. My roaming zones: Roam VL-W (Antwerp to the west and the coast), Roam VL-O (Antwerp to the east), Roam WAL, Roam Kust, Roam Hass, Roam Malm, Roam Namen. Important (manual): once locked on a repeater, the radio only goes back to your previous channel when **you** change channel or frequency.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan</p>

1. Put B on a DMR channel, for example ON0SNW 206, and make B the main channel.
2. **[MENU] > Roaming > Roaming Zone** > choose the zone for your route > select.
3. Search once: **[MENU] > Roaming > One Time Roam**. The radio shows "Searching" and then the repeater it found.
4. Automatic: **[MENU] > Roaming > Auto Roaming > On**. The wait time (Roaming Timer) is 2 minutes in my codeplug.
5. Off: [MENU] > Roaming > Auto Roaming > Off, or just choose another channel.
</div>

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Watch out (to be tested)</p>
My first test at home gave "Searching" and then "Failed". The likely reason: a BrandMeister MMDVM repeater does not transmit while it is idle, so there is nothing to measure. Roaming works best while there is traffic. Also still to test: which talkgroup and slot the radio uses after roaming (I programmed the roaming channels on Slot 1, TG 206).
</div>

<h2 id="dm-p2-13">13. Using the hotspot</h2>

<div class="dm-box" markdown="1">
<p class="dm-box-label">Situation: I am at home and just want to listen on the hotspot</p>
Which channel do I choose, 206 or 2061? Do I put 206 on A and another talkgroup on B?
</div>

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">What it means</p>
Two different things are at work, and that is what makes it confusing:

1. **What you hear** is decided by the **hotspot** (which talkgroups BrandMeister sends to it: the *static* ones) and by the **RX group list** of the channel. In my codeplug every hotspot channel uses the list **RX Hotspot**, which contains all talkgroups. So **every** HS channel plays whatever the hotspot receives.
2. **Where you transmit** is decided by the **channel**: HS 206 sends your voice to talkgroup 206, HS 2061 to 2061.

So for listening it does not matter whether you sit on HS 206 or HS 2061. The channel only decides where **PTT** goes. You do **not** need 206 on A and another talkgroup on B: all hotspot channels share the same frequency (438.100 MHz) and the same timeslot (TS2), so both lines would hear exactly the same thing.
</div>

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Why not 2062 on B</p>
2062 is Wallonia. Unless you want to follow Walloon traffic, leave it out. Choose **206** (all of Belgium, the most traffic) or **2061** (Flanders only, calmer). I would make both static, and use **HS 206** as the default listening channel.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: exactly what to do</p>

1. **Once, on the computer:** brandmeister.network > **My Devices** > **Bewerken** on your hotspot > block **Statische gespreksgroep**: add **206** and **2061**. From now on BrandMeister keeps them on your hotspot. The exact steps with a screenshot are in [Part 1, chapter 10]({% post_url 2026-10-29-dm1801pro-part-1-setup %}#dm-p1-10).
2. **On the radio:** zone **Hotspot**, channel **HS 206**. Put it on line A or B, it does not matter.
3. Check that the hotspot is on (Pi-Star dashboard: green, or Admin > Live Logs).
4. Listen. If someone speaks on 206 or 2061, you hear them and the screen shows who it is.
5. To answer on 2061 instead of 206: press [▲] / [▼] to **HS 2061** (same frequency, only your TX talkgroup changes) and press PTT.
</div>

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Watch out (to be tested)</p>
A simple hotspot works on one timeslot, so if 206 and 2061 are both busy at the same moment you will probably hear only one of them. Also: without static talkgroups you hear nothing until you have keyed up once on a talkgroup, and after about 15 minutes of silence it is gone again.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: everyday use at home</p>

1. Plug in the hotspot, wait 2 to 3 minutes. It connects to your home wifi by itself.
2. Radio: zone **Hotspot**, channel **HS 206** (or HS 2061 ...). All HS channels are 438.100 MHz, TS2, CC1, low power.
3. Keep the radio **2 to 3 metres** from the hotspot.
4. To hear a talkgroup: either key up on it briefly (it stays on your hotspot for about 15 minutes, dynamic), or make it static on BrandMeister (Part 1, chapter 10).
5. Same habit as on a repeater: call on HS 206, chat on HS 2064 and up.
6. Check: http://pi-star.local > Dashboard and **Admin > Live Logs**.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: on the road (phone hotspot)</p>

1. Switch on the hotspot on your phone (2.4 GHz). Power the Pi from a power bank or car USB.
2. Wait 2 to 3 minutes: the Pi finds the phone network (added in Part 1).
3. Pi-Star address: look in your phone under hotspot > connected devices for "pi-star" and its IP; pi-star.local does not always work through a phone.
4. Only in Belgium with an ON3 licence.
5. If no known network is found, the Pi starts its own network "pi-star" (now with your PSK): connect to it and add the new wifi.
</div>

<div class="dm-box" markdown="1">
<p class="dm-box-label">Situation: is anyone talking on 206 or 2061 right now?</p>
You sit at home with the hotspot on and hear nothing. Is the hotspot broken, or is it just quiet?
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: check the traffic on BrandMeister</p>

1. Log in at [brandmeister.network](https://brandmeister.network) and open **Laatst gehoord (DMR)** (Last Heard) in the left menu.
2. Open the **Zoeken** (search) block at the top.
3. In the first rule choose **Bestemming ID** (destination ID), keep **equal**, type **206**. Add a second rule with **+ Rule**, choose **Bestemming ID**, **equal**, **2061**, and set the group to **OR**. Do not use **Master ID**: that is the BrandMeister server, not the talkgroup.
4. Click **Zoeken**. You now only see calls to 206 and 2061, the two talkgroups your hotspot passes.
5. Bookmark the page: **Ctrl+D**, or use the button **Kopieer query link** below the filter. The filter is stored in the link.
6. Only the last 200 calls are searched, so an empty list does not always mean there was no traffic.
</div>

<figure class="dm-fig dm-narrow"><img src="/assets/images/dm1801pro/bm-lastheard-filter.png" alt="BrandMeister Last Heard search block with two rules: Bestemming ID equal 206 and Bestemming ID equal 2061" loading="lazy"><figcaption>The filter: destination 206 or 2061</figcaption></figure>

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">What it means: reading the list</p>
Everything on BrandMeister passes by in this list, all talkgroups of the world. A call to **9990** is somebody testing the Parrot, a call to **208** is France: neither reaches your hotspot. Only lines where the destination is **Belgium (206)** or **Belgium North (2061)** count. Many calls last **0:00 to 0:01** seconds: someone briefly keys up without speaking (a "kerchunk"). Your radio then shows the ID and beeps, but there is nothing to hear. That is what I heard the first time.
</div>

<div class="dm-box" markdown="1">
<p class="dm-box-label">Situation: my first call on 206 from the hotspot</p>
Hotspot on, 206 and 2061 static, and I want to call someone.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: the first call</p>

1. Listen for a minute on **HS 206**, so you do not interrupt anyone.
2. Check that the channel name on the screen says **HS 206**, not a Parrot channel.
3. Press PTT, wait **one second**, then say calmly: "ON3VZ, test" (or "CQ Belgium, this is ON3VZ, listening on 206"). Release.
4. Wait at least **5 seconds** (the Call Hold Time). If someone answers inside that time, your next PTT goes to the same talkgroup.
5. Check in Pi-Star (Dashboard) the table **Local RF Activity**: a line from 2060971 to 206 proves the radio reaches the hotspot. Then check **Laatst gehoord** with the filter above: a line with **ON3VZ**, link name **MMDVM Host**, destination Belgium (206).
6. Keep it short and move to a QSY talkgroup for a longer chat (chapter 10). A signal report on DMR is not an S-meter reading: ask how your audio sounds and whether it comes through every time.
</div>

<figure class="dm-fig"><img src="/assets/images/dm1801pro/bm-qso-206-hotspot.png" alt="BrandMeister Last Heard filtered on 206: my hotspot (MMDVM Host, ON3VZ) alternating with other stations on a repeater and on Open DMR Terminal" loading="lazy"><figcaption>My first QSO on 206 via the hotspot: the lines with link name "MMDVM Host" are mine, the others are the stations that answered (names blurred). The green star and the signal bars show my own transmissions.</figcaption></figure>

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Hotspot versus repeater: check before you rely on it</p>
The hotspot sits two metres from the radio, a repeater is kilometres away. Before you try a repeater, look at its page on BrandMeister: **DMR Devices**, search the repeater, open it. Read: **Status** (online, "Slot 1 & 2 linked"), **Colour code**, **Frequencies** (the page shows them from the repeater's point of view, so TX and RX are swapped compared to your radio) and **Slot information**: which talkgroups are static on timeslot 1 and 2. Your channel must match.
</div>

<figure class="dm-fig dm-narrow"><img src="/assets/images/dm1801pro/bm-device-on0kb.png" alt="BrandMeister device page of repeater ON0KB in Bornem: master BM2061, shift minus 7.6 MHz, colour code 1, timeslot 1 static 206 and 2061, timeslot 2 static 20620 and 206202" loading="lazy"><figcaption>ON0KB (Bornem): online, colour code 1, TS1 static 206 and 2061. My channels ON0KB 206 and ON0KB 2061 therefore use Slot 1. (Sysop names blurred.)</figcaption></figure>

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Watch out (to be tested)</p>
My first try on ON0KB (about 12 km away) with the handheld and its standard antenna, standing outside against the house, did not get through, although the settings matched the page above. DMR is strict: the repeater hears you or it does not. Next: measure the SWR of a longer antenna on 431.325 and 438.925 MHz first, then listen on ON0KB 206 when there is traffic, then try again. I will update this post with the result.
</div>

<h2 id="dm-p2-14">14. DTMF: EchoLink and SvxLink</h2>

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">What it means</p>
**DTMF** are the tones of a telephone keypad. A repeater with **EchoLink** recognises them as commands, for example to connect to another node over the internet. **SvxLink** in Flanders is different: the repeaters are already linked, you just talk on one and you are heard on all of them (zone "SvxLink VL"). DTMF only works on an **FM** channel.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: an EchoLink connection via a repeater</p>

1. Choose an FM repeater with EchoLink, for example ON0RCL (438.850, Leuven).
2. Listen whether the repeater is free.
3. Say your callsign, keep PTT pressed and key in the node number on the keypad, calmly and evenly. Release after the last digit. (Alternative from the manual: on an analogue channel press [#] for the DTMF window, type the digits, PTT to send. To be tested which method this firmware prefers.)
4. The repeater announces the connection. Talk as on a normal repeater, but wait longer between turns (internet delay).
5. Afterwards **always disconnect**, so the repeater is free again. On ON0RCL: DTMF 73, # or ## (from the repeater's QRZ page).
</div>

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Watch out</p>
Codes differ per repeater: check the repeater's website or QRZ page, or ask the sysop. In the CPS (Analog > DTMF) you can set the tone duration and a "side tone", so you hear what you send.
</div>

<h2 id="dm-p2-15">15. Useful extras, each with a step plan</h2>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Record a DMR QSO (manual chapter 7)</p>

Recording works in **DMR mode only**; every call is stored as a separate record with DMR ID and time.

1. [MENU] > Record > Record Sel > Rx Record, Tx Record or Rx/Tx Record > [MENU].
2. Record on / off: [MENU] > Record > Record Switch (or assign "Record Switch" to a key).
3. Play back: [MENU] > Record > Record List > [▲]/[▼] > [MENU] > Play.
4. Details of a record (who, when, how long): Record List > the record > Detail.
5. Delete all: [MENU] > Record > Record Delete > [MENU].
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Try an unknown frequency (VFO)</p>

1. [VFO/MR]: the screen shows VFO.
2. Type the frequency, for example 4 3 3 5 0 0 for 433.500.
3. Listen or transmit. Tone and shift are not set automatically: for a repeater, better make a channel.
4. [VFO/MR] back to your channels.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Make a channel on the radio, without a PC</p>

1. Channel mode (no VFO on the screen).
2. [MENU] > Settings > Channel Set > New Channel.
3. Analog or Digital, name, [MENU]; RX frequency (repeater output), [MENU]; TX frequency (input), [MENU]: "Add success".
4. Settings: [MENU] > Settings > Channel Set: tone and bandwidth for FM; colour code, time slot, TX contact and RX group list for DMR.
5. Put it in a zone: [MENU] > Zone > the zone > Add Channel > the new channel > [MENU].
6. At home: **Program > Read** in the CPS before you change anything there, and save.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Send a text message (SMS) on DMR (to be tested)</p>

1. On a DMR channel: [MENU] > SMS > New Msg.
2. Type the text (max 128 characters; [#] switches letters and digits, [0] is a space).
3. [MENU] > choose the receiver (contact or DMR ID) > send. Received messages: [MENU] > SMS > InBox.
</div>

| Extra | How |
|---|---|
| Call log | [MENU] > Call Log > Missed / Answered / Sent > PTT calls back |
| Keypad lock | [*] long; unlock [MENU] then [*] |
| Power temporarily | [MENU] > Settings > Channel Set > TX Power |
| Talk Around (direct next to a repeater) | Assign "Talk Around" to a key; on a repeater channel it transmits on the output frequency |
| Identify a nearby transmitter | Assign "Freq Search" to a key (CPS, or on the radio [MENU] > Settings > Radio Settings > Key Function); on an analogue channel it shows "Seek...", then frequency and tone; [MENU] stores it |
| FM broadcast radio | Assign "FM Radio" to a key |

<h2 id="dm-p2-16">16. Good habits on Belgian DMR</h2>

- **Listen first.** Activity on the screen or in your speaker: wait.
- After PTT, **wait for the talk permit beep** before you speak.
- Leave **1 to 2 seconds** between turns, so others can break in.
- **206, 2061 and 2062 are for calling.** Contact made: QSY together to 2064 to 2069 on TS2.
- **No short PTT tests** on 206, 2061, 2062. Use the Parrot.
- **Always give your callsign.**
- On FM: let the repeater drop between turns, keep turns short, callsign every 10 minutes.

<h2 id="dm-p2-17">17. When it does not work</h2>

| What you notice | Likely cause | What to do |
|---|---|---|
| No beep after PTT on DMR | The repeater does not hear you, wrong colour code, or the slot is busy | Another repeater, another place (higher, outside), check CC |
| Robot voice, dropouts | Weak signal | Move, stand higher, another repeater |
| You hear nobody on 206 | 206 is often quiet: it is only for calling | Check the [BM206 dashboard](http://dashboard.ham-dmr.be/dynamic/lastheard.php) or the [Hoseline](https://help.brandmeister.network/last-heard-dash/hoseline/); test with the Parrot |
| You hear others, they do not hear you | Too far, or low power | Check H on the screen, go outside |
| FM repeater does not open | Wrong input tone, 1750 Hz needed, or out of range | Check the tone (chapter 6), SK2 long for 1750 Hz |
| FM repeater only audible with Monitor | Decode tone does not match | Set decode to None (CPS or Channel Set) |
| You transmitted on the wrong line | A was main channel, call came in on B | [A/B] first, look at the marker |
| "VFO" on the screen, channel names gone | You are in frequency mode | [VFO/MR] |
| Nothing on the hotspot | Not logged in to BrandMeister, or talkgroup not subscribed | Admin > Live Logs; key up on the talkgroup or make it static |
| Parrot test via a repeater gives no echo, and you are not in Last Heard | The repeater does not hear you from indoors | Try outside or via the hotspot |

### What I still have to test on the air

Answering on B within the hang time, keying a channel number, zone choice per line, the scan start list, the DTMF method, the QSY contact behaviour, SMS via BrandMeister, roaming during traffic, and the FM repeater checklist (tones and bandwidth). I will update both posts when I have the answers.

That is it: from an unopened box to a radio I can actually use, with every step written down. Questions or corrections are very welcome via the [contact page](/contact/).

73, Kristof ON3VZ

</div>
