---
layout: post
title: "Retevis Ailunce HD1: Setup, a 635 Channel Belgian Codeplug and Daily Use (FM, DMR, Hotspot)"
tags: ['DMR', 'FM', 'Retevis', 'Ailunce HD1', 'Codeplug', 'BrandMeister', 'Pi-Star', 'Hotspot', 'VHF', 'UHF', 'Handheld', 'Beginners']
excerpt: "My second DMR handheld: the 10 W, IP67 Retevis Ailunce HD1. Part 1 is the setup: software, cable, backup, every screen of the programming software, the CSV import and how my Baofeng codeplug became 635 channels in 31 zones. Part 2 is daily use: two bands, dual watch, zones, FM and DMR repeaters, the hotspot, scanning and real situations, with a comparison to the DM-1801 Pro and the FT-65E."
topics: ['VHF/UHF & Digital Voice', 'Station & Equipment']
description: "Retevis Ailunce HD1 for FM and DMR in Belgium: programming software, CSV import, a 635 channel codeplug in 31 zones, hotspot, daily use and a comparison with DM-1801 Pro and FT-65E."
keywords: "Retevis Ailunce HD1, HD1 GPS, DMR, codeplug, CPS, CSV import, zones, BrandMeister, Pi-Star, hotspot, dual watch, Belgium, beginners"
---
<!-- HD1 2026-12-09: new post. Revert by deleting this file, assets/images/hd1/ and assets/files/hd1-codeplug-csv-2026-12.zip -->
<style>
/* HD1 post styles (copied from the DM-1801 Pro post), scoped to .dm-article; follows the fresh light/dark tokens */
.dm-article { --dm-accent: var(--c-cyan, #1E6BA8); --dm-warm: var(--c-amber, #B8791A); --dm-ok: var(--c-primary, #0E8A50); --dm-red: #B3412E; }
.dm-kicker { font-family: var(--f-mono); font-size: .78rem; letter-spacing: .14em; text-transform: uppercase; color: var(--dm-warm) !important; margin: 0 0 .4rem !important; }
.dm-lead { font-size: 1.28rem; line-height: 1.5; color: var(--c-text) !important; font-weight: 300; margin: 0 0 .7rem !important; max-width: 760px; }
.dm-byline { font-family: var(--f-mono); font-size: .8rem; color: var(--c-text-3) !important; margin: 0 0 1.6rem !important; }
.dm-article .dm-only-dark { display: none; }
html[data-mode="dark"] .dm-article .dm-only-dark { display: block; }
html[data-mode="dark"] .dm-article .dm-only-light { display: none; }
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

<p class="dm-kicker">ON3VZ · DMR for beginners · Retevis Ailunce HD1</p>
<p class="dm-lead">A second DMR handheld, this time with 10 watts and IP67: the Retevis Ailunce HD1. The same Belgian codeplug as my Baofeng, rebuilt for a radio that thinks differently, plus everything you need to use it every day.</p>
<p class="dm-byline">ON3VZ Kristof Cornelis · December 2026</p>

<figure class="dm-fig dm-phone"><img src="/assets/images/hd1/radio-dual-watch.jpg" alt="The Ailunce HD1 display with WLD on the upper band and the hotspot channel on 438.100 MHz on the lower band" loading="lazy"><figcaption>The finished HD1 on my desk: club frequency WLD on the upper band (A), my hotspot on the lower band (B)</figcaption></figure>

My first DMR radio was a cheap **Baofeng DM-1801 Pro** ([Part 1: the setup]({% post_url 2026-10-29-dm1801pro-part-1-setup %}), [Part 2: daily use]({% post_url 2026-10-29-dm1801pro-part-2-daily-use %})). It taught me DMR, and it works. It is also a light 5 watt radio without any water protection. So I added a **Retevis Ailunce HD1**: dual band, FM and DMR, up to 10 W on 2 m, IP67 waterproof, with a big battery. The question was simple: can I give it the same Belgian codeplug, and what does it do better or worse?

This post has two parts in one page:

- **Part 1: setup and codeplug.** The software, the cable, a backup, every screen of the programming software, how its CSV import really works, and how I turned my Baofeng codeplug into a 635 channel HD1 codeplug in 31 zones.
- **Part 2: daily use.** Keys, the two bands, dual watch, zones, FM repeaters, DMR repeaters, the hotspot, scanning, and situations from real life. At the end: what the HD1 adds, and how it compares with my Baofeng DM-1801 Pro and my Yaesu FT-65E.

The same two limits apply as always. My ON3 (class C) licence is **only valid in Belgium**, so the codeplug only holds Belgian repeaters. And only **FM and DMR**: a D-STAR-only or C4FM-only repeater is just noise on this radio.

### How to read this post

<div class="dm-legend"><span class="l-what">What we do</span><span class="l-why">Why</span><span class="l-mean">What it means</span><span class="l-steps">Step plan</span><span class="l-warn">Watch out / lesson learned</span></div>

<div class="dm-toc" markdown="1">
**Part 1: setup and codeplug**
1. [The radio in one table](#hd-1)
2. [What you need before you start](#hd-2)
3. [Software, driver and COM port](#hd-3)
4. [Backup first](#hd-4)
5. [A tour of the programming software](#hd-5)
6. [The channel window, field by field](#hd-6)
7. [CSV import: what the manual does not tell you](#hd-7)
8. [How I designed the codeplug](#hd-8)
9. [Building it: the order matters](#hd-9)
10. [Settings and side keys](#hd-10)
11. [Writing to the radio and first checks](#hd-11)

**Part 2: daily use**
{:start="12"}
12. [Keys and screen](#hd-12)
13. [Two bands, dual watch and changing channels](#hd-13)
14. [Zones: where am I?](#hd-14)
15. [An FM repeater QSO](#hd-15)
16. [A DMR call on a repeater](#hd-16)
17. [The hotspot at home](#hd-17)
18. [Scanning](#hd-18)
19. [Extras: promiscuous, VFO, DMR simplex](#hd-19)
20. [Situations: which zone, which channel](#hd-20)
21. [What the HD1 adds, and how it compares](#hd-21)
22. [Download and sources](#hd-22)
</div>

<h2 id="hd-part1">Part 1: setup and codeplug</h2>

<h2 id="hd-1">1. The radio in one table</h2>

<div class="dm-box" markdown="1">
<p class="dm-box-label">What we do</p>
We look at what the HD1 can and cannot do, so the codeplug design later makes sense.
</div>

| Item | Retevis Ailunce HD1 (GPS version) |
|---|---|
| Bands | VHF 136 to 174 MHz, UHF 400 to 480 MHz (I only transmit in 144 to 146 and 430 to 440) |
| Modes | FM (analog) and DMR Tier I and II |
| Power | VHF 10 / 5 / 1 W, UHF 8 / 4 / 1 W (user manual) |
| Memory | 3000 channels, 256 zones of up to 64 channels, 32 radio IDs |
| Contacts | 1000 priority contacts (your talkgroups), 200,000 address book contacts (user database) |
| Build | IP67 (dust and water), 150 x 65 x 39 mm, 360 g |
| Battery | 3200 mAh Li-ion, charger cradle; newer batteries also charge over USB-C |
| Extras | GPS (on the GPS version), dual standby A/B, Double Slot simplex, SMS, 1750 Hz tone burst on a side key |
| My unit | Firmware V2.3.4-GPS, programming software "HD1-Programming-Software(GPS)" |

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">What it means</p>
**Twice the power of a typical handheld**, waterproof, and lots of room for channels. In return: the receiver is a direct conversion design. Reviewers note that it can be **desensitised by a strong transmitter close by** (a field day, a club evening with many radios). At home and on the road that is rarely a problem.
</div>

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Watch out: GPS or not</p>
There are two versions, **with and without GPS**, and **each has its own programming software**. Check on the radio: MENU, scroll to **Version**, MENU. Mine says `V2.3.4-GPS`. Use the software that matches.
</div>

<h2 id="hd-2">2. What you need before you start</h2>

- A **DMR ID** from RadioID.net and a **BrandMeister account**. I explained both step by step in [the DM-1801 Pro post]({% post_url 2026-10-29-dm1801pro-part-1-setup %}). One DMR ID per person: the same ID goes into every radio you own.
- The **programming cable** of the HD1. It came in the box with mine. It has a flat multi-pin plug (Motorola GP328 style) that goes into the SP/MIC socket on the right side. **The Kenwood-type cable of a Baofeng does not fit.**
- A **Windows PC**.
- Optional: a **Pi-Star hotspot** (mine is on 438.100 MHz, colour code 1, timeslot 2; the full setup is in the DM-1801 Pro post).

<h2 id="hd-3">3. Software, driver and COM port</h2>

<div class="dm-box" markdown="1">
<p class="dm-box-label">What we do</p>
Install the programming software (CPS) and the cable driver, and tell the software which COM port the cable uses.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan</p>

1. Go to **retevis.com/downloads/software**. Press Ctrl + F and search for **HD1GPS** (or **HD1** for the version without GPS). Click **Download** next to "HD1-Programming-Software(GPS)". There are no fixed download links: the site creates a temporary link per click.
2. Go to **retevis.com/downloads/driver**, find the same card and download **HD1-USB-Driver(WIN11)**.
3. Install the **driver first**, then the software.
4. Radio **off**. Unscrew the cover of the SP/MIC socket (one small screw), push the plug fully in, then plug the USB end into the PC.
5. Press **Windows key + X** > **Device Manager** > **Ports (COM & LPT)**. Unplug and replug the cable: the entry that disappears and comes back is yours. Mine is **"USB READER (COM7)"**. My IC-7300 MK2 also creates two COM ports; do not confuse them.
6. In the HD1 software: **Device** > choose the port (here COM7) > **OK**. The status bar at the bottom now shows COM7.
</div>

<figure class="dm-fig dm-narrow"><img src="/assets/images/hd1/cps-port.png" alt="HD1 software with the Port dialog set to COM7" loading="lazy"><figcaption>Device > Port: COM7 is the HD1 cable on my PC</figcaption></figure>

<h2 id="hd-4">4. Backup first</h2>

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Why</p>
The factory file contains the calibration and the defaults of your unit. Some HD1 software versions have a reputation for being buggy; one independent codeplug tool even dropped HD1 support because of it. A backup costs one minute and lets you always go back.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan</p>

1. Radio on, cable in, radio flat on the table.
2. **Device > Read**. Do not touch the radio until the bar is full and the message says it worked.
3. **File > Save As**, for example `HD1_factory_2026-12-09.tw`, in a folder of its own. Make a second copy on a USB stick or in the cloud.
4. Never edit that file. Work in a copy: **File > Save As** `HD1_v1.tw`.
</div>

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Lesson learned</p>
The software **cut my long file name** to `HD1_factory_2026-12-0`. Keep names short. And the `.tw` file is **compressed**: you cannot read or compare it with another tool. To check anything, always use the **Export** buttons (CSV), see chapter 7.
</div>

<h2 id="hd-5">5. A tour of the programming software</h2>

<figure class="dm-fig dm-narrow"><img src="/assets/images/hd1/cps-tree.png" alt="The tree on the left of the HD1 software: Basic Setting, Channel, Zone Information, Radio, Contacts, RX Group Lists, DMR Service" loading="lazy"><figcaption>Everything lives in this tree on the left</figcaption></figure>

| Screen | What it holds | What I did with it |
|---|---|---|
| Basic Setting > Basic Information | Serial number, version date | Nothing (read only) |
| Basic Setting > Setting | General settings: squelch, power save, tones, default zones, backlight, VOX, passwords | See chapter 10 |
| Basic Setting > Key Setting | Side key 1 and 2, short and long press | See chapter 10 |
| Basic Setting > One Key Call | Six quick calls and SMS texts | Nothing for now |
| Basic Setting > ID Setting | Up to 32 radio IDs with a name | One entry: **2060971 ON3VZ** |
| Channel | All channels, with Import and Export | 635 channels via CSV import |
| Zone Information | Zones: name plus selected channels | 31 zones, by hand |
| Radio | The FM broadcast receiver | Nothing |
| Contacts > Priority Contacts | Your talkgroups and private IDs (up to 1000) | 18 contacts via CSV import |
| Contacts > Address Book Contacts | The big user database (up to 200,000), with its own Read and Write buttons | Later |
| RX Group Lists | Named receive lists | Not needed, see below |
| DMR Service > Encryption | Encryption keys | **Never**: encryption is not allowed on the amateur bands |

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">What it means: the big difference with the Baofeng</p>
- **Talkgroups are "Priority Contacts".** That is the list you build yourself. The "Address Book" is only the database that shows names of other stations.
- **No scan lists.** Every channel has a simple **Scan Add** yes or no.
- **Every channel can have its own receive list** ("Custom"), picked straight from the priority contacts. So named RX group lists are not needed.
- **Zones cannot be imported.** Channels and contacts can.
- **No roaming.** The Baofeng can jump to the strongest DMR repeater by itself; the HD1 cannot.
</div>

<h2 id="hd-6">6. The channel window, field by field</h2>

Double-click a channel, or click **>>** in the column "More..", and this window opens:

<figure class="dm-fig dm-narrow"><img src="/assets/images/hd1/cps-channel-hs206.png" alt="Channel Information window of channel 30, HS 206: digital, Low power, Repeat, Slot2, ID ON3VZ, colour code 1, contact 206 Belgie and a custom receive list with 14 talkgroups" loading="lazy"><figcaption>Channel 30, HS 206: my hotspot channel for talkgroup 206</figcaption></figure>

| Field | What it means | My value |
|---|---|---|
| Channel Type | Analog CH (FM) or Digital CH (DMR) | per channel |
| TX Power | High, Mid, Low | High; hotspot Low |
| Time Out Timer | Stops transmitting after this many seconds | 180 |
| Scan Add | Is this channel part of the scan | see chapter 8 |
| Channel Alias | The name on the screen | max 12 characters |
| RX / TX Frequency | What you hear on / what you transmit on | from repeater lists |
| Bandwidth (FM) | 12.5K narrow or 25K wide | as published per repeater |
| Dec QT/DQT (FM) | Tone the radio needs to **open** on receive | **None**, always |
| Enc QT/DQT (FM) | Tone the radio **sends** to open the repeater | the repeater tone (79.7, 131.8, 74.4...) |
| TX Authority (FM) | Allow TX or not | Allow TX |
| Work Mode (DMR) | Simplex, Repeat or Double Slot | Repeat on repeaters and hotspot, Simplex on 433.450 |
| Slot (DMR) | Timeslot 1 or 2 | per talkgroup |
| ID Setting (DMR) | Which radio ID you send | ON3VZ |
| Colour Code (DMR) | The "CTCSS" of DMR, 0 to 15 | from BrandMeister, mostly 1 |
| TX Authority (DMR) | When you may transmit | Always |
| Encryption, Promiscuous | Encryption / hear every talkgroup | off / off |
| Contacts (DMR) | Who you call when you press PTT | one talkgroup |
| RX Group Lists (DMR) | Which talkgroups you hear on this channel | Custom list per channel |

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Why "Dec QT" is always None</p>
A tone on receive (CTCSS decode) keeps your squelch closed until the repeater sends that tone. If the repeater does not send it, or a different one, **you hear nothing while someone is talking**. I had that once and never want it again. So the tone only goes out (Enc), and my radio always opens.
</div>

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">What it means: Work Mode</p>
DMR has two ways to talk without a repeater in between: **Simplex** (direct, radio to radio) and **Repeat** (through a repeater, using its two timeslots). The HD1 asks this per channel, and it matters: a Pi-Star user reported that his HD1 only worked reliably with his hotspot after setting the channel to **Repeat**. **Double Slot** lets two conversations share one simplex frequency at the same time; I do not use it.
</div>

<h2 id="hd-7">7. CSV import: what the manual does not tell you</h2>

<div class="dm-box" markdown="1">
<p class="dm-box-label">What we do</p>
Learn the exact file format by **exporting first**, then build the import files in that format.
</div>

Typing 635 channels by hand is not an option. The Channel screen and the Priority Contacts screen both have **Import** and **Export**. I first exported the factory channels, then filled in two test channels by hand (one FM, one DMR) and exported again. That showed exactly how every value must be written.

| What I found | Detail |
|---|---|
| The file has **all 3000 channel rows** plus VFO-A and VFO-B | Empty channels are rows of commas |
| **Decimal point** in the file, **comma** on screen | `438.98750` in the CSV, `438,98750` in the window (Belgian Windows) |
| Exact spellings | `Analog CH`, `Digital CH`, `High` / `Mid` / `Low` (not "Middle"), `Repeat` (not "Repeater"), `Slot1` / `Slot2`, `180S`, `12.5K` / `25K`, CTCSS as `79.7` |
| Contacts are written with a prefix | `Priority Contacts: 206 Belgie` |
| Up to **33 receive talkgroups** per channel | columns "Group Lists 1" to "Group Lists 33" |
| "Tx Authority" appears **twice** | first for FM (`Allow TX`), later for DMR (`Always`) |
| The contacts file | `No.,Call Type,Contacts Alias,City,Province,Country,Call ID,` with `Group Call`, `Private Call`, `All Call` |

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Lesson learned: the export is not always right</p>
After my import, I exported again and compared it with my file. **68 of the 69 columns were identical for all 635 channels.** Only **Scan Add** differed, in a strange regular pattern: blocks of 4 channels every 8 channels. The channel screen itself showed the correct values. Conclusion: the software exports that one column wrongly. **Check Scan Add on the screen, not in an export.** Two smaller oddities: the GPS columns seem swapped in the file header, and a new DMR channel exported "Relay = Yes" although Relay is an FM-only option. I set both to "No" in my file.
</div>

<h2 id="hd-8">8. How I designed the codeplug</h2>

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Why the same layout as the Baofeng</p>
The Baofeng layout works in practice: a home zone, local zones for places I visit, route zones from Antwerp, a SvxLink zone, a zone with all Belgian DMR repeaters on 206, and one zone per province. Using the same layout on both radios means I never have to think "where was that repeater on this radio".
</div>

**The building blocks** (the full research is in the DM-1801 Pro post):

- **106 FM repeaters** and simplex channels: WLD 144.675 (my club), the calling channels 145.500 and 433.500, Belgian FM repeaters with their tone.
- **26 DMR repeaters** from BrandMeister, each with **three channels**: `206` on timeslot 1 (all of Belgium), the regional group `2061`, `2062` or `2063` on the slot where that repeater carries it, and `QSY` (2064) on timeslot 2 to move a conversation away from 206.
- **Extra QSY channels** for ON0SNW and ON0KB: 2065 to 2069 (the Wednesday round on 2067).
- **15 hotspot channels**: one per talkgroup on 438.100 MHz, timeslot 2, colour code 1, low power. Plus the two Parrots (echo test).
- **DMR simplex** 433.450, talkgroup 99.

**18 priority contacts**, with short names that fit the screen:

| Name | ID | Type |
|---|---|---|
| 206 Belgie | 206 | Group |
| 2061 VL / 2062 WAL / 2063 OK | 2061 / 2062 / 2063 | Group (Flanders, Wallonia, East Cantons) |
| 2064 QSY to 2069 QSY | 2064 to 2069 | Group |
| 9 Lokaal, 91 Wereld, 92 Europa, 99 Simplex | 9, 91, 92, 99 | Group |
| 206112 Nood | 206112 | Group (emergency) |
| Parrot BE / Parrot BM | 206997 / 9990 | Private (echo test) |
| All Call | none | All Call |

<figure class="dm-fig dm-narrow"><img src="/assets/images/hd1/cps-priority-contacts.png" alt="Priority Contacts screen with the 18 imported contacts" loading="lazy"><figcaption>Contacts > Priority Contacts after the import</figcaption></figure>

**Receive lists per channel ("Custom")**, the HD1 way:

| On channels of | You hear |
|---|---|
| Flemish repeaters (206 and 2061 channels) | 206, 2061, 206112 |
| Walloon repeaters | 206, 2062, 206112 |
| ON0DV (East Cantons) | 206, 2063, 206112 |
| every QSY channel | 2064 to 2069, 9, 206112, 2061, 2062 |
| hotspot channels | all Belgian groups, 2064 to 2069, 9, 91, 92, 206112 |
| DMR simplex | 99 |

### The trick: every zone is one block of channel numbers

Zones cannot be imported, and 31 zones with up to 41 channels each would mean hundreds of clicks. The HD1 has room for 3000 channels, so I chose this: **a repeater that sits in three zones simply exists three times**, once in each zone's block. Zone 1 is channels 1 to 25, zone 2 is 26 to 29, and so on. To fill a zone you select one block with Shift + click. That is 31 selections instead of more than 600 clicks. My codeplug uses 635 of the 3000 places.

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">What it means for later changes</p>
If a repeater changes, it changes in several places. I do not edit those by hand: I keep the list in a small script that writes the CSV, change it there once, and import again. If you edit on the radio or by hand, use Find (Ctrl + F) in the exported CSV to find every copy.
</div>

| # | Zone | Channels | | # | Zone | Channels |
|---|---|---|---|---|---|---|
| 1 | QTH Antwerp | 1 to 25 | | 17 | Ant-Namen | 371 to 398 |
| 2 | Simplex | 26 to 29 | | 18 | Ant-Marche | 399 to 427 |
| 3 | Hotspot | 30 to 44 | | 19 | SvxLink VL | 428 to 444 |
| 4 | QSY QTH DMR | 45 to 56 | | 20 | Onderweg 206 | 445 to 470 |
| 5 | Sinaai | 57 to 84 | | 21 | P Antwerpen | 471 to 489 |
| 6 | Leuven | 85 to 109 | | 22 | P O-Vlaander | 490 to 513 |
| 7 | Hasselt | 110 to 135 | | 23 | P W-Vlaander | 514 to 550 |
| 8 | Kust | 136 to 169 | | 24 | P VL-Brabant | 551 to 563 |
| 9 | Marche | 170 to 181 | | 25 | Brussel | 564 to 568 |
| 10 | Malmedy | 182 to 193 | | 26 | P Br-Wallon | 569 to 573 |
| 11 | Ant-Breda | 194 to 209 | | 27 | P Limburg | 574 to 594 |
| 12 | Ant-Hasselt | 210 to 237 | | 28 | P Hainaut | 595 to 605 |
| 13 | Ant-Leuven | 238 to 261 | | 29 | P Namur | 606 to 616 |
| 14 | Ant-Gent | 262 to 294 | | 30 | P Liege | 617 to 627 |
| 15 | Ant-Kust | 295 to 335 | | 31 | P Luxembourg | 628 to 635 |
| 16 | Ant-Malmedy | 336 to 370 | | | | |

**Other design rules**

- **Names of max 12 characters.** Two repeaters lost their space (`ON0BAFU`, `ON0BAFV`) and DMR simplex became `DMR S433.450`.
- **Scan Add = Yes** only on the FM channels of my home zone and the six local zones (max 12 per zone, like my Baofeng scan lists). DMR and hotspot channels: No.
- **Left out:** the receive-only PMR446 zone of the Baofeng (I do not yet know the HD1 value for "transmit forbidden") and the roaming zones (no roaming on the HD1).
- **Everywhere:** encryption off, promiscuous off, GPS functions off, time-out 180 s.

<h2 id="hd-9">9. Building it: the order matters</h2>

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Why this order</p>
Channels refer to the **radio ID name** ("ON3VZ") and to **contact names** ("206 Belgie"). Those must exist before the channel import, or the references fail. Zones refer to channels, so they come last.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan</p>

1. Open your backup and **File > Save As** `HD1_v1.tw`.
2. **Basic Setting > ID Setting**: double-click `1234` in row 1 and type your DMR ID (mine 2060971). Double-click `radio-1` and type your callsign. Delete rows 2 and 3.
3. **Contacts > Priority Contacts > Import Contacts**: choose the contacts CSV. Check that 18 rows appear and that CALL1 to CALL4 are gone.
4. **Channel > Import**: choose the channel CSV. Check channel 1 (WLD, 144,67500), channel 2 (ON0AND) and that the last filled channel is 635.
5. Open one hotspot channel with **>>** and check Work Mode, Slot, ID, Colour Code, Contact and the receive list.
6. **Channel > Export** under a new name and compare it with your file (Scan Add excepted, see chapter 7).
7. **Zone Information**, per zone: click the zone number (or **+ Add**), double-click **Zone Alias** and type the name, click the first channel of the block in **Available Channels**, hold **Shift**, click the last channel, click **→**. Check the count on the right.
8. Settings and side keys (chapter 10), then **File > Save**.
</div>

<figure class="dm-fig"><img src="/assets/images/hd1/cps-zone-1.png" alt="Zone Information for zone 1 QTH Antwerp, with channels 1 to 25 selected on the right" loading="lazy"><figcaption>Zone 1, QTH Antwerp: channels 1 to 25, selected in one Shift + click</figcaption></figure>

<figure class="dm-fig"><img src="/assets/images/hd1/cps-channel-list.png" alt="Channel list with channels 1 to 24: FM repeaters with tone only on transmit and Scan Add Yes up to channel 12, then DMR channels" loading="lazy"><figcaption>The channel list: Dec QT None everywhere, Enc QT with the repeater tone, Scan Add Yes on channels 1 to 12</figcaption></figure>

<h2 id="hd-10">10. Settings and side keys</h2>

Only a few changes in **Basic Setting > Setting**; the rest stays at factory values:

| Setting | Factory | Mine | Why |
|---|---|---|---|
| KeyPress Voice-assist | ON | OFF | Otherwise the radio speaks every key |
| Default Zone Band A | No Zone | QTH Antwerp | Home zone on the upper band |
| Default Zone Band B | No Zone | Hotspot | Hotspot on the lower band |
| BackLight Time | 5 s | longer, to taste | 5 seconds is short to read a channel name |

<figure class="dm-fig"><img src="/assets/images/hd1/cps-setting.png" alt="Setting window with KeyPress Voice-assist OFF, Default Zone Band A QTH Antwerp and Band B Hotspot" loading="lazy"><figcaption>Basic Setting > Setting</figcaption></figure>

**Side keys** (Basic Setting > Key Setting). The list offers: No set, High/Mid/Low Power Switch, Scan, Radio, Wake Up, Repeater/Talkaround, One Key 1 to 6, VOX, Transceive Inhibit, Zone Plus, Zone Minus, DMR Slot, Promiscuous, Manu Dial and CH-Mode. There is no "Monitor" in the list.

| Key | Short press | Long press |
|---|---|---|
| Side key 1 (upper) | Scan | High/Mid/Low Power Switch |
| Side key 2 (lower) | Zone Plus | 1750Hz |

<figure class="dm-fig dm-narrow"><img src="/assets/images/hd1/cps-key-setting.png" alt="Key Setting: side key 1 long power switch, short scan; side key 2 long 1750Hz, short Zone Plus" loading="lazy"><figcaption>My side keys</figcaption></figure>

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Why these keys</p>
**Scan** with one press. **Zone Plus** because with 31 zones you want to step through them without the menu. **Power** on a long press to go low near the hotspot or close to a repeater. **1750 Hz** for the older Walloon repeaters that open with a tone burst instead of CTCSS (ON0HT, ON0CLR, ON0HTT, ON0PHI, ON0RBO).
</div>

<h2 id="hd-11">11. Writing to the radio and first checks</h2>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan</p>

1. **File > Save**.
2. Radio on, cable in, flat on the table. **Device > Write**. Wait for **"WriteOK!"**.
3. Switch the radio off and on. Band A shows zone QTH Antwerp on WLD, band B zone Hotspot.
4. The date and time are right: the option "Update the Radio system time = Yes" at the top of the software sets the clock during every write.
</div>

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Lesson learned: names instead of numbers</p>
After the first write my screen showed **CH-0001** instead of **WLD**. The display mode is a radio menu setting, **per band**: MENU > Main Set > **CH-Mode** > **NAME**. Do it once with band A active and once with band B active (switch with a short press on **\* SCAN**). Settings you change on the radio itself can be overwritten by the next write from the PC, so check this after every write.
</div>

<h2 id="hd-part2">Part 2: daily use</h2>

<h2 id="hd-12">12. Keys and screen</h2>

| Key | Short press | Long press |
|---|---|---|
| PTT (left side, big) | Transmit | |
| Side key 1 | Scan on/off | Power High / Mid / Low |
| Side key 2 | Next zone | 1750 Hz tone burst |
| Channel knob (top) | Next / previous channel on the active band | |
| Volume knob (top) | On/off and volume | |
| MENU | Open the menu / confirm | |
| ▲ ▼ | Scroll | |
| EXIT | Back; switches channel mode and VFO (frequency) mode | In VFO: switch FM and DMR |
| \* SCAN | Switch the active band A / B | Start scanning (about 1 s) |
| # LOCK | Dual standby (dual watch) on/off | Key lock |
| 0 to 9 | Type a frequency in VFO mode | |

**The screen** (see the photo at the top): each band shows the name (or frequency), `H`/`M`/`L` for power, `W`/`N` for wide or narrow, `FM` or `DMR`, the timeslot (`TS2`), the channel number (`CH-0044`) and the zone name. The LED on top is **red** when you transmit and **green** when you receive.

<h2 id="hd-13">13. Two bands, dual watch and changing channels</h2>

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">What it means</p>
The HD1 has two "bands", A (upper) and B (lower), each with its own zone and channel. It has **one receiver**. With **dual standby** (dual watch) it checks A and B in turn very quickly; when something comes in on one of them, it stays there. You never listen to both at exactly the same time.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: home on A, hotspot on B</p>

1. Short press **\* SCAN** until the **upper** band is active. Turn the channel knob to the FM channel you want, for example WLD or ON0AND.
2. Short press **\* SCAN** to make the **lower** band active. Turn to the hotspot channel, for example HS 206.
3. Short press **# LOCK**: dual standby on. Both bands now show on the screen and both are watched.
4. Before you press PTT, **look which band is active**: you transmit on that band, or on the band that just received something.
</div>

To start with dual standby on every time, tick **Dual Watch Band A/B (BDR)** in Basic Setting > Setting and write again.

<h2 id="hd-14">14. Zones: where am I?</h2>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan</p>

1. Make the band active you want to change (\* SCAN).
2. Short press **side key 2**: next zone. Keep pressing until the zone name on the screen is right.
3. Or the slow way: MENU > Channel Setting > **Zone** > choose > MENU.
4. Turn the channel knob to the channel you want.
</div>

**Which zone when** (the list is in chapter 8):

| I am | Zone |
|---|---|
| at home in Hoboken | QTH Antwerp (FM and the nearest DMR), Hotspot on the other band |
| on the train or in the car from Antwerp | the route zone: Ant-Gent, Ant-Kust, Ant-Leuven, Ant-Hasselt, Ant-Breda, Ant-Namen, Ant-Marche, Ant-Malmedy |
| at a regular place | Sinaai, Leuven, Hasselt, Kust, Marche, Malmedy |
| somewhere else in Belgium | the province zone (P ...) |
| anywhere, DMR only | Onderweg 206: every Belgian DMR repeater on talkgroup 206 |
| looking for an EchoLink/SvxLink node | SvxLink VL |

<h2 id="hd-15">15. An FM repeater QSO</h2>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: test a repeater</p>

1. Choose the zone and turn to the repeater, for example **ON0AND** (Antwerp, 438.9875, tone 131.8 on transmit).
2. Listen first. Quiet? Press PTT, say "ON3VZ test" and release.
3. You should hear the repeater come back (a short tail or a beep). No reaction: check power (`H`), try again from a better spot, or check the tone on the repeater list.
4. For a QSO: "ON3VZ listening" or call a station, and leave a short pause between overs so others can break in.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: a repeater that needs 1750 Hz</p>

1. Turn to the repeater (for example ON0HT in Hainaut).
2. Hold **PTT** and give a **long press on side key 2**: the 1750 Hz burst opens the repeater.
3. Release side key 2 and talk while still holding PTT.
</div>

<h2 id="hd-16">16. A DMR call on a repeater</h2>

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">What it means</p>
A DMR repeater carries **two conversations at once**, one on timeslot 1 and one on timeslot 2. Each channel in my codeplug fixes the repeater, the slot and the talkgroup you call. In Belgium, **206 on TS1** is the national calling group; after contact you move to a **QSY group (2064 to 2069) on TS2** so 206 is free again.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan</p>

1. Turn to the 206 channel of a repeater you reach, for example **ON0SNW 206** (Sint-Niklaas) or **ON0KB 206** (Bornem).
2. Listen. When the frequency is quiet: PTT, wait for the short permit tone, then "ON3VZ listening on 206".
3. Answer someone, and agree to move: "QSY 2064?" Then turn to **ON0SNW QSY** (2064, TS2). For 2065 to 2069 use the channels in zone **QSY QTH DMR**.
4. Hear nothing on a QSY group? Those groups are **on demand**: a repeater only carries them after someone presses PTT on that group there. Press PTT briefly, then listen again.
</div>

<h2 id="hd-17">17. The hotspot at home</h2>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: the Parrot test</p>

1. Hotspot on, wait until it is connected to BrandMeister.
2. Make the band with zone **Hotspot** active and turn to **HS Parrot BM**.
3. Press PTT, say "ON3VZ test", release. After a few seconds the Parrot plays your voice back.
4. Works? Then your DMR ID, colour code and slot are right. Turn to **HS 206** to listen to and call Belgium.
</div>

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Watch out</p>
- Keep the radio **2 to 3 m from the hotspot** and use **Low** power (already set on these channels). A 10 W radio next to a hotspot overloads it.
- Your hotspot does not react? Check the Pi-Star dashboard first. If it sees nothing, open the hotspot channels in the software and try **Work Mode Simplex** instead of Repeat.
</div>

<h2 id="hd-18">18. Scanning</h2>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan</p>

1. Choose the zone (for example QTH Antwerp).
2. Short press **side key 1** (or hold \* SCAN for a second). The radio steps through the channels with **Scan Add = Yes**: the FM repeaters of that zone.
3. It stops on activity. Press PTT to answer on that channel, or press side key 1 again to stop.
</div>

How long it stays on a busy channel is set in the menu (Main Set > **Scan Mode**): **TO** stops 5 seconds and goes on, **CO** stays until the signal is gone plus 5 seconds, **SE** stays on the channel and ends the scan.

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">What it means</p>
On the HD1 "scan" is a property of the channel, not a separate list. That is why only my FM channels in the home and local zones have Scan Add on. Something to test yourself: whether your firmware scans only the active zone or every channel with Scan Add.
</div>

<h2 id="hd-19">19. Extras: promiscuous, VFO, DMR simplex</h2>

- **Promiscuous** (menu Channel Setting, or as a side key option): on a DMR channel you hear **every talkgroup** on that slot, not only those in your receive list. Handy to see what is going on at a repeater. Do not answer blindly: your PTT still calls the talkgroup of the channel.
- **VFO mode**: short press **EXIT**, type a frequency with the keypad. VFO-A starts on 145.500, VFO-B on 433.500 (FM). Long press EXIT in VFO switches to DMR. Short press EXIT again to go back to your channels.
- **DMR simplex**: zone Simplex, channel **DMR S433.450**, talkgroup 99, Work Mode Simplex. For radio to radio without a repeater or the internet.

<h2 id="hd-20">20. Situations: which zone, which channel</h2>

| Situation | What I do |
|---|---|
| Evening at home | Band A: QTH Antwerp on WLD or ON0AND. Band B: Hotspot on HS 206. Dual standby on. |
| Wednesday 2067 round | Band B: HS 2067 (scheduled on my hotspot). |
| Walking or cycling in the rain | The HD1 rather than the Baofeng: IP67. Zone QTH Antwerp, scan on. |
| Train to the coast | Zone Ant-Kust. FM repeaters first, then DMR 206 on the repeaters along the line. |
| Holiday in the Ardennes | Zone Marche or Malmedy. Mid power saves battery on nearby repeaters, High for the far ones. |
| No idea which DMR repeater I reach | Zone Onderweg 206, turn the knob and listen which one I hear. |
| Field day or club evening | Expect the receiver to be overloaded by other transmitters close by. Move away from the station or use the Baofeng. |
| Weak FM signal | Turn up, find a higher spot, and use High power. |

<h2 id="hd-21">21. What the HD1 adds, and how it compares</h2>

| | Ailunce HD1 | Baofeng DM-1801 Pro | Yaesu FT-65E |
|---|---|---|---|
| Modes | FM + DMR | FM + DMR | FM only |
| Max power | 10 W VHF / 8 W UHF | 5 W | 5 W |
| Weather | IP67 | not sealed | IP54 |
| My codeplug | 635 channels, 31 zones | 210 channels, 32 zones | 67 channels, 10 banks |
| Zones | 256 x 64 channels | 250 x 64 channels | 10 banks |
| Scanning | Scan Add per channel | 32 scan lists | banks, PMS band scan |
| DMR receive lists | custom per channel | named RX group lists | |
| Roaming | no | yes | |
| Zone import | no (by hand) | yes (CSV) | |
| 1750 Hz | side key | side key | yes |
| DTMF / EchoLink | keypad sending, to test | yes | yes, 9 DTMF memories |
| Hotspot | yes | yes | |

**What the HD1 does better**

- **Power and build.** Twice the power on 2 m, a sealed case and a big battery. The radio for outside.
- **Room.** 3000 channels let me copy a repeater into every zone where I need it, without compromise.
- **One receive list per channel.** No separate RX group lists to keep in sync.
- **Double Slot simplex**: two simplex conversations on one frequency (I have not used it yet).

**Where the Baofeng is better**

- **Roaming**: it finds the strongest DMR repeater by itself on the road.
- **Real scan lists** and **zone import**: faster to build and change.
- **Smaller and lighter**, and a less sensitive receiver for crowded places.

**Where the FT-65E still wins**

- **Simplicity.** For FM only, nothing beats a radio you can program in ten minutes. Its DTMF memories make EchoLink one key press.

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">My conclusion</p>
Each radio has its own strength: the HD1 for **power and bad weather**, the Baofeng for **roaming and a light pocket**, the FT-65E for **plain FM without fuss**. Because all three use the same zones and names, switching from one to the other takes no thinking.
</div>

<h2 id="hd-22">22. Download and sources</h2>

- **My HD1 codeplug files** (channels CSV, contacts CSV and the zone list): [hd1-codeplug-csv-2026-12.zip](/assets/files/hd1-codeplug-csv-2026-12.zip). Use them as an example: replace my DMR ID and callsign with yours, and check every repeater against a recent list before you transmit.
- Retevis downloads: retevis.com/downloads/software and retevis.com/downloads/driver (cards HD1 and HD1GPS).
- The Ailunce HD1 user manual (English), which comes with the radio.
- Repeater data: ON0.be, RepeaterBook, BrandMeister (static talkgroups per repeater), as described in [the DM-1801 Pro post]({% post_url 2026-10-29-dm1801pro-part-1-setup %}).
- My other handheld posts: [Baofeng DM-1801 Pro, daily use]({% post_url 2026-10-29-dm1801pro-part-2-daily-use %}) and [Yaesu FT-65E, daily use]({% post_url 2026-11-30-ft-65-part-3-daily-use-when-and-how %}).

73 de ON3VZ

</div>
