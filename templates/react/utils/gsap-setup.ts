// SSR-safe GSAP plugin registration.
// Call register() once in a client-only module before using ScrollTrigger.
import gsap from "gsap";

let registered = false;

export async function register() {
  if (registered || typeof window === "undefined") return;

  const { ScrollTrigger } = await import("gsap/ScrollTrigger");
  gsap.registerPlugin(ScrollTrigger);

  registered = true;
}

export { gsap };
