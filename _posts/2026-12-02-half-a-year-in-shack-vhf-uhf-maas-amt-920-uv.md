---
layout: post
title: "Half a Year In: Cleaning Up the Shack VHF/UHF Radio, an Old Maas AMT-920-UV That Still Works Brilliantly"
tags: ['Maas', 'AMT-920-UV', 'Wouxun', 'KG-UV920P', 'FM', 'Repeaters', 'CTCSS', 'SvxLink', 'VHF', 'UHF', 'Shack', 'Beginners']
excerpt: "After the FT-65 handheld and the FTM-510DE in the car, the last radio on the list: the dual-band set in the shack. What I found after half a year, the rules I used, which repeaters I can really reach from Hoboken with an X50 at 9 m, the settings worth changing, and why this old box still earns its place."
topics: ['VHF/UHF & Digital Voice', 'Station & Equipment']
description: "Cleaning up the Maas AMT-920-UV, a Wouxun KG-UV920P, in the shack: repeaters reachable from Hoboken with an X50, a new channel list, scan groups and settings."
keywords: "Maas AMT-920-UV, Wouxun KG-UV920P, dual band, VHF, UHF, FM repeaters, CTCSS, SvxLink, X50 antenna, channel list, scan groups"
---
<!-- AMT920UV 2026-12-02: new post. Revert by deleting this file, assets/images/amt920uv/ and assets/files/amt920uv-on3vz-2026-12.kg -->
<style>
/* AMT920UV post styles, scoped to .fx-article; same as the FT-65 and FTM-510DE posts */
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

I have been licensed for about half a year now. In that time every radio in the house collected channels the way a kitchen drawer collects batteries: a repeater someone mentioned on a net, a test frequency, a club channel from an event, a setting changed once and never changed back. Everything still worked, more or less. But I could no longer explain why a channel was set the way it was.

So this autumn I went through all of them, one radio at a time:

- the **Yaesu FTM-510DE** in the car, in the [FTM-510DE series](/2026/11/23/ftm-510de-part-1-backup-firmware-every-setting/), with a clean channel list and zones on the SD card in [Part 2](/2026/11/23/ftm-510de-part-2-repeaters-channels-zones/);
- the **Yaesu FT-65E** handheld, in the [FT-65 series](/2026/11/30/ft-65-part-1-banks-and-download/), with [every setting explained](/2026/11/30/ft-65-part-2-every-setting-explained/) and [daily use](/2026/11/30/ft-65-part-3-daily-use-when-and-how/);
- the **Baofeng DM-1801 Pro** for FM and DMR, in the [DM-1801 Pro setup](/2026/10/29/dm1801pro-part-1-setup/), where the repeater master list started;
- and on HF the [IC-7300 settings for every situation](/2026/11/02/ic-7300-mk2-settings-for-every-situation/) and the [FT-450D series](/2026/12/02/ft-450d-part-1-front-panel-menu-first-settings/) for the portable station.

One radio was left: the dual-band set on the desk in the [shack](/shack/). A **Maas AMT-920-UV** feeding a **Diamond X50** at about 9 m above the garden in Hoboken. It is not a new radio. No colour screen, no Bluetooth, no digital modes, no app. But it simply does its job, day after day. An old beast that works brilliantly. It deserved the same clean-up as the others.

<figure>
<img src="/assets/images/amt920uv/radio-shack.jpg" alt="Maas AMT-920-UV in the shack, side A on WLD 2m, side B on *ON0BXL" loading="lazy">
<figcaption>The Maas AMT-920-UV on the desk after the clean-up: side A on the club frequency WLD 2m, side B on *ON0BXL.</figcaption>
</figure>

## First, a useful discovery: Maas is Wouxun

The programming software that came with the radio opens with the title **KG-UV920P**. That is a Wouxun model number. The Maas AMT-920-UV is a rebadged **Wouxun KG-UV920P**, and that helps a lot:

- the Wouxun **KG-UV920P** programming software works with it;
- **CHIRP** has a driver for the KG-UV920P as well (marked as beta, so keep a backup);
- manuals, forum threads and tips for the Wouxun apply to the Maas.

