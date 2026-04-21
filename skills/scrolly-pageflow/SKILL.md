---
name: scrolly-pageflow
description: >
  Deze skill moet gebruikt worden wanneer een gebruiker een lange-vorm multimedia verhaal wil structureren met hoofdstukken en scenes, in Pageflow-stijl. Triggers: "pageflow", "chapters scenes", "lange-vorm scrolly", "multimedia longform", "hoofdstukken format", "scroll documentaire", "interactief essay structuur". Levert een content-first JSON/YAML-schema voor chapter/scene structuur, renderers voor Hugo en React, en werkwijze voor productie van lange interactieve stukken.
version: 0.1.0
---

# Pageflow-stijl structuur

Pageflow (codevise/pageflow) is een Rails CMS voor lange-vorm multimedia. Zware stack, niet voor iedereen praktisch. Deze skill levert het conceptuele format, ontkoppeld van Rails: een content-first schema voor chapters en scenes dat je kunt renderen in Hugo of React zonder de Pageflow-engine zelf te draaien.

## Wanneer dit pattern kiezen

Kies chapters/scenes als:
- Verhaal duurt 10+ minuten lezen
- Duidelijke hoofdstuk-indeling (thematisch, chronologisch, locatie-gebaseerd)
- Meerdere scrolly-patterns afgewisseld met reguliere tekst
- Navigatie tussen delen belangrijk is (lezer wil hoofdstuk X kunnen overslaan)

Kies niet als:
- Verhaal < 5 min leestijd (te zware structuur)
- Een enkele pattern voldoende is (gebruik direct scrolly-hugo of scrolly-react)

## Schema

### Top-level: story

```yaml
story:
  slug: "de-lege-etalages"
  title: "De lege etalages van Arnhem"
  subtitle: "Hoe een winkelstraat leegliep"
  authors:
    - name: "Jim van den Breemen"
      role: "reportage"
    - name: "..."
      role: "fotografie"
  date: "2026-05-15"
  reading_time_min: 14
  cover:
    image: "cover.jpg"
    alt: "..."
  theme: "editorial-dark"
  chapters:
    - ...
```

### Chapter

```yaml
- id: ch-01
  title: "De straat"
  number: 1
  intro: "In het Spijkerkwartier staan 18 panden leeg."
  scenes:
    - ...
```

### Scene (unit of rendering)

```yaml
- id: sc-01-01
  type: hero                # hero | scrolly | longform | media | chart | quote
  pattern: sticky-image-overlay   # applicable if type=scrolly
  background: "01.jpg"
  data:
    ...
```

## Scene-types

### `hero`

Opening beeld + titel. Niet scroll-gedreven zelf, maar leidt in.

```yaml
- id: hero
  type: hero
  background: "hero.jpg"
  background_alt: "Arnhem centrum in de avond, lege etalages"
  title: "De lege etalages van Arnhem"
  subtitle: "14 minuten leestijd"
```

### `scrolly`

Sticky scroll-driven sectie. Verwijst naar een pattern uit scrolly-plan.

```yaml
- id: sc-map
  type: scrolly
  pattern: sticky-map
  background: map-arnhem
  beats:
    - id: b01
      location: { lng: 5.90, lat: 51.98, zoom: 13 }
      text: "Arnhem, 2019: 9 leegstaande panden."
    - id: b02
      location: { lng: 5.90, lat: 51.98, zoom: 14 }
      text: "2024: 47 panden."
```

### `longform`

Reguliere tekst-flow. Markdown body.

```yaml
- id: sc-context
  type: longform
  body: |
    Dit hoofdstuk schetst de context. Na de leegstandspiek in 2012...
    (normale markdown-tekst)
```

### `media`

Losse audio of video speler, niet scroll-gedreven.

```yaml
- id: sc-audio-interview
  type: media
  format: audio
  source: "yvonne-interview.mp3"
  duration_sec: 287
  transcript: "transcripts/yvonne.md"
  caption: "Yvonne (62), bewoner sinds 1998."
```

