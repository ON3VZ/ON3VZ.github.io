---
layout: post
title: "CallPeek: who am I working? At a glance, next to N1MM"
tags: ['CallPeek', 'N1MM', 'N1MM Logger+', 'QRZ', 'Contest', 'Special Event', 'OR80WLD', 'WLD', 'Windows', 'Software', 'Projects']
excerpt: "You type a call into N1MM and press Space. At that moment you want a name, a country and a distance. I built CallPeek, a small free Windows window that shows exactly that, straight from QRZ.com."
topics: ['Tools & Software', 'HF & DX']
description: "CallPeek is a free Windows companion for N1MM Logger+ that shows name, country with flag, real distance, beam heading and local time for every call you type, using the QRZ.com XML service."
keywords: "CallPeek, N1MM Logger+, QRZ.com, QRZ XML, callsign lookup, contest software, special event, OR80WLD, beam heading, distance, Windows, ham radio, ON3VZ"
---
<!-- CALLPEEK 2026-12-12: new post. Revert by deleting this file and the folder assets/images/callpeek/, and remove project card 10 from projects.html (and set the hero badge back to 9 active projects). -->
<style>
/* CALLPEEK post styles, scoped to .cp-article; follows the fresh light/dark tokens */
.cp-article figure { margin: 1.8rem auto 2.2rem; padding: .7rem .7rem .2rem; max-width: 520px; background: var(--c-surface-2); border: 1px solid var(--c-border); border-radius: 14px; box-shadow: 0 8px 28px rgba(0,0,0,.10), 0 2px 6px rgba(0,0,0,.06); }
.cp-article figure img { display: block; width: 100%; height: auto; margin: 0 auto; border-radius: 9px; }
.cp-article figcaption { font-size: .88rem; line-height: 1.5; color: var(--c-text-3); margin: .6rem auto .5rem; max-width: 640px; text-align: center; font-style: italic; }
html[data-mode="dark"] .cp-article figure { box-shadow: 0 8px 28px rgba(0,0,0,.45); }
.cp-article .cp-lead { font-size: 1.22rem; line-height: 1.55; font-weight: 300; color: var(--c-text) !important; max-width: 760px; }
.cp-article .cp-byline { font-family: var(--f-mono); font-size: .8rem; color: var(--c-text-3) !important; margin: 0 0 1.4rem !important; }
.cp-article .cp-cta { display: flex; flex-wrap: wrap; gap: .7rem; align-items: center; margin: 1.4rem 0 1.8rem; padding: 1rem 1.2rem; border: 1px solid var(--c-border); border-radius: 12px; background: var(--c-surface-2); }
.cp-article .cp-btn { display: inline-block; text-decoration: none !important; font-family: var(--f-mono); font-size: .85rem; padding: .5rem .95rem; border-radius: 8px; border: 1px solid var(--c-cyan, #1E6BA8); }
.cp-article .cp-btn--primary { background: var(--c-cyan, #1E6BA8); color: #fff !important; }
.cp-article .cp-btn--ghost { color: var(--c-cyan, #1E6BA8) !important; }
.cp-article .cp-btn:hover { opacity: .85; }
.cp-article .cp-cta-note { font-size: .85rem; color: var(--c-text-3); }
.cp-article .cp-note { border-left: 3px solid var(--c-amber, #B8791A); padding: .6rem 1rem; margin: 1.4rem 0; background: var(--c-surface); border-radius: 0 8px 8px 0; }
.cp-article .cp-note p { margin: 0; }
.cp-article h2 { margin-top: 2.4rem; }
</style>

<div class="cp-article" markdown="1">

<p class="cp-lead">You tune across the band, hear a call, type it into N1MM and press Space. At that moment you want to know three things: what is this person's name, where are they, and how far away is that? I built CallPeek for exactly that moment.</p>
<p class="cp-byline">ON3VZ Kristof Cornelis · December 2026</p>

<div class="cp-cta">
<a class="cp-btn cp-btn--primary" href="https://github.com/ON3VZ/CallPeek/releases" target="_blank" rel="noopener">Download CallPeek</a>
<a class="cp-btn cp-btn--ghost" href="https://github.com/ON3VZ/CallPeek" target="_blank" rel="noopener">Source on GitHub</a>
<span class="cp-cta-note">Free · Windows 10/11 · version 0.3.0 (test release)</span>
</div>

<figure><img src="/assets/images/callpeek/callpeek-on3vz.png" alt="The CallPeek window in the N1MM theme showing ON3VZ: Kristof, Belgium, Hoboken, 2 km, beam 236 degrees, local time, locator JO21ee, CQ 14, ITU 27, LoTW and eQSL" loading="lazy"><figcaption>CallPeek in the N1MM theme, looking up my own call.</figcaption></figure>

## Why?

In May 2027 our club WLD will be on the air with the special event call **OR80WLD**. Several operators will take turns at the radio, and not all of them operate every week. I wanted something that helps them make smooth and friendly QSOs: the name to greet someone personally, the country and distance to get a feel for the path, and the local time to know whether you are calling someone in the middle of their night.

Of course you can look up every call on QRZ.com in your browser. But in a pile-up there is no time for that, and switching windows breaks your rhythm. So it had to be automatic, instant and without a single click.

## What is N1MM Logger+?

**N1MM Logger+** is a free logging program for Windows, written by volunteers and one of the most popular programs worldwide for contests and special events. It logs fast, knows the rules of hundreds of contests, controls your radio and works with several PCs in a network, which is ideal for field days. Our club already uses it, and last summer I built the [N1MM Field Day Tracker](/2026/07/23/n1mm-field-day-tracker/) on top of it.

N1MM can also **send** information to other programs through small network messages (UDP). Every time you type a call and press Space, N1MM can send a message with that call. That is exactly where CallPeek comes in.

## What does CallPeek do?

CallPeek is a small window next to N1MM. As soon as N1MM passes on a call, it shows:

- the **call** and the **first name** in large letters ("GE KRISTOF"), followed by the full name;
- the **country with its flag**, the continent and the **town**;
- the **photo** from the QRZ profile, if there is one;
- the **distance** and the **beam heading**, short path and long path;
- the **local time** at the other end, including daylight saving time;
- the **locator**, the **CQ and ITU zone**, the QSL manager, and whether the station uses **LoTW** or **eQSL**;
- a **Logged** label as soon as the QSO is in the N1MM log.

The data comes from **QRZ.com** through their XML service. You need a QRZ account with an XML Logbook Data subscription; without a subscription QRZ only returns limited data.

### Fast

CallPeek immediately shows what N1MM already knows, such as the country and continent, and fills in the QRZ data within half a second. A call you have seen before appears instantly: CallPeek remembers lookups for a week.

### The real distance, from where you are

N1MM calculates distance and heading from the **country prefix**, so from the centre of a country. For short distances that is not accurate. An example: for ON4BB in Temse, N1MM shows 64 km and 148 degrees. CallPeek uses the real location and shows 17 km and 241 degrees from Hoboken.

You set your own location per call: ON3VZ at home, OR80WLD at the club site. CallPeek sees which call you are using in N1MM and picks the right one. If you operate with a call CallPeek does not know yet, it asks for the locator once.

### Looks like N1MM

There are three themes: dark, light and **N1MM**. The last one uses exactly the colours of the N1MM Entry Window, so both windows look like one program. There is also a compact mode for a small screen or a laptop on a field day, an adjustable text size and an "always on top" option. CallPeek speaks English by default; Dutch is one setting away.

## Secure and unobtrusive

- Your QRZ password is stored **encrypted** by Windows, readable only by your own Windows account.
- CallPeek only talks to QRZ.com over **HTTPS** and by default only listens to your own PC.
- CallPeek **sends nothing on**, not even to other logging programs such as Log4OM. It only listens.
- It uses **its own port** (12062), so other tools such as the WLD Field Day Tracker (port 12060) keep working.
- No telemetry, and updates only come from the CallPeek releases on GitHub.

## Download and install

You need Windows 10 or 11 (64-bit), N1MM Logger+ and a QRZ.com account. No .NET installation and no administrator rights are needed.

1. Go to the **[CallPeek releases](https://github.com/ON3VZ/CallPeek/releases)** and download `CallPeek-win-Setup.exe` from the newest version. Prefer not to install? The same release also has a portable zip, `CallPeek-win-Portable.zip`.
2. Run it. If Windows shows "Windows protected your PC", click **More info** and **Run anyway**. This appears because the program is not (yet) code-signed.
3. CallPeek installs itself and puts a shortcut on your desktop and in the Start menu.
4. At first start the settings open: enter your QRZ login and click **Test login**, then add your call and locator under **My stations**.

After that, updates take care of themselves: CallPeek checks for a new version at startup and every 6 hours, downloads it in the background and installs it when you close the program. Never in the middle of a QSO.

## Setting up N1MM

1. In the N1MM Entry Window, open the menu **Config** and choose **Configure Ports, Mode Control, Winkey, etc...**
2. Open the **Broadcast Data** tab.
3. Tick **External Callsign Lookup** and type `127.0.0.1:12062` in its address field.
4. Want CallPeek to show that a QSO is logged? Add `127.0.0.1:12062` under **Contacts** as well, separated by a space from what is already there.
5. Click **OK**, type a call and press Space.

Not working right away? In CallPeek click the question mark and then **Diagnostics**. You will see whether anything arrives from N1MM, and **Send test packet** tests CallPeek itself.

## What is next?

CallPeek is now at version 0.3.0, a test release. In the coming months I will test it in real contests. Version 1.0.0 should be ready for OR80WLD in May 2027. On the wish list: a button to turn the rotator to the right heading, a "worked before" indicator and a network mode for field days with several PCs.

Feel free to try it and let me know what you think. The source code is open on **[GitHub](https://github.com/ON3VZ/CallPeek)**, and every version is listed in the [changelog](https://github.com/ON3VZ/CallPeek/blob/main/CHANGELOG.md).

<div class="cp-note" markdown="1">
CallPeek is my own free hobby project. It works with N1MM Logger+ and QRZ.com, but it is not an official product of N1MM or QRZ.com.
</div>

73 de ON3VZ

</div>
