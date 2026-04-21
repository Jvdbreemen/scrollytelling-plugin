---
name: scrolly-patterns
description: >
  Deze skill moet gebruikt worden wanneer een gebruiker wil onderzoeken welke scrollytelling-libraries en voorbeelden relevant zijn voor hun project, of inspiratie zoekt uit bestaande werk. Triggers: "welke scrolly library", "voorbeelden scrollytelling", "scrolly vergelijking", "inspiratie scrollytelling", "basement scrollytelling", "scrollama voorbeeld", "pageflow voorbeeld", "the pudding scrollytelling". Levert een overzicht van zes onderzochte libraries (BSMNT, Scrollama, Pudding, Pageflow, WSJ TwoStep, buriedsignals) met sterktes, zwaktes, en wanneer welke te kiezen.
version: 0.1.0
---

# Scrollytelling patronen en libraries

Samenvatting van zes onderzochte libraries. Bedoeld als beslishulp bij keuze van library of pattern, en als pointer naar bronvoorbeelden.

## De zes libraries in één tabel

| Library | Taal/Stack | Benadering | Kernidee | Wanneer kiezen |
|---------|------------|-----------|----------|----------------|
| @bsmnt/scrollytelling | React + GSAP | Declaratieve componenten | `<Root>` wrapper die timeline deelt met `<Animation>` en `<Waypoint>` children | React-app, voorspelbare API gewenst, bereid extra dep te slikken |
| Scrollama | Vanilla JS | IntersectionObserver wrapper | Step enter/exit callbacks, framework-agnostisch | Hugo, plain HTML, minimale JS |
| The Pudding (how-to-implement) | Vanilla JS | Educatief + Scrollama | Scrollama-demos met best-practices commentaar | Leren van concrete patterns, copy-paste startpunt |
| Pageflow | Rails + React | CMS voor long-form | Chapters + Pages met custom page-types | Niet installeren, wel schema-idee lenen |
| WSJ TwoStep | Vanilla JS | Stepper zonder scroll | Prev/next knoppen, geen scroll-hijack | Accessibility-first, korte stukken, touch-zwak |
| buriedsignals/skills | SvelteKit | Helper-klassen | `ScrollyHelper` met Observer, `MapScrolly` met Mapbox | Inspiratie voor scene-klassen, Svelte-projecten |

## Per library

### 1. @bsmnt/scrollytelling

**Waar:** github.com/basementstudio/scrollytelling  
**Status:** Actief onderhouden door studio Basement, npm v0.1.x.  
**Voorbeeld in productie:** basement.studio/case-studies (eigen site).

**Wat je krijgt:**

```tsx
import { Root, Animation, Waypoint, Parallax } from "@bsmnt/scrollytelling";

<Root start="top top" end="bottom bottom">
  <Animation tween={{ target: ref, from: { opacity: 0 }, to: { opacity: 1 } }} start={0} end={20} />
  <Waypoint at={50} onCall={() => console.log("halfway")} />
  <Parallax tween={{ movementX: { value: 100 } }}>
    <img src="..." />
  </Parallax>
</Root>
```

**Onder de motorkap:** GSAP timeline + ScrollTrigger. Children registreren zich via Context. Start/end in percentages (0-100) binnen de Root.

**Sterktes:**
- Declaratief, leest als JSX
- Voorspelbaar: je denkt in percentages, niet pixels
- Ingebouwde Parallax en ImageSequenceCanvas
- Goed getypte TypeScript API

**Zwaktes:**
- Extra dependency naast GSAP
- Opaak: als iets niet werkt moet je in de source kijken
- Nog geen 1.0, API kan wijzigen

**Wanneer:** React-project, je wilt niet zelf de GSAP-timeline bekabelen.

### 2. Scrollama

**Waar:** github.com/russellsamora/scrollama  
**Status:** Stabiel, mature. Russell Samora (The Pudding).  
**Voorbeeld in productie:** Overal bij The Pudding, Reuters Graphics, Bloomberg.

**Wat je krijgt:**

```js
import scrollama from "scrollama";

const scroller = scrollama();

scroller
  .setup({
    step: ".step",
    offset: 0.5,
    debug: false,
  })
  .onStepEnter((response) => {
    // response: { element, index, direction }
    response.element.classList.add("is-active");
  })
  .onStepExit((response) => {
    response.element.classList.remove("is-active");
  });

window.addEventListener("resize", scroller.resize);
```

**Onder de motorkap:** IntersectionObserver. Geen animaties zelf, jij reageert op callbacks.

**Sterktes:**
- Klein (~5kb), geen dependencies
- Framework-agnostisch, werkt in Hugo, plain HTML, Svelte, Vue
- Battle-tested in duizenden stukken journalistiek
- Stabiele API sinds jaren

**Zwaktes:**
- Je moet zelf animeren (CSS transitions of GSAP)
- Geen ingebouwde patterns (sticky, horizontal pin)

**Wanneer:** Hugo, vanilla JS, je wilt alleen "welke stap is actief?" weten en verder zelf beslissen.

### 3. The Pudding: how-to-implement-scrollytelling

