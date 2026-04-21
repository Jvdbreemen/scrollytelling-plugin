---
title: "Scrolly demo: De lege etalages"
date: 2026-05-15
slug: demo
subtitle: "Een demo van de scrolly-patterns"
beats:
  - id: b01
    image: "01.jpg"
    alt: "Lege winkelstraat in 2014"
    title: "2014"
    text: "In 2014 staan zes panden leeg in het centrum van Arnhem."
  - id: b02
    image: "02.jpg"
    alt: "Dezelfde straat in 2019"
    title: "2019"
    text: "Drie grote ketens vallen om: V&D, Hudson's Bay, Perry Sport."
  - id: b03
    image: "03.jpg"
    alt: "Dezelfde straat in 2024"
    title: "2024"
    text: "Negenenveertig lege panden. De gemeente spreekt van structureel."
---

## Inleiding

Dit is een demo van het scrollytelling-plugin. Scroll naar beneden om de sticky-image-side pattern te zien.

{{< scrolly pattern="sticky-image-side" data="beats" >}}

## Slot

De beats hierboven werken met IntersectionObserver. Met `prefers-reduced-motion` geactiveerd krijg je een stepper in plaats van een sticky visual.

Test het via Chrome DevTools → Rendering → Emulate CSS prefers-reduced-motion: reduce.
