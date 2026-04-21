# React code reference

Complete implementations for the core scrollytelling primitives.

## `utils/gsap-setup.ts`

```ts
// Register GSAP plugins once, SSR-safe.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function setupGsap() {
  if (registered) return;
  if (typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

export { gsap, ScrollTrigger };
```

## `hooks/useReducedMotion.ts`

```ts
import { useEffect, useState } from "react";

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return reduced;
}
```

## `hooks/useScrollytelling.ts`

Low-level primitive. Wraps GSAP timeline and ScrollTrigger, returns stable handle.

```ts
"use client";
import { useEffect, useRef, RefObject } from "react";
import { setupGsap, gsap, ScrollTrigger } from "../utils/gsap-setup";

export interface ScrollytellingOptions {
  start?: string;        // e.g. "top top"
  end?: string;          // e.g. "bottom bottom"
  scrub?: boolean | number;
  pin?: boolean;
  markers?: boolean;
  onUpdate?: (self: ScrollTrigger) => void;
}

export interface ScrollytellingHandle {
  timeline: gsap.core.Timeline | null;
  trigger: ScrollTrigger | null;
}

export function useScrollytelling(
  containerRef: RefObject<HTMLElement>,
  options: ScrollytellingOptions = {}
): ScrollytellingHandle {
  const handleRef = useRef<ScrollytellingHandle>({ timeline: null, trigger: null });

  useEffect(() => {
    setupGsap();
    const container = containerRef.current;
    if (!container) return;

    const tl = gsap.timeline({ paused: true });
    const st = ScrollTrigger.create({
      trigger: container,
      start: options.start ?? "top top",
      end: options.end ?? "bottom bottom",
      scrub: options.scrub ?? true,
      pin: options.pin ?? false,
      markers: options.markers ?? false,
      animation: tl,
      onUpdate: options.onUpdate
    });

    handleRef.current = { timeline: tl, trigger: st };

    return () => {
      st.kill();
      tl.kill();
      handleRef.current = { timeline: null, trigger: null };
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerRef, options.start, options.end, options.scrub, options.pin]);

  return handleRef.current;
}
```

## `components/Root.tsx`

BSMNT-stijl Root component. Provides timeline via React Context.

```tsx
"use client";
import { createContext, useContext, useRef, ReactNode } from "react";
import { useScrollytelling, ScrollytellingOptions, ScrollytellingHandle } from "../hooks/useScrollytelling";

const ScrollyContext = createContext<ScrollytellingHandle | null>(null);

interface RootProps extends ScrollytellingOptions {
  children: ReactNode;
  className?: string;
  debug?: boolean;
}

export function Root({ children, className, debug, ...options }: RootProps) {
  const ref = useRef<HTMLDivElement>(null);
  const handle = useScrollytelling(ref, { ...options, markers: debug });

  return (
    <div ref={ref} className={className}>
      <ScrollyContext.Provider value={handle}>
        {children}
      </ScrollyContext.Provider>
    </div>
  );
}

export function useRootContext(): ScrollytellingHandle {
  const ctx = useContext(ScrollyContext);
  if (!ctx) throw new Error("Scrollytelling component must be used inside <Root>");
  return ctx;
}
```

## `components/Animation.tsx`

Append a tween to the timeline at a specific start/end position (0-100 percent of the timeline).

```tsx
"use client";
import { useEffect } from "react";
import { gsap } from "../utils/gsap-setup";
import { useRootContext } from "./Root";

interface AnimationProps {
  tween: {
    start: number; // 0-100
    end: number;   // 0-100
    target: string | HTMLElement; // CSS selector or element
    to?: gsap.TweenVars;
    from?: gsap.TweenVars;
    fromTo?: { from: gsap.TweenVars; to: gsap.TweenVars };
    ease?: string;
  };
}

export function Animation({ tween }: AnimationProps) {
  const { timeline } = useRootContext();

  useEffect(() => {
    if (!timeline) return;

    const duration = (tween.end - tween.start) / 100;
    const position = tween.start / 100;

    let gsapTween: gsap.core.Tween;
    if (tween.fromTo) {
      gsapTween = gsap.fromTo(tween.target, tween.fromTo.from, {
        ...tween.fromTo.to,
        duration,
        ease: tween.ease ?? "linear"
      });
    } else if (tween.from) {
      gsapTween = gsap.from(tween.target, { ...tween.from, duration, ease: tween.ease ?? "linear" });
    } else if (tween.to) {
      gsapTween = gsap.to(tween.target, { ...tween.to, duration, ease: tween.ease ?? "linear" });
    } else {
      return;
    }

    timeline.add(gsapTween, position);

    return () => {
      gsapTween.kill();
    };
  }, [timeline, tween]);

  return null;
}
```

