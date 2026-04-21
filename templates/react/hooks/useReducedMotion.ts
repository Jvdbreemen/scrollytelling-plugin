import { useEffect, useState } from "react";

/**
 * Reactive hook for `prefers-reduced-motion: reduce`.
 * Returns `true` when the user has requested reduced motion.
 * SSR-safe: returns `false` on the server, syncs to browser state after mount.
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(media.matches);

    const listener = (e: MediaQueryListEvent) => setReduced(e.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, []);

  return reduced;
}
