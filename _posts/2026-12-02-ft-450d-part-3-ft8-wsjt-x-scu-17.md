---
layout: post
title: "Part 3/6 · Yaesu FT-450D in the Field: FT8 with WSJT-X and the SCU-17"
tags: ['Yaesu', 'FT-450D', 'SCU-17', 'WSJT-X', 'FT8', 'Log4OM', 'Digital Modes', 'Portable', 'Beginners']
excerpt: "The FT-450D has no waterfall of its own, so on FT8 the WSJT-X waterfall becomes your eyes. Part 3: the radio in DATA mode, the sound card, every WSJT-X setting, getting the audio levels right, the clock, and QSOs that land in Log4OM by themselves."
topics: ['FT8 & Digital Modes', 'Portable & WWFF']
series: 'FT-450D'
series_part: 3
series_total: 6
description: "FT8 with the Yaesu FT-450D, the SCU-17 and WSJT-X: DATA mode, the sound card, every WSJT-X setting, audio levels, the clock and logging to Log4OM."
keywords: "Yaesu FT-450D, FT8, WSJT-X, SCU-17, DATA mode, sound card, audio levels, time sync, Log4OM, digital modes, portable"
---
<!-- FT450D-PART3 2026-12-02: new post. Revert by deleting this file -->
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

FT8 is the mode that gets a 25 W portable station into the log of stations far away. With the IC-7300 everything was inside the radio: a USB cable, the scope, done. With the FT-450D, the **SCU-17** does the audio and the PTT, and the **WSJT-X waterfall** replaces the screen the radio does not have.