## `components/Waypoint.tsx`

Callback or label at a specific point.

```tsx
"use client";
import { useEffect } from "react";
import { useRootContext } from "./Root";

interface WaypointProps {
  at: number; // 0-100
  label?: string;
  onCall?: () => void;
  onReverseCall?: () => void;
}

export function Waypoint({ at, label, onCall, onReverseCall }: WaypointProps) {
  const { timeline, trigger } = useRootContext();

  useEffect(() => {
    if (!timeline) return;

    const position = at / 100;

    if (label) {
      timeline.addLabel(label, position);
    }

    if (onCall) {
      timeline.call(onCall, [], position);
    }

    // onReverseCall handled via ScrollTrigger onUpdate if direction changes
    if (onReverseCall && trigger) {
      let lastProgress = trigger.progress;
      const orig = trigger.vars.onUpdate;
      trigger.vars.onUpdate = function (self) {
        if (orig) orig.call(this, self);
        const threshold = position;
        const crossedDown = lastProgress < threshold && self.progress >= threshold;
        const crossedUp = lastProgress > threshold && self.progress <= threshold;
        if (crossedUp) onReverseCall();
        lastProgress = self.progress;
      };
    }
  }, [timeline, trigger, at, label, onCall, onReverseCall]);

  return null;
}
```

## `components/Parallax.tsx`

```tsx
"use client";
import { ReactNode, useRef } from "react";
import { useScrollytelling } from "../hooks/useScrollytelling";
import { gsap } from "../utils/gsap-setup";
import { useEffect } from "react";

interface ParallaxProps {
  children: ReactNode;
  speed?: number; // -1 = full reverse, 0 = none, 1 = full forward
  className?: string;
}

export function Parallax({ children, speed = 0.5, className }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;

    const tween = gsap.to(el, {
      yPercent: -100 * speed,
      ease: "none",
      scrollTrigger: {
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });

    return () => {
      tween.kill();
    };
  }, [speed]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
```

## `index.ts`

```ts
export { Root } from "./components/Root";
export { Animation } from "./components/Animation";
export { Waypoint } from "./components/Waypoint";
export { Parallax } from "./components/Parallax";
export { useScrollytelling } from "./hooks/useScrollytelling";
export { useReducedMotion } from "./hooks/useReducedMotion";
export { StickyImageStory } from "./patterns/StickyImageStory";
export { VideoStory } from "./patterns/VideoStory";
export { MapStory } from "./patterns/MapStory";
export { StepperStory } from "./patterns/StepperStory";

// Namespace export for BSMNT-style usage:
import { Root } from "./components/Root";
import { Animation } from "./components/Animation";
import { Waypoint } from "./components/Waypoint";
import { Parallax } from "./components/Parallax";

export const Scrollytelling = {
  Root,
  Animation,
  Waypoint,
  Parallax
};
```

## Usage example

```tsx
"use client";
import { Scrollytelling, useReducedMotion } from "@/scrollytelling";

export function HomeScrolly() {
  const reduced = useReducedMotion();

  if (reduced) {
    return <ArticleFlow />; // plain long-form fallback
  }

  return (
    <Scrollytelling.Root start="top top" end="bottom bottom">
      <Scrollytelling.Animation
        tween={{ start: 0, end: 30, target: ".hero-image", to: { scale: 1.15 } }}
      />
      <Scrollytelling.Animation
        tween={{ start: 30, end: 60, target: ".hero-text", to: { opacity: 0, y: -50 } }}
      />
      <Scrollytelling.Waypoint at={60} label="act-two" />
      <div className="h-[300vh]">
        <div className="sticky top-0 h-screen overflow-hidden">
          <img className="hero-image h-full w-full object-cover" src="/hero.jpg" alt="..." />
          <h1 className="hero-text absolute inset-0 flex items-center justify-center">Titel</h1>
        </div>
      </div>
    </Scrollytelling.Root>
  );
}
```
