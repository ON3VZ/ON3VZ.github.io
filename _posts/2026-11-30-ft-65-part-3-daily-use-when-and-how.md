---
layout: post
title: "Part 3/3 · Yaesu FT-65E From Scratch: Daily Use, Which Bank When, Scanning, EchoLink and 1750 Hz"
tags: ['Yaesu', 'FT-65', 'Handheld', 'FM', 'Repeaters', 'Scanning', 'EchoLink', 'SvxLink', '1750 Hz', 'VHF', 'UHF', 'Beginners']
excerpt: "The channels and settings are in the radio. Now the part that matters: what to press in real situations. At home, on the train, on holiday, on the SvxLink network, connecting to EchoLink, finding activity with a band scan, and what to do when a repeater stays silent."
topics: ['VHF/UHF & Digital Voice']
series: 'FT-65'
series_part: 3
series_total: 3
description: "Yaesu FT-65E part 3: daily use, which bank when, testing a repeater, scanning for activity, SvxLink, EchoLink and the 1750 Hz tone burst."
keywords: "Yaesu FT-65E, FT-65, daily use, memory banks, scanning, repeaters, SvxLink, EchoLink, 1750 Hz, handheld, beginners"
---
<!-- FT65-PART3 2026-11-30: new post. Revert by deleting this file -->
<style>
/* FTM510D post styles, scoped to .fx-article; follows the fresh light/dark tokens */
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

[Part 1](/2026/11/30/ft-65-part-1-banks-and-download/) built the channel list and the banks, [Part 2](/2026/11/30/ft-65-part-2-every-setting-explained/) explained every setting. This last part is about using it: real situations, and exactly which keys to press.

## The keys you need

| Key | What it does |
|---|---|
| **V/M** | Switches between VFO (free frequency) and Memory (your channels) |
| **#BAND** (hold) | In Memory: choose a bank. In VFO: choose a scan range |
| **▲ / ▼** | Next or previous channel. **Hold** to start scanning |
| **F** (hold) | Enter Set Mode |
| **P1 to P4** | Short press: recall what is stored (never hold) |
| **MONI/T.CALL** (side) | Sends the 1750 Hz tone burst |
| **PTT** | Transmit. Also stops a scan without transmitting |

In Memory mode you can also type a channel number on the keypad to jump straight to it.

## Choosing a bank

<div class="fx-how" markdown="1">
<p class="fx-how-label">Select a bank</p>
1. Press **V/M** until you see a channel name (Memory mode).
2. **Hold #BAND**, then press **▲** or **▼** until the display shows the bank you want, for example BANK 1.
3. Press **V/M** briefly. Now **▲** and **▼** only step through the channels of that bank.

**Back to all channels:** hold **#BAND**, choose **NO BANK**, press **V/M**.
</div>

| Bank | Use it when |
|---|---|
| 1 Antwerp | At home and around Antwerp |
| 2 Waasland | West of the Scheldt, Sint-Niklaas, Dendermonde |
| 3 Brussels-Leuven | A day in Brussels or Leuven |
| 4 Kempen-Limburg | Towards Turnhout, Hasselt, Genk |
| 5 Coast-West | At the coast, in West Flanders and western Hainaut |
| 6 Ardennes | On holiday in the Ardennes |
| 7 East Cantons | Eupen, Malmedy, the Hautes Fagnes |
| 8 Route West | Travelling Antwerp to Ghent to the coast |
| 9 Route South | Travelling Antwerp to Brussels to Namur to the Ardennes |
| 10 SvxLink | Listening to the linked network from anywhere |

## Situation 1: at home, what is happening?

1. Choose **bank 1**.
2. **Hold ▲** to start scanning.
3. The scan stops on a signal, the display lights up and you hear the beep. With Scan Resume on Busy, it stays until the over ends and then moves on.
4. Want to reply? Press **PTT** once to stop the scan (this does not transmit), wait for the other station to finish, then call.

To stop scanning without staying anywhere, press **PTT** or **V/M**.

## Situation 2: testing a repeater

The first time you use a repeater, or after programming, test it like this:

1. Select the channel.
2. **Listen first** for 10 seconds. If a QSO is going on, wait.
3. Press PTT, say "ON3VZ test", release.
4. **Good:** you hear the repeater straight back, a short tail of noise, a beep, or a brief carrier.
5. **Nothing:** see the troubleshooting section at the end.

On a repeater with a **\*** (SvxLink), your test goes out on the whole network. Keep it very short, or better: listen and make a real call instead.

## Situation 3: on the move

On the train to the coast I choose **bank 8**, on the way to the Ardennes **bank 9**. The repeaters are roughly in travel order. I scan the bank, and when I want to call I pick the repeater that was loudest in the last few minutes. If the scan keeps stopping on a repeater that is now far behind me, I simply step on.

