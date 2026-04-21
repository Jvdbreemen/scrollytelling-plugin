"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

export interface Beat {
  id: string;
  text: string;
  image?: string;
  alt?: string;
  title?: string;
}

interface Props {
  beats: Beat[];
  variant?: "side" | "overlay";
  className?: string;
}

/**
 * StickyImageStory — the most common scrolly pattern.
 * Sticky image on one side (or behind, in overlay variant), text scrolls past.
 * Image swaps based on which beat is in view (IntersectionObserver).
 * Falls back to a linear stepper when reduced motion is preferred.
 */
export function StickyImageStory({ beats, variant = "side", className = "" }: Props) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const beatRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (reduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-index"));
            if (!Number.isNaN(idx)) setActive(idx);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
    );

    beatRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [reduced]);

  if (reduced) {
    return (
      <StepperFallback beats={beats} active={active} setActive={setActive} className={className} />
    );
  }

  return (
    <section className={`scrolly scrolly--${variant} ${className}`} data-scrolly>
      <div className="scrolly__sticky" aria-hidden="true">
        {beats.map((beat, i) => (
          beat.image ? (
            <img
              key={beat.id}
              src={beat.image}
              alt=""
              data-active={i === active}
              data-index={i}
              className="scrolly__visual"
              loading={i === 0 ? "eager" : "lazy"}
              decoding="async"
            />
          ) : null
        ))}
        <div className="scrolly__vignette" />
      </div>

      <div className="scrolly__beats">
        {beats.map((beat, i) => (
          <article
            key={beat.id}
            ref={(el) => { beatRefs.current[i] = el; }}
            data-index={i}
            data-active={i === active}
            className="scrolly__beat"
          >
            {beat.title && <h3 className="scrolly__beat-title">{beat.title}</h3>}
            <p className="scrolly__beat-text">{beat.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function StepperFallback({
  beats,
  active,
  setActive,
  className,
}: {
  beats: Beat[];
  active: number;
  setActive: (i: number) => void;
  className: string;
}) {
  const current = beats[active];
  return (
    <section
      className={`scrolly scrolly--stepper ${className}`}
      data-reduced-motion="true"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" && active > 0) setActive(active - 1);
        if (e.key === "ArrowRight" && active < beats.length - 1) setActive(active + 1);
      }}
      tabIndex={0}
    >
      {current?.image && (
        <img src={current.image} alt={current.alt ?? ""} className="scrolly__visual scrolly__visual--static" />
      )}
      <div className="scrolly__stepper-content">
        {current?.title && <h3>{current.title}</h3>}
        <p>{current?.text}</p>
      </div>
      <nav className="scrolly__stepper" aria-label="Stap-navigatie">
        <button
          type="button"
          onClick={() => setActive(Math.max(0, active - 1))}
          disabled={active === 0}
          aria-label="Vorige stap"
        >
          ←
        </button>
        <span aria-live="polite">Stap {active + 1} van {beats.length}</span>
        <button
          type="button"
          onClick={() => setActive(Math.min(beats.length - 1, active + 1))}
          disabled={active === beats.length - 1}
          aria-label="Volgende stap"
        >
          →
        </button>
      </nav>
    </section>
  );
}
