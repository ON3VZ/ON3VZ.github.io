---
layout: post
title: "HamClock voor beginners: wat het is, hoe je het leest, en hoe je het draaiende houdt na WB0OEW"
date: 2026-11-14
permalink: /nl/hamclock-gids/
lang: nl
alt_lang_url: /2026/11/14/hamclock-for-beginners-complete-guide/
alt_lang: en
description: "Een volledige gids voor beginners over HamClock in 2026: wat hij toont, hoe je elk vak en de ruimteweergegevens leest, de installatie, en hoe je hem draaiende houdt. Nederlandse versie."
keywords: "HamClock, WB0OEW, Elwood Downey, OpenHamClock, propagatie, ruimteweer, DX-cluster, VOACAP, Raspberry Pi, shack, beginners, Nederlands"
---
<!-- HAMCLOCK-NL 2026-12-13: Dutch version of the HamClock guide. Revert by deleting this file (nl/hamclock-gids.md) and the language button in the English guide. -->
<style>
/* HAMCLOCK-NL 2026-12-13: post styles (copied from the English guide), same tokens and boxes as the DMR series */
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
<li><a href="#hc-1">Waarom deze gids</a></li>
<li class="qo-sub"><a href="#hc-1-1">Waarom het ertoe doet</a></li>
<li><a href="#hc-2">Wat is een HamClock?</a></li>
<li class="qo-sub"><a href="#hc-2-1">Aansluiten</a></li>
<li class="qo-sub"><a href="#hc-2-2">Bedienen</a></li>
<li class="qo-sub"><a href="#hc-2-3">In het kastje</a></li>
<li><a href="#hc-3">Geschiedenis: WB0OEW</a></li>
<li><a href="#hc-4">Waarom en wanneer</a></li>
<li><a href="#hc-5">Achter het scherm</a></li>
<li><a href="#hc-6">Welke route?</a></li>
<li><a href="#hc-7">Rondleiding scherm</a></li>
<li class="qo-sub"><a href="#hc-7-3">Lokaal infovak</a></li>
<li class="qo-sub"><a href="#hc-7-4">DX- en contestvakken</a></li>
<li class="qo-sub"><a href="#hc-7-5">Ruimteweervakken</a></li>
<li class="qo-sub"><a href="#hc-7-6">Hemel- en ruimtevakken</a></li>
<li class="qo-sub"><a href="#hc-7-9">Zijvak</a></li>
<li class="qo-sub"><a href="#hc-7-10">DE, DX, satellieten</a></li>
<li class="qo-sub"><a href="#hc-7-11">De wereldkaart</a></li>
<li><a href="#hc-8">Ruimteweer uitgelegd</a></li>
<li><a href="#hc-9">Van doos tot werkende klok</a></li>
<li class="qo-sub"><a href="#hc-9-1">Wat je nodig hebt</a></li>
<li class="qo-sub"><a href="#hc-9-3">Kabels</a></li>
<li class="qo-sub"><a href="#hc-9-5">Wi-Fi</a></li>
<li class="qo-sub"><a href="#hc-9-6">Gezondheidscheck</a></li>
<li class="qo-sub"><a href="#hc-9-8">Als het misloopt</a></li>
<li><a href="#hc-10">Setup pagina per pagina</a></li>
<li><a href="#hc-11">Dagelijks gebruik</a></li>
<li class="qo-sub"><a href="#hc-11-0">Mijn dashboard</a></li>
<li class="qo-sub"><a href="#hc-11-9">Dagelijkse routine</a></li>
<li class="qo-sub"><a href="#hc-11-10">Tips en trucs</a></li>
<li><a href="#hc-12">Scenario's uit de praktijk</a></li>
<li class="qo-sub"><a href="#hc-12-0">Is een band open?</a></li>
<li><a href="#hc-13">Oude klok, nieuwe server</a></li>
<li><a href="#hc-14">Zelf bouwen</a></li>
<li><a href="#hc-15">Probleemoplossing</a></li>
<li><a href="#hc-16">Alternatieven</a></li>
<li><a href="#hc-17">Verder gaan</a></li>
<li><a href="#hc-18">Woordenlijst</a></li>
<li><a href="#hc-19">Bronnen en dank</a></li>
</ol>
</details>
</nav>

<div class="qo-main" markdown="1">

<p class="dm-kicker">ON3VZ · Shack · De volledige gids voor beginners</p>

<p class="hc-lang"><a href="/2026/11/14/hamclock-for-beginners-complete-guide/" hreflang="en" lang="en">🇬🇧 Read this guide in English</a></p>

<p class="dm-lead">Een HamClock zet alles wat een radioamateur wil weten over de banden, de zon en de wereld op één scherm: UTC, de grey line, bandcondities, ruimteweer, live spots, contesten, satellieten en de maan. In januari 2026 overleed de maker en ging de oorspronkelijke server offline. De gemeenschap nam het over. Deze gids legt uit wat een HamClock is, hoe je hem aansluit en leest, hoe je hem instelt, en hoe je hem in 2026 en daarna draaiende houdt.</p>
<p class="dm-byline">ON3VZ Kristof Cornelis · november 2026, bijgewerkt december 2026 · HamClock versie 4.34</p>

<figure class="dm-fig"><img src="/assets/images/hamclock/hc-real-shack.jpg" alt="Mijn shack: de HamClock op een scherm op een plank boven het station, eronder Log4OM op een monitor en de IC-7300 MK II op een groot scherm afgestemd op 7,144 MHz LSB" loading="lazy"><figcaption>Mijn HamClock op de plank boven het station, december 2026: versie 4.34 op de Open HamClock Backend. Eronder het logboek en de IC-7300 MK II. Eén blik omhoog en ik weet wat de zon en de banden doen.</figcaption></figure>

Dit is bewust een lange gids. Sinds 2026 zit veel kennis over HamClock verspreid over forumberichten, video's en handleidingen die niet meer kloppen met de werkelijkheid. Ik wilde één plek die alles uitlegt, voor iemand die van nul begint. Je hoeft hem niet in één keer te lezen. De schema's zijn in het Engels gebleven, net als de teksten op het scherm van HamClock zelf. Dezelfde gekleurde kaders als in de rest van mijn blog:

<div class="dm-legend"><span class="l-what">Situatie of wat het is</span><span class="l-why">Waarom of achtergrond</span><span class="l-mean">Wat het betekent</span><span class="l-steps">Stappenplan</span><span class="l-warn">Opgelet</span></div>

### Waar begin je?

<div class="qo-routes">
<a href="#hc-9"><strong>Ik heb net een klok</strong><span>Volg het stappenplan van doos tot werkende klok (9).</span></a>
<a href="#hc-7"><strong>Ik wil het scherm begrijpen</strong><span>Lees de rondleiding (7) en het ruimteweer (8).</span></a>
<a href="#hc-13"><strong>Mijn oude klok bevroor</strong><span>Ga meteen naar "oude klok, nieuwe server" (13).</span></a>
</div>