<div class="fx-note" markdown="1">
**Tip:** if your radio carries a brand you cannot find much about, look at the title bar of its programming software or the model code inside the battery or on the label. Many budget radios are sold under several names.
</div>

## When the cable suddenly stops working

The programming cable had always worked on the same COM port. This time the radio switched off and on again as soon as the software tried to read it, and the connection failed.

The fix in my case was almost embarrassingly simple: I unplugged everything and plugged it back in, **in the right order**. USB cable into the PC first, radio off, programming cable into the microphone socket, radio on, and only then **Read**. If that does not help, work through this list:

<div class="fx-how" markdown="1">
<p class="fx-how-label">Cable checklist</p>
1. **Switch the radio off before you plug in the cable.** The cable goes into the microphone socket (RJ-45). Plug it in, switch the radio on, and only then click **Read**. Do not touch the radio while it reads.
2. **Push the plug in until it clicks.** A half-seated RJ-45 plug gives exactly this behaviour: the link drops and the radio resets.
3. **Check the driver.** Press Windows key + X, open **Device Manager**, expand **Ports (COM & LPT)**. A yellow triangle, "Code 10" or "PL2303HXA PHASED OUT" means Windows Update replaced the cable driver. Roll it back under Properties, tab Driver.
4. **Restart the programming software after every change.** Many older programs only scan the COM ports when they start. If the port you need is not in the list, close the program, unplug and replug the cable, and start it again.
5. **Pick a low port number.** Some older software only shows COM1 to COM4. In Device Manager: right-click the port, Properties, tab Port Settings, Advanced, and set the COM port number to COM3.
</div>

## What I found after half a year

The radio held **17 channels**. Reading them back in the software was a little embarrassing:

<figure>
<img src="/assets/images/amt920uv/before-memories.png" alt="KG-UV920P software showing the 17 old channels" loading="lazy">
<figcaption>Before: 17 channels, grown over half a year. Look at channel 3, channel 14 and channels 15 and 17.</figcaption>
</figure>

- **Channel 3, "ON0AN An", was not ON0AN at all.** It was on 438.650, which is **ON0BEL**. Somewhere along the way I had typed the wrong name, and it was on Middle power while everything else was on High.
- **Channel 14, ON0BXL, had the wrong tone:** 254.1 Hz instead of **131.8 Hz**. With that tone the repeater should not even open.
- **ON0ORA was in twice**, once as ON0ORA and once as ORA_SVX, identical in every field.
- **Three mixed repeaters programmed as plain FM channels:** ON0ANR (145.7625), ON0SNW and ON0DP carry digital traffic as well. Without any filtering, an FM-only radio turns that into noise.
- An old **club simplex channel** I no longer use.
- In the VFO settings, **side B had a minus shift switched on**. Tune the VFO to a simplex frequency, press PTT, and you transmit 600 kHz lower without noticing.
- The **tuning step was 5 kHz**, while Belgian repeaters sit on a 12.5 kHz raster (145.6375, 438.9875, and so on).

Nothing dramatic. But exactly the kind of small mess that makes you think a repeater is dead when it is your own channel that is wrong.

## The rules: the same as for the other radios

I used the same design rules as for the handheld, with one exception for this radio. The rules are explained in detail in [FT-65 Part 1](/2026/11/30/ft-65-part-1-banks-and-download/), so here is the short version:

1. **Pure FM repeaters first.** A repeater that shares its frequency with C4FM, DMR or D-STAR sends digital traffic that an FM radio can only play as noise.
2. **The tone on transmit only.** Enc QT/DQT gets the repeater tone, Dec QT/DQT stays on **None**. I would rather hear a little noise than miss a call because a repeater does not send its tone back.
3. **SvxLink repeaters start with a star:** \*ON0BXL, \*ON0ORA, \*ON0DEN. One glance and you know the whole network hears you.
4. **Eight-character names**, with V or U when a site has both bands: ON0ZK V, ON0ZK U1, ON0UBA V. Where the name is too long for a space, the band goes straight after it: ON0DEN2m.
5. **The club frequency always on side A.** The radio has two sides. Side A stays on **WLD 2m (144.675)**, my club's simplex frequency. Side B is for the repeaters.

