---
layout: post
title: "Radtel RT-950 Pro with Ferrite: From Stock Firmware to 28 Belgian Zones"
tags: ['FM', 'Radtel', 'RT-950 Pro', 'Ferrite', 'Firmware', 'Codeplug', 'Repeaters', 'APRS', 'Airband', 'VHF', 'UHF', 'Handheld', 'Beginners']
excerpt: "My newest handheld is a Radtel RT-950 Pro, and I replaced its firmware on the first evening. The whole route in one post: the backup, installing Ferrite from the browser, the first settings, 316 Belgian FM channels in 28 zones, and which key does what."
topics: ['VHF/UHF & Digital Voice', 'Station & Equipment']
description: "Radtel RT-950 Pro with Ferrite firmware, step by step for beginners: full backup, install from the browser, first settings, a Belgian FM codeplug with 28 zones, the keys, airband and the way back to stock."
keywords: "Radtel RT-950 Pro, Ferrite firmware, Ferrite Console, codeplug, FM repeaters, zones, backup, back to stock, airband, APRS, CTCSS, Belgium, ON3, beginners"
---
<!-- RT-950 PRO 2026-12-28: new post. Revert by deleting this file, assets/files/rt950pro-ferrite-codeplug-2026-12.zip, the new images in assets/images/rt950pro/ (keep radio-three-channels.jpg, the Portable page uses it), the entry in _data/manuals.yml and the link in portable.html -->
<style>
/* RT-950 Pro post styles (copied from the GD-88 post), scoped to .dm-article; follows the fresh light/dark tokens */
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

<p class="dm-kicker">ON3VZ · FM handhelds · Radtel RT-950 Pro</p>
<p class="dm-lead">A new handheld arrived, and I replaced its firmware on the first evening. This is the whole route for beginners: backup, installation, settings, Belgian zones, and what every key does.</p>
<p class="dm-byline">ON3VZ Kristof Cornelis · December 2026</p>

<figure class="dm-fig dm-phone"><img src="/assets/images/rt950pro/radio-three-channels.jpg" alt="Radtel RT-950 Pro in its charger, with the repeaters ON0BXL, ON0WL and ON0AND on the screen" loading="lazy"><figcaption>The result: three repeaters on one screen. Slot A is active, B is watched, C is off for now.</figcaption></figure>

My digital handhelds, the [Ailunce HD1]({% post_url 2026-12-09-retevis-ailunce-hd1-setup-codeplug-daily-use %}) and the [Radioddity GD-88]({% post_url 2026-12-19-radioddity-gd-88-part-1-setup-cpeditor-codeplug %}), cover FM and DMR. The **Radtel RT-950 Pro** is something else: an FM radio without DMR, but with GPS, APRS, airband and shortwave reception, and with alternative firmware you can install yourself. That last part is why I wanted one.

I use it mainly for **FM repeaters**. So this post is about that, not about every feature the radio has.

### How to read this post

<div class="dm-legend"><span class="l-what">What we do</span><span class="l-why">Why</span><span class="l-mean">What it means</span><span class="l-steps">Step plan</span><span class="l-warn">Watch out / lesson learned</span></div>

