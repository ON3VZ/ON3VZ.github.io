---
layout: post
title: "Part 1/6 · Yaesu FT-450D in the Field: Front Panel, Menu and the First Settings"
tags: ['Yaesu', 'FT-450D', 'HF', 'Portable', 'WWFF', 'Transceiver', 'Menu', 'Beginners']
excerpt: "The IC-7300 MK II stays in the shack. For portable HF I now use a Yaesu FT-450D with a SCU-17 interface. No waterfall, a different way of thinking and a menu with 62 items. Part 1: every button on the front panel, how the menu works, and the first settings to change."
topics: ['Station & Equipment', 'Portable & WWFF']
series: 'FT-450D'
series_part: 1
series_total: 6
description: "Yaesu FT-450D for portable HF part 1: every front panel button, how the 62 item menu works, tuning and VFOs, the internal tuner and the first settings."
keywords: "Yaesu FT-450D, portable HF, front panel, menu settings, VFO, antenna tuner, WWFF, transceiver, beginners"
---
<!-- FT450D-PART1 2026-12-02: new post. Revert by deleting this file and assets/images/ft450d/ -->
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

My home station is an Icom IC-7300 MK II, and it stays in the shack. For portable HF, on WWFF activations and on holiday, I now use a second radio: a **Yaesu FT-450D**, connected to the computer with a **Yaesu SCU-17** USB interface.

