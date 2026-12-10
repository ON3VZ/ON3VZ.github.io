---
layout: post
title: "RF.Guru VFO-Knob meets IC-7300 MK2: installation and first use"
tags: ['VFO-Knob', 'RF.Guru', 'Icom', 'IC-7300 MK2', 'Remote control', 'LAN', 'WiFi', 'Bluetooth', 'ADS-B', 'Gadget', 'Christmas gift', 'Beginners']
excerpt: "An early Christmas present to myself: the RF.Guru VFO-Knob. I unbox it, update it, put it on WiFi and connect it to my Icom IC-7300 MK2 over the network. Then it turns into an aircraft radar, and back again without losing a single setting. The website guides you through it in 1, 2, 3, and I loved every step."
topics: ['Station & Equipment', 'Tools & Software']
description: "Unboxing and setting up the RF.Guru VFO-Knob with an Icom IC-7300 MK2 over LAN: firmware update over USB-C, WiFi, network user on the radio, first link, Bluetooth audio, ADS-B radar and a gift tip."
keywords: "VFO-Knob, RF.Guru, IC-7300 MK2, Icom LAN, unboxing, tuning knob, remote VFO, ESP32-S3, Bluetooth speaker mic, ADS-B radar, ham radio gift, Christmas gift, beginners"
---
<!-- VFO-KNOB 2026-12-10 (rewrite): unboxing version replaces the first version of this post (commit 06042b9). Revert with: git revert <this commit>. Delete the file and assets/images/vfo-knob/ to remove the post completely. -->
<style>
/* VFO-Knob post styles (copied from the HD1 post), scoped to .dm-article; follows the fresh light/dark tokens */
.dm-article { --dm-accent: var(--c-cyan, #1E6BA8); --dm-warm: var(--c-amber, #B8791A); --dm-ok: var(--c-primary, #0E8A50); --dm-red: #B3412E; }
.dm-kicker { font-family: var(--f-mono); font-size: .78rem; letter-spacing: .14em; text-transform: uppercase; color: var(--dm-warm) !important; margin: 0 0 .4rem !important; }
.dm-lead { font-size: 1.28rem; line-height: 1.5; color: var(--c-text) !important; font-weight: 300; margin: 0 0 .7rem !important; max-width: 760px; }
.dm-spoiler { font-size: 1.15rem; font-weight: 600; line-height: 1.45; color: var(--c-text) !important; margin: .2rem 0 1rem !important; padding: .7rem 1rem; border-left: 4px solid var(--dm-warm); background: var(--c-surface-2); border-radius: 0 10px 10px 0; max-width: 760px; }
.dm-spoiler span { font-family: var(--f-mono); font-size: .76rem; letter-spacing: .14em; text-transform: uppercase; color: var(--dm-warm); margin-right: .5rem; }
.dm-byline { font-family: var(--f-mono); font-size: .8rem; color: var(--c-text-3) !important; margin: 0 0 1.6rem !important; }
.dm-fig { margin: 1.6rem 0 2rem; }
.dm-fig img { display: block; width: 100%; height: auto; border: 1px solid var(--c-border); border-radius: 8px; }
.dm-fig.dm-hero { margin-top: 0; }
.dm-fig.dm-narrow img { max-width: 560px; margin: 0 auto; }
.dm-fig.dm-phone img { max-width: 380px; margin: 0 auto; }
.dm-fig figcaption { font-size: .86rem; line-height: 1.5; color: var(--c-text-3); margin: .75rem auto 0; max-width: 680px; text-align: center; font-style: italic; }
.dm-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; align-items: start; }
.dm-pair .dm-fig { margin: .6rem 0 1.2rem; }
.dm-box { margin: 1.4rem 0 1.6rem; padding: 1rem 1.4rem .25rem; border-radius: 12px; border: 1px solid var(--c-border); border-left: 4px solid var(--dm-accent); background: var(--c-surface-2); }
.dm-box-label { font-family: var(--f-mono); font-size: .76rem; letter-spacing: .12em; text-transform: uppercase; color: var(--dm-accent) !important; margin-bottom: .45rem !important; }
.dm-why { border-left-color: var(--dm-warm); }
.dm-why .dm-box-label { color: var(--dm-warm) !important; }
.dm-steps { border-left-color: var(--dm-ok); }
.dm-steps .dm-box-label { color: var(--dm-ok) !important; }
.dm-warn { border-left-color: var(--dm-red); }
.dm-warn .dm-box-label { color: var(--dm-red) !important; }
.dm-tip { border-left-color: var(--dm-ok); border-style: dashed; border-left-style: solid; }
.dm-tip .dm-box-label { color: var(--dm-ok) !important; }
.dm-123 ol { margin-bottom: .6rem; }
.dm-toc { margin: 1.2rem 0 2rem; padding: 1rem 1.4rem; border: 1px solid var(--c-border); border-radius: 12px; }
.dm-toc ol { margin: .3rem 0 .2rem 1.2rem; }
.dm-article h2 { scroll-margin-top: 90px; padding-top: 1.4rem; border-top: 1px solid var(--c-border); }
.dm-article table { font-size: .88rem !important; }
.dm-article table thead th { background: #153B5C !important; color: #FFFFFF !important; border-bottom: 0 !important; }
.dm-article code { font-size: .88em; }
@media (max-width: 760px) { .dm-lead { font-size: 1.12rem; } .dm-box { padding: .9rem 1rem .2rem; } .dm-pair { grid-template-columns: 1fr; } }
</style>


<div class="dm-article" markdown="1">

<figure class="dm-fig dm-hero"><img src="/assets/images/vfo-knob/christmas-teaser.jpg" alt="The VFO-Knob in an opened red gift box under a Christmas tree"><figcaption>Santa came early this year.</figcaption></figure>

<p class="dm-kicker">ON3VZ · Unboxing · RF.Guru VFO-Knob</p>
<p class="dm-lead">It is December, so I treated myself to a radio present, and I did not wait for Christmas: a real metal tuning knob with a round touchscreen, WiFi and a battery, for my Icom IC-7300 MK2.</p>
<p class="dm-spoiler"><span>Spoiler</span> One evening later it was tuning my radio, and it has not left my desk since. A great gadget, and a perfect gift.</p>
<p class="dm-byline">ON3VZ Kristof Cornelis · December 2026</p>

More and more of my shack runs over the network. My IC-7300 MK2 sits on the LAN, I use software on the PC, and SvxLink lives on my smartphone. Very handy, but one thing goes missing along the way: a **real knob to turn**.

That is exactly the gap the [**VFO-Knob from RF.Guru**](https://shop.rf.guru/products/vfo-knob) fills. A small, heavy metal puck with a tuning ring and a round colour touchscreen. It talks to your radio over WiFi, runs on its own battery, and can load a different firmware for each job: an Icom, a Flex, an online receiver, a SvxLink node, even an aircraft radar.

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">RF.Guru: my favourite antenna supplier</p>
The VFO-Knob is not my first RF.Guru product. RF.Guru is a Belgian maker and my go-to supplier for antennas, filtering and cabling. My **IronWave 6** vertical with its 4:1 unun, the common-mode chokes and line isolator between antenna and radio, and the DC filter behind my power supply all come from them, together with a lot of good advice. You can read how that station came together in [When Theory Meets Practice: How a Layered Setup Keeps My 25 W Clean]({% post_url 2026-10-07-when-theory-meets-practice-clean-25w %}) and [Two Antennas, Two Jobs: What My IronWave Vertical and HyEndFed Sloper Can Do]({% post_url 2026-10-29-ironwave-vs-hyendfed-what-each-antenna-does %}). So when RF.Guru brought out a tuning knob, I was curious.
</div>

Is the software written with the help of AI? I do not know, and it does not matter. Thanks to AI, many applications that once looked too expensive or too complex for a niche hobby like ours are now within reach. What counts is the result, and here someone clearly thought hard about what radio amateurs actually use, need and enjoy.

So: the parcel is on the table. Let us open it. I can tell you already that one evening was more than enough.

<div class="dm-box dm-steps dm-123" markdown="1">
<p class="dm-box-label">Up and running in 1, 2, 3</p>

1. **Update:** plug the knob into your computer, click one button on vfoknob.com. Done in under a minute.
2. **WiFi:** join the knob's own WiFi network with your phone and pick your home network.
3. **Your radio:** turn the ring to your radio, tap, and fill in its details on the knob's own web page.

At every step the website tells you what to do next: a friendly pop-up, an update page that checks everything for you, and a short guide per radio. You never feel lost.
</div>

<div class="dm-toc" markdown="1">
1. [Unboxing: first impressions](#vk-1)
2. [More than a knob: what it can do](#vk-2)
3. [Step 1: update first](#vk-3)
4. [Step 2: WiFi and the SD card](#vk-4)
5. [Step 3: preparing the IC-7300 MK2](#vk-5)
6. [Step 4: the first link](#vk-6)
7. [Audio and transmitting](#vk-7)
8. [Bluetooth: my Abbree speaker microphone](#vk-8)
9. [An aircraft radar on my desk](#vk-9)
10. [Switching back: does it remember?](#vk-10)
11. [Taking it on holiday](#vk-11)
12. [Verdict and a gift tip](#vk-12)
</div>

<h2 id="vk-1">1. Unboxing: first impressions</h2>

<figure class="dm-fig"><img src="/assets/images/vfo-knob/knob-next-to-ic7300.jpg" alt="The switched-off VFO-Knob on the desk next to the IC-7300 MK2 and a morse key" loading="lazy"><figcaption>Fresh out of the box, next to the radio it will soon control</figcaption></figure>

The first thing you notice when you lift it out is the **weight**. This is CNC-machined metal, not a plastic toy. It feels solid, and because it is heavy it simply stays where you put it. I bought the **Standard edition**, without the desk stand, and the knob does not move or slide on the desk when I turn the ring.

The ring turns **very smoothly**. The size is close to the main tuning knob of the IC-7300 MK2, just a little wider. Switched off, the black glass reflects the radio's display; switched on, it looks like a cross between a classic VFO and a smartwatch. On the side there is a small **slide switch** to turn it on and off, and a USB-C socket.

<div class="dm-box" markdown="1">
<p class="dm-box-label">Standard or Desktop</p>
The **Standard edition** is the knob itself. The **Desktop edition** adds an aluminium desk stand that tilts the knob towards you, rubber feet and a 90° USB-C socket, so the cable does not stick out at the back. If you start with the Standard, as I did, RF.Guru offers a desktop upgrade kit for later. Check the [product page](https://shop.rf.guru/products/vfo-knob) for what is available.
</div>

<h2 id="vk-2">2. More than a knob: what it can do</h2>

| Item | VFO-Knob |
|---|---|
| Display | 1.8 inch round IPS touchscreen, 360 x 360 pixels |
| Control | Metal tuning ring with acceleration, touch, vibration feedback |
| Housing | Blue CNC-machined metal, 66 mm diameter, 22 mm high |
| Inside | ESP32-S3 dual core, 16 MB flash, 8 MB PSRAM, microSD card for firmware and settings |
| Connections | USB-C (power, charging, updates), WiFi 2.4 GHz, Bluetooth headsets and speakers, 3.5 mm audio jack, built-in microphone |
| Power | Built-in rechargeable battery, charged over USB-C |
| Software | Open source (Apache-2.0), one firmware per radio or job, chosen on the knob itself |
| Guides | [vfoknob.com/guide](https://vfoknob.com/guide), clear and short, one page per firmware |

The real surprise is the **list of firmwares**. One knob, many personalities:

- **Radios:** Icom (IC-705, IC-7610, IC-9700, IC-7300MK2 and more), FlexRadio, AetherSDR, Xiegu X6100 and X6200, Elecraft K4.
- **Online receivers:** KiwiSDR and Web-888, UberSDR, OpenWebRX, WebSDR.
- **No radio needed:** SVXConnect for SvxLink, a SIP telephone, an ADS-B aircraft radar, an AIS ship radar, a shack clock, weather and a WiFi test.

When I installed mine there were **24 firmwares**, all at version 1.34. The knob runs one at a time, and switching takes seconds (more about that in [chapter 10](#vk-10)).

**Who is it for?** Anyone whose radio sits on the network or in another room, anyone who works with an SDR and misses a real dial, and anyone who uses SvxLink or an online receiver from a phone app and would like to turn something instead of swiping.

<h2 id="vk-3">3. Step 1: update first</h2>

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Why</p>
When you open vfoknob.com, a pop-up greets you: **"Just got your VFO-Knob? Update it first."** A knob leaves the workshop with the firmware of the day it was made, and by the time it reaches you there is always a newer one. The update takes less than a minute.
</div>

<figure class="dm-fig dm-narrow"><img src="/assets/images/vfo-knob/update-popup.png" alt="Pop-up on vfoknob.com: Just got your VFO-Knob? Update it first." loading="lazy"><figcaption>The first thing vfoknob.com asks</figcaption></figure>

**What you need:** a computer with **Chrome or Edge** (other browsers and phones do not support the serial connection the page uses) and a **USB-C data cable**. A cheap charging cable from a drawer often has no data wires: if the browser does not see the knob, try another cable first.

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan</p>

1. Connect the knob to the PC with the USB-C cable and switch it on with the slide switch.
2. On vfoknob.com click **Update my knob**. You land on the page **"Update a knob over its cable"**.
3. Block **1. The firmwares**: click **Get the firmwares**. The page fetches the latest release from GitHub and checks every file against its sha256 hash. Nothing is written to the knob yet.
4. Block **2. The knob**: click **Update its setup firmware**. Do **not** click "Erase it and make it new": that wipes everything, including your WiFi and radio settings.
5. The browser asks which serial port to use. Choose **USB JTAG/serial debug unit** and click **Connect**.
6. Wait until the page says **Done**. Do not unplug or switch off in the meantime.
</div>

<figure class="dm-fig"><img src="/assets/images/vfo-knob/provision-firmwares.png" alt="The update page with 24 firmwares, all checked, and the two buttons in block 2" loading="lazy"><figcaption>24 firmwares, 52.8 MB, every file checked before anything is written</figcaption></figure>

<div class="dm-box dm-tip" markdown="1">
<p class="dm-box-label">Tip: which way round the plug goes</p>
The knob has **two chips**, and the USB-C plug reaches one or the other depending on which way round it sits in the knob. The page knows this. When I first picked **USB Serial (COM3)**, it simply told me **"The plug is the wrong way round"**. I turned the plug over at the knob, waited a few seconds, chose **USB JTAG/serial debug unit**, and off it went. Clever, and friendly.
</div>

<div class="dm-pair">
<figure class="dm-fig"><img src="/assets/images/vfo-knob/provision-wrong-plug.png" alt="The update page saying: the plug is the wrong way round" loading="lazy"><figcaption>The page tells you exactly what to do</figcaption></figure>
<figure class="dm-fig"><img src="/assets/images/vfo-knob/provision-progress.png" alt="The update page with the knob detected, checked by its MAC address and the firmware being written" loading="lazy"><figcaption>Right chip: checked and writing</figcaption></figure>
</div>

Before writing, the page checks that it really is a knob made by RF.Guru (by its MAC address). The log at the end shows **"Hash of data verified"** twice: what was written is identical to the file from GitHub. That is a reassuring way to update a device.

<div class="dm-pair">
<figure class="dm-fig"><img src="/assets/images/vfo-knob/serial-port-jtag.png" alt="Browser dialog: vfoknob.com wants to connect to a serial port, with USB JTAG/serial debug unit in the list" loading="lazy"><figcaption>The right choice in the browser: USB JTAG/serial debug unit</figcaption></figure>
<figure class="dm-fig"><img src="/assets/images/vfo-knob/provision-done.png" alt="The update page saying Done: the knob starts the setup firmware" loading="lazy"><figcaption>Done in under a minute</figcaption></figure>
</div>

<div class="dm-box dm-tip" markdown="1">
<p class="dm-box-label">Tip: give it a fresh start</p>
After "Done" my screen stayed dark for a moment. The update itself was perfect; the knob just wanted a **real fresh start**:

1. Switch it **off** with the slide switch.
2. Pull the **USB-C cable out of the knob**. As long as the cable is in, the chip can keep getting power over USB.
3. Wait **20 seconds**.
4. Switch it back **on**.

It came up straight away, now with a battery indicator at the top of the screen. A good habit: leave a freshly started knob alone for 20 seconds: a start that is cut short counts towards **SAFE MODE**.
</div>

<h2 id="vk-4">4. Step 2: WiFi and the SD card</h2>

<figure class="dm-fig dm-phone"><img src="/assets/images/vfo-knob/wifi-setup.jpg" alt="The knob showing WIFI SETUP: join the WiFi network VFOKnob with your phone" loading="lazy"><figcaption>A new knob opens its own WiFi network</figcaption></figure>

A knob without a known network shows **WIFI SETUP** and opens its own open WiFi network called **VFOKnob**.

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan</p>

1. On your smartphone open **Settings > WiFi** and tap **VFOKnob**. There is no password. If your phone asks whether to stay connected to a network without internet, say yes.
2. The knob's WiFi page opens by itself. If it does not, open your browser and use the address from the [setup guide](https://vfoknob.com/guide/setup).
3. Tap your home network, type the password (**Show** lets you check it) and tap **Connect**.
4. The knob shows **Joining**, then **Connected**, and your phone returns to your normal WiFi.
</div>

<figure class="dm-fig dm-phone"><img src="/assets/images/vfo-knob/wifi-phone.jpg" alt="The knob's WiFi page on a smartphone with the list of networks and the password field, network names blurred" loading="lazy"><figcaption>The knob's WiFi page on my phone (network names blurred)</figcaption></figure>

<div class="dm-box dm-tip" markdown="1">
<p class="dm-box-label">Good to know: 2.4 GHz</p>
The knob uses **2.4 GHz** WiFi, which reaches further through walls anyway. If your router uses separate names for 2.4 and 5 GHz, pick the 2.4 GHz one. Mine uses one name for both bands, and the knob simply joined on 2.4 GHz.
</div>

The first time it is online, the knob **copies the firmwares to its SD card**, with the progress on screen ("10 of 12"). This happens only once and takes a few minutes. From then on, switching firmware takes seconds, even without a network.

<div class="dm-pair">
<figure class="dm-fig"><img src="/assets/images/vfo-knob/sd-card.jpg" alt="The knob copying firmwares to its SD card: 10 of 12, WiFi Test" loading="lazy"><figcaption>The firmwares onto the SD card, once</figcaption></figure>
<figure class="dm-fig"><img src="/assets/images/vfo-knob/firmware-icom.jpg" alt="The firmware picker on the knob showing INSTALL Icom 1.34.1" loading="lazy"><figcaption>Turn to choose, tap to install</figcaption></figure>
</div>

Then the firmware list appears: **turn the ring** to your radio (every firmware is one click), **tap** to install. I chose **Icom** (not "Icom Bluetooth", which is for the IC-705). The knob shows **UPDATING** with a progress ring and **Do not unplug**, restarts, and greets you with **NO LINK**. That is normal: it does not know your radio yet. It does show the address of its own configuration page, which you need in a moment.

<div class="dm-pair">
<figure class="dm-fig"><img src="/assets/images/vfo-knob/updating.jpg" alt="The knob installing a firmware: UPDATING 67 percent, Do not unplug" loading="lazy"><figcaption>Installing the Icom firmware</figcaption></figure>
<figure class="dm-fig"><img src="/assets/images/vfo-knob/no-link.jpg" alt="The knob on the Icom firmware showing NO LINK, with its addresses blurred" loading="lazy"><figcaption>NO LINK: the knob does not know the radio yet (addresses blurred)</figcaption></figure>
</div>

<h2 id="vk-5">5. Step 3: preparing the IC-7300 MK2</h2>

<div class="dm-box" markdown="1">
<p class="dm-box-label">What we do</p>
The knob talks to the radio over the network, through the radio's **LAN** socket, in Icom's own network protocol (the one used by Icom's RS-BA1 and by wfview). No computer in between. My IC-7300 MK2 was already on the LAN, so I only had to check the settings and add a user for the knob.
</div>

<div class="dm-box dm-tip" markdown="1">
<p class="dm-box-label">Good to know: the IC-7300 MK2 is brand new for the knob</p>
At the time of writing, the VFO-Knob guide lists the IC-7300MK2 as **supported but not yet tested** on the radio itself; the support is based on wfview's descriptions. On my radio it connected on the first evening, so count me as a happy tester. If you have the same radio, the maker welcomes your experience: the configuration page has a report button for that.
</div>

**Network settings.** On the radio: **MENU > SET > Network**.

| Setting | What I chose | Why |
|---|---|---|
| DHCP | OFF | The knob looks for the radio at one address, so it must never change |
| IP Address | a fixed, free address in my home network | Pick one outside the range your router hands out, or reserve one in the router |
| Subnet Mask | the same as the rest of my home network | So radio and knob are on the same network |

**Remote Settings** (in the same Network menu, page 1/3):

| Setting | Value |
|---|---|
| Network Control | ON |
| Control Port (UDP) | 50001 |
| Serial Port (UDP) | 50002 |
| Audio Port (UDP) | 50003 |

These are the defaults, and exactly what the knob expects.

<figure class="dm-fig dm-narrow"><img src="/assets/images/vfo-knob/ic7300-remote-settings.jpg" alt="IC-7300 MK2 Remote Settings: Network Control ON, Control Port 50001, Serial Port 50002" loading="lazy"><figcaption>Remote Settings on the IC-7300 MK2</figcaption></figure>

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Why a separate user for the knob</p>
The radio has room for more than one network user. I already had **User1** with administrator rights for my PC software. For the knob I created **User2**, with its own name, its own password and **Administrator NO**. The knob stores that password on its SD card and shows it (hidden) on a web page, so it is better that my administrator password lives nowhere else. And if I ever lose the knob, I only delete User2.

A second user does **not** let you use two programs at the same time: the radio accepts **only one remote client at a time**. Close other remote software (RS-BA1, wfview and similar) before you connect the knob.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: create User2</p>

1. **MENU > SET > Network > Remote Settings**, scroll to **Network User2** and tap it.
2. **Network User2 ID**: type a name with the on-screen keyboard and press **ENT**. The name is **case sensitive**: write it down exactly.
3. **Network User2 Password**: choose a new password, not the one of User1. **ENT**.
4. **Network User2 Administrator**: **NO**.
5. Press **EXIT** until you are back on the normal screen, switch the radio off, wait 5 seconds and switch it on again. Settings marked with a star only become active after a restart.
</div>

<figure class="dm-fig dm-narrow"><img src="/assets/images/vfo-knob/ic7300-user2.jpg" alt="IC-7300 MK2 Network User2 with the user name blurred, password hidden and Administrator NO" loading="lazy"><figcaption>A dedicated network user for the knob, without administrator rights</figcaption></figure>

<h2 id="vk-6">6. Step 4: the first link</h2>

**The knob's own password first.** In a browser on your PC, open the address the knob shows on its screen (http, not https). The page asks you to **choose a password** before anything else: as long as the knob has its factory password, it does nothing over the network, because anyone who reaches it could otherwise change its settings or even key your transmitter. Choose 8 to 32 characters, then sign in with **admin** and your new password.

Your browser warns that the connection is "not private". That is expected: the knob uses plain http inside your home network. One more reason to use a password you do not use anywhere else.

<figure class="dm-fig"><img src="/assets/images/vfo-knob/knob-password.png" alt="The knob's configuration page asking to choose a password" loading="lazy"><figcaption>No network control until the factory password is replaced. Good thinking.</figcaption></figure>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: the radio on the knob</p>

In the block **ICOM RADIOS** on the configuration page:

1. **In use**: ticked.
2. **Name, on the knob**: `IC-7300MK2`.
3. **Host**: delete the example `IC-705.local` and type the radio's fixed address.
4. **Port**: `50001`.
5. **User name** and **Password**: exactly as you set them for User2 on the radio.
6. **Your name, for their listeners' lists**: your callsign.
7. **Save**, then restart the knob: slide switch off, 20 seconds, on. The knob applies these settings at its next start.
</div>

<figure class="dm-fig"><img src="/assets/images/vfo-knob/config-icom.png" alt="The Icom radios block on the configuration page, with the address and user name blurred" loading="lazy"><figcaption>The Icom block: a name for the knob's screen, the radio's address, port 50001 and the network user. Up to four radios can be stored.</figcaption></figure>

And then the nice moment. After the restart and a refresh of the page, **NO LINK** was gone and the knob showed my radio live: **7.200 MHz, 40 m, LSB, filter FIL2, AGC MID, preamp off**, the S-meter moving, the tuning step, volume and mic level. Turning the ring tunes the radio. Tapping a digit of the frequency chooses which digit the ring changes, so you set the step with one touch.

As a bonus, the configuration page now also has a **live page of the radio**: frequency, S-meter, band, mode, filter, AGC, preamp, RF gain and power, all clickable.

<figure class="dm-fig dm-phone"><img src="/assets/images/vfo-knob/radio-page-ic-7300mk2.png" alt="The VFO-Knob web page showing the IC-7300MK2 connected on 7.148 MHz LSB with band, mode, filter, AGC, preamp and power controls" loading="lazy"><figcaption>The radio page in the browser. Transmitting is only possible with the knob itself, not from this page.</figcaption></figure>

<div class="dm-box dm-tip" markdown="1">
<p class="dm-box-label">If it does not connect straight away</p>

- Did you **save**, and **restart the knob** after saving?
- Did you **restart the radio** after creating the network user?
- Is **every other remote program closed**? Also check the Windows system tray next to the clock.
- Are the **user name** and **password** exactly right, including capitals?
- Can the PC reach the radio? Press **Windows key + R**, type `cmd`, then `ping` followed by the radio's address. Four replies means the network is fine.
- The **Status** block on the configuration page helps: **Connects** staying at 0 means the knob does not reach the radio; **Rejects** above 0 means the radio refuses the user name or password.
</div>

<h2 id="vk-7">7. Audio and transmitting</h2>

<figure class="dm-fig"><img src="/assets/images/vfo-knob/config-audio.png" alt="VFO-Knob configuration page, Audio section" loading="lazy"><figcaption>My audio settings: transmit with the radio's own microphone, and hold the PTT to transmit</figcaption></figure>

| Setting | My choice | Why |
|---|---|---|
| Volume, mic gains | 40, 100, 100 | The defaults, to start with. Adjust the mic gain only after an on-air report. |
| Transmit with | The radio's own microphone | The knob then only keys the radio, like a foot switch, and leaves the radio's audio settings alone. Nothing changes for FT8 over USB. |
| Hold the PTT to transmit | On | Transmit only while my finger is on the PTT, like a normal microphone. Without it, a tap keys and the next tap unkeys, and that is easy to forget. |
| The lock leaves the PTT | Off | When the knob is locked, nothing transmits. Safe in a bag. |

<div class="dm-box dm-tip" markdown="1">
<p class="dm-box-label">Good to know before you transmit</p>
On the IC-705, IC-7610 and IC-9700 the knob switches the radio's modulation input itself when you talk into the knob. On the IC-7300 MK2 it does not (yet). If you want to transmit with the knob's own microphone, set **DATA OFF MOD** (and **DATA MOD** for data modes) to **LAN** on the radio. And as the maker also advises: set a **transmit time-out** on the radio itself, so a lost network connection can never leave you transmitting.
</div>

<h2 id="vk-8">8. Bluetooth: my Abbree speaker microphone</h2>

<figure class="dm-fig"><img src="/assets/images/vfo-knob/knob-abbree.jpg" alt="The VFO-Knob linked to the IC-7300 MK2 on 7.200 MHz next to an Abbree Bluetooth speaker microphone" loading="lazy"><figcaption>Linked: the IC-7300 MK2 on the knob, with my Abbree Bluetooth speaker microphone paired (icon at the bottom right)</figcaption></figure>

The knob has no loudspeaker of its own. Receive audio goes to the **3.5 mm jack** (earphones or an active speaker) or to a **Bluetooth** headset or speaker. I had an **Abbree Bluetooth speaker microphone** lying around from an earlier experiment and tried it: **Find headsets and speakers**, tap it in the list, done. The knob recognised it as a headset by itself, with wideband audio.

<figure class="dm-fig"><img src="/assets/images/vfo-knob/config-bluetooth.png" alt="VFO-Knob configuration page, Bluetooth section with an Abbree speaker microphone connected as headset" loading="lazy"><figcaption>The Abbree connected as a headset: battery level, audio codec, microphone live</figcaption></figure>

The result surprised me: the **receive audio through the Abbree is perfect**. The radio's audio travels over the network to the knob and over Bluetooth to the speaker in my hand, so I can listen to the IC-7300 MK2 anywhere in the room. The pairing also survives a firmware switch: switch the microphone off and on, and the Bluetooth icon comes back without pairing again.

One thing does not work yet: the big PTT button of the Abbree does not key the radio through the knob. That button seems to send a command of its own, meant for Abbree's radio adapter, instead of the normal headset call button. I sent a report to RF.Guru. A normal Bluetooth headset with a call button should work as a full headset with PTT.

<div class="dm-box" markdown="1">
<p class="dm-box-label">A clever extra: a second receiver</p>
The knob can play an **online receiver** (KiwiSDR, Web-888 or UberSDR) beside your own radio, following its frequency and mode: your radio in the left ear, the online receiver in the right, with a balance control. A great way to compare how a signal arrives at your place and somewhere else. Fill in your callsign as your name: receiver owners see it in their list of listeners.
</div>

<h2 id="vk-9">9. An aircraft radar on my desk</h2>

Time to try something completely different. **ADS-B Radar** turns the knob into a small air traffic screen, using aircraft positions from free internet feeds (adsb.fi by default) or from your own receiver.

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan</p>

1. Open the firmware list. On the Icom firmware: hold a finger on the **S-meter** until the knob clicks, then keep holding for three seconds until it buzzes and asks **FIRMWARE?**. Turn the ring to confirm.
2. Turn to **ADS-B Radar** and tap. From the SD card this takes seconds.
3. On the configuration page, under **Radar**: the centre point (your station or an airport code such as EBAW or EBBR), the feed (keep **adsb.fi**), units, filter and update interval. **Save**.
4. On the knob: the ring sets the range, a tap on an aircraft opens its card.
</div>

<figure class="dm-fig dm-narrow"><img src="/assets/images/vfo-knob/adsb-install.jpg" alt="The firmware picker on the knob showing INSTALL ADS-B Radar 1.34.0" loading="lazy"><figcaption>From radio to radar: one turn of the ring and a tap</figcaption></figure>

<div class="dm-pair">
<figure class="dm-fig"><img src="/assets/images/vfo-knob/adsb-radar.jpg" alt="ADS-B radar on the knob at 50 NM with 36 aircraft, coastlines and callsigns" loading="lazy"><figcaption>50 NM around my station: 36 aircraft from adsb.fi</figcaption></figure>
<figure class="dm-fig"><img src="/assets/images/vfo-knob/adsb-card.jpg" alt="Detail card of Transavia TRA78V: A21N PH-YHB, FL302 climbing, 450 knots, squawk 2146" loading="lazy"><figcaption>Tap an aircraft: type, registration, level, climb rate, speed, track, distance and squawk</figcaption></figure>
</div>

A north-up radar with a rotating sweep, coastlines, airports, and aircraft as arrows coloured by altitude. The twelve nearest carry their callsign and flight level. A tap on Transavia **TRA78V** showed an **A321neo (A21N), PH-YHB**, at **FL302**, climbing at almost 2,800 ft per minute, **450 knots**, track **188°**, 9.8 NM from my station. I could watch it for hours.

<div class="dm-box dm-tip" markdown="1">
<p class="dm-box-label">A fun detail: the route</p>
The card said **Valencia > Eindhoven**, while the aircraft was flying south and still climbing, which fits **Eindhoven > Valencia** much better. Position, altitude, speed and track come straight from the ADS-B data. The **route** is looked up afterwards by callsign, and a callsign can be used in both directions. So read the route as a hint, not as a fact.
</div>

ADS-B Radar shows aircraft; it has no audio, so you do not hear airband radio with this firmware.

<h2 id="vk-10">10. Switching back: does it remember?</h2>

The real test for a multi-purpose gadget: do you have to set everything up again each time? On ADS-B Radar you reach the firmware list by holding the **gear icon** at the bottom for three seconds. I chose **Icom** again; it reinstalled from the SD card in seconds and restarted.

<figure class="dm-fig dm-phone"><img src="/assets/images/vfo-knob/back-on-icom.jpg" alt="The knob back on the Icom firmware showing 7.140 MHz, 40 m, LSB, S5" loading="lazy"><figcaption>Back on the IC-7300 MK2 straight away: 7.140 MHz, S5, no NO LINK</figcaption></figure>

**It remembered everything.** No NO LINK, no settings to fill in again: the radio, the network user and my password were all still there, and so was the Bluetooth pairing. The firmware is reinstalled at every switch, but the settings live in a separate folder on the SD card. One knob, several jobs, a few seconds to change.

Two more things I like on the configuration page: the knob **checks for new firmware every 24 hours** and updates from that page, and a **Report a problem** button gathers the firmware version, network details, a recent log and any crash into a bug report. That is how a new radio like the MK2 gets better quickly.

<figure class="dm-fig"><img src="/assets/images/vfo-knob/config-firmware.png" alt="VFO-Knob configuration page, Firmware section with running and latest version" loading="lazy"><figcaption>The Firmware section: running version, latest version, and an automatic check every 24 hours</figcaption></figure>

<h2 id="vk-11">11. Taking it on holiday</h2>

The knob stores **up to four WiFi networks** and joins whichever one is in range, the one it used last first. So it can use your home WiFi at home and your **smartphone hotspot** in a holiday home, without any change. If no known network is in range, it opens **VFOKnob** again, so you can always add a new one with your phone.

<figure class="dm-fig"><img src="/assets/images/vfo-knob/config-wifi.png" alt="VFO-Knob configuration page, WiFi section with one connected network, name blurred" loading="lazy"><figcaption>The WiFi section: my home network (name blurred) and the Add a network button</figcaption></figure>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan: add your phone hotspot (do it at home)</p>

1. **Make the hotspot 2.4 GHz** and note its name and password.
   - iPhone: Settings > Personal Hotspot > turn on **Maximize Compatibility**.
   - Android (Samsung): Settings > Connections > Mobile Hotspot and Tethering > Mobile Hotspot > **Band** > **2.4 GHz**. Other brands have a similar setting.
2. On the configuration page, under **WiFi**, click **Add a network**.
3. Type the hotspot name exactly (same capitals and spaces) and its password.
4. Click **Save** at the bottom of the page.
5. Test it: switch off your home WiFi or walk out of range, and restart the knob. It should join the hotspot.
</div>

| On the phone hotspot | Works? |
|---|---|
| SVXConnect (SvxLink), online receivers, ADS-B Radar, weather, clock | Yes: they only need internet |
| A radio at home over LAN | No: the knob and the radio must be on the same network. Remote operation over the internet is not part of it. |
| A radio taken along | Only with a small travel router: a phone hotspot has no network socket for the radio |

A hotspot drains your phone battery quickly, so keep a charger nearby.

<h2 id="vk-12">12. Verdict and a gift tip</h2>

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">My verdict</p>
A **great gadget**: a fun, well-built device for a **very fair price**. Solid metal, a ring that turns like butter, a beautiful round screen, and software that is clearly made by someone who knows how hams operate. Getting started is a pleasure: the website guides you through every step, checks everything for you, and has you up and running in 1, 2, 3. And once it runs, switching between radio, radar and the rest takes seconds without losing a setting.
</div>

Once you have tuned a networked radio with a real ring in your hand, you do not want to go back.

What I liked most:

- Solid, beautiful hardware and a smooth ring.
- A setup that guides you step by step: update, WiFi and radio in one evening, without installing any software on the PC.
- My IC-7300 MK2 connected on the first evening.
- Perfect receive audio on my Bluetooth speaker microphone.
- The live web page of the radio.
- Many firmwares in one knob: radios, online receivers, an aircraft radar, SvxLink.
- Security thought through: no network control until you set your own password, checked firmware, a report button.

Good to know:

- The knob and an Icom must be on the same network: no remote operation over the internet.
- The IC-7300 MK2 is new for the knob; to talk into the knob, you set the radio's LAN modulation input yourself.
- No loudspeaker inside: use the jack, Bluetooth or the radio's own speaker.
- The PTT of my Abbree does not key the radio (yet); its audio works perfectly.

Still on my list: transmitting through the knob, and **SVXConnect** as a real knob for SvxLink, also on a hotspot.

**Looking for a present for a radio amateur?** The VFO-Knob suits anyone with a networked radio or an SDR, and anyone who misses a real dial on a phone app. And if, like me, you are the radio amateur in question: nobody says you have to wait until Christmas. You find it on the [RF.Guru product page](https://shop.rf.guru/products/vfo-knob), with the current prices and availability of the Standard and Desktop editions.

**Sources**

- Product page: [shop.rf.guru/products/vfo-knob](https://shop.rf.guru/products/vfo-knob)
- Product site and guides: [vfoknob.com](https://vfoknob.com/), [setup guide](https://vfoknob.com/guide/setup), [Icom guide](https://vfoknob.com/guide/icom), [ADS-B Radar guide](https://vfoknob.com/guide/adsb)
- Firmware source: [github.com/Guru-RF/VFO-Knob](https://github.com/Guru-RF/VFO-Knob)

73 de ON3VZ

</div>
