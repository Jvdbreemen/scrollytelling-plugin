# Pattern-catalogus

Van pattern naar library naar code-voorbeeld. Gebruik dit als lookup.

## Sticky graphic (image) side

**Wat:** Beeld blijft sticky aan een kant, tekst scrolt langs aan de andere. Beeld wisselt per step.

**Wanneer:** De-facto scrolly-standaard. Werkt voor portretten, feiten-reeksen, stap-voor-stap-uitleg.

**Libraries:**
- Scrollama (Hugo, vanilla) — zie `skills/scrolly-hugo/references/partial-reference.md`
- BSMNT (React) — `StickyImageStory` pattern
- Eigen primitives (React) — `skills/scrolly-react/references/patterns-react.md`

**Key-decisions:**
- Links of rechts? Standaard beeld links, tekst rechts (westerse leesrichting). Omgekeerd kan, maar minder conventie.
- Mobiel: sticky werkt op mobiel, maar overlay (zie volgende) is vaak beter op small screens.
- Image swap met cross-fade of pure swap? Cross-fade voelt smoother, pure swap is sneller.

## Sticky graphic (image) overlay

**Wat:** Beeld vult het scherm. Tekst-blokjes verschijnen over het beeld heen (meestal bottom-left of met donkere vignet).

**Wanneer:** Immersieve of sfeervolle stukken. Reportages met portretten. Mobile-first projecten.

**Libraries:**
- Scrollama + CSS vignet (zie Hugo templates)
- BSMNT — `StickyImageStory` met `variant="overlay"`

**Key-decisions:**
- Vignet is verplicht voor leesbaarheid, tenzij je compleet zwart-wit of gedempte beelden gebruikt.
- Tekst moet max ~40ch breed zijn.

## Sticky video

**Wat:** Video blijft sticky, video scrubt mee met scroll-positie (of speelt autonoom op achtergrond en tekst overlayt).

**Wanneer:** Documentaire-achtig, tijdlijnen, transformatie-onderwerpen (voor/na).

**Libraries:**
- BSMNT met ScrollTrigger `scrub` + `video.currentTime = timeline.progress() * duration`
- Custom: `skills/scrolly-react/references/patterns-react.md` → `VideoStory`

**Key-decisions:**
- Video-scrubbing vs autoplay: scrubbing geeft meer controle maar vraagt MP4 zonder adaptive bitrate (geen HLS).
- Mobiel: scrubbing werkt niet overal betrouwbaar. Fallback op autoplay-muted.
- Keyframes in de video: 1 keyframe per ~0.5s anders wordt scrub haperig.

## Sticky map (fly-to)

**Wat:** Mapbox/MapLibre kaart blijft sticky. Per step vliegt de kaart naar een nieuw punt.

**Wanneer:** Geografische verhalen, reizen, ruimtelijke patronen, bestemmingen.

**Libraries:**
- Mapbox GL JS `flyTo()` + Scrollama/BSMNT voor step-detection
- Custom React: `skills/scrolly-react/references/patterns-react.md` → `MapStory`
- buriedsignals/skills (Svelte) heeft `MapScrolly` klasse als referentie

**Key-decisions:**
- Mapbox (closed, free-tier) of MapLibre (open-source fork)? MapLibre als je geen token wilt beheren.
- Fly-to duration: 1.5-3s. Langer voelt slepend, korter verwarrend.
- Markers per step of alleen camera-bewegingen? Markers helpen oriëntatie.

## Sticky chart

**Wat:** Een chart (line, bar, scatter, area) blijft sticky. Per step zijn andere series/jaren/annotaties zichtbaar of gehighlight.

**Wanneer:** Data-gedreven journalistiek. Trendverhalen.

**Libraries:**
- D3 + Scrollama (standaard bij The Pudding)
- Observable Plot + Scrollama (kortere code, minder flexibiliteit)
- Chart.js met animation.delay en step-callbacks

**Key-decisions:**
- Animatie tussen states: 400-800ms easing ease-out.
- Annotaties: zijn ze onderdeel van de chart of losse labels boven de chart? Losse labels zijn responsive-vriendelijker.
- Accessibility: chart moet ook statisch leesbaar zijn (tabel-fallback, caption).

## Image sequence

**Wat:** Reeks afbeeldingen (bijvoorbeeld 60 frames) wordt getoond op canvas, frame wisselt met scroll-positie.

**Wanneer:** Productintroducties (Apple style), anatomische doorsnedes, draaiende objecten, constructies.

**Libraries:**
- BSMNT `<ImageSequenceCanvas>`
- GSAP ScrollTrigger + handmatige canvas draw

**Key-decisions:**
- Kosten: 60 frames van 1600px kan 15-30MB worden. Gebruik WebP, quality ~75.
- Preload: alle frames vooraf laden (blocking) of progressief (flikker-gevaar)? Vooraf is beter, toon loader.
- Mobile: verklein naar 30 frames en 800px.

## Horizontal pin

**Wat:** Sectie wordt gepinned in viewport, content beweegt horizontaal naarmate lezer verticaal scrollt.

**Wanneer:** Tijdlijnen, portret-galleries, vergelijking-reeksen.

**Libraries:**
- GSAP ScrollTrigger `pin: true` + `x: -100%` tween
- BSMNT `<Parallax>` met horizontale beweging

**Key-decisions:**
- A11y: zeer problematisch. Zet altijd een kopie van de content beschikbaar als verticale fallback (hidden in normal mode).
- Scroll-hijack: lezer die naar beneden scrollt ziet content *zijwaarts* bewegen. Verwarrend tenzij duidelijk getelegrafeerd.
- Niet gebruiken voor kernverhaal, alleen voor een speels intermezzo.

## Stepper (geen scroll)

**Wat:** Knoppen Vorige/Volgende, geen scroll-hijack. Of scrollytelling met stepper-fallback bij `prefers-reduced-motion`.

**Wanneer:** A11y-eerste publicaties, korte stukken (3-7 stappen), doelgroep met motion-gevoeligheden, touch-devices.

**Libraries:**
- WSJ TwoStep (archived, principes lenen)
- Custom React: `skills/scrolly-react/references/patterns-react.md` → `StepperStory`

**Key-decisions:**
- Altijd keyboard (pijl links/rechts + Tab naar buttons).
- Progress-indicator (stap 3/7).
- Swipe-support op touch.

## Document mosaic

**Wat:** Grid van documenten (rechtszaken, brieven, foto's). Per step wordt een subset gehighlight of naar voren gebracht.

**Wanneer:** Onderzoeksverhalen met veel bronnen. Investigative journalism.

**Libraries:**
- buriedsignals/skills → `NoticeMosaic` als referentie
- Custom implementatie met CSS Grid + IntersectionObserver

**Key-decisions:**
- Hoeveel docs tegelijk zichtbaar? Te veel = visuele ruis, te weinig = je ziet het mosaïek niet.
- Hover/focus states per doc voor interactieve exploratie na de scrolly.

## Pattern-mixing binnen één artikel

Gebruik niet alle patterns in één artikel. Richtlijn:

| Artikellengte | Aantal scrolly-secties | Verschillende patterns |
|--------------|------------------------|------------------------|
| 5-8 min | 1-2 | Max 1 pattern |
| 8-12 min | 2-3 | Max 2 patterns |
| 12-20 min | 3-5 | Max 3 patterns |

Afwisselen longform-tekst tussen scrolly-secties voorkomt scroll-moeheid.
