# React templates

Copy these files into your React / Next.js project under `src/scrollytelling/` (or a path you prefer).

## Structure

```
src/scrollytelling/
├── components/
│   ├── Scrollytelling.tsx   # Root, Animation, Waypoint (BSMNT-style)
│   ├── StickyImageStory.tsx # Pattern component
│   └── MapStory.tsx         # Mapbox fly-to pattern
├── hooks/
│   ├── useReducedMotion.ts
│   └── useScrollytelling.ts
├── utils/
│   └── gsap-setup.ts        # SSR-safe GSAP plugin registration
├── index.ts                 # Public API
└── scrolly.css              # Styles (also drop in your global CSS)
```

## Dependencies

```bash
npm i gsap
# optional, for MapStory:
npm i mapbox-gl
npm i -D @types/mapbox-gl
```

## Usage

### Simple sticky image story

```tsx
import { StickyImageStory } from "@/scrollytelling";

const beats = [
  { id: "b1", image: "/img/1.jpg", alt: "Straat 2014", title: "2014", text: "Zes lege panden." },
  { id: "b2", image: "/img/2.jpg", alt: "Straat 2019", title: "2019", text: "Drieëntwintig leeg." },
  { id: "b3", image: "/img/3.jpg", alt: "Straat 2024", title: "2024", text: "Negenenveertig." },
];

export default function Page() {
  return <StickyImageStory beats={beats} variant="side" />;
}
```

### Map-based scrolly

```tsx
import { MapStory } from "@/scrollytelling";

const beats = [
  { id: "a1", location: { lng: 5.90, lat: 51.98, zoom: 13 }, text: "Arnhem in 2014." },
  { id: "a2", location: { lng: 5.91, lat: 51.98, zoom: 15 }, text: "Zoom in op de Steenstraat." },
];

<MapStory beats={beats} mapboxToken={process.env.NEXT_PUBLIC_MAPBOX_TOKEN!} />
```

### Low-level primitives (BSMNT-style)

```tsx
import { Scrollytelling } from "@/scrollytelling";

<Scrollytelling.Root start="top top" end="bottom bottom" scrub={1}>
  <div className="scene">
    <h2 className="title">Titel</h2>
    <Scrollytelling.Animation
      target=".title"
      from={{ opacity: 0, y: 50 }}
      to={{ opacity: 1, y: 0 }}
      start={0}
      end={30}
    />
    <Scrollytelling.Waypoint at={50} onCall={() => console.log("halfway")} />
  </div>
</Scrollytelling.Root>
```

## Reduced motion

Every pattern component checks `prefers-reduced-motion: reduce` via `useReducedMotion` and falls back to a stepper UI (buttons + keyboard left/right). No scroll-hijack, full a11y.

## Next.js App Router

All components use `"use client"` where needed. Safe to import server components that render them.

For SSR-safe GSAP, the `registerGsap()` function (exported from `utils/gsap-setup`) only touches `window` in the client.