### The exception: mixed repeaters with tone squelch

Some strong repeaters around me run **FM and C4FM** on the same frequency: ON0UBA on the Zuidertoren in Brussels, ON0RCL in Leuven, ON0WAL in Walem and ON0DP in Boom. On the handheld I left them out. In the shack I wanted them, because they are among the best placed repeaters in the region.

The trick is the **CTCSS tone on receive**. A repeater that sends its 131.8 Hz tone back when it repeats an FM signal gives you something to filter on, because digital C4FM traffic carries no CTCSS tone. So for these channels only, I set **Dec QT/DQT to 131.8** as well:

- someone talks in **FM**: the repeater sends the tone, my squelch opens, I hear them;
- someone talks in **C4FM**: no tone, my squelch stays closed, no noise.

ON0UBA and ON0RCL are listed with 131.8 on both input and output. For ON0WAL and ON0DP I could not confirm it, so those two are a test. It only works when the repeater really sends the tone back. If the S-meter moves during a clear FM conversation but you hear nothing, that repeater does not send its tone: set Dec back to None for that channel and accept the occasional burst of digital noise.

It does **not** work for ON0AN on 439.350 at the Bosto tower. That repeater shares its frequency with DMR and sends **no** tone on 70 cm, so there is nothing to filter on. It stays out. ON0ANR (145.7625) stays out for now as well: the club lists 131.8, a club news item mentions 67 Hz, and I want to be sure before I program it.

### One more check: ON0LIR

One question came up during the check: **is ON0LIR in Lier a mixed repeater?** An old channel name in my car radio said "DSTR". I checked the UBA data, the ON0.be list and RepeaterBook (updated in February 2026). All three list it as plain FM with 131.8 Hz, so it stays.

## Which repeaters can I really reach from here?

A shack radio has one big advantage over a handheld: it never moves. So the question is simple: what can I work from **this** antenna, at **this** height, with **50 W**?

I started from what already works. ON0AND, ON0BEL, ON0WL, ON0LIR, ON0KVG, ON0HRT, ON0BXL, ON0ORA and ON0DEN are the same set as the home bank in the FT-65, and they were already in this radio. ON0DEN also has a 2 m repeater on 145.6125, only 23 km away, so that one is in too.

For Brussels and the area around it I used a simple estimate: the **radio horizon**. VHF and UHF travel more or less in a straight line, so the higher both antennas are, the further they can see each other. A rule of thumb:

<div class="fx-how" markdown="1">
<p class="fx-how-label">Radio horizon, rule of thumb</p>
**distance (km) ≈ 4.12 × ( √ height of my antenna + √ height of the repeater antenna )**, heights in metres above sea level.

For ON0BXL in Vorst: my antenna at about 14 m, the repeater antenna at about 128 m (73 m site plus 55 m mast). 4.12 × (3.7 + 11.3) ≈ **62 km**. The real distance is **40 km**, so ON0BXL is well inside my horizon. 
</div>

The site height and antenna height of every Belgian repeater are in the ON0.be list. ON0KVG and ON0HRT already work for me at about 80 to 85 % of their horizon distance, so I added everything up to roughly that level:

<div class="fx-table" markdown="1">

| Repeater | Where | Distance | Horizon | Result |
|---|---|---|---|---|
| ON0ZK | Averbode | 28 km | 58 km | added (2 m and two 70 cm channels) |
| ON0BT | Brussels | 35 km | 55 km | added |
| ON0MSF | Ixelles | 40 km | 56 km | added |
| ON0BTS | Wavre | 57 km | 65 km | added, borderline |
| ON0UBA | Brussels, Zuidertoren | 35 km | 70 km | added (2 m and 70 cm), with tone squelch |
| ON0RCL | Leuven | 40 km | 63 km | added, with tone squelch |
| ON0GAL, ON0PAJ | Galmaarden | 52 km | 61 km | not added, listen first |
| ON0TLO | Zichem | 48 km | 46 km | not added (and linked to ON0BEL anyway) |
| ON0HAL | Halle | 50 km | 49 km | not added, listen first |
| ON0BA | Boutersem | 58 km | 54 km | not added, listen first |
| \*ON0HOE | Hoegaarden | 58 km | 58 km | not added, listen first |

