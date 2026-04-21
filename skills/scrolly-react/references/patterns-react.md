# React patterns

Kant-en-klare pattern-componenten. Gebruikers importeren deze voor 80% van de use cases zonder de lage-niveau primitives aan te raken.

## `patterns/StickyImageStory.tsx`

Sticky image + tekst-steps overlay. De meest gebruikte pattern.

```tsx
"use client";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

export interface StickyStep {
  id: string;
  title?: string;
  text: string;
  image: string;
  alt: string;
  variant?: "default" | "pullquote";
  source?: { text: string; url?: string; date?: string };
}

interface StickyImageStoryProps {
  steps: StickyStep[];
  backgroundColor?: string;
  textBoxVariant?: "light" | "dark";
  className?: string;
}

export function StickyImageStory({
  steps,
  backgroundColor = "#0a0a0a",
  textBoxVariant = "dark",
  className
}: StickyImageStoryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length) {
          const el = visible[0].target;
          const idx = stepRefs.current.findIndex((r) => r === el);
          if (idx !== -1) setActiveIndex(idx);
        }
      },
      { threshold: [0.5], rootMargin: "-20% 0px -20% 0px" }
    );

    stepRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [steps]);

  // Reduced-motion fallback: render as article flow
  if (reduced) {
    return (
      <article className={className} style={{ background: backgroundColor }}>
        {steps.map((step) => (
          <section key={step.id} className="p-8 max-w-2xl mx-auto">
            <img src={step.image} alt={step.alt} className="w-full rounded" />
            {step.title && <h2 className="mt-4">{step.title}</h2>}
            <p className="mt-2">{step.text}</p>
            {step.source && (
              <p className="mt-4 text-sm opacity-60">
                Bron: {step.source.text}
                {step.source.date && ` · ${step.source.date}`}
              </p>
            )}
          </section>
        ))}
      </article>
    );
  }

  return (
    <section
      className={`relative ${className ?? ""}`}
      style={{ background: backgroundColor, isolation: "isolate" }}
    >
      {/* Sticky visual */}
      <div className="sticky top-0 h-screen w-full overflow-hidden z-0">
        {steps.map((step, i) => (
          <img
            key={step.id}
            src={step.image}
            alt={step.alt}
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-out"
            style={{ opacity: i === activeIndex ? 1 : 0 }}
          />
        ))}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.6) 100%)"
          }}
        />
      </div>

      {/* Text track */}
      <div className="relative z-10 max-w-2xl mx-auto px-6 py-[50vh]">
        {steps.map((step, i) => (
          <div
            key={step.id}
            ref={(el) => (stepRefs.current[i] = el)}
            className="min-h-[80vh] flex items-center py-16"
            data-step={step.id}
          >
            <div
              className={`p-8 rounded-lg backdrop-blur-md border ${
                textBoxVariant === "light"
                  ? "bg-white/85 text-stone-900 border-stone-200"
                  : "bg-black/55 text-white border-white/10"
              } ${step.variant === "pullquote" ? "text-center" : ""}`}
            >
              {step.title && (
                <h2 className="text-xl font-semibold mb-3">{step.title}</h2>
              )}
              <p
                className={
                  step.variant === "pullquote"
                    ? "text-2xl italic leading-snug font-serif"
                    : "text-base leading-relaxed"
                }
              >
                {step.text}
              </p>
              {step.source && (
                <p className="mt-6 text-xs tracking-widest uppercase opacity-60 font-mono">
                  Bron · {step.source.text}
                  {step.source.date && ` · ${step.source.date}`}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Keyboard stepper */}
      <nav
        aria-label="Stap-navigatie"
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 text-white font-mono text-xs"
      >
        <button
          type="button"
          aria-label="Vorige beat"
          onClick={() => {
            const target = stepRefs.current[activeIndex - 1];
            if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
          }}
          className="w-11 h-11 rounded-full border border-white/20 hover:border-white focus-visible:outline focus-visible:outline-2"
          disabled={activeIndex === 0}
        >
          ←
        </button>
        <span>
          {activeIndex + 1} / {steps.length}
        </span>
        <button
          type="button"
          aria-label="Volgende beat"
          onClick={() => {
            const target = stepRefs.current[activeIndex + 1];
            if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
          }}
          className="w-11 h-11 rounded-full border border-white/20 hover:border-white focus-visible:outline focus-visible:outline-2"
          disabled={activeIndex === steps.length - 1}
        >
          →
        </button>
      </nav>
    </section>
  );
}
```

