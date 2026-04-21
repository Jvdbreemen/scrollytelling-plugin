import { useLayoutEffect, useRef, type MutableRefObject } from "react";
import { gsap, register } from "../utils/gsap-setup";
import type ScrollTriggerModule from "gsap/ScrollTrigger";

type ScrollTriggerVars = Parameters<typeof ScrollTriggerModule.create>[0];

interface Options {
  container: MutableRefObject<HTMLElement | null>;
  start?: ScrollTriggerVars["start"];
  end?: ScrollTriggerVars["end"];
  scrub?: ScrollTriggerVars["scrub"];
  pin?: ScrollTriggerVars["pin"];
  onTimeline?: (tl: gsap.core.Timeline) => void;
}

/**
 * Create a GSAP timeline bound to a ScrollTrigger for the given container.
 * Returns nothing — use `onTimeline` to wire animations.
 *
 * Lifecycle: register plugin → create timeline → kill on unmount.
 */
export function useScrollytelling({
  container,
  start = "top top",
  end = "bottom bottom",
  scrub = 1,
  pin = false,
  onTimeline,
}: Options) {
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useLayoutEffect(() => {
    let ctx: gsap.Context | undefined;

    (async () => {
      await register();
      if (!container.current) return;

      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container.current!,
            start,
            end,
            scrub,
            pin,
          },
        });
        tlRef.current = tl;
        onTimeline?.(tl);
      }, container);
    })();

    return () => {
      ctx?.revert();
      tlRef.current = null;
    };
  }, [container, start, end, scrub, pin, onTimeline]);
}
