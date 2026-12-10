---
layout: post
title: "RF.Guru VFO-Knob: a Real Tuning Knob on My Desk for the IC-7300 MK II, and Much More"
tags: ['VFO-Knob', 'RF.Guru', 'Icom', 'IC-7300 MK II', 'Remote control', 'WiFi', 'Bluetooth', 'ADS-B', 'SvxLink', 'Gadget', 'Beginners']
excerpt: "A Christmas present to myself: the VFO-Knob from RF.Guru. A heavy little dial with a round touchscreen that talks to my Icom IC-7300 MK II over WiFi, shows the radio on a web page, and can turn into an aircraft radar or a SvxLink handset. Installation, every setting I used, first use and my verdict: a great gadget and a real recommendation."
topics: ['Station & Equipment', 'Tools & Software']
description: "RF.Guru VFO-Knob with an Icom IC-7300 MK II over WiFi: installation, configuration page, audio, Bluetooth, WiFi and hotspot, switching firmware to the ADS-B radar, and first impressions."
keywords: "VFO-Knob, RF.Guru, Icom IC-7300 MK II, IC-7300MK2, remote VFO, tuning knob, WiFi, LAN, Bluetooth, ADS-B radar, SvxLink, gadget, beginners"
---
<!-- VFO-KNOB 2026-12-10: new post. Revert by deleting this file and assets/images/vfo-knob/ -->
<style>
/* VFO-Knob post styles (copied from the FTM-510DE posts), scoped to .fx-article; follows the fresh light/dark tokens */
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

Every December I allow myself one small radio present. This year it came from the RF.Guru shop of Joeri, ON6URE: the **VFO-Knob**. A round, heavy little dial with a touchscreen in the middle, that sits next to the keyboard and tunes my Icom IC-7300 MK II over WiFi.

Spoiler: I love it. Installation was quick, it worked with my radio the first evening, and it is simply fun to use. This post takes you through the whole setup, every setting I chose and why, and my first days with it.

<div class="fx-note" markdown="1">
I am a Belgian Class C radio amateur. I have the **Standard edition** of the VFO-Knob, without the desk stand (maybe later). The radio is an **Icom IC-7300 MK II** on my home network. Everything below is my own experience; the official guides are on vfoknob.com/guide.
</div>

## What is the VFO-Knob?

It is a tuning knob with a brain. Inside is a small computer with WiFi and Bluetooth, a round colour touchscreen, a microphone and a 3.5 mm audio jack. The outer ring is the dial, the screen shows the frequency, the S-meter, the mode and the controls.

What makes it special is the software. One knob, many personalities: it can be a control head for an **Icom** (IC-705, IC-7610, IC-9700, IC-7300 MK II, IC-R8600), for a **FlexRadio** or **AetherSDR**, for a **Xiegu** X6100 or X6200, or for an online receiver (KiwiSDR, Web-888, UberSDR). And there are firmwares that have nothing to do with a radio on your desk: an **ADS-B aircraft radar**, an AIS ship radar, a clock, weather, and **SVXConnect** for the SvxLink network.

The knob runs one of these at a time. You switch between them on the knob itself.

### A word about the software

The software looks like it was built with a lot of help from AI tools, and honestly: that is no problem at all for me. What counts is that it was clearly designed **by a ham, for hams**. You notice it everywhere. A knob for AetherSDR when the radio sits in another room. A real dial for SvxLink, where a phone app has no knob at all. A web page that shows the radio. Help text on every setting. Regular updates. That is thinking about how we actually operate.

## First impression

Out of the box it feels **solid and heavy**, not like a plastic toy. The ring turns smoothly with nice detents, and the round screen is sharp and bright. It looks great on the desk.

## Installation: getting it on WiFi

When the knob is new, or when it finds no known network, it puts up its own WiFi network called **VFOKnob**. You join that with your phone, add your home WiFi, and the knob restarts on your network. That was the whole job.

<figure>
<img src="/assets/images/vfo-knob/config-wifi.png" alt="VFO-Knob configuration page, WiFi section with one connected network" loading="lazy">
<figcaption>The WiFi section of the configuration page. My home network (name blurred) is connected. Up to four networks can be stored.</figcaption>
</figure>

After that, the knob shows its address on the screen and you open that address in a browser on your computer or phone. That is the **configuration page**, where everything else is set.

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to: add your phone's hotspot as a second network</p>
1. On your phone, switch on the hotspot and note its name and password. On an iPhone, also switch on **Maximize Compatibility**.
2. On the configuration page, under **WiFi**, click **Add a network**.
3. Type the hotspot name exactly (same capitals and spaces) and the password.
4. Click **Save** at the bottom of the page.
5. Test it: switch off your home WiFi or walk out of range, and restart the knob. It should join the hotspot.
</div>

