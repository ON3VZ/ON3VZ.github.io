---
layout: post
title: "Part 5/6 · Yaesu FT-450D in the Field: What the Yaesu Does That the Icom Does Not"
tags: ['Yaesu', 'FT-450D', 'Tips', 'CW', 'Memories', 'Portable', 'WWFF', 'Beginners']
excerpt: "No touch screen and no waterfall, but the FT-450D has a few tricks the IC-7300 does not: a programmable key with 52 functions, a CONTOUR filter, CW memories hidden in the beacon menu, a radio that speaks its frequency, a built-in CW trainer and more. Part 5: the tips that make it a pleasant field radio."
topics: ['Station & Equipment', 'Portable & WWFF']
series: 'FT-450D'
series_part: 5
series_total: 6
description: "What the Yaesu FT-450D does that the IC-7300 does not: the C.S key, the CONTOUR filter, CW memories in the beacon menu, a talking radio and a CW trainer."
keywords: "Yaesu FT-450D, C.S key, CONTOUR filter, CW memories, beacon, CW trainer, voice announce, tips, portable, WWFF"
---
<!-- FT450D-PART5 2026-12-02: new post. Revert by deleting this file -->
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

Part 4 was about what I miss from the IC-7300. This part is the other side: things the FT-450D does that the Icom cannot, or does in a way that suits the field better. Some are in the manual but easy to overlook; some only make sense once you sit on a camping chair with a battery at your feet.

