---
layout: post
title: "Je HamClock lezen: elk vak, elk getal uitgelegd met echte schermen"
date: 2026-12-12
permalink: /nl/hamclock-scherm-lezen/
lang: nl
alt_lang_url: /2026/12/12/how-to-read-your-hamclock-screen/
alt_lang: en
description: "Hoe lees je een HamClock: elk vak, elke parameter en elk getal uitgelegd, met echte schermen en uitgewerkte voorbeelden voor beginners. Nederlandse versie."
keywords: "HamClock, scherm lezen, SFI, Kp, A-index, DRAP, VOACAP, Live Spots, PSKReporter, bandcondities, DX cluster, POTA, beginners, Nederlands"
---
<!-- HAMCLOCK-NL 2026-12-13: Dutch version of the post "How to Read Your HamClock". Revert by deleting this file (nl/hamclock-scherm-lezen.md) and the language button in the English post. -->
<style>
/* HAMCLOCK-NL 2026-12-13: post styles (copied from the HamClock guide), same tokens and boxes as the DMR series */
.dm-article { --dm-accent: var(--c-cyan, #1E6BA8); --dm-warm: var(--c-amber, #B8791A); --dm-ok: var(--c-primary, #0E8A50); --dm-red: #B3412E; }
.dm-kicker { font-family: var(--f-mono); font-size: .78rem; letter-spacing: .14em; text-transform: uppercase; color: var(--dm-warm) !important; margin: 0 0 .4rem !important; }
.dm-lead { font-size: 1.28rem; line-height: 1.5; color: var(--c-text) !important; font-weight: 300; margin: 0 0 .7rem !important; max-width: 760px; }
.dm-byline { font-family: var(--f-mono); font-size: .8rem; color: var(--c-text-3) !important; margin: 0 0 1.6rem !important; }
.dm-fig { margin: 1.6rem 0 2rem; }
.dm-fig img { display: block; width: 100%; height: auto; border: 1px solid var(--c-border); border-radius: 8px; }
.dm-fig.dm-narrow img { max-width: 560px; margin: 0 auto; }
.dm-fig.dm-phone img { max-width: 340px; margin: 0 auto; }
.dm-fig figcaption { font-size: .86rem; line-height: 1.5; color: var(--c-text-3); margin: .75rem auto 0; max-width: 680px; text-align: center; font-style: italic; }
.dm-box { margin: 1.4rem 0 1.6rem; padding: 1rem 1.4rem .25rem; border-radius: 12px; border: 1px solid var(--c-border); border-left: 4px solid var(--dm-accent); background: var(--c-surface-2); }
.dm-box-label { font-family: var(--f-mono); font-size: .76rem; letter-spacing: .12em; text-transform: uppercase; color: var(--dm-accent) !important; margin-bottom: .45rem !important; }
.dm-why { border-left-color: var(--dm-warm); } .dm-why .dm-box-label { color: var(--dm-warm) !important; }
.dm-mean { border-left-color: #7A5BA8; } .dm-mean .dm-box-label { color: #7A5BA8 !important; }
.dm-steps { border-left-color: var(--dm-ok); } .dm-steps .dm-box-label { color: var(--dm-ok) !important; }
.dm-check { border-left-color: var(--dm-ok); border-style: dashed; border-left-style: solid; } .dm-check .dm-box-label { color: var(--dm-ok) !important; }
.dm-warn { border-left-color: var(--dm-red); } .dm-warn .dm-box-label { color: var(--dm-red) !important; }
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
/* new in Part 4 */
.qo-routes { display: grid; grid-template-columns: repeat(3, 1fr); gap: .8rem; margin: 1.2rem 0 1.8rem; }
.qo-routes a { display: block; padding: .9rem 1rem; border: 1px solid var(--c-border); border-top: 4px solid var(--dm-accent); border-radius: 10px; text-decoration: none !important; color: var(--c-text) !important; background: var(--c-surface-2); }
.qo-routes a:nth-child(2) { border-top-color: var(--dm-ok); } .qo-routes a:nth-child(3) { border-top-color: var(--dm-warm); }
.qo-routes a strong { display: block; font-size: 1rem; margin-bottom: .25rem; }
.qo-routes a span { font-size: .85rem; color: var(--c-text-3); }
.qo-skip { display: inline-block; margin: .2rem 0 1rem; padding: .35rem .8rem; border-radius: 999px; border: 1px solid var(--dm-ok); font-family: var(--f-mono); font-size: .8rem; text-decoration: none !important; color: var(--dm-ok) !important; }
.qo-skip:hover { background: var(--dm-ok); color: #fff !important; }
.qo-series ul { columns: 2; column-gap: 1.6rem; }
.qo-shot { display: grid; grid-template-columns: minmax(0, 340px) minmax(0, 1fr); gap: 1.4rem; align-items: start; margin: 1.4rem 0 2rem; }
.qo-shot .dm-fig { margin: 0; }
.qo-tr table { font-size: .8rem !important; margin: 0 !important; }
.qo-tr p { font-size: .9rem; }
.dm-article details { margin: 1rem 0 1.6rem; border: 1px solid var(--c-border); border-left: 4px solid var(--dm-red); border-radius: 12px; background: var(--c-surface-2); padding: .2rem 1.4rem; }
.dm-article details summary { cursor: pointer; padding: .7rem 0; font-weight: 600; }
.qo-side details { border: 0 !important; background: none !important; padding: 0 !important; margin: 0 !important; }
.qo-side details summary { padding: 0 !important; font-weight: 400; border: 0 !important; }
.dm-article details[open] summary { border-bottom: 1px solid var(--c-border); margin-bottom: .8rem; }
.dm-article details.qo-help { border-left-color: var(--dm-accent); }
.qo-cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; margin: 1.2rem 0 2rem; }
.qo-card { border: 1px solid var(--c-border); border-radius: 12px; padding: .9rem 1.1rem .4rem; background: var(--c-surface-2); }
.qo-card h3 { margin: 0 0 .5rem !important; padding: 0 !important; border: 0 !important; font-size: 1.05rem; }
.qo-card dl { margin: 0; font-size: .86rem; }
.qo-card dt { font-family: var(--f-mono); font-size: .7rem; letter-spacing: .1em; text-transform: uppercase; color: var(--c-text-3); margin-top: .5rem; }
.qo-card dd { margin: .1rem 0 0; }
.qo-badge { font-family: var(--f-mono); font-size: .68rem; padding: .05rem .4rem; border-radius: 5px; border: 1px solid var(--c-border); margin-left: .3rem; vertical-align: middle; }
.qo-badge.exp { border-color: var(--dm-warm); color: var(--dm-warm) !important; }
.qo-badge.ok { border-color: var(--dm-ok); color: var(--dm-ok) !important; }
.qo-next { display: grid; grid-template-columns: repeat(3, 1fr); gap: .8rem; margin: 1rem 0 1.4rem; }
.qo-next a { display: block; padding: .8rem 1rem; border-radius: 10px; border: 1px solid var(--dm-accent); text-decoration: none !important; color: var(--c-text) !important; }
.qo-next a span { display: block; font-size: .82rem; color: var(--c-text-3); }
/* side menu, only in this post */
.qo-layout { display: grid; grid-template-columns: 215px minmax(0, 1fr); gap: 2.2rem; align-items: start; }
.qo-side { position: sticky; top: 96px; max-height: calc(100vh - 116px); overflow-y: auto; font-size: .86rem; line-height: 1.35; padding-right: .3rem; }
.qo-side summary { font-family: var(--f-mono); font-size: .74rem; letter-spacing: .12em; text-transform: uppercase; color: var(--dm-warm); cursor: pointer; list-style: none; margin-bottom: .6rem; }
.qo-side summary::-webkit-details-marker { display: none; }
.qo-side ol { list-style: none; margin: 0 !important; padding: 0 !important; counter-reset: qo; }
.qo-side li { margin: 0 !important; counter-increment: qo; }
.qo-side li.qo-sub { counter-increment: none; }
.qo-side li.qo-sub a { padding-left: 1.6rem; font-size: .8rem; }
.qo-side li.qo-sub a::before { content: "\21B3  "; }
.qo-side a { display: block; padding: .32rem .55rem; border-left: 3px solid var(--c-border); color: var(--c-text-3) !important; text-decoration: none !important; }
.qo-side a::before { content: counter(qo) ". "; font-family: var(--f-mono); font-size: .75rem; }
.qo-side a:hover { color: var(--c-text) !important; border-left-color: var(--dm-accent); }
.qo-side a.active { color: var(--c-text) !important; border-left-color: var(--dm-warm); font-weight: 600; background: var(--c-surface-2); }
.qo-main { min-width: 0; }
.dm-article details.qo-more { border-left-color: var(--dm-accent); }
.dm-article details summary { list-style: none; }
.dm-article details summary::-webkit-details-marker { display: none; }
.dm-article details:not(.qo-more) > summary::before { content: "\25B8  "; color: var(--dm-red); }
.dm-article details:not(.qo-more)[open] > summary::before { content: "\25BE  "; }
.qo-side details > summary::before { content: none !important; }
.dm-article details.qo-more summary::before { content: "+ "; font-family: var(--f-mono); color: var(--dm-accent); }
.dm-article details.qo-more[open] summary::before { content: "\2212 "; }
@media (max-width: 1000px) {
  .qo-layout { grid-template-columns: 1fr; gap: 0; }
  .qo-side { position: static; max-height: none; border: 1px solid var(--c-border); border-radius: 12px; padding: .8rem 1rem; margin-bottom: 1.6rem; }
  .qo-side summary { margin-bottom: 0; }
  .qo-side details[open] summary { margin-bottom: .6rem; }
}
@media (max-width: 760px) {
  .dm-lead { font-size: 1.12rem; } .dm-box { padding: .9rem 1rem .2rem; }
  .qo-routes, .qo-next, .qo-cards, .qo-shot { grid-template-columns: 1fr; }
  .qo-series ul { columns: 1; }
}
/* HAMCLOCK 2026-11-14: additions for this post */
.hc-legend-list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .3rem 1.4rem; margin: .4rem 0 1.6rem; padding: 0 !important; list-style: none; font-size: .9rem; }
.hc-legend-list li { margin: 0 !important; }
.hc-legend-list b { display: inline-block; min-width: 1.6rem; height: 1.6rem; line-height: 1.6rem; text-align: center; border-radius: 50%; background: #F2C200; color: #111 !important; font-size: .82rem; margin-right: .4rem; }
.hc-path { font-family: var(--f-mono); font-size: .8rem; color: var(--c-text-3) !important; margin: -.2rem 0 .8rem !important; }
.hc-pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.2rem; margin: 1.2rem 0 1.8rem; }
.hc-pair .dm-fig { margin: 0; }
.dm-article h4 { margin-top: 1.8rem; }
@media (max-width: 760px) { .hc-legend-list, .hc-pair { grid-template-columns: 1fr; } }

/* HAMCLOCK-NL 2026-12-13: language switch button. Revert: remove this rule. */
.hc-lang { margin: -.2rem 0 1rem !important; }
.hc-lang a { display: inline-block; padding: .35rem .85rem; border: 1px solid var(--c-border); border-radius: 999px; background: var(--c-surface-2); font-size: .88rem; font-weight: 600; text-decoration: none !important; color: var(--c-text) !important; }
.hc-lang a:hover { border-color: var(--dm-accent); }
</style>
<div class="dm-article qo-layout" markdown="1">

<nav class="qo-side" aria-label="Hoofdstukken van dit artikel">
<details open>
<summary>Inhoud</summary>
<ol>
<li><a href="#rd-1">Zo gebruik je dit artikel</a></li>
<li><a href="#rd-2">Het scherm in vijf blikken</a></li>
<li><a href="#rd-3">De ruimteweercijfers</a></li>
<li><a href="#rd-4">Live Spots</a></li>
<li><a href="#rd-5">HF Bands</a></li>
<li><a href="#rd-6">VOACAP DE-DX</a></li>
<li><a href="#rd-7">DX Cluster</a></li>
<li><a href="#rd-8">On The Air</a></li>
<li><a href="#rd-9">De kaart</a></li>
<li><a href="#rd-10">Linksboven: klok en info bar</a></li>
<li><a href="#rd-11">Uitgewerkte voorbeelden</a></li>
<li><a href="#rd-12">Spiekbriefje</a></li>
<li><a href="#rd-13">Bronnen</a></li>
</ol>
</details>
</nav>

<div class="qo-main" markdown="1">

<p class="dm-kicker">ON3VZ · Shack · HamClock, deel 2</p>

<p class="hc-lang"><a href="/2026/12/12/how-to-read-your-hamclock-screen/" hreflang="en" lang="en">🇬🇧 Read this article in English</a></p>

<p class="dm-lead">Een HamClock toont tientallen getallen, kleuren en lijnen tegelijk. In dit artikel overloop ik het scherm vak per vak: wat elke parameter betekent, waar hij vandaan komt, wat goed en wat slecht is, en hoe ik hem lees om te beslissen welke band ik probeer. Met echte schermen van mijn eigen klok, gemaakt op 11 en 12 december 2026.</p>
<p class="dm-byline">ON3VZ Kristof Cornelis · december 2026 · HamClock versie 4.34</p>

<figure class="dm-fig"><img src="/assets/images/hamclock/hc-real-layout.jpg" alt="Mijn HamClock: roepnaam en UTC-klok, On The Air, Live Spots, HF Bands, de ruimteweerkolom, de DX Cluster en de wereldkaart" loading="lazy"><figcaption>Mijn klok op 11 december 2026. Aan het einde van dit artikel zou elk getal erop duidelijk moeten zijn.</figcaption></figure>

<h2 id="rd-1">1. Zo gebruik je dit artikel</h2>

Dit is de tegenhanger van mijn grote [HamClock-gids](/2026/11/14/hamclock-for-beginners-complete-guide/) (in het Engels). Die gids legt uit wat een HamClock is, hoe je hem aansluit en hoe je hem instelt. Dit artikel gaat alleen over het **lezen** van het scherm.

Elk vak krijgt dezelfde behandeling:

1. **Een foto** van het vak op mijn eigen klok.
2. **Een parametertabel:** elk label, getal en elke kleur, wat het betekent en waar je het instelt.
3. **Hoe je het interpreteert:** wat goed is, wat slecht is, en de valkuilen.
4. **Mijn lezing** van precies dat scherm.

De schema's en de schermteksten van HamClock zelf blijven in het Engels, want zo staan ze ook op je klok.

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">De belangrijkste regel</p>
Een HamClock toont twee soorten informatie. **Voorspellingen** (HF Bands, VOACAP) worden berekend uit de zon en een model van de ionosfeer. **Metingen** (Live Spots, DX Cluster, On The Air) tonen wat andere radioamateurs nu echt horen. Spreken ze elkaar tegen, **geloof dan de meting**. In de voorbeelden hieronder zie je dat twee keer gebeuren.
</div>

Waar ik iets niet kon bevestigen in de officiële documentatie, zeg ik dat erbij.

<h2 id="rd-2">2. Het scherm in vijf blikken</h2>

Mijn indeling (hoe je die instelt, staat in [de gids, My daily dashboard](/2026/11/14/hamclock-for-beginners-complete-guide/#hc-11-0)) beantwoordt vijf vragen, in deze volgorde:

| Blik | Kijk naar | Vraag |
|---|---|---|
| 1 | Linksboven: klok en info bar | Is de klok gezond? Juiste datum, server, versie |
| 2 | De ruimteweerkolom | Helpt of stoort de zon vandaag? |
| 3 | Live Spots | Welke banden zijn **echt** open vanuit mijn buurt, nu? |
| 4 | HF Bands en VOACAP | Wat zeggen de voorspellingen, algemeen en naar mijn doel? |
| 5 | DX Cluster, On The Air en de kaart | Wie zit er in de lucht, waar, op welke frequentie? |

Na een paar dagen duurt dat minder dan een minuut. De rest van dit artikel legt elke blik in detail uit.

<h2 id="rd-3">3. De ruimteweercijfers</h2>

<div class="hc-pair" markdown="1">
<figure class="dm-fig"><img src="/assets/images/hamclock/hc-read-spacewx.jpg" alt="Ruimteweerkolom: SSN 64, SFI 111, Kp 1.7, DRAP 1" loading="lazy"><figcaption>12 december 2026, 13:34 UTC: SSN 64, SFI 111, Kp 1.7, DRAP 1.</figcaption></figure>
<div markdown="1">

De kolom rechtsboven ("Space Wx stats") toont vier getallen over de zon en het magnetisch veld van de aarde. Samen vertellen ze of vandaag een gewone, een goede of een gestoorde dag is voor HF.

**Waar stel je het in:** klik bovenaan de kolom om te kiezen welke getallen er staan. Met Auto rangschikt HamClock ze volgens hun impact.

**Kleuren:** elk getal heeft een kleur. Volgens de handleiding volgen de Kp-kleuren NOAA, maar voor de andere getallen staan er geen grenzen in. Mijn advies: lees het getal, niet de kleur. Op mijn scherm staat een perfect rustige Kp van 1.7 in het geel.

</div>
</div>

#### De parameters

| Label | Voluit | Wat het meet | Bron |
|---|---|---|---|
| **SSN** | Sunspot number, zonnevlekkengetal | Hoeveel zonnevlekken (en groepen) er vandaag op de zon staan | SIDC, Brussel |
| **SFI** | Solar flux index, zonnefluxindex | Radioruis van de zon op 10,7 cm (2800 MHz), een maat voor de zonneactiviteit | National Research Council, Canada |
| **Kp** | Planetaire K-index | Verstoring van het magnetisch veld van de aarde over de laatste 3 uur, schaal 0 tot 9 | NOAA |
| **DRAP** | D-Region Absorption Prediction | De hoogste frequentie (MHz) die de voorbije 24 uur ergens op aarde minstens 1 dB gedempt werd | NOAA |

Het clustervak voegt er nog een regel aan toe, van de DX-cluster zelf, bijvoorbeeld `WCY K2 A15 SFI111 R56`:

| Deel | Betekenis |
|---|---|
| WCY | Een ruimteweerbericht dat het clusternetwerk verspreidt (het komt van het Duitse station DK0WCY) |
| K2 | De K-index: magnetische verstoring, 0 tot 9 |
| A15 | De A-index: het **daggemiddelde** van de magnetische verstoring, 0 tot 400 |
| SFI111 | De zonneflux, dezelfde als in de zijkolom |
| R56 | Het zonnevlekkengetal in dat bericht. Het verschilt wat van SSN omdat het van een andere bron en een ander moment komt |

#### Hoe interpreteer je ze

**SFI en SSN: hoe hoog kan je gaan?** Meer zonneactiviteit betekent meer ionisatie en een hogere maximale bruikbare frequentie (MUF). Vuistregels, geen wetten:

| SFI | Wat het overdag meestal betekent |
|---|---|
| onder 80 | Laag. 20 m en lager; 15 tot 10 m meestal dicht |
| 80 tot 100 | Matig. 20 en 17 m goed, 15 m soms |
| 100 tot 150 | Goed. 15 m regelmatig open, 12 en 10 m op goede dagen |
| boven 150 | Zeer goed. 10 m wereldwijd open |

**Kp en A: is het veld verstoord?** Laag is goed. Een verstoord magnetisch veld treft vooral de paden over de polen (vanuit België: Japan, Alaska, de westkust van de VS) en de lage banden 's nachts.

| Kp | NOAA-stormschaal | Wat het voor jou betekent | A-index (ongeveer) |
|---|---|---|---|
| 0 tot 1 | geen | Rustig. Alle paden open | 0 tot 7 |
| 2 tot 3 | geen | Onrustig. Nog prima | 8 tot 15 |
| 4 | geen | Actief. Poolpaden beginnen te lijden | 16 tot 29 |
| 5 | G1, kleine storm | Poolpaden slecht; noorderlicht mogelijk in het noorden | 30 tot 49 |
| 6 tot 7 | G2 tot G3 | HF slecht op hogere breedtes; kies zuidelijke paden | 50 tot 99 |
| 8 tot 9 | G4 tot G5 | HF kan urenlang onbruikbaar zijn | 100 en meer |

**Kp is "nu", A is "vandaag".** Is A hoger dan Kp doet vermoeden, dan begon de dag onrustiger dan hij nu is. De banden kunnen nog aan het herstellen zijn.

**DRAP: slokt een zonnevlam de banden op?** Een zonnevlam laat de D-laag aan de dagkant radiogolven absorberen. DRAP zegt tot welke frequentie. DRAP 1 betekent niets noemenswaardigs. Staat DRAP op 10, 15 of meer, dan worden frequenties tot die waarde ergens aan de dagkant gedempt, en hoe lager de frequentie, hoe sterker: 80 en 40 m kunnen overdag stil vallen, soms ook 20 m. Meestal duurt dat minuten tot een paar uur.

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">Mijn lezing, 12 december 13:34 UTC</p>
SFI 111 en SSN 64: een goede dag, 15 m zou open moeten gaan, 10 m is mogelijk. Kp 1.7: nu rustig. Maar de clusterregel zegt **A15**: de voorbije 24 uur waren onrustig. DRAP 1: geen zonnevlam. Besluit: een normale tot goede dag; poolpaden kunnen wat zwakker zijn na de onrustige nacht.
</div>

<h2 id="rd-4">4. Live Spots: wat echt open is</h2>

<figure class="dm-fig"><img src="/assets/images/hamclock/hc-read-livespots.jpg" alt="Live Spots of JO21, PSK, 15 minuten, Max distance in km: 160m 0, 80m 0, 60m 0, 40m 2896, 30m 2929, 20m 18796, 17m 16955, 15m 16985, 12m 2920, 10m 9827, 6m 0, 2m 491" loading="lazy"><figcaption>Live Spots op 12 december, in de stand "Max distance": per band het verste station dat iemand uit mijn locatorvak hoorde.</figcaption></figure>

Dit is het eerlijkste vak op het scherm. Het voorspelt niets: het telt wat echt ontvangen werd.

#### De parameters

| Op het scherm | Betekenis | Waar stel je het in |
|---|---|---|
| **of JO21** | Spots **van** stations in locatorvak JO21: anderen hoorden iemand uit mijn buurt. Het alternatief, **by**, toont wat stations uit mijn buurt hoorden | Klik in het midden van het vak |
| JO21 (locator) of roepnaam | Met de locator (4 tekens) zie je wat open is vanuit je buurt, ook als je zelf niet uitzendt. Met je roepnaam zie je alleen je eigen signalen | Zelfde menu |
| **PSK** | Bron: PSKReporter (FT8, FT4 en andere digitale modes). Andere keuzes zijn WSPR en RBN (het Reverse Beacon Network, CW-skimmers; RBN werkt alleen met spots van je roepnaam) | Zelfde menu |
| **15 mins** | Maximale ouderdom van de spots die meetellen | Zelfde menu |
| **Counts** of **Max distance (km)** | Per band het aantal spots, of de afstand tot de verste spot | Zelfde menu |
| Gekleurde banden | De banden die ook op de kaart getekend worden, in hun bandkleur | Zelfde menu |

Op de kaart worden Live Spots als lijnen getekend: een **rondje** aan de kant van de zender, een **vierkantje** aan de kant van de ontvanger, en het verste pad per band met een doelwit.

#### Hoe interpreteer je het

**Counts** zegt hoe **druk** een band is vanuit je buurt. **Max distance** zegt hoe **ver** een band reikt. Ik wissel tussen beide.

| Max distance | Betekent |
|---|---|
| 0 | Niets gehoord: de band is dicht vanaf hier (of niemand in de buurt zit erop) |
| tot ongeveer 3 000 km | Europa en de Middellandse Zee |
| 5 000 tot 10 000 km | Noord-Amerika, Zuid-Amerika, Midden-Oosten, Azië |
| 15 000 tot 20 000 km | De andere kant van de wereld: Australië, Nieuw-Zeeland. 20 000 km is het maximum op aarde |

Twee valkuilen:

- **Digitaal is geen spraak.** FT8 decodeert signalen ver onder de ruis. Een band die open is in FT8, is niet altijd open voor SSB met 25 W. Lees het als "deze richting werkt", niet als "mijn SSB-oproep wordt beantwoord".
- **Nul kan niemand betekenen.** 6 m met 0 kan betekenen dat de band dicht is, of dat niemand in je locatorvak op 6 m zat.

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">Mijn lezing, 12 december 13:34 UTC</p>
20 m (18 796 km), 17 m (16 955 km) en 15 m (16 985 km) reiken bijna tot aan de andere kant van de wereld: de kaart toont lijnen naar Australië en Tasmanië. 10 m reikt 9 827 km: Zuid- en Noord-Amerika. 40, 30 en 12 m blijven rond 3 000 km: Europa. 80, 60 en 160 m staan op 0: normaal midden op de dag. 2 m haalt 491 km, een goede maar normale afstand voor FT8 op 2 m.
</div>

<h2 id="rd-5">5. HF Bands: de algemene voorspelling</h2>

<figure class="dm-fig"><img src="/assets/images/hamclock/hc-read-hfbands.jpg" alt="HF Bands van HamQSL: overdag 80-40 Fair, 30-20 Good, 17-15 Fair, 12-10 Poor; 's nachts 80-40 Good, 30-20 Good, 17-15 Fair, 12-10 Poor; MUF NoRpt; Noise S0-S1; HamQSL.com N0NBH" loading="lazy"><figcaption>HF Bands op 12 december. Een snelle, algemene voorspelling voor de hele wereld.</figcaption></figure>

#### De parameters

| Op het scherm | Betekenis |
|---|---|
| Rijen 80-40, 30-20, 17-15, 12-10 | Bandgroepen |
| Kolom met de zon | Condities aan de dagkant van de aarde |
| Kolom met de maan | Condities aan de nachtkant |
| **Good / Fair / Poor** | Groen, geel, rood: een beoordeling per bandgroep (goed, matig, slecht) |
| **MUF**-balk | De maximale bruikbare frequentie van een meetstation, als die beschikbaar is. **NoRpt** betekent: geen meting |
| **Noise S0-S1** | Verwacht achtergrondruisniveau in S-eenheden. S0-S1 is heel stil |
| HamQSL.com, N0NBH | De bron: de bekende zonne- en bandgegevens van Paul Herrman, N0NBH |

#### Hoe interpreteer je het

HF Bands is een **wereldwijd gemiddelde**, berekend uit de zonneflux en de K-index. Het zegt niets over één bepaalde richting, en niets over je antenne of je lokale ruis. Gebruik het als eerste indruk en controleer daarna Live Spots.

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">Mijn lezing, 12 december</p>
Overdag: 30-20 Good, 80-40 en 17-15 Fair, 12-10 Poor. Maar Live Spots toont dat 10 m 9 827 km haalt, en de cluster staat vol 10 m-spots uit Amerika. **De voorspelling klopt vandaag niet voor 10 m.** Het was een contestweekend (de ARRL 10-Meter Contest), veel stations waren actief en de band was duidelijk open over de Atlantische Oceaan. De meting wint van de voorspelling.
</div>

<h2 id="rd-6">6. VOACAP DE-DX: de voorspelling naar je doel</h2>

<figure class="dm-fig"><img src="/assets/images/hamclock/hc-read-voacap.jpg" alt="VOACAP DE-DX-grafiek: banden 10 tot 80 verticaal, 24 uur horizontaal vanaf nu; 80 m de hele dag groen, 40 m overdag groen en 's nachts geel-rood, 30 m overdag groen, 20 m rond de middag rood; onderste regel 100W,SSB,TOA>3,SP,S=64" loading="lazy"><figcaption>VOACAP op 12 december, met mijn DX-doel maar een paar honderd kilometer verder, in Engeland. Kijk wat dat met de grafiek doet.</figcaption></figure>

VOACAP is een propagatiemodel, oorspronkelijk ontwikkeld voor omroepen. HamClock gebruikt het om voor de komende 24 uur te voorspellen hoe groot de kans op een verbinding is van **DE** (jij) naar **DX** (de plaats die je op de kaart aanklikte).

#### De parameters

| Op het scherm | Betekenis | Waar stel je het in |
|---|---|---|
| **DE-DX** | Van jouw locatie naar het huidige DX-doel (de groene marker op de kaart) | Klik een plaats op de kaart of een spot aan |
| Rijen 10 tot 80 | Banden in meter | |
| Kolommen | De komende 24 uur, één kolom per uur. **Nu staat altijd helemaal links** | |
| **▲** linksonder | Markeert het huidige uur | |
| **DE** en de getallen 16, 20, 0, 4, 8, 12 | De uren, in lokale tijd van DE (oranje). Klik op de tijdlijn om te wisselen tussen UTC en lokale tijd | Klik op de tijdlijn |
| Groen | Betrouwbaarheid boven 66 % | |
| Geel | 33 tot 66 % | |
| Rood | 10 tot 33 % | |
| Zwart (leeg) | Onder 10 % | |
| **100W** | Het veronderstelde zendvermogen | Klik erop |
| **SSB** | De veronderstelde mode (CW, SSB en digitale modes vragen een andere signaal-ruisverhouding) | Klik erop |
| **TOA>3** | Take-off angle, afstraalhoek: alleen paden die je antenne onder meer dan 3 graden boven de horizon verlaten, tellen mee | |
| **SP** | Short path, de korte weg rond de aarde. LP is de lange weg | Klik erop |
| **S=64** | Het zonnevlekkengetal waarmee gerekend wordt, hier hetzelfde als SSN | |

**Op een bandrij klikken:** de linkerhelft verandert de kaart in een **betrouwbaarheidskaart** voor die band (van jouw station naar overal). De rechterhelft toont een kaart met de **afstraalhoek**. Terug naar de gewone kaart: klik op de knop met de kaartstijl linksboven op de kaart en kies je stijl opnieuw.

#### Hoe interpreteer je het

1. **Kies eerst het doel, lees dan VOACAP.** De grafiek geldt altijd voor één pad. Met het verkeerde doel is de grafiek nutteloos.
2. **Stel je echte vermogen en mode in.** Met 25 W in SSB zijn de kansen duidelijk kleiner dan met de standaard 100 W in CW.
3. **Lees een rij van links naar rechts** om te zien wanneer een band opent en sluit. **Lees een kolom van boven naar onder** om te zien welke band op dat uur het best is.
4. **Denk aan de antenne.** VOACAP gaat uit van een degelijke antenne op een stille plek. Een draad in de stad doet het meestal slechter.

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">Mijn lezing, 12 december: een les over de dode zone</p>
Mijn DX-doel lag in Engeland, maar een paar honderd kilometer verder. Resultaat: 80 m de hele dag groen, 40 m overdag groen maar 's avonds en 's nachts geel en rood, 30 m alleen overdag, 20 m alleen rood rond de middag, en 17 tot 10 m leeg. **Waarom?** Voor zo'n korte afstand heb je een hoog, steil pad nodig. 's Nachts komt het signaal op 40 m te ver weer op aarde: het springt over Engeland heen (de "skip zone" of dode zone). De hogere banden springen er de hele dag overheen. Daarom ziet de grafiek er zo anders uit dan Live Spots, waar diezelfde hoge banden Australië halen. Er is niets mis: VOACAP beantwoordt een andere vraag. **En er staat nog 100W: ik had het nog niet op mijn echte 25 W gezet.**
</div>

<h2 id="rd-7">7. DX Cluster</h2>

<div class="hc-pair" markdown="1">
<figure class="dm-fig"><img src="/assets/images/hamclock/hc-read-cluster.jpg" alt="DX Cluster-vak: CLR, FLT, dxspider.co.uk:7300 in het groen, pijltje omhoog 83, een lijst spots vooral op 28 MHz in het roze, en onderaan WCY K2 A15 SFI111 R56" loading="lazy"><figcaption>De cluster op 12 december: gefilterd, vooral 10 m-spots tijdens de ARRL 10-Meter Contest.</figcaption></figure>
<div markdown="1">

De DX-cluster is een wereldwijd netwerk waar radioamateurs stations melden ("spotten") die ze horen. HamClock verbindt met één clusterserver en toont de spots in een lijst.

**Mijn lezing:** bijna alle spots zijn roze (10 m), tussen 28,3 en 28,5 MHz, uit Amerika (AA4NC, VY2TT, PP5RT, PW2K) en Europa (HB2Y, F6KRK, TM1W). Dat is de 10 m-contest aan het werk. Daartussen: IT9AOI op 15 m, EN35UAR op 20 m, een portabel station SP4AW/P op 20 m, en een Italiaans clubstation op 40 m. De nieuwste spot staat onderaan (2 seconden oud).

</div>
</div>

#### De parameters

| Op het scherm | Betekenis |
|---|---|
| Servernaam, bijv. `dxspider.co.uk:7300` | De clusterserver. **Groen** = verbonden, **rood** = geen verbinding |
| **CLR** | Maakt de lijst leeg |
| **FLT** | Er is een filter (watch list) actief: je ziet alleen spots die erbij passen |
| **▲83** | Nog 83 spots boven het zichtbare deel. Klik om te scrollen. Een rood pijltje betekent dat er een tussen zit die past bij een "Red"-watch list |
| Frequentie in kHz | Gekleurd per band (kleuren in te stellen op setup-pagina 6) |
| Roepnaam | Het gespotte station. Klik erop en het wordt je DX-doel |
| Ouderdom | 1m = één minuut, 57s = 57 seconden. Alleen de laatste spot van een roepnaam op dezelfde frequentie wordt getoond |
| Kleine letter na een roepnaam | Duidt op een bijzondere activiteit, bijvoorbeeld P voor een parkactivatie. Een volledige lijst van die letters vond ik niet in de documentatie |
| **WCY**-regel | Ruimteweerbericht van het clusternetwerk (zie [hoofdstuk 3](#rd-3)) |

#### Hoe interpreteer je het

- **Vers telt.** Een spot van 1 minuut is goud waard, een spot van 30 minuten kan al weg zijn.
- **Een spot bewijst niet dat jij hem hoort.** De spotter kan duizenden kilometers van jou zitten. Daarom filter ik waar mogelijk op spots uit Europa ([gids, 11.0](/2026/11/14/hamclock-for-beginners-complete-guide/#hc-11-0)).
- **Veel spots op één band** = de band is ergens open en druk. Kijk in Live Spots of hij open is **vanaf hier**.

<h2 id="rd-8">8. On The Air</h2>

<div class="hc-pair" markdown="1">
<figure class="dm-fig"><img src="/assets/images/hamclock/hc-read-onta.jpg" alt="On The Air-vak: kop P+S+I+G+L+WT+T, pijltje omhoog 26, spots zoals 14274 KR4KR US-1928 FL, 7198 NJ9L US-8054 NJ, 21255 F4IQU FR-11418 FR" loading="lazy"><figcaption>On The Air op 12 december: vooral Amerikaanse parken op 20 m, één Frans park op 15 m.</figcaption></figure>
<div markdown="1">

On The Air toont **activatoren**: stations die uitzenden vanuit een park, een bergtop, een eiland of een andere bijzondere plek, voor programma's zoals POTA (Parks on the Air), SOTA (Summits on the Air) en WWFF (World Wide Flora and Fauna).

**Mijn lezing:** zeven activatoren, waarvan zes in Amerikaanse parken (Florida, Tennessee, New Jersey, Pennsylvania, Georgia) op 20 en 40 m, en F4IQU in een Frans park op 15 m (21 255 kHz). Met 10 m wijd open naar Amerika en een lange 20 m zijn de Amerikaanse parken op 20 m het proberen waard.

</div>
</div>

#### De parameters

| Op het scherm | Betekenis |
|---|---|
| Kop, bijv. **P+S+I+G+L+WT+T** | De programma's die je koos, afgekort: P is POTA, S is SOTA, de andere zijn nog andere programma's. De **+** betekent dat alle gekozen programma's samen in één lijst staan; zonder + wisselen ze elkaar af. Klik op de kop om de volledige keuze te zien en te wijzigen |
| **▲26** | Nog 26 regels boven het zichtbare deel |
| Frequentie in kHz | Gekleurd per band |
| Roepnaam | De activator. Klik erop om er je DX-doel van te maken |
| Referentie, bijv. US-1928 | Het park, de top of het gebied. Uit de vorm lees je het programma af (zie hieronder) |
| Code rechts, bijv. FL, FR | De regio: een Amerikaanse staat, of een landcode |

**De referentie lezen.** Handig als je maar één programma jaagt:

| Vorm | Programma | Voorbeeld |
|---|---|---|
| Landcode, streepje, nummer | POTA | US-1928, FR-11418, ON-01464 |
| Landprefix met FF, streepje, nummer | WWFF | ONFF-0001, FFF-1234, GFF-0123 |
| Associatie/regio-nummer | SOTA | ON/ON-001, F/AB-123 |

Veel plaatsen zijn zowel een POTA-park als een WWFF-gebied, met in elk programma een andere referentie.

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Hier vergiste ik me eerst</p>
Op 11 december zag ik ON3EM op ON-01464 en noemde ik dat een WWFF-referentie. Het is een POTA-parkreferentie: Belgische WWFF-referenties beginnen met ONFF. Jaag je alleen WWFF, kijk dan of WWFF aangevinkt is in het menu onder de kop, en let op de referenties met ...FF-.
</div>

<h2 id="rd-9">9. De kaart</h2>

<figure class="dm-fig"><img src="/assets/images/hamclock/hc-read-map.jpg" alt="Wereldkaart in de stijl Terrain, met veel roze lijnen van Europa naar Noord- en Zuid-Amerika, gele en groene lijnen naar Indonesië en Tasmanië, een oranje lijn naar Siberië; een zonsymbool boven de Zuid-Atlantische Oceaan en een donkere maan boven zuidelijk Afrika" loading="lazy"><figcaption>De kaart op 12 december: roze (10 m) naar Amerika, geel (20 m) en groen (17 m) naar Indonesië en Tasmanië.</figcaption></figure>

#### De parameters

| Op de kaart | Betekenis |
|---|---|
| Knop **Terrain** | De kaartstijl. Klik voor stijlen (Terrain, MUF, DRAP, Aurora en meer), projectie, raster en lagen zoals Night |
| **Borders On/Off** | Landsgrenzen op de kaart |
| **ADS-B** | Posities van vliegtuigen, als die beschikbaar zijn |
| Lijnen | Spots (cluster, Live Spots, On The Air), in de kleur van de band |
| Rondjes en vierkantjes op lijnen | Bij Live Spots: rondje = zender, vierkantje = ontvanger |
| Labels (KK6, PP7, VK7) | Prefix of roepnaam van het gespotte station |
| Groen rondje | Je DX-doel |
| Oranje rondje | Je eigen locatie (DE) |
| Zonsymbool | Het punt waar de zon nu loodrecht boven staat |
| Maansymbool | Het punt waar de maan boven staat; het toont de maanfase, dus rond nieuwe maan is het bijna donker |
| Schaduw (met Night aan) | De nachtkant. De zachte rand is de grey line |
| Infotabel linksboven | Verschijnt als je met de muis over de kaart of een spot gaat: locator, zones, prefix, roepnaam, mode, frequentie, ouderdom, richting en afstand |

#### Hoe interpreteer je het

- **Kleur = band, richting = waar het werkt.** Eén blik vertelt je welke band waarheen gaat.
- **Veel lijnen uit je eigen buurt** zeggen meer dan lijnen elders in de wereld.
- **Het zonsymbool** toont waar het middag is. Aan de andere kant van de aarde is het middernacht. Banden zoals 10 tot 15 m werken het best langs paden in daglicht, 40 en 80 m langs nachtpaden en de grey line.

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">Mijn lezing, 12 december</p>
Tientallen roze 10 m-lijnen van West-Europa naar de VS, de Caraïben (6Y5, HK) en Zuid-Amerika (PP, LU): 10 m staat wijd open over de Atlantische Oceaan. Gele 20 m- en groene 17 m-lijnen naar Indonesië (YC1) en Tasmanië (VK7): ook de lange afstand werkt. Een oranje 40 m-lijn naar Siberië (RA9): de nachtkant van Azië. De zon staat boven de Zuid-Atlantische Oceaan: vroege namiddag in Europa, ochtend in Amerika. Alles klopt met Live Spots.
</div>

<h2 id="rd-10">10. Linksboven: de klok en de info bar</h2>

<figure class="dm-fig dm-narrow"><img src="/assets/images/hamclock/hc-real-infobar.jpg" alt="Linksboven op de klok: ON3VZ, de info bar met Up 1h 54m, ohb.hamclock.app en V4.34 in een rood kader, 11:27:54 UTC, vr 11 dec 2026, envelop, boekje, hangslotje en het UTC-blok" loading="lazy"><figcaption>De hoek linksboven vertelt je of de klok zelf gezond is.</figcaption></figure>

| Op het scherm | Betekenis | Wat je kan doen |
|---|---|---|
| Roepnaam | Je roepnaam, of een titel naar keuze | Klik links of rechts ervan om de kleuren te wijzigen; in het midden om een bericht te tonen |
| Info bar, links: **Up 1h 54m** | Hoe lang HamClock al draait | |
| Info bar, midden (wisselend) | Lokaal IP, publiek IP (als dat aan staat), naam en IP van de backendserver, **CPU**-temperatuur, **Disk**-gebruik, Wi-Fi-sterkte | Kijk een paar seconden om alles te zien |
| Info bar, rechts: **V4.34** | De versie. **Rood** = er is een update | Klik: updaten, of de wijzigingen bekijken |
| Grote klok en datum | UTC (of lokale tijd). Een groot **?** betekent dat de tijd niet gesynchroniseerd is; een datum in **1970** betekent op mijn kastje hetzelfde | Klik op de tijd om ze te verschuiven, op de datum voor andere notaties |
| Wekkersymbool | Gevuld als er een alarm ingesteld is | Klik om een alarm in te stellen |
| **Envelop** | Rood = een bericht van het backend-team | Klik om het op de kaart te lezen |
| **Boekje** | Link naar de nieuwste handleiding, met QR-code | Klik |
| **Hangslotje** | Het slotmenu: scherm vergrendelen, configuraties, herstarten, afsluiten | Klik |
| **UTC**-blok | Klik: de klok gaat naar lokale tijd, het blok wordt blauw en toont **LCL**. Een rood **OFF** betekent dat de tijd verschoven is en afwijkt van UTC | Klik om te wisselen |

**Wat is gezond?** De datum van vandaag, een servernaam zoals `ohb.hamclock.app`, een versie 4.24 of hoger, een CPU-temperatuur die stabiel blijft (de mijne draait rond 58 °C) en genoeg vrije schijfruimte (bij mij: 22 % gebruikt).

<h2 id="rd-11">11. Uitgewerkte voorbeelden</h2>

<h3 id="rd-11-1">Voorbeeld 1: vrijdag 11 december, 11:48 UTC, een gewone weekdag</h3>

| Blik | Wat ik zag | Wat het me vertelt |
|---|---|---|
| Gezondheid | 11:48 UTC, vr 11 dec 2026, V4.34, ohb.hamclock.app | Klok in orde |
| Ruimteweer | SSN 66, SFI 119, Kp 0.7, DRAP 2 | Rustige, degelijke dag |
| Live Spots (counts, 15 min) | 40 m 554, 20 m 494, 17 m 443, 12 m 172, 15 m 144, 10 m 85, 80 m 0 | Drukst: 40, 20 en 17 m. 12 m beter dan verwacht |
| HF Bands | 30-20 Good, 17-15 Fair, 12-10 Poor | Voorspelling somberder dan de werkelijkheid op 17 en 12 m |
| Cluster en On The Air | Spots op 20 en 40 m; ON3EM op POTA ON-01464 op 7197 kHz | Een Belgisch park op 40 m: makkelijk contact vanuit huis |

**Beslissing:** 40 m voor het Belgische park, daarna 20 m voor DX.

<h3 id="rd-11-2">Voorbeeld 2: zaterdag 12 december, 13:34 UTC, een contestweekend</h3>

| Blik | Wat ik zag | Wat het me vertelt |
|---|---|---|
| Ruimteweer | SSN 64, SFI 111, Kp 1.7, DRAP 1, cluster zegt A15 | Goede dag, licht onrustige nacht achter de rug |
| Live Spots (max distance) | 20 m 18 796 km, 15 m 16 985 km, 17 m 16 955 km, 10 m 9 827 km | 20 tot 15 m halen Australië; 10 m haalt Amerika |
| HF Bands | 12-10 Poor | Klopt vandaag niet: de meting zegt dat 10 m open is |
| VOACAP | Alleen lage banden, doel in Engeland | Doel te dichtbij, dus niet bruikbaar voor DX: klik eerst een DX-doel aan |
| Cluster | Vol 10 m-spots uit Amerika | De ARRL 10-Meter Contest |
| Kaart | Roze lijnen over de Atlantische Oceaan, geel en groen naar VK7 en YC1 | Bevestigt de richtingen |

**Beslissing:** 10 m SSB richting Noord- en Zuid-Amerika zolang de contest loopt; een korte uitwisseling telt voor hen en levert mij nieuwe landen op. Voor Australië: 20 m, in FT8 met mijn 25 W.

<h3 id="rd-11-3">Voorbeeld 3: de avond en de grey line</h3>

Dit voorbeeld volgt nog: een scherm rond zonsondergang met Night aan, om te tonen hoe 40 en 80 m tot leven komen langs de grey line. Tot dan: zie [de grey line in de gids](/2026/11/14/hamclock-for-beginners-complete-guide/#hc-12-3) (in het Engels).

<h2 id="rd-12">12. Spiekbriefje</h2>

<div class="dm-box" markdown="1">
<p class="dm-box-label">HamClock in één oogopslag</p>

| Getal of vak | Goed | Opgelet |
|---|---|---|
| SFI | boven 100 (15 tot 10 m open) | onder 80 (blijf op 20 m en lager) |
| Kp | 0 tot 3 | 5 en hoger: poolpaden slecht, kies zuidelijke paden |
| A | onder 15 | boven 30: gestoorde dag |
| DRAP | 0 tot 5 | 10 en hoger: lage banden overdag gedempt (zonnevlam) |
| Live Spots | veel spots, grote afstanden vanuit je locatorvak | 0 = dicht, of er zit niemand |
| HF Bands | Good | enkel een wereldwijd gemiddelde |
| VOACAP | groen op je band op jouw uur | pas na het juiste doel en je echte vermogen |
| Cluster | verse spots (minuten) | een spot bewijst niet dat jij hem hoort |
| Kaart | veel lijnen uit je eigen buurt | kleur = band |
| Klok | datum van vandaag, server, versie 4.24+ | 1970 of ? = geen internet |

**Volgorde van lezen:** gezondheid, zon, Live Spots, voorspellingen, wie zit er in de lucht. **Spreken voorspelling en meting elkaar tegen: geloof de meting.**
</div>

<h2 id="rd-13">13. Bronnen</h2>

- [HamClock 4.24 User's Guide](https://ohb.works/wp-content/uploads/2026/05/HamClockV4.24-User-Guide.pdf), Open HamClock Backend: de vakken, Live Spots, de VOACAP-kleuren, de kolommen van de cluster en On The Air.
- HamClock User's Guide V4.32 van Udo Koch, N0LSR (september 2026): het infovak, de scrollknoppen, het zijvak.
- NOAA Space Weather Prediction Center: de K-index en de G-stormschaal.
- HamQSL.com, N0NBH: de bandcondities in het vak HF Bands.
- Mijn eigen klok, versie 4.34, op 11 en 12 december 2026.
- En de grote [HamClock-gids](/2026/11/14/hamclock-for-beginners-complete-guide/) op deze site (in het Engels), voor installatie en achtergrond.

Vragen of correcties? Gebruik de [contactpagina](/contact/). Ik verbeter liever een fout dan dat ze hier blijft staan.

73, Kristof ON3VZ

</div>
</div>

<script>
/* HAMCLOCK-NL 2026-12-13: side menu highlight and collapse on small screens (same as the English post) */
(function () {
  var nav = document.querySelector('.qo-side');
  if (!nav) return;
  var det = nav.querySelector('details');
  if (window.matchMedia('(max-width: 1000px)').matches && det) det.removeAttribute('open');
  var links = nav.querySelectorAll('a[href^="#rd-"]');
  var map = {};
  links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
  var heads = document.querySelectorAll('.qo-main h2[id^="rd-"], .qo-main h3[id^="rd-"]');
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting && map[e.target.id]) {
        links.forEach(function (l) { l.classList.remove('active'); });
        map[e.target.id].classList.add('active');
      }
    });
  }, { rootMargin: '-90px 0px -70% 0px' });
  heads.forEach(function (h) { io.observe(h); });
  links.forEach(function (a) { a.addEventListener('click', function () { if (window.matchMedia('(max-width: 1000px)').matches && det) det.removeAttribute('open'); }); });
})();
</script>
