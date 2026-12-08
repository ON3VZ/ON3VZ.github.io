---
layout: post
title: "Part 2/6 · Yaesu FT-450D in the Field: Logging with Log4OM, the SCU-17 and PoLo"
tags: ['Yaesu', 'FT-450D', 'SCU-17', 'Log4OM', 'OmniRig', 'CAT', 'Portable', 'Beginners']
excerpt: "Two ways to log the FT-450D in the field: a laptop with Log4OM that follows the radio through the SCU-17, or PoLo on an iPad without any cables. Part 2: how the SCU-17 works, how to add the FT-450D without breaking your home setup, OmniRig, the radio menu, and the PoLo route."
topics: ['Station & Equipment', 'Tools & Software']
series: 'FT-450D'
series_part: 2
series_total: 6
description: "Yaesu FT-450D part 2: logging in the field with Log4OM and the SCU-17 over CAT and OmniRig, or PoLo on an iPad, without breaking your home setup."
keywords: "Yaesu FT-450D, SCU-17, Log4OM, OmniRig, CAT control, COM port, PoLo, portable logging, WWFF, beginners"
---
<!-- FT450D-PART2 2026-12-02: new post. Revert by deleting this file -->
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

In [Part 1](/2026/12/02/ft-450d-part-1-front-panel-menu-first-settings/) the FT-450D got its first settings. Now it gets connected to the logbook.