The knob tries the network it used last first, then whatever is in reach. If none is in reach, it puts up **VFOKnob** again, so you can always add the WiFi of a holiday home with your phone.

## Connecting the IC-7300 MK II

The IC-7300 MK II has a LAN socket, and the knob talks to it in Icom's own network protocol, the same one used by Icom's RS-BA1 software and by wfview. No computer in between.

<figure>
<img src="/assets/images/vfo-knob/config-icom.png" alt="VFO-Knob configuration page, Icom radios section with the IC-7300MK2" loading="lazy">
<figcaption>The Icom section: a name for the knob's screen, the radio's address (blurred), port 50001 and a network user with its password.</figcaption>
</figure>

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to: connect the knob to an Icom on the LAN</p>
1. **On the radio:** connect the LAN socket to your router with a network cable. In the radio's network settings, switch **Network Control** on and create a **network user** with a name and a password.
2. **In your router:** give the radio a fixed address (a DHCP reservation for the radio). The knob looks for the radio at that address, so it must not change.
3. **On the configuration page, Icom radios:** a name (shown on the knob), the radio's IP address, port **50001**, and the same user name and password as on the radio. Tick **In use**.
4. Click **Save**, then **Reboot**.
</div>

And then the nice moment: **connected**. The knob showed the frequency of the radio, the S-meter came alive, and the configuration page now has a live page of the radio as well.

<figure>
<img src="/assets/images/vfo-knob/radio-page-ic-7300mk2.png" alt="VFO-Knob web page showing the IC-7300MK2 connected on 7.148 MHz LSB with band, mode, filter, AGC, preamp and power controls" loading="lazy" style="max-width:480px">
<figcaption>The radio page: frequency, S-meter in S-units and dBm, band, mode, filter, AGC, preamp, RF gain and power. Transmitting is only possible with the knob itself, not from this page.</figcaption>
</figure>

<div class="fx-note" markdown="1">
**The IC-7300 MK II is new for the knob.** The makers list it as built from wfview's descriptions and not yet tried on the radio itself. On my radio it connected the first time. If you have one too: tell them how it goes, the knob has a **Make a report** button for exactly that (see below).
</div>

Two things to know about the MK II:

- **Same network only.** The knob must be on the same network as the radio. From the hotspot at a holiday home, it does not reach the radio at home. Remote operation over the internet is not part of it.
- **Microphone input.** On the IC-705, IC-7610, IC-9700 and IC-R8600 the knob switches the radio's modulation input itself when you talk into the knob. On the MK II it does not: to transmit with the knob's own microphone you set **DATA OFF MOD** to **LAN** on the radio yourself. I chose the simplest route, explained next.

## Audio and transmitting

<figure>
<img src="/assets/images/vfo-knob/config-audio.png" alt="VFO-Knob configuration page, Audio section" loading="lazy">
<figcaption>My audio settings: transmit with the radio's own microphone, and hold the PTT to transmit.</figcaption>
</figure>

| Setting | My choice | Why |
|---|---|---|
| Volume, mic gains | 40, 100, 100 | Defaults to start with. Adjust mic gain only after an on-air report. |
| Transmit with | The radio's own microphone | The knob only keys the radio, like a foot switch, and leaves the radio's audio settings alone. Nothing changes for FT8 over USB. |
| Hold the PTT to transmit | On | Transmit only while my finger is on the PTT, like a normal microphone. Without it, a tap keys and the next tap unkeys, and it is easy to forget. |
| FM and AM step | Off | The IC-7300 MK II has no 2 m or 70 cm, and I rarely use FM on 10 m or 6 m. |
| The lock leaves the PTT | Off | When the knob is locked, nothing transmits. Safe in a bag. |

**Where does the sound come out?** The knob has no loudspeaker of its own. Receive audio goes to the **3.5 mm jack** (earphones or an active speaker) or to a **Bluetooth** headset or speaker. At my desk I simply listen to the radio's own speaker.

## Bluetooth: my Abbree speaker-mic

I had an Abbree Bluetooth speaker-microphone lying around and tried it. Pairing worked the first time: **Find headsets and speakers**, tap it in the list, done. The knob recognised it as a headset by itself, with wideband audio (mSBC, 16 kHz).

<figure>
<img src="/assets/images/vfo-knob/config-bluetooth.png" alt="VFO-Knob configuration page, Bluetooth section with an Abbree speaker-mic connected as headset" loading="lazy">
<figcaption>The Abbree connected as a headset: battery level, audio codec, microphone live and a counter for button presses.</figcaption>
</figure>

