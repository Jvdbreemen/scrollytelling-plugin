---
name: scrolly-react
description: >
  Deze skill moet gebruikt worden wanneer een gebruiker een scrollytelling-ervaring in React wil bouwen. Triggers: "scrolly react", "scrollytelling react", "gsap scrolltrigger react", "bsmnt scrollytelling", "react scroll story", "scrollama react hook", "next.js scrolly", "vite react scrolly". Levert React-componenten met GSAP ScrollTrigger onder de motorkap, BSMNT-stijl abstracties (Root, Animation, Waypoint), en een custom useScrollytelling hook. Inclusief SSR-veiligheid, cleanup, en prefers-reduced-motion handling.
version: 0.1.0
---

# Scrollytelling in React

Volledige React-implementatie van scrollytelling, BSMNT-stijl (basement.studio/scrollytelling). Componenten verbergen GSAP-timelines achter declaratieve React-primitives zodat scroll-animaties denkbaar zijn in termen van start/end posities en labels in plaats van ref-manipulatie in useEffect.

## Wanneer React kiezen

Kies React als:
- Je een Next.js / Vite / Remix project hebt
- Complex state-management nodig is (filter-pills, interactieve UI tijdens scroll)
- Je canvas-rendering combineert met scroll (three.js, webgl, data-viz)
- Het verhaal publiceert buiten Hugo (bijv. Vercel-hosted project)

Kies niet React als:
- Je op een Hugo-site publiceert (gebruik dan `scrolly-hugo`)
- Content-first: journalist bewerkt de tekst (Hugo markdown is dan beter)
- SEO en static HTML kritisch zijn (Hugo pipe is sneller)

## Architectuur

### Drie lagen

1. **`useScrollytelling` hook** — lage-niveau primitive boven GSAP ScrollTrigger
2. **`<Scrollytelling.Root>` + kinderen** — declaratieve BSMNT-stijl API
3. **Domain components** — `<StickyImageStory>`, `<MapStory>`, `<VideoStory>` als kant-en-klare patterns

Gebruikers van de plugin werken meestal op laag 3. Laag 2 voor maatwerk. Laag 1 voor advanced cases.

### Package layout (in een React project)

```
src/scrollytelling/
├── hooks/
│   ├── useScrollytelling.ts    # Core hook
│   ├── useReducedMotion.ts     # media-query hook
│   └── useStepTracker.ts       # Scrollama-style step tracker
├── components/
│   ├── Root.tsx                # Provides context + GSAP timeline
│   ├── Animation.tsx           # Append tween to timeline
│   ├── Waypoint.tsx            # Label / callback at position
│   ├── Parallax.tsx            # Helper for parallax
│   └── ImageSequenceCanvas.tsx # Scrubbing image sequence
├── patterns/
│   ├── StickyImageStory.tsx    # Sticky image + steps
│   ├── VideoStory.tsx          # Multi-video scrolly
│   ├── MapStory.tsx            # Mapbox/MapTiler fly-to
│   └── StepperStory.tsx        # Scroll-free stepper
├── utils/
│   └── gsap-setup.ts           # Register plugins, SSR guard
└── index.ts                    # Public exports
```

### Dependencies

```json
{
  "dependencies": {
    "react": ">=18",
    "gsap": "^3.12.5"
  },
  "peerDependencies": {
    "scrollama": "^3.2.0"
  }
}
```

GSAP valt onder GreenSock standard license bij commercieel gebruik.

## Implementatie-stappen

### Stap 1: GSAP setup

Zie `references/react-code.md` voor `utils/gsap-setup.ts`. Registreert ScrollTrigger en guard tegen SSR (Next.js).

### Stap 2: Core hook

`useScrollytelling` wraps GSAP timeline + ScrollTrigger in React lifecycle. Cleanup in useEffect return.

### Stap 3: Declaratieve componenten

Root/Animation/Waypoint zoals BSMNT. Gebruikers schrijven:

```tsx
<Scrollytelling.Root start="top top" end="bottom bottom">
  <Scrollytelling.Animation
    tween={{ start: 0, end: 50, target: ".hero-image", to: { scale: 1.2 } }}
  />
  <Scrollytelling.Waypoint at={30} label="act-2" onCall={() => console.log("act 2")} />
  <div className="sticky top-0 h-screen">
    <img className="hero-image" src="..." alt="..." />
  </div>
  <div>Lange tekst hier...</div>
</Scrollytelling.Root>
```

### Stap 4: Patterns als kant-en-klare componenten

Voor de meeste verhalen is een pattern-component genoeg. Zie `references/patterns-react.md` voor `<StickyImageStory>`, `<VideoStory>`, `<MapStory>`.

## SSR / Next.js

1. **GSAP niet aanroepen tijdens SSR**. In `gsap-setup.ts`:

```ts
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}
```

2. **Client-component markering**. Scrollytelling-componenten altijd met `"use client"` pragma.

3. **Dynamic import** voor zware patterns:

```tsx
const MapStory = dynamic(() => import("./patterns/MapStory"), { ssr: false });
```

## Accessibility

### `useReducedMotion` hook

```ts
const prefersReduced = useReducedMotion();
```

In elke pattern-component: als `prefersReduced`, toon cuts in plaats van tweens, render tekst-track als artikel-flow.

### Keyboard fallback

Stepper-component:

```tsx
<Stepper
  activeIndex={activeStep}
  total={steps.length}
  onPrev={() => setActiveStep(Math.max(0, activeStep - 1))}
  onNext={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
/>
```

Altijd renderen. Keyboard-gebruikers zonder scroll-wheel kunnen zo ook door het verhaal.

### Focus-management

Na een step-change focus niet verplaatsen (dat breekt scroll-flow). Wel: focus-ring zichtbaar op stepper-buttons.

## Performance

1. **Gebruik `scrub: true`** voor scroll-linked animaties. Niet `duration`.
2. **`will-change`** alleen tijdens actieve animatie, niet altijd.
3. **Image preloading** voor sticky-stories: preload eerste 3 images, lazy rest.
4. **Canvas voor image sequences** bij > 20 frames. <img> swap wordt dan slecht.
5. **Cleanup ScrollTrigger instances** in useEffect return. BSMNT Root doet dit automatisch.
6. **useMemo** voor steps-arrays en config-objects om re-renders te voorkomen.

## Testen

`references/testing.md` bevat Playwright-tests voor scrolly-paginas: scroll tot positie X, verify state Y.

## Wat deze skill niet doet

- Geen Hugo (scrolly-hugo)
- Geen planning (scrolly-plan)
- Geen QA (scrolly-review)

## References

- `references/react-code.md` — volledige code voor hook, components, patterns
- `references/patterns-react.md` — StickyImageStory, VideoStory, MapStory implementaties
- `references/testing.md` — Playwright testing template
- `references/bsmnt-vs-custom.md` — wanneer BSMNT library gebruiken vs. zelf bouwen