</div>

This is an estimate, not a guarantee. Buildings, trees and the shape of the land change the picture, and a city like Antwerp is full of buildings. The only real test is on air. And **Zaventem** needs no channel of its own: ON0BEL is a simulcast network, so Schoten, Zaventem, Zichem and other sites all transmit on the same 438.650.

## The new channel list

<figure>
<img src="/assets/images/amt920uv/after-memories.png" alt="KG-UV920P software showing the 22 new channels" loading="lazy">
<figcaption>After: 22 channels. The club frequency first, then the FM repeaters by band, the SvxLink repeaters, and at the end the mixed repeaters with 131.8 in the Dec column.</figcaption>
</figure>

<div class="fx-table" markdown="1">

| CH | Name | Output | Input | Enc (TX) | Dec (RX) | W/N |
|---|---|---|---|---|---|---|
| 1 | WLD 2m | 144.675 | simplex | none | none | Wide |
| 2 | ON0HRT | 145.725 | 145.125 | 79.7 | none | Narrow |
| 3 | ON0BT | 145.675 | 145.075 | 131.8 | none | Wide |
| 4 | ON0ZK V | 145.6375 | 145.0375 | 131.8 | none | Wide |
| 5 | ON0AND | 438.9875 | 431.3875 | 131.8 | none | Narrow |
| 6 | ON0BEL | 438.650 | 431.050 | 131.8 | none | Wide |
| 7 | ON0WL | 438.775 | 431.175 | 79.7 | none | Wide |
| 8 | ON0LIR | 439.2875 | 431.6875 | 131.8 | none | Narrow |
| 9 | ON0KVG | 439.3875 | 431.7875 | 131.8 | none | Narrow |
| 10 | ON0MSF | 439.275 | 431.675 | 131.8 | none | Wide |
| 11 | ON0BTS | 438.750 | 431.150 | 131.8 | none | Wide |
| 12 | ON0ZK U1 | 438.825 | 431.225 | 131.8 | none | Wide |
| 13 | ON0ZK U2 | 439.200 | 431.600 | 131.8 | none | Wide |
| 14 | \*ON0BXL | 439.550 | 431.950 | 131.8 | none | Narrow |
| 15 | \*ON0ORA | 438.800 | 431.200 | 131.8 | none | Wide |
| 16 | \*ON0DEN | 439.0375 | 431.4375 | 79.7 | none | Narrow |
| 17 | ON0UBA V | 145.750 | 145.150 | 131.8 | **131.8** | Wide |
| 18 | ON0UBA U | 439.225 | 431.625 | 131.8 | **131.8** | Wide |
| 19 | ON0RCL | 438.850 | 431.250 | 131.8 | **131.8** | Wide |
| 20 | ON0DEN2m | 145.6125 | 145.0125 | 79.7 | none | Wide |
| 21 | ON0WAL | 439.075 | 431.475 | 131.8 | **131.8** | Wide |
| 22 | ON0DP | 145.7875 | 145.1875 | 131.8 | **131.8** | Wide |

</div>

Every channel: power **High**, Mute Mode **QT**, Scrambler and Compander **OFF**, Scan Add **ON**. Dec QT/DQT is **None** everywhere except on the four mixed repeaters. For the Brussels repeaters and the new ones at the end I could not confirm wide or narrow, so they are on Wide for now. If you sound distorted, try Narrow; if you sound quiet, try Wide.

## Scan groups: the radio's version of zones

This radio has no banks or zones. It has one long list of 999 channels and **four scan groups**, each a range from one channel number to another. So the order of the list does the work:

<div class="fx-how" markdown="1">
<p class="fx-how-label">Scan Group tab</p>
- **Group 1 (active):** CH-002 to CH-022, all repeaters
- **Group 2:** CH-002 to CH-013, the normal FM repeaters only
- **Group 3:** CH-014 to CH-016, the SvxLink repeaters only
- **Group 4:** CH-017 to CH-022, the mixed repeaters and ON0DEN 2 m
</div>

