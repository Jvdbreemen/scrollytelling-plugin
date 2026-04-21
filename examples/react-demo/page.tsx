// Example Next.js App Router page that uses the StickyImageStory component.
// Copy to src/app/demo/page.tsx after copying the scrollytelling templates to src/scrollytelling.

import { StickyImageStory } from "@/scrollytelling";

const beats = [
  {
    id: "b01",
    image: "/img/demo-1.jpg",
    alt: "Eerste beat",
    title: "2014",
    text: "In 2014 staan zes panden leeg in het centrum van Arnhem.",
  },
  {
    id: "b02",
    image: "/img/demo-2.jpg",
    alt: "Tweede beat",
    title: "2019",
    text: "Drie grote ketens vallen om: V&D, Hudson's Bay, Perry Sport.",
  },
  {
    id: "b03",
    image: "/img/demo-3.jpg",
    alt: "Derde beat",
    title: "2024",
    text: "Negenenveertig lege panden. De gemeente spreekt van structureel.",
  },
];

export default function DemoPage() {
  return (
    <main>
      <header style={{ maxWidth: "60ch", margin: "4rem auto", padding: "0 1.5rem" }}>
        <h1>Scrolly Demo</h1>
        <p>Scroll naar beneden om de sticky-image-side pattern te zien.</p>
      </header>

      <StickyImageStory beats={beats} variant="side" />

      <footer style={{ maxWidth: "60ch", margin: "4rem auto", padding: "0 1.5rem" }}>
        <p>
          Activeer <code>prefers-reduced-motion: reduce</code> in DevTools om de stepper-fallback
          te zien.
        </p>
      </footer>
    </main>
  );
}