<div class="fx-note" markdown="1">
**In this part:** [The plan for this series](#the-plan-for-this-series) · [The front panel at a glance](#the-front-panel-at-a-glance) · [Three ideas that make the FT-450D click](#three-ideas-that-make-the-ft-450d-click) · [How the menu works](#how-the-menu-works) · [The first settings I changed](#the-first-settings-i-changed) · [Tuning: dial, steps and VFOs](#tuning-dial-steps-and-vfos) · [The internal antenna tuner](#the-internal-antenna-tuner) · [Am I really transmitting?](#am-i-really-transmitting-power-swr-and-your-signal) · [Power from a battery](#power-from-a-battery) · [Three resets, and which one to use](#three-resets-and-which-one-to-use) · [Next](#next)
</div>

The FT-450D is a compact HF and 6 m transceiver with an IF DSP and a built-in automatic antenna tuner. It is also a very different radio from the Icom. There is no spectrum scope and no waterfall, no touch screen, and many buttons do two or three things. Coming from the IC-7300, that takes some getting used to.

This series is my notebook from that switch. It is not a replacement for the manual. It is what a beginner coming from an Icom needs to know to get on the air in the field, quickly and with confidence.

<div class="fx-note" markdown="1">
I am a Belgian Class C radio amateur living in Hoboken, Antwerp, limited to 25 W on HF. The radio is the Yaesu FT-450D. Key sequences in this series were checked against the **FT-450D Operation Manual** and the **FT-450D CAT Operation Reference Book**.
</div>

## The plan for this series

- **Part 1 (this post):** the front panel, how the menu works, and the first settings.
- **[Part 2](/2026/12/02/ft-450d-part-2-logging-log4om-scu-17-polo/):** logging: Log4OM on the laptop through the SCU-17, or PoLo on the iPad.
- **[Part 3](/2026/12/02/ft-450d-part-3-ft8-wsjt-x-scu-17/):** FT8 and other digital modes with WSJT-X.
- **[Part 4](/2026/12/02/ft-450d-part-4-from-ic-7300-where-is-everything/):** from IC-7300 to FT-450D, where to find notch, noise reduction, filters, compression, RF gain and the rest.
- **[Part 5](/2026/12/02/ft-450d-part-5-what-the-yaesu-does-that-the-icom-does-not/):** what the Yaesu has that the Icom does not, with tips and tricks.
- **[Part 6](/2026/12/02/ft-450d-part-6-operating-without-a-waterfall/):** operating without a waterfall in the field, a complete field checklist, and every setting on one page.

## The front panel at a glance

<figure>
  <img src="/assets/images/ft450d/ft450d-front-panel-map.jpg" width="1150" height="546" alt="Front panel of the Yaesu FT-450D with numbered markers on every button and knob, and lettered markers on the display areas" loading="lazy">
  <figcaption>Every control on the front panel, numbered. The letters mark the four areas of the display. Photo: Yaesu.</figcaption>
</figure>

The table below follows the numbers. The column **Short press** is what happens when you tap the button. **[F] then** means: tap [F] first, then this button. **Hold** means: keep the button pressed for one second.

<div class="fx-table" markdown="1">

| # | Control | Short press | [F] then, or Hold |
|---|---|---|---|
| 1 | ON/OFF | | Hold: power on or off |
| 2 | DSP | Steps through the DSP functions: CONTOUR, NOTCH, DNR, WIDTH | |
| 3 | IPO/ATT | Steps through preamp and 20 dB attenuator combinations | |
| 4 | NB | Noise blanker on or off | |
| 5 | AGC | AGC speed | Hold: AGC off |
| 6 | BAND down / up | Next or previous band | [F] then: also bands you hid with My Bands |
| 7 | TUNE | Internal antenna tuner on or off | Hold (about 2 s): start a tuning cycle |
| 8 | F | Activates the second function of the six keys top right (22 to 27) and of METER | Hold: open the menu |
| 9 | METER/DIM | Transmit meter: PO, ALC, SWR | [F] then: display dimmer |
| 10 | SHIFT | Moves the IF passband up or down | |
| 11 | DSP/SEL | Turn: frequency in big steps, or the value of a DSP function or menu item. Press: 100 kHz steps, or switch a DSP function on or off | |
| 12 | MODE down / up | Operating mode | [F] then: also modes you hid with My Modes |
| 13 | A=B | Copies VFO-A to VFO-B | |
| 14 | KEYER | Internal CW keyer on or off | |
| 15 | CLAR | Clarifier (receive offset) on or off | Hold: clear the offset |
| 16 | FAST | Tuning ten times faster | |
| 17 | MAIN DIAL | Frequency (SSB, CW, DATA) or clarifier offset | |
| 18 | A/B | Swap between VFO-A and VFO-B | |
| 19 | LOCK | Lock the dial (and buttons, depending on menu LOCKMOD) | |
| 20 | SQL/RF GAIN | RF gain by default; squelch if you change menu SQL/RFG | |
| 21 | AF GAIN | Volume | |
| 22 | C.S / VOICE | Custom switch: any one of 52 functions (menu PNL-C.S) | [F] then: speaks the frequency and mode |
| 23 | V/M / MW | VFO or memory | [F] then: write VFO to memory |
| 24 | RCL / HOME | Recall the Quick Memory Bank | [F] then: Home channel |
| 25 | STO / VOX | Store in the Quick Memory Bank | [F] then: VOX on or off |
| 26 | SPLIT / STEP | Split operation | [F] then: step size of the DSP/SEL knob |
| 27 | SCAN / PMS | Scan up | [F] then: programmable memory scan |
| 28 | PHONES | 3.5 mm headphones, mutes the speaker | |
| 29 | KEY | 3.5 mm straight key or paddle | |
| 30 | MIC | 8-pin microphone jack | |

</div>

And the display:

- **A, the meter.** S-meter on receive. On transmit it shows PO, ALC or SWR, selected with METER (9).
- **B, the DSP graphic.** Shows which DSP function is active and its setting. A small **>** marks the function that the DSP/SEL knob (11) is controlling.
- **C, the block diagram.** A tiny drawing of the receiver front end: antenna, ATT, IPO, roofing filter, NB and AGC. One look tells you how the receiver is set up.
- **D, the frequency and VFO.** Plus indicators such as SPLIT, CLAR, LOCK and FAST.

## Three ideas that make the FT-450D click

Once these three things made sense to me, the rest of the radio followed.

### 1. The [F] key is a shift key

Like the Shift key on a keyboard. The six keys top right (22 to 27) and METER (9) each have a small second label above them. Tap **[F]**, then tap the key, and you get that second function. If you hold [F] for one second, you enter the menu.

### 2. The DSP/SEL knob changes its job

The knob next to SHIFT is the busiest control on the radio. Depending on the situation it tunes in big steps, sets a DSP function, picks a memory channel or browses the menu.

<div class="fx-note" markdown="1">
**The classic beginner trap:** you turn DSP/SEL to change frequency and nothing happens, or the noise reduction changes instead. That means a DSP function is still selected. Look for the **>** in the DSP graphic (B). Press **DSP** (2) a few times until the **>** disappears. Now the knob tunes again.
</div>

### 3. Short press and long press are different buttons

Many keys do one thing when tapped and another when held for one second (TUNE, AGC, CLAR, F, ON/OFF). If a long press feels too slow or too fast, menu **KEYHOLD** sets it to 0.5, 1.0, 1.5 or 2.0 seconds.

## How the menu works

The FT-450D has 62 menu items, from EXT MNU to VOXGAIN, in alphabetical order. They are all reached the same way.

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to change a menu item</p>

1. **Hold [F]** for one second. The MENU icon appears.
2. **Turn DSP/SEL** until the display shows the item you want, for example `RFPOWER`.
3. **Press DSP/SEL.** The value starts to blink: you can now change it.
4. **Turn DSP/SEL** to the new value.
5. **Press DSP/SEL** to confirm. The value stops blinking.
6. **Hold [F]** for one second to save and leave the menu.

Made a mistake? While the value blinks, press **RCL/HOME** (24) to put that one item back to the factory default.
</div>

<div class="fx-note" markdown="1">
**MENU still lit, or blinking?** Then you are still in the menu, and the knobs change menu items instead of the radio. **Hold [F]** for one second until MENU goes out and **VFO-A** is back. And remember: a new value only counts after **Press DSP/SEL** (step 5) **and** **Hold [F]** (step 6). Skip one of them and the old value stays.
</div>

<div class="fx-note" markdown="1">
If you only see a short menu, menu item **EXT MNU** is set to OFF. With OFF the radio shows only the 16 most used items. Set it to **ON** to see all 62.
</div>

## The first settings I changed

These are the first settings to change, before taking the radio outside. All of them use the procedure above.

<div class="fx-table" markdown="1">

| Menu item | Factory default | My setting | Why |
|---|---|---|---|
| `RFPOWER` | 100 | **25** | Class C limit on HF. Set this before anything else. |
| `EXT MNU` | ON | ON | All 62 items visible. |
| `MY BAND` | all ON | **80, 40, 30, 20 m ON** | Only the bands my portable antennas cover. See below. |
| `MY MODE` | all ON | **AM and FM OFF** | I only work SSB, CW and FT8 (DATA). Fewer button presses in the field. |
| `PNL-C.S` | VCC | **VCC** | Shows the supply voltage while you hold C.S. On a battery, that is exactly what you want. |
| `LOCKMOD` | FREQ | FREQ | LOCK freezes the frequency but leaves the DSP buttons free. |
| `KEYHOLD` | 1.0 | 1.0 | Default is fine. |
| `TOT` | OFF | **10 min** | A stuck PTT in the field will not transmit forever. |
| `APO` | OFF | **2 h** | The radio switches itself off if I forget it, saving the battery. |
| `PEAKHLD` | ON | ON | S-meter peaks are easier to read. |

</div>

<div class="fx-note" markdown="1">
**Check your own licence.** The bands in My Bands above match my portable antennas, not a rule. Choose the bands that your licence class and your antennas allow.
</div>

### Power: 25 W, and how to check it

RFPOWER sets the power from 5 to 100 W. After setting it to 25, check it once with the meter on **PO** (see [Am I really transmitting?](#am-i-really-transmitting-power-swr-and-your-signal) below). Repeat after a menu reset, because a reset puts RFPOWER back to 100.

### My Bands and My Modes

These two items shorten the BAND and MODE loops, so you do not click through 160 m, 17 m and AM every time.

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to hide a band with My Bands</p>

1. **Hold [F]**, turn DSP/SEL to `MY BAND`, **press DSP/SEL**.
2. Press **BAND down / up** (6) until the band you want to hide is shown.
3. **Turn DSP/SEL** to `OFF` and **press DSP/SEL**.
4. Repeat steps 2 and 3 for every band to hide.
5. **Hold [F]** to save and leave.

GEN (general coverage) and the band you are on cannot be hidden. To reach a hidden band anyway: tap **[F]**, then BAND. **My Modes** works the same way with menu item `MY MODE` and the MODE buttons (12).
</div>

## Tuning: dial, steps and VFOs

- **MAIN DIAL (17)** tunes in 10 Hz steps in SSB, CW and DATA by default (menu `DIALSTP`: 1, 10 or 20 Hz). In AM and FM the dial does nothing by default; menu `A&FDIAL` changes that.
- **FAST (16)** makes the dial ten times faster. The FAST icon shows when it is on.
- **DSP/SEL (11)** turned tunes in 1, 2.5 or 5 kHz steps in SSB, CW and DATA. Pressed, it jumps 100 kHz per click. Change the step with **[F]** then **SPLIT/STEP** (26).
- **A/B (18)** swaps between the two VFOs, **A=B (13)** copies A into B. Useful before working split.
- **CLAR (15)** shifts only the receive frequency, up to ±9.99 kHz, for a station that is slightly off frequency. Hold CLAR to clear the offset.

## The internal antenna tuner

In the field I use a linked dipole and a monoband dipole. Both are resonant, so the tuner mostly smooths out a slightly off SWR at the band edges.

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to tune</p>

1. Listen first: make sure the frequency is free.
2. **Hold TUNE** (7) for about two seconds. The radio transmits a short carrier and the tuner searches for a match.
3. When it is done, the tuner icon stays on and the setting is stored for that 10 kHz window.
4. **Tap TUNE** to switch the tuner off (bypass) when the antenna is resonant anyway.
</div>

What the manual says about tuner memory:

| SWR after tuning | What the tuner does |
|---|---|
| Below 2:1 | Stores the setting for that 10 kHz window |
| Between 2:1 and 3:1 | Works, but does not store it: next time it tunes again |
| Above 3:1 | Refuses to store. Fix the antenna first |

An SWR above 3:1 on a resonant wire in the field almost always means something mechanical: a link not closed on one leg, a bad connector, or a wire touching the mast.

## Am I really transmitting? Power, SWR and your signal

On my first evening with the FT-450D I had the feeling that nothing was going out. The radio was fine; I was reading the meter wrong. These checks take five minutes and remove all doubt.

### The meter: one bar, three scales

The meter (A) is one bar with several rows of numbers:

| When | What the bar shows | Read it on |
|---|---|---|
| Receiving | S-meter | the top row: 1, 3, 5, 7, 9, +20, +40, +60 |
| Transmitting, **PO** selected | output power | the bright numbers in the bottom row: **10**, **50**, **100W** |
| Transmitting, **SWR** selected | standing wave ratio | the bottom row: **1.5**, **2**, **3** |
| Transmitting, **ALC** selected | how hard the audio drives the transmitter | low is good |

<div class="fx-note" markdown="1">
**25 W looks small.** The PO scale runs to 100 W and is not linear. At 25 W the bar stops **between the 10 and 50 marks**, roughly where S5 to S7 sit on the top row. That is correct, not a fault.
</div>

### Check the power (PO)

The meter selection (PO, ALC, SWR) is changed **while transmitting**: each press of **METER** (9) goes PO, ALC, SWR, PO. The radio remembers your choice. Do not press [F] first: [F] then METER is the display dimmer.

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to check your output power</p>

1. Choose a free frequency in the CW part of the band, for example **7.020 to 7.035 MHz**. Listen first, then send `QRL?`.
2. Press **MODE** until **CW** shows. Switch **KEYER** (14) **off**: the paddle now works as a straight key on the left lever only, which gives a steady carrier. **BK-IN** must be lit (**[F]** then **STO/VOX**), otherwise the key does not switch the radio to transmit.
3. Press the **left paddle lever** and keep it pressed. **TX** lights up.
4. While transmitting, press **METER** (9) until **PO** is lit bright on the left of the meter.
5. Read the bar on the bright bottom numbers: at 25 W it stops between **10** and **50**.
6. Release the lever. Switch **KEYER** on again for normal CW.
</div>

<div class="fx-note" markdown="1">
**In SSB the bar only moves when you speak.** Silence is 0 W, that is how SSB works. Whistle or say a long "aaaa" to see the power.
</div>

### Check the SWR

Two ways. The C.S key is the easiest, the METER way uses your real power.

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to check SWR with the C.S key</p>

1. Once: menu `PNL-C.S` = **SWR** (hold [F], turn DSP/SEL to `PNL-C.S`, press DSP/SEL, turn to SWR, press DSP/SEL, hold [F]).
2. Choose a free frequency. Listen first.
3. **Tap TUNE** (7) so that **TUNER** goes out: now you measure the antenna itself.
4. **Hold C.S** (22) for two or three seconds. The radio sends a 10 W carrier in CW.
5. Read the bar on **1.5, 2, 3**. Release C.S.
6. Afterwards, set `PNL-C.S` back to **VCC** if you want the battery voltage on that key.
</div>

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to check SWR with the METER key</p>

1. Transmit a carrier: CW with the left paddle lever pressed (KEYER off), or SSB with a long "aaaa".
2. While transmitting, press **METER** until **SWR** is lit bright.
3. Read the bar on **1.5, 2, 3**.
</div>

| SWR | Meaning | What to do |
|---|---|---|
| Below 1.5 | Excellent | Work without the tuner |
| 1.5 to 2 | Good | **Hold TUNE** for two seconds |
| 2 to 3 | Fair | The tuner copes; check the antenna |
| Above 3 | Bad | Stop and fix the antenna |

<div class="fx-note" markdown="1">
**With TUNER on, the SWR is always close to 1:1.** The meter measures after the tuner, so it shows the match the tuner made, not your antenna. To judge the antenna, switch the tuner off first.
</div>

### Check that your signal reaches the outside world

The meter only tells you what leaves the radio. These two checks tell you what arrives somewhere else.

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to see yourself on the Reverse Beacon Network (CW)</p>

1. Stay in the CW part of the band (7.020 to 7.035 MHz). Skimmers do not listen in the phone part.
2. With KEYER on, send three times: `CQ CQ DE ON3VZ ON3VZ K`. The word **CQ** matters: the skimmers react to CQ followed by a callsign.
3. Wait one minute.
4. Open **73qrz.com/rbn** and enter your callsign, or open **reversebeacon.net**, type your call in the DX box and press **Enter**.
5. Spots with an **SNR in dB** mean you are heard. The higher, the stronger.
</div>

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to hear yourself on a WebSDR (any mode)</p>

1. On a phone or laptop, open a WebSDR, for example the one of the University of Twente: **websdr.ewi.utwente.nl:8901**.
2. Type your frequency in kHz and choose the same mode as the radio.
3. Turn the phone volume down or use earphones, to avoid feedback.
4. Transmit a few seconds and watch the waterfall at your frequency: a trace means you are on the air.
5. Nothing? On 40 m a receiver only 200 km away can sit in the skip zone. Pick one further away from the list on **websdr.org**.
</div>

## Power from a battery

The FT-450D wants **13.8 V ±10 %**, so between about 12.4 V and 15.2 V. A LiFePO4 battery sits around 13.2 V for most of its charge, comfortably inside that window. Only near empty does the voltage drop towards the lower limit.

The specification lists **1.5 A on receive** with a signal present. Eight hours of listening is then about 12 Ah, a quarter of my 50 Ah battery. Transmit current at 25 W is not in the specifications, but it is well below the 22 A listed for 100 W.

This is where `PNL-C.S` set to **VCC** pays off: hold **C.S** (22) and the display shows the supply voltage. A quick check during an activation tells you how much battery is left.

## Three resets, and which one to use

<div class="fx-table" markdown="1">

| Reset | Hold this button while switching on | What it clears |
|---|---|---|
| VFO and memories | **V/M** (23) | VFO data and memory channels. Menu settings stay. |
| Menu | **F** (8) | All menu settings back to factory default. Memories stay. |
| Full | **RCL/HOME** (24) | Everything: menus and memories. |

</div>

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to do a reset</p>

1. Hold **ON/OFF** (1) for one second to switch the radio off.
2. Press and keep pressing the reset button from the table.
3. While still holding it, hold **ON/OFF** for one second to switch on.
4. Release the reset button once the radio is on.
5. After a menu or full reset: set **RFPOWER** back to 25 first.
</div>

## Next

In **[Part 2](/2026/12/02/ft-450d-part-2-logging-log4om-scu-17-polo/)** the radio gets connected to the logbook: the SCU-17 explained, Log4OM without breaking your home setup, OmniRig, and logging with PoLo on the iPad.

73 de ON3VZ

</div>