<figure>
<img src="/assets/images/amt920uv/after-scan-groups.png" alt="Scan Group tab with four groups" loading="lazy">
<figcaption>Scan group 1 covers every repeater and leaves the club channel out, because side A is already sitting on it.</figcaption>
</figure>

## Settings worth changing

Most settings were fine. These are the ones I changed, and two I deliberately left alone.

<div class="fx-table" markdown="1">

| Where | Setting | Was | Now | Why |
|---|---|---|---|---|
| Configuration | SC-REV | SE | **CO** | SE stops the scan on a signal and stays there. CO stops while someone talks and carries on when it goes quiet: exactly what you want for side B. |
| Configuration | TOT | 2 min | **3 min** | Same as the FT-65. Two minutes is short for a relaxed QSO. |
| VFO Settings | Work CH B | CH-005 | **CH-002** | Side B starts on the first repeater. Side A stays on CH-001. |
| VFO Settings | STEP A and B | 5K | **12.5K** | The Belgian channel raster. |
| VFO Settings | SFT-D on B | Minus Shift | **OFF** | No hidden shift in the VFO. |
| VFO Settings | VFO frequencies | random | **145.500 / 433.500** | The calling frequencies, as a neutral starting point when I switch to VFO. |

</div>

Left alone, on purpose:

- **PTT-ID BOT.** It sounds as if the radio sends a DTMF ID at the start of every transmission. It only does that when **ANI-SW** is on, and ANI-SW is **OFF**. This radio has no "off" for PTT-ID, so ANI-SW is the switch that matters.
- **RC-SW OFF** and **RC STOP** on the Remote Settings tab. Many of these radios can be stunned or killed remotely with a DTMF code. That is useful for a fleet of commercial radios. For a ham radio in the shack, it stays off.

## How I loaded it, safely

<div class="fx-how" markdown="1">
<p class="fx-how-label">Step by step</p>
1. **Read and save the old setup first.** Radio off, cable in the microphone socket, radio on, **Read**, then **File > Save As** with a name like `AMT920_old.kg`. That file is your way back.
2. **Open the new file** with **File > Open** and check every tab: Main Memory Group, Configuration Settings, VFO Settings, Scan Group.
3. **Compare with the old file.** I put the screenshots side by side and checked every repeater that is in both: frequency, input, tone, W/N. The only differences should be the ones you made on purpose.
4. **Write**, and do not touch the radio until the software says **Write OK**.
5. **Put the microphone back** and test: side A on WLD 2m, side B on ON0AND, ON0BEL and \*ON0BXL with a short "ON3VZ test".
</div>

<figure>
<img src="/assets/images/amt920uv/write-ok.png" alt="Write to radio: WriteOK" loading="lazy">
<figcaption>The most satisfying dialog box in the hobby.</figcaption>
</figure>

## Download

My file for the KG-UV920P software, if you want a starting point: [amt920uv-on3vz-2026-12.kg](/assets/files/amt920uv-on3vz-2026-12.kg). It is made for Hoboken with an antenna at 9 m. Check which repeaters you can actually reach from your own location, and always save your own setup first.

## Check your own radio

After four radios, this is my short list. It takes an evening, and you will be surprised what you find.

- Read the radio and **save a backup** before you change anything.
- Look for **duplicates** and **names that do not match the frequency**.
- Check every **tone** against a current list (ON0.be, RepeaterBook, or the club that runs the repeater).
- For repeaters that **share the frequency with digital modes**: use tone squelch if the repeater sends its tone back, otherwise leave them out of an FM-only radio.
- Set the **step to 12.5 kHz** and switch off any **shift in the VFO**.
- Use the **tone on transmit only**, unless you have a reason not to (like the mixed repeaters above).
- Look at **scan resume**: carrier mode is usually what you want.
- Switch off **remote kill, stun and automatic ID** if the radio has them.
- Write, then **test on air**. A repeater that answers is the only real proof.

Old radio, clean list, and it still does exactly what it always did: work. 73 de ON3VZ.

</div>