One thing did not work: the big PTT button of the Abbree does not key the radio. That button seems to send its own command, meant for Abbree's radio adapter, instead of the normal headset call button. For now I use it as a **Bluetooth speaker**, and I sent a report to the makers. A normal Bluetooth headset with a call button should work as a full headset with PTT.

## Web SDRs: a second receiver beside your radio

A clever extra: the knob can play an online receiver (KiwiSDR, Web-888 or UberSDR) beside your own radio, following its frequency and mode. Your radio in the left ear, the SDR in the right, with a balance control. A great way to compare how a signal arrives at your place and somewhere else.

<figure>
<img src="/assets/images/vfo-knob/config-web-sdr.png" alt="VFO-Knob configuration page, Web SDRs section" loading="lazy">
<figcaption>The Web SDRs section. Fill in your callsign as your name: receiver owners see it in their list of listeners.</figcaption>
</figure>

## Screen, clock and the rest

<figure>
<img src="/assets/images/vfo-knob/config-display-clock.png" alt="VFO-Knob configuration page, screensaver, brightness, cable direction, time zone and clock settings" loading="lazy">
<figcaption>Screensaver, dimming, brightness, the USB cable direction (for a stand), time zone and clock face. The shack clock shows UTC beside local time, handy for logging.</figcaption>
</figure>

- **Screensaver, dim, dark:** one minute each. It saves the screen; set them longer if you prefer it always on.
- **Access:** set your own password for the configuration page (8 to 32 characters, one you use nowhere else). Especially useful on a WiFi network that is not your own.
- **Firmware:** the knob checks every 24 hours for a new version, and you update it from its configuration page. Mine was on v1.34.1.

<figure>
<img src="/assets/images/vfo-knob/config-firmware.png" alt="VFO-Knob configuration page, Firmware section" loading="lazy">
<figcaption>The Firmware section: the running version, the latest one, and an automatic check every 24 hours.</figcaption>
</figure>

- **Report a problem:** one button gathers firmware, network, a recent log and any crash into a bug report on GitHub. You add what you did and what you saw. That is how a new radio like the MK II gets better quickly.

## Switching to another firmware: the aircraft radar

This is where the knob becomes a toy in the best sense of the word. Changing firmware is **not** done on the configuration page, but on the knob itself:

<div class="fx-how" markdown="1">
<p class="fx-how-label">How to: switch firmware (for example to the ADS-B radar)</p>
1. Hold a finger on the **S-meter** at the top of the screen until the knob clicks. A blue card appears.
2. Hold the card again (not on **LOCK**) for three seconds, until the knob buzzes and asks **FIRMWARE?**. Turn the dial for yes. Be quick: the card does not stay long.
3. The knob restarts into the list of firmwares. Your WiFi settings are kept.
4. Turn to **ADS-B Radar** and tap the panel. The knob downloads it, checks its signature, installs it and restarts.
5. Tap the gear at the foot of the screen for the address of its own configuration page. Set the centre of the radar (an airport code such as EBAW or EBBR, or your coordinates), the distance unit and what to show, and click **Save**.
6. **Back to the radio:** hold the gear for three seconds, turn for yes at **FIRMWARE?**, and choose the Icom firmware again.
</div>

The radar uses free internet feeds (adsb.fi by default), so it works on any WiFi with internet, also on your phone's hotspot. Turn the dial to zoom, tap an aircraft for its details. It shows, it does not play sound.

## What is next: SvxLink

On my list: the **SVXConnect** firmware, to put the knob on the Flemish SvxLink network. A real dial and a PTT for a network you otherwise use from a phone app, and it works over the internet, so also at a holiday home on a hotspot. That will be a post of its own.

## Verdict

<div class="fx-note" markdown="1">
**A great gadget and a real recommendation.** Quick to install, a first connection to my IC-7300 MK II on the first evening, a clear configuration page with help on every setting, and every time you look at it there is something new to discover. It is a lovely thing to have on the desk, and the perfect Christmas present for a radio amateur, even if, like me, you give it to yourself.
</div>

What I liked most:

- Solid, beautiful hardware and a smooth dial.
- Installation in minutes, no computer software to install.
- The live web page of the radio.
- Many firmwares in one knob: radio, online receivers, aircraft radar, SvxLink.
- Built by hams who clearly use it themselves, with updates that keep coming.

Points to know:

- The knob and an Icom must be on the same network: no remote over the internet.
- The IC-7300 MK II is new for the knob; on the MK II you set the radio's LAN modulation input yourself if you want to talk into the knob.
- No loudspeaker inside: use the jack, Bluetooth or the radio's own speaker.
- My Abbree speaker-mic works as a speaker, not (yet) as a PTT.

73 de ON3VZ

</div>
