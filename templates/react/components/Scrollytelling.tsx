"use client";

import { createContext, useContext, useRef, type ReactNode, type CSSProperties } from "react";
import { useScrollytelling } from "../hooks/useScrollytelling";
import type { gsap } from "../utils/gsap-setup";

type Timeline = gsap.core.Timeline;

interface RootContext {
  timeline: React.MutableRefObject<Timeline | null>;
}

const Ctx = createContext<RootContext | null>(null);

interface RootProps {
  start?: string;
  end?: string;
  scrub?: boolean | number;
  pin?: boolean;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

/**
 * Scrollytelling.Root
 * Creates a GSAP timeline bound to a ScrollTrigger; children register animations
 * and waypoints relative to this timeline's progress (0-100%).
 */
function Root({ start = "top top", end = "bottom bottom", scrub = 1, pin = false, className, style, children }: RootProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const timeline = useRef<Timeline | null>(null);

  useScrollytelling({
    container: ref,
    start,
    end,
    scrub,
    pin,
    onTimeline: (tl) => { timeline.current = tl; },
  });

  return (
    <Ctx.Provider value={{ timeline }}>
      <div ref={ref} className={className} style={style}>{children}</div>
    </Ctx.Provider>
  );
}

interface AnimationProps {
  target: string | React.RefObject<HTMLElement>;
  from?: gsap.TweenVars;
  to: gsap.TweenVars;
  start: number;
  end: number;
  ease?: string;
}

/**
 * Scrollytelling.Animation
 * Registers a tween between `start`% and `end`% of the Root timeline.
 */
function Animation({ target, from, to, start, end, ease = "none" }: AnimationProps) {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("Scrollytelling.Animation must be used inside Scrollytelling.Root");

  useRef<boolean>(false);

  // Register on next tick when timeline is ready
  useTimelineEffect(ctx.timeline, (tl) => {
    const duration = Math.max(0.01, (end - start) / 100);
    const atPosition = start / 100;

    const selector = typeof target === "string" ? target : target.current;
    if (!selector) return;

    if (from) {
      tl.fromTo(selector, from, { ...to, duration, ease }, atPosition);
    } else {
      tl.to(selector, { ...to, duration, ease }, atPosition);
    }
  });

  return null;
}

interface WaypointProps {
  at: number;
  onCall?: () => void;
  onReverseCall?: () => void;
  label?: string;
}

/**
 * Scrollytelling.Waypoint
 * Fires callbacks when the timeline passes `at`%.
 */
function Waypoint({ at, onCall, onReverseCall, label }: WaypointProps) {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("Scrollytelling.Waypoint must be used inside Scrollytelling.Root");

  useTimelineEffect(ctx.timeline, (tl) => {
    const position = at / 100;
    tl.call(() => onCall?.(), [], position);
    if (onReverseCall) {
      tl.addLabel(label ?? `wp-${at}`, position);
      tl.eventCallback("onReverseComplete", onReverseCall);
    }
  });

  return null;
}

// Helper: register effect after timeline is created
import { useEffect } from "react";
function useTimelineEffect(
  tlRef: React.MutableRefObject<Timeline | null>,
  register: (tl: Timeline) => void
) {
  useEffect(() => {
    let raf: number;
    const tick = () => {
      if (tlRef.current) {
        register(tlRef.current);
      } else {
        raf = requestAnimationFrame(tick);
      }
    };
    tick();
    return () => cancelAnimationFrame(raf);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

export const Scrollytelling = {
  Root,
  Animation,
  Waypoint,
};
