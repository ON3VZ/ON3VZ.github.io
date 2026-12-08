---
layout: post
title: "Part 2/3 · Yaesu FT-65E From Scratch: Every Setting Explained, From Function Setup to EchoLink"
tags: ['Yaesu', 'FT-65', 'Handheld', 'Memory Programmer', 'Set Mode', 'DTMF', 'EchoLink', 'Scanning', 'VHF', 'UHF', 'Beginners']
excerpt: "Every field of the FT-65E Function Setup, what it does, what I chose and why. Plus VFO and Home, the programmable scan limits, the four P keys, and the DTMF memories that turn EchoLink into a single key press."
topics: ['VHF/UHF & Digital Voice']
series: 'FT-65'
series_part: 2
series_total: 3
description: "Yaesu FT-65E part 2: every Function Setup field explained, the four P keys, VFO and Home, scan limits, and DTMF memories for one-key EchoLink."
keywords: "Yaesu FT-65E, FT-65, settings, Function Setup, P keys, VFO, PMS scan limits, DTMF, EchoLink, handheld, beginners"
---
<!-- FT65-PART2 2026-11-30: new post. Revert by deleting this file and the images ft65-function-setup.png, ft65-dtmf.png, ft65-pms.png in assets/images/ft65/ -->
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

In [Part 1](/2026/11/30/ft-65-part-1-banks-and-download/) we built the channel list and the banks. Now the rest of the radio. The FT-65E has more settings than most people ever touch, and almost all of them are in one window of the Memory Programmer.

For each setting you get what it does, the value I chose, and why. All of them can also be changed on the radio in Set Mode (hold the **F** key), but doing it in the software means it is in your file and survives the next write.

## Function Setup

In the Memory Programmer: **Set > Function Setup**.

<figure>
<img src="/assets/images/ft65/ft65-function-setup.png" alt="FT-65 Memory Programmer Function Setup window" loading="lazy">
<figcaption>Function Setup as I found it on my radio. Two changes were made later: P2 now points to channel 5 (ON0AND), and the key beep is on.</figcaption>
</figure>

### The check boxes on the left

| Setting | My value | What it does and why |
|---|---|---|
| Band Edge Beep | Off | Beeps when you tune past the band edge in VFO. Not needed. |
| Tx Led | On | The LED lights red when you transmit. Useful confirmation that you are on the air. |
| Busy Led | On | The LED lights green when the squelch opens. You see that there is a signal, even with the volume down. |
| Priority Revert | Off | Jumps to a priority channel when you press PTT during priority watch. I do not use priority watch. |
| Scan Lamp | On | The display lights up when the scan stops on a signal, so you can read which repeater it is. |
| Scramble | (grey) | Voice scrambling. Not available on the European radio, and not allowed for amateurs anyway. |
| Tx Save | Off | A transmit battery saver. I prefer a predictable signal. |
| VFO Split | Off | Shows a second frequency on the display. Off keeps the display simple. |
| VOX | Off | Transmit by voice instead of PTT. Only useful with a headset. |
| Weather Alert | Off | Listens for the US weather alert tone. Not used in Europe. |

### The middle column

| Setting | My value | What it does and why |
|---|---|---|
| Auto Power Off | Off | Switches the radio off after a period without activity. Off, because I do not want it to go silent during a quiet net. Set it to a few hours if you tend to forget to switch off. |
| Batt Save | 200 ms | The receiver sleeps briefly between checks for a signal. 200 ms is a good balance: the battery lasts longer and you hardly lose the first syllable. |
| Busy Channel Lock-Out | Off | Blocks transmit when the channel is busy. Because my squelch opens on any carrier (no tone squelch), this would block transmit on noise and on digital traffic. Off. |
| Beep | Key+Scan | A beep on key presses and when the scan stops. You hear that the scan found something without looking. |
| Bell | Off | Rings when a paging tone arrives. I do not use paging. |
| Voice Compander | Off | Compresses and expands audio. Only works when both stations use it. Off. |
| Key Lock | Key | What the lock function locks: only the keypad, not the PTT. Handy in a pocket. |
| Lamp | 5 Seconds | The display light stays on for 5 seconds after a key press. Enough to read, saves battery. |
| RF SQL | Off | S-meter squelch: opens only above a set signal strength. I use the normal noise squelch. |
| Monitor/Tcall | 1750 Hz | Makes the side MONI key send a **1750 Hz tone burst** instead of opening the squelch. Some older European repeaters open on 1750 Hz instead of CTCSS. More in Part 3. |
| Scan Resume | Busy | The scan stops on a signal and continues when the signal disappears. Ideal for repeaters: you hear the whole over, then it moves on. |
| WFM | On | Enables the FM broadcast band receiver. |
| TOT | 3 min | Time-out timer. Stops transmitting after 3 minutes. Protects the repeater (and your battery) against a stuck PTT in a bag. |
| SQL Level | 2 | The noise squelch threshold. 2 is low enough for weak repeaters and high enough to stay quiet. |
| VFO Scan | Band | In VFO, the scan covers the whole band you are on. |

### ARTS, CW ID, Password and Pager