<div class="fx-note" markdown="1">
**In this part:** [Two ways to log in the field](#two-ways-to-log-in-the-field) · [What you need](#what-you-need) · [The big picture](#the-big-picture) · [The SCU-17, explained](#the-scu-17-explained) · [Before you start: do not break your existing setup](#before-you-start-do-not-break-your-existing-setup) · [Step 1: install the driver first, cables later](#step-1-install-the-driver-first-cables-later) · [Step 2: find your two COM ports](#step-2-find-your-two-com-ports) · [Step 3: connect the cables to the radio](#step-3-connect-the-cables-to-the-radio) · [Step 4: three settings in the radio](#step-4-three-settings-in-the-radio) · [Step 5: OmniRig, the traffic controller](#step-5-omnirig-the-traffic-controller) · [Step 6: tell Log4OM to use OmniRig](#step-6-tell-log4om-to-use-omnirig) · [Step 7: the test](#step-7-the-test) · [When it does not work](#when-it-does-not-work) · [Check that your home setup still works](#check-that-your-home-setup-still-works) · [The other route: PoLo on the iPad](#the-other-route-polo-on-the-ipad) · [Field checklist](#field-checklist) · [Next](#next)
</div>

## Two ways to log in the field

| | Laptop with Log4OM | iPad with PoLo |
|---|---|---|
| Modes | SSB, CW and FT8 | SSB and CW |
| What you carry extra | laptop and SCU-17 | only the iPad |
| Frequency and mode in the log | automatic, the laptop reads the radio | typed in by you |
| QSOs in Log4OM | immediately | at home, by ADIF import |
| Best for | longer sessions, FT8, comfort at the car | a quick activation with minimal gear |

Both routes end in the same logbook. Most of this part is about the laptop route, because that one needs setting up once. The PoLo route is at the end.

The link between radio and laptop is the **Yaesu SCU-17**, a small USB interface box. It carries three things over one USB cable: **control** of the radio (CAT), **audio** in both directions, and the **PTT** signal. For SSB and CW you only need the control. Audio and PTT come in Part 3, for FT8.

<div class="fx-note" markdown="1">
Everything here is done once, at home, with the laptop that goes into the field. After that, in the field you only plug in cables and start the programs.
</div>

## What you need

- FT-450D, switched off for now.
- SCU-17 with its supplied cables: a **USB cable**, a **9-pin RS-232C cable** and a **6-pin mini-DIN cable**.
- A Windows laptop with Log4OM 2 installed.
- An internet connection for the downloads.

## The big picture

<figure>
  <img src="/assets/images/ft450d/ft450d-scu17-connections.png" width="900" height="430" alt="Diagram: laptop connected by USB to the SCU-17; the SCU-17 connected to the FT-450D CAT jack with an RS-232C cable and to the DATA jack with a mini-DIN cable" loading="lazy">
  <figcaption>One USB cable to the laptop, two cables to the back of the radio.</figcaption>
</figure>

## The SCU-17, explained

The SCU-17 sits between laptop and radio. It gets its power from the USB port of the laptop, so it needs no power supply of its own.

**In the box:** a USB cable, a 9-pin RS-232C cable, a 6-pin mini-DIN cable and two 3.5 mm stereo plugs. For the FT-450D you only use the three cables. The two loose plugs and the 3.5 mm sockets on the back are for other radios: leave them empty.

**Front panel**

| Part | What it does | When you need it |
|---|---|---|
| **RX LEVEL** knob | Receive audio level from radio to laptop | Only for digital modes (FT8) |
| **TX LEVEL** knob | Transmit audio level from laptop to radio | Only for digital modes (FT8) |
| **PTT** light | On when the laptop makes the radio transmit | A check during FT8 |
| **FSK** light | On during RTTY keying | Not used here |
| **POWER** light | The box gets power over USB | Must always be on |

**Back panel, for the FT-450D**

| SCU-17 socket | Cable | FT-450D socket |
|---|---|---|
| USB | USB cable | laptop |
| 9-pin serial | RS-232C cable | **CAT** |
| round 6-pin mini-DIN | mini-DIN cable | **DATA** |

**In daily use, for SSB and CW:** the SCU-17 only passes the control. You talk into the hand microphone and key with your paddle as always. The two knobs do nothing in SSB and CW, so you can leave them where they are.

## Before you start: do not break your existing setup

If this laptop already runs Log4OM and WSJT-X for another radio, protect that setup first. In my case the laptop is also the shack laptop:

- a Log4OM configuration **ON3VZ** for the IC-7300 MK II at home, with Hamlib on its own COM ports;
- a Log4OM configuration **ON3VZ/P** for the QMX, with "5W QRP" in its QSL message.

The FT-450D gets its **own copy** of the portable configuration. The two existing configurations are not changed at all.

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to make a backup of Log4OM</p>

1. Close Log4OM.
2. Press the **Windows key + R**, type `%appdata%` and press **Enter**. A folder opens.
3. Copy the folder **Log4OM2** to a USB stick or to OneDrive.
4. If anything goes wrong later, close Log4OM and put this folder back.
</div>

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to clone the portable configuration for the FT-450D</p>

1. Start Log4OM in your **portable configuration** (for me: ON3VZ/P). Cloning always copies the configuration that is running now.
2. Go to **Settings**, **Program Configuration**, tab **User configurations**.
3. Click the **folders** icon and choose **Clone current config**.
4. In **Description**, type a clear name, for example `ON3VZ/P FT-450D`.
5. Adjust the copy:
   - **Station information:** add the **FT-450D** as radio and make it the default; set the power to **25 W**.
   - **QSL message and comments:** remove "5W QRP". QSOs with the FT-450D are not QRP.
   - **Database:** check that it points to the **same logbook** as your portable configuration, so all /P QSOs stay together.
6. Click the **chain** icon: Log4OM puts a shortcut for this configuration on the desktop.
7. Click the **green tick** to make it active, then **Save and apply**.
8. Rename the new desktop shortcut to **Log4OM FT-450D**, so you always start the right one.
</div>

<div class="fx-note" markdown="1">
**From now on:** start Log4OM through the shortcut of the radio you are using. IC-7300 at home: the normal shortcut. QMX: ON3VZ/P. FT-450D: Log4OM FT-450D.
</div>

## Step 1: install the driver first, cables later

This is the step most people get wrong. **Install the driver before you plug the SCU-17 into the laptop.** If Windows sees the box first, it may install a generic driver that does not give you the two COM ports you need.

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to install the SCU-17 driver</p>

1. Go to the Yaesu website, open the product page of the **SCU-17** (or of the FT-450D) and look under **Files** or **Downloads**.
2. Download the file called **SCU-17 USB Driver (Virtual COM Port Driver)**.
3. Unzip it if it is a zip file: right click, **Extract All**.
4. Run the installer inside (a file ending in `.exe`). Click through with **Next** and **Install**.
5. Only now connect the SCU-17 to the laptop with the USB cable. Windows finishes the installation by itself.
</div>

## Step 2: find your two COM ports

The SCU-17 creates **two** COM ports, and they have different jobs. You need to know which number Windows gave to each.

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to find the COM port numbers</p>

1. Right click the **Start** button and choose **Device Manager**.
2. Click the small arrow in front of **Ports (COM & LPT)**.
3. You should see two lines that start with **Silicon Labs Dual CP2105 USB to UART Bridge**:
   - one ending in **Enhanced COM Port (COMx)**,
   - one ending in **Standard COM Port (COMy)**.
4. Write both numbers down. Your numbers will be different from mine.
</div>

<!-- SCREENSHOT: Device Manager, Ports (COM & LPT) opened, with the two SCU-17 ports -->

| Port | Used for | Used by |
|---|---|---|
| **Enhanced COM Port** | CAT: reading and setting frequency and mode | OmniRig (and through it Log4OM and WSJT-X) |
| **Standard COM Port** | PTT: switching the radio to transmit | WSJT-X (Part 3) |

<div class="fx-note" markdown="1">
**Only one line, or none?** The driver did not install correctly. Unplug the SCU-17, uninstall the driver (Settings, Apps, find "CP210x" or "SCU-17", Uninstall), restart the laptop and do Step 1 again. Plug the SCU-17 into the **same USB port** every time: another port can give other COM numbers.
</div>

## Step 3: connect the cables to the radio

With the radio **switched off**:

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to connect the SCU-17 to the FT-450D</p>

1. **9-pin RS-232C cable:** from the 9-pin socket on the back of the SCU-17 to the **CAT** socket on the back of the FT-450D. Tighten both screws with your fingers, so the plug cannot work loose in the field.
2. **6-pin mini-DIN cable:** from the round 6-pin socket on the back of the SCU-17 to the **DATA** socket on the back of the FT-450D. The plug only fits one way: look at the flat side and the small key, do not force it.
3. The USB cable stays between SCU-17 and laptop.
4. Switch the radio on.
</div>

## Step 4: three settings in the radio

On the FT-450D, three menu items decide how it talks to the computer. Use the menu procedure from Part 1: **hold [F]**, turn **DSP/SEL** to the item, **press DSP/SEL**, turn to the value, **press DSP/SEL**, **hold [F]** to save.

| Menu item | Factory default | Set to | Why |
|---|---|---|---|
| `CATRATE` | 4800 | **38400** | The fastest speed. Frequency changes show up without delay. |
| `CAT RTS` | ENABLE | **DISABLE** | With ENABLE, the radio waits for a handshake signal from the computer and stays silent when it does not get it. DISABLE removes that source of trouble. |
| `CAT TOT` | 10 | 10 | Leave it. If you ever get "radio not responding" errors, try 100. |

<div class="fx-note" markdown="1">
**Remember 38400.** The same number must be filled in on the computer side in Step 5. If the two speeds are different, nothing works and you get no error that tells you why.
</div>

## Step 5: OmniRig, the traffic controller

A COM port can only be opened by **one** program at a time. But Log4OM and WSJT-X both want to talk to the radio. The solution is **OmniRig**: a small free program that owns the COM port and shares the radio with every program that asks.

<figure>
  <img src="/assets/images/ft450d/ft450d-software-chain.png" width="900" height="360" alt="Diagram: Log4OM and WSJT-X both connect to OmniRig; OmniRig is the only program on the Enhanced COM port and talks to the FT-450D; WSJT-X sends logged QSOs to Log4OM over UDP port 2237; PTT goes over the Standard COM port" loading="lazy">
  <figcaption>OmniRig sits in the middle. Log4OM and WSJT-X never open the COM port themselves.</figcaption>
</figure>

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to install and set up OmniRig</p>

1. Download **OmniRig version 1** (1.19 or 1.20) from the website of its author, Alex VE3NEA (dxatlas.com). Log4OM 2 is built for OmniRig version 1, so do not take version 2.
2. Run the installer and click through with **Next**.
3. You do not start OmniRig yourself: it opens when Log4OM asks for it. The settings window is reached from Log4OM in Step 6.
</div>

<div class="fx-note" markdown="1">
**Does OmniRig touch my home radio?** No. OmniRig only opens the COM port you give it: the Enhanced port of the SCU-17. My IC-7300 configuration uses Hamlib on its own ports and never calls OmniRig. OmniRig has two slots, **Rig 1** and **Rig 2**. I use Rig 1 for the FT-450D. Rig 2 stays free, for example for the QMX later.
</div>

The OmniRig settings for the FT-450D:

| OmniRig field | Value |
|---|---|
| Rig type | **FT-450** (the same CAT language as the FT-450D) |
| Port | the **Enhanced** COM port from Step 2 |
| Baud rate | **38400** (same as `CATRATE`) |
| Data bits | 8 |
| Parity | None |
| Stop bits | **2** (if it does not connect, try 1) |
| RTS | High |
| DTR | High |
| Poll int., ms | 500 |
| Timeout, ms | 4000 |

## Step 6: tell Log4OM to use OmniRig

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to connect Log4OM to the radio</p>

1. Start Log4OM with the **Log4OM FT-450D** shortcut. Check the configuration name in the title bar.
2. Open the CAT settings: menu **Settings**, **Program Configuration**, then the **CAT interface** section.
3. Set the **CAT engine** to **OmniRig** and choose **Rig 1**.
4. Open the OmniRig settings from the same screen (button **Show OmniRig settings** or similar) and fill in the table above for **Rig 1**. Click **OK**.
5. Click **Save and apply**.
6. Start the CAT connection: menu **Connect**, **CAT**, **Start CAT** (or the CAT button in the toolbar).
</div>

<!-- SCREENSHOT: Log4OM CAT interface settings with OmniRig, Rig 1 -->
<!-- SCREENSHOT: OmniRig settings window with the values above -->

## Step 7: the test

1. Turn the **MAIN DIAL** of the radio. The frequency in Log4OM must follow within a second.
2. Press **MODE** on the radio, for example from USB to CW. Log4OM must show CW.
3. Now the other way: click on a frequency in Log4OM (or type one in the CAT window). The radio must jump to it.

If all three work, the link is done.

## When it does not work

| What you see | Most likely cause | What to do |
|---|---|---|
| Log4OM shows "offline" or no frequency | Wrong COM port | Check in Device Manager that OmniRig uses the **Enhanced** port, not the Standard one. |
| Still nothing | Speed mismatch | Check `CATRATE` on the radio and baud rate in OmniRig: both **38400**. |
| Still nothing | Handshake | Check `CAT RTS` on the radio is **DISABLE**. Try Stop bits **1** instead of 2. |
| "Port in use" or "access denied" | Another program has the port | Close WSJT-X, Flrig or any other radio program that opened the COM port directly. Only OmniRig may open it. |
| The COM numbers changed | Other USB port | Plug the SCU-17 into the same USB port as before, or update the port in OmniRig. |
| Worked yesterday, not today | Radio switched on after the software | Switch the radio on first, then start Log4OM. |

<div class="fx-note" markdown="1">
**The order that always works:** radio on, then Log4OM, then (in Part 3) WSJT-X. Closing: WSJT-X first, then Log4OM, radio last.
</div>

## Check that your home setup still works

Do this once, right after the setup above.

1. Close Log4OM. Start it with your **normal** (home) shortcut.
2. Open the CAT settings: the engine must still be what it was (for me: **Hamlib**, the IC-7300 port).
3. Switch on the home radio: the frequency in Log4OM must follow it.
4. Close Log4OM again. Start the **Log4OM FT-450D** shortcut: the CAT engine must be **OmniRig, Rig 1**.

If step 2 shows OmniRig, the CAT setting is not separate per configuration on your version. Put the backup back and set the CAT engine by hand when you switch radios.

## The other route: PoLo on the iPad

For a quick SSB or CW activation, the laptop can stay at home. You log on the iPad with **PoLo** and import the log into Log4OM later.

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to set up a PoLo activation for the FT-450D</p>

1. Create the activation in PoLo as usual: callsign **ON3VZ/P**, park reference, locator.
2. Set the **power to 25 W**. My PoLo default is 5 W, because it was set up for the QMX.
3. Remove "5W QRP" from the comment if you normally add it.
4. During the activation, type the **frequency** (or at least band and mode) correctly: the iPad cannot read the radio. Unsure of the frequency in the dark? Press **[F]** then **C.S**: the FT-450D speaks frequency and mode.
</div>

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to bring the PoLo log into Log4OM</p>

1. In PoLo, export the activation as an **ADIF** file.
2. Start Log4OM with the **Log4OM FT-450D** shortcut.
3. Import the ADIF file in the same way as your other PoLo activations.
4. Before you upload to QRZ, LoTW or Club Log, check four things:
   - Log4OM runs in the **FT-450D** configuration (title bar);
   - the **station callsign** of the imported QSOs is ON3VZ/P;
   - the **LoTW Station ID** matches the location of this activation;
   - the **power** of the imported QSOs is **25 W**, not 5 W.
</div>

## Field checklist

**With the laptop**

- SCU-17 in the **same USB port** as at home.
- Radio on **before** the laptop software.
- Log4OM started with the **Log4OM FT-450D** shortcut.
- Log4OM shows the frequency of the radio: link OK.

**With the iPad**

- PoLo activation on **25 W**, no "QRP" in the comment.
- At home: import in the **FT-450D** configuration and check the four points before uploading.

## Next

In **[Part 3](/2026/12/02/ft-450d-part-3-ft8-wsjt-x-scu-17/)** the same SCU-17 does audio and PTT: WSJT-X for FT8, the sound card settings, the levels, and the QSOs going into Log4OM automatically.

73 de ON3VZ

</div>
