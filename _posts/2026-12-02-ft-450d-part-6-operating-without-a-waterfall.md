---
layout: post
title: "Part 6/6 · Yaesu FT-450D in the Field: Operating Without a Waterfall"
tags: ['Yaesu', 'FT-450D', 'Portable', 'WWFF', 'Propagation', 'DX Cluster', 'Scanning', 'Beginners']
excerpt: "On the IC-7300 the waterfall shows where the stations are before you hear them. The FT-450D only shows a number. Part 6: how to find an open band, a free frequency and the stations, with your ears, the laptop and a few tricks, plus a complete field checklist."
topics: ['Portable & WWFF', 'HF & DX']
series: 'FT-450D'
series_part: 6
series_total: 6
description: "Operating the Yaesu FT-450D without a waterfall: finding an open band with FT8, a free frequency by ear, spotting, the DX cluster, scanning and a field checklist."
keywords: "Yaesu FT-450D, no waterfall, band conditions, FT8, spotting, DX cluster, scanning, portable, WWFF, field checklist"
---
<!-- FT450D-PART6 2026-12-02: new post. Revert by deleting this file and assets/images/ft450d/ft450d-field-flow.png -->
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

The biggest change from the IC-7300 is not a button. It is the screen. On the Icom, the waterfall tells you in one glance where the activity is, how busy the band is and where there is room. On the FT-450D you see a frequency and an S-meter. The rest you have to find out.

