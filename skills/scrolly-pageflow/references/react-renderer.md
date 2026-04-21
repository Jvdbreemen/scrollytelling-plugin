# React renderer per scene-type

TypeScript-componenten per scene-type. Gebruikt de primitives uit `scrolly-react`.

## Types

`types/story.ts`:

```ts
export interface Author {
  name: string;
  role?: string;
}

export interface Cover {
  image: string;
  alt: string;
}

export interface Location {
  lng: number;
  lat: number;
  zoom?: number;
  pitch?: number;
  bearing?: number;
}

export interface Beat {
  id: string;
  title?: string;
  text: string;
  image?: string;
  alt?: string;
  video?: string;
  poster?: string;
  location?: Location;
  variant?: "default" | "pullquote";
  source?: { text?: string; url?: string; date?: string };
}

export type ScenePattern =
  | "sticky-image-overlay"
  | "sticky-image-side"
  | "sticky-video"
  | "sticky-map"
  | "sticky-chart"
  | "image-sequence"
  | "horizontal-pin";

export type Scene =
  | { id: string; type: "hero"; background?: string; background_alt?: string; title?: string; subtitle?: string }
  | { id: string; type: "scrolly"; pattern: ScenePattern; background?: string; beats: Beat[] }
  | { id: string; type: "longform"; body: string }
  | { id: string; type: "media"; format: "audio" | "video"; source: string; poster?: string; duration_sec?: number; transcript?: string; caption?: string }
  | { id: string; type: "chart"; chart_type: "line" | "bar" | "area" | "scatter" | "map"; data_source: string; x?: string; y?: string; annotations?: Array<{ at: unknown; text: string }>; caption?: string }
  | { id: string; type: "quote"; text: string; attribution?: string; background?: string };

export interface Chapter {
  id: string;
  title: string;
  number?: number;
  intro?: string;
  scenes: Scene[];
}

export interface Story {
  slug: string;
  title: string;
  subtitle?: string;
  authors?: Author[];
  date?: string;
  reading_time_min?: number;
  cover?: Cover;
  theme?: "editorial-dark" | "editorial-light" | "immersive";
  navigation?: { type: "top-bar" | "side-dots" | "none"; show_progress?: boolean; show_chapter_titles?: boolean };
  chapters: Chapter[];
}
```

## Scene-dispatcher

`components/Story.tsx`:

```tsx
"use client";

import type { Story as StoryT, Scene } from "../types/story";
import { PageflowNav } from "./PageflowNav";
import { HeroBanner } from "./HeroBanner";
import { ChapterHeader } from "./ChapterHeader";
import { HeroScene } from "./scenes/HeroScene";
import { LongformScene } from "./scenes/LongformScene";
import { ScrollyScene } from "./scenes/ScrollyScene";
import { MediaScene } from "./scenes/MediaScene";
import { ChartScene } from "./scenes/ChartScene";
import { QuoteScene } from "./scenes/QuoteScene";

export function Story({ story }: { story: StoryT }) {
  return (
    <article className="pageflow" data-theme={story.theme ?? "editorial-dark"}>
      <PageflowNav story={story} />
      <HeroBanner story={story} />
      {story.chapters.map((chapter) => (
        <section key={chapter.id} id={chapter.id} className="pageflow__chapter">
          <ChapterHeader chapter={chapter} />
          {chapter.scenes.map((scene) => (
            <SceneRenderer key={scene.id} scene={scene} story={story} />
          ))}
        </section>
      ))}
    </article>
  );
}

function SceneRenderer({ scene, story }: { scene: Scene; story: StoryT }) {
  switch (scene.type) {
    case "hero": return <HeroScene scene={scene} story={story} />;
    case "longform": return <LongformScene scene={scene} />;
    case "scrolly": return <ScrollyScene scene={scene} story={story} />;
    case "media": return <MediaScene scene={scene} story={story} />;
    case "chart": return <ChartScene scene={scene} story={story} />;
    case "quote": return <QuoteScene scene={scene} story={story} />;
  }
}
```