<div class="dm-toc" markdown="1">
1. [The radio in one table](#rt-1)
2. [Why Ferrite, and is it safe?](#rt-2)
3. [What you need](#rt-3)
4. [Cable and COM port](#rt-4)
5. [The backup](#rt-5)
6. [Installing Ferrite](#rt-6)
7. [First setup and settings](#rt-7)
8. [The codeplug: 316 channels in 28 zones](#rt-8)
9. [Loading the codeplug](#rt-9)
10. [Keys and daily use](#rt-10)
11. [The airband in slot C](#rt-11)
12. [What it does not do](#rt-12)
13. [If something goes wrong, and the way back](#rt-13)
14. [Download](#rt-14)
</div>

<h2 id="rt-1">1. The radio in one table</h2>

| Item | Radtel RT-950 Pro |
|---|---|
| Voice modes | FM (wide and narrow). No DMR, C4FM or D-STAR |
| Power | 10 W advertised, I have not measured it |
| Slots | Three (A, B and C) with Ferrite, two or three watched at once |
| Receive only | Airband (AM), shortwave with AM, SSB and CW |
| GPS and APRS | Both built in. With Ferrite also messages and a list of heard stations |
| Memory with Ferrite | 4000 channels, 512 zones, names up to 16 characters |
| Outdoors | No water protection rating found, so I treat it as a dry weather radio |
| My firmware | Ferrite v0.9.19 |

<h2 id="rt-2">2. Why Ferrite, and is it safe?</h2>

**Ferrite** is free firmware for the RT-950 Pro, with public source code (free for non-commercial use). You install it and program the radio from **Ferrite Console**, a web page that talks to the radio over the cable. No separate Windows program needed.

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Why I did not keep the stock firmware</p>
Three channels on one screen, long channel names, zones I can load from one file, and clear menus. For someone who mostly uses repeaters, that is exactly what counts.
</div>

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Is it safe?</p>
Changing firmware is **always at your own risk**, and version 0.9 is young: the makers themselves tell you to expect rough edges and to keep your backup. What convinced me: Console refuses to install before you have saved a full backup, and the installer does not write to the calibration of your radio. It only works on the **RT-950 Pro**, not on the RT-950 without Pro.
</div>

<h2 id="rt-3">3. What you need</h2>

- The **RT-950 Pro** with a battery that is **more than half full**. Mine was at 96 %.
- The **programming cable** with the CH340 chip.
- A computer with **Chrome or Edge**. Firefox cannot use the cable.
- The **stock firmware** from the [Radtel download page](https://www.radtels.com/pages/software-download). Unpack it and check that there is a file ending in **.BTF** inside. You only need it to go back, but you want it on your disk before you start.
- One folder for all of this, plus a **USB stick** for a second copy of the backup.

<h2 id="rt-4">4. Cable and COM port</h2>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan</p>

1. Plug the USB side straight into the computer, without a hub.
2. Right-click the Windows Start button and open **Device Manager**, then **Ports (COM & LPT)**.
3. Look for **USB-SERIAL CH340** and write down the number. Mine was COM7.
4. Not sure which one it is? Pull the cable out: the line that disappears is the radio. Handy if, like me, you also have an IC-7300 on a COM port.
5. Push the plug firmly into the radio and switch it on.
</div>

<h2 id="rt-5">5. The backup</h2>

Open [console.ferritefw.dev](https://console.ferritefw.dev). The first screen asks you to connect, and here I walked straight into the first trap.

<figure class="dm-fig dm-phone"><img src="/assets/images/rt950pro/console-no-answer.png" alt="Ferrite Console with the message: No answer from the radio in 2 seconds" loading="lazy"><figcaption>I clicked Cable. No answer. Nothing was broken.</figcaption></figure>

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Lesson learned</p>
The **Cable** button is for radios that already run Ferrite. A new radio still has its stock firmware and does not answer. Click the small link **Install Ferrite** instead.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan</p>

1. Click **Install Ferrite**. This only opens the installer, nothing is written yet.
2. Leave the choice on **Standard** and start.
3. Click **Connect cable** and choose the CH340 port.
4. Click **Back up the radio**. It takes about four minutes. Leave the cable alone and do not press PTT.
5. Console shows **CRC ... matches the radio's**. That is the proof that the copy is good.
6. Click **Save the backup** and put the file in your folder and on the USB stick.
7. Use **Check the saved file** and choose the file you just saved.
</div>

<figure class="dm-fig dm-narrow"><img src="/assets/images/rt950pro/console-backup-running.png" alt="Ferrite Console reading the flash memory of the radio, 35 percent done" loading="lazy"><figcaption>Reading the radio. Nothing is changed in this step.</figcaption></figure>

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">What it means</p>
The backup holds the **calibration of your own radio**. It is the only full way back to the original state, and it is useless for somebody else. Do not lose it and do not share it.
</div>

<h2 id="rt-6">6. Installing Ferrite</h2>

After **I have saved it** you see **Ready to install**, with the version and the line **Found the SSB patch on the radio**. That patch lets the radio *receive* SSB and CW on shortwave.

Click **Install Ferrite** and wait about a minute. The radio shows its own progress and restarts by itself.

<figure class="dm-fig dm-phone"><img src="/assets/images/rt950pro/radio-installing.jpg" alt="The screen of the RT-950 Pro during the installation: Updating, part 5 of 6, writing" loading="lazy"><figcaption>Part 5 of 6. The moment to keep your hands off the cable.</figcaption></figure>

<figure class="dm-fig dm-narrow"><img src="/assets/images/rt950pro/console-done.png" alt="Ferrite Console: Done, the radio runs Ferrite v0.9.19" loading="lazy"><figcaption>And done.</figcaption></figure>

<h2 id="rt-7">7. First setup and settings</h2>

The radio starts with a short setup. You can do it on the radio, or in **Live View** in Console: your radio's screen on the computer, with keys you can click.

<figure class="dm-fig"><img src="/assets/images/rt950pro/console-live-view.png" alt="Live View in Ferrite Console with the welcome screen of the radio and the three slots" loading="lazy"><figcaption>Live View during the setup. Careful with Beacon now on the right: that button transmits an APRS position.</figcaption></figure>

| Page | My choice | Why |
|---|---|---|
| Callsign | ON3VZ | Press a digit several times for a letter, # switches between letters and digits |
| Region | Europe | Sets the amateur bands you can transmit on |
| Extend TX | **Off** | On would open transmit outside the amateur bands |
| Time | UTC+1, 24 hours, metric | Winter time. The radio does not switch to summer time by itself |
| Look | Watch, Dark | One slot large, the two others small below it |
| Battery | Save 1 | A good start |

Most other settings are already fine. To reach a setting, press MENU (the OK key) and type the digits, for example MENU 0 7 8.

| Setting | Menu | Default | My advice |
|---|---|---|---|
| Squelch | 1 | 4 | Leave it, or one step higher if you hear noise |
| Watch | 7 | A+B | A+B+C if you want all three slots |
| TX timeout | 0 8 1 | 120 s | Leave it |
| VOX | 0 8 2 1 | Off | Leave it off |
| End tone | 0 8 4 | Off | Leave it off on repeaters |
| Auto power off | 0 7 8 | Off | 2 hours, against an empty battery |
| Auto lock | 0 9 1 1 | Off | 1 minute if you carry it in a pocket |
| PTT B | 0 9 1 4 | Slot B | Off in the beginning, so you never transmit on the wrong channel |

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Your licence decides, not the radio</p>
The region Europe also allows transmitting on bands that an ON3 may not use. And the antenna on the radio is for 2 m and 70 cm: do not transmit on 10 m with it. Like on my other handhelds I also leave the **crossband repeater** alone.
</div>

<h2 id="rt-8">8. The codeplug: 316 channels in 28 zones</h2>

I kept the logic of my other radios, so the names and the first zones feel familiar. There are **86 different FM repeaters**, plus simplex channels. In Ferrite a channel can be in only one zone, so a repeater that belongs in three zones is stored three times.

| Zones | What is in them | In the ◀ ▶ list |
|---|---|---|
| QTH Antwerpen (19) | Everything I use from home | Yes |
| Simplex (4) | Club frequency WLD 144.675, 145.500, 433.500, APRS 144.800 | Yes |
| Sinaai, Leuven, Hasselt, Kust, Marche, Malmedy | The places we visit | Yes |
| SvxLink VL (16) | The linked Flemish repeaters | Yes |
| 8 routes, such as Ant-Kust and Ant-Marche | The repeaters along the road | No |
| 10 zones for the provinces and Brussels | For everywhere else | No |

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Why the routes are hidden</p>
Browsing with ◀ ▶ through 28 zones is no fun. Only the nine I use often are in that list. The others are one long press away: hold **V/M** for the full zone list.
</div>

Four choices I made:

- **Tone on transmit only.** On a normal FM repeater I do not use a receive tone: if the repeater does not send it back, you hear nothing at all.
- **A receive tone on 19 hybrid repeaters.** These repeaters also carry digital traffic. With a receive tone the radio stays quiet during the digital noise. ON0UBA and ON0RCL are examples.
- **High power on the repeaters.** Holding **2** switches between Low, Mid and High. Nearby, Low saves battery.
- **APRS 144.800 is receive only** as a channel, so I cannot talk on it by accident.

**Local** is a nice extra: Ferrite makes this zone itself, with the repeaters within 50 km of your GPS position, nearest first. For that I gave each repeater a position from my repeater map. Some of those are estimates.

<h2 id="rt-9">9. Loading the codeplug</h2>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Step plan</p>

1. Connect the cable, open Console and now you do click **Cable**.
2. Go to **Channels & Zones** and wait until the radio has been read.
3. Click **File**, **Open** and choose the `.ferrite` file.
4. Check a few channels you know. I checked ON0AND: 438.9875, shift -7.6 MHz, tone 131.8.
5. Click **Write to radio** and confirm.
6. Wait for the line **Read back: the radio holds the table**.
7. Click **File**, **Back up everything** and keep that file too.
</div>

<figure class="dm-fig"><img src="/assets/images/rt950pro/console-channels.png" alt="The channel table in Ferrite Console with 316 channels ready to be written" loading="lazy"><figcaption>All 316 channels, green because they are not written yet.</figcaption></figure>

Then the real test: cable off, zone QTH Antwerpen, ON0AND, listen first, PTT, callsign. It worked the first evening.

<h2 id="rt-10">10. Keys and daily use</h2>

In Ferrite the keys are fixed, you cannot reassign them. That sounds like a limitation, but it means every explanation fits every radio.

| Key | Short press | Hold |
|---|---|---|
| Knob | Next channel | |
| ◀ ▶ | Next zone (in VFO: next band) | Keeps going |
| V/M | Switch between channels and VFO | Full zone list |
| ABC | Next slot: A, B, C | Edit the slot |
| SIDE1 | Squelch open, press again to close | Squelch open while you hold it |
| SIDE2 | Start or stop scanning | Frequency counter. Together with PTT: 1750 Hz |
| 0 | | Home channel, for me WLD |
| 2 | | Power: Low, Mid, High |
| 5 | | Tones |
| # | Help | Lock the keys |
| PTT A | Transmit on the active slot | |
| PTT B | Transmit on slot B, or off | |

<h2 id="rt-11">11. The airband in slot C</h2>

Slot C starts as a VFO on the airband. That is a good place for it: A and B for repeaters, C to listen to the aircraft.

Every slot has its own VFO and remembers it. So you can put a repeater zone in C and come back later: press **ABC** until C is active and then **V/M**. The airband is still there. It is receive only.

<h2 id="rt-12">12. What it does not do</h2>

- **No digital voice.** On hybrid repeaters you only use the FM side.
- **No SSB voice on 10 m.** I hoped to use it portable on 10 m, but Ferrite 0.9.19 only transmits FM there. SSB is for receiving. If an update changes that, I will write about it.
- **Not a radio for the rain.** For bad weather I take the HD1, which is IP67.

How it compares with my four other handhelds is on the [Portable page](/portable/#handhelds-compared).

<h2 id="rt-13">13. If something goes wrong, and the way back</h2>

I did not need this chapter myself. It is a summary of the Ferrite guide.

| What you see | What to do |
|---|---|
| No answer | Push the plug in firmly, switch the radio off and on, close other programs that use the cable |
| The backup stops halfway | Other USB port, no hub, start again. Nothing has been changed yet |
| Black screen, the installation stopped | The radio is waiting. Leave the cable in and click **Try again** |
| Try again does not work | Radio off, hold the two lower side keys, switch it on and try again |
| A hybrid repeater stays silent | Hold 5 and set the receive tone to Off |

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Back to the stock firmware</p>

1. Battery more than half full, cable connected, Ferrite still on the radio.
2. In Console go to **Firmware**, tab **Back to stock**.
3. Choose your own backup and the **.BTF** file from Radtel.
4. Start it and wait until the radio restarts.
</div>

<h2 id="rt-14">14. Download</h2>

- **My codeplug for Ferrite**: [rt950pro-ferrite-codeplug-2026-12.zip](/assets/files/rt950pro-ferrite-codeplug-2026-12.zip), with the `.ferrite` file, one CSV per zone and a readable channel list.

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Before you use it</p>
It is made for me: an ON3 in Hoboken. **ON0BXL is on its new frequency 439.1375**, which I found in two lists but have not tested on the air yet. Repeaters change, so check every channel against a recent list before you transmit.
</div>

### Sources

- Ferrite: [website](https://ferritefw.dev), [manual](https://ferritefw.dev/manual/) and [source code](https://github.com/FerriteFW/ferrite), version 0.9.19.
- Radtel [download page](https://www.radtels.com/pages/software-download) for the stock firmware.
- Repeater data: ON0.be, RepeaterBook and the SvxLink list of [CQ België](https://cqbelgie.radio-actief.be/svx-link-netwerk-vlaanderen/), December 2026.

73 de ON3VZ

</div>
