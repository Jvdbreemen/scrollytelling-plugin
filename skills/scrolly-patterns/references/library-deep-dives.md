# Library deep-dives

Uitgebreidere aantekeningen per library. Bedoeld om snel te kunnen beoordelen of iets past.

## @bsmnt/scrollytelling — volledige API

### Componenten

**`<Root>`** — de container. Alle children binnen dezelfde Root delen één GSAP timeline.

```tsx
<Root
  start="top top"           // ScrollTrigger start trigger
  end="bottom bottom"        // end trigger
  scrub={1}                  // scrub waarde (of bool)
  debug={false}
  defaults={{ ease: "power2.out" }}
>
  {/* children */}
</Root>
```

**`<Animation>`** — een tween binnen de Root.

```tsx
<Animation
  tween={{
    target: ".some-el",           // kan ref of selector zijn
    from: { opacity: 0, y: 50 },
    to: { opacity: 1, y: 0 },
    ease: "power2.out",
  }}
  start={0}                        // percentage 0-100
  end={30}
/>
```

**`<Waypoint>`** — een callback op een positie.

```tsx
<Waypoint
  at={50}
  onCall={() => console.log("halfway through root")}
  onReverseCall={() => console.log("scrolling back")}
/>
```

**`<Parallax>`** — wrapt children in een parallax-beweging.

```tsx
<Parallax tween={{ movementX: { value: 200 }, movementY: { value: -100 } }}>
  <img src="foreground.png" />
</Parallax>
```

**`<ImageSequenceCanvas>`** — voor frame-by-frame video-als-canvas.

```tsx
<ImageSequenceCanvas
  images={Array.from({ length: 60 }, (_, i) => `/frames/${i.toString().padStart(3, "0")}.jpg`)}
  width={1920}
  height={1080}
/>
```

### Hoe timings werken

Alle `start`/`end` in Animation zijn percentages van de Root's scroll-range. Als Root `start="top top" end="bottom bottom"` heeft en de sectie 200vh lang is, dan is start=0 bij top-top-hit, end=100 bij bottom-bottom-hit, en een Animation met `start={0} end={50}` animeert over de eerste 100vh.

### Gotchas

- GSAP ScrollTrigger moet geregistreerd zijn *voor* Root mount: `gsap.registerPlugin(ScrollTrigger)` in een client-only module.
- SSR: Root zelf is geen probleem, maar Animation gebruikt refs die in useLayoutEffect worden opgezet. Next.js App Router: `"use client"` pragma bovenaan.
- Nested Roots werken niet goed, gebruik één Root per scrolly-section.

## Scrollama — volledige API

### Basis

```js
const scroller = scrollama();

scroller
  .setup({
    step: ".step",              // selector of array van elements
    parent: window,             // scroll-container
    offset: 0.5,                // fractie van viewport (0-1)
    threshold: 4,               // hoeveel observers per element
    progress: false,            // call onStepProgress voor scrub-achtig gedrag
    once: false,                // step maar één keer triggeren
    debug: false,
  })
  .onStepEnter(({ element, index, direction }) => {})
  .onStepExit(({ element, index, direction }) => {})
  .onStepProgress(({ element, index, progress }) => {
    // progress = 0-1 binnen de step
  });
```

### Vergelijking met IntersectionObserver direct

Scrollama biedt boven een rauwe IO:
- Eén threshold voor enter/exit in plaats van een array threshold
- Progress-callback zonder extra observer
- `resize` method die alles herberekent (nodig na bijv. lazy image load)
- `direction` in response (up/down)

Zelf IO bouwen is prima voor eenvoudige cases. Scrollama pakt edge cases af.

### Gotchas

- `resize()` handmatig aanroepen op window resize en na dynamische content (images).
- `offset: 0.5` betekent trigger wanneer step-top het midden van het scherm passeert. Hogere offset = eerder triggeren.
- `progress: true` is duur, alleen gebruiken waar nodig (scrub-animatie).

## The Pudding how-to — notable demos

De repo bevat onder andere:

1. **basic.html** — Sticky graphic left, text right. Dit is de referentie-implementatie waar veel scrolly's van afgeleid zijn.
2. **image-swap.html** — Eén `<img>` die via JS zijn `src` wisselt per step. Lichter dan meerdere images gelayered.
3. **overlay.html** — Tekst over een sticky background. Donkere vignet-overlay tussen beeld en tekst.
4. **progress.html** — Gebruikt `onStepProgress` om een grafiek te animeren terwijl je door een step scrollt.

Elke demo is ~150 regels, leesbaar, met kritische kanttekeningen ("this breaks if..." comments).

## Pageflow — relevante onderdelen

Voor deze plugin is alleen het conceptuele model relevant, niet de Rails-engine.

**Core concept:** een *entry* (= story) bestaat uit *chapters* bestaan uit *pages*. Een page heeft een *type* en *data*.

**Page types (ingebouwd + via gems):**
- background_image
- background_video
- audio
- video_with_scroll_animation
- quote
- chart (via pageflow-charts gem)
- locations (map met meerdere punten)

**Navigation:** Pageflow levert chapter-navigatie (thumbnails, tableau), keyboard shortcuts (pijl omhoog/omlaag), en progress-indicator.

**Wat we geleend hebben in `scrolly-pageflow`:** het schema met chapters + scenes + scene-types, maar dan als platte JSON/YAML in plaats van Rails database.

## WSJ TwoStep — kern

```js
const TwoStep = function(options) {
  // Elements
  this.container = options.container;
  this.steps = options.steps;
  this.current = 0;

  // Build nav
  this.prev = document.createElement("button");
  this.prev.textContent = "← Previous";
  this.next = document.createElement("button");
  this.next.textContent = "Next →";

  this.prev.addEventListener("click", () => this.go(this.current - 1));
  this.next.addEventListener("click", () => this.go(this.current + 1));

  // Keyboard
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") this.go(this.current - 1);
    if (e.key === "ArrowRight") this.go(this.current + 1);
  });

  this.go(0);
};

TwoStep.prototype.go = function(index) {
  if (index < 0 || index >= this.steps.length) return;
  this.steps[this.current].classList.remove("active");
  this.current = index;
  this.steps[this.current].classList.add("active");
  this.prev.disabled = this.current === 0;
  this.next.disabled = this.current === this.steps.length - 1;
};
```

Kern is: geen scroll, gewoon knoppen + keyboard. Lezer heeft altijd controle.

## buriedsignals/skills — ScrollyHelper in Svelte

```svelte
<script>
  import { onMount, onDestroy } from "svelte";
  import { ScrollyHelper } from "./ScrollyHelper";

  let stepsEl;
  let activeIdx = 0;
  let helper;

  onMount(() => {
    helper = new ScrollyHelper(stepsEl.querySelectorAll(".step"), (i) => {
      activeIdx = i;
    });
  });

  onDestroy(() => helper?.destroy());
</script>

<section class="scrolly">
  <div class="sticky">
    <img src={images[activeIdx]} />
  </div>
  <div class="steps" bind:this={stepsEl}>
    {#each beats as beat, i}
      <div class="step">{beat.text}</div>
    {/each}
  </div>
</section>
```

Klein, helder, geen deps behalve native Observer.
