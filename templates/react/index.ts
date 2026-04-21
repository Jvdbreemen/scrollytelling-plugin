// Public API for the scrollytelling primitives.
export { Scrollytelling } from "./components/Scrollytelling";
export { StickyImageStory } from "./components/StickyImageStory";
export { MapStory } from "./components/MapStory";
export type { Beat } from "./components/StickyImageStory";
export type { MapBeat } from "./components/MapStory";

export { useReducedMotion } from "./hooks/useReducedMotion";
export { useScrollytelling } from "./hooks/useScrollytelling";
export { register as registerGsap, gsap } from "./utils/gsap-setup";