### `chart`

Data-visualisatie, statisch of sticky.

```yaml
- id: sc-prices
  type: chart
  chart_type: line
  data_source: "data/huurprijzen.csv"
  x: year
  y: avg_price_eur_m2
  annotations:
    - at: 2023
      text: "Wetswijziging"
  caption: "Bron: CBS Statline, 2026"
```

### `quote`

Full-bleed citaat-pagina tussen hoofdstukken.

```yaml
- id: sc-quote
  type: quote
  text: "Ik doe alles online nu. Maar ik mis het zwaaien."
  attribution: "Yvonne, bewoner"
  background: "quote-bg.jpg"
```

## Rendering

### In Hugo

Zet het schema in `data/stories/de-lege-etalages.yaml`. Bouw een pagina-layout die de scenes itereert en per type de juiste partial aanroept.

```html
{{ $story := .Site.Data.stories.de-lege-etalages }}
<article class="pageflow-story">
  {{ partial "pageflow/hero.html" $story }}
  {{ range $chapter := $story.chapters }}
    <section class="pageflow-chapter">
      {{ range $scene := $chapter.scenes }}
        {{ partial (printf "pageflow/scene-%s.html" $scene.type) $scene }}
      {{ end }}
    </section>
  {{ end }}
</article>
```

Per scene-type een partial (`pageflow/scene-hero.html`, `pageflow/scene-scrolly.html`, etc). Zie `references/hugo-renderer.md`.

### In React

Scene-dispatcher:

```tsx
import { HeroScene, ScrollyScene, LongformScene, MediaScene, ChartScene, QuoteScene } from "./scenes";

function Story({ story }: { story: StorySchema }) {
  return (
    <article>
      <HeroScene {...story.cover} title={story.title} subtitle={story.subtitle} />
      {story.chapters.map((ch) => (
        <section key={ch.id}>
          {ch.scenes.map((scene) => {
            switch (scene.type) {
              case "hero": return <HeroScene key={scene.id} {...scene} />;
              case "scrolly": return <ScrollyScene key={scene.id} {...scene} />;
              case "longform": return <LongformScene key={scene.id} {...scene} />;
              case "media": return <MediaScene key={scene.id} {...scene} />;
              case "chart": return <ChartScene key={scene.id} {...scene} />;
              case "quote": return <QuoteScene key={scene.id} {...scene} />;
            }
          })}
        </section>
      ))}
    </article>
  );
}
```

Zie `references/react-renderer.md` voor volledige scene-component code.

## Chapter navigatie

Lange verhalen vragen chapter-navigatie: sticky chapter-bar bovenin of zijnavigatie, met actieve-chapter-highlighting via IntersectionObserver.

Schema voor navigatie:

```yaml
navigation:
  type: top-bar       # top-bar | side-dots | none
  show_progress: true
  show_chapter_titles: true
```

## Content-first workflow

1. Schrijf het hele verhaal als longform markdown (zonder scrolly). Laat eindredacteur het lezen.
2. Markeer waar scrolly-secties passen (meestal op visuele piekmomenten).
3. Vul het schema in: elke scene krijgt een ID, type, en minimum data.
4. Pas tekst aan beats aan (per beat 1-2 zinnen).
5. Rendering-keuze: Hugo voor SEO + jouw theme, React voor maatwerk.

## Wat deze skill niet doet

- Geen Rails Pageflow installatie (die wil je niet voor een enkel verhaal)
- Geen scroll-animaties schrijven (dat doen scrolly-hugo/scrolly-react)
- Geen QA (scrolly-review)

## References

- `references/schema.md` — volledig JSON Schema voor validatie
- `references/hugo-renderer.md` — Hugo partials per scene-type
- `references/react-renderer.md` — React scene-components
- `references/voorbeeld-story.yaml` — compleet voorbeeld, 4 hoofdstukken
