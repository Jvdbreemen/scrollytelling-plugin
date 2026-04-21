# Patterns: wanneer welke kiezen

## Sticky graphic + steps (side-by-side)

**Wanneer**: Tekst verduidelijkt een visualisatie die stabiel blijft. Data-storytelling, kaart-uitleg, chart-walkthrough.

**Hoe**: Linker kolom tekst-steps, rechter kolom sticky graphic. Scrollama fires onStepEnter, graphic updatet staat.

**Voorbeeld**: ProPublica Billionaire Playbook, Pudding Pockets.

**Risico**: Op mobiel valt side-by-side om naar stacked; ontwerp eerst voor mobiel.

## Sticky graphic + steps (overlay)

**Wanneer**: Immersief verhaal, tekst staat boven fullscreen graphic. Portret-verhalen, locatie-verkenning.

**Hoe**: Fullscreen sticky element, tekst-boxes overlayen van onder omhoog.

**Voorbeeld**: NYT snow fall stijl, buriedsignals SvelteKit scrolly.

**Risico**: Contrast tekst-tegen-beeld moet hard genoeg zijn (overlay donker, tekst licht).

## Horizontal scroll (pinned)

**Wanneer**: Tijdlijn, chronologie, transformatie over afstand.

**Hoe**: Pin een sectie, vertaal verticale scroll naar horizontale beweging.

**Voorbeeld**: Apple product launches.

**Risico**: Breekt op mobiel vaak compleet. Plan fallback.

## Image sequence / parallax

**Wanneer**: Visuele transformatie die op frames werkt (product draait, camera beweegt door ruimte).

**Hoe**: Preload 20-60 frames als image sequence, scrub op canvas of <img> swap. GSAP ImageSequenceCanvas handelt dit af.

**Voorbeeld**: Airpods landing page.

**Risico**: Bandwidth. 60 frames = forse download. Compressie en progressive loading essentieel.

## Map scrolly (fly-to)

**Wanneer**: Verhaal verplaatst zich geografisch of zoomt in op locatie.

**Hoe**: Mapbox GL of MapTiler SDK, per step `flyTo({center, zoom, pitch})`.

**Voorbeeld**: buriedsignals MapScrolly, NYT Ukraine coverage.

**Risico**: Kaart-API quota bij publieke pagina. Privacy: Mapbox logt.

## Multi-video scrolly

**Wanneer**: Portret-serie, interview-collage, proces in stappen.

**Hoe**: Meerdere `<video>` elementen gelayered, play/pause op active step, opacity transition.

**Voorbeeld**: buriedsignals VideoScrollyVisualization.

**Risico**: Mobiel autoplay-restricties; `muted` en `playsinline` verplicht.

## Document mosaic

**Wanneer**: Bronmateriaal zelf is het visuele hoofdonderwerp. Documenten, notities, brieven.

**Hoe**: Scattered layout, progressive reveal per step.

**Voorbeeld**: buriedsignals NoticeMosaic.

**Risico**: Scannen/OCR van bronmateriaal kost tijd; plan vooruit.

## Stepper (scroll-free)

**Wanneer**: Verhaal werkt zonder scroll-lock, gebruiker klikt zelf door beats.

**Hoe**: Klassieke carrousel/stepper, geen scroll-trigger nodig.

**Voorbeeld**: WSJ TwoStep, interactieve explainers.

**Risico**: Minder immersief. Maar: accessibility is beter.

## Keuze-matrix

| Verhaal-essentie | Primair | Alternatief |
|------------------|---------|-------------|
| "Hier gebeurde dit, toen dit..." (chronologie + plaats) | Map scrolly | Stepper + kleine kaart |
| "Deze persoon vertelt..." | Sticky video + tekst | Sticky image + tekst |
| "De data toont..." | Sticky chart + steps | Stepper met chart |
| "Kijk hoe dit verandert" | Image sequence | Side-by-side before/after |
| "Door deze ruimte bewegen" | Horizontal pin | Sticky 360 |
| "Deze documenten onthullen" | Document mosaic | Sticky image + steps |

## Combineren

Een lang verhaal bevat vaak meerdere patterns achter elkaar:

1. Hero sticky image + titel
2. Sticky map (plaats introduceren)
3. Regular long-form (context, achtergrond)
4. Sticky video (getuigenis)
5. Sticky chart (data-punt)
6. Regular long-form (conclusie)
7. Bronnen en methodologie

De `scrolly-pageflow` skill helpt met chapter/scene-structuur voor lange verhalen.

## Wat vermijden

- **Scroll-jacking**: de browser-scroll vertragen of overnemen. WSJ TwoStep's principe: never scroll-hijack. Gebruikers haten het en accessibility-tools breken erop.
- **Teveel beats**: 15+ beats leest als diashow. Split in meerdere scrolly-secties met reguliere tekst ertussen.
- **Geen tekst-fallback**: als de visuals zonder tekst geen verhaal zijn, heb je geen verhaal, je hebt effecten.
