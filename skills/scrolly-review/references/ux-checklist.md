# UX-checklist voor scrollytelling

Niet meetbaar zoals performance of a11y. Wel voorspelbaar mis als je deze checks niet doet.

## Scroll-gedrag

- [ ] **Geen scroll-hijack.** De pagina scrollt exact zo snel als de gebruiker scrollt, niet sneller of langzamer. Momentum-scrubbing is een vorm van hijack: gebruik scrubbing sparzaam en alleen bij video/image-sequence.
- [ ] **Sticky-sectie heeft duidelijke trigger-zone.** De sticky begint op een natuurlijk punt (top van sectie) en eindigt op een natuurlijk punt (onder laatste beat). Geen "zweef"-gevoel.
- [ ] **Beats hebben logische scroll-afstand.** 150-300vh per beat. < 100vh voelt jachtig, > 400vh voelt vast.
- [ ] **Overgangen tussen scrolly en longform.** Als je van een scrolly-section naar longform gaat, mag er een leeg-sectie zijn als ademruimte, of je moet de overgang typografisch markeren.

## Mobiel

- [ ] Test op echt device (iOS Safari + Android Chrome). DevTools-emulatie mist address-bar shrink en Safari's sticky-bugs.
- [ ] Sticky-sections op iOS Safari: check dat de address-bar-shrink niet layout breekt.
- [ ] Touch-scroll momentum voelt natuurlijk.
- [ ] Tap-targets ≥ 44×44px. Check op stepper-buttons, close-buttons.
- [ ] Beelden vullen viewport zonder whitespace (object-fit: cover).
- [ ] Portrait én landscape getest.

## Visueel

- [ ] **Tekst over beeld is leesbaar.** Vignet of donkere gradient. Geen "zoek waar de tekst staat".
- [ ] **Focus valt niet weg.** Tekst die verschijnt krijgt korte hold-tijd (minimaal 1s zichtbaar voor volgende wisseling).
- [ ] **Geen flikker bij overgangen.** Cross-fade of z-index layering, geen harde swap die witte frame oplevert.
- [ ] **Loading-state.** Hero-image heeft blur-up placeholder of dominant-color achtergrond, niet witte flash.
- [ ] **Font-loading.** Fallback-font is vergelijkbaar in size (anders CLS).

## Navigatie en oriëntatie

- [ ] **Lezer weet waar in het artikel hij zit.** Chapter-nav of progress-indicator bij stukken langer dan 3 min.
- [ ] **Lezer weet dat een scrolly-section begonnen is.** Typografische markering (chapter-titel, kleine intro) of visuele verandering (vignet fade in).
- [ ] **Lezer weet dat een scrolly-section eindigt.** Uit-fade of terug naar normale tekst-flow.
- [ ] **Browser back-button werkt.** Single-page app tricks die URL manipuleren mogen back-nav niet breken.
- [ ] **Hash-links naar beats werken.** `/story#beat-3` opent op beat 3.

## Feedback

- [ ] **Hover-states bij interactieve elementen** (buttons, links, stepper-controls).
- [ ] **Active/focus-states** visueel onderscheiden van hover.
- [ ] **Disabled-states** duidelijk (stepper: "← Vorige" grijs op eerste stap).
- [ ] **Loading-indicators** bij async content (Mapbox-laadt, afbeelding-laadt bij image-sequence).

## Reading flow

- [ ] **Eerste beat is ook hook.** Lezer moet binnen 5 seconden weten wat voor verhaal dit is en waarom hij zou blijven.
- [ ] **Geen dode stretches.** Elke 2-3 beats moet er *iets* veranderen visueel of narratief.
- [ ] **Slot zet aan tot verder.** Geen abrupte cut-off; een CTA, reflectievraag, of natuurlijk einde.

## Cognitieve belasting

- [ ] **Één dominante animatie per beat.** Niet tekst fade-in + beeld kruising + cijfer-ticker tegelijk.
- [ ] **Niet meer dan 7 beats per scrolly-section.** Meer wordt vermoeiend. Breek op in twee secties met longform ertussen.
- [ ] **Maximaal 2-3 scrolly-patterns per artikel.** Niet elk pattern één keer. Herhalen geeft ritme.

## Context-wissels

- [ ] **Als kaart naar ander continent vliegt:** duidelijk met tekst waarom ("In 2010 verhuisde de productie naar Vietnam").
- [ ] **Als chart van lijn naar bar wisselt:** duidelijk met tekst wat de wisseling betekent.
- [ ] **Als foto van persoon A naar persoon B springt:** duidelijk wie nu in beeld is (label of naam in tekst).

## Smaak-calls

Minder checkbaar, meer *voelen*:

- Is er een duidelijke auteur-stem, of leest het als Wikipedia?
- Voel je de spanning opbouwen? Of is het plat?
- Is het moedig genoeg? (Verhalen zonder risico zijn saai.)
- Is er humor of menselijkheid tussen de feiten?

Deze zijn niet checkbaar maar wel beslissend voor of het werkt.

## Testprocedure (30 minuten)

1. Lees het stuk zelf op desktop, gewoon scrollend. Noteer momenten van verwarring.
2. Lees het stuk op mobiel (echt device). Noteer momenten van frustratie.
3. Laat iemand anders het lezen zonder context. Kijk mee (of Zoom screen-share). Noteer waar ze vertragen, fronsen, stoppen.
4. Zet prefers-reduced-motion aan. Loop het stuk door. Check dat de narratieve waarde behouden blijft.
5. Vat bevindingen samen in een top-5 lijst. Fix alleen die vijf.