On holiday I switch to the **region bank** for where I stay (bank 6 for the Ardennes) and leave the radio scanning that bank.

## Situation 4: the SvxLink network

Choose **bank 10** and scan. You hear the linked network through whichever SvxLink repeater you reach. When you call on one of them, you are heard on all of them.

Good habits on a linked network:

- Wait a second after pressing PTT before you speak. The link needs a moment to open all repeaters.
- Leave a pause between overs, so someone on another repeater can break in.
- Keep test calls to a minimum.

## Situation 5: one key to the club or the local repeater

- **P1** (short press): WLD 2m, the club frequency.
- **P2** (short press): ON0AND, my local repeater.
- **F** then **P1**: the Home channel of the band you are on.

## Situation 6: finding activity outside my channels

The banks only scan what I already know. To discover something new, I use the scan ranges from Part 2.

<div class="fx-how" markdown="1">
<p class="fx-how-label">Band scan with PMS</p>
1. Press **V/M** to go to VFO.
2. **Hold #BAND** and choose the range with **▲** or **▼**: **PMS-1** for 2 m (144.500 to 145.800) or **PMS-2** for 70 cm (430 to 440).
3. Press **F**, then **#BAND** to start the scan.
4. Stop with **PTT**.
</div>

Found something interesting? Write down the frequency and add it to the file on the computer, so file and radio stay the same.

## Situation 7: a channel that keeps stopping the scan

Sometimes a channel stops the scan all the time: a repeater with constant noise, or a frequency shared with digital traffic. Take it out of the scan, but keep it as a channel.

1. Select the channel.
2. Press **P3**: the SKIP item opens.
3. Set it to skip with **F** and **▲/▼**, then press **PTT** to save.

A skipped channel shows a small icon under the channel number. You can still select it by hand.

## Situation 8: connecting to EchoLink

With EchoLink a repeater connects you to another repeater or station over the internet. You need a repeater that has EchoLink, and the node number of where you want to go.

<div class="fx-how" markdown="1">
<p class="fx-how-label">Connect with a DTMF memory</p>
1. Go to a repeater with EchoLink, for example ON0AND.
2. Listen first. The repeater must be free.
3. Hold **PTT**, press **1** to **4** (the DTMF memory of the node you want) and release. With DTMF Mode on Auto, the radio sends the whole number by itself.
4. Wait. The repeater usually announces that the connection is made.
5. Give your callsign and call as usual.
6. **Disconnect:** hold PTT and press **#**. Some repeaters use another code, such as 73 or ##.
</div>

Two things to know:

- **Manual digits:** to send a node number that is not in memory, or a single **#**, press **P4** (DTMF SET) and switch the mode to **Manual**. Then every key sends just its own digit while you hold PTT.
- **SvxLink repeaters** often need a module to be activated first (often **2#**) before they accept a node number. The exact codes differ per repeater: ask the sysop or check the club website.

## Situation 9: a repeater that needs 1750 Hz

Most Belgian repeaters open with a CTCSS tone, which the FT-65 sends automatically on every channel from Part 1. Some older repeaters, especially abroad, open on a short **1750 Hz tone burst** instead.

1. Select the repeater.
2. Press and hold the **MONI/T.CALL** key on the side for about a second. The radio transmits the 1750 Hz tone.
3. Release it. The repeater should now be open: call with **PTT** as usual.

Because this key is set to 1750 Hz, it no longer works as a monitor key. For me that is fine.

## Troubleshooting

| Problem | Check |
|---|---|
| The repeater does not come back | Shift direction (Minus, or Plus for the 430 MHz repeaters), the tone (CTCSS Encode), and whether you are in range. Try from a window or outside. |
| I hear the repeater but it does not hear me | Usually the tone. Compare with ON0.be or the club website. |
| People say I sound quiet, or very loud and distorted | Wide or narrow is set the wrong way for that repeater. |
| A carrier but no audio | Digital traffic (C4FM, DMR, D-STAR) on that frequency. Skip the channel in the scan. |
| The scan never stops | The squelch is too high, or Scan Resume is not on Busy. |
| The scan stops everywhere | A noisy channel: skip it. Or the squelch is set too low. |
| P1 or P2 now goes somewhere else | The key was held instead of pressed. Write the file to the radio again. |
| EchoLink does not react | Is the node online (echolink.org)? Is DTMF on Auto? Try speed 100 ms. Does the repeater need a module code first? |

## Wrapping up

The FT-65E is a simple radio, and that is exactly its strength. With a clean list, banks that match how and where you travel, and a few keys you know by heart, it is quicker to use than many expensive radios. And because everything lives in one file on the computer, the next change is a five-minute job.

The file is in [Part 1](/2026/11/30/ft-65-part-1-banks-and-download/). Adapt it to your own area, check every repeater, and enjoy the bands.

73 de ON3VZ

</div>