## Scene components

`components/scenes/HeroScene.tsx`:

```tsx
import type { Scene, Story } from "../../types/story";

type Props = { scene: Extract<Scene, { type: "hero" }>; story: Story };

export function HeroScene({ scene, story }: Props) {
  const src = scene.background ? `/stories/${story.slug}/${scene.background}` : undefined;
  return (
    <div id={scene.id} className="pageflow-scene pageflow-scene--hero">
      {src && <img src={src} alt={scene.background_alt ?? ""} className="pageflow-scene__bg" />}
      <div className="pageflow-scene__overlay">
        {scene.title && <h3>{scene.title}</h3>}
        {scene.subtitle && <p>{scene.subtitle}</p>}
      </div>
    </div>
  );
}
```

`components/scenes/LongformScene.tsx`:

```tsx
import ReactMarkdown from "react-markdown";
import type { Scene } from "../../types/story";

type Props = { scene: Extract<Scene, { type: "longform" }> };

export function LongformScene({ scene }: Props) {
  return (
    <div id={scene.id} className="pageflow-scene pageflow-scene--longform">
      <div className="prose">
        <ReactMarkdown>{scene.body}</ReactMarkdown>
      </div>
    </div>
  );
}
```

`components/scenes/ScrollyScene.tsx`:

```tsx
import type { Scene, Story } from "../../types/story";
import { StickyImageStory } from "../patterns/StickyImageStory";
import { MapStory } from "../patterns/MapStory";
import { VideoStory } from "../patterns/VideoStory";

type Props = { scene: Extract<Scene, { type: "scrolly" }>; story: Story };

export function ScrollyScene({ scene, story }: Props) {
  const base = `/stories/${story.slug}`;
  const beats = scene.beats.map((b) => ({
    ...b,
    image: b.image ? `${base}/${b.image}` : undefined,
    video: b.video ? `${base}/${b.video}` : undefined,
    poster: b.poster ? `${base}/${b.poster}` : undefined,
  }));

  switch (scene.pattern) {
    case "sticky-image-overlay":
    case "sticky-image-side":
      return <StickyImageStory beats={beats} variant={scene.pattern === "sticky-image-overlay" ? "overlay" : "side"} />;
    case "sticky-map":
      return <MapStory beats={beats} />;
    case "sticky-video":
      return <VideoStory beats={beats} />;
    default:
      // sticky-chart, image-sequence, horizontal-pin — zie patterns-react.md
      return <StickyImageStory beats={beats} variant="side" />;
  }
}
```

`components/scenes/MediaScene.tsx`:

```tsx
import type { Scene, Story } from "../../types/story";

type Props = { scene: Extract<Scene, { type: "media" }>; story: Story };

export function MediaScene({ scene, story }: Props) {
  const src = `/stories/${story.slug}/${scene.source}`;

  if (scene.format === "audio") {
    return (
      <figure id={scene.id} className="pageflow-scene pageflow-scene--media">
        <audio controls preload="none" src={src} />
        {scene.caption && <figcaption>{scene.caption}</figcaption>}
        {scene.transcript && (
          <details>
            <summary>Transcript</summary>
            <p>{scene.transcript}</p>
          </details>
        )}
      </figure>
    );
  }

  return (
    <figure id={scene.id} className="pageflow-scene pageflow-scene--media">
      <video
        controls
        preload="metadata"
        poster={scene.poster ? `/stories/${story.slug}/${scene.poster}` : undefined}
      >
        <source src={src} type="video/mp4" />
      </video>
      {scene.caption && <figcaption>{scene.caption}</figcaption>}
    </figure>
  );
}
```

`components/scenes/ChartScene.tsx`:

```tsx
import { useEffect, useRef } from "react";
import type { Scene, Story } from "../../types/story";

type Props = { scene: Extract<Scene, { type: "chart" }>; story: Story };

export function ChartScene({ scene, story }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    // Load your chart lib (Chart.js, Observable Plot, D3) and render into ref.current.
    // Example with Chart.js:
    //
    // import("chart.js/auto").then(({ default: Chart }) => {
    //   fetch(`/stories/${story.slug}/${scene.data_source}`)
    //     .then((r) => r.text())
    //     .then((csv) => parseAndRender(csv, ref.current, scene));
    // });
  }, [scene, story.slug]);

  return (
    <figure id={scene.id} className="pageflow-scene pageflow-scene--chart">
      <div ref={ref} className="chart__canvas" />
      {scene.caption && <figcaption>{scene.caption}</figcaption>}
    </figure>
  );
}
```

`components/scenes/QuoteScene.tsx`:

```tsx
import type { Scene, Story } from "../../types/story";

type Props = { scene: Extract<Scene, { type: "quote" }>; story: Story };

export function QuoteScene({ scene, story }: Props) {
  const bg = scene.background ? `/stories/${story.slug}/${scene.background}` : undefined;
  return (
    <aside
      id={scene.id}
      className="pageflow-scene pageflow-scene--quote"
      style={bg ? { backgroundImage: `url(${bg})` } : undefined}
    >
      <blockquote className="pageflow-quote">
        <p>&ldquo;{scene.text}&rdquo;</p>
        {scene.attribution && <cite>— {scene.attribution}</cite>}
      </blockquote>
    </aside>
  );
}
```

## Chapter header + nav

`components/ChapterHeader.tsx`:

```tsx
import type { Chapter } from "../types/story";

export function ChapterHeader({ chapter }: { chapter: Chapter }) {
  return (
    <header className="pageflow__chapter-header">
      {chapter.number !== undefined && (
        <span className="pageflow__chapter-num">Hoofdstuk {chapter.number}</span>
      )}
      <h2 className="pageflow__chapter-title">{chapter.title}</h2>
      {chapter.intro && <p className="pageflow__chapter-intro">{chapter.intro}</p>}
    </header>
  );
}
```

`components/PageflowNav.tsx`:

```tsx
"use client";
import { useEffect, useState } from "react";
import type { Story } from "../types/story";

export function PageflowNav({ story }: { story: Story }) {
  const nav = story.navigation;
  const [active, setActive] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!nav || nav.type === "none") return;
    const chapters = document.querySelectorAll(".pageflow__chapter");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -40% 0px" }
    );
    chapters.forEach((c) => io.observe(c));

    const onScroll = () => {
      const h = document.documentElement;
      setProgress((h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100);
    };
    if (nav.show_progress) window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [nav]);

  if (!nav || nav.type === "none") return null;

  return (
    <nav className={`pageflow-nav pageflow-nav--${nav.type}`} aria-label="Hoofdstukken">
      {nav.show_progress && (
        <div
          className="pageflow-nav__progress"
          role="progressbar"
          aria-valuenow={Math.round(progress)}
          style={{ ["--pct" as string]: `${progress}%` }}
        />
      )}
      <ol className="pageflow-nav__chapters">
        {story.chapters.map((ch) => (
          <li key={ch.id}>
            <a href={`#${ch.id}`} className={active === ch.id ? "is-active" : undefined}>
              {nav.show_chapter_titles ? ch.title : ch.number}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
```

## Usage

```tsx
// app/stories/[slug]/page.tsx (Next.js App Router)
import { Story } from "@/components/Story";
import storyData from "@/stories/de-lege-etalages.json";

export default function Page() {
  return <Story story={storyData} />;
}
```

YAML naar JSON: importeer met `yaml` package, of pre-converteer in een build-step naar `.json`.

```ts
// scripts/yaml-to-json.ts
import fs from "node:fs";
import yaml from "js-yaml";

for (const file of fs.readdirSync("./stories")) {
  if (file.endsWith(".yaml")) {
    const raw = fs.readFileSync(`./stories/${file}`, "utf8");
    const data = yaml.load(raw);
    fs.writeFileSync(`./stories/${file.replace(".yaml", ".json")}`, JSON.stringify(data, null, 2));
  }
}
```