<div class="fx-note" markdown="1">
**In this part:** [The routine, in five steps](#the-routine-in-five-steps) · [1. Which band is open? Let FT8 tell you](#which-band-is-open-let-ft8-tell-you) · [2. Finding a free frequency, by ear](#finding-a-free-frequency-by-ear) · [3. Let others find you: spotting](#let-others-find-you-spotting) · [4. Hunting: the DX cluster as your scope](#hunting-the-dx-cluster-as-your-scope) · [5. Scanning a band segment](#scanning-a-band-segment) · [6. Digital modes: the laptop is your scope](#digital-modes-the-laptop-is-your-scope) · [The complete field checklist](#the-complete-field-checklist) · [Appendix: every setting from this series on one page](#appendix-every-setting-from-this-series-on-one-page) · [Wrapping up the series](#wrapping-up-the-series)
</div>

That sounds like a step back, and in the shack it is. In the field it matters less than you would think, because as an activator you mostly stay on **one** frequency and let the stations come to you. This last part is about the moments you do need to look around, and how to do that without a waterfall.

## The routine, in five steps

<figure>
  <img src="/assets/images/ft450d/ft450d-field-flow.png" width="900" height="300" alt="Flow diagram of a field activation in five steps: set up, check SWR, choose the band with two minutes of FT8 listening, find a free frequency, spot and call CQ; with a box listing what replaces the waterfall" loading="lazy">
  <figcaption>My routine for an activation with the FT-450D. The C.S key holds one function at a time: change it in menu PNL-C.S when you move from step to step, or pick the one you use most.</figcaption>
</figure>

## 1. Which band is open? Let FT8 tell you

The quickest band scope I know is not a scope at all. It is **WSJT-X**, listening only.

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to check the bands in ten minutes</p>

1. Start Log4OM and WSJT-X as in Part 3 (this needs the laptop). Radio in **DATA**.
2. In WSJT-X choose **40 m**. Wait **two minutes** (eight cycles of 15 seconds). Do not transmit.
3. Look at the decodes: **how many**, **how strong** (the dB column), and **from where** (the call prefixes and the map in Log4OM if you use it).
4. Repeat for **30 m**, **20 m** and **80 m**.
5. The band with the most and strongest decodes from the direction you want is your band. Switch to SSB or CW there, or simply stay on FT8.
</div>

At home, two other sources help before you even leave:

- **HamClock** shows the solar data, the gray line and band conditions at a glance.
- **PSK Reporter** (pskreporter.info) shows on a map which bands carry FT8 traffic right now, and between which regions.

## 2. Finding a free frequency, by ear

Without a waterfall you cannot see a gap. You have to listen for one.

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to find a free frequency for SSB or CW</p>

1. Set **WIDTH** to normal (2.4 kHz SSB, 500 Hz CW) and switch off DNR, so you hear what is really there.
2. Tune slowly with the **MAIN DIAL**. For a faster sweep: turn **DSP/SEL**, which jumps 1, 2.5 or 5 kHz per click (Part 1).
3. Found a quiet spot? Listen for at least **30 seconds**. A station might be listening to a weak partner you cannot hear.
4. **Ask.** CW: send `QRL?`. SSB: "Is this frequency in use? This is ON3VZ/P." Wait a few seconds. Ask twice.
5. No answer: the frequency is yours. Press **STO** (25) to keep it in the QMB, so you can always jump back with **RCL** (24).
</div>

## 3. Let others find you: spotting

As an activator, the waterfall of the other stations is your best friend. Make sure they see you.

- **Self-spot** on the WWFF spot page with your phone: call, frequency, mode, park reference.
- **CW:** the **Reverse Beacon Network** (reversebeacon.net) picks up your CQ automatically and spots it. Search for your call to see where and how strong you are heard.
- **FT8:** **PSK Reporter** shows every station that decoded you. Search for your call: the map shows where your 25 W reach.

<div class="fx-note" markdown="1">
**Tip:** check RBN or PSK Reporter after your first CQ. No spots at all usually means something is wrong in your own setup (antenna, power, frequency), not that the band is dead.
</div>

## 4. Hunting: the DX cluster as your scope

When you are the one looking for stations (a park, a DX station, a special event), the **DX cluster** is the closest thing to a waterfall. It is a list of stations that others have heard, with their frequency.

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to use the cluster in Log4OM</p>

1. You need internet on the laptop: a phone hotspot is enough.
2. Open the cluster window in Log4OM and connect to a cluster server.
3. Filter on your bands and modes, so the list stays readable.
4. **Double click** a spot. Because of the CAT link from Part 2, the FT-450D jumps to that frequency and mode.
5. Listen. If you hear the station, call.
</div>

This is where the work of Part 2 pays off: no typing frequencies, just a double click.

## 5. Scanning a band segment

The FT-450D can scan, and with **PMS** (Programmable Memory Scan) it scans only between two limits that you set. It is slower than a glance at a waterfall, but it does the searching while you listen.

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to scan the SSB part of 20 m (example)</p>

1. **Set the knob to squelch:** menu `SQL/RFG` = **SQL**. The scanner stops on signals that open the squelch. You lose the RF gain knob while it is set this way.
2. **Store the lower limit:** tune to the start of the segment, press **[F]** then **V/M**, turn **DSP/SEL** to channel **P1L**, press **V/M**.
3. **Store the upper limit:** tune to the end of the segment, **[F]** then **V/M**, turn **DSP/SEL** to **P1U**, press **V/M**.
4. Press **[F]** then **SCAN/PMS** (27), turn **DSP/SEL** to **PMS-1**, press **SCAN/PMS**.
5. Turn **SQL** (20) until the noise just disappears.
6. Press **SCAN/PMS** to start. In SSB and CW the scanner slows down over a signal, so you can press **SCAN/PMS** or the PTT to stop.
7. Afterwards: menu `SQL/RFG` back to **RF GAIN** if you prefer the knob that way.
</div>

<div class="fx-note" markdown="1">
**PMS also protects your licence.** Within PMS limits, manual tuning is limited to the segment as well. Set P1L and P1U to the edges of a band segment your licence allows, and you cannot tune out of it by accident.
</div>

## 6. Digital modes: the laptop is your scope

For FT8 nothing changes compared to the IC-7300: the **WSJT-X waterfall** shows the whole 3 kHz, and you choose a free spot in it with a click. Make sure WIDTH is on 3.0 kHz in DATA mode (Part 3), or the top of the waterfall stays dark.

## The complete field checklist

**At home**

- [ ] Battery charged.
- [ ] Laptop clock synced (Windows, Date & time, **Sync now**).
- [ ] WSJT-X **My Grid** set to the locator of the park.
- [ ] CW texts in `BCN TXT` up to date with the park reference.
- [ ] Cables: power cable with fuse, coax, SCU-17 with USB, RS-232C and mini-DIN cable, headphones, microphone, paddle.

**On site, for every activation**

- [ ] Antenna up. On the Band Hopper: links on both legs in the same position.
- [ ] Radio on. Check `RFPOWER` = **25**.
- [ ] Hold **C.S** (VCC): battery voltage OK.
- [ ] **METER** on SWR, short carrier: SWR OK. If needed, **hold TUNE**.

**On site, logging with the laptop**

- [ ] SCU-17 connected: USB to the laptop, CAT and DATA to the radio.
- [ ] Radio on first, then Log4OM with the **Log4OM FT-450D** shortcut, then WSJT-X in configuration **ON3VZ-P FT-450D**.
- [ ] Log4OM shows the frequency of the radio.
- [ ] Two minutes of FT8 listening per band. Choose the band.

**On site, logging with the iPad (SSB and CW)**

- [ ] PoLo activation created: ON3VZ/P, park reference, **25 W**, no "QRP" in the comment.
- [ ] Choose the band by ear or from the spots (no FT8 check without the laptop).
- [ ] Every frequency change: update it in PoLo. **[F]** then **C.S** speaks the frequency.

**On site, then**

- [ ] Free frequency: listen, ask, **STO** to remember it.
- [ ] Self-spot. Call CQ.

**During**

- [ ] Every half hour: **C.S** (VCC) for the battery voltage. Below about 12.4 V you are at the lower edge of the FT-450D's supply range: time to stop or lower the power.
- [ ] Keep the ventilation slots free.

**Afterwards**

- [ ] Laptop: close WSJT-X, then Log4OM, then switch off the radio.
- [ ] iPad: export the PoLo activation as ADIF and import it in Log4OM with the **Log4OM FT-450D** shortcut.
- [ ] Before uploading: configuration FT-450D, station callsign ON3VZ/P, LoTW Station ID of this location, power 25 W.

## Appendix: every setting from this series on one page

Print this page or keep it on the iPad. It is the short version of the whole series.

### FT-450D menu (hold [F], turn DSP/SEL, press DSP/SEL, turn, press DSP/SEL, hold [F])

<div class="fx-table" markdown="1">

| Menu item | My value | Factory default | Part |
|---|---|---|---|
| `RFPOWER` | **25** | 100 | 1 |
| `EXT MNU` | ON | ON | 1 |
| `MY BAND` | 80, 40, 30, 20 m ON, rest OFF | all ON | 1 |
| `MY MODE` | AM and FM OFF | all ON | 1 |
| `PNL-C.S` | **VCC** (or PLAY1 for CW activations) | VCC | 1, 5 |
| `LOCKMOD` | FREQ | FREQ | 1 |
| `KEYHOLD` | 1.0 | 1.0 | 1 |
| `TOT` | 10 min | OFF | 1 |
| `APO` | 2 h | OFF | 1 |
| `PEAKHLD` | ON | ON | 1 |
| `CATRATE` | **38400** | 4800 | 2 |
| `CAT RTS` | **DISABLE** | ENABLE | 2 |
| `CAT TOT` | 10 | 10 | 2 |
| `D TYPE` | **USER-U** | RTTY | 3 |
| `DIG VOX` | OFF | OFF | 3 |
| `D DISP` | 0 | 0 | 3 |
| `SELDIAL` | RFPOWER (optional) | 100KHZ | 5 |
| `BCN TXT` | text 1 CQ, text 2 TU 73, text 3 park reference | empty | 5 |
| `BCN TIM` | **OFF** | OFF | 5 |
| `CWPADDL` | KEY (MIC only without paddle) | KEY | 5 |
| `SQL/RFG` | RF GAIN (SQL only for scanning) | RF GAIN | 1, 6 |

</div>

### Radio before every FT8 session

| Control | Setting |
|---|---|
| MODE | **DATA** |
| WIDTH (DSP, then DSP/SEL) | **3.0 kHz** |
| CONTOUR, NOTCH, DNR | off |
| NB | off |
| SHIFT | 12 o'clock |
| AGC | AUTO |

### SCU-17

| Item | Setting |
|---|---|
| Driver | Yaesu "SCU-17 USB Driver (Virtual COM Port Driver)", installed **before** connecting |
| Enhanced COM port | CAT, used by OmniRig |
| Standard COM port | PTT (RTS), used by WSJT-X |
| RX LEVEL | about 30 dB on the WSJT-X bar |
| TX LEVEL | 25 W with low ALC, position marked with pencil |

### OmniRig, Rig 1

| Field | Value |
|---|---|
| Rig type | FT-450 |
| Port | Enhanced COM port |
| Baud rate | 38400 |
| Data bits / Parity / Stop bits | 8 / None / 2 |
| RTS / DTR | High / High |
| Poll int. / Timeout | 500 / 4000 ms |

### Log4OM, configuration "ON3VZ/P FT-450D"

| Item | Setting |
|---|---|
| Created as | clone of the ON3VZ/P configuration |
| Radio and power | FT-450D, 25 W |
| QSL message and comment | no "5W QRP" |
| CAT engine | OmniRig, Rig 1 |
| UDP Inbound | JT_MESSAGE, port 2237, WSJT DIRECT |
| Started with | the **Log4OM FT-450D** desktop shortcut |

### WSJT-X, configuration "ON3VZ-P FT-450D"

| Tab | Field | Value |
|---|---|---|
| General | My Call / My Grid | ON3VZ/P / locator of the park |
| Radio | Rig | OmniRig Rig 1 |
| Radio | PTT Method / Port | RTS / Standard COM port |
| Radio | Mode / Split | Data/Pkt / Fake It |
| Audio | Input / Output | USB Audio CODEC (Mono) |
| Reporting | UDP Server / port | 127.0.0.1 / 2237, three boxes ticked |

### PoLo on the iPad (SSB and CW)

| Item | Setting |
|---|---|
| Callsign | ON3VZ/P |
| Power | **25 W** |
| Comment | no "QRP" |
| Import | in Log4OM with the FT-450D shortcut, check call, LoTW Station ID and power |

## Wrapping up the series

Six parts later, the FT-450D has gone from "where is the noise reduction?" to a radio with a clear routine. It is not an IC-7300 and does not try to be. It has fewer screens and more buttons with two jobs, but once the C.S key, the DSP knob and the laptop are set up the way you work, it gets out of the way.

If you came here with an Icom in your head and a Yaesu on your table: I hope this saves you the evening it cost me.

73 de ON3VZ

</div>