## `patterns/VideoStory.tsx`

Multi-video cross-fade scrolly.

```tsx
"use client";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

export interface VideoStep {
  id: string;
  videoSrc: string;
  poster?: string;
  text: string;
  title?: string;
}

interface VideoStoryProps {
  steps: VideoStep[];
  className?: string;
}

export function VideoStory({ steps, className }: VideoStoryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length) {
          const idx = stepRefs.current.findIndex((r) => r === visible[0].target);
          if (idx !== -1) setActiveIndex(idx);
        }
      },
      { threshold: [0.5] }
    );
    stepRefs.current.forEach((r) => r && obs.observe(r));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    // Play active, pause others
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (i === activeIndex && !reduced) {
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
  }, [activeIndex, reduced]);

  if (reduced) {
    return (
      <article className={className}>
        {steps.map((step) => (
          <section key={step.id} className="p-8 max-w-2xl mx-auto">
            {step.poster && <img src={step.poster} alt="" />}
            {step.title && <h2>{step.title}</h2>}
            <p>{step.text}</p>
          </section>
        ))}
      </article>
    );
  }

  return (
    <section className={`relative ${className ?? ""}`} style={{ isolation: "isolate" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black z-0">
        {steps.map((step, i) => (
          <video
            key={step.id}
            ref={(el) => (videoRefs.current[i] = el)}
            src={step.videoSrc}
            poster={step.poster}
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full object-contain transition-opacity duration-500"
            style={{ opacity: i === activeIndex ? 1 : 0 }}
          />
        ))}
      </div>
      <div className="relative z-10 max-w-2xl mx-auto px-6 py-[50vh]">
        {steps.map((step, i) => (
          <div
            key={step.id}
            ref={(el) => (stepRefs.current[i] = el)}
            className="min-h-[80vh] flex items-center py-16"
          >
            <div className="p-8 rounded-lg backdrop-blur-md bg-black/60 text-white border border-white/10">
              {step.title && <h2 className="text-xl mb-3">{step.title}</h2>}
              <p className="text-base leading-relaxed">{step.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
```

## `patterns/MapStory.tsx`

Mapbox fly-to scrolly. Requires `mapbox-gl` as peer dependency.