<div class="fx-note" markdown="1">
**In this part:** [1. The C.S key: your own button with 52 choices](#the-cs-key-your-own-button-with-52-choices) · [2. The DSP/SEL press: power or keyer speed in one move](#the-dspsel-press-power-or-keyer-speed-in-one-move) · [3. CW memories, hidden in the beacon menu](#cw-memories-hidden-in-the-beacon-menu) · [4. CW without a paddle: the microphone becomes a key](#cw-without-a-paddle-the-microphone-becomes-a-key) · [5. The CONTOUR filter](#the-contour-filter) · [6. A radio that talks](#a-radio-that-talks) · [7. Memories that remember the DSP](#memories-that-remember-the-dsp) · [8. QMB and Home: two one-press memories](#qmb-and-home-two-one-press-memories) · [9. My Bands and My Modes](#my-bands-and-my-modes) · [10. The block diagram on the display](#the-block-diagram-on-the-display) · [11. LOCK, the way you want it](#lock-the-way-you-want-it) · [12. A CW trainer inside the radio](#a-cw-trainer-inside-the-radio) · [13. Smaller things worth knowing](#smaller-things-worth-knowing) · [Next](#next)
</div>

The numbers in brackets refer to the [front panel map in Part 1](/2026/12/02/ft-450d-part-1-front-panel-menu-first-settings/#the-front-panel-at-a-glance).

## 1. The C.S key: your own button with 52 choices

The **C.S** key (22) top right does whatever you tell it to. Menu **`PNL-C.S`** offers 52 functions. This is the most useful key on the radio once you set it up for the way you operate.

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to assign a function to C.S</p>

1. **Hold [F]**, turn **DSP/SEL** to `PNL-C.S`, **press DSP/SEL**.
2. Turn **DSP/SEL** to the function you want.
3. **Press DSP/SEL**, then **hold [F]** to save.
</div>

The ones I find most useful in the field:

| Setting | What C.S then does | When |
|---|---|---|
| **VCC** | Shows the supply voltage while you hold it | On battery, always. This is the factory setting. |
| **PLAY1** | Sends CW message 1 (see tip 3) | CW activation: one press for a CQ. |
| **MONI** | Monitor on or off | Checking your own SSB audio, with headphones. |
| **QSPL** | Quick split | Working a pile-up or a DX station listening up. |
| **TXW** | Listen on your TX frequency while held | In split: is the frequency where I will call free? |
| **SWR** | Sends a 10 W carrier in CW while held, to read the SWR | Checking the antenna after setting up, without starting the tuner. |
| **VOICE2** | Speaks frequency, mode **and S-meter** | Operating in the dark, or with the radio in a bag. |
| **SQLOFF** | Opens the squelch while held | When the knob is set to squelch for scanning (Part 6). |

<div class="fx-note" markdown="1">
**There is more.** The three keys on the supplied **MH-31 microphone** (UP, DWN, FST) can also get one of those 52 functions each, through menus `P M-UP`, `P M-DWN` and `P M-FST`. Example: FST on the microphone as MONI, so you can check your audio without reaching for the radio.
</div>

## 2. The DSP/SEL press: power or keyer speed in one move

By default, a **press** of DSP/SEL makes the knob jump 100 kHz. Menu **`SELDIAL`** changes that press into something more useful:

| `SELDIAL` | A press of DSP/SEL then gives |
|---|---|
| 100KHZ | 100 kHz steps (default) |
| 1MHZ | 1 MHz steps |
| **RFPOWER** | direct power setting: turn DSP/SEL, press again to confirm |
| **CWSPEED** | direct keyer speed |
| CWSTONE | direct sidetone level |
| MICGAIN | direct microphone gain |

For a portable station on a battery, **RFPOWER** is the one: drop to 10 W when the battery gets low, back to 25 W when you need it, without entering the menu.

<div class="fx-note" markdown="1">
**Careful:** with `SELDIAL` on RFPOWER you can also turn the power **up**, past 25 W. Always check the value before you confirm.
</div>

## 3. CW memories, hidden in the beacon menu

The IC-7300 has eight keyer memories. The FT-450D has none under that name, but its **beacon** feature stores **three CW texts**. With the beacon interval switched off, those three texts become a simple memory keyer.

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to store a CW text (example: CQ WWFF)</p>

1. **Hold [F]**, turn **DSP/SEL** to `BCN TXT`, **press DSP/SEL**.
2. Turn the **MAIN DIAL** to choose text **1** (the display shows `1:1----`).
3. Turn **DSP/SEL** one click clockwise to start typing.
4. Turn the **MAIN DIAL** to choose the first character, for example `C`.
5. Turn **DSP/SEL** one click clockwise to go to the next position.
6. Repeat 4 and 5 for every character: `CQ WWFF DE ON3VZ/P ON3VZ/P K`. Available: A to Z, 0 to 9, `/`, space and a few signs.
7. **Hold [F]** to save.
</div>

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to send it with one press</p>

1. Menu **`BCN TIM`**: **OFF**. Otherwise the radio repeats the text every few seconds, like a real beacon.
2. Menu **`PNL-C.S`**: **PLAY1**.
3. Switch to **CW** mode.
4. Press **C.S**: the radio sends text 1 once. Press C.S again during sending to stop.
</div>

Texts 2 and 3 work the same way (`2:2----`, `3:3----` in `BCN TXT`, and PLAY2, PLAY3 on C.S or on a microphone key). A practical set for an activation: text 1 = CQ, text 2 = "TU 73 QRZ", text 3 = your reference, for example the WWFF park number.

## 4. CW without a paddle: the microphone becomes a key

Forgot the paddle? Menu **`CWPADDL`** = **MIC** turns the **UP** and **DWN** keys of the MH-31 microphone into a paddle, with the internal keyer switched on (KEYER, 14). Not comfortable for a whole activation, but it saves the day. Set it back to **KEY** afterwards.

And menu **`CW AUTO`** = **ON** lets you send CW with the key while the radio is in SSB mode. Handy when an SSB contact turns into "can we try CW?".

## 5. The CONTOUR filter

The IC-7300 has nothing quite like it. CONTOUR does not cut the passband narrower; it pushes **down** (null) or **up** (peak) one part **inside** it.

- **Null:** a boomy voice, or a band of noise in the middle of the passband: place the null on it, and the rest of the signal stays untouched.
- **Peak:** a weak CW signal: place the peak on the note, and it stands out from the noise.

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to use CONTOUR</p>

1. Press **DSP** until the **>** stands at CONTOUR.
2. Press **DSP/SEL**: CONTOUR on.
3. **Hold DSP/SEL** for one second to switch between **null** and **peak**.
4. Turn **DSP/SEL** to move it through the passband until it sounds best.
5. Press **DSP/SEL** again: CONTOUR off.
</div>

The manual's own advice, and it works: first WIDTH and SHIFT to remove what is next to the signal, then CONTOUR to clean what is inside.

## 6. A radio that talks

**[F]** then **C.S** speaks the frequency and mode out loud. With `PNL-C.S` on **VOICE2**, one press of C.S also speaks the **S-meter**. In the field at night, with a head torch that keeps dazzling you on the display, this is surprisingly handy.

## 7. Memories that remember the DSP

The 500 memories store not just frequency and mode but also **IPO, ATT, CONTOUR, DNR (with its algorithm) and NOTCH**. A memory for "40 m in the evening" can hold IPO on and DNR algorithm 3 at the same time.

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to store and name a memory</p>

1. Set the frequency, mode and DSP the way you want them, in VFO mode.
2. Press **[F]**, then **V/M** (23). The memory number blinks.
3. Turn **DSP/SEL** to a free channel number.
4. Press **V/M**. A beep confirms.
5. To give it a name: recall the channel (**V/M**, turn **DSP/SEL**), **hold [F]**, go to menu `MEM TAG`, **press DSP/SEL**, press **[F]**, then use **MAIN DIAL** for the letter and **DSP/SEL** for the next position. Up to 7 characters, for example `WWFF40`. **Press DSP/SEL**, **hold [F]**.
</div>

With menu **`MEM GRP`** = ON, the 500 memories are split into 10 groups of 50. One idea: group 1 for WWFF frequencies, group 2 for FT8, group 3 for nets.

## 8. QMB and Home: two one-press memories

- **QMB (Quick Memory Bank):** **STO** (25) stores what you are on now, **RCL** (24) brings you back. Perfect for "remember this spot while I look around".
- **Home:** **[F]** then **RCL** jumps to a favourite frequency. There is one for HF and one for 6 m. Change it: set the frequency, **[F]** then **V/M**, then press **RCL**.

## 9. My Bands and My Modes

Covered in Part 1, but worth repeating as a field tip: with only the bands of your antennas and only the modes you use in the loop, every BAND and MODE press lands somewhere useful.

## 10. The block diagram on the display

Display area C draws the receiver path: antenna, ATT, IPO, roofing filter, NB, AGC. When something sounds wrong, one look tells you whether the preamp is off, the attenuator on or the AGC set strangely. No menu needed.

## 11. LOCK, the way you want it

Menu **`LOCKMOD`**:

| Setting | LOCK blocks |
|---|---|
| FREQ | the frequency, the DSP buttons stay free |
| PANEL | all front panel keys and knobs |
| ALL | everything, including the microphone keys |

In a backpack or on a picnic table with children around, **PANEL** or **ALL** keeps the radio exactly where you left it.

## 12. A CW trainer inside the radio

Menu **`CWTRAIN`** sends random five-character groups through the speaker, without transmitting. Choose N (numbers), A (letters) or M (mixed), press **[F]** to start a group, and the answer appears on the display. Speed via `CWSPEED`, volume via `CWSTONE`. Ideal while waiting for the band to open.

## 13. Smaller things worth knowing

| Feature | What it does |
|---|---|
| Menu **`APO`** | Switches the radio off after 1 to 12 hours without use. Saves the battery when you forget. |
| Menu **`TOT`** | Stops a stuck PTT after 1 to 20 minutes. |
| **[F]** then **METER** | Display dimmer, for night operating. |
| Menu **`KEYHOLD`** | How long a "hold" lasts: 0.5 to 2 seconds. |
| Menu **`CLK SFT`** | Shifts the processor clock. Use it if you hear a steady internal whistle (a birdie) on a frequency you need. |
| Menu **`CLAR`** = SEL | Puts the clarifier on the DSP/SEL knob instead of the MAIN DIAL. |
| Menu **`PEAKHLD`** | Holds the S-meter peak briefly, easier to read on fading signals. |
| **Digital voice recorder** | With `PNL-C.S` on P/B: hold C.S to record up to 20 seconds of receive audio, tap C.S to play it back. Useful to replay a callsign you did not catch. |

## Next

In **[Part 6](/2026/12/02/ft-450d-part-6-operating-without-a-waterfall/)**: living without a waterfall. How to find stations, check where a band is open, and run an activation smoothly with a radio that only shows a number.

73 de ON3VZ

</div>