**Waar:** github.com/the-pudding/how-to-implement-scrollytelling  
**Type:** Educatieve repo, niet een library.

**Wat je krijgt:** Een reeks Observable-notebooks en demos die Scrollama gebruiken. Elke demo toont één pattern (sticky graphic, image swap, fade-in) met uitgebreid commentaar.

**Sterktes:**
- Didactisch, goed uitgelegd
- Copy-paste snippets die net werken
- Inclusief accessibility-overwegingen

**Wanneer:** Je leert scrollytelling voor het eerst, of zoekt een voorbeeld voor een specifiek pattern.

### 4. Pageflow

**Waar:** github.com/codevise/pageflow  
**Status:** Actief, Duitse CMS ontwikkeld door codevise en Erster Weltkrieg Museum.  
**Gebruik:** ARD, WDR, German public media voor long-form docu's.

**Wat je krijgt:** Een Rails-engine met admin-UI waarin redacteuren chapters en pages samenstellen. Pages zijn van custom types (background image, video, audio, quote, etc.) met eigen React-rendering.

**Sterktes:**
- Chapter/scene-mental-model is sterk voor 10+ minuten verhalen
- Redacteur-workflow is bewezen
- Inspiratie voor schema-first benadering (zie `scrolly-pageflow`)

**Zwaktes:**
- Rails-stack is zwaar voor een enkel verhaal
- Volledige installatie alleen zinnig voor redacties die tientallen verhalen per jaar maken

**Wanneer:** Nooit direct installeren voor kleine projecten. Wel lenen: de chapter/scene-structuur.

### 5. WSJ TwoStep

**Waar:** github.com/WSJ/two-step (gearchiveerd 2023)  
**Status:** Archived. Niet actief ontwikkeld, maar ideeën blijven relevant.

**Wat je krijgt:** Een knoppen-gestuurde stepper: lezer klikt Volgende en Vorige om door stappen te gaan. Geen scroll-hijack.

**Waarom het goed is:** WSJ bouwde dit na onderzoek dat aantoonde dat veel lezers (vooral op mobiel met zwakke sensors) scrollytelling als frustrerend ervaren. Stepper is:
- Perfect toegankelijk (knoppen, keyboard, screen reader)
- Werkt bij `prefers-reduced-motion`
- Voorspelbaar op elke device

**Wanneer:** Kort stuk (3-7 stappen), toegankelijkheid top-priority, of als fallback wanneer reduced motion aan staat.

### 6. buriedsignals/skills

**Waar:** github.com/buriedsignals/skills  
**Stack:** SvelteKit.

**Wat je krijgt:** Twee helper-klassen die de Svelte-devs hergebruiken:

```ts
// ScrollyHelper.ts
class ScrollyHelper {
  private observer: IntersectionObserver;
  private onEnter: (index: number) => void;

  constructor(steps: NodeListOf<Element>, onEnter: (i: number) => void) {
    this.onEnter = onEnter;
    this.observer = new IntersectionObserver(this.handle, { threshold: 0.5 });
    steps.forEach((s) => this.observer.observe(s));
  }

  private handle = (entries: IntersectionObserverEntry[]) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        const idx = Array.from(e.target.parentNode!.children).indexOf(e.target);
        this.onEnter(idx);
      }
    });
  };

  destroy() { this.observer.disconnect(); }
}
```

**En:** `MapScrolly` met Mapbox fly-to per stap, `NoticeMosaic` met document-grid patronen.

**Wanneer:** Svelte-project, of inspiratie voor hoe je scene-klassen kunt structureren. De code is duidelijk en klein.

## Beslisboom

**Hugo theme?** -- `scrolly-hugo`-skill, Scrollama-achtige IntersectionObserver, geen React-library.

**Next.js / CRA / Vite React?**
- Kort & eenvoudig → eigen primitives uit deze plugin (zie `scrolly-react`)
- Langdurig project, team kent React → `@bsmnt/scrollytelling` of eigen primitives
- Hybride → BSMNT voor basis, eigen patterns erbovenop

**Long-form met hoofdstukken?** → `scrolly-pageflow`-schema, gerenderd in Hugo of React.

**A11y top-priority of kort stuk?** → WSJ TwoStep-achtige stepper, geen scroll-hijack.

**Svelte?** → Leen `ScrollyHelper`-patroon van buriedsignals.

## Wat ontbreekt in alle libraries

Geen enkele library dekt dit:
- `prefers-reduced-motion` automatisch respecteren en een stepper-fallback leveren. Dat moet je zelf bouwen. Zie `scrolly-react/references/patterns-react.md` → `StepperStory`.
- Mapbox/Leaflet-integratie. BSMNT heeft het niet, Scrollama laat het aan jou over. Zie `scrolly-react/references/patterns-react.md` → `MapStory`.
- Schema-validatie voor long-form. Pageflow heeft zijn eigen schema in de database, niet als standalone JSON Schema. Zie `scrolly-pageflow/references/schema.md`.

Deze plugin vult die gaten.

## References

- `references/library-deep-dives.md` — langere beschrijvingen per library
- `references/pattern-catalog.md` — mapping van pattern naar library naar code-voorbeeld
