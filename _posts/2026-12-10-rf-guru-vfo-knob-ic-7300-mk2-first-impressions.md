---
layout: post
title: "RF.Guru VFO-Knob meets IC-7300 MK2: installation and first use"
tags: ['VFO-Knob', 'RF.Guru', 'Icom', 'IC-7300 MK2', 'Remote control', 'LAN', 'WiFi', 'Bluetooth', 'ADS-B', 'Gadget', 'Christmas gift', 'Beginners']
excerpt: "An early Christmas present to myself: the RF.Guru VFO-Knob. A couple of hours from parcel to tuning my Icom IC-7300 MK2 over the network, then it turned into an aircraft radar, and back again without losing a setting. The story first, the full step by step setup below."
topics: ['Station & Equipment', 'Tools & Software']
description: "Unboxing the RF.Guru VFO-Knob and connecting it to an Icom IC-7300 MK2 over LAN in a couple of hours: first impressions, Bluetooth audio, ADS-B radar, and the full setup step by step."
keywords: "VFO-Knob, RF.Guru, IC-7300 MK2, Icom LAN, unboxing, tuning knob, remote VFO, ESP32-S3, Bluetooth speaker mic, ADS-B radar, ham radio gift, Christmas gift, beginners"
---
<!-- VFO-KNOB 2026-12-10 (story-first rewrite): same URL as the first version (06042b9). Revert with: git revert <this commit>. Delete this file and assets/images/vfo-knob/ to remove the post completely. -->
<style>
/* VFO-Knob post styles, scoped to .vk-article; follows the fresh light/dark tokens */
.vk-article figure { margin: 2rem auto 2.4rem; padding: .7rem .7rem .2rem; max-width: 860px; background: var(--c-surface-2); border: 1px solid var(--c-border); border-radius: 14px; box-shadow: 0 8px 28px rgba(0,0,0,.10), 0 2px 6px rgba(0,0,0,.06); }
.vk-article figure img { display: block; width: 100%; height: auto; margin: 0 auto; border-radius: 9px; }
.vk-article figure.vk-hero { margin-top: 0; max-width: 100%; }
.vk-article figure.vk-small { max-width: 560px; }
.vk-article figure.vk-tall { max-width: 420px; }
.vk-article figcaption { font-size: .88rem; line-height: 1.5; color: var(--c-text-3); margin: .6rem auto .5rem; max-width: 640px; text-align: center; font-style: italic; }
.vk-article .vk-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 1.1rem; margin: 2rem 0 2.4rem; }
.vk-article .vk-pair figure { margin: 0; max-width: none; }
html[data-mode="dark"] .vk-article figure { box-shadow: 0 8px 28px rgba(0,0,0,.45); }
.vk-article .vk-lead { font-size: 1.22rem; line-height: 1.55; font-weight: 300; color: var(--c-text) !important; max-width: 760px; }
.vk-article .vk-byline { font-family: var(--f-mono); font-size: .8rem; color: var(--c-text-3) !important; margin: 0 0 1.4rem !important; }
.vk-article .vk-spoiler { font-size: 1.2rem; font-weight: 600; line-height: 1.45; color: var(--c-text) !important; margin: 1.2rem 0 2rem !important; padding: .9rem 1.1rem; border-left: 4px solid var(--c-amber, #B8791A); background: var(--c-surface-2); border-radius: 0 10px 10px 0; max-width: 760px; }
.vk-article .vk-box { margin: 1.6rem 0 1.8rem; padding: 1rem 1.3rem .4rem; border: 1px solid var(--c-border); border-radius: 12px; background: var(--c-surface-2); }
.vk-article .vk-button { display: inline-block; margin: .4rem 0 1.2rem; padding: .65rem 1.2rem; border-radius: 8px; background: var(--c-amber, #B8791A); color: #FFFFFF !important; font-weight: 600; text-decoration: none !important; }
.vk-article h2 { margin-top: 2.6rem; }
.vk-article h2.vk-guide { padding-top: 1.6rem; border-top: 2px solid var(--c-border); }
.vk-article h3 { margin-top: 2rem; }
@media (max-width: 760px) { .vk-article .vk-pair { grid-template-columns: 1fr; } .vk-article .vk-lead { font-size: 1.1rem; } }
</style>

<div class="vk-article" markdown="1">

<figure class="vk-hero"><img src="/assets/images/vfo-knob/christmas-teaser.jpg" alt="The VFO-Knob in an opened red gift box under a Christmas tree"><figcaption>Santa came early this year.</figcaption></figure>

<p class="vk-lead">It is December, so I treated myself to a radio present, and I did not wait for Christmas. A heavy little metal knob with a round touchscreen, made to tune my Icom IC-7300 MK2 over the network.</p>
<p class="vk-byline">ON3VZ Kristof Cornelis · December 2026</p>

<p class="vk-spoiler">Spoiler: a couple of hours later it was tuning my radio, and it has not left my desk since. A great gadget, and a perfect gift.</p>

## Out of the box: heavy metal

The first surprise is the weight. I expected a gadget; I got a lump of blue, machined metal that sits in your hand like a good paperweight. That weight turns out to be a feature. I have the Standard edition, without the desk stand, and the knob simply stays where I put it. Turn the ring and it does not move a millimetre.

And that ring. It turns smoothly, with just enough resistance to feel like a real VFO. In the middle sits a round colour screen, black and glossy while it sleeps.

<figure><img src="/assets/images/vfo-knob/knob-next-to-ic7300.jpg" alt="The switched-off VFO-Knob on the desk next to the IC-7300 MK2 and a morse key" loading="lazy"><figcaption>Fresh out of the box, next to the radio it was about to control. About the size of the radio's own main dial.</figcaption></figure>

Why did I want one? More and more of my shack runs over the network. My IC-7300 MK2 sits on the LAN, I use software on the PC, and SvxLink lives on my phone. Very handy, but somewhere along the way the knob disappeared. The [VFO-Knob from RF.Guru](https://shop.rf.guru/products/vfo-knob) brings it back: a real dial that talks to your radio over WiFi and runs on its own battery.

It is not only for Icom. The knob loads one firmware at a time, and the list is long: Icom, FlexRadio, AetherSDR, Xiegu, Elecraft K4, online receivers like KiwiSDR and OpenWebRX, SvxLink, a telephone, a clock, the weather, and even an aircraft and a ship radar. When I installed mine there were 24 of them. Inside is a small ESP32-S3 computer with WiFi, Bluetooth, a microphone, an audio jack and a microSD card, all in a housing of 66 mm across and 22 mm high.

## A couple of hours: from parcel to 40 m

I had braced myself for long hours with manuals. It did not come to that. You open vfoknob.com, and the website takes you by the hand from the first second.

<div class="vk-box" markdown="1">
It really comes down to three steps:

1. **Update.** Plug the knob into your computer and click one button on vfoknob.com. Under a minute.
2. **WiFi.** Join the knob's own WiFi network with your phone and pick your home network.
3. **Your radio.** Turn the ring to your radio, tap, and fill in its details on the knob's own web page.
</div>

The first thing the site says is "Just got your VFO-Knob? Update it first." Fair enough. The update page fetched the latest firmware, checked every file, and then asked me to pick the knob in a little browser window. I picked the wrong entry. Instead of an error, I got a polite note: the plug is the wrong way round. The knob has two chips, and the USB-C plug reaches one or the other depending on how you put it in. I turned the plug over, picked the other entry, and less than a minute later the page said done.

Then the screen stayed black, and for a second my heart sank. It turned out the knob just wanted a proper fresh start: off, cable out, twenty seconds, on again. It came up with a battery indicator I had not seen before, and asked for WiFi.

<figure class="vk-tall"><img src="/assets/images/vfo-knob/wifi-setup.jpg" alt="The knob showing WIFI SETUP: join the WiFi network VFOKnob with your phone" loading="lazy"><figcaption>A new knob opens its own WiFi network and tells you exactly what to do.</figcaption></figure>

WiFi was a matter of joining the knob's network with my phone and choosing my home network. Then the knob copied all firmwares onto its SD card, once, and showed me the list. A turn of the ring to Icom, a tap, and it installed itself.

<figure class="vk-tall"><img src="/assets/images/vfo-knob/firmware-icom.jpg" alt="The firmware picker on the knob showing INSTALL Icom 1.34.1" loading="lazy"><figcaption>Turn to choose, tap to install. That is the whole interface.</figcaption></figure>

The radio needed a little attention too: a fixed address on my network and a separate network user for the knob. Then I typed those details into the knob's web page, restarted it, refreshed the page, and there it was.

<figure><img src="/assets/images/vfo-knob/knob-abbree.jpg" alt="The VFO-Knob linked to the IC-7300 MK2 on 7.200 MHz next to an Abbree Bluetooth speaker microphone" loading="lazy"><figcaption>The moment it clicked: my IC-7300 MK2 on the knob, 7.200 MHz on 40 m, with my Abbree Bluetooth microphone paired.</figcaption></figure>

7.200 MHz, 40 m, LSB, the S-meter dancing along with the band. I turned the ring and the radio followed. Tap a digit and the ring tunes in steps of that digit. It sounds like a small thing. Sitting back from the desk with a real dial in your hand while the radio does what you ask, it is not.

Then I remembered the Abbree Bluetooth speaker microphone in my drawer, left over from an earlier experiment. The knob found it, paired it as a headset, and the radio's audio came out of it perfectly. The IC-7300 MK2 in my hand, anywhere in the room. Its PTT button does not key the radio yet (I reported that to RF.Guru), but as a speaker it is a joy.

## Wait, it is also a radar?

Of course I had to try something completely different. Hold a finger on the S-meter, let the knob buzz, and you are back at the firmware list. I turned to ADS-B Radar.

<figure class="vk-small"><img src="/assets/images/vfo-knob/adsb-install.jpg" alt="The firmware picker on the knob showing INSTALL ADS-B Radar 1.34.0" loading="lazy"><figcaption>From radio to radar: one turn of the ring and a tap.</figcaption></figure>

A few seconds later my desk had an air traffic screen. A radar sweep turning over a map with coastlines and airports, and 36 aircraft within 50 nautical miles, each an arrow coloured by its altitude. Tap one and you get the details.

<div class="vk-pair">
<figure><img src="/assets/images/vfo-knob/adsb-radar.jpg" alt="ADS-B radar on the knob at 50 NM with 36 aircraft, coastlines and callsigns" loading="lazy"><figcaption>36 aircraft around my station</figcaption></figure>
<figure><img src="/assets/images/vfo-knob/adsb-card.jpg" alt="Detail card of Transavia TRA78V: A21N PH-YHB, FL302 climbing, 450 knots, squawk 2146" loading="lazy"><figcaption>Transavia TRA78V, climbing through FL302</figcaption></figure>
</div>

Transavia TRA78V, an A321neo, climbing through flight level 302 at almost 2,800 feet per minute, 450 knots, about ten nautical miles from my station. The card said Valencia to Eindhoven, while the aircraft was heading south and still climbing, so I suspect it was the other way round: the route is looked up by callsign afterwards, the position and altitude come straight from the aircraft. I could watch it for hours.

The real test came after that. Would I have to set everything up again for the radio? Gear icon, three seconds, Icom, tap.

<figure class="vk-tall"><img src="/assets/images/vfo-knob/back-on-icom.jpg" alt="The knob back on the Icom firmware showing 7.140 MHz, 40 m, LSB, S5" loading="lazy"><figcaption>Back on the radio straight away, as if nothing happened.</figcaption></figure>

Nothing to set up. The radio, the network user, my password and even the Bluetooth pairing were all still there. The firmware is reinstalled at every switch, but the settings live in their own folder on the SD card. One knob, several lives, a few seconds to change.

## Verdict: why you will want one

A fun, solid, well-built device for a very fair price. The hardware feels premium, the ring is a pleasure, and the software is clearly made by people who know how radio amateurs work. Did AI help to write it? I can only guess, and it does not matter: it is the result that counts. And the setup is a small masterpiece of guidance: the website leads you through every step, checks everything for you, and has you on the air in a couple of hours.

Once you have tuned a networked radio with a real ring in your hand, you do not want to go back. If there is a radio amateur on your Christmas list, this is an easy choice. And if that radio amateur is you, nobody says you have to wait for Christmas.

<a class="vk-button" href="https://shop.rf.guru/products/vfo-knob">See the VFO-Knob at RF.Guru</a>

<div class="vk-box" markdown="1">
*RF.Guru is also my favourite antenna supplier.* My IronWave 6 vertical with its 4:1 unun, the common-mode chokes and line isolator between antenna and radio, and the DC filter behind my power supply all come from them, together with a lot of good advice. You can read how that station came together in [When Theory Meets Practice: How a Layered Setup Keeps My 25 W Clean]({% post_url 2026-10-07-when-theory-meets-practice-clean-25w %}) and [Two Antennas, Two Jobs: What My IronWave Vertical and HyEndFed Sloper Can Do]({% post_url 2026-10-29-ironwave-vs-hyendfed-what-each-antenna-does %}). So when RF.Guru brought out a tuning knob, I did not hesitate long.
</div>

<h2 class="vk-guide">The full setup, step by step</h2>

Want to do the same? Here is everything I did, with the screens you will see. The official guides are on [vfoknob.com/guide](https://vfoknob.com/guide).

### Update first

You need a computer with Chrome or Edge (other browsers and phones cannot reach the knob over the cable) and a USB-C cable that carries data, not only power.

<figure class="vk-small"><img src="/assets/images/vfo-knob/update-popup.png" alt="Pop-up on vfoknob.com: Just got your VFO-Knob? Update it first." loading="lazy"><figcaption>The first thing vfoknob.com asks.</figcaption></figure>

1. Connect the knob to the computer and switch it on with the slide switch on its side.
2. On vfoknob.com click **Update my knob**.
3. Under "1. The firmwares", click **Get the firmwares**. The page downloads the latest release and checks every file. Nothing is written yet.
4. Under "2. The knob", click **Update its setup firmware**. Not "Erase it and make it new": that wipes your settings.
5. In the browser window that pops up, choose **USB JTAG/serial debug unit** and click **Connect**.
6. Wait for "Done". Leave the cable in until then.

<figure><img src="/assets/images/vfo-knob/provision-firmwares.png" alt="The update page with 24 firmwares, all checked, and the two buttons in block 2" loading="lazy"><figcaption>24 firmwares, every file checked before anything is written.</figcaption></figure>

If the list only shows "USB Serial", the plug is in the other way round. The page tells you so itself. Turn the plug over at the knob, wait a few seconds and try again.

<figure class="vk-small"><img src="/assets/images/vfo-knob/provision-wrong-plug.png" alt="The update page saying: the plug is the wrong way round" loading="lazy"><figcaption>The page notices the plug and tells you what to do.</figcaption></figure>

<figure class="vk-tall"><img src="/assets/images/vfo-knob/serial-port-jtag.png" alt="Browser dialog: vfoknob.com wants to connect to a serial port, with USB JTAG/serial debug unit in the list" loading="lazy"><figcaption>The right entry in the browser window.</figcaption></figure>

<figure class="vk-small"><img src="/assets/images/vfo-knob/provision-progress.png" alt="The update page with the knob detected, checked as made by RF.Guru, and the firmware being written" loading="lazy"><figcaption>The page checks the knob is made by RF.Guru, then writes the firmware.</figcaption></figure>

<figure class="vk-small"><img src="/assets/images/vfo-knob/provision-done.png" alt="The update page saying Done: the knob starts the setup firmware" loading="lazy"><figcaption>Done, in under a minute.</figcaption></figure>

If the screen stays dark afterwards: switch the knob off, pull the cable out of the knob, wait twenty seconds and switch it on again. Give a freshly started knob twenty seconds before you touch anything.

### WiFi and the SD card

1. On your phone, open the WiFi settings and join the network **VFOKnob**. It has no password.
2. The knob's WiFi page opens by itself. If it does not, the [setup guide](https://vfoknob.com/guide/setup) has the address.
3. Tap your home network, type its password and tap **Connect**. The knob shows "Joining", then "Connected".

<figure class="vk-tall"><img src="/assets/images/vfo-knob/wifi-phone.jpg" alt="The knob's WiFi page on a smartphone with the list of networks and the password field, network names blurred" loading="lazy"><figcaption>The knob's WiFi page on my phone (network names blurred).</figcaption></figure>

The knob uses 2.4 GHz WiFi. If your router has separate names for 2.4 and 5 GHz, pick the 2.4 GHz one.

The first time it is online, the knob copies all firmwares to its SD card. That takes a few minutes, once. Then the firmware list appears: turn to your radio, tap, and it installs and restarts. On the Icom firmware it shows "NO LINK" at first. That is normal: it does not know your radio yet. It does show the address of its own web page, which you need in step 4.

<figure class="vk-tall"><img src="/assets/images/vfo-knob/sd-card.jpg" alt="The knob copying firmwares to its SD card: 10 of 12, WiFi Test" loading="lazy"><figcaption>The firmwares onto the SD card, once.</figcaption></figure>

<figure class="vk-tall"><img src="/assets/images/vfo-knob/updating.jpg" alt="The knob installing a firmware: UPDATING 67 percent, Do not unplug" loading="lazy"><figcaption>Installing the Icom firmware.</figcaption></figure>

<figure class="vk-tall"><img src="/assets/images/vfo-knob/no-link.jpg" alt="The knob on the Icom firmware showing NO LINK, with its addresses blurred" loading="lazy"><figcaption>NO LINK: not connected to a radio yet (addresses blurred).</figcaption></figure>

### Prepare the IC-7300 MK2

The knob talks to the radio through its LAN socket, in Icom's own network protocol, with no computer in between. On the radio, under **MENU > SET > Network**:

- Set **DHCP** to OFF and give the radio a fixed, free address in your home network, with the same subnet mask as the rest of your network.
- Under **Remote Settings**, check that **Network Control** is ON. The control, serial and audio ports should be 50001, 50002 and 50003, the defaults.
- Create a separate network user for the knob: **Network User2**, with its own name and password, and **Administrator** set to NO. The name is case sensitive.
- Restart the radio so the settings take effect.

<figure class="vk-small"><img src="/assets/images/vfo-knob/ic7300-remote-settings.jpg" alt="IC-7300 MK2 Remote Settings: Network Control ON, Control Port 50001, Serial Port 50002" loading="lazy"><figcaption>Remote Settings on the IC-7300 MK2.</figcaption></figure>

<figure class="vk-small"><img src="/assets/images/vfo-knob/ic7300-user2.jpg" alt="IC-7300 MK2 Network User2 with the user name blurred, password hidden and Administrator NO" loading="lazy"><figcaption>A separate user for the knob, without administrator rights.</figcaption></figure>

Why a separate user? The knob stores its password, so it is better that your main password lives nowhere else. Note that the radio accepts only one remote program at a time, so close RS-BA1, wfview or similar before you connect the knob.

At the time of writing, the VFO-Knob guide lists the IC-7300MK2 as supported but not yet tested on the radio itself. Mine connected on the first try. If you try it too, the knob's web page has a report button to share your experience with the makers.

### Link the knob to the radio

1. In a browser on your computer, open the address the knob shows on its screen.
2. Choose your own password for the knob (8 to 32 characters) and sign in with "admin" and that password. Until you do this, the knob does nothing over the network. Your browser will call the page "not private": that is normal for a device on your home network.
3. Under **Icom radios**: give the radio a name, type its fixed address as host, keep port 50001, and enter the user name and password of Network User2. Tick **In use**.
4. Click **Save**, then restart the knob.

<figure class="vk-small"><img src="/assets/images/vfo-knob/knob-password.png" alt="The knob's configuration page asking to choose a password" loading="lazy"><figcaption>First your own password, then everything else.</figcaption></figure>

<figure class="vk-small"><img src="/assets/images/vfo-knob/config-icom.png" alt="The Icom radios block on the configuration page, with the address and user name blurred" loading="lazy"><figcaption>The radio's details on the knob's web page (address and user name blurred).</figcaption></figure>

Once connected, the same web page also shows a live page of your radio, with frequency, S-meter, band, mode, filter and more.

<figure class="vk-tall"><img src="/assets/images/vfo-knob/radio-page-ic-7300mk2.png" alt="The VFO-Knob web page showing the IC-7300MK2 connected on 7.148 MHz LSB with band, mode, filter, AGC, preamp and power controls" loading="lazy"><figcaption>The radio page in the browser. Transmitting only happens with the knob itself.</figcaption></figure>

If it does not connect straight away: check that you saved and restarted the knob, that the radio was restarted after creating the user, that no other remote program is running, and that the user name and password match exactly. The status block at the top of the knob's web page helps: a "Connects" counter stuck at 0 means the knob does not reach the radio, a "Rejects" counter above 0 means the radio does not accept the user name or password.

### Audio and Bluetooth

<figure class="vk-small"><img src="/assets/images/vfo-knob/config-audio.png" alt="VFO-Knob configuration page, Audio section" loading="lazy"><figcaption>My audio settings.</figcaption></figure>

I set **Transmit with** to the radio's own microphone: the knob then only keys the radio, like a foot switch, and leaves the radio's audio settings alone. I also ticked **Hold the PTT to transmit**, so the radio only transmits while my finger is on the button.

To transmit with the knob's own microphone on the IC-7300 MK2, set DATA OFF MOD (and DATA MOD) to LAN on the radio yourself; the knob does not switch that on this radio yet. And set a transmit time-out on the radio, as the makers advise, so a lost connection can never leave you transmitting.

The knob has no loudspeaker inside. Audio goes to the 3.5 mm jack or to a Bluetooth headset or speaker. Pairing is done on the web page with **Find headsets and speakers**.

<figure class="vk-small"><img src="/assets/images/vfo-knob/config-bluetooth.png" alt="VFO-Knob configuration page, Bluetooth section with an Abbree speaker microphone connected as headset" loading="lazy"><figcaption>My Abbree, connected as a headset.</figcaption></figure>

### Switching firmware, updates and holidays

To switch firmware on the Icom firmware, hold a finger on the S-meter until the knob clicks, then keep holding until it buzzes and asks "FIRMWARE?". Turn the ring to confirm. On ADS-B Radar, hold the gear icon at the bottom for three seconds instead. For the radar, set its centre point (your station or an airport code such as EBAW) on its own web page.

The knob checks for new firmware every 24 hours and updates from its web page.

<figure class="vk-small"><img src="/assets/images/vfo-knob/config-firmware.png" alt="VFO-Knob configuration page, Firmware section with running and latest version" loading="lazy"><figcaption>Firmware updates from the web page.</figcaption></figure>

It remembers up to four WiFi networks and joins whichever is in range, so you can add your phone's hotspot for a holiday home. Set the hotspot to 2.4 GHz first: on an iPhone turn on **Maximize Compatibility**, on a Samsung choose **Band > 2.4 GHz** in the hotspot settings. Then click **Add a network** on the knob's web page, type the hotspot name and password, and click **Save**. Online receivers, SvxLink and the radar work fine on a hotspot. A radio at home does not: the knob and an Icom must be on the same network.

<figure class="vk-small"><img src="/assets/images/vfo-knob/config-wifi.png" alt="VFO-Knob configuration page, WiFi section with one connected network, name blurred" loading="lazy"><figcaption>Up to four WiFi networks (my home network name blurred).</figcaption></figure>

Next on my list: transmitting through the knob, and SvxLink with a real dial.

73 de ON3VZ

</div>