Wil je er zelf een bouwen? Ga naar [hoofdstuk 14](#hc-14). Onbekende woorden staan in de [woordenlijst](#hc-18).

<h2 id="hc-1">1. Waarom deze gids</h2>

Via Filip, ON4RF, kon ik een van de laatste kant-en-klare HamClocks op de kop tikken die hij nog had: een klein kastje, nieuw in de doos, dat je met een HDMI-kabel op een scherm aansluit. Filip stelt het vooraf in met je roepnaam en locator.

Toen ik me erin begon in te lezen, liep ik tegen twee problemen aan. De meeste uitleg gaat ervan uit dat je al weet wat SFI, Kp of VOACAP betekenen. En sinds begin 2026 is er veel veranderd: de maker van HamClock overleed, de oorspronkelijke server ging offline en de gemeenschap nam het over. Veel handleidingen op het internet kloppen daardoor niet meer.

Deze gids brengt alles samen wat ik vond: de officiële handleiding van het nieuwe team, de websites van de verschillende projecten, de presentatie en demo van Filip, en de ervaring van andere amateurs. De bronnen staan op het einde. Waar iets afhangt van je eigen klok of land, zeg ik dat, zodat je het zelf kan nakijken.

<h3 id="hc-1-1">1.1 Waarom HamClock ertoe doet, en waarom deze kennis niet verloren mag gaan</h3>

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Waarom het ertoe doet</p>
Voor een nieuwe amateur is propagatie het moeilijkste om gevoel voor te krijgen. Je kan de ionosfeer niet zien, en een band die 's middags dood is, kan bij valavond vol DX zitten. Een HamClock maakt dat elke dag zichtbaar, op één scherm, zonder moeite. Je kijkt ernaar, je luistert op de band, en na een paar weken herken je de patronen zelf. Daarom hebben zoveel shacks en clubs er een, en daarom is een gedeeld scherm zo'n goede gespreksstarter op een clubavond.
</div>

Drie dingen maken het de moeite om dit nu op te schrijven:

- **Het verdween bijna.** De maker overleed, de server waarvan alles afhing zou offline gaan, en een paar maanden wist niemand of de klokken zouden blijven werken. Ze werken nog, omdat een gemeenschap insprong. Maar net die geschiedenis is het soort kennis dat vervaagt: over een jaar weten weinig nieuwe eigenaars nog waarom er twee backends zijn, wat `-b` betekent of waarom een oude truc met het hosts-bestand nu een slecht idee is.
- **De informatie is verspreid en deels verouderd.** Er bestaat goede uitleg in forumberichten, video's, pdf's en blogs, maar veel daarvan is van voor 2026. Sommige beschrijven een server die niet meer bestaat. Een nieuwkomer kan niet zien welk advies nog geldt.
- **Twee gelijkaardige namen zorgen voor verwarring.** "HamClock", "Open HamClock", "OpenHamClock", "hamclock.com" en "hamclock.co.uk" zijn verschillende dingen. Deze gids houdt ze uit elkaar.

Ik schreef dit als naslagwerk waar je naar kan terugkeren: een verslag van wat HamClock is, hoe het werkt, hoe je het instelt en wat je doet als er iets stuk gaat, zoals het er in november 2026 voor staat. Kom je hier via een zoekopdracht, dan zijn dit de vragen die het beantwoordt:

| Vraag | Waar vind je het antwoord |
|---|---|
| Werkt HamClock nog in 2026? | [Hoofdstuk 3](#hc-3) en [hoofdstuk 5](#hc-5) |
| Wie onderhoudt HamClock nu? | [Hoofdstuk 3](#hc-3) |
| Mijn HamClock bevroor of toont oude gegevens. Wat nu? | [Hoofdstuk 13](#hc-13) en [hoofdstuk 15](#hc-15) |
| Hoe schakel ik over naar een nieuwe backend (OHB of hamclock.com)? | [Hoofdstuk 13](#hc-13) |
| Wat moet ik kopen of bouwen om er een te hebben? | [Hoofdstuk 6](#hc-6) en [hoofdstuk 14](#hc-14) |
| Hoe sluit ik hem aan, en wat zit er in het kastje? | [Hoofdstuk 2.1](#hc-2-1) en [hoofdstuk 2.3](#hc-2-3) |
| Hoe lees ik de ruimteweercijfers? | [Hoofdstuk 8](#hc-8) en het aparte artikel [Je HamClock lezen](/nl/hamclock-scherm-lezen/) |
| Is er een alternatief in de browser, zonder iets te installeren? | [Hoofdstuk 16](#hc-16) |

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Dit veroudert</p>
HamClock verandert snel; om de paar weken verschijnt er een nieuwe versie. Waar ik iets niet zelf kon nakijken, zeg ik dat. Zie je iets wat verouderd of fout is, laat het me dan weten via de [contactpagina](/contact/), zodat ik het kan verbeteren.
</div>

<h2 id="hc-2">2. Wat is een HamClock?</h2>

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Snelle antwoorden op de vier vragen die beginners eerst stellen</p>
**Staat hij altijd aan?** Ja, daarvoor is hij gemaakt. HamClock is een kioskprogramma: het draait de hele dag, ververst zichzelf, en je hoeft nooit iets aan te klikken. Het kastje verbruikt maar een paar watt; het scherm verbruikt het meeste. Je kan het scherm 's nachts dimmen of uitzetten op setup-pagina 8 ([10.9](#hc-10)), of het scherm gewoon zelf uitzetten terwijl de klok blijft draaien. Om alles netjes uit te zetten, gebruik je **Shutdown computer** in het hangslotmenu, en pas daarna trek je de stekker uit.

**Heb ik een tv nodig?** Nee, maar je hebt een scherm met een HDMI-ingang nodig: een oude tv, een computerscherm, om het even wat. Wil je geen vast scherm, dan kan je de klok ook alleen in de browser van je pc, tablet of gsm bekijken ([11.6](#hc-11-6)). Of een kastje goed draait zonder aangesloten scherm, hangt af van het toestel; sommige minipc's willen bij het opstarten een scherm zien, dus test het of vraag het aan je leverancier.

**Heb ik een aanraakscherm nodig?** Nee. Een gewone muis volstaat, en die heb je alleen nodig voor de eerste instelling. Daarna kan je hem weghalen. Een aanraakscherm werkt ook, maar is optioneel ([2.2](#hc-2-2)).

**Kan ik hem vanaf mijn pc bedienen?** Ja, volledig, de instellingen inbegrepen. Open `http://IP-van-je-klok:8081/live.html` in de browser van een computer in hetzelfde netwerk. Je ziet precies hetzelfde scherm en kan alles aanklikken. Om alleen te kijken, gebruik je poort 8082. Details staan in [hoofdstuk 2.2](#hc-2-2) en [hoofdstuk 11.6](#hc-11-6).
</div>

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">Wat het is</p>
**HamClock** is gratis software die op één scherm toont wat een radioamateur wil weten over de toestand van de banden, de zon en de wereld. De maker, Elwood Downey, WB0OEW, noemde het een **kioskprogramma**: het draait de hele dag zonder dat je iets moet aanklikken, en het ververst zichzelf.
</div>

Op één scherm zie je onder meer:

- de **UTC-tijd**, groot en duidelijk, plus je lokale tijd;
- een **wereldkaart** met dag en nacht en de **grey line** (de schemerzone);
- de **bandcondities**: welke banden overdag en 's nachts open zijn;
- **ruimteweer**: zonnevlekken, zonneflux, geomagnetische onrust, zonnevlammen;
- **live spots**: wie er nu waar gehoord wordt, via de DX-cluster en PSKReporter;
- **contesten** van dit weekend en lopende **DXpedities**;
- **satellieten** en het **ISS**, met het tijdstip waarop ze over je hoofd komen;
- de **maan**, met een planner voor **EME** (verbindingen via de maan);
- het **weer** bij jou en bij het andere station.

Het programma draait op Linux. Je ziet het op een Raspberry Pi met een klein scherm, op een oude tv aan de muur boven je station, of op een kant-en-klaar kastje zoals dat van ON4RF. Je kan het ook bekijken in een webbrowser op je pc, tablet of gsm.

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Wat het niet is</p>
Een HamClock is geen radio en geen logboek. Hij zendt niets uit en bestuurt je radio niet, tenzij je dat later zelf instelt ([hoofdstuk 17](#hc-17)). Je hebt zelfs geen vergunning nodig om hem te gebruiken: een kortegolfluisteraar (SWL, in België een ONL) heeft er evenveel aan.
</div>

<h3 id="hc-2-1">2.1 Hoe sluit je hem aan</h3>

Een HamClock is een kleine computer met een scherm en een internetverbinding. Meer heeft hij niet nodig. Hij hoeft niet bij je radio te staan en heeft geen verbinding met je radio: hij haalt alles van het internet.

<figure class="dm-fig"><img src="/assets/images/hamclock/hc-hookup.svg" alt="Schema: het HamClock-kastje in het midden, met HDMI verbonden met een scherm, met een netwerkkabel met een router, met USB met een muis en toetsenbord, en met de voeding" loading="lazy"><figcaption>Vijf aansluitingen, waarvan twee (muis en toetsenbord) alleen voor de eerste instelling.</figcaption></figure>

| Wat | Aansluiten op | Goed om te weten |
|---|---|---|
| Scherm | HDMI-ingang van een computerscherm of tv | Een oude flatscreen-tv werkt prima. Kies de juiste HDMI-ingang op het scherm met de afstandsbediening of de bronknop. Een Raspberry Pi 4 of 5 heeft een kabel **micro-HDMI naar HDMI** nodig; een gewone HDMI-kabel past niet in de Pi. |
| Internet | Netwerkkabel (UTP) naar je router of switch, of Wi-Fi | Een kabel is betrouwbaarder. Voor Wi-Fi kies je de eerste keer je netwerk met muis en toetsenbord. |
| Stroom | De meegeleverde adapter in het stopcontact | Gebruik de juiste voeding. Een te zwakke voeding geeft vreemde problemen (herstarts, een beschadigde SD-kaart). |
| Muis | USB-poort | Alleen voor de eerste instelling, of als je liever op het toestel zelf werkt. |
| Toetsenbord | USB-poort | Alleen om velden in te vullen. Er is ook een schermtoetsenbord. |
| Aanraakscherm | HDMI voor het beeld plus USB voor de aanraking | Kan: je tikt waar je anders klikt. Sommige toestellen vragen bij de eerste start om de aanraking te kalibreren. |

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: de eerste keer aansluiten</p>
1. Zet of hang het scherm waar je het vanaf je operatorplek kan zien, bijvoorbeeld boven je hoofdscherm.
2. Sluit de HDMI-kabel aan tussen het kastje en het scherm. Druk op het scherm op de bron- of inputknop tot je de HDMI-ingang ziet die je gebruikte (bijvoorbeeld HDMI 2).
3. Steek een netwerkkabel in het kastje en in een vrije poort van je router of switch.
4. Steek de muis (en het toetsenbord, als je er een hebt) in een USB-poort.
5. Steek de voeding als laatste in. Het kastje start vanzelf en HamClock verschijnt na een minuutje.
6. Controleer de vier tekens dat het werkt ([9.6](#hc-9-6)). Het volledige stappenplan, Wi-Fi inbegrepen, staat in [hoofdstuk 9](#hc-9).
</div>

<h3 id="hc-2-2">2.2 Hoe bedien je hem</h3>

Je bedient een HamClock op een van vier manieren, en je kan ze combineren.

| Manier | Wat je nodig hebt | Wanneer gebruiken |
|---|---|---|
| Muis (en toetsenbord) op het toestel | Een USB-muis | De eerste instelling, of als de klok binnen handbereik staat |
| Aanraakscherm | Een scherm met aanraking | Een klok op je bureau: tik waar je zou klikken |
| Webbrowser op een andere computer, tablet of gsm in je thuisnetwerk | Het IP-adres van de klok | De klok hangt aan de muur en je wilt hem vanaf je pc bedienen: `http://IP-van-je-klok:8081/live.html` |
| Bureaublad op afstand (VNC, NoMachine) | Die software op de klok en op je pc | Om het hele toestel over te nemen, ook als HamClock zelf niet draait |

De basisbewegingen zijn overal dezelfde:

| Beweging | Wat ze doet |
|---|---|
| Klik (of tik) linksboven in een vak | Het menu van dat vak: kies wat het toont |
| Klik in het midden van een vak | Het submenu of de extra functies van dat vak |
| Klik op de kaart | Die plaats wordt je DX |
| Klik op een regel in een lijst (cluster, ONTA) | Dat station wordt je DX |
| Beweeg de muis over de kaart of een spot | Details in de infotabel linksboven op de kaart |
| Klik op het hangslotje | Het bedieningsmenu: vergrendelen, herstarten, afsluiten |
| Ctrl+klik of de middelste muisknop | Een korte helptekst bij dat onderdeel |
| Rechtsklik rechts- of linksboven in een wisselend vak | Volgende of vorige keuze |
| Scrollwiel (alleen Mercatorkaart) | In- en uitzoomen op de kaart |

Voor velden die je moet invullen (roepnaam, locator, clusterserver) gebruik je het schermtoetsenbord of een gewoon toetsenbord; meer in [hoofdstuk 10](#hc-10). Is alles ingesteld, dan kan je muis en toetsenbord weghalen. De klok draait vanzelf verder, en wat je nog wilt wijzigen, doe je vanuit de browser.

<h3 id="hc-2-3">2.3 Wat zit er in het kastje, en waarmee verbindt het?</h3>

<div class="dm-box" markdown="1">
<p class="dm-box-label">Kort</p>
Een kant-en-klare HamClock is een kleine computer zonder eigen scherm. Hij heeft een processor, geheugen en opslag, een Linux-besturingssysteem, en het HamClock-programma dat vanzelf start. Hij stuurt het beeld via HDMI naar je scherm en haalt al zijn gegevens van het internet, via een netwerkkabel of Wi-Fi.
</div>

<figure class="dm-fig"><img src="/assets/images/hamclock/hc-inside-box.svg" alt="Blokschema van het kastje: processor, geheugen, opslag met micro-SD-sleuf, de softwarelagen Linux, HamClock en webserver, en de aansluitingen HDMI, USB, Wi-Fi, netwerk, audio en stroom" loading="lazy"><figcaption>Wat er in een kant-en-klaar kastje zit, en welke aansluitingen het aan de buitenkant heeft.</figcaption></figure>

Het kastje dat ik van Filip, ON4RF, kreeg, bleek een **HK1 RBOX** te zijn: een kleine tv-box van het Android-type, leeggemaakt en voorzien van een Linux-bureaublad met HamClock erop. Hetzelfde soort kastje wordt in de VS door N0LSR verkocht als kant-en-klare HamClock. Op het mijne noemt het bureaublad zichzelf "Quadra", de naam van het Inovato Quadra-systeem waarvan het afgeleid is, en de Wi-Fi komt van een kleine **USB-Wi-Fi-stick (dongle)** met een lampje. Het netwerkmenu toont ook een Ethernet-verbinding, dus een netwerkkabel kan ook. Zulke tv-boxen bestaan in veel varianten, dus ik geef geen exacte specificaties: kijk het na voor het jouwe. Andere kastjes, zoals een Raspberry Pi of de originele Inovato Quadra, zijn volgens hetzelfde idee gebouwd met andere onderdelen. Het principe blijft hetzelfde.

<figure class="dm-fig dm-narrow"><img src="/assets/images/hamclock/hc-real-hk1-rbox.jpg" alt="De HK1 RBOX tv-box: een plat zwart kastje met het HK1 RBOX-logo en een klein blauw lampje, met een HDMI-kabel aangesloten" loading="lazy"><figcaption>Mijn HamClock-computer: een HK1 RBOX tv-box, niet groter dan een bierviltje.</figcaption></figure>

| Onderdeel | Wat het doet voor HamClock |
|---|---|
| Processor en geheugen | Tekenen het scherm en berekenen zon, maan en satellieten. HamClock is licht, dus een kleine, goedkope computer volstaat. |
| Opslag (en micro-SD-sleuf) | Bevat het besturingssysteem, het programma en je instellingen. Op een Raspberry Pi is de SD-kaart de hoofdopslag, daarom is een goede kaart belangrijk ([hoofdstuk 14.2](#hc-14-2)). |
| Besturingssysteem (Linux) | Start het programma bij het aanzetten, zodat de klok verschijnt zonder dat je iets doet. |
| HamClock-programma | De client: vraagt gegevens aan de backend en tekent het scherm ([hoofdstuk 5](#hc-5)). |
| Ingebouwde webserver | Laat je de klok bekijken en bedienen vanuit een browser op poort 8080, 8081 en 8082 ([hoofdstuk 5](#hc-5)). |
| HDMI | Het beeld naar je scherm. |
| USB | Muis en toetsenbord voor de eerste instelling, en optionele extra's. |
| Wi-Fi of netwerkpoort | De verbinding met het internet. |

### Hoe verbindt hij met je thuisnetwerk en het internet?

<figure class="dm-fig"><img src="/assets/images/hamclock/hc-home-network.svg" alt="Schema thuisnetwerk: het HamClock-kastje verbindt met de router via netwerkkabel of Wi-Fi; de router verbindt met het internet met de backend, de DX-cluster en de tijdserver; een pc en een gsm bekijken de klok in een browser; een scherm hangt via HDMI aan het kastje" loading="lazy"><figcaption>De klok maakt alleen uitgaande verbindingen. Je pc en gsm praten ermee binnen je eigen netwerk.</figcaption></figure>

Drie dingen zijn goed om te weten:

1. **De klok stelt de vragen.** Hij maakt zelf verbinding met de backendserver, de DX-cluster en een tijdserver. Niets van het internet moet je klok bereiken, dus je hebt **geen** port forwarding nodig en hoeft niets open te zetten in je router. Poort 8080, 8081 en 8082 zijn voor toestellen binnen je eigen netwerk.
2. **Je pc en gsm kijken alleen mee.** Ze openen de eigen webpagina van de klok in een browser ([hoofdstuk 11.6](#hc-11-6)). Staat je pc uit, dan blijft de klok gewoon draaien.
3. **Er is geen verbinding met je radio.** Je hebt geen antenne, geen kabel naar je transceiver en geen radio-uitrusting nodig. Een HamClock werkt even goed in een kamer zonder radio. Een koppeling met een radio, rotor of GPS kan, maar is optioneel ([hoofdstuk 17](#hc-17)).

### Wi-Fi of een netwerkkabel?

Een netwerkkabel (UTP) is betrouwbaarder en vraagt geen instelling: insteken en de klok heeft internet. Wi-Fi werkt ook goed, als het signaal goed is waar het kastje staat. De info bar kan de Wi-Fi-sterkte tonen, en een klik erop toont een grafiek van het signaal.

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: het kastje met Wi-Fi verbinden</p>
1. Sluit een scherm, een muis en, als je er een hebt, een toetsenbord aan op het kastje, en zet het aan.
2. Draait HamClock op volledig scherm, klik dan op het hangslotje en kies **Exit HamClock** (twee keer **OK**), zodat je op het bureaublad komt. Doe dit op het toestel zelf.
3. Klik op het netwerkicoon in de balk van het bureaublad, meestal rechtsboven of rechtsonder (het lijkt op een Wi-Fi-waaier of twee pijltjes).
4. Kies je netwerk in de lijst en typ het Wi-Fi-wachtwoord.
5. Wacht tot het icoon toont dat je verbonden bent en herstart dan het kastje. HamClock start opnieuw.
6. Controleer in de info bar dat de klok nu een lokaal IP-adres en een backendserver toont.

De volledige versie met foto's van de echte schermen, ook hoe je de Wi-Fi automatisch laat herverbinden, staat in [9.5](#hc-9-5).
</div>

Valt de Wi-Fi weg, dan houdt de klok zijn laatste gegevens op het scherm maar kan hij ze niet verversen. Een groot vraagteken naast de klok, of een klok die op 00:00 op 1 januari 1970 blijft staan, betekent dat hij geen verbinding heeft en de tijd niet kent. Controleer de router, het signaal en de kabel, en zie [hoofdstuk 15](#hc-15). Is het signaal zwak waar het scherm hangt, dan is een netwerkkabel de oplossing, of een kleine Wi-Fi-versterker bij het kastje.

### Wat kan je eraan toevoegen, als je wilt?

| Extra | Aansluiten via | Wat het je geeft |
|---|---|---|
| Muis en toetsenbord | USB | Instellen en typen |
| Aanraakscherm | HDMI plus USB | Bedienen door te tikken |
| GPS | USB | Een locatie die je volgt, handig in een mobilhome |
| Radio of rotor | Netwerk, via hamlib of flrig | Klik op een spot en je radio stemt af ([hoofdstuk 17.4](#hc-17)) |
| Temperatuur- en druksensor (BME280) | Pinnen van de Raspberry Pi | Shackweer op het scherm |

Niets daarvan is nodig om te beginnen. De basisset is: het kastje, een voeding, een scherm en een internetverbinding.

<h2 id="hc-3">3. Een stukje geschiedenis: Elwood Downey, WB0OEW</h2>

<div class="dm-box" markdown="1">
<p class="dm-box-label">Kort</p>
HamClock is het werk van één man, Elwood Downey, WB0OEW. Sinds zijn overlijden in januari 2026 zet de radioamateurgemeenschap het verder.
</div>

### De maker

Elwood had sinds 1974 een vergunning als WB0OEW. Van beroep was hij ingenieur elektronica en software, gespecialiseerd in de besturing van telescopen en andere astronomische instrumenten. Hij schreef ook XEphem, een bekend astronomieprogramma. Die achtergrond merk je: de berekeningen van zon, maan, satellieten en planeten in HamClock zijn heel nauwkeurig. Zijn kleine bedrijf heette Clear Sky Institute, en daar stond ook de website van HamClock.

### Van bouwproject tot shackklassieker

In oktober 2017 publiceerde QST, het tijdschrift van de ARRL, Elwoods artikel over een bureauklok die de exacte tijd, geografie, tijdzones en zonneactiviteit toont. De eerste versie draaide op een piepklein Wi-Fi-bordje (de Adafruit HUZZAH ESP8266) achter een scherm van 7 inch. Versies voor de Raspberry Pi en gewone Linux-computers volgden. Elwood onderhield het bijna tien jaar en voegde maand na maand nieuwe functies toe.

### Januari 2026: een silent key

Op donderdag 29 januari 2026 overleed Elwood onverwacht. Zijn website meldde daarna dat HamClock het einde van zijn levensduur bereikt had, dat versie 4.22 de laatste was, en dat alle HamClocks in juni 2026 zouden stoppen met werken.

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Waarom zou een programma stoppen met werken?</p>
HamClock bestaat uit twee delen. Het programma op je toestel (de **client**) was open source. De server die alle gegevens verzamelt (de **backend**) draaide bij Elwood en was niet openbaar. Zonder die server krijgt je klok geen verse gegevens ([hoofdstuk 5](#hc-5)).

Er was één meevaller. In zijn laatste versie, 4.22, had Elwood de optie **-b** ingebouwd, waarmee een klok naar een andere backend kan wijzen. Precies dat maakte het mogelijk dat anderen zijn werk overnamen.
</div>

### De gemeenschap neemt het over

Binnen een paar weken werkten verschillende groepen aan een oplossing:

- **Open HamClock Backend (OHB)**: een open-source vervanger voor de server, gestart door Brian Wilkins, KO4AQF, en Austin, KN4LNB. Een gratis publieke server, `ohb.hamclock.app`, draait in een commercieel datacenter. Hetzelfde team onderhoudt ook het HamClock-programma zelf verder. Website: [ohb.works](https://ohb.works).
- **hamclock.com**: een tweede backend van Bruce Edrich, W4BAE, met eigen scripts en kant-en-klare images.
- **OpenHamClock**: een volledig nieuw programma van Chris Hetherington, K0CJH, dat in een webbrowser draait ([hoofdstuk 16](#hc-16)).
- Handleidingen en scripts van onder meer Keith Maton, G6NHU (QSO365), en een Mac-versie van Hubert, KF0VWD.

In België meldde de UBA op 26 februari 2026 dat er een backend van de gemeenschap beschikbaar was. Op dat moment draaiden er gemiddeld ongeveer 1 600 HamClocks tegelijk.

<figure class="dm-fig"><img src="/assets/images/hamclock/hc-timeline.svg" alt="Tijdlijn van 1974 tot november 2026: vergunning, QST-artikel, versie 4.22, Elwood SK, start van OHB en OpenHamClock, publieke OHB-server, versie 4.24, Clear Sky-server offline, versie 4.32, versie 4.33" loading="lazy"><figcaption>HamClock in tien momenten.</figcaption></figure>

| Wanneer | Wat |
|---|---|
| 1974 | Elwood Downey krijgt zijn vergunning als WB0OEW |
| Oktober 2017 | QST-artikel over HamClock (ESP8266 met een scherm van 7 inch) |
| 17 januari 2026 | Versie 4.22, Elwoods laatste, met de optie -b |
| 29 januari 2026 | Elwood wordt silent key; aankondiging dat de klokken in juni stoppen |
| Februari 2026 | Start van OHB en OpenHamClock; nieuwsbericht van de UBA (26 februari) |
| Voorjaar 2026 | Publieke OHB-server ohb.hamclock.app; versie 4.23 toont de backend in de statusregel |
| Versie 4.24 | OHB wordt de standaardserver voor nieuwe clients |
| Juni 2026 | De oorspronkelijke server van Clear Sky Institute gaat offline |
| September 2026 | Versie 4.32 met ondersteuning voor Android en Fire; een nieuwe handleiding van 118 pagina's |
| November 2026 | Versie 4.33, waarmee mijn klok geleverd werd |
| December 2026 | Versie 4.34; mijn klok werkte zichzelf bij de eerste keer online bij |

Het project ging niet dood; het ging net sneller. Sinds 4.22 kwamen er tientallen functies bij, zoals een vak met bandcondities, vliegtuigen via ADS-B, bliksem op de kaart, APRS, HamAlert en een Android-app. Elke nieuwe versie is opgedragen aan Elwood Downey, WB0OEW (SK).

<h2 id="hc-4">4. Waarom en wanneer gebruik je een HamClock?</h2>

Radio hangt af van dingen die je niet kan zien: de ionosfeer, de zon, het uur van de dag. Een HamClock zet die informatie de hele dag op één scherm. Een blik naar de muur volstaat.

### Voor wie?

| Wie | Wat je eraan hebt |
|---|---|
| Beginner | Propagatie leren door elke dag te kijken: 10 m gaat open bij een hoge zonneflux, 80 m werkt 's nachts, na een zonnevlam valt de kortegolf overdag een tijdje stil |
| DXer | Zien wanneer een band opengaat naar een continent, en wie er nu in de cluster staat |
| Contester | Het weekendprogramma, de banden en de spots in één oogopslag |
| Satellietoperator | Weten wanneer het ISS of een andere satelliet overkomt, hoe hoog en in welke richting |
| EME-operator | Weten wanneer de maan voor beide stations boven de horizon staat |
| Kortegolfluisteraar (SWL/ONL) | Zien welke banden open zijn en waar er activiteit is |
| Club | Een groot scherm in het clublokaal of op een velddag |

### Wanneer gebruik je hem?

- **Voor je de radio aanzet:** welke band maakt vandaag een kans?
- **Tijdens het werken:** wie wordt gespot, waar ligt de grey line, waar moet de antenne naartoe?
- **Om te plannen:** welke contesten komen eraan, wanneer komt een satelliet over, wanneer is er een EME-venster?
- **Gewoon als klok.** Radioamateurs loggen in UTC; met een HamClock heb je die altijd in grote cijfers.

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Wat je niet moet verwachten</p>
Een HamClock toont metingen en voorspellingen, geen garanties. De voorspellingen gaan uit van ideale antennes en een stille locatie. Spots van digitale modes zoals FT8 tonen dat een band open is, niet dat SSB ook zal werken: FT8 decodeert signalen die je met je oren nooit zou horen. Gebruik de klok als wegwijzer, en ga dan zelf luisteren op de band.
</div>

<h2 id="hc-5">5. Hoe werkt het achter het scherm?</h2>

<div class="dm-box" markdown="1">
<p class="dm-box-label">Kort</p>
Een HamClock haalt bijna al zijn gegevens van een server op het internet, de **backend**. Zonder werkende backend blijft je scherm hangen op oude gegevens.
</div>

<figure class="dm-fig"><img src="/assets/images/hamclock/hc-backend.svg" alt="Schema: gegevensbronnen zoals NOAA, HamQSL, PSKReporter en VOACAP voeden een backendserver, die je HamClock voedt; de DX-cluster verbindt rechtstreeks; je kijkt via HDMI, in een browser of op een gsm" loading="lazy"><figcaption>Gegevensbronnen, backend, client, en de manieren om te kijken.</figcaption></figure>

### Client en backend

1. De **client** is het programma op je toestel. Het tekent het scherm, berekent zon, maan en satellieten, en reageert op je klikken.
2. De **backend** is een server op het internet. Om de paar minuten haalt hij gegevens op bij tientallen bronnen, zet ze om in kaarten en lijsten, en levert ze aan alle klokken.

Dat is efficiënt: duizenden klokken bestoken de bronnen niet elk afzonderlijk. Maar je klok valt stil als de backend verdwijnt, en dat is precies wat er rond juni 2026 met Elwoods oorspronkelijke server gebeurde. Eén uitzondering: voor de **DX-cluster** maakt je klok zelf verbinding, rechtstreeks met een clusterserver zoals dxspider.co.uk.

### Welke backends bestaan er?

| Backend | Adres | Beheerd door | Opmerkingen |
|---|---|---|---|
| Open HamClock Backend (OHB) | `ohb.hamclock.app:80` | Team rond KO4AQF en G1FEF | Open source, gratis, de standaard vanaf clientversie 4.24 |
| hamclock.com | `hamclock.com:80` | Bruce Edrich, W4BAE | Eigen scripts en images, gratis voor de klassieke HamClock |
| Clear Sky Institute | (oud) | Elwood Downey (SK) | Offline. Een klok die nog hiernaar wijst, krijgt geen verse gegevens. |

Beide werkende backends doen hun werk. Kies er een en blijf erbij. Mijn klok van ON4RF draait op OHB.

### Waar komen de gegevens vandaan?

| Wat je ziet | Bron |
|---|---|
| Zonneflux, Kp-index, röntgenstraling, poollicht, DRAP | NOAA Space Weather Prediction Center |
| Bandcondities (Poor, Fair, Good) | Paul Herrman, N0NBH, via HamQSL.com |
| Live spots | PSKReporter, Reverse Beacon Network, WSPR |
| MUF in realtime | Ionosondes via KC2G en GIRO |
| Propagatievoorspelling | VOACAP |
| Satellietbanen | CelesTrak, AMSAT |
| Contesten | WA7BNM |
| DXpedities | NG3K, DXNews |
| Weer | OpenWeatherMap |

### Hoe kan je naar de klok kijken?

| Manier | Adres | Wat je krijgt |
|---|---|---|
| Rechtstreeks | HDMI-scherm of tv | Het volledige scherm |
| Browser, met bediening | `http://IP-van-je-klok:8081/live.html` | Een volledige kopie van het scherm; je kan klikken en instellingen wijzigen |
| Browser, alleen kijken | `http://IP-van-je-klok:8082/live.html` | Een kopie zonder bediening |
| Gsm | `http://IP-van-je-klok:8080/dashboard.html` | Een eenvoudige tekstversie |

De webversies werken alleen zolang het HamClock-programma op het toestel draait.

<h2 id="hc-6">6. Wat heb je nodig? De mogelijke routes</h2>

<div class="dm-box" markdown="1">
<p class="dm-box-label">Kort</p>
De makkelijkste route is een kant-en-klaar kastje. Wil je gewoon eens proeven zonder iets te installeren, open dan OpenHamClock in je browser.
</div>

<figure class="dm-fig"><img src="/assets/images/hamclock/hc-decision.svg" alt="Beslissingsboom: heb je een HamClock; toont hij een nieuwe server en versie 4.24 of hoger; wil je iets installeren; welk toestel" loading="lazy"><figcaption>Welke route is de jouwe?</figcaption></figure>

Alle routes, van makkelijk naar moeilijk:

| Route | Wat je nodig hebt | Moeilijkheid | Opmerkingen |
|---|---|---|---|
| Kant-en-klaar kastje (bijvoorbeeld ON4RF) | Het kastje, een HDMI-scherm, internet | Heel makkelijk | Vooraf ingesteld; levering in Europa; persoonlijke hulp |
| Kant-en-klaar kastje uit de VS (Inovato Quadra, N0LSR HK1RBOX) | Hetzelfde | Heel makkelijk | Inovato levert niet buiten de VS |
| Raspberry Pi met een kant-en-klare image | Pi 3, 4 of 5, SD-kaart, voeding, scherm | Makkelijk | Image wegschrijven, opstarten, roepnaam invullen |
| Raspberry Pi of Linux-pc, zelf bouwen | Hetzelfde, plus wat geduld | Gemiddeld | Een script doet het meeste werk |
| Windows-pc | Windows 10 of 11 | Makkelijk tot moeilijk | Eigen programma van 9M2PJU, of de omweg via WSL |
| Mac | macOS | Makkelijk | HamClock Launcher van KF0VWD |
| Android, Fire-tablet, Fire TV | Een toestel met de app | Makkelijk | Kijk na of de app in de appwinkel van jouw land staat |
| OpenHamClock in plaats van HamClock | Een webbrowser | Heel makkelijk | Een ander programma, zie [hoofdstuk 16](#hc-16) |

### Het kastje van ON4RF

Filip, ON4RF, bouwt zijn HamClocks op een kleine tv-box; de mijne is een HK1 RBOX met een Linux-bureaublad, een USB-Wi-Fi-stick en de nieuwste HamClock ([2.3](#hc-2-3)). Hij stelt je roepnaam en locator in en zet al een paar vakken klaar, zodat de klok meteen iets nuttigs toont. Het is echt een kleine computer: je kan hem ook voor andere dingen gebruiken. Hij levert in heel Europa en helpt je persoonlijk als er iets misloopt.

### Wat je bijna altijd nodig hebt

- **Een scherm met een HDMI-ingang.** Een oude flatscreen-tv werkt prima en krijgt een tweede leven in de shack.
- **Een stabiele internetverbinding**, liefst met een netwerkkabel (UTP). Wi-Fi werkt ook, maar een kabel is betrouwbaarder.
- **Tijdelijk een muis en een toetsenbord**, voor de eerste instelling. Daarna kan alles vanuit de browser.
- **Voor een Raspberry Pi 4 of 5:** een kabel micro-HDMI naar HDMI. Een gewone HDMI-kabel past niet.

### Welke resolutie?

HamClock bestaat in vier vaste formaten: 800×480, 1600×960, 2400×1440 en 3200×1920 pixels. Een gewoon Full HD-scherm (1920×1080) is het best gediend met **1600×960**. Dat is iets kleiner dan het scherm, dus op volledig scherm krijg je een smalle zwarte rand. Dat is geen fout.

<h2 id="hc-7">7. Een rondleiding langs het scherm</h2>

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Wil je weten wat elk getal betekent?</p>
Dit hoofdstuk toont wat elk deel van het scherm is en hoe je het instelt. Hoe je elke parameter **leest en interpreteert**, met echte schermen en uitgewerkte voorbeelden, staat in het aparte artikel [Je HamClock lezen](/nl/hamclock-scherm-lezen/).
</div>

<div class="dm-box" markdown="1">
<p class="dm-box-label">Kort</p>
Het scherm heeft **vijf zones**, en bijna elk vak kan andere informatie naar keuze tonen. Ken je de vijf zones en het keuzemenu, dan vind je je weg.
</div>

<figure class="dm-fig"><img src="/assets/images/hamclock/hc-zones.svg" alt="Indeling van het HamClock-scherm: zone 1 lokale info linksboven, zone 2 drie datavakken bovenaan in het midden, zone 3 smal zijvak rechtsboven, zone 4 flexvakken links, zone 5 wereldkaart" loading="lazy"><figcaption>De vijf zones van het scherm.</figcaption></figure>

| Zone | Waar | Wat staat er |
|---|---|---|
| 1. Lokaal infovak | Linksboven | Roepnaam, info bar, versie, UTC-klok, datum, hangslotje |
| 2. Drie datavakken | Bovenaan, in het midden | Naar keuze: bandcondities, contesten, maan, ruimteweer en meer |
| 3. Zijvak | Smalle kolom rechtsboven | Belangrijke ruimteweer- of weercijfers, bakens, helderheid |
| 4. Flexvakken | Links, onder het infovak | DE (jij) en DX (het andere station), of een lijst zoals de DX-cluster |
| 5. Wereldkaart | Het grootste deel | Projectie, stijl, raster, spots, zon, maan, satellieten |

Hier is een echt scherm met de onderdelen genummerd. Deze afbeelding komt uit de advertentie van ON4RF en toont nog versie 4.32 met de standaardtekst "Callsign".

<figure class="dm-fig"><img src="/assets/images/hamclock/hamclock-full-screen-numbered.jpg" alt="Volledig HamClock-scherm met gele nummers 1 tot 9 op de roepnaam, de klok, contesten, HF-banden, maan, weer, DX-cluster, kaartknoppen en de kaart" loading="lazy"><figcaption>Een volledig scherm, versie 4.32. Afbeelding: ON4RF.</figcaption></figure>

<ol class="hc-legend-list">
<li><b>1</b>Roepnaam (nog de standaardtekst), uptime, lokaal IP, versie V4.32</li>
<li><b>2</b>UTC-klok en datum; ernaast de UTC-knop, het hangslotje en de stopwatch</li>
<li><b>3</b>Contests: de wedstrijden van dit weekend</li>
<li><b>4</b>HF Bands: bandcondities overdag en 's nachts (N0NBH)</li>
<li><b>5</b>Maan: azimut, elevatie, fase</li>
<li><b>6</b>Weer bij de DX (hier nog in Fahrenheit en mph)</li>
<li><b>7</b>DX-cluster: spots met frequentie, roepnaam, ouderdom</li>
<li><b>8</b>Kaartknoppen: stijl (Terrain), Borders, ADS-B</li>
<li><b>9</b>Kaart: grey line, spots en paden in bandkleuren</li>
</ol>

<h3 id="hc-7-1">7.1 Basisbediening: kiezen wat een vak toont</h3>

Dit stappenplan werkt voor elk datavak (zone 2) en voor het grote flexvak (zone 4).

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: de inhoud van een vak kiezen</p>
1. Klik linksboven in het vak, op of naast de titel.
2. Er opent een menu met vijf inklapbare groepen: **Space WX** (ruimteweer), **DX & Contest**, **Weather**, **Sky & Space** en **Other**.
3. Klik op een groep om ze te openen.
4. Vink aan wat je wilt zien. Vink je meer dan één onderdeel aan, dan wisselt het vak vanzelf tussen je keuzes.
5. Klik op **Ok**.
</div>

Goed om te weten:

- Elke keuze kan maar in één vak tegelijk staan. Staat Contests al in vak A, dan kan je het niet ook in vak B zetten.
- Je moet minstens één onderdeel aanvinken, anders sluit het menu niet.
- Wisselt een vak, dan forceert Ctrl+klik op de titel de volgende keuze. Een rechtsklik rechtsboven in een vak springt naar de volgende keuze, linksboven naar de vorige.
- Veel vakken hebben een submenu: klik in het midden van het vak.
- Hulp nodig? Ctrl+klik of de middelste muisknop op een onderdeel toont een korte helptekst.
- Lange lijsten krijgen kleine pijltjes met het aantal regels erboven of eronder. Klik erop om te scrollen.
- Hoe snel vakken wisselen, stel je in op setup-pagina 5 (Pane rotation).

<h3 id="hc-7-2">7.2 Een goede startindeling voor beginners</h3>

Weet je niet waar te beginnen, neem dan deze indeling over. Ze toont de belangrijkste informatie zonder het scherm te overladen.

| Plaats | Keuze | Waarom |
|---|---|---|
| Datavak A | Contests | Weten wat er dit weekend gebeurt |
| Datavak B | Moon en SDO (wisselend) | Maan voor EME en satellieten, zon voor het ruimteweer |
| Datavak C | HF Bands | De banden in één oogopslag |
| Zijvak rechtsboven | Space WX stats (SSN, SFI, Kp, DRAP) | De belangrijkste ruimteweercijfers |
| Flexvak links | DX Cluster | Live spots |
| Kaart | Terrain, Night aan, Cities aan | Een herkenbare kaart met de grey line |

Voor wie vooral in propagatie geïnteresseerd is, stelt de officiële handleiding een andere indeling voor: Live Spots en ONTA in vak 1, HF Bands in vak 2, Band Activity in vak 3 en de DX Cluster links, met de klok op lokale tijd.

<h3 id="hc-7-3">7.3 Zone 1: het lokale infovak (linksboven)</h3>

Hier lees je wie je bent, hoe laat het is, welke versie draait en met welke server je klok praat. Hier zit ook het bedieningsmenu (het hangslotje).

<figure class="dm-fig dm-narrow"><img src="/assets/images/hamclock/hc-real-infobar.jpg" alt="Close-up van mijn infovak: ON3VZ, een rood kader rond de info bar met Up 1h 54m, ohb.hamclock.app en V4.34, de UTC-klok 11:27:54 en de datum vr 11 dec 2026" loading="lazy"><figcaption>De info bar (rood kader) op mijn eigen klok: uptime, de server (ohb.hamclock.app) en de versie (V4.34). De regel wisselt af met IP-adres, CPU-temperatuur, schijfgebruik en Wi-Fi-sterkte.</figcaption></figure>

| Onderdeel | Wat je ziet | Klikken |
|---|---|---|
| Roepnaam | Je roepnaam | Links van de roepnaam: tekstkleur; rechts ervan: achtergrondkleur; in het midden: je eigen tekst tonen in plaats van (of afwisselend met) je roepnaam |
| Info bar | Up (hoe lang de klok al draait), dan beurtelings: lokaal IP, publiek IP, backendadres, backend-IP, CPU-temperatuur, schijfruimte, Wi-Fi-sterkte | Op de Wi-Fi-sterkte: een grafiek van het signaal |
| Versienummer | Rechts in de info bar, bijvoorbeeld V4.34 | Rood = er is een update: klik om bij te werken. Niet rood: toont wat er in de laatste versie veranderde |
| Grote klok | Altijd UTC. Een groot vraagteken, of 00:00 op 1 januari 1970 = tijd onbekend (meestal geen internet) | Klik op de cijfers om de tijd te verschuiven ([hoofdstuk 11.4](#hc-11-4)) |
| Datum | Dag en datum | Klik om de datumnotatie te kiezen |
| UTC-knop | UTC, LCL (blauw) of OFF (rood) | Klik: wisselen tussen UTC en lokale tijd. Rood OFF = de tijd is verschoven; klik om terug te keren naar de echte UTC |
| Stopwatchicoon | Onder de seconden | Stopwatch, aftellen, alarm, Big Clock ([hoofdstuk 11.5](#hc-11-5)) |
| Rode envelop | Een bericht van het backend-team | Klik om het te lezen |
| Boekje | Link naar de nieuwste handleiding | Opent de handleiding, ook als QR-code |
| Hangslotje | Het bedieningsmenu | Zie hieronder |

#### Het hangslotmenu

Klik op het hangslotje. Een loopmannetje voor het hangslotje betekent dat de demomodus aan staat.

| Keuze | Wat het doet | Wanneer gebruiken |
|---|---|---|
| Lock screen | Vergrendelt de klok; je kan nog kijken en de muis over de kaart bewegen | Altijd als de klok onbewaakt in de shack staat, tegen per ongeluk klikken |
| Demo mode | De klok verandert om de 30 seconden zelf iets | Om te ontdekken wat hij kan; na een herstart weer uit |
| Configurations | Je instellingen onder een naam bewaren en weer laden | Voor je begint te experimenteren; of een indeling voor contesten en een voor dagelijks gebruik |
| Post diagnostics | Stuurt een diagnosebestand naar de backend | Alleen als de ontwikkelaars erom vragen |
| Restart HamClock | Herstart het programma, niet het toestel | Om in de setup te komen, of als de klok vreemd doet |
| Exit HamClock | Sluit het programma af, je ziet het bureaublad | Om iets te installeren of van backend te wisselen; **nooit vanuit de browser** |
| Reboot computer | Herstart het hele toestel | Na een update, of als niets meer reageert |
| Shutdown computer | Sluit het toestel netjes af | Altijd voor je de stroom uitschakelt |

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: je instellingen bewaren voor je experimenteert</p>
1. Klik op het hangslotje.
2. Kies **Configurations**.
3. Typ een naam, bijvoorbeeld "basis", en bewaar.
4. Experimenteer zoveel je wilt.
5. Terug: hangslotje, Configurations, kies "basis" en laad ze.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: het toestel veilig uitzetten</p>
1. Klik op het hangslotje.
2. Kies **Shutdown computer** en bevestig.
3. Wacht tot het scherm zwart is en het toestel stil is (geen activiteitslampje meer dat flikkert).
4. Pas dan schakel je de stroom uit. Gewoon de stekker uittrekken kan de geheugenkaart of schijf beschadigen.
</div>

<h3 id="hc-7-4">7.4 Zone 2: de datavakken, groep DX & Contest</h3>

Deze groep toont wie er actief is en welke banden open zijn. Voor de meeste amateurs zijn dit de vakken waar ze het vaakst naar kijken. Elk vak hieronder volgt dezelfde opbouw: wat het is, wat je ziet, hoe je het leest, wanneer je het gebruikt, hoe je het aanzet en wat je kan aanklikken.

#### HF Bands

<p class="hc-path">Menu: klik linksboven in een vak, groep DX & Contest, vink HF Bands aan, Ok.</p>

<div class="hc-pair" markdown="1">
<figure class="dm-fig"><img src="/assets/images/hamclock/hamclock-hf-bands.png" alt="Vak HF Bands: rijen 80-40, 30-20, 17-15 en 12-10 met Fair, Good en Poor voor dag en nacht, onderaan MUF en ruis" loading="lazy"><figcaption>Het vak HF Bands. Afbeelding: ON4RF.</figcaption></figure>
<div markdown="1">

**Wat is het?** Een samenvatting van de bandcondities, berekend door Paul Herrman, N0NBH, en gepubliceerd via HamQSL.com. Het is een algemene inschatting voor de hele wereld, op basis van de zonneflux en de geomagnetische toestand.

**Wanneer gebruiken?** Telkens voor je de radio aanzet, als eerste blik: welke bandgroep maakt nu een kans?

</div>
</div>

| Onderdeel | Betekenis |
|---|---|
| Rijen 80-40, 30-20, 17-15, 12-10 | Groepen banden, in meter |
| Kolom met de zon | Condities overdag |
| Kolom met de maan | Condities 's nachts |
| Poor (rood), Fair (geel), Good (groen) | Slecht, matig, goed |
| MUF | De maximale bruikbare frequentie; NoRpt = geen meting beschikbaar |
| Noise | Het verwachte achtergrondruisniveau in S-eenheden, bijvoorbeeld S1-S2 |

**Hoe lees je het?** Groen betekent dat de band in die periode over het algemeen goed werkt. Overdag zijn de hoge banden (17 tot 10 m) meestal beter, 's nachts de lage (80 en 40 m). Het zegt niets over een bepaalde richting; daarvoor heb je VOACAP of de live spots nodig. Dit vak heeft geen extra instellingen.

Tip: de officiële handleiding stelt voor om HF Bands te combineren met Live Spots en Band Activity. Dan zie je de verwachting en de werkelijkheid naast elkaar.

#### VOACAP DE-DX

<p class="hc-path">Menu: groep DX & Contest, VOACAP.</p>

<div class="hc-pair" markdown="1">
<figure class="dm-fig"><img src="/assets/images/hamclock/hamclock-voacap-de-dx.png" alt="Vak VOACAP DE-DX: banden 10 tot 80 m verticaal, de komende 24 uur horizontaal, gekleurd groen, geel, rood en zwart" loading="lazy"><figcaption>Het vak VOACAP. Afbeelding: ON4RF.</figcaption></figure>
<div markdown="1">

**Wat is het?** Een voorspelling van de kans dat een verbinding lukt tussen jou (DE) en het andere station (DX), per band en per uur, voor de komende 24 uur. VOACAP is een rekenmodel dat oorspronkelijk ontwikkeld werd voor de omroep Voice of America.

**Wanneer gebruiken?** Als je een bepaald land of continent wilt werken en de beste band en het beste uur zoekt; als er een DXpeditie actief is; als je een sked plant met een vriend ver weg.

</div>
</div>

| Onderdeel | Betekenis |
|---|---|
| Rijen 10 tot 80 | De banden, 10 m bovenaan, 80 m onderaan |
| Kolommen | Tijd: de linkerrand is altijd nu, naar rechts de komende 24 uur |
| Groen | Meer dan 66 % kans |
| Geel | 33 tot 66 % kans |
| Rood | 10 tot 33 % kans |
| Zwart | Minder dan 10 % kans |
| Onderste regel, bijvoorbeeld 100W,CW,TOA>3,SP,S=124 | De aannames: zendvermogen, mode, minimale afstraalhoek, korte weg, zonnevlekkengetal |

**Hoe lees je het?** Zoek je band en kijk naar rechts: waar wordt ze groen? Dat is het tijdsvenster waarin het pad open zou moeten zijn. Klik op de tijdlijn om te wisselen tussen UTC en lokale tijd. Een ^-teken markeert "nu" op de tijdlijn.

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: de beste band en het beste uur naar een bestemming vinden</p>
1. Klik op de bestemming op de kaart. Die wordt je DX.
2. Kijk naar het VOACAP-vak en zoek de groene vakjes.
3. Klik onderaan op het vermogen en de mode en zet ze op wat jij gebruikt (bijvoorbeeld 25W en SSB).
4. Klik op **SP** om naar **LP** te wisselen als je de lange weg wilt zien.
5. Noteer de band en het uur met de meeste groene vakjes.
</div>

Wat je kan aanklikken: de linkerhelft van een bandrij toont een wereldkaart met de betrouwbaarheid vanaf jouw locatie op die band (klik nog eens voor de gewone kaart); de rechterhelft van een bandrij toont een kaart van de afstraalhoek (TOA) op die band; de velden onderaan stellen vermogen, mode, afstraalhoek en SP of LP in; de tijdlijn wisselt tussen UTC en lokale tijd.

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Opgelet</p>
VOACAP rekent met een theoretische antenne (isotroop, 0 dBi) aan beide kanten en een heel stille ontvangstlocatie (-153 dB ruis). Met een draadantenne in een lawaaierige stad haal je minder dan het groen belooft.
</div>

#### DX Cluster

<p class="hc-path">Menu: groep DX & Contest, DX Cluster. Werkt pas nadat je de cluster instelde op setup-pagina 2 (hoofdstuk 10).</p>

**Wat is het?** Een DX-cluster is een netwerk waarop amateurs over de hele wereld melden welk station ze op welke frequentie horen. Elke melding heet een **spot**. HamClock verbindt zelf met een clusterserver en toont de spots.

| Onderdeel | Betekenis |
|---|---|
| Kop, bijvoorbeeld dxspider.co.uk:7300 | De server. Geel = verbinding maken, groen = verbonden, rood = fout |
| Kolom 1 | Frequentie in kHz, gekleurd per band (kleuren van setup-pagina 6) |
| Kolom 2 | De roepnaam van het gespotte station |
| Kolom 3 | Hoe lang geleden (s = seconden, m = minuten) |
| CLR | De lijst leegmaken |
| Pijltje met een getal | Aantal spots erboven of eronder; klik om te scrollen |
| New | Er kwamen nieuwe spots binnen terwijl je gescrold had; klik om naar boven te springen |

**Hoe lees je het?** De nieuwste spots staan bovenaan. Per roepnaam wordt alleen de laatste spot op dezelfde frequentie getoond. De spots verschijnen ook op de kaart, met lijnen in de kleur van de band.

**Wanneer gebruiken?** Als je een zeldzaam land of een DXpeditie zoekt; om te zien op welke banden er nu verkeer is; om multipliers te jagen tijdens een contest.

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: een spot werken</p>
1. Zie je een interessante roepnaam in de lijst? Klik erop.
2. Dat station wordt je DX: de kaart, de afstand, de richting en de VOACAP-voorspelling passen zich aan.
3. Is je radio gekoppeld ([hoofdstuk 17](#hc-17)), dan springt hij naar de frequentie. Anders draai je zelf de VFO naar de frequentie uit de lijst.
4. Luister eerst. Roep pas als je het station hoort en weet hoe het werkt (simplex of split).
</div>

Wat je kan aanklikken: een regel zet de DX, bedient radio en rotor (als die gekoppeld zijn) en opent de biografie (setup-pagina 5, Look up bio); met de muis over een regel licht het station op de kaart op; de servernaam opent de watch list (filters, [hoofdstuk 17](#hc-17)); de kop geeft filters tijdens het gebruik. Met een watch list toon je alleen wat je zoekt, bijvoorbeeld alleen 40CW, of alleen landen die nog niet in je log staan.

#### Live Spots

<p class="hc-path">Menu: groep DX & Contest, Live Spots.</p>

**Wat is het?** Automatische meldingen van ontvangers over de hele wereld, via **PSKReporter** (digitale modes zoals FT8), **WSPR** (zwakke bakensignalen) of het **Reverse Beacon Network** (CW en digitaal). Het toont echte, gemeten propagatie op dit moment.

**Wat zie je?** Per band het aantal spots of de afstand tot de verste spot. Op de kaart: lijnen in de kleur van de band, met een stip aan de kant van de zender, een vierkantje aan de kant van de ontvanger en een doelwitsymbool bij de verste spot per band.

**Hoe lees je het?** Veel lange lijnen op een band betekenen dat die band nu in die richting open is. Het gaat vooral om digitale modes: een open band in FT8 betekent niet automatisch dat SSB zal werken, maar het toont wel de richting van de propagatie.

**Wanneer gebruiken?** Om te weten welke band echt open is vanuit je buurt; om te zien waar je gehoord wordt als je zelf FT8 of WSPR uitzendt; om de propagatie te volgen, ook zonder zender.

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: zien waar de banden open zijn vanuit je buurt, zonder uit te zenden</p>
1. Zet Live Spots in een vak.
2. Klik in het midden van het vak voor het menu.
3. Kies PSK (of WSPR) en kies spots van je **locatorvak**, niet van je roepnaam.
4. Kies de maximale ouderdom, bijvoorbeeld 30 minuten, en welke banden op de kaart komen.
5. Zet de spots op de kaart aan.
6. Kijk naar de lijnen: welke kleur (band) reikt het verst, en in welke richting?
</div>

Met de muis bij het uiteinde van een lijn zie je de details linksboven op de kaart.

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Opgelet</p>
Het Reverse Beacon Network werkt alleen met spots van je roepnaam, niet van je locator. Met 4 tekens van je locator worden spots in je buurt opgezocht.
</div>

#### On The Air (ONTA)

<p class="hc-path">Menu: groep DX & Contest, ONTA.</p>

**Wat is het?** Spots van activiteitenprogramma's: POTA (parken, groen), SOTA (bergtoppen, oranje), WWFF (natuurgebieden), IOTA (eilanden), GMA, LLOTA en WWOTA. Je ziet de frequentie, de roepnaam van de activator met de code van het park of de top, en de ouderdom.

**Wanneer gebruiken?** Als je parken, toppen of eilanden jaagt, of als je zelf gaat activeren en wilt zien wie er nog actief is. Als WWFF-activator is dit een vak dat ik zelf graag gebruik.

Wat je kan aanklikken: **All** opent een menu (organisaties kiezen, sortering, ouderdom, watch list); een regel zet de DX en kan de radio afstemmen. De spots staan op de kaart, maar zonder lijnen, omdat de locatie van de spotter niet gekend is.

#### Contests

<p class="hc-path">Menu: groep DX & Contest, Contests.</p>

**Wat is het?** De contesten van het komende of lopende weekend, uit de kalender van Bruce Horn, WA7BNM. Lopende contesten hebben een groene achtergrond. Een pijltje met een getal betekent dat er meer zijn dan in het vak passen.

**Wanneer gebruiken?** Om te weten wanneer de banden vol contestverkeer zitten (handig, ook als je niet wilt meedoen), en om er een te kiezen om aan mee te doen.

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: een alarm zetten voor de start van een contest</p>
1. Klik op de naam van de contest.
2. Kies om een alarm te zetten op het starttijdstip.
3. De kleine wekker onder de UTC-knop wordt groen.
4. Kies in hetzelfde menu om de webpagina met het reglement te openen.
</div>

Op de regel met de bron (WA7BNM) kies je of de tijden in UTC of lokale tijd staan, en of je een overzicht van acht dagen wilt.

#### DXPeditions

<p class="hc-path">Menu: groep DX & Contest, DXPeditions.</p>

Een lijst van lopende en komende DXpedities, van NG3K en DXNews. Gebruik ze om te weten welke zeldzame landen nu of binnenkort actief zijn. Je kan een expeditie verbergen, een alarm zetten, ze als DX instellen of haar webpagina openen. Ga er met de muis over om de locatie op de kaart te zien.

#### Band Act

<p class="hc-path">Menu: groep DX & Contest, Band Act.</p>

Een warmtekaart van de activiteit per band en per continent. Hoe lichter het vakje, hoe meer activiteit. Gebruik het naast Live Spots, om in één oogopslag te zien naar welk continent er op welke band iets beweegt.

#### VHF Conditions

<p class="hc-path">Menu: groep DX & Contest, VHF Conditions.</p>

Een samenvatting van de VHF-condities van HamQSL.com, zoals poollicht en sporadische E. Handig als je op 6 of 2 m werkt en wilt weten of er iets bijzonders open is.

#### HamAlert

<p class="hc-path">Menu: groep DX & Contest, HamAlert. Werkt pas na setup-pagina 7.</p>

Meldingen uit je eigen account op hamalert.org, bijvoorbeeld als een station dat je zoekt gespot wordt.

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: HamAlert koppelen</p>
1. Maak een gratis account aan op [hamalert.org](https://hamalert.org).
2. Stel in je accountinstellingen van HamAlert een **Telnet password** in (niet je gewone wachtwoord).
3. Vink in je triggers de actie **Telnet** aan.
4. Vul op setup-pagina 7 van HamClock je HamAlert-gebruikersnaam en dat Telnet-wachtwoord in.
5. Zet het HamAlert-vak op het scherm.
</div>

<h3 id="hc-7-5">7.5 Zone 2: de datavakken, groep Space WX</h3>

Deze vakken tonen wat de zon doet en hoe de aarde reageert. De achtergrond en de vuistregels staan in [hoofdstuk 8](#hc-8); hier lees je wat elk vak toont en wanneer je het nodig hebt.

| Vak | Wat het toont | Hoe lees je het | Wanneer heb je het nodig | Klikken |
|---|---|---|---|---|
| Solar Flux | De zonneflux op 10,7 cm (SFI), met 30 dagen geschiedenis en een voorspelling voor 3 dagen | Hoger is beter voor de hoge banden | Om te weten of 15 tot 10 m een kans maakt | Onderste helft: langere geschiedenis |
| Sunspot N | Het zonnevlekkengetal (SIDC), met 30 dagen geschiedenis | De zon draait in ongeveer 27 dagen rond, dus de grafiek geeft een ruwe verwachting voor de volgende maand | Voor planning op langere termijn | Onderste helft: langere geschiedenis |
| Planetary K | De Kp-index nu, 7 dagen geschiedenis en 2 dagen voorspelling, in NOAA-kleuren | 0 tot 2 rustig, 3 en 4 onrustig, 5 en hoger een storm | Om te weten of de poolpaden verstoord zijn | Geen extra instellingen |
| X-Ray | Röntgenstraling van de zon en de klasse van zonnevlammen, 24 uur, gemeten door een GOES-satelliet | Klassen A, B, C, M, X. Vanaf M kan de kortegolf aan de dagkant wegvallen | Als de banden overdag plots stil vallen | Geen |
| DRAP | De hoogste frequentie die de voorbije 24 uur ergens op aarde minstens 1 dB geabsorbeerd werd | Hoger = meer lage banden doof overdag | Na een zonnevlam, om te zien hoe ver de absorptie reikt | Geen; zie ook de DRAP-kaart ([7.11](#hc-7-11)) |
| Bz Bt | Het magnetisch veld in de zonnewind, in nanotesla | Een negatieve Bz verzwakt het schild van de aarde; onder -10 is veel | Om een geomagnetische storm te zien aankomen | Geen |
| Solar Wind | Dichtheid en snelheid van de zonnewind, 24 uur, als product (deeltjesflux) | Boven ongeveer 5: meer kans op poollicht | Voor poollicht en verstoring op poolpaden | Geen |
| Aurora | Huidige en recente maximale kans op zichtbaar poollicht | Hoger = meer poollicht | Voor VHF-operators (aurora scatter) en als noordelijke paden slecht zijn | Geen; zie ook de Aurora-kaart |
| Disturbance (DST) | De Disturbance Storm Time-index, in nanotesla | Voorbij ongeveer ±10 kan 160 m verstoord zijn; rond 0 vaak beter dan gemiddeld | Voor wie op 160 en 80 m werkt | Geen |
| NOAA SpcWx | De drie NOAA-schalen R (radio blackout), S (stralingsstorm) en G (geomagnetische storm), nu en voor 3 dagen | Van 0 (rustig) tot 5 (extreem) | Een snel totaaloordeel over het ruimteweer | Geen |

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: de banden vielen plots stil, wat is er gebeurd?</p>
1. Zet X-Ray in een vak (of kijk ernaar als het er al staat). Een piek tot M of X? Dan was het een zonnevlam.
2. Kijk naar DRAP. Een hoge waarde bevestigt dat de D-laag aan de dagkant veel absorbeert.
3. Kijk naar NOAA SpcWx: staat R op 1 of hoger?
4. Wacht een uur, of probeer een hogere band, of een pad over de nachtkant van de aarde.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: een geomagnetische storm herkennen</p>
1. Kijk naar Planetary K: stijgt Kp naar 5 of hoger?
2. Kijk naar Bz Bt: is Bz al een tijdje negatief?
3. Kijk naar NOAA SpcWx: staat G op 1 of hoger?
4. Verwacht slechte paden over de polen (naar Japan, de westkust van de VS) en kansen op poollicht op 6 en 2 m.
</div>

<h3 id="hc-7-6">7.6 Zone 2: de datavakken, groep Sky & Space</h3>

#### Moon en de EME-planner

<p class="hc-path">Menu: groep Sky & Space, Moon.</p>

<div class="hc-pair" markdown="1">
<figure class="dm-fig"><img src="/assets/images/hamclock/hamclock-eme-planner.png" alt="EME-planner: een grafiek van de hoogte van de maan bij DE en DX over twee dagen, met groene balken waar de maan voor beide op is" loading="lazy"><figcaption>De EME-planner. Afbeelding: ON4RF.</figcaption></figure>
<div markdown="1">

**Wat is het?** Een afbeelding van de maan in haar huidige fase, met gegevens voor jouw locatie. Voor EME-operators (Earth-Moon-Earth: signalen die via de maan weerkaatst worden) is het een planningshulp.

**Wanneer gebruiken?** Voor EME-verbindingen op VHF en hoger, en gewoon om te weten wanneer de maan op is.

</div>
</div>

| Hoek | Betekenis |
|---|---|
| Az | Azimut: de richting van de maan, in graden vanaf het noorden |
| El | Elevatie: hoogte boven de horizon; negatief = onder de horizon |
| R@ of S@ met een tijd | Volgende opkomst of ondergang |
| m/s | Snelheid naar je toe of van je weg; positief = de maan beweegt weg |

De **EME-planner** (klik in de onderste helft van de maan) toont een grafiek met de hoogte van de maan bij jou (oranje lijn) en bij je DX (groene lijn) voor de komende twee dagen. Groene balken onderaan zijn de periodes waarin de maan voor beide boven de horizon staat. Linksboven zie je wanneer dat de volgende keer gebeurt ("Next both up"). Onderaan staan drie tijdlijnen: jouw lokale tijd, die van de DX en UTC.

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: een EME-venster vinden met een ander station</p>
1. Stel het andere station in als DX (klik op de kaart of op een spot).
2. Klik in de onderste helft van het maanvak.
3. Zoek de groene balken onderaan: dat zijn de vensters.
4. Klik op een moment in de grafiek voor de details op dat tijdstip.
5. Klik op **Resume** (of wacht) om terug te gaan.
</div>

#### SDO (de zon)

<p class="hc-path">Menu: groep Sky & Space, SDO.</p>

Actuele beelden van de zon van NASA's Solar Dynamics Observatory, een paar keer per dag ververst. Het zijn echte beelden, geen tekeningen. Heldere plekken zijn actieve gebieden; daar beginnen zonnevlammen. Op 131 Å (blauwgroen) zijn uitbarstingen goed te zien.

Klik in het midden om een golflengte te kiezen (Composite, Magnetogram, 6173, 131, 193, 211, 304 en meer) of Rotate om ze af te wisselen; om de **grey line planner** te openen, die toont wanneer jij en je DX allebei in de schemering zitten (handig voor DX op de lage banden); of om een recent filmpje van de zon in een apart venster af te spelen. Net als bij de maan tonen de hoeken azimut, elevatie, opkomst of ondergang en snelheid, nu voor de zon.

#### Eclipse

<p class="hc-path">Menu: groep Sky & Space, Eclipse.</p>

Gegevens over de volgende zonsverduistering, met een link naar de NASA-pagina. Een verduistering verandert de ionosfeer een tijdje; amateurs doen er experimenten tijdens.

#### Sat Alerts

<p class="hc-path">Menu: groep Sky & Space, Sat Alerts.</p>

Een lijst van komende satellietactivaties van hams.at, met de mogelijkheid om een alarm te zetten. Met een hams.at-sleutel op setup-pagina 4 wordt de lijst persoonlijk.

<h3 id="hc-7-7">7.7 Zone 2: de datavakken, groep Weather</h3>

| Vak | Wat het toont | Wanneer heb je het nodig |
|---|---|---|
| DE Wx | Het weer bij jou (OpenWeatherMap): temperatuur, vochtigheid, wind, luchtdruk met een trendpijl | Voor je met een antenne naar buiten gaat, of op een velddag |
| DX Wx | Hetzelfde bij je DX | Als gespreksonderwerp in een QSO, of om te weten of het andere station onweer heeft |
| Quakes | Aardbevingen van de voorbije 24 uur, met een cirkel op de kaart (grijs onder 3, oranje boven 3, rood boven 5) | Uit interesse, of voor noodcommunicatie |
| Storms | Tropische stormen en orkanen met hun verwachte baan | Voor noodverkeer of DX naar een getroffen gebied |
| Fire Wx | Waarschuwingen voor brandweer (vooral VS) | Vooral voor Amerikaanse gebruikers |
| Marine Wx | Waarschuwingen voor het weer op zee | Voor maritiem-mobiele stations |

Verandert je DE of DX, dan toont het vak links even het weer daar, tenzij je dat uitzet op setup-pagina 5 (New DE/DX Wx).

<h3 id="hc-7-8">7.8 Zone 2: de datavakken, groep Other</h3>

| Vak | Wat het toont | Voorwaarde |
|---|---|---|
| Nets | Actieve netten via NetLogger.org; ga erover met de muis om het leidstation op de kaart te zien | Geen |
| Launches | Komende raketlanceringen, met de lanceerplaats op de kaart | Geen |
| Balloons | Stratosferische en pico-ballonnen (SondeHub, wspr.live), bewegend op de kaart | Geen |
| APRS | APRS-stations bij jou in de buurt, te sorteren op afstand, symbool of tijd | APRS aangezet op setup-pagina 3, met een straal rond je locatie |
| Mesh Mon | Meshtastic-nodes die je volgt | Node-ID's op setup-pagina 4 |
| ADIF | Je verbindingen uit een ADIF-logbestand, op de kaart en in een lijst | Bestand ingesteld op setup-pagina 3 |
| Rotator | Een rotor bedienen (links, rechts, auto, stop) | rotctld ingesteld op setup-pagina 3 |
| ENV | Temperatuur, vochtigheid, dauwpunt en luchtdruk in de shack | Een BME280-sensor op een Raspberry Pi |
| Countdown | De afteltimer | Aftellen gestart ([11.5](#hc-11-5)) |

<h3 id="hc-7-9">7.9 Zone 3: het zijvak (rechtsboven)</h3>

Het smalle vak rechtsboven toont belangrijke cijfers in grote letters, zodat je ze van aan de andere kant van de kamer kan lezen.

<figure class="dm-fig dm-narrow"><img src="/assets/images/hamclock/hamclock-space-weather-column.png" alt="De ruimteweerkolom: SSN 99, SFI 116, Kp 1.0, DRAP 4, met een Engelse uitleg naast elk getal" loading="lazy"><figcaption>De ruimteweerkolom, met uitleg (in het Engels). Foto: ON4RF.</figcaption></figure>

<p class="hc-path">Menu: klik bovenaan het smalle vak en kies.</p>

| Keuze | Wat het toont | Wanneer |
|---|---|---|
| Space WX stats | Vier ruimteweercijfers, bijvoorbeeld SSN, SFI, Kp en DRAP; met Auto gerangschikt volgens impact | De beste keuze voor dagelijks gebruik |
| DE/DX Wx stats | Het weer bij jou of bij je DX | Als je liever het weer ziet |
| NCDXF Beacons | De frequentie waarop de wereldwijde NCDXF-bakens nu uitzenden, met hun kleur op de kaart | Om naar de bakens te luisteren en de propagatie te testen |
| Lightning | Een lijst van recente blikseminslagen bij jou in de buurt of wereldwijd | Tijdens onweer: koppel je antennes los |
| Brightness | Helderheid van het scherm, eventueel met een lichtsensor | Als je scherm dat ondersteunt |
| On/Off | De aan- en uittijden van vandaag | Als je het scherm 's nachts dimt |
| BME Env stats | Waarden van een sensor in de shack | Met een BME280-sensor |

Klik op een getal en het bijbehorende datavak opent.

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Tip: de NCDXF-bakens</p>
De NCDXF/IARU-bakens zenden om beurten uit, volgens een vast schema, op 14,100, 18,110, 21,150, 24,930 en 28,200 MHz. Elk baken zendt zijn roepnaam in CW en daarna vier strepen met afnemend vermogen (100 W, 10 W, 1 W, 0,1 W). Hoor je een baken, dan is dat pad open. Het zijvak vertelt je welk baken je nu op welke frequentie zou moeten horen, zodat je je ontvanger daarop kan afstemmen en luisteren.
</div>

<h3 id="hc-7-10">7.10 Zone 4: de flexvakken DE en DX</h3>

**DE** is jouw station. **DX** is het andere station, of de plaats waar je naar kijkt. Alle berekeningen van afstand, richting, VOACAP en EME gaan van DE naar DX.

#### Het DE-vak

| Onderdeel | Betekenis | Klikken |
|---|---|---|
| DE: | Jouw station | Klik op DE: voor andere weergaven (klokken, kalender) of om er een datavak van te maken |
| Tijdzone, bijvoorbeeld UTC+1 | Je verschil met UTC | Klik om de tijdzone te beheren (zomertijd, [hoofdstuk 11.4](#hc-11-4)) |
| Lokale tijd en datum | Jouw tijd | |
| Breedte, lengte, locator | Je locatie | Klik om ze exact in te vullen |
| R en S met een tijd | Zonsopgang en zonsondergang | Klik op R of S: tijdstip of resterende tijd |

#### Het DX-vak

Hetzelfde als het DE-vak, maar voor de DX-locatie, plus:

| Onderdeel | Betekenis | Klikken |
|---|---|---|
| Afstand | In km (of mijl, volgens je eenheden) | |
| Richting in graden | Waar je antenne naartoe moet wijzen | |
| SP of LP | Korte of lange weg rond de aarde | Klik om te wisselen |
| DX: | | Klik voor de lijst met satellieten |
| Prefix | Het prefix van die plaats (optioneel in de tabel met zonsopgang en zonsondergang) | |

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: een DX instellen</p>
1. Klik ergens op de kaart. Of klik op een spot in de DX-cluster, ONTA of DXPeditions, of op een stad (met Cities aan).
2. Het DX-vak toont de lokale tijd daar, de afstand en de richting.
3. VOACAP, de EME-planner en de grey line planner rekenen nu naar die plaats.
4. Heb je een rotor gekoppeld, dan kan die naar die richting draaien.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: je eigen locatie exact invullen</p>
1. Klik op je breedte, lengte of locator in het DE-vak.
2. Er opent een venster met een schermtoetsenbord.
3. Vul je locator in (zes tekens is nauwkeuriger dan vier, bijvoorbeeld JO21EE) of je breedte en lengte.
4. Klik op **Ok**. De rest wordt berekend.
</div>

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Opgelet: afronding</p>
Het scherm rondt af op gehele getallen. Breedte 35N en lengte 110.1W geeft locator DM45, terwijl 35N 110W precies in DM55 ligt. Twijfel je, open dan het venster om de exacte waarden te zien.
</div>

#### Het gecombineerde flexvak

Klik op **DE:** en kies **Data Panes**. De twee vakken worden één groot vak waarin je een datavak kan zetten (bijvoorbeeld de DX-cluster). Wat je hier kiest, kan niet tegelijk bovenaan staan. Er zijn tien keuzes, onder meer DX Cluster, Contests, ONTA, DXPeditions, Nets, Launches, Sat Alerts, APRS, Balloons, Band Act, Marine Wx en Fire Wx.

#### Satellieten in het DX-vak

<div class="hc-pair" markdown="1">
<figure class="dm-fig"><img src="/assets/images/hamclock/hamclock-satellite-pass.png" alt="Een satellietovergang in het DX-vak: een hemelcirkel met het spoor van de overgang, op- en ondergangstijden, azimut en elevatie" loading="lazy"><figcaption>Een satellietovergang in het DX-vak. Afbeelding: ON4RF.</figcaption></figure>
<div markdown="1">

**Wat is het?** HamClock berekent de banen van amateursatellieten en het ISS, op basis van baangegevens (TLE) die de backend levert.

**Wanneer gebruiken?** Om een satellietverbinding te plannen, om het ISS te horen (bijvoorbeeld tijdens een ARISS-schoolcontact of SSTV-uitzendingen), of gewoon om het ISS te zien overkomen.

</div>
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: een satelliet volgen, bijvoorbeeld het ISS</p>
1. Klik op **DX:** in het DX-vak.
2. Er opent een lijst met satellieten. Rood = komt op binnen 10 minuten; groen = nu boven de horizon.
3. Kies een of twee satellieten en klik op **Ok**.
4. De satelliet en zijn baan verschijnen op de kaart. Het DX-vak toont de volgende overgang.
</div>

| Onderdeel | Betekenis |
|---|---|
| Naam | De satelliet |
| Rise in / Set in | Tijd tot hij opkomt of ondergaat (UU:MM, of MM:SS binnen het uur) |
| Az en El | Huidige richting en hoogte; negatieve elevatie = onder de horizon |
| TLE Age | Ouderdom van de baangegevens in dagen. Blijft dit oplopen, dan krijgt je klok geen verse gegevens |
| De cirkel | De hemel boven je: de rand is de horizon, het midden recht boven je; lichte lijnen op 30 en 60 graden |
| De lijn | Het spoor van de overgang; S markeert waar hij ondergaat; in het midden de duur en de maximale elevatie |

Klik in de cirkel voor meer keuzes:

| Keuze | Wat het doet |
|---|---|
| Choose satellites / Show DX info here | Een satelliet kiezen, of het vak weer voor de DX gebruiken |
| Show pass here | Welke satellietinformatie in het DX-vak staat |
| Show rise/set table | Tabel met op- en ondergangstijden en hoeken |
| Show freq/modes | Frequenties en modes; kies een regel voor de Dopplerweergave |
| Show planning tool | Wanneer de satelliet voor jou en je DX allebei boven de horizon staat |
| Show pass progression | Het verloop per dag en tijdvak |
| Show Sky View | Waar de satelliet nu aan de hemel staat |
| Show OrbTrack, SatNogs, Status | Links naar OrbTrack.org, SatNOGS en de statuspagina van AMSAT |

**Hoe lees je een overgang?** Hoe hoger de maximale elevatie, hoe langer en makkelijker je de satelliet kan werken. Een overgang tot 70 of 80 graden is ideaal; een lage overgang van 10 tot 20 graden is kort en moeilijk. Een kleine richtantenne (een Yagi in de hand) werkt veel beter dan een verticale antenne op het dak.

<h3 id="hc-7-11">7.11 Zone 5: de wereldkaart</h3>

De kaart toont waar het dag en nacht is, waar je spots zijn en, als je wilt, ruimteweer of weer. Je kiest de projectie, de stijl, het raster en extra lagen.

#### Wat er altijd op de kaart staat

| Symbool | Betekenis |
|---|---|
| Oranje cirkel | Je locatie (DE) |
| Groene cirkel | Je DX |
| Lijn tussen DE en DX | De korte weg; een tweede lijn toont de lange weg |
| Zon (geel) | Het punt waar de zon nu loodrecht boven staat |
| Maan | Het punt waar de maan nu loodrecht boven staat, met haar fase |
| Gekleurde lijnen en labels | Spots uit de cluster, live spots of ONTA, in de kleur van de band |
| Gekleurde driehoekjes | De NCDXF-bakens die nu uitzenden |
| Satelliet met baan | Als je een satelliet koos |

#### De infotabel

Beweeg de muis over de kaart, een spot of een regel in een lijst. Linksboven op de kaart verschijnt een tabel met, afhankelijk van wat er onder de muis zit: breedte en lengte, locator, lokale zonnetijd, CQ- en ITU-zone, prefix, roepnaam en locator van zender en ontvanger, mode, frequentie, ouderdom van de spot, afstand en richting vanaf jou, en het weer. Een rode markering toont de plaats op de kaart. Tip: dit is de snelste manier om de CQ-zone, het prefix of de afstand van een plaats op te zoeken zonder iets te veranderen.

#### Het kaartmenu openen

1. Klik linksboven op de kaart, op het woord dat de huidige stijl toont (bijvoorbeeld **Terrain**).
2. Het menu heeft vijf delen: **Styles**, **Grid**, **Projection**, en de schakelaars **RSS**, **Night**, **Cities** en **Lightning**.
3. Kies en klik op **Ok**. Kies je meer dan één stijl, dan wisselt de kaart tussen die stijlen (snelheid: Map rotation op setup-pagina 5).

#### Projectie: hoe de aardbol plat wordt

| Projectie | Hoe ze eruitziet | Goed voor | Minder goed voor |
|---|---|---|---|
| Mercator | Rechthoekige kaart | Een vertrouwd beeld, de grey line, het weer; zoomen werkt alleen hier | Afstanden en richtingen; sterk uitgerekt bij de polen (Groenland lijkt even groot als Afrika) |
| Robinson | Ovale kaart | Een aangenaam, evenwichtig wereldbeeld met weinig vervorming | Nauwkeurige richtingen en afstanden |
| Azimutaal, volledige schijf (Azim One) | Ronde kaart met jou in het midden | Richting en afstand voor je antenne; korte en lange weg tegelijk | Vervorming aan de rand |
| Azimutaal, halve bol | Jouw helft van de aardbol | Richting met minder vervorming; mooi voor poollicht en DRAP | Je ziet de andere kant van de aarde niet |

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Achtergrond: welke kaart toont de juiste richting voor je beam?</p>
Een radiosignaal volgt een **grootcirkel**, de kortste weg over de aardbol. Op een azimutale kaart met jou in het midden is elke rechte lijn vanuit het midden zo'n grootcirkel: de richting op de kaart is de richting voor je beam. Op een Mercatorkaart is een rechte lijn een vaste kompaskoers, **niet** de grootcirkel, dus daar kloppen de richtingen niet. Sommige handleidingen zeggen dat Mercator prima is voor antennerichtingen; dat is het niet. Wil je weten waarheen je antenne moet wijzen, gebruik dan de azimutale kaart of lees de richting af in het DX-vak.
</div>

Het midden van de Mercator- en Robinsonkaart stel je in op setup-pagina 4 (Map center longitude). Voor België en Nederland is dat ongeveer 4 graden oost, zodat Europa in het midden ligt.

#### Stijl: wat de achtergrond toont

| Stijl | Wat ze toont | Wanneer gebruiken |
|---|---|---|
| Countries | Landen in verschillende kleuren | Om landen snel te herkennen |
| Terrain | Het reliëf; met de knop **Borders On** de landsgrenzen (en ingezoomd de grenzen van staten en provincies in de VS en Canada) | De standaard voor dagelijks gebruik |
| DRAP | Waar en tot welke frequentie de D-laag absorbeert; grijs = geen absorptie | Na een zonnevlam |
| MUF-RT | De MUF nu, op basis van ionosondes die het voorbije uur maten; om de 15 minuten ververst | Om te zien of een hoge band nu open kan zijn |
| MUF-VCAP | De MUF volgens VOACAP, gemiddeld over een maand | Voor planning op lange termijn, bijvoorbeeld een expeditie |
| Aurora | De kans op poollicht; het best in azimutaal | Tijdens een geomagnetische storm; voor VHF-aurora |
| Weather | Temperatuur, isobaren en windvaantjes | Voor het weer |
| Wind, Clouds | Wind en bewolking | Idem |
| WEFAX | Weerkaarten zoals ze via radiofax uitgezonden worden (aan te zetten op setup-pagina 5) | Voor wie WEFAX ontvangt |
| REL | Betrouwbaarheid volgens VOACAP op één band, vanaf jouw locatie | Via een klik in het VOACAP-vak |
| TOA | De beste afstraalhoek op één band | Via een klik in het VOACAP-vak |

Over MUF-RT: de kaart toont voor elke plaats de hoogste frequentie die weerkaatst wordt als het signaal ongeveer 2 400 km verder vertrekt, goed voor een sprong van ongeveer 4 800 km. Ligt de MUF langs je pad boven de frequentie van een band, dan kan die band open zijn. Het blijft een model: te weinig vermogen of veel lokale ruis kan het nog altijd verpesten.

#### Raster

| Raster | Wanneer |
|---|---|
| Lat/Long | Breedte- en lengtelijnen, om je te oriënteren |
| Maidenhead en Maidenhead+ | De locatorvakken; handig voor VHF-contesten en diploma's |
| CQ Zones, ITU Zones | Contesten waarin je je zone doorgeeft |
| Tropics | De keerkringen |
| Azimuthal | Afstands- en richtingslijnen rond je locatie |

#### Extra lagen en knoppen

| Laag | Wat ze doet |
|---|---|
| Night | Maakt de nachtkant donkerder; de grens is de grey line |
| Cities | Ga met de muis over een stad voor informatie in de infotabel |
| RSS | Een nieuwsband onder de kaart (vooral Amerikaans amateurnieuws); klik voor meer |
| Lightning | Blikseminslagen op de kaart; zet ook de bliksemlijst in het zijvak aan |
| Borders On | Landsgrenzen bij Terrain en Clouds |
| Fires On | Bosbranden met een vlammetje |
| ADS-B | Vliegtuigen; standaard via adsb.lol, of via je eigen PiAware-ontvanger (setup-pagina 3); sluiten met Close |
| Planets | De zeven zichtbare planeten (setup-pagina 5) |

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: een rustige, duidelijke kaart voor dagelijks gebruik</p>
1. Open het kaartmenu.
2. Styles: **Terrain**. Grid: **Lat/Long**. Projection: **Mercator** of **Robinson**.
3. Zet **Night** en **Cities** aan, **RSS** uit.
4. Klik op **Ok**, en klik daarna op **Borders On**.
5. Op setup-pagina 5: Spot labels op **Prefix** en Min label dist op 1000 of 2000 km. Zo staan er minder labels opeengepakt rond je eigen locatie.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: de kaart instellen om een beam te richten</p>
1. Open het kaartmenu.
2. Projection: **Azimuthal** (of **Azim One** voor de volledige schijf).
3. Grid: **Azimuthal**, voor afstands- en richtingslijnen.
4. Klik op het station of de plaats: de richting staat in het DX-vak.
</div>

<h2 id="hc-8">8. Ruimteweer en propagatie in gewone taal</h2>

<div class="dm-box" markdown="1">
<p class="dm-box-label">Kort</p>
De zon beslist welke banden open zijn. Kan je de getallen op een HamClock lezen, dan weet je voor je de radio aanzet waar je kansen liggen.
</div>

### 8.1 Hoe komt een kortegolfsignaal ver?

Kortegolfsignalen (3 tot 30 MHz) worden door de **ionosfeer** terug naar de aarde gebogen: lagen hoog in de atmosfeer, op 60 tot 400 km, die door de straling van de zon elektrisch geladen worden. Een signaal kan in één sprong duizenden kilometers afleggen, en in meerdere sprongen de wereld rond gaan.

<figure class="dm-fig"><img src="/assets/images/hamclock/hc-ionosphere.svg" alt="Twee panelen, dag en nacht. Overdag: F-, E- en D-laag, de hoge banden maken lange sprongen, de lage banden worden in de D-laag geabsorbeerd. 's Nachts: alleen de F-laag, de lage banden maken DX, 10 m ontsnapt vaak de ruimte in" loading="lazy"><figcaption>Dag en nacht in de ionosfeer, vereenvoudigd.</figcaption></figure>

| Laag | Hoogte | Wat ze doet |
|---|---|---|
| D-laag | 60 tot 90 km | Alleen overdag. Absorbeert vooral de lage banden (160, 80, 40 m). Verdwijnt 's nachts. |
| E-laag | 90 tot 150 km | Overdag. Soms sporadische E: plotse sterke openingen op 10, 6 en 2 m, vooral in de zomer. |
| F-laag | 150 tot 400 km | De belangrijkste spiegel voor DX. Sterker overdag; maakt de hoge banden mogelijk als de zon actief is. |

Daaruit volgen de basisregels:

- Overdag absorbeert de D-laag de lage banden; de hogere banden (20 tot 10 m) werken dan het best.
- 's Nachts verdwijnt de D-laag en worden de lage banden (160 tot 40 m) bruikbaar voor DX.
- Hoe actiever de zon, hoe sterker de F-laag geladen is, en hoe hoger de frequenties die nog terugkomen.
- Er is een bovengrens: de **MUF** (maximale bruikbare frequentie). Daarboven verdwijnt een signaal in de ruimte.

### 8.2 De zonnecyclus

De zon heeft een cyclus van ongeveer 11 jaar, van weinig zonnevlekken naar veel en terug. Rond een maximum gaan 15, 12 en 10 m vaak wereldwijd open; rond een minimum blijven ze dagenlang dicht, en zijn 40 en 20 m de werkpaarden. De grafieken Solar Flux en Sunspot N op de klok tonen waar we zitten.

### 8.3 De belangrijkste getallen

<figure class="dm-fig"><img src="/assets/images/hamclock/hc-space-weather-scales.svg" alt="Vier kleurenschalen: SFI onder 80 moeilijk tot 150 en meer prima; Kp 0 tot 2 rustig, 3 tot 4 onrustig, 5 en meer storm; röntgenklassen A tot X; NOAA R S G van 0 tot 5" loading="lazy"><figcaption>Ruwe richtwaarden. Kijk altijd naar de getallen samen.</figcaption></figure>

| Getal | Wat het is | Hoe lees je het |
|---|---|---|
| SFI (Solar Flux Index) | Radiostraling van de zon op 10,7 cm, een maat voor haar activiteit | Ruwweg: onder 80 zijn de hoge banden moeilijk, tussen 100 en 150 gaan 15 tot 10 m geregeld open, daarboven nog beter |
| SSN (Sunspot Number) | Het aantal zonnevlekken | Volgt de SFI ruwweg; hoger is meestal beter voor de hoge banden |
| Kp-index | Geomagnetische onrust, van 0 tot 9 | 0 tot 2 rustig, 3 en 4 onrustig, vanaf 5 een geomagnetische storm |
| A-index | Daggemiddelde van de geomagnetische onrust | Laag is goed |
| Bz | Richting van het magnetisch veld in de zonnewind | Lang negatief (onder -10 nT is veel) geeft meer kans op verstoring |
| Röntgenstraling | Zonnevlammen, in de klassen A, B, C, M en X | Vanaf M, en zeker bij X, kan de kortegolf aan de dagkant tijdelijk wegvallen |
| DRAP | De hoogste frequentie die nog merkbaar (1 dB) in de D-laag geabsorbeerd wordt | Hoe hoger, hoe meer lage banden overdag doof zijn |
| MUF | De hoogste frequentie die nog weerkaatst wordt | Boven 28 MHz kan 10 m open zijn |
| Zonnewind | Snelheid en dichtheid van deeltjes van de zon | Hoge waarden: meer kans op poollicht en verstoring |
| NOAA R, S, G | Radio blackout, stralingsstorm, geomagnetische storm, van 0 tot 5 | 0 is rustig; vanaf 1 is er iets aan de hand |

### 8.4 Twee soorten verstoring

| | Zonnevlam | Geomagnetische storm |
|---|---|---|
| Oorzaak | Röntgenstraling van een uitbarsting op de zon | Een wolk deeltjes van de zon die de aarde raakt |
| Hoe snel | Binnen enkele minuten | Een tot drie dagen na de uitbarsting |
| Waar | De dagkant van de aarde | Vooral rond de polen |
| Effect | Plotse stilte op de kortegolf, vooral de lagere banden (radio blackout) | Slechte paden over de polen, poollicht, soms dagenlang |
| Hoe lang | Minuten tot een paar uur | Uren tot dagen |
| Op de klok | X-Ray, DRAP, NOAA R | Planetary K, Bz Bt, Solar Wind, Aurora, NOAA G |

### 8.5 Vuistregels voor beginners

- **Lage banden** (160, 80 en 40 m): vooral 's nachts en in de schemering.
- **Hoge banden** (20 tot 10 m): vooral overdag, en ze hebben een actieve zon nodig.
- Rond de **grey line**, de grens tussen dag en nacht, zijn er vaak verrassende DX-openingen op de lage banden. Zoek stations die ook in de schemering zitten.
- Een **hoge Kp** verpest paden over de polen, bijvoorbeeld van België naar Japan of de westkust van de VS. Paden naar het zuiden lijden er minder onder.
- **Poollicht** absorbeert de kortegolf, maar op 6 en 2 m kan je er net verbindingen via maken (aurora scatter).
- **Kijk naar de getallen samen.** Een hoge SFI met een hoge Kp is minder goed dan het lijkt.
- **Een voorspelling is geen meting.** Kijk ook naar de live spots en de bakens: die tonen wat er nu echt gebeurt.

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: van kijken naar luisteren, een dagelijkse gewoonte</p>
1. Kijk naar **HF Bands**: welke bandgroep staat nu op Good (kolom zon of maan)?
2. Kijk naar het zijvak: is Kp laag? Geen grote zonnevlam (X-ray)?
3. Kies een band en kijk naar de live spots of de cluster op die band: waar gaan de lijnen naartoe?
4. Zet de radio aan en luister op die band.
5. Schrijf een paar weken lang op wat je hoort, naast wat de klok toonde. Zo leer je wat de getallen betekenen voor jouw station en jouw antenne.
</div>

<h2 id="hc-9">9. Van de doos tot je eerste werkende klok</h2>

<div class="dm-box" markdown="1">
<p class="dm-box-label">Kort</p>
Een kant-en-klaar kastje hoef je niet te installeren. Je sluit een scherm aan, geeft het internet (een netwerkkabel of Wi-Fi) en zet het aan. HamClock start vanzelf. Daarna controleer je vier tekens, pas je een paar instellingen aan en ben je klaar. Reken op ongeveer 15 minuten met een netwerkkabel en 25 met Wi-Fi.
</div>

Dit hoofdstuk is geschreven voor iemand die dit nog nooit gedaan heeft. Volg de stappen in volgorde en sla er geen over. De tekening hieronder is je kaart: elk vak is een genummerde stap in dit hoofdstuk (de tekeningen zijn in het Engels).

<figure class="dm-fig"><img src="/assets/images/hamclock/hc-unbox-flow.svg" alt="Stroomschema: uitpakken, een plek kiezen, HDMI, muis en toetsenbord aansluiten, dan route A met een netwerkkabel of route B met Wi-Fi, eerste start, gezondheidscheck, eerste instellingen, bewaren en vergrendelen" loading="lazy"><figcaption>De hele route in één oogopslag. Met een kabel ga je links (route A), zonder kabel rechts (route B).</figcaption></figure>

<h3 id="hc-9-1">9.1 Stap 1: alles op tafel leggen</h3>

<figure class="dm-fig"><img src="/assets/images/hamclock/hc-unbox-kit.svg" alt="Acht onderdelen: HamClock-kastje, voeding, HDMI-kabel, scherm of tv, USB-muis, USB-toetsenbord, netwerkkabel of Wi-Fi-gegevens" loading="lazy"><figcaption>Alles wat je nodig hebt. Geen antenne, geen radio.</figcaption></figure>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: de inhoud controleren</p>
1. Open de doos en leg alles uit. Meestal vind je het HamClock-kastje en zijn voeding. Kijk of er een HDMI-kabel bij zat.
2. Zoek een **scherm met een HDMI-ingang**. Een reservecomputerscherm of een oude flatscreen-tv is prima. Kijk op de achter- of zijkant van het scherm naar een aansluiting met **HDMI** erbij.
3. Zoek een **USB-muis**. Die heb je nodig voor de eerste instelling; daarna kan je ze weghalen.
4. Beslis welke internetverbinding je gebruikt (zie stap 2 hieronder) en bereid ze voor:
   - met een **netwerkkabel** (ook UTP- of Ethernetkabel genoemd): zorg dat ze lang genoeg is tot aan je router of een vrije poort van een switch;
   - met **Wi-Fi**: schrijf de exacte netwerknaam en het wachtwoord op (vaak op een sticker onder je modem), en zorg voor een **USB-toetsenbord**. Een wachtwoord typen met alleen een muis is bijna onmogelijk.
5. Gebruik alleen de voeding die bij het kastje zat. Een andere adapter met dezelfde stekker kan een andere spanning hebben en het kastje beschadigen.
</div>

<h3 id="hc-9-2">9.2 Stap 2: een plek kiezen, en kabel of Wi-Fi kiezen</h3>

**De plek.** Zet het kastje naast het scherm, binnen bereik van een stopcontact. Kies een plek die je vanaf je operatorplek kan zien, bijvoorbeeld boven je hoofdscherm. Laat wat lucht rond het kastje: het wordt een beetje warm.

**Kabel of Wi-Fi?** Dit is de enige echte keuze die je maakt.

| | Route A: netwerkkabel | Route B: Wi-Fi |
|---|---|---|
| Wanneer | Je router of een switch staat bij de klok, en je kastje heeft een netwerkpoort | Geen kabel mogelijk, of geen netwerkpoort op het kastje |
| Instellen | Niets: insteken en het werkt | Ongeveer 10 minuten extra, één keer |
| Betrouwbaarheid | Het best | Goed als het signaal sterk is waar het kastje staat |
| Wat je extra nodig hebt | Een netwerkkabel | Netwerknaam, wachtwoord en een USB-toetsenbord |

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Heeft je kastje een netwerkpoort?</p>
Een netwerkpoort lijkt op een iets bredere telefoonaansluiting, vaak met twee kleine lampjes. Niet elk klein kastje heeft er een. Bekijk alle kanten van je kastje voor je route A kiest. Is er geen, dan is route B (Wi-Fi) je enige keuze. Ik kon niet bevestigen of elk kastje dat ON4RF levert er een heeft.
</div>

<h3 id="hc-9-3">9.3 Stap 3 en 4: de kabels insteken, de stroom als laatste</h3>

<figure class="dm-fig"><img src="/assets/images/hamclock/hc-unbox-cables.svg" alt="Tekening van het kastje met vijf genummerde aansluitingen: 1 HDMI naar het scherm, 2 USB-muis, 3 USB-toetsenbord, 4 netwerkkabel naar de router, 5 voeding als laatste" loading="lazy"><figcaption>Volg de nummers. De plaats van de poorten op jouw kastje zal anders zijn.</figcaption></figure>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: aansluiten</p>
1. **HDMI.** Steek het ene uiteinde van de HDMI-kabel in het kastje en het andere in het scherm. De stekker past maar op één manier: de brede kant van het trapezium boven of onder, forceer niets. Onthoud welke ingang je op het scherm gebruikte (bijvoorbeeld HDMI 2).
2. **Muis.** Steek de USB-muis in een USB-poort van het kastje.
3. **Toetsenbord.** Steek het USB-toetsenbord in, als je er een hebt. Voor route B heb je het nodig.
4. **Netwerkkabel (alleen route A).** Steek de kabel in de netwerkpoort van het kastje en in een vrije poort van je router of switch. Je hoort een klikje als hij erin zit. Route B: sla deze stap over.
5. **Zet het scherm aan** en druk op de knop **Source** of **Input** (op het scherm of op de afstandsbediening van de tv) tot je de HDMI-ingang van stap 1 hebt. Het scherm blijft voorlopig zwart: dat is normaal.
6. **De stroom, als allerlaatste stap.** Steek de voeding in het kastje, dan in het stopcontact. Meestal is er geen aan/uit-knop: het kastje start zodra het stroom krijgt. Er gaat een klein lampje op het kastje branden.
</div>

Waarom de stroom als laatste? Een kastje dat start zonder scherm kiest soms een verkeerde of heel lage resolutie, en zonder netwerkkabel vindt het de eerste keer het internet niet. Gebeurt dat toch: sluit netjes af (zie [9.9](#hc-9-9)), controleer de kabels en zet opnieuw aan.

<h3 id="hc-9-4">9.4 Stap 6: de eerste start</h3>

<figure class="dm-fig"><img src="/assets/images/hamclock/hc-first-start-screens.svg" alt="Vier getekende schermen: zwart scherm met opstarttekst, de setup-countdown, het zoeken naar een tijdserver met een knop Skip, en de klok die zich opbouwt" loading="lazy"><figcaption>De volgorde van de schermen die je de eerste keer ziet. Een tekening; het echte opstartscherm volgt hieronder.</figcaption></figure>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: laten opstarten</p>
1. **Zwart scherm met tekst, of een logo.** De computer start. Dat duurt 10 seconden tot een minuut. Doe niets.
2. **De setup-countdown.** Het scherm zegt iets als "Click anywhere to enter setup", met een teller die aftelt vanaf ongeveer 10. **Klik deze eerste keer niet.** Een kant-en-klaar kastje is al ingesteld; de instellingen controleer je later. Klik je per ongeluk, dan kom je in de setup-pagina's: klik op **Done** om verder te gaan.
3. **Het opstartscherm met je netwerkgegevens.** Je roepnaam in grote letters, de versie, en een lijst: lokaal IP, gateway, de backend (`BE: ohb.hamclock.app:80`), de webpoorten en het zoeken naar een tijdserver ("Finding best NTP"). Rechtsboven staat een knop **Skip**. Duurt het lang, klik er dan op.
4. **Soms eerst een update.** Is er een nieuwere versie, dan werkt de klok zichzelf bij voor hij start: "Performing remote update". Raak niets aan tot hij vanzelf herstart.
5. **De klok bouwt zich op.** De vakken vullen zich een voor een, de kaart verschijnt en na een paar seconden komen de eerste spots en lijnen tevoorschijn.
</div>

<div class="hc-pair" markdown="1">
<figure class="dm-fig"><img src="/assets/images/hamclock/hc-real-startup-info.jpg" alt="Echt opstartscherm van mijn klok: ON3VZ, versie 4.33, lokaal IP, masker, gateway, backend ohb.hamclock.app:80, RESTful API op poort 8080, live webpoorten 8081 en 8082, beste NTP time.apple.com, Ready" loading="lazy"><figcaption>Het echte opstartscherm van mijn klok (MAC-adres, publiek IP en serienummer onleesbaar gemaakt). Alles wat je moet weten staat erop: het lokale IP voor je browser, de backend (BE) en de tijdserver (NTP).</figcaption></figure>
<figure class="dm-fig"><img src="/assets/images/hamclock/hc-real-update.jpg" alt="Scherm met de tekst Performing remote update to V4.34, do not interrupt power or network during this process, en een voortgangsbalk" loading="lazy"><figcaption>De eerste keer dat mijn klok internet had, werkte hij zichzelf bij van 4.33 naar 4.34. Handen af van de stekker en de Wi-Fi-stick tot hij herstart.</figcaption></figure>
</div>

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">Wat het opstartscherm je vertelt</p>
| Regel | Betekenis |
|---|---|
| Local IP, bijvoorbeeld 192.168.129.80 | Het adres van de klok in je thuisnetwerk. Schrijf het op: je hebt het nodig om de klok in een browser te openen ([11.6](#hc-11-6)) |
| Public IP | Je internetadres. Een teken dat het internet werkt; deel het niet op foto's |
| Mask, GW, DNS | Netwerkinstellingen van je router. GW (gateway) is je router |
| BE: ohb.hamclock.app:80 | De backend waar de klok zijn gegevens haalt ([hoofdstuk 5](#hc-5)) |
| RESTful API op 8080, Live R/W op 8081, Live R/O op 8082 | De ingebouwde webserver: 8081 om te bedienen vanuit een browser, 8082 om alleen te kijken |
| Best NTP: time.apple.com 16 ms | De tijdserver die hij vond, en hoe snel die antwoordde. Gevonden betekent: de tijd zal juist zijn |
</div>

Met route A ga je meteen verder naar de gezondheidscheck in [9.6](#hc-9-6). Met route B doe je eerst 9.5.

<h3 id="hc-9-5">9.5 Alleen route B: het kastje met Wi-Fi verbinden</h3>

Zonder internet start de klok wel, maar kan hij niets nuttigs doen. Op mijn eigen klok zag dat er zo uit:

<figure class="dm-fig"><img src="/assets/images/hamclock/hc-real-no-internet.jpg" alt="HamClock zonder internet: de klok toont 00:00 op donderdag 1 januari 1970, een blauwe balk zegt DX Cluster error dxspider.co.uk:7300 Connection failed, het VOACAP-vak zegt No VOACAP data" loading="lazy"><figcaption>Mijn klok zonder internet: de datum is 1 januari 1970, de DX-cluster kan geen verbinding maken en er zijn geen VOACAP-gegevens. Contesten en het zonnebeeld waren nog overgebleven van eerder.</figcaption></figure>

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">Waarom 1 januari 1970?</p>
Zo'n kleine computer heeft geen klok met batterij. Tot hij de tijd van het internet krijgt, telt hij vanaf nul, en voor Linux-computers is "nul" 1 januari 1970, 00:00 UTC. Dus **een datum in 1970, of 00:00 dat niet verspringt, betekent gewoon: nog geen internet**. Andere klokken tonen in de plaats een groot vraagteken naast de tijd. Beide betekenen hetzelfde.
</div>

Om een Wi-Fi-netwerk te kiezen, verlaat je HamClock even en gebruik je het bureaublad van de kleine computer eronder. Dit zijn de echte schermen van mijn kastje; andere kastjes zien er gelijkaardig uit, maar niet identiek.

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: Wi-Fi, deel 1: verbinden</p>
1. **HamClock verlaten.** Klik op het kleine hangslotje linksboven op de klok, net onder de witte UTC-strook. Er opent een menu. Klik op **Exit HamClock**. Er volgen twee vragen; klik twee keer op **OK**. De klok verdwijnt en je ziet het bureaublad: een donkere achtergrond met onderaan een rij icoontjes.
2. **Het netwerkicoon zoeken.** Kijk naar de balk helemaal bovenaan het scherm, rechts, naast de datum en de tijd. Het netwerkicoon bestaat uit twee kleine pijltjes, een omhoog en een omlaag. Klik er één keer op met de linkermuisknop.
3. **De lijst met netwerken openen.** Er opent een menu met "Ethernet Network" en "Wi-Fi Networks", allebei "disconnected". Beweeg de muis naar **Available networks**. Er schuift een lijst open met alle Wi-Fi-netwerken die het kastje ziet.
4. **Je netwerk kiezen.** Klik op de naam van je eigen netwerk, die op de sticker van je modem of router.
5. **Typ het wachtwoord** met het USB-toetsenbord. Let op hoofdletters. Klik op **Connect**.
6. **Controleren.** Wacht een halve minuut en klik opnieuw op het netwerkicoon. Onder "Wi-Fi Networks" zie je nu je netwerk in plaats van "disconnected".
</div>

<div class="hc-pair" markdown="1">
<figure class="dm-fig"><img src="/assets/images/hamclock/hc-real-desktop.jpg" alt="Het bureaublad van het kastje na Exit HamClock: een donkere achtergrond met onderaan een balk met icoontjes" loading="lazy"><figcaption>Na Exit HamClock: het bureaublad, met onderaan een rij programma's.</figcaption></figure>
<figure class="dm-fig"><img src="/assets/images/hamclock/hc-real-wifi-menu.jpg" alt="Netwerkmenu rechtsboven: Ethernet disconnected, Wi-Fi disconnected, Available networks geopend met een lijst netwerken" loading="lazy"><figcaption>Het netwerkmenu rechtsboven, met Available networks geopend (netwerknamen onleesbaar gemaakt).</figcaption></figure>
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: Wi-Fi, deel 2: automatisch maken</p>
Op mijn kastje werd de Wi-Fi na de eerste herstart niet opnieuw verbonden. Hiermee zorg je dat dat wel gebeurt.

1. Klik met de **rechter**muisknop op het netwerkicoon (de twee pijltjes).
2. Kies **Edit Connections...**
3. Dubbelklik op de naam van je Wi-Fi-netwerk.
4. Open het tabblad **General**. Vink **Connect automatically** en **All users may connect to this network** aan.
5. Klik op **Save** en sluit het venster.
6. Test: open **Applications** (linksboven), **Web Browser**, en open een willekeurige website. Laadt ze, dan werkt het internet.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: Wi-Fi, deel 3: herstarten en HamClock opnieuw starten</p>
1. Klik op **Applications** linksboven op het scherm.
2. Klik op **Log Out** onderaan het menu. Geen zorgen: dat meldt je niet meteen af, het opent een venster met keuzes.
3. Klik op **Restart** (de blauwe pijl). Laat "Save session for future logins" uitgevinkt.
4. Het kastje herstart en HamClock start normaal vanzelf.
5. **Start HamClock niet vanzelf?** Dat kan gebeuren nadat je het met Exit HamClock afsloot. Klik op **Applications**, **Hamradio**, **HamClock**. Er verschijnt een klein venster "HamClock Setup". Klik op **Done**: HamClock start, en voortaan start het weer automatisch bij het opstarten.
</div>

<div class="hc-pair" markdown="1">
<figure class="dm-fig"><img src="/assets/images/hamclock/hc-real-apps-menu.jpg" alt="Het menu Applications met Run Program, Terminal Emulator, File Manager, Web Browser, Settings, Hamradio, Internet, System en onderaan Log Out" loading="lazy"><figcaption>Het menu Applications. HamClock zit onder Hamradio; Log Out onderaan leidt naar Restart.</figcaption></figure>
<figure class="dm-fig"><img src="/assets/images/hamclock/hc-real-logout-dialog.jpg" alt="Venster Log out Quadra met de knoppen Log Out, Restart, Shut Down, Suspend en Switch User" loading="lazy"><figcaption>Het venster Log Out. Restart is degene die je nodig hebt.</figcaption></figure>
</div>

<figure class="dm-fig"><img src="/assets/images/hamclock/hc-real-autostart-dialog.jpg" alt="Venster HamClock Setup: After you click Done, HamClock will run and automatically on boot. When run for the first time, be sure to enter your callsign and location. To exit full-screen mode, press ALT-F11." loading="lazy"><figcaption>Start je HamClock vanuit het menu, dan verschijnt dit venster. Done zet ook het automatisch starten bij het opstarten weer aan. Je instellingen blijven bewaard: mijn roepnaam stond er nog.</figcaption></figure>

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Wat je beter niet doet</p>
- Kies nooit **Exit HamClock** vanuit een browser op je pc of gsm. Doe het alleen op het kastje zelf, met een muis. Vanuit een browser kan je het programma niet opnieuw starten.
- Trek niet de stekker uit om te herstarten. Gebruik altijd Restart of Shut Down, anders kan het geheugen beschadigd raken.
- Gebruikt je kastje een kleine **USB-Wi-Fi-stick (dongle)**, laat die dan met rust terwijl de klok draait of bijwerkt. Trek je hem uit, dan valt het internet weg.
</div>

<h3 id="hc-9-6">9.6 Stap 7: de gezondheidscheck, vier tekens dat het werkt</h3>

<div class="hc-pair" markdown="1">
<figure class="dm-fig"><img src="/assets/images/hamclock/hc-real-no-internet.jpg" alt="Werkt niet: 00:00 op 1 januari 1970, rood clusteradres, verbinding mislukt" loading="lazy"><figcaption>Nog niet: 1970, rode cluster, geen VOACAP.</figcaption></figure>
<figure class="dm-fig"><img src="/assets/images/hamclock/hc-real-first-working.jpg" alt="Werkt: 11:06 UTC vrijdag 11 december 2026, versie 4.34, groene DX-cluster met spots, VOACAP DE-DX met gekleurde vakjes, SSN 66, SFI 119, Kp 0.7, DRAP 2" loading="lazy"><figcaption>Werkt: de datum van vandaag, V4.34, een groene cluster vol spots, VOACAP in kleur.</figcaption></figure>
</div>

Kijk linksboven op het scherm. Geef de klok een minuut na het opstarten; de regel onder je roepnaam verandert om de paar seconden.

| Teken | Waar | Goed | Niet goed |
|---|---|---|---|
| 1. De tijd is gekend | De grote klok en de datum | De datum van vandaag, de seconden lopen | 00:00 en 1 januari 1970, of een groot vraagteken |
| 2. Een server | De info bar onder je roepnaam | `ohb.hamclock.app` of `hamclock.com` | Geen server, of een oud adres zoals clearskyinstitute.com |
| 3. De versie | Rechts in dezelfde info bar | 4.24 of hoger (de mijne: V4.34) | Lager dan 4.24 |
| 4. Live gegevens | Het vak DX Cluster | Groene servernaam, er komen spots binnen | Rode servernaam, "DX Cluster error ... Connection failed" |

<figure class="dm-fig dm-narrow"><img src="/assets/images/hamclock/hc-real-infobar.jpg" alt="Close-up van linksboven op mijn HamClock met de server ohb.hamclock.app en versie V4.34 gemarkeerd" loading="lazy"><figcaption>Close-up: server en versie in de info bar van mijn eigen klok.</figcaption></figure>

Alle vier in orde? Dan werkt je klok. Iets niet in orde? Ga naar [9.8](#hc-9-8).

<h3 id="hc-9-7">9.7 Stap 8: de eerste instellingen</h3>

Een kant-en-klaar kastje komt met de instellingen van iemand anders. Deze controleer je de eerste dag. De setup-pagina's worden een voor een uitgelegd in [hoofdstuk 10](#hc-10).

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: in de setup komen</p>
1. Klik op het hangslotje en kies **Restart HamClock** (niet Restart computer).
2. Zodra de countdown "Click anywhere to enter setup" verschijnt, klik je ergens op het scherm.
3. De eerste setup-pagina opent. Om naar een andere pagina te gaan, klik je op de pijltjes naast het paginanummer.
4. Ben je klaar, klik dan op **Done**. De klok start met je nieuwe instellingen.
</div>

| Wat controleren | Hoe merk je dat het fout staat | Waar pas je het aan |
|---|---|---|
| Je roepnaam | Een andere roepnaam in grote letters linksboven | Setup-pagina 1 |
| Je locatie | Verkeerde plaats aangeduid op de kaart; verkeerde zonsopgang | Setup-pagina 1, of klik op je locator in het DE-vak ([7.10](#hc-7-10)) |
| Eenheden | Temperatuur in °F, afstand in mijl | Setup-pagina 5: Units op **Metric** |
| Lokale tijd | De tijd in het DE-vak wijkt een of meer uren af | Tijdzone in het DE-vak ([11.4](#hc-11-4)) |
| Midden van de kaart | Amerika in het midden | Setup-pagina 4: Map center longitude op ongeveer 4 graden oost |
| Publiek IP op het scherm | Je internetadres is zichtbaar | Setup-pagina 5: Show public IP op **No** (beter voor foto's) |
| Volledig scherm | Je ziet nog het bureaublad rond de klok | Setup-pagina 5: Full scrn direct op **Yes** |
| DX-cluster | Kop rood of lijst leeg | Setup-pagina 2 ([hoofdstuk 10](#hc-10)) |

Stel daarna een indeling in die je begrijpt. De beginnersindeling in [7.2](#hc-7-2) is een goed begin.

Op mijn eigen klok stond de server al op `ohb.hamclock.app` met versie 4.33, en mijn roepnaam en locator waren ingesteld. De eerste keer dat hij internet had, werkte hij zichzelf bij naar 4.34. In de praktijk moest ik dus alleen de Wi-Fi en mijn favoriete indeling instellen ([11.0](#hc-11-0)).

<h3 id="hc-9-8">9.8 Als er de eerste keer iets misloopt</h3>

| Wat je ziet | Meest waarschijnlijke oorzaak | Wat te doen |
|---|---|---|
| Het scherm blijft zwart, "No signal" | Verkeerde ingang op het scherm, of HDMI los | Druk op Source of Input op het scherm tot je de juiste HDMI vindt; duw beide stekkers stevig aan |
| Helemaal geen lampje op het kastje | Geen stroom | Controleer het stopcontact en de stekker van de voeding in het kastje |
| Beeld te klein, afgesneden of wazig | Het kastje startte voor het scherm aan stond | Sluit netjes af ([9.9](#hc-9-9)), zet eerst het scherm aan, geef dan het kastje stroom |
| Groot vraagteken naast de klok, of 00:00 op 1 januari 1970 | Geen internet | Route A: zit de kabel aan beide kanten vastgeklikt, knipperen de lampjes aan de poort? Route B: doe 9.5 opnieuw |
| "DX Cluster error ... Connection failed" en "No VOACAP data" | Geen internet (zelfde oorzaak) | Zoals hierboven; de meldingen verdwijnen vanzelf zodra het internet werkt |
| Wi-Fi werkte, maar na een herstart is ze weer weg | De verbinding staat niet op automatisch verbinden | Doe deel 2 van het Wi-Fi-stappenplan in [9.5](#hc-9-5) |
| Het netwerkmenu toont alleen "Ethernet" en "VPN", helemaal geen Wi-Fi | Wi-Fi staat uit, of het kastje ziet zijn Wi-Fi-stick niet meer | Rechtsklik op het netwerkicoon en vink **Enable Wi-Fi** aan. Ontbreekt die optie, zie de volgende regel |
| Het lampje op de USB-Wi-Fi-stick is uit | De stick zit los of krijgt geen stroom | Trek hem uit, wacht 5 seconden, steek hem stevig in een andere USB-poort rechtstreeks op het kastje. Nog altijd donker? Shut Down, trek de stroom 10 seconden uit, steek weer in. Probeer met alleen de muis en de stick aangesloten |
| Na een herstart zie je het bureaublad in plaats van HamClock | Het automatisch starten werd uitgezet door Exit HamClock | Applications, Hamradio, HamClock, en dan **Done** in het venster HamClock Setup ([9.5](#hc-9-5)) |
| "Performing remote update" met een voortgangsbalk | De klok werkt zichzelf bij | Wachten; raak stroom en netwerk niet aan. Hij herstart vanzelf |
| Het netwerkicoon toont geen netwerken | Wi-Fi staat uit, of het kastje heeft geen Wi-Fi | Rechtsklik op het netwerkicoon en kijk of Wi-Fi aan staat; gebruik anders een kabel |
| Oud serveradres in de info bar | Een kastje dat voor 2026 ingesteld werd | Schakel over naar een nieuwe backend ([hoofdstuk 13](#hc-13)) |
| Versienummer in het rood | Er is een update | Klik op het rode versienummer en bevestig; de klok werkt zich bij en herstart |
| De muis doet niets | USB-stekker los, of draadloze muis zonder ontvanger | Opnieuw insteken, probeer een andere USB-poort |

<figure class="dm-fig"><img src="/assets/images/hamclock/hc-real-wifi-gone.jpg" alt="Netwerkmenu met alleen Ethernet Network disconnected en VPN Connections, het Wi-Fi-deel ontbreekt" loading="lazy"><figcaption>Wat ik zag toen mijn Wi-Fi-stick losgekomen was: het hele Wi-Fi-deel van het netwerkmenu was weg. De stick opnieuw goed insteken en een volledige herstart losten het op.</figcaption></figure>

Staat het er niet bij? Zie de volledige tabel met probleemoplossingen in [hoofdstuk 15](#hc-15).

<h3 id="hc-9-9">9.9 Stap 9: bewaren, vergrendelen en opruimen</h3>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: afwerken</p>
1. **Bewaar je instellingen.** Klik op het hangslotje, kies **Configurations**, typ een naam zoals "basis" en bewaar. Maak je later iets stuk tijdens het experimenteren, dan laad je "basis" opnieuw.
2. **Vergrendel het scherm.** Klik op het hangslotje en kies **Lock screen**. Nu verandert niemand (kat, kind, bezoeker) per ongeluk iets. Om te ontgrendelen klik je opnieuw op het hangslotje.
3. **Haal muis en toetsenbord weg**, als je wilt. Vanaf nu kan je bijna alles doen vanuit een browser op je pc of gsm ([11.6](#hc-11-6)). Hou de muis in de buurt voor de zeldzame keren dat je ze op het kastje nodig hebt.
4. **Uitzetten.** Je kan de klok gewoon dag en nacht laten draaien; de meeste eigenaars doen dat. Wil je hem uitzetten: hangslotje, **Shutdown computer**, bevestigen, wachten tot het scherm zwart is en het lampje op het kastje niet meer flikkert, en pas dan de stekker uittrekken.
</div>

Je HamClock is klaar. Volgende stap: leer het scherm kennen in de [rondleiding](#hc-7), of lees wat de getallen betekenen in [ruimteweer uitgelegd](#hc-8) en in het artikel [Je HamClock lezen](/nl/hamclock-scherm-lezen/).

<h2 id="hc-10">10. De setup, pagina per pagina</h2>

<div class="dm-box" markdown="1">
<p class="dm-box-label">Kort</p>
In versie 4.32 heeft de setup **acht pagina's**. Voor een beginner zijn pagina 1 (roepnaam en locatie) en pagina 5 (weergave) het belangrijkst. De rest is optioneel. Toont jouw versie een ander aantal pagina's, dan blijft de volgorde dezelfde.
</div>

### 10.1 In de setup komen en erin werken

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: de setup openen</p>
1. Draait de klok al: klik op het hangslotje en kies **Restart HamClock**.
2. Zodra de countdown verschijnt, klik je ergens op het scherm (binnen ongeveer 10 seconden).
3. Setup-pagina 1 opent.
</div>

Zo werkt het in de setup:

| Wat | Hoe |
|---|---|
| Kleuren | Oranje = uitleg; wit = een veld om in te vullen; lichtblauw = een keuze om aan te klikken (No wordt Yes) |
| Een veld invullen | Klik erin (groene cursor) en typ met het schermtoetsenbord of een gewoon toetsenbord |
| Wissen | Delete wist het teken links van de cursor |
| Volgend veld | Tab |
| Een keuze omzetten | Klik erop, of druk op de spatiebalk |
| Andere pagina | De pijltjes naast het paginanummer, of Escape |
| Klaar | **Done** (of Enter) |
| Fout | Een rode **Err** naast een veld; je blijft in de setup tot het opgelost is |
| Hulp | Ctrl+klik of de middelste muisknop op een veld |

Je kan de hele setup ook vanuit de browser doen (live.html, [hoofdstuk 11.6](#hc-11-6)).

### 10.2 Pagina 1: wie en waar ben je?

| Veld | Wat | Advies |
|---|---|---|
| Call | Je roepnaam | Bijvoorbeeld ON3VZ |
| Enter DE Lat / Lng / Grid | Je locatie | Vul alleen je locator (Grid) in; breedte en lengte worden berekend. Zes tekens (bijvoorbeeld JO21EE) is nauwkeuriger dan vier. |
| IP Geolocate? | Locatie op basis van je internetadres | **No**: je komt vaak bij je provider uit, niet bij je QTH |
| use gpsd? | Tijd en locatie van een GPS-server in je netwerk | No, tenzij je zo'n server hebt |
| use NMEA? | Een GPS die rechtstreeks op het toestel aangesloten is (alleen Raspberry Pi) | No, tenzij je een GPS aansloot |
| NTP? | Waar de klok zijn tijd haalt | **Built-in**: de klok kiest zelf de beste tijdserver |

Goed om te weten: met gpsd of NMEA op volgen, volgt de klok een bewegende locatie, handig in een mobilhome.

### 10.3 Pagina 2: de DX-cluster

| Veld | Wat | Advies |
|---|---|---|
| Cluster? | Een DX-cluster gebruiken | **Yes** |
| host | De clusterserver | Bijvoorbeeld `dxspider.co.uk` (het voorbeeld uit de officiële handleiding, beheerd door G6NHU) |
| port | De poort | `7300` |
| login | Je roepnaam met een SSID | Bijvoorbeeld `ON3VZ-5`. Het nummer van 1 tot 99 moet verschillen voor elk toestel dat met jouw roepnaam inlogt. Maximaal 10 tekens. |
| watch | Een filterlijst | Voorlopig leeg laten ([hoofdstuk 17](#hc-17)) |
| Cluster Commands | Commando's die bij het inloggen naar de cluster gestuurd worden | Voorlopig leeg laten; alleen de regels op On worden verstuurd. Alleen Europese spots? Zie [het stappenplan in 11.0](#hc-cluster-eu) |

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Achtergrond: cluster commands</p>
Een DX-cluster draait op software zoals DXSpider. Met cluster commands kan je de server vragen om alleen bepaalde spots te sturen, bijvoorbeeld alleen bepaalde banden. HamClock controleert die commando's niet; ze moeten in de eigen commandotaal van de cluster staan, die de handleiding van DXSpider uitlegt. Een eenvoudigere manier om te filteren is de watch list.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: de cluster instellen</p>
1. Zet **Cluster?** op **Yes**.
2. Vul host, port en login in.
3. Klik op **Done**.
4. Kijk naar de kop van het clustervak: geel (verbinding maken) wordt groen (verbonden). Rood = fout: controleer host, port en login.
</div>

### 10.4 Pagina 3: radio, rotor en extra's

Voor een beginner mag hier alles uit blijven.

| Veld | Wat | Wanneer |
|---|---|---|
| rotctld? | Een rotor bedienen via hamlib | Als je een rotor met rotctld hebt ([hoofdstuk 17](#hc-17)) |
| rigctld? / flrig? | Je radio bedienen via hamlib of flrig | Klik op een spot en de radio springt naar de frequentie |
| Radio | Spotfrequenties instellen of alleen PTT volgen | Met radiobediening; met PTT verandert je roepnaam in ON THE AIR terwijl je uitzendt |
| ADIF? | Een logbestand dat in het ADIF-vak getoond wordt | Als je je log op de kaart wilt |
| PiAware host | Je eigen ADS-B-ontvanger voor de vliegtuigen | Leeg laten = adsb.lol |
| APRS | APRS-stations rond je locatie | Yes en een straal in km; laat poort 14580 en server rotate.aprs2.net staan |

### 10.5 Pagina 4: kaart en hardware

| Veld | Wat | Advies |
|---|---|---|
| Map center longitude | Lengtegraad in het midden van de Mercator- en Robinsonkaart | Voor België ongeveer 4 graden oost, of de lengtegraad van pagina 1. Kijk na welke notatie het veld aanvaardt (bijvoorbeeld 4E); een rode Err zegt het je als het fout is. |
| hams.at key | Persoonlijke satellietactivaties | Optioneel; registreer op hams.at |
| Mesh watch | Meshtastic-nodes volgen | Leeg |
| GPIO?, I2C file?, KX3?, dTemp, dPres | Hardware op een Raspberry Pi | Overslaan |
| Brightness Min% / Max% | Helderheidsbereik van het scherm | Als je scherm dat ondersteunt |

### 10.6 Pagina 5: hoe wil je het zien?

Deze pagina bepaalt hoe je klok eruitziet. Neem er je tijd voor.

| Instelling | Wat ze doet | Advies voor een beginner in België |
|---|---|---|
| Date order? | Volgorde van dag, maand en jaar | Wat je gewoon bent |
| Week starts? | Eerste dag van de kalender | Maandag |
| Units? | Metrisch, Imperial of Brits | **Metric** (°C, km, km/u) |
| Show public IP? | Je publieke internetadres tonen | **No** |
| Spot labels? | Hoe spots op de kaart benoemd worden | Call, of Prefix voor een rustiger kaart |
| Scroll direction? | Lijsten vullen zich van boven of van onder | Naar keuze |
| Pane rotation? | Hoe snel vakken met meerdere keuzes wisselen | Naar keuze |
| Show UDP spots? | Spots van een logprogramma via het netwerk: alle of alleen je roepnaam | De standaard laten |
| Auto SpcWx map? | Toont automatisch de Aurora- of DRAP-kaart bij hoge waarden | **Yes**: dan zie je een storm vanzelf |
| Full scrn web? | Volledig scherm toelaten in de browser | Yes |
| Full scrn direct? | Het hele scherm vullen, met een zwarte rand | Yes bij een kastje dat aan een tv hangt |
| Show Planets | De zeven zichtbare planeten | Naar keuze |
| Log usage? | Je instellingen anoniem naar de ontwikkelaars sturen | Naar keuze |
| Demo mode? | De klok verandert om de 30 seconden iets | Om te ontdekken; niet blijvend |
| Bearings? | Richting ten opzichte van het ware of het magnetische noorden | **True N** |
| New DE/DX Wx? | Even het weer tonen als je DE of DX verandert | Naar keuze |
| Min label dist? | Geen labels voor spots dichter dan deze afstand | 1000 of 2000 km |
| Gray display? | Kaart of hele scherm in grijstinten | No |
| Map rotation? | Hoe snel de kaart wisselt als je meerdere stijlen koos | Bijvoorbeeld 20 seconden |
| Look up bio? | Welke site opent als je op een roepnaam klikt | QRZ.COM of HAMQTH.COM |
| UDP sets DX? | Een spot uit je logprogramma wordt automatisch je DX | Naar keuze |
| Max TLE age | Maximale ouderdom van satellietgegevens | De standaard laten |
| Auto upgrade? | Automatisch bijwerken, en wanneer (lokale tijd) | Een rustig moment, bijvoorbeeld 's nachts. No = zelf op het rode versienummer klikken. |
| WEFAX? | WEFAX-kaarten tussen de weerkaarten | Naar keuze |

### 10.7 Pagina 6: kleuren

Hier stel je de kleuren in van de kaart, de grenzen, de paden en de banden. Elke band heeft zijn eigen kleur, die je terugziet in de clusterlijst en in de lijnen op de kaart.

| Knop | Wat |
|---|---|
| Edit | Een kleur wijzigen met schuifjes of RGB-getallen |
| On | Een lijn tonen of verbergen |
| Dash | Stippellijn of doorlopend |
| Thin | Dun of dik |
| Save A / B | Je palet bewaren |
| Load | Een bewaard palet laden, of het ingebouwde standaard- of pskreporter-palet |

Advies: hou de standaardkleuren. Dan herken je ze ook op de schermafbeeldingen van anderen.

### 10.8 Pagina 7: HamAlert

Vul je HamAlert-gebruikersnaam en je **Telnet password** in (niet je gewone wachtwoord). Met het oogje zie je het wachtwoord, zodat je het kan controleren. Zie het stappenplan bij het HamAlert-vak ([7.4](#hc-7-4)).

### 10.9 Pagina 8: aan- en uittijden

Per weekdag stel je in wanneer het scherm aan en uit gaat (of dimt). Klik net boven of onder een cijfer om het te verhogen of te verlagen. De pijltjes kopiëren naar de volgende dag. Zet beide tijden gelijk om het scherm altijd aan te laten. Niet elk toestel ondersteunt dit. Gebruik het als de klok in een slaap- of woonkamer staat, of om stroom te besparen.

### 10.10 Afsluiten met Done

1. Klik op **Done**.
2. De klok zoekt een tijdserver; klik op **Skip** als je wilt.
3. Het scherm bouwt zich op met je nieuwe instellingen.

<h2 id="hc-11">11. Dagelijks gebruik</h2>

In het dagelijks gebruik doe je vooral vier dingen: een DX kiezen, de tijd in het oog houden, de klok van elders bekijken, en hem bijwerken en netjes afsluiten. Maar eerst: een indeling die voor jou werkt.

<h3 id="hc-11-0">Mijn dagelijkse dashboard, vak per vak</h3>

<p class="hc-path">Elke parameter grondig uitgelegd: <a href="/nl/hamclock-scherm-lezen/">Je HamClock lezen</a></p>

<div class="dm-box" markdown="1">
<p class="dm-box-label">Kort</p>
Een kant-en-klare klok komt met een indeling die iemand anders koos. Na een ochtend proberen is dit de indeling die ik voor mijn eigen station koos: 25 W, een draadantenne in de stad, FT8 en SSB, en WWFF jagen en activeren. Ze beantwoordt de vier vragen die ik heb voor ik de radio aanzet: wie zit er in de lucht, welke banden zijn open vanaf hier, wat zegt de voorspelling, en gedraagt de zon zich?
</div>

<figure class="dm-fig"><img src="/assets/images/hamclock/hc-real-layout.jpg" alt="Mijn HamClock-indeling: roepnaam en UTC-klok, vak On The Air met WWFF- en POTA-spots, Live Spots van JO21 met aantallen per band, HF Bands met Good Fair Poor, ruimteweerkolom SSN 66 SFI 119 Kp 0.7 DRAP 2, DX Cluster links en een wereldkaart met terrein en spotlijnen" loading="lazy"><figcaption>Mijn dagelijkse indeling op 11 december 2026 om 11:48 UTC. Elk getal op dit scherm wordt hieronder uitgelegd.</figcaption></figure>

#### De indeling in één oogopslag

| Plaats | Wat ik er zette | De vraag die het beantwoordt |
|---|---|---|
| Linksboven | Roepnaam, UTC-klok, info bar | Is de klok gezond (tijd, server, versie)? |
| Datavak 1 | **On The Air** (WWFF en POTA) | Wie activeert er nu een park of natuurgebied? |
| Datavak 2 | **Live Spots** van mijn locatorvak | Welke banden zijn echt open vanuit mijn buurt, nu? |
| Datavak 3 | **HF Bands**, wisselend met **VOACAP** | Wat zegt de voorspelling, algemeen en naar mijn doel? |
| Zijvak | **SSN, SFI, Kp, DRAP** | Helpt of stoort de zon? |
| Linkerkolom | **DX Cluster**, gefilterd op mijn banden | Wie wordt er gehoord op de banden die ik gebruik? |
| Kaart | **Terrain**, Night aan, weinig lijnen | Waar zijn de spots, waar ligt de grey line? |

#### Mijn scherm lezen: wat elk getal betekent

Neem de foto hierboven, 11:48 UTC op een vrijdag in december.

**De ruimteweerkolom (rechtsboven).**

| Getal | Op mijn scherm | Betekenis |
|---|---|---|
| SSN | 66 | Zonnevlekkengetal. Meer vlekken, meer ionisatie, hogere banden open. 66 is matig |
| SFI | 119 | Zonnefluxindex. Boven ongeveer 100 krijgen de hogere banden (15 tot 10 m) overdag een kans; 119 is degelijk |
| Kp | 0.7 | Geomagnetische activiteit, 0 tot 9. Onder 3 is rustig: ook paden over de pool werken. 0.7 is heel rustig |
| DRAP | 2 | De hoogste frequentie (MHz) die ergens aan de dagkant geabsorbeerd wordt. Laag betekent dat geen zonnevlam de banden verpest |

Samen: een rustige, degelijke dag. Niets om je zorgen over te maken, dus de bandkeuze hangt af van het uur van de dag. Zie [hoofdstuk 8](#hc-8) voor de achtergrond.

**HF Bands (vak 3).** Good op 80-40 en 30-20, Fair op 17-15, Poor op 12-10, voor dag (zon) en nacht (maan). Daaronder: MUF "NoRpt" (geen meting beschikbaar) en Noise S0-S1 (stil). Onthoud dat dit een algemene voorspelling is voor de hele wereld, van HamQSL.com.

**Live Spots (vak 2).** "of JO21 - PSK 15 mins" betekent: hoe vaak stations in mijn locatorvak JO21 de voorbije 15 minuten gehoord werden via PSKReporter (FT8 en andere digitale modes), per band. Op mijn scherm: 40 m 554, 20 m 494, 17 m 443, 12 m 172, 15 m 144, 10 m 85, 30 m 61, 80 m 0.

<div class="dm-box dm-mean" markdown="1">
<p class="dm-box-label">Wat het betekent: de meting wint van de voorspelling</p>
HF Bands zei dat 17-15 maar Fair was en 12-10 Poor. Live Spots toonde in een kwartier 443 spots op 17 m en 172 op 12 m uit mijn eigen locatorvak. Die banden waren op dat moment dus duidelijk open vanuit België, beter dan de wereldwijde voorspelling. En 80 m met 0 spots 's middags is precies wat je verwacht: overdag slokt de D-laag die band op. **Spreken voorspelling en meting elkaar tegen, geloof dan de meting.** Het is de methode met vijf controles uit [12.0](#hc-12-0) in de praktijk.
</div>

**On The Air (vak 1).** Elke regel: frequentie in kHz (gekleurd per band), de roepnaam van de activator, de referentie (bijvoorbeeld ON-01464 voor een Belgisch POTA-park, GB-3388 voor een Brits; WWFF-referenties zien er anders uit, zoals ONFF-0001) en een korte regiocode. Op mijn scherm activeerde ON3EM het Belgische park ON-01464 op 7197 kHz: 40 m, perfect om vanuit huis te jagen.

**DX Cluster (links).** Frequentie (gekleurd per band), roepnaam en ouderdom van de spot. De servernaam in het groen betekent verbonden. **CLR** maakt de lijst leeg, **FLT** betekent dat er een filter actief is, en het kleine getal met een pijltje zegt hoeveel spots er nog boven of onder staan. Een kleine letter na een roepnaam duidt op een bijzondere activiteit, bijvoorbeeld **P** voor een parkactivatie. Onderaan is een regel zoals `WCY K1 A9 SFI119 R58` een ruimteweerbericht dat de cluster zelf stuurt: K-index 1, A-index 9, zonneflux 119, zonnevlekkengetal 58. Het verschilt wat van de SSN in het zijvak omdat het van een andere bron en een ander moment komt.

**De kaart.** Lijnen lopen van Europa naar Australië (VK), Japan (JA) en Noord-Amerika: dat zijn de paden die de voorbije minuten werkten. Beweeg de muis over een lijn of een label: linksboven op de kaart toont een tabelletje wie, welke mode, welke frequentie, hoe ver en in welke richting.

#### Stap voor stap instellen

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: vak 1, On The Air met alleen WWFF en POTA</p>
1. Klik linksboven in het eerste datavak, open de groep **DX & Contest**, vink **ONTA** aan, klik op **Ok**.
2. Klik onder de titel "On The Air" op **All ▾**.
3. Vink alleen **WWFF** aan (en **POTA** als je ook parken jaagt).
4. Zet de maximale ouderdom op ongeveer **30 minuten**, zodat oude spots verdwijnen.
5. Klik op **Ok**.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: vak 2, Live Spots van je eigen locatorvak</p>
1. Klik linksboven in het tweede datavak, groep **DX & Contest**, vink **Live Spots** aan, klik op **Ok**.
2. Klik in het **midden** van het vak om zijn eigen menu te openen.
3. Kies **PSK** (PSKReporter) en spots van je **locatorvak**, niet van je roepnaam. Dan zie je wat open is vanuit je buurt, ook als je zelf niet uitzendt.
4. Zet de ouderdom op **5 of 15 minuten**. 5 geeft een scherper beeld van "nu" en minder lijnen op de kaart.
5. Kies welke banden op de kaart getekend worden. Minder banden, rustigere kaart.
6. Klik op **Ok**.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: vak 3, HF Bands en VOACAP om beurten</p>
1. Klik linksboven in het derde datavak, groep **DX & Contest**, vink zowel **HF Bands** als **VOACAP** aan, klik op **Ok**. Het vak wisselt nu tussen beide.
2. Wacht tot VOACAP getoond wordt. Onderaan staat iets als `100W,CW,TOA>3,SP`. Dat zijn de aannames: 100 W in CW.
3. Klik op **100W** en kies je echte vermogen, bij mij **25W**.
4. Klik op **CW** en kies **SSB** (of de mode die je het meest gebruikt).
5. Klik een doel aan op de kaart, bijvoorbeeld de oostkust van de VS. VOACAP rekent nu naar die plaats.
</div>

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Opgelet: VOACAP start op 100 W</p>
De standaardaanname is 100 W in CW. Met 25 W in SSB zijn de echte kansen veel kleiner, dus de groene vakjes zijn te optimistisch tot je het aanpast. Het is het eerste wat ik op eender welke klok zou veranderen.
</div>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: de DX Cluster filteren op je eigen banden</p>
1. Klik op de servernaam in het clustervak (bij mij `dxspider.co.uk:7300`). Het venster van de watch list opent.
2. Klik **in** het lege tekstveld, zodat er een cursor verschijnt.
3. Typ je banden, bijvoorbeeld `40-10M` (40 tot en met 10 m). Meer voorbeelden in [17.1](#hc-17).
4. Kies **Only**: toon alleen wat bij de lijst past.
5. Kijk of er geen rode **Err** naast het veld staat. Staat die er, dan klopt de schrijfwijze niet: wis het veld en probeer `40M` om te testen.
6. Klik op **Ok**. In het clustervak verschijnt nu **FLT**: de filter is actief.
</div>

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Only met een leeg veld werkt niet</p>
"Only" zonder iets in te typen betekent "toon alleen... niets". Je krijgt een lege lijst of een fout. Typ altijd iets, of zet de lijst op Off om weer alle spots te zien.
</div>

<div class="dm-box dm-steps" id="hc-cluster-eu" markdown="1">
<p class="dm-box-label">Stappenplan: alleen spots die in Europa gehoord zijn</p>
De watch list filtert op banden en roepnamen, niet op wie de spot maakte. Een spot van een station in Brazilië dat een Japans station hoort, zegt weinig over wat jij in België kan horen. Daarom vraag ik de clusterserver zelf om alleen spots te sturen die door stations in Europa gemaakt zijn. Het gespotte station mag overal ter wereld zitten; alleen de spotter moet in Europa zitten.

1. Open de setup: kies in het hangslotmenu **Restart HamClock** en tik binnen 10 seconden op het scherm, of klik op het hangslotje en kies **Setup** als je versie die optie toont.
2. Ga naar **pagina 2** met het pijltje rechtsonder.
3. Bij **Cluster Commands** zie je enkele lege regels, elk met een oranje **Off** ervoor.
4. Klik in de **eerste regel** en typ: `clear/spots all`. Dat wist een eventuele oude filter op de server, zodat je proper begint.
5. Klik op de oranje **Off** voor die regel, zodat er **On** staat.
6. Klik in de **tweede regel** en typ: `accept/spots by_zone 14,15,16,20`. Dat betekent: aanvaard alleen spots die gemaakt zijn door stations in CQ-zones 14, 15, 16 en 20.
7. Klik op de oranje **Off** voor de tweede regel, zodat ook daar **On** staat.
8. Klik op **Done**. HamClock herstart en logt opnieuw in op de cluster; de twee commando's worden bij elke login verstuurd.
9. Controleer: de naam van de clusterserver is weer groen en er komen spots binnen. Het kan een minuut duren voor de lijst zich vult.

| CQ-zone | Omvat, ruwweg |
|---|---|
| 14 | West-Europa: België, Nederland, Frankrijk, het Verenigd Koninkrijk, Spanje, Portugal, Zwitserland |
| 15 | Centraal-Europa: Duitsland, Italië, Oostenrijk, Polen, Tsjechië, Scandinavië |
| 16 | Oost-Europa: Oekraïne, Wit-Rusland, Europees Rusland |
| 20 | Zuidoost-Europa: de Balkan, Griekenland, Turkije, Cyprus |

Wil je het strenger? Gebruik alleen `14,15`. Wil je weer alle spots? Zet beide regels op **Off** (of vervang regel 2 door `clear/spots all`) en klik op Done.
</div>

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Opgelet: typ de commando's exact over</p>
HamClock controleert deze commando's niet. Een tikfout gaat zo naar de server, en dan wordt er niets gefilterd (of krijg je helemaal geen spots). Het zijn DXSpider-commando's; ze werken op `dxspider.co.uk`. Een ander type cluster gebruikt misschien andere commando's. De watch list (banden) en deze cluster commands (spotters) werken samen: eerst stuurt de server alleen Europese spots, daarna toont HamClock alleen jouw banden.
</div>

<figure class="dm-fig"><img src="/assets/images/hamclock/hc-real-filtered.jpg" alt="Mijn HamClock na het filteren: de DX Cluster met FLT en alleen spots tussen 40 en 10 m, On The Air met ON3EM op ON-01464, Live Spots, HF Bands en de ruimteweerkolom" loading="lazy"><figcaption>Na het filteren: FLT in het clustervak, alleen mijn banden in de lijst. In On The Air activeert ON3EM het Belgische POTA-park ON-01464 op 40 m.</figcaption></figure>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: een rustigere kaart met minder lijnen</p>
De meeste lijnen komen van Live Spots: honderden FT8-meldingen in 15 minuten, elk een lijn.

1. Teken in het menu van Live Spots (klik in het midden van het vak) minder banden op de kaart en verkort de ouderdom tot 5 minuten.
2. Biedt je versie het aan, toon dan per band alleen de verste spot in plaats van allemaal.
3. Open het kaartmenu (klik op de naam van de stijl linksboven op de kaart, bijvoorbeeld **Terrain**) en zet **Night** aan: de grey line wordt zichtbaar.
4. Zet op setup-pagina 5 **Spot labels** op **Prefix** en **Min label dist** op **1000** km, zodat de labels zich niet opstapelen boven Europa.
</div>

#### Een valkuil waar ik in trapte: de grijze kaart

<figure class="dm-fig"><img src="/assets/images/hamclock/hc-real-rel-map.jpg" alt="HamClock met de kaart in grijstinten en onderaan een schaal % Reliability van 20 tot 100; de kaartknop toont 80m/REL" loading="lazy"><figcaption>Plots een grijze kaart met "% Reliability" onderaan en de knop "80m/REL". Ik had op de 80 m-rij in het VOACAP-vak geklikt.</figcaption></figure>

Klik je op de linkerhelft van een bandrij in het VOACAP-vak, dan verandert de kaart in een **betrouwbaarheidskaart** voor die band: voor elke plaats op aarde de kans dat een verbinding vanaf jouw station nu op die band lukt. Op 80 m 's middags is die kans bijna overal klein, dus de kaart is grotendeels grijs. Nuttig, als je weet wat het is. Om je gewone kaart terug te krijgen, klik je op de knop linksboven op de kaart (**80m/REL**) en kies je **Terrain**, of klik je nog eens op dezelfde VOACAP-rij.

#### Bewaren en vergrendelen

1. Klik op het hangslotje, kies **Configurations**, typ een naam zoals **dagelijks** en bewaar.
2. Maak varianten als je ze nodig hebt, bijvoorbeeld **contest** met het vak Contests in plaats van On The Air, en bewaar die ook.
3. Klik op het hangslotje en kies **Lock screen**, zodat een verdwaalde klik niets verandert.

### 11.1 Twee gewoontes die je problemen besparen

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Opgelet</p>
1. **Sluit het toestel af met Shutdown computer** in het hangslotmenu. Trek nooit zomaar de stekker uit; de geheugenkaart of schijf kan beschadigd raken.
2. **Kies nooit Exit HamClock terwijl je via de browser verbonden bent.** De webversie verdwijnt en je kan het programma niet op afstand opnieuw starten.
</div>

### 11.2 Een DX kiezen

| Manier | Hoe |
|---|---|
| Op de kaart | Klik ergens op de kaart |
| Uit een lijst | Klik op een regel in DX Cluster, ONTA, DXPeditions of een andere lijst |
| Een stad | Zet Cities aan en klik op een stad |
| Exact | Klik op breedte, lengte of locator in het DX-vak en typ de waarde |

Na het kiezen passen het DX-vak (lokale tijd, afstand, richting), VOACAP, de EME-planner en de grey line planner zich allemaal aan.

<h3 id="hc-11-3">11.3 Een andere indeling voor een andere gelegenheid</h3>

De klok onthoudt je instellingen. Om te wisselen tussen, zeg, een dagelijkse indeling en een contestindeling:

1. Stel de dagelijkse indeling in. Hangslotmenu, **Configurations**, bewaar als "dagelijks".
2. Stel de contestindeling in (Contests, DX Cluster, CQ-zones op de kaart). Bewaar als "contest".
3. Wissel voortaan via het hangslotmenu, Configurations.

<h3 id="hc-11-4">11.4 UTC, lokale tijd en zomertijd</h3>

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Achtergrond</p>
Radioamateurs gebruiken wereldwijd **UTC** (gecoördineerde wereldtijd) in hun logboek, zodat iedereen dezelfde tijd noteert. In België is het in de winter UTC+1 en in de zomer UTC+2. De grote klok toont altijd UTC. **Verschuif die klok nooit** om je lokale tijd juist te krijgen.
</div>

| Wat je wilt | Hoe |
|---|---|
| Even je lokale tijd zien | Klik op de UTC-knop; die wordt blauw met LCL. Klik nog eens: terug naar UTC |
| De lokale tijd in het DE-vak klopt niet | Klik op de tijdzone in het DE-vak (bijvoorbeeld UTC+1) en pas het verschil aan |
| Zien hoe het er op een ander moment uitziet (grey line, satelliet, VOACAP) | Klik op de cijfers van de grote klok en zet de tijd vooruit of achteruit |
| Terug naar de echte tijd | De UTC-knop knippert rood met OFF: klik erop |

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Opgelet bij de overgang naar zomer- of wintertijd</p>
In zijn oorspronkelijke handleiding schreef Elwood dat HamClock niet zelf overschakelt naar zomertijd. Ik kon niet bevestigen of dat veranderde in 4.33 of 4.34. Kijk dus eind maart en eind oktober of de lokale tijd in het DE-vak nog klopt, en pas de tijdzone aan als dat nodig is. UTC zelf verandert nooit.
</div>

<h3 id="hc-11-5">11.5 Stopwatch, aftellen, alarm en Big Clock</h3>

Klik op het stopwatchicoon onder de seconden.

| Functie | Wat | In de praktijk |
|---|---|---|
| Stopwatch | Lopen, Stop, Lap en Reset | Om een QSO of een test te timen |
| Countdown | Telt af vanaf een ingestelde tijd; klik net boven of onder een cijfer om het te wijzigen | Een herinnering om de 10 minuten om je roepnaam te geven, of voor een vaste beurt in een net |
| Alarm | Dagelijks of eenmalig, in UTC of lokale tijd; het alarmicoon wordt groen als het ingesteld is | Voor de start van een contest, een sked of een satellietovergang |
| Big Clock | Een groot klokscherm, analoog of digitaal, met datum, weer of ruimteweer als je wilt | Als je de klok als wandklok wilt, of op een velddag |

Gaat het alarm af, dan zie je dat op het hoofdscherm; klik om het te stoppen. Na 60 seconden stopt het vanzelf.

<h3 id="hc-11-6">11.6 Je klok bekijken en bedienen vanaf een andere computer</h3>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: de klok openen in je browser</p>
1. Zoek het IP-adres van je klok. Het verschijnt in de info bar onder je roepnaam (L-IP, wacht tot de regel wisselt), of in de lijst van verbonden toestellen van je router (open de webpagina van je router, meestal `http://192.168.1.1`, en zoek een lijst met toestellen).
2. Typ in de browser van een computer in hetzelfde netwerk `http://192.168.x.x:8081/live.html` met het IP-adres van je klok.
3. Je ziet het volledige scherm en kan alles bedienen, de setup inbegrepen.
4. Werkt het IP-adres niet, probeer dan de naam van het toestel: `http://naam-van-je-klok:8081/live.html`.
</div>

| Doel | Adres |
|---|---|
| Bedienen | `http://IP:8081/live.html` |
| Alleen kijken | `http://IP:8082/live.html` |
| Tekstversie op je gsm | `http://IP:8080/dashboard.html` |

Van buiten je huis kijken vraagt port forwarding in je router. Gebruik daarvoor liefst poort 8082 (alleen kijken), zodat niemand anders je klok kan bedienen. Let op: de site hamclock.com vermeldt poort 8080 voor live.html; de officiële handleiding zegt 8081 (8080 is voor de REST-commando's en het dashboard). Bij mijn soort installatie is 8081 de juiste.

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: je klok een vast adres geven</p>
Je router deelt de adressen uit. Na een herstart van de router kan de klok een ander adres krijgen, en dan werkt je bladwijzer niet meer. Om dat te voorkomen:

1. Open de webpagina van je router in een browser (het GW-adres van het opstartscherm, bijvoorbeeld `http://192.168.128.1`, of het adres op de sticker van de router) en log in.
2. Zoek een lijst met verbonden toestellen, vaak onder **Netwerk**, **LAN** of **DHCP**.
3. Zoek de klok: het toestel met het lokale IP dat op het opstartscherm staat.
4. Kies een optie zoals **DHCP-reservering**, **Static lease** of **Altijd dit IP-adres gebruiken**, en bewaar.
5. Voortaan krijgt de klok altijd hetzelfde adres. Maak op je laptop een bladwijzer van `http://dat-adres:8081/live.html`.

De namen verschillen per routermerk; zoek bij twijfel op "DHCP reservering" plus de naam van je router.
</div>

Voor volledige controle over het toestel zelf (ook als HamClock niet draait) gebruik je software voor bureaublad op afstand. De officiële handleiding vermeldt VNC en NoMachine.

### 11.7 Bijwerken

| Situatie | Wat te doen |
|---|---|
| Het versienummer is rood | Klik erop en bevestig; de klok haalt de nieuwe versie bij zijn backend en herstart |
| Je wilt het automatisch | Setup-pagina 5: Auto upgrade op een tijdstip |
| Je wilt weten wat er nieuw is | Klik op het versienummer als het niet rood is |

### 11.8 Afsluiten en herstarten

| Wat je wilt | Keuze in het hangslotmenu |
|---|---|
| Naar de setup gaan | Restart HamClock en snel klikken |
| De klok doet vreemd | Restart HamClock |
| Het hele toestel herstarten | Reboot computer |
| Uitzetten | Shutdown computer, pas daarna de stroom weghalen |
| Naar het bureaublad gaan (om iets te installeren) | Exit HamClock, alleen op het toestel zelf |

<h3 id="hc-11-9">11.9 Een dagelijkse routine met HamClock</h3>

Je hoeft de klok niet te bestuderen. Een blik op het juiste moment volstaat.

| Moment | Kijk naar | Wat je beslist |
|---|---|---|
| 's Morgens, als je langs de shack loopt (10 seconden) | Kp, SFI, DRAP in het zijvak | Rustige dag of gestoorde dag? |
| Voor je de radio aanzet (2 minuten) | Live Spots, HF Bands, VOACAP, DX Cluster | Welke band je eerst probeert ([12.0](#hc-12-0)) |
| Tijdens het werken | DX Cluster, de kaart, het DX-vak | Klik op een spot: de klok geeft je richting, afstand en de lokale tijd daar |
| 's Middags, vanop het werk | `http://IP:8082/live.html` op je laptop of gsm | Zit er iets zeldzaams in de lucht? |
| Late namiddag en avond | Kaart met Night aan | 40 en 80 m langs de grey line ([12.3](#hc-12-3)) |
| Vrijdagavond | Vak Contests | Welke contest vult dit weekend de banden, aan welke doe je mee |
| Als je gaat activeren | On The Air, Live Spots | Wie is er nog actief, welke band draagt vanuit België |

<h3 id="hc-11-10">11.10 Tips en trucs</h3>

**Lezen**
- **Eerst met de muis erover, dan klikken.** Beweeg de muis over een spot, een lijn of een label: het tabelletje linksboven op de kaart zegt je wie, welke mode, welke frequentie, hoe ver en in welke richting.
- **Geloof de meting.** Live Spots en de cluster tonen wat er gebeurt. HF Bands en VOACAP zijn voorspellingen.
- **Digitaal open is niet SSB open.** Veel FT8-spots betekenen dat het pad open is, maar FT8 werkt met veel zwakkere signalen. Met 25 W in SSB is het een richting, geen belofte.
- **Valt een band overdag plots stil?** Kijk naar X-Ray en DRAP voor je je antenne de schuld geeft ([12.8](#hc-12-8)).

**Instellen**
- **Eerste aanpassing in VOACAP:** je echte vermogen en je mode. De standaard 100 W CW laat alles te mooi lijken.
- **Bewaar voor je experimenteert:** hangslotje, Configurations. Eén klik brengt je indeling terug.
- **Twee indelingen volstaan voor de meeste mensen:** dagelijks en contest.
- **Alt+F11** verlaat het volledig scherm als je aan het kastje zelf zit (Fn+Alt+F9 op mini-toetsenborden), zoals het venster HamClock Setup zegt.

**Netwerk en gebruik op afstand**
- **Geef de klok een vast adres in je router.** Dan werkt `http://192.168.x.x:8081/live.html` altijd ([11.6](#hc-11-6)).
- **Maak een bladwijzer van poort 8082** op een tablet of tweede scherm: een kopie om alleen te kijken, die niemand per ongeluk kan veranderen.
- **Nooit Exit HamClock vanuit de browser.** Alleen op het kastje zelf.
- **Toon je publieke IP niet.** Setup-pagina 5, Show public IP: No. Maak het ook onleesbaar, net als het MAC-adres en het serienummer op het opstartscherm, voor je een foto deelt.

**Hardware**
- **Laat de Wi-Fi-stick met rust.** Op mijn kastje komt de Wi-Fi van een kleine USB-stick; toen die losgekomen was, verdween het hele Wi-Fi-deel van het netwerkmenu.
- **Een netwerkkabel is de rustige keuze.** Heeft je kastje een netwerkpoort en staat je router dichtbij, gebruik hem dan.
- **Sluit netjes af.** Hangslotje, Shutdown computer, wachten tot het scherm zwart is, dan de stroom weghalen.
- **Hou de info bar in het oog.** Ze wisselt tussen uptime, schijfgebruik en CPU-temperatuur. Mijn kastje zit op 22 % schijf en rond 58 °C: prima.

**Onderhoud**
- **De rode envelop** naast het versienummer is een bericht van het backend-team. Klik erop om het te lezen.
- **Updates komen vanzelf.** Zie je "Performing remote update", laat het dan afwerken.
- **Twee keer per jaar**, bij de overgang naar zomer- en wintertijd, controleer je de lokale tijd in het DE-vak ([11.4](#hc-11-4)).

<h2 id="hc-12">12. Hoe gebruik je het in de praktijk</h2>

Acht situaties uit het echte leven, telkens met de vakken die je nodig hebt en de stappen.

| Situatie | Vakken en kaart | Hoofdstuk |
|---|---|---|
| Is een band open, en wanneer roep ik? | Alles hieronder, in vijf controles | [Overzicht](#hc-12-0) |
| Welke band probeer ik vanavond? | HF Bands, zijvak, Live Spots | [12.1](#hc-12-1) |
| Kan ik vandaag een bepaald land werken? | VOACAP, MUF-RT, DX Cluster | [12.2](#hc-12-2) |
| DX op de lage banden via de grey line | Night, grey line planner in SDO | [12.3](#hc-12-3) |
| Een zeldzaam station jagen | DX Cluster met watch list, DXPeditions | [12.4](#hc-12-4) |
| Een contestweekend | Contests, alarm, CQ/ITU-zones | [12.5](#hc-12-5) |
| Het ISS of een satelliet werken | Satelliet in het DX-vak | [12.6](#hc-12-6) |
| Een EME-venster plannen | Moon, EME-planner | [12.7](#hc-12-7) |
| De banden vallen plots stil | X-Ray, DRAP, NOAA SpcWx | [12.8](#hc-12-8) |

<h3 id="hc-12-0">Voor de scenario's: is een band open, en wanneer roep je?</h3>

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Het korte antwoord</p>
Een HamClock geeft je twee soorten informatie: **voorspellingen** (HF Bands, VOACAP, MUF-kaarten) en **metingen** (Live Spots, DX Cluster). Een band is echt open als beide hetzelfde zeggen. Een groene voorspelling zonder spots betekent "misschien"; spots uit je buurt betekenen "ja, nu".
</div>

#### Wat zoek je?

| Vraag | Waar kijken | Hoe een goed teken eruitziet |
|---|---|---|
| Welke banden zijn nu algemeen goed? | Vak HF Bands ([7.4](#hc-7-4)) | **Good** (groen) in de kolom met de zon overdag, in de kolom met de maan 's nachts |
| Is de band open vanuit **mijn** buurt, nu? | Vak Live Spots met je locatorvak ([7.4](#hc-7-4)) | Veel lange lijnen in de kleur van die band, vertrekkend bij jou in de buurt |
| Is de band open **naar een bepaald land**? | Vak VOACAP nadat je het land op de kaart aanklikte ([7.4](#hc-7-4)) | De rij van je band wordt groen in de komende uren |
| Kan een signaal op die band langs het pad weerkaatst worden? | Kaartstijl **MUF-RT** ([7.11](#hc-7-11)) | De MUF langs je pad ligt boven de bandfrequentie (bijvoorbeeld boven 14 MHz voor 20 m) |
| Is er iemand van daar actief? | Vak DX Cluster ([7.4](#hc-7-4)) | Stations uit die regio de voorbije 15 minuten gespot op jouw band |
| Verpest het ruimteweer het? | Zijvak: Kp en X-Ray ([hoofdstuk 8](#hc-8)) | Kp 0 tot 3, geen M- of X-vlam de voorbije uren |

#### De methode met vijf controles

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: in twee minuten beslissen welke band je probeert</p>
1. **Eerst het ruimteweer.** Kijk naar Kp in het zijvak. Bij 5 of hoger zijn paden over de pool (naar Japan, Alaska, de westkust van de VS) slecht: kies dan een richting naar het zuiden of westen. Een recente M- of X-vlam in het vak X-Ray? Dan kunnen de banden aan de dagkant een uur dood zijn; probeer later opnieuw.
2. **Het algemene beeld.** Kijk naar het vak HF Bands. Noteer welke bandgroepen nu op **Good** staan (kolom met de zon overdag, met de maan 's nachts).
3. **De controle in de werkelijkheid.** Kijk naar Live Spots, ingesteld op je locatorvak. Welke bandkleur heeft de meeste en langste lijnen? Die band is op dit moment open vanuit België, in de richting van de lijnen.
4. **Naar je doel.** Klik op de kaart op de plaats die je wilt bereiken. Kijk in het VOACAP-vak naar de rij van de band die je koos: nu groen, of groen binnen een uur? Zet onderaan in het vak het vermogen en de mode op wat je echt gebruikt (bijvoorbeeld 25W SSB), zodat de kleuren realistisch zijn.
5. **Wie zit er?** Kijk naar de DX Cluster. Stations uit je doelregio die op die band gespot worden, bevestigen het. Klik op een spot: die wordt je DX en het DX-vak toont de richting voor je antenne.
</div>

Een uitgewerkt voorbeeld met een echt scherm, waar de meting duidelijk won van de voorspelling, staat in [Mijn dagelijkse dashboard](#hc-11-0) en in het artikel [Je HamClock lezen](/nl/hamclock-scherm-lezen/#rd-11).

Wijzen stap 2 tot 5 allemaal naar dezelfde band, zet de radio dan op die band en **luister eerst**. Hoor je de stations uit de spots, dan is de band ook voor jou open. Hoor je niets, dan is misschien je antenne of de lokale ruis de beperking, en niet de band.

#### Vuistregels volgens het uur van de dag

| Moment (Belgische tijd) | Meestal het best | Waarom |
|---|---|---|
| Overdag | 20, 17, 15, 12 en 10 m | De zon laadt de F-laag op; de D-laag absorbeert de lage banden |
| Rond zonsopgang en zonsondergang | 40 en 80 m, langs de grey line | De D-laag is zwak, de F-laag werkt nog |
| 's Nachts | 80 en 40 m, soms 30 en 20 m | De D-laag is weg; de hoge banden gaan dicht |
| Hoge zonneflux (SFI boven ongeveer 150) | 15, 12 en 10 m blijven langer open | Meer lading in de F-laag, hogere MUF |
| Lage zonneflux (SFI onder ongeveer 90) | 40, 30 en 20 m | De hoge banden blijven vaak dicht |

Dit zijn neigingen, geen wetten. De gemeten spots winnen altijd van een vuistregel.

#### De grey line in de praktijk

De **grey line** is de grens tussen dag en nacht op de kaart: de schemerzone die de hele dag rond de aarde schuift. Langs die lijn is de D-laag, die overdag lage frequenties absorbeert, zwak, terwijl de F-laag nog weerkaatst. Daarom kunnen signalen op 80 en 40 m bij valavond en dageraad verrassend ver reiken, vooral naar andere plaatsen die ook in de schemering zitten.

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: de grey line gebruiken</p>
1. Open het kaartmenu (klik op de naam van de stijl linksboven op de kaart) en zet **Night** aan. Klik op **Ok**. De rand van het donkere deel is de grey line.
2. Lees in het DE-vak je tijd van zonsopgang (**R**) en zonsondergang (**S**). Je beste venster loopt ruwweg van een halfuur voor tot een halfuur na dat moment.
3. Kijk langs de grey line op de kaart: welke regio's liggen er tegelijk met jou op? Dat zijn je beste doelen. De hoek van de lijn verandert met de seizoenen, dus ook de regio's erop: kijk telkens op de kaart in plaats van een vaste lijst te onthouden.
4. Voor een bepaald station: klik erop op de kaart, klik dan in het midden van het SDO-vak en kies de **grey line planner**. Die toont de momenten waarop jij en je DX allebei in de schemering zitten.
5. Ga in dat venster naar 40 of 80 m en luister naar die regio's. Kijk in de DX Cluster naar spots van daar.
</div>

#### Wanneer is het beste moment om te roepen?

- **Als je doel open is, niet alleen jij.** VOACAP en de grey line planner zeggen je wanneer het pad aan beide kanten werkt.
- **Als het station dat je hoort CQ roept of luistert.** Spots in de cluster zeggen je waar je moet kijken; je oren zeggen je of het jouw beurt is.
- **Als de band niet vol zit met een contest**, tenzij je wilt meedoen. Het vak Contests zegt je wat er dit weekend loopt.
- **Liever vroeg in een opening dan op het einde.** Een band die net opengaat (lijnen op Live Spots die langer worden) geeft je meer tijd dan een die dichtgaat.

De scenario's hieronder brengen dit allemaal in de praktijk.

<h3 id="hc-12-1">12.1 "Welke band probeer ik vanavond?"</h3>

1. Kijk naar HF Bands, kolom met de maan. Staat 80-40 of 30-20 op Good? Dan zijn de lage of middelste banden een goede keuze.
2. Kijk naar het zijvak. Kp 4 of hoger? Dan zijn de noordelijke paden vanavond slecht; kijk liever naar het zuiden.
3. Zet Live Spots op je locatorvak ([7.4](#hc-7-4)). Op welke band zijn er de meeste en langste lijnen vanuit je buurt?
4. Kies die band, zet de radio aan en luister.

<h3 id="hc-12-2">12.2 "Kan ik vandaag de oostkust van de VS werken op 15 m?"</h3>

1. Klik op de oostkust van de VS op de kaart. Die wordt je DX.
2. Kijk in het DX-vak naar de afstand en de richting voor je antenne.
3. Kijk naar VOACAP DE-DX. Zet vermogen en mode op wat je gebruikt. Wordt de rij van 15 m groen in de komende uren?
4. Zet de kaart op **MUF-RT**. Ligt de MUF langs het pad boven 21 MHz?
5. Kijk naar de DX Cluster: worden er Amerikaanse stations gespot op 15 m (21 MHz)?
6. Zijn alle tekens goed, ga dan luisteren op 15 m in het tijdsvenster dat VOACAP toonde.

<h3 id="hc-12-3">12.3 DX op de lage banden via de grey line</h3>

<div class="dm-box dm-why" markdown="1">
<p class="dm-box-label">Achtergrond</p>
In de schemering is de D-laag al (of nog) zwak, terwijl de F-laag nog sterk is. Langs de grey line kunnen signalen op 160, 80 en 40 m daardoor verrassend ver komen. (Met een klasse C-vergunning in België heb je geen 160 m; 80 en 40 m werken hiervoor prima.)
</div>

1. Zet **Night** aan op de kaart. De grey line is de grens tussen licht en donker.
2. Kijk in het DE-vak wanneer de zon bij jou opkomt of ondergaat (R en S).
3. Klik in het midden van het SDO-vak en kies de grey line planner. Die toont wanneer jij en je DX allebei in de schemering zitten.
4. Werk in dat venster op 80 of 40 m, naar de stations die ook langs de grey line liggen.

<h3 id="hc-12-4">12.4 Een zeldzaam station jagen</h3>

1. Zet **DXPeditions** in een vak om te zien welke expedities actief zijn.
2. Klik op de expeditie en kies om ze als DX in te stellen. VOACAP toont de beste band en het beste uur.
3. Zet een watch list op de DX Cluster met het prefix van die expeditie ([hoofdstuk 17](#hc-17)). Dan zie je alleen haar spots.
4. Komt er een spot binnen, klik erop, ga naar de frequentie, luister eerst hoe het station werkt (split? luistert het op een andere frequentie?) en roep pas dan.

<h3 id="hc-12-5">12.5 Een contestweekend</h3>

1. Zet **Contests** in een vak. Klik op de contest die je wilt doen en zet een alarm op de start.
2. Open vanuit hetzelfde menu de webpagina met het reglement: welke uitwisseling, welke banden?
3. Moet je je zone doorgeven, zet het raster dan op **CQ Zones** of **ITU Zones**.
4. Bewaar deze indeling als configuratie "contest" ([11.3](#hc-11-3)).
5. Hou de DX Cluster in het oog voor multipliers.

<h3 id="hc-12-6">12.6 Het ISS of een satelliet werken</h3>

1. Klik op **DX:** in het DX-vak en kies de satelliet, bijvoorbeeld ISS.
2. Het DX-vak toont de volgende overgang: wanneer hij opkomt, hoe lang hij blijft en hoe hoog hij komt.
3. Kies in het cirkelmenu **Show freq/modes** voor de frequenties en de Dopplerverschuiving.
4. Zet een alarm een paar minuten voor de overgang.
5. Richt je antenne naar de azimut van de opkomst en volg het spoor. Hoe hoger de maximale elevatie, hoe langer en makkelijker de verbinding. Een kleine richtantenne (een Yagi in de hand) werkt veel beter dan een verticale antenne op het dak.
6. Voor een verbinding met een vriend via de satelliet: kies **Show planning tool** om te zien wanneer de satelliet voor jullie allebei boven de horizon staat.

<h3 id="hc-12-7">12.7 Een EME-venster plannen</h3>

1. Stel het andere station in als DX.
2. Klik in de onderste helft van het maanvak voor de EME-planner.
3. De groene balken zijn de periodes waarin de maan voor jullie allebei op is. Het volgende venster staat linksboven.
4. Spreek een sked af in dat venster, in UTC.

<h3 id="hc-12-8">12.8 De banden vallen plots stil</h3>

1. Kijk naar **X-Ray**: een piek tot klasse M of X? Dan was het een zonnevlam.
2. Kijk naar **DRAP**: een hoge waarde bevestigt dat de D-laag aan de dagkant veel absorbeert.
3. Kijk naar **NOAA SpcWx**: R op 1 of hoger.
4. Wacht een uur, of probeer een hogere band of een pad over de nachtkant van de aarde.
5. Is het geen zonnevlam maar een hoge Kp met een negatieve Bz, dan is het een geomagnetische storm. Die kan dagen duren; zoek paden naar het zuiden, of probeer aurora op 6 m.

<h2 id="hc-13">13. Een oudere klok overzetten naar een nieuwe server</h2>

<div class="dm-box" markdown="1">
<p class="dm-box-label">Situatie</p>
Een klok die nog naar de oude server van Clear Sky Institute wijst, bevriest of toont oude gegevens. Met de optie **-b** laat je hem naar een nieuwe backend wijzen. Toont je klok al `ohb.hamclock.app` of `hamclock.com` met versie 4.24 of hoger, dan mag je dit hoofdstuk overslaan.
</div>

### 13.1 Eerst kijken

| Vraag | Waar kijken |
|---|---|
| Welke versie? | Rechts in de info bar onder je roepnaam |
| Welke server? | In de info bar (wacht even, de regel wisselt) |
| Welk toestel? | Raspberry Pi, Inovato Quadra of HK1RBOX, een ander Linux-toestel, of een oude ESP-klok uit het QST-artikel |

### 13.2 Het principe: de optie -b

Alle methodes komen op hetzelfde neer: HamClock starten met de optie `-b`, gevolgd door het adres van de nieuwe backend.

```
hamclock -b ohb.hamclock.app:80
```

of

```
hamclock -b hamclock.com:80
```

Vanaf versie 4.24 onthoudt HamClock de backend waarmee je hem startte, en haalt hij daar ook zijn updates. Eén keer starten met `-b` en daarna bijwerken volstaat. De standaardbackend van een nieuwe client is `ohb.hamclock.app:80`.

Vindt de terminal het commando niet, typ dan `which hamclock` om te zien waar het programma staat, en gebruik het volledige pad, bijvoorbeeld `/usr/local/bin/hamclock -b ohb.hamclock.app:80`.

### 13.3 Kies je methode

| Methode | Voor wie | Hoofdstuk |
|---|---|---|
| A. Met de hand | Wie graag weet wat er gebeurt; alle Linux-toestellen | [13.4](#hc-13-4) |
| B. Script van hamclock.com | Wie hamclock.com wil en het snel wil | [13.5](#hc-13-5) |
| C. Scripts van G6NHU | Wie wil kiezen tussen OHB en hamclock.com en het resultaat wil controleren | [13.6](#hc-13-6) |
| D. Quadra en HK1RBOX | Eigenaars van die kastjes | [13.7](#hc-13-7) |

<h3 id="hc-13-4">13.4 Methode A: met de hand</h3>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan</p>
1. Sluit een scherm, muis en toetsenbord aan op het toestel.
2. Sluit HamClock af via het hangslotje: **Exit HamClock**, dan twee keer **OK**. Doe dit op het toestel zelf, niet in de browser.
3. Open een terminal. Op een Raspberry Pi: het icoon met het zwarte scherm in de bovenste balk, of Ctrl+Alt+T op de meeste Linux-bureaubladen.
4. Typ `hamclock -b ohb.hamclock.app:80` en druk op Enter.
5. Laat het opstarten volledig lopen. Biedt de klok een update aan, klik dan op **Yes**. Van een oude versie (bijvoorbeeld 4.21) mag je meteen naar de nieuwste; tussenversies installeren is niet nodig.
6. Controleer linksboven het nieuwe versienummer en de nieuwe server.
7. Herstart het toestel.
</div>

Bij een versie onder 4.24 moet je de optie ook toevoegen overal waar HamClock automatisch start:

| Plaats | Hoe |
|---|---|
| Icoon op het bureaublad | Rechtsklik, Eigenschappen, tabblad Desktop Entry; zet het commando op `/usr/local/bin/hamclock -b ohb.hamclock.app:80` |
| Autostart | Pas in het bestand `~/.config/autostart/hamclock.desktop` de regel `Exec=` op dezelfde manier aan (open het met een teksteditor, bijvoorbeeld `nano ~/.config/autostart/hamclock.desktop`, bewaar met Ctrl+O, Enter, en sluit af met Ctrl+X) |
| Crontab | Via `crontab -e`: `@reboot /usr/local/bin/hamclock -b ohb.hamclock.app:80` |
| systemd | Voeg de optie toe aan de startregel (ExecStart) van de service |

<h3 id="hc-13-5">13.5 Methode B: het script van hamclock.com</h3>

Het script zoekt elke plaats waar HamClock start, laat die naar hamclock.com wijzen en ruimt oude omleidingen op. Je mag het meer dan eens draaien; is er niets te doen, dan verandert het niets.

```
curl -fsSL https://hamclock.com/tools | sudo bash
```

<h3 id="hc-13-6">13.6 Methode C: de scripts van G6NHU (QSO365)</h3>

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan</p>
1. Sluit HamClock af via het hangslotje (**Exit HamClock**, twee keer **OK**).
2. Open een terminal (op een Pi: het terminalicoon in de bovenste balk) of log in via SSH.
3. Installeer de scripts: `curl -fsSL https://hamclock.co.uk/tools | sudo bash`
4. Op Raspberry Pi OS Trixie of Ubuntu 25 en nieuwer (bij twijfel doe je het toch): `sudo fix-hosts`
5. Vraagt het om te herstarten: `sudo reboot now`. Sluit na de herstart HamClock opnieuw af via het hangslotje.
6. Kies je backend met een van de commando's hieronder.
7. Herstart met `sudo reboot now`. Het wisselen leegt ook de cache, zodat de nieuwe backend meteen werkt.
</div>

| Commando | Wat het doet |
|---|---|
| `sudo ohb` | Kiest de OHB-server |
| `sudo hcdc` | Kiest hamclock.com |
| `sudo what` | Toont welke server ingesteld is en wat er nog moet veranderen |
| `sudo csi` | Zet HamClock terug op de oorspronkelijke standaardserver |
| `sudo fix-hosts` | Herstelt het hosts-bestand op Trixie en Ubuntu 25 of nieuwer |

Sinds versie 4.24 raadt G6NHU eigenlijk een eenvoudigere route aan: terug naar de standaard met `sudo csi`, herstarten, en HamClock opnieuw installeren volgens zijn installatiehandleiding. Je instellingen blijven bewaard.

<h3 id="hc-13-7">13.7 Methode D: Inovato Quadra en N0LSR HK1RBOX</h3>

Volgens de handleiding van Udo, N0LSR (pdf op ohb.works):

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan</p>
1. Sluit een scherm, muis en toetsenbord aan.
2. Sluit HamClock af via het hangslotje: **Exit HamClock**, twee keer **OK**.
3. Open het programmamenu (Applications) linksboven, zoek het venster om een programma uit te voeren en typ `hamclock -b ohb.hamclock.app:80`
4. Klik op **Launch**.
5. Laat het opstarten lopen tot het updatescherm verschijnt. Klik op **Yes**.
6. Controleer linksboven de nieuwe versie en server.
7. Herstart.
</div>

Heb je een Quadra4k of HK1RBOX op een 4K-scherm, dan is er een tweede programma voor 4K geïnstalleerd. Werk dat ook bij met de 4K-versie van het commando (zie de pdf van N0LSR). Werk daarna ook je factory reset-kaart bij, zoals in dezelfde pdf beschreven staat.

Alternatieven: een nieuwe fabrieksimage met OHB via [n0lsr.com](https://n0lsr.com), of het conversiescript van hamclock.com (convert-inovato), dat eerst een back-up maakt. Hangt HamClock en reageert er niets meer, dan heb je een factory reset nodig met een Factory Reset-SD-kaart (versie 4.16 of later).

### 13.8 De oude ESP-klokken

De oorspronkelijke bouwkits met een ESP8266 of ESP32 ondersteunen de optie `-b` niet. Ze moeten opnieuw geflasht worden met aangepaste firmware. Volgens hamclock.com is die ondersteuning nog in ontwikkeling.

### 13.9 De hosts-truc opruimen

In de eerste weken van 2026 raadden sommige handleidingen aan om het bestand `/etc/hosts` aan te passen, zodat de klok dacht dat hij nog met de oude server praatte. Ook de UBA vermeldde die methode in februari. Ze is verouderd: ze legt je klok vast op één serveradres en gaat stuk zodra er iets verhuist. Deed je dat ooit, verwijder dan elke regel met `clearskyinstitute` uit `/etc/hosts` (bijvoorbeeld met `sudo nano /etc/hosts`) en gebruik in de plaats de optie `-b`. De scripts van hamclock.com en G6NHU doen dat voor je.

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">13.10 Veiligheid en verwarring</p>
- **hamclock.com** en **hamclock.co.uk** zijn twee verschillende sites met verschillende scripts. Haal ze niet door elkaar.
- Een commando van de vorm `curl ... | sudo bash` voert een script uit met beheerdersrechten zonder dat je het eerst ziet. Wil je zeker zijn: download het script eerst (bijvoorbeeld `curl -fsSL https://hamclock.com/tools -o tools.sh`), lees het (`less tools.sh`), en voer het pas dan uit (`sudo bash tools.sh`).
- Kies één backend en één methode, en volg die handleiding tot het einde.
</div>

<h2 id="hc-14">14. Van nul installeren</h2>

<div class="dm-box" markdown="1">
<p class="dm-box-label">Kort</p>
De makkelijkste doe-het-zelfroute is een Raspberry Pi met een kant-en-klare image. Bouw je liever zelf, laat dan een script het werk doen. Alle platformen hieronder.
</div>

| Platform | Makkelijkste route | Hoofdstuk |
|---|---|---|
| Raspberry Pi 3, 4, 5 | Kant-en-klare image | [14.1](#hc-14-1) |
| Raspberry Pi, zelf bouwen | Script build-hc-rpi | [14.2](#hc-14-2) |
| Linux-pc of oude laptop | Bouwen vanuit de broncode of universeel script | [14.3](#hc-14-3) |
| Windows | .exe van 9M2PJU | [14.4](#hc-14-4) |
| Mac | HamClock Launcher | [14.5](#hc-14-5) |
| Android, Fire | De app | [14.6](#hc-14-6) |

<h3 id="hc-14-1">14.1 Raspberry Pi met een kant-en-klare image</h3>

hamclock.com biedt images aan voor de Raspberry Pi 3, 4 en 5 op 1600×960, ingesteld op hamclock.com. Sommige zijn gemarkeerd als Tested (uitgeprobeerd op echte hardware), andere als Experimental. Het OHB-team verwijst ook naar kant-en-klare Pi-images (Desktop, Web en Framebuffer) via [github.com/openhamclock/hamclock](https://github.com/openhamclock/hamclock).

**Wat je nodig hebt:** een Raspberry Pi, een microSD-kaart van minstens 16 GB van een goed merk, een kaartlezer voor je pc, een voeding, een scherm en internet.

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan</p>
1. Download de image voor jouw Pi-model (een bestand `.img.xz`). Het model staat op het bordje gedrukt, bij de USB-poorten.
2. Installeer Raspberry Pi Imager op je pc (raspberrypi.com/software).
3. **Choose Device:** je Pi-model.
4. **Choose OS:** helemaal onderaan **Use custom**, en selecteer het bestand `.img.xz`. Pak het niet uit.
5. **Choose Storage:** je SD-kaart. Controleer dit twee keer: de kaart wordt gewist.
6. **Write.** Dit duurt 10 tot 15 minuten.
7. Steek de kaart in de Pi, sluit scherm en netwerk aan en zet hem aan. Hij start in HamClock.
8. Vul je roepnaam en locator in. Klaar.
</div>

<h3 id="hc-14-2">14.2 Raspberry Pi: zelf bouwen</h3>

**Wat je nodig hebt:** een Pi 4 of 5 met 2 tot 8 GB geheugen (een Pi 3 of Zero 2 W werkt ook, maar is trager en heeft een kleinere resolutie nodig), een SD-kaart van een goed merk van minstens 16 GB, een voeding, netwerk en een scherm. Goedkope kaarten zijn de belangrijkste oorzaak van "gisteren werkte het nog".

**Stap 1: het besturingssysteem wegschrijven**

1. Start Raspberry Pi Imager en kies je Pi-model.
2. Kies **Raspberry Pi OS (64-bit) with desktop**, versie **Bookworm**. Neem niet de nieuwere Trixie, ook al raadt Imager die aan: Trixie verplaatste dingen waar het automatisch starten van de klassieke HamClock op steunt.
3. Kies je SD-kaart.
4. Open de instellingen (EDIT SETTINGS of het tandwieltje). Onder **General**: een hostnaam (bijvoorbeeld `hamclock`), een gebruikersnaam en wachtwoord, en je Wi-Fi-netwerk als je geen kabel gebruikt. Onder **Services**: zet SSH aan met wachtwoord, zodat je de Pi vanaf je pc kan bedienen zonder scherm.
5. Schrijf de kaart weg, steek ze in de Pi en geef hem bij de eerste start 5 tot 10 minuten.

**Stap 2: verbinden en bijwerken**

Open op een Windows-pc een opdrachtvenster (typ `cmd` in de zoekbalk) en typ:

```
ping hamclock
ssh gebruikersnaam@hamclock
```

Werk de Pi bij en herstart:

```
sudo apt update && sudo apt upgrade -y
sudo reboot
```

Met `sudo raspi-config` vergroot je het bestandssysteem tot de volledige kaart en zet je VNC aan om het bureaublad op afstand over te nemen.

**Stap 3: HamClock bouwen met het script van hamclock.com**

```
curl -OL https://hamclock.com/build-hc-rpi
chmod u+x build-hc-rpi
./build-hc-rpi
```

Typ `y` om te starten. Het script installeert de nodige onderdelen, haalt de broncode op en bouwt het programma.

| Vraag of moment | Wat te doen |
|---|---|
| Het lijkt te hangen bij het installeren van hulppakketten | Wachten; dat is een trage stap |
| Build for web interface only? | `n` als er een scherm aan de Pi hangt; `y` als je hem alleen in de browser bekijkt |
| Resolutie | De grootste die je scherm aankan, meestal 1600×960 |
| Autostart en icoon op het bureaublad (bij sommige scripts) | `y` |

**Stap 4: controleren**

Herstart. De info bar moet een IP-adres en de backendserver tonen, en de vakken moeten verse gegevens tonen. Kijk welke backend ingesteld is; wil je een andere, zie [hoofdstuk 13](#hc-13).

Ga je liever de OHB-route: de officiële handleiding verwijst voor de Raspberry Pi naar de installatiehandleiding van G6NHU (qso365.co.uk). Vanaf versie 4.24 kiest de client standaard OHB.

<h3 id="hc-14-3">14.3 Een gewone Linux-pc of een oude laptop</h3>

Elke computer met Linux kan een HamClock worden; een oude laptop is een uitstekende kandidaat.

```
curl -OL https://hamclock.com/ham/HamClock/ESPHamClock.zip
unzip ESPHamClock.zip
cd ESPHamClock
make help
make hamclock-1600x960
sudo make install
```

De broncode is ook beschikbaar via ohb.hamclock.app (dezelfde commando's, een ander adres) en via [github.com/openhamclock/hamclock](https://github.com/openhamclock/hamclock).

| make-doel | Wat je krijgt |
|---|---|
| hamclock-1600x960 | De gewone versie in een venster op je bureaublad |
| hamclock-web-1600x960 | Alleen een webversie, te bekijken via `http://IP:8081/live.html` |
| hamclock-fb0-1600x960 | Rechtstreeks op het scherm, zonder bureaublad |

Vervang 1600x960 door 800x480, 2400x1440 of 3200x1920 voor een ander formaat. Ontbreekt er iets tijdens het bouwen (bijvoorbeeld unzip of make), installeer het dan met `sudo apt install unzip make` en draai make opnieuw; het gaat verder waar het stopte.

Een universeel installatiescript dat Debian, Ubuntu, Raspberry Pi OS, Arch, Fedora, macOS en FreeBSD herkent, komt van 9M2PJU ([hamclock.hamradio.my](https://hamclock.hamradio.my)). Het gebruikt standaard de OHB-server en vraagt naar de resolutie en het automatisch starten.

<h3 id="hc-14-4">14.4 Windows</h3>

| Route | Moeilijkheid | Hoe |
|---|---|---|
| OpenHamClock in de browser | Heel makkelijk | openhamclock.com ([hoofdstuk 16](#hc-16)) |
| Windows-programma van 9M2PJU | Makkelijk | Download de `.exe` in je resolutie (bijvoorbeeld `mingw-web-1600x960.exe`) bij de releases van 9M2PJU, start ze, en open `http://localhost:8081/live.html` in je browser. Geen WSL, Docker of extra software nodig. |
| Via WSL (Linux binnen Windows) | Moeilijk | Vraagt een recente Windows 10 of Windows 11; installeer Ubuntu in WSL; bouw HamClock erin zoals op Linux |

WSL is niet voor beginners. In de praktijk loopt het vaak mis: een te oude Windows-versie, Ubuntu dat niet mee geïnstalleerd werd, ontbrekende onderdelen, bouwfouten. Zelfs met alle commando's heb je wat Linux-kennis nodig. De officiële handleiding vermeldt voor Windows nog altijd alleen WSL, maar het programma van 9M2PJU is veel eenvoudiger.

<h3 id="hc-14-5">14.5 Mac</h3>

Hubert, KF0VWD, maakte de **HamClock Launcher**: een Mac-programma dat HamClock bevat, start en bewaakt.

- Je kiest er de backend in: Open HamClock Backend (standaard), hamclock.com, of je eigen server.
- Het helpmenu opent de handleiding.
- Nieuwe HamClock-versies komen als een nieuwe versie van de Launcher; HamClock zelf zoekt dan geen updates meer.
- Downloaden: [github.com/huberthickman/HamClockLauncher](https://github.com/huberthickman/HamClockLauncher).

Bouw je liever zelf, installeer dan XQuartz en bouw HamClock zoals op Linux.

<h3 id="hc-14-6">14.6 Android, Fire-tablet en Fire TV</h3>

Sinds versie 4.32 bestaat HamClock ook als app.

| Toestel | Waar vind je de app |
|---|---|
| Android | Google Play Store |
| Fire-tablet | Amazon Appstore, zoek naar HamClock |
| Fire TV of Fire Stick | Appstore voor Fire TV |

Bij de eerste start vul je je roepnaam in; je locator komt van de GPS van het toestel (geef de app toegang tot je locatie). Via het moersleutelicoon rechtsonder kom je in de setup, kan je toegang van andere toestellen toelaten (dan werkt ook `http://IP:8081/live.html`) en kan je de app laten starten als het toestel opstart. Herstarten of uitzetten van het toestel kan niet vanuit de app, en hardwarefuncties zoals radiobediening zijn niet beschikbaar.

hamclock.com verkoopt een Fire TV-app voor 4,99 dollar per maand; dat geld betaalt hun server. Of die apps in de winkel van jouw land beschikbaar zijn, moet je zelf nakijken; voor België kon ik het nog niet bevestigen.

<h2 id="hc-15">15. Probleemoplossing</h2>

<div class="dm-box" markdown="1">
<p class="dm-box-label">Kort</p>
De meeste problemen hebben een van drie oorzaken: de klok praat met de verkeerde server, er is geen internet, of de geheugenkaart is vol of versleten.
</div>

| Wat je ziet | Waarschijnlijke oorzaak | Wat te doen |
|---|---|---|
| Het scherm bevriest, de gegevens worden niet ververst | De klok wijst nog naar de oude server van Clear Sky Institute | Schakel over naar OHB of hamclock.com ([hoofdstuk 13](#hc-13)) |
| Een groot vraagteken naast de klok, of 00:00 op 1 januari 1970 | De klok kent de tijd niet, meestal geen internet | Controleer netwerkkabel, Wi-Fi en router ([9.5](#hc-9-5), [9.8](#hc-9-8)); werkt het internet, zet NTP dan op Built-in op setup-pagina 1 |
| Wi-Fi weg na een herstart, of Wi-Fi ontbreekt in het netwerkmenu | Verbinding niet automatisch, Wi-Fi uitgezet, of de USB-Wi-Fi-stick zit los | Zie [9.8](#hc-9-8) |
| Het bureaublad verschijnt in plaats van de klok | Automatisch starten uitgezet na Exit HamClock | Applications, Hamradio, HamClock, dan Done ([9.5](#hc-9-5)) |
| De klok draait dagenlang en valt dan terug naar het bureaublad | De geheugenkaart zit vol logbestanden | Controleer de vrije ruimte met `df -h`, verwijder oude logs; gebruik een goede SD-kaart |
| De lokale tijd in het DE-vak klopt niet | Zomer- of wintertijd, of verkeerde tijdzone | Pas de tijdzone aan in het DE-vak ([11.4](#hc-11-4)) |
| De UTC-knop knippert rood met OFF | De tijd werd verschoven | Klik op de rode knop |
| Je raakt niet in de setup | De 10 seconden na het opstarten zijn voorbij | Hangslotmenu, Restart HamClock, meteen op het scherm klikken |
| De webversie opent niet | HamClock draait niet, verkeerde poort of verkeerd adres | Kijk of het programma draait; gebruik poort 8081 en /live.html; probeer het IP-adres in plaats van de naam |
| Na Exit HamClock vanuit de browser is de klok weg | Het programma werd afgesloten | Start de klok opnieuw op het toestel zelf |
| Temperatuur in °F, afstand in mijl | Eenheden op Imperial | Setup-pagina 5: Units op Metric |
| Amerika in het midden van de kaart | Lengtegraad van het midden niet ingesteld | Setup-pagina 4: Map center longitude op ongeveer 4 graden oost |
| Zwarte randen rond het beeld | De resolutie is kleiner dan je scherm | Normaal; bouw een andere resolutie als je wilt |
| Kop van de cluster rood, lijst blijft leeg | Verkeerde host, poort of login, of dezelfde login op twee toestellen | Controleer setup-pagina 2; gebruik per toestel een unieke SSID |
| Satellietgegevens zijn oud (TLE Age blijft stijgen) | De backend levert geen verse banen | Controleer de backend; bij aanhoudende problemen verwijder je `~/.hamclock/esats.txt` en herstart je HamClock |
| Het versienummer is rood | Er is een nieuwe versie | Klik erop en bevestig |
| Het scherm gaat 's avonds uit | Aan- en uittijden op setup-pagina 8 | Zet beide tijden gelijk om het aan te houden |
| Een rode envelop | Een bericht van het backend-team | Klik erop en lees het |
| Een vak toont "no data" of blijft leeg | Die bron is tijdelijk niet beschikbaar | Wacht even; bij aanhoudende problemen kijk je naar de status op ohb.works |
| HamClock reageert helemaal niet | Een bevroren programma of een beschadigde kaart | Reboot computer; helpt dat niet, installeer het toestel opnieuw of doe een factory reset |

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan als er iets mis is</p>
1. Kijk naar de info bar: welke versie, welke server?
2. Kijk naar de klok: staat er een vraagteken (geen internet)?
3. Probeer **Restart HamClock** in het hangslotmenu.
4. Helpt dat niet, **Reboot computer**.
5. Zoek het symptoom in de tabel hierboven.
6. Nog altijd niet opgelost? Vraag hulp (hieronder). Vermeld je toestel, je versie, je server en wat je ziet.
</div>

### Waar vind je hulp

| Waar | Waarvoor |
|---|---|
| De leverancier van je toestel (voor het kastje van ON4RF: Filip zelf) | Alles over je eigen toestel |
| groups.io-groep hamclock-support | Vragen over de klassieke HamClock |
| OHB Discord (link op ohb.works) | Vragen over de OHB-server en het programma |
| ohb.works, pagina Status | Of de OHB-server goed draait |
| HamClock FAQ van G6NHU (qso365.co.uk) | Veelgestelde vragen |
| hamclock.com, deel Troubleshooting | Vragen over de server van hamclock.com |
| Je radioclub | Iemand die naast je komt zitten |

<h2 id="hc-16">16. Alternatieven: OpenHamClock en andere</h2>

<div class="dm-box" markdown="1">
<p class="dm-box-label">Kort</p>
Het belangrijkste alternatief is **OpenHamClock**, een nieuw programma dat in de webbrowser draait en dat je zonder iets te installeren kan uitproberen op [openhamclock.com](https://openhamclock.com).
</div>

### 16.1 Wat is OpenHamClock?

OpenHamClock is een volledig nieuw programma van Chris Hetherington, K0CJH, gestart na Elwoods overlijden en aan hem opgedragen. Het is open source (MIT-licentie) en gratis, zonder login, reclame of abonnement. De UBA noemde het in februari 2026 een interessant alternatief.

<div class="dm-box dm-warn" markdown="1">
<p class="dm-box-label">Opgelet: verwarrende namen</p>
"OpenHamClock" (K0CJH, een nieuw programma) is iets anders dan het team "Open HamClock" dat de klassieke HamClock en de OHB-server onderhoudt.
</div>

### 16.2 Wat kan het?

| Onderdeel | Wat |
|---|---|
| Kaart | Drie projecties: Mercator, azimutaal rond je QTH en een 3D-globe; een tiental kaartstijlen; ongeveer 28 lagen (grey line, poollicht, MUF, DRAP, bliksem, satellieten, RBN, WSPR, locatorvakken, CQ- en ITU-zones, vliegtuigen) |
| Spots | Een eigen DX-cluster (RBN, HamQTH, POTA, SOTA, WWFF), PSKReporter, filters per band, mode en zone |
| Activaties | POTA, SOTA, WWFF en WWBOTA |
| Propagatie | Voorspellingen in de browser (ITU-R P.533, vergelijkbaar met VOACAP), MUF-kaart, bandcondities |
| Ruimteweer | SFI, Kp, SSN met geschiedenis, röntgenstraling, NOAA-waarschuwingen, poollicht, zonnebeelden |
| Satellieten | Volgen, banen, footprint, overgangen |
| Radio | Klik op een spot en je radio stemt af, via een Rig Bridge (Yaesu, Kenwood, Icom, Elecraft, FlexRadio, flrig, rigctld en meer) |
| Luisteren | Via de dichtstbijzijnde KiwiSDR, handig zonder eigen station |
| Logboek | In je browser, met ADIF-import en -export en markeringen "worked before" |
| Digitaal | Decodes van WSJT-X en JTDX op de kaart |
| Weergave | Vrij verplaatsbare panelen, een Classic-weergave in de stijl van de originele HamClock, een EmComm-weergave voor noodcommunicatie, vijf thema's, profielen, 16 talen |

### 16.3 Zo probeer je het uit

1. Ga naar [openhamclock.com](https://openhamclock.com).
2. Vul je roepnaam en locator in.
3. Open de instellingen en zet de eenheden op metrisch en de klok op 24 uur. Standaard staan ze op imperial (mijl, Fahrenheit) en 12 uur.
4. Speel met de lagen en panelen. Je instellingen worden in je browser bewaard.

### 16.4 Zelf installeren

| Manier | Hoe | Voor wie |
|---|---|---|
| In de browser | openhamclock.com | Iedereen |
| Kant-en-klaar programma | Download via de releases op [github.com/accius/openhamclock](https://github.com/accius/openhamclock) (Windows, macOS, Linux, Raspberry Pi 64-bit) | Wie het lokaal wil zonder gedoe |
| Raspberry Pi als vast scherm | Het script setup-pi.sh met de optie --kiosk | Voor een scherm in de shack |
| Windows of Linux met een script | setup-windows.ps1 of setup.sh | Gevorderde gebruikers |
| Docker | docker run of docker compose | Gevorderde gebruikers |

Hardware: de server zelf is licht (100 tot 150 MB geheugen), maar de browser die de kaart tekent heeft meer nodig. Een Pi 4 met minstens 2 GB of een Pi 5 geeft een vlot scherm. Een Pi 3B+ werkt beter als server zonder scherm, of met Low Memory Mode aangezet in de instellingen.

<div class="dm-box dm-steps" markdown="1">
<p class="dm-box-label">Stappenplan: OpenHamClock op een Raspberry Pi als vast scherm</p>
Zo deed de Nederlandse amateur achter de blog Oudeheer het op een Pi 3B.

1. Schrijf een nieuwe kaart met Raspberry Pi Imager, met de 64-bitversie van **Trixie**.
2. Open na de eerste start `sudo raspi-config`: zet het uitschakelen van het scherm (screen blanking) uit, zet VNC aan en vergroot het bestandssysteem.
3. Bijwerken: `sudo apt update` en `sudo apt upgrade`.
4. Draai het installatiescript: `curl -fsSL https://raw.githubusercontent.com/accius/openhamclock/main/scripts/setup-pi.sh | bash -s -- --kiosk`
5. Herstart. OpenHamClock start vanzelf op volledig scherm.
6. De kioskmodus verlaten: Alt+F4 sluit de browser; Ctrl+Alt+T opent een terminal.
</div>

Let op: voor de klassieke HamClock raad ik Bookworm aan, voor OpenHamClock werkte Trixie. Het zijn twee verschillende programma's.

### 16.5 Andere projecten

| Project | Wat |
|---|---|
| Hamtab | In de browser, met een thema dat op HamClock lijkt, minder instelbaar |
| HamVision | Nog volop in ontwikkeling |
| HamClock-Next (K4DRW) | Nog een open-source dashboard dat het werk van Elwood wil verderzetten |

### 16.6 HamClock of OpenHamClock?

| | HamClock (klassiek) | OpenHamClock |
|---|---|---|
| Wat | Elwoods programma, onderhouden door de gemeenschap | Een volledig nieuw programma van K0CJH |
| Gegevens via | Een backend (OHB of hamclock.com) | Een eigen server, of openhamclock.com |
| Uitproberen zonder installeren | Nee | Ja, in de browser |
| Toestellen | Pi, Linux, kant-en-klaar kastje, Mac, Windows, Android | Elke browser, Pi in kioskmodus, Windows, Mac, Linux |
| Uitzicht | Vaste, herkenbare indeling | Vrij te schikken, ook een Classic-weergave |
| Radiobediening, logboek | Beperkt, met extra instellingen | Uitgebreid |
| Voor wie | Wie een klok wil die gewoon draait | Wie meer wil: radiobediening, logboek, eigen indeling |

Mijn advies: heb je al een HamClock, laat hem dan gewoon draaien. Begin je van nul en wil je eerst proeven, open dan openhamclock.com op je pc of tablet. Het kost niets en je installeert niets. Niets houdt je tegen om beide te gebruiken: de HamClock aan de muur, OpenHamClock op je laptop.

<h2 id="hc-17">17. Volgende stappen voor wie meer wil</h2>

Beheers je de basis, dan kan je de klok koppelen aan je logboek, je radio en je rotor, en filters gebruiken om alleen te zien wat je zoekt.

### 17.1 Watch lists: alleen zien wat je zoekt

Een filter op de DX Cluster, ONTA en ADIF. Je stelt hem in op setup-pagina 2 of met een klik op de kop van het vak.

| Filter | Voorbeeld | Wat het toont |
|---|---|---|
| Band | 40M | Alleen 40 m |
| Bandbereik | 20-10M | 20 tot en met 10 m |
| Mode op een band | 40CW, 20SSB, 30FT8 | Die mode op die band |
| Frequentiebereik | 14-14.02MHZ | Alleen dat deel van de band |
| Prefix | JA, VK, ZL | Stations met dat prefix |
| Nieuwe landen | NADXCC | Alleen landen die nog niet in je ADIF-log staan |
| Nieuwe prefixen, vakken of banden | NAPREF, NAGRID, NABAND | Hetzelfde voor prefixen, locatorvakken of banden |

Een watch list heeft vier standen: **Off** (bewaard maar zonder effect), **Red** (alles tonen, wat past in het rood), **Only** (alleen tonen wat past) en **Not** (alleen tonen wat niet past). Gebruik ze om een expeditie te jagen, om alleen je eigen banden en modes te zien, of om gericht nieuwe landen voor DXCC te zoeken.

### 17.2 WSJT-X koppelen

Je FT8-verbindingen verschijnen in de clusterlijst van HamClock; klik erop om ze als DX in te stellen.

1. Open in WSJT-X de instellingen (File, Settings), tabblad **Reporting**.
2. Zet de **UDP Server** op het broadcastadres van je netwerk: hetzelfde als je IP-adres, maar met 255 als laatste getal (bijvoorbeeld 192.168.1.255).
3. Noteer de UDP-poort.
4. Zet op setup-pagina 2 in HamClock de koppeling met WSJT-X aan, met dezelfde poort.
5. Werk een FT8-station: het verschijnt in HamClock.

Alleen FT8-berichten met de locator van beide stations werken.

### 17.3 Je logboek op de kaart (ADIF)

1. Exporteer je log als ADIF-bestand (of laat je logprogramma er een bijhouden).
2. Zet het pad naar dat bestand op setup-pagina 3.
3. Zet het ADIF-vak op het scherm. Je laatste verbindingen staan in een lijst en op de kaart; het bestand wordt om de 30 seconden opnieuw gelezen.

### 17.4 Radio- en rotorbediening

| Wat | Hoe | Resultaat |
|---|---|---|
| Radio | Laat rigctld (hamlib) of flrig draaien en vul het adres in op setup-pagina 3 | Klik op een spot en je radio springt naar die frequentie |
| Rotor | Laat rotctld (hamlib) draaien, vul het in op setup-pagina 3, en zet het vak Rotator op het scherm | De rotor draait naar je DX, of volgt een satelliet (met een elevatie-as) |
| PTT | Radio op PTT gezet op setup-pagina 3 | Je roepnaam verandert in ON THE AIR terwijl je uitzendt |

Zorg eerst dat rigctld, rotctld of flrig op zich werken, en koppel pas dan HamClock.

### 17.5 Andere uitbreidingen

| Uitbreiding | Wat |
|---|---|
| HamAlert | Meldingen van je eigen alerts op hamalert.org (setup-pagina 7) |
| APRS | APRS-stations rond je locatie (setup-pagina 3) |
| Meshtastic | Nodes volgen (setup-pagina 4) |
| ADS-B | Je eigen vliegtuigontvanger (PiAware) |
| Hardware op een Raspberry Pi | Een BME280-sensor voor temperatuur, vochtigheid en luchtdruk in de shack; een knop voor het aftellen; een led die oplicht als een satelliet opkomt; een alarm met een zoemer |
| REST-commando's | HamClock op afstand bedienen of uitlezen via poort 8080; `curl http://IP:8080/` geeft de lijst. Bijvoorbeeld een schermafbeelding opvragen, of de DX instellen vanuit een ander programma |
| Opstartopties | Bijvoorbeeld `-b` (backend); de handleiding beschrijft de andere; `hamclock -h` toont de lijst |

De officiële handleiding (118 pagina's) legt dit allemaal in detail uit.

<h2 id="hc-18">18. Woordenlijst</h2>

De termen die je tegenkomt op een HamClock en in deze gids, in alfabetische volgorde.

| Term | Uitleg |
|---|---|
| ADIF | Standaard bestandsformaat voor logboeken |
| ADS-B | Signalen waarmee vliegtuigen hun positie uitzenden |
| A-index | Daggemiddelde van de geomagnetische onrust |
| Afstraalhoek (TOA) | Take-off angle: de hoek waaronder het signaal je antenne verlaat |
| Aurora (poollicht) | Noorderlicht; absorbeert kortegolf, maakt soms VHF-verbindingen mogelijk |
| Azimut | Richting in graden vanaf het noorden (0 = noord, 90 = oost) |
| Backend | De server die gegevens verzamelt en aan alle klokken levert |
| Bz | Richting van het magnetisch veld in de zonnewind; negatief is ongunstig |
| Client | Het programma op je eigen toestel |
| DE | Je eigen station |
| D-laag | Laagste laag van de ionosfeer; absorbeert overdag de lage banden |
| DRAP | D Region Absorption Prediction: waar en hoe sterk de D-laag absorbeert |
| DX | Een verafgelegen station, of de plaats die je als het andere station instelt |
| DX-cluster | Netwerk waarop amateurs melden welke stations ze horen |
| EME | Earth-Moon-Earth: verbindingen via weerkaatsing op de maan |
| Elevatie | Hoogte boven de horizon in graden |
| F-laag | Hoogste laag van de ionosfeer; de belangrijkste spiegel voor DX |
| FT8 | Populaire digitale mode voor zwakke signalen |
| Grey line | De schemerzone tussen dag en nacht, gunstig voor DX op de lage banden |
| Grootcirkel | De kortste weg tussen twee punten over de aardbol |
| Ionosfeer | Geladen lagen hoog in de atmosfeer die radiosignalen weerkaatsen |
| Kiosk | Een programma dat de hele dag op een scherm draait zonder bediend te worden |
| Kp-index | Maat voor geomagnetische onrust, van 0 tot 9 |
| Locator (grid) | Maidenhead-code voor je locatie, bijvoorbeeld JO21 |
| LP / SP | Long path / short path: de lange of korte weg rond de aarde |
| MUF | Maximum Usable Frequency: de hoogste frequentie die nog weerkaatst wordt |
| NCDXF-bakens | Wereldwijd netwerk van bakens die om beurten op vaste frequenties uitzenden |
| NTP | Protocol om de tijd van een computer via het internet in te stellen |
| ONL | Kortegolfluisteraar in België |
| ONTA | On The Air: spots van POTA, SOTA, WWFF, IOTA en andere programma's |
| POTA / SOTA / WWFF | Uitzenden vanuit parken, bergtoppen of natuurgebieden |
| PSKReporter | Website die verzamelt wie welke digitale signalen ontvangt |
| RBN | Reverse Beacon Network: automatische ontvangers die CW- en digitale signalen spotten |
| SDO | Solar Dynamics Observatory, een NASA-satelliet die de zon fotografeert |
| SFI | Solar Flux Index: maat voor de activiteit van de zon |
| SK | Silent key: een overleden radioamateur |
| Spot | Melding dat een station op een bepaalde frequentie gehoord wordt |
| SSH | Een manier om een computer op afstand via tekst te bedienen |
| SSID | Het nummer na je roepnaam bij het inloggen op een cluster, bijvoorbeeld -5 |
| SSN | Sunspot Number, zonnevlekkengetal |
| TLE | Baangegevens van een satelliet; TLE Age is hun ouderdom |
| UTC | Gecoördineerde wereldtijd, de standaardtijd voor radioamateurs |
| VNC | Software om het bureaublad van een andere computer over te nemen |
| VOACAP | Rekenmodel dat voorspelt hoe goed een verbinding op een band zal lukken |
| WSPR | Digitale mode met heel laag vermogen om propagatie te meten |
| Zonnecyclus | De cyclus van ongeveer 11 jaar van weinig naar veel zonnevlekken en terug |

<h2 id="hc-19">19. Bronnen, links en dank</h2>

### Officiële sites

| Wat | Waar |
|---|---|
| Open HamClock Backend: instructies, handleiding, status | [ohb.works](https://ohb.works) |
| HamClock-client: broncode, releases, Pi-images | [github.com/openhamclock/hamclock](https://github.com/openhamclock/hamclock) |
| HamClock-handleiding (pdf, nu 4.33) | Via de pagina met instructies op ohb.works |
| hamclock.com: scripts, images, probleemoplossing | [hamclock.com](https://hamclock.com) |
| OpenHamClock | [openhamclock.com](https://openhamclock.com) en [github.com/accius/openhamclock](https://github.com/accius/openhamclock) |
| Elwoods oorspronkelijke site (archief) | Via de Wayback Machine, link op hamclock.com |

### Handleidingen en ervaringen

| Bron | Over |
|---|---|
| HamClock User's Guide V4.32, Open HamClock Backend Team (Udo Koch, N0LSR), september 2026 | De volledige handleiding van 118 pagina's |
| G6NHU, QSO365 ([qso365.co.uk](https://qso365.co.uk)) | Van backend wisselen, HamClock instellen, FAQ |
| N0LSR (pdf op ohb.works, images op [n0lsr.com](https://n0lsr.com)) | Een Inovato Quadra of HK1RBOX overzetten |
| 9M2PJU ([hamclock.hamradio.my](https://hamclock.hamradio.my)) | Installatiescripts en Windows-versie |
| KF0VWD ([HamClockLauncher op GitHub](https://github.com/huberthickman/HamClockLauncher)) | HamClock Launcher voor Mac |
| Oudeheer Blog | "Hamclock installeren" en "Hamclock Update" (in het Nederlands) |
| Nashua Area Radio Society (N1FD), 2023 | "Fun with the Clear Sky Institute HamClock" |
| [LEAP#836](https://leap-tardate-com.netlify.app/radio/hamclock/ohb) | "Using the Open HamClock Backend" |
| Elwood Downey, HamClock Key 3.01 | De oorspronkelijke korte handleiding |

### Presentaties en video's

| Bron | Over |
|---|---|
| Filip, ON4RF: presentatie en live demo van HamClock | Rondleiding langs het scherm, setup, kant-en-klare toestellen |
| F4MSF (Aventure QSO) | HamClock installeren onder Windows via WSL |
| M0FXB | De eerste weken na het overlijden van WB0OEW |
| George (EI) | HamClock op een Raspberry Pi met een oude tv |

### Nieuws

| Bron | Over |
|---|---|
| UBA, 26 februari 2026 | "Community backend server for HamClock now available" (in het Nederlands en het Frans) |
| Amateur Radio Newsline: [Silent Key: Elwood Downey, WB0OEW](https://www.arnewsline.org/news-text/2026/1/30/silent-key-elwood-downey-wboew-creator-of-hamclock), [An open-source effort to salvage HamClock](https://www.arnewsline.org/news-text/2026/2/5/an-open-source-effort-to-salvage-hamclock), [Time to switch HamClock backend server](https://www.arnewsline.org/news-text/2026/6/11/time-to-switch-hamclock-backend-server) | Het overlijden van WB0OEW, de start van OHB, de overstap voor juni |
| Amateur Radio Daily | De publieke OHB-server |
| QST, oktober 2017 | Het oorspronkelijke artikel van Elwood Downey |

### Dank

Aan Filip, ON4RF, voor de klok, zijn presentatie en zijn hulp. Aan de teams van OHB en hamclock.com, aan G6NHU, N0LSR, KF0VWD, 9M2PJU en K0CJH, die ervoor zorgden dat de klokken blijven tikken. En aan Elwood Downey, WB0OEW (SK), die het allemaal begon.

Meer foto's van mijn eigen klok (het kastje, de aansluitingen, de setup-pagina's en de kaart in verschillende projecties) komen bij dit artikel zodra hij zijn vaste plaats in mijn shack heeft. Vragen of correcties zijn heel welkom via de [contactpagina](/contact/).

73, Kristof ON3VZ

</div>
</div>

<script>
/* HAMCLOCK-NL 2026-12-13: side menu highlight and collapse on small screens (same as the English guide) */
(function () {
  var nav = document.querySelector('.qo-side');
  if (!nav) return;
  var det = nav.querySelector('details');
  if (window.matchMedia('(max-width: 1000px)').matches && det) det.removeAttribute('open');
  var links = nav.querySelectorAll('a[href^="#hc-"]');
  var map = {};
  links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
  var heads = document.querySelectorAll('.qo-main h2[id^="hc-"], .qo-main h3[id^="hc-"]');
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