- **ARTS: Off.** ARTS checks every few seconds whether another ARTS radio is in range. Only useful with a second Yaesu, and it transmits automatically.
- **CW ID: empty, off.** Sends your callsign in Morse during ARTS. Not needed without ARTS.
- **Password: off.**
- **Pager: default, not used.** Two-tone paging between Yaesu radios.

## The four P keys

The FT-65 has four programmable keys, **P1 to P4**. Each one can recall a memory channel, a VFO setting or a Set Mode item.

| Key | Mode | Set to | Why |
|---|---|---|---|
| P1 | Channel | 1 (WLD 2m) | One press and I am on the club frequency. |
| P2 | Channel | 5 (ON0AND) | One press and I am on my local repeater. |
| P3 | Menu | SKIP | Opens the scan skip menu straight away, to take a noisy channel out of the scan. |
| P4 | Menu | DTMF SET | Opens the DTMF settings, to switch between manual and memory DTMF for EchoLink. |

<div class="fx-note" markdown="1">
**Press briefly, never hold.** A short press recalls what is stored. Holding a P key stores the current frequency under that key and overwrites your setting. With **F** first, the P keys have fixed functions: **F** then **P1** goes to the Home channel.
</div>

## VFO and Home

The **VFO** is free tuning: you dial any frequency. The **Home** channel is one fixed frequency per band that you can always jump back to.

| Item | My value | Why |
|---|---|---|
| VFO A, 2 m | 145.500, step 12.5 kHz, Auto Offset On | Starts on the 2 m calling frequency. Auto Offset sets the repeater shift by itself when you tune into the repeater part of the band. |
| VFO A, 70 cm | 433.500, step 12.5 kHz, Auto Offset On | Same idea, on the 70 cm calling frequency. |
| Home 2 m | 144.675 (WLD 2m) | The club frequency. |
| Home 70 cm | 438.9875, minus 7.6, tone 131.8 on transmit, narrow, step 12.5 kHz | ON0AND, my local repeater. |
| Home FM | 95.0 | A broadcast station. |

The factory step is **Auto**. I set **12.5 kHz** so every turn lands exactly on the Belgian channel raster. In VFO I leave the tone off: a repeater you tune by hand usually needs its own tone, and you set that when you store it as a channel.

## Programmable scan limits (PMS)

The PMS pairs **L1/U1 to L10/U10** are lower and upper limits for a band scan. In the Memory Programmer they have their own screen with the rows L1, U1, L2, U2 and so on.

<figure>
<img src="/assets/images/ft65/ft65-pms.png" alt="FT-65 Memory Programmer PMS screen with L1 U1 L2 U2 filled in" loading="lazy">
<figcaption>Two scan ranges: L1/U1 covers 2 m FM, L2/U2 covers 70 cm. Only the RX Frequency and the Step matter here.</figcaption>
</figure>

| Pair | From | To | Use |
|---|---|---|---|
| L1 / U1 | 144.500 | 145.800 | The 2 m FM part of the band, simplex and repeaters |
| L2 / U2 | 430.000 | 440.000 | The whole 70 cm band |

Why? The banks only scan what I already know. A PMS scan finds activity that is not in my memories: a new repeater, a local simplex chat, a contest station. The offset, tone and DCS values that the software fills in do nothing here, because the scan only listens.

## DTMF memories for EchoLink

EchoLink connects a repeater to other stations over the internet. Every station or repeater has a **node number**. To connect, you send that number as **DTMF tones** (the telephone tones of the keypad) through a repeater that has EchoLink.

You can type the digits by hand while holding PTT. The FT-65 also has **nine DTMF memories** of up to 16 digits, so a node number becomes one key press.

<figure>
<img src="/assets/images/ft65/ft65-dtmf.png" alt="FT-65 DTMF settings with four EchoLink node numbers" style="max-width:440px" loading="lazy">
<figcaption>The DTMF window (button DTMF in Function Setup): four EchoLink nodes, mode Auto, delay 450 ms, speed 100 ms.</figcaption>
</figure>

| Memory | Number | Node |
|---|---|---|
| 1 | 409331 | ON0WL |
| 2 | 140091 | ON0AND |
| 3 | 766633 | ON0BEL |
| 4 | 45573 | ON0AN |

| Setting | My value | Why |
|---|---|---|
| DTMF Mode | Auto | With PTT held, a key 1 to 9 sends the whole memory. In Manual, every key sends only its own digit. |
| DTMF Delay | 450 ms | Pause between pressing PTT and the first tone, so the repeater is fully open before the digits arrive. |
| DTMF Speed | 100 ms | Length of each tone. The default 50 ms is fast; some repeaters miss digits. 100 ms is safer. |

Node numbers change sometimes, and not every node is online. Check on echolink.org before you rely on one. Part 3 explains how to connect and disconnect.

## Summary of what I changed

- Function Setup: almost everything was already right. I only switched on the key beep and pointed P2 to the new ON0AND channel.
- VFO A: calling frequencies as start point, step 12.5 kHz.
- Home 70 cm: step 12.5 kHz.
- PMS: two scan ranges added.
- DTMF: four EchoLink nodes, mode Auto, speed 100 ms.

In [Part 3](/2026/11/30/ft-65-part-3-daily-use-when-and-how/) we put it all to work: which bank when, scanning, EchoLink, the 1750 Hz tone, and what to do when a repeater does not answer.

73 de ON3VZ

</div>