```tsx
"use client";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";
// Peer dep: npm i mapbox-gl
// import mapboxgl from "mapbox-gl";

export interface MapStep {
  id: string;
  coordinates: [number, number]; // [lng, lat]
  zoom: number;
  pitch?: number;
  bearing?: number;
  duration?: number;
  text: string;
  title?: string;
}

interface MapStoryProps {
  steps: MapStep[];
  accessToken: string;
  mapStyle?: string;
  className?: string;
}

export function MapStory({
  steps,
  accessToken,
  mapStyle = "mapbox://styles/mapbox/light-v11",
  className
}: MapStoryProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (typeof window === "undefined") return;

    async function initMap() {
      const mapboxgl = (await import("mapbox-gl")).default;
      mapboxgl.accessToken = accessToken;

      if (!mapContainer.current) return;

      const map = new mapboxgl.Map({
        container: mapContainer.current,
        style: mapStyle,
        center: steps[0]?.coordinates ?? [0, 0],
        zoom: steps[0]?.zoom ?? 2,
        pitch: steps[0]?.pitch ?? 0,
        bearing: steps[0]?.bearing ?? 0,
        interactive: false
      });

      mapRef.current = map;
    }

    initMap();

    return () => {
      mapRef.current?.remove();
    };
  }, [accessToken, mapStyle]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length) {
          const idx = stepRefs.current.findIndex((r) => r === visible[0].target);
          if (idx !== -1) setActiveIndex(idx);
        }
      },
      { threshold: [0.5] }
    );
    stepRefs.current.forEach((r) => r && obs.observe(r));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const step = steps[activeIndex];
    if (!map || !step) return;

    if (reduced) {
      map.jumpTo({
        center: step.coordinates,
        zoom: step.zoom,
        pitch: step.pitch ?? 0,
        bearing: step.bearing ?? 0
      });
    } else {
      map.flyTo({
        center: step.coordinates,
        zoom: step.zoom,
        pitch: step.pitch ?? 0,
        bearing: step.bearing ?? 0,
        duration: step.duration ?? 2000
      });
    }
  }, [activeIndex, steps, reduced]);

  return (
    <section className={`relative ${className ?? ""}`} style={{ isolation: "isolate" }}>
      <div ref={mapContainer} className="sticky top-0 h-screen w-full z-0" />
      <div className="relative z-10 max-w-xl mx-auto px-6 py-[50vh]">
        {steps.map((step, i) => (
          <div
            key={step.id}
            ref={(el) => (stepRefs.current[i] = el)}
            className="min-h-[80vh] flex items-center py-16"
          >
            <div className="p-6 rounded-lg backdrop-blur bg-white/90 border border-stone-200 text-stone-900">
              {step.title && <h2 className="text-lg font-semibold mb-2">{step.title}</h2>}
              <p className="text-base leading-relaxed">{step.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
```

## `patterns/StepperStory.tsx`

Scroll-free alternative. WSJ TwoStep-inspired.

```tsx
"use client";
import { useState, useEffect } from "react";

export interface StepperStep {
  id: string;
  title?: string;
  text: string;
  image?: string;
  alt?: string;
}

interface StepperStoryProps {
  steps: StepperStep[];
  autoAdvanceMs?: number;
  className?: string;
}

export function StepperStory({ steps, autoAdvanceMs, className }: StepperStoryProps) {
  const [index, setIndex] = useState(0);

  // Keyboard navigation
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowRight") setIndex((i) => Math.min(steps.length - 1, i + 1));
      if (e.key === "ArrowLeft") setIndex((i) => Math.max(0, i - 1));
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [steps.length]);

  // Optional auto-advance
  useEffect(() => {
    if (!autoAdvanceMs) return;
    const t = setTimeout(() => {
      setIndex((i) => (i + 1 < steps.length ? i + 1 : i));
    }, autoAdvanceMs);
    return () => clearTimeout(t);
  }, [index, autoAdvanceMs, steps.length]);

  const current = steps[index];

  return (
    <section className={`grid md:grid-cols-2 gap-6 ${className ?? ""}`} aria-live="polite">
      <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
        {current.image && (
          <img src={current.image} alt={current.alt ?? ""} className="w-full h-full object-cover" />
        )}
      </div>
      <div className="flex flex-col justify-between p-6">
        <div>
          {current.title && <h2 className="text-xl font-semibold mb-3">{current.title}</h2>}
          <p className="text-base leading-relaxed">{current.text}</p>
        </div>
        <div className="mt-6 flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            disabled={index === 0}
            aria-label="Vorige"
            className="w-11 h-11 rounded-full border"
          >
            ←
          </button>
          <span className="font-mono text-xs">{index + 1} / {steps.length}</span>
          <button
            type="button"
            onClick={() => setIndex((i) => Math.min(steps.length - 1, i + 1))}
            disabled={index === steps.length - 1}
            aria-label="Volgende"
            className="w-11 h-11 rounded-full border"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
```