<div class="fx-note" markdown="1">
**In this part:** [The idea in one sentence](#the-idea-in-one-sentence) · [Step 1: the radio in DATA mode](#step-1-the-radio-in-data-mode) · [Step 2: the sound card in Windows](#step-2-the-sound-card-in-windows) · [Step 3: WSJT-X settings](#step-3-wsjt-x-settings) · [Step 4: Log4OM receives the QSOs](#step-4-log4om-receives-the-qsos) · [Step 5: the audio levels](#step-5-the-audio-levels) · [Step 6: the clock](#step-6-the-clock) · [Step 7: your first FT8 QSO with the FT-450D](#step-7-your-first-ft8-qso-with-the-ft-450d) · [The FT-450D and long transmissions](#the-ft-450d-and-long-transmissions) · [When it does not work](#when-it-does-not-work) · [Field checklist for FT8](#field-checklist-for-ft8) · [Next](#next)
</div>

This part assumes Part 2 is done: the SCU-17 driver is installed, OmniRig works, and Log4OM follows the radio.

## The idea in one sentence

WSJT-X listens to the radio through the SCU-17 sound card, sends its tones back through the same sound card, switches the radio to transmit through the Standard COM port, and hands every finished QSO to Log4OM.

## Step 1: the radio in DATA mode

The FT-450D has a separate **DATA** mode. In DATA mode the radio takes its audio from the DATA socket at the back (the SCU-17) and switches off the microphone, so a sound in the field never ends up on the air.

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to prepare the radio for FT8 (once)</p>

1. **Menu `D TYPE`** (DATA mode type): set to **USER-U**. This makes DATA mode work on the upper sideband, which is what FT8 uses on every band.
2. **Menu `MY MODE`:** check that **DATA** is ON, so the MODE buttons can reach it.
3. **Menu `DIG VOX`:** leave it **OFF**. We switch to transmit with a clean PTT signal, not with sound detection.
4. **Menu `RFPOWER`:** 25 (Part 1).
5. **Menu `D DISP`:** leave it at **0**. Any other value shifts the frequency shown on the display in DATA mode, which only causes confusion when you compare it with WSJT-X and your log.
</div>

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to set the radio before every FT8 session</p>

1. Press **MODE down / up** until the display shows **DATA**.
2. **WIDTH to 3.0 kHz:** press **DSP** until the **>** stands next to WIDTH, then turn **DSP/SEL** clockwise to the widest setting. In DATA mode the choices are 300 Hz, 2.4 kHz and 3.0 kHz. FT8 uses audio up to about 3 kHz, so 2.4 kHz would cut off the top of the waterfall.
3. **Switch off CONTOUR, NOTCH and DNR.** They change the audio in ways that make decoding worse. Press **DSP** to select each one; if its graphic is shown, press **DSP/SEL** to switch it off.
4. **NB off.** Press **NB** if the block diagram shows NB ON.
5. **SHIFT knob in the middle** (12 o'clock).
6. **AGC on AUTO** (in DATA mode that means FAST).
7. Press **DSP** until the **>** disappears, so DSP/SEL no longer changes a filter by accident.
</div>

## Step 2: the sound card in Windows

The SCU-17 appears in Windows as a sound card called **USB Audio CODEC**. Two settings here prevent two classic problems.

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to set up the USB Audio CODEC</p>

1. Right click the **speaker icon** at the bottom right of the screen and choose **Sound settings**, then **More sound settings**. The old Sound window opens, with tabs **Playback** and **Recording**.
2. **Playback** tab: find **Speakers, USB Audio CODEC**. Right click it, **Properties**, tab **Advanced**: choose **2 channel, 16 bit, 48000 Hz**. Click **OK**.
3. **Recording** tab: find **Microphone, USB Audio CODEC**. Same: **Properties**, **Advanced**, **48000 Hz**. Click **OK**.
4. **Make sure the USB Audio CODEC is not the default device.** The laptop's own speakers and microphone must have the green tick. Otherwise every Windows sound (a notification, an error beep) is sent to the radio and transmitted.
5. Optional but handy: right click each USB Audio CODEC device, **Properties**, and rename it to **FT-450D RX** and **FT-450D TX**. Now you cannot pick the wrong one in WSJT-X.
</div>

## Step 3: WSJT-X settings

Download WSJT-X from its official site (wsjt.sourceforge.io) and install it, if it is not on the laptop yet.

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to keep your other WSJT-X setups untouched</p>

WSJT-X can hold several **configurations**, each with its own call, grid, radio and audio. If you already use WSJT-X with another radio, give the FT-450D its own configuration.

1. In WSJT-X, open the menu **Configurations**.
2. Point to the configuration that is closest, for me **ON3VZ-P Portable** (the QMX), and choose **Clone**.
3. Point to the new copy, choose **Rename**, and call it **ON3VZ-P FT-450D**.
4. Point to it again and choose **Switch To**. The title bar of WSJT-X now shows the new name.
5. Only now change the settings below. They are saved in this configuration only; your home and QMX configurations stay as they are.
</div>

Then open **File, Settings**. Every tab that matters is below.

### Tab General

| Field | Value |
|---|---|
| My Call | your call, for me **ON3VZ** |
| My Grid | the locator of **where you are now**. In the field, change it to the locator of the park. |

### Tab Radio

| Field | Value | Why |
|---|---|---|
| Rig | **OmniRig Rig 1** | Shares the radio with Log4OM through OmniRig (Part 2). |
| PTT Method | **RTS** | A clean hardware PTT signal. |
| Port (under PTT) | the **Standard** COM port | The Standard port of the SCU-17 is the one that switches the radio to transmit. |
| Mode | **Data/Pkt** | WSJT-X puts the radio in DATA mode. If your radio ends up in USB instead of DATA, set this to **None** and choose DATA on the radio yourself. |
| Split Operation | **Fake It** | Explained below. |

Click **Test CAT**: the button must turn green. Click **Test PTT**: the radio must go to transmit (TX icon on the display). **Click Test PTT again** to stop. Do this with an antenna or a dummy load connected.

### Tab Audio

| Field | Value |
|---|---|
| Input | **Microphone (USB Audio CODEC)** or your renamed **FT-450D RX**, channel **Mono** |
| Output | **Speakers (USB Audio CODEC)** or your renamed **FT-450D TX**, channel **Mono** |

### Tab Reporting

| Field | Value |
|---|---|
| UDP Server | **127.0.0.1** |
| UDP Server port number | **2237** |
| Accept UDP requests | ticked |
| Notify on accepted UDP request | ticked |
| Accepted UDP request restores window | ticked |

Click **OK** to save.

<!-- SCREENSHOT: WSJT-X Settings, Radio tab -->
<!-- SCREENSHOT: WSJT-X Settings, Audio tab -->

### What "Split Operation: Fake It" does

FT8 sends a tone somewhere between about 200 and 3000 Hz in the audio. Tones high in that range are more likely to create unwanted signals (harmonics) that a filter does not catch. With **Fake It**, WSJT-X keeps your audio tone in a clean range around 1500 to 2000 Hz and moves the radio's dial frequency instead, just for the transmission. You see the dial jump a little during each transmission. That is normal.

## Step 4: Log4OM receives the QSOs

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to let WSJT-X log into Log4OM</p>

1. Start **Log4OM** with the **Log4OM FT-450D** shortcut. Then menu **Settings**, **Program Configuration**, section **Software integration**, then **Connections**.
2. Under **UDP Inbound**, add a new connection:
   - Type: **JT_MESSAGE**
   - Port: **2237** (the same as in WSJT-X, tab Reporting)
   - Name: **WSJT DIRECT**
3. Press the **+** button. The connection must appear in the list below.
4. Click **Save and apply**.
5. Make only **one** connection for WSJT-X. A second connection for the same data logs every QSO twice.
</div>

<!-- SCREENSHOT: Log4OM Connections with the UDP Inbound JT_MESSAGE 2237 line -->

From now on: when WSJT-X shows the **Log QSO** window at the end of a QSO, click **OK**, and the QSO appears in Log4OM.

## Step 5: the audio levels

This is the step that makes the difference between a clean signal and a splattering one. Do it once at home, write the knob positions down, and in the field you only check.

### Receive level

1. Tune to a busy FT8 frequency, for example **14.074 MHz** in DATA mode.
2. Look at the bar at the bottom left of WSJT-X, next to the number in **dB**.
3. Turn the **RX LEVEL** knob on the SCU-17 until the bar shows about **30 dB** on band noise without strong signals.

The **AF GAIN** knob of the radio does nothing here: the DATA socket has a fixed output level. That is handy. You can turn the speaker down in the field without affecting decoding.

### Transmit level

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to set the transmit level</p>

1. Connect an antenna with a good SWR, or a dummy load. Choose a free frequency.
2. In WSJT-X, put the **Pwr** slider (right side) all the way up.
3. Put the playback volume of **Speakers (USB Audio CODEC)** in Windows at about **50 %**.
4. Turn the **TX LEVEL** knob on the SCU-17 fully **counter-clockwise** (minimum).
5. On the radio, press **METER** until the meter shows **PO** (power).
6. Click **Tune** in WSJT-X. The radio transmits a steady tone.
7. Slowly turn **TX LEVEL** up. The power rises. Stop as soon as it reaches **25 W** and stops rising.
8. Press **METER** to switch to **ALC**. The ALC reading should stay **low**, at the bottom of its scale. If ALC is high, turn TX LEVEL back a little until the ALC drops while the power stays near 25 W.
9. Click **Tune** again to stop. Write down the knob position: a strip of tape on the SCU-17 with a pencil mark works well.
</div>

<div class="fx-note" markdown="1">
**Why ALC matters:** ALC is the radio's own brake on too much audio. A little is fine; a lot means the audio is overdriven and your signal gets wider than it should be. Low ALC and 25 W is the target.
</div>

## Step 6: the clock

FT8 only works when your clock is right to within about a second. At home, Windows takes care of it over the internet. In the field, there may be no internet.

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to keep the clock right</p>

1. **Before you leave:** Windows **Settings**, **Time & language**, **Date & time**, click **Sync now**.
2. **Check in the field:** in WSJT-X, look at the **DT** column of the decodes. Most stations should show values between about -0.5 and +0.5. If almost all of them show, say, +1.5, your clock is off by that much.
3. **Fix in the field:** with a phone hotspot, click **Sync now** again. Without internet, a small USB GPS receiver with a time sync program keeps the clock right anywhere.
</div>

## Step 7: your first FT8 QSO with the FT-450D

1. Radio on, then **Log4OM** (with the **Log4OM FT-450D** shortcut), then **WSJT-X** (configuration **ON3VZ-P FT-450D**).
2. Choose the band in WSJT-X (the dropdown under the waterfall). The radio follows.
3. Wait one or two cycles of 15 seconds. Decodes appear in the left window.
4. **Double click** a station that calls **CQ**. WSJT-X fills in the call and starts the QSO.
5. Watch the messages run through: report, RR73 or RRR, 73.
6. The **Log QSO** window appears. Check it and click **OK**. The QSO is in Log4OM.

## The FT-450D and long transmissions

The manual advises reducing power to a half or a third of maximum for long data transmissions. At 25 W, the FT-450D runs at a quarter of its 100 W rating, so continuous FT8 is no problem. Keep the ventilation slots free, also in the field.

On battery: FT8 transmits half of the time (15 seconds on, 15 seconds off). Hold **C.S** with `PNL-C.S` on **VCC** to check the voltage now and then.

## When it does not work

| What you see | Most likely cause | What to do |
|---|---|---|
| No decodes, waterfall empty | Wrong input device | WSJT-X, Audio tab: Input must be the **USB Audio CODEC**. |
| Waterfall bright red, no decodes | RX level far too high | Turn **RX LEVEL** on the SCU-17 down to about 30 dB. |
| Decodes, but nobody answers | Clock or TX audio | Check DT values; check that PO shows 25 W during transmit. |
| Test PTT does nothing | Wrong PTT port | PTT port must be the **Standard** COM port, method **RTS**. |
| Radio transmits but no power | No audio reaches the radio | Output device in WSJT-X; Windows volume of the USB Audio CODEC; TX LEVEL knob. |
| Radio transmits a carrier, nothing else | Radio not in DATA | Choose **DATA** with the MODE buttons. In USB mode the radio listens to the microphone, not to the SCU-17. |
| Windows sounds on the air | USB Audio CODEC is default device | Make the laptop's own speaker the default (Step 2). |
| Every QSO twice in Log4OM | Two UDP connections | Keep only the JT_MESSAGE 2237 connection. |
| Top of the waterfall dark | WIDTH at 2.4 kHz | Set WIDTH to **3.0 kHz** in DATA mode. |

## Field checklist for FT8

- Radio in **DATA**, WIDTH **3.0 kHz**, DSP functions off.
- Radio on, then Log4OM (FT-450D shortcut), then WSJT-X (configuration ON3VZ-P FT-450D).
- **My Grid** set to the park.
- DT values near 0.
- TX LEVEL at your pencil mark.
- PO 25 W, ALC low.

## Next

In **[Part 4](/2026/12/02/ft-450d-part-4-from-ic-7300-where-is-everything/)**: everything I knew on the IC-7300 (notch, noise reduction, filters, compression, RF gain and more) and where to find it on the FT-450D.

73 de ON3VZ

</div>
