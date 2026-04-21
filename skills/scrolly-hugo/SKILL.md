---
name: scrolly-hugo
description: >
  Deze skill moet gebruikt worden wanneer een gebruiker een scrollytelling-sectie wil implementeren in een Hugo theme. Triggers: "scrolly hugo", "scrollytelling in hugo", "sticky section hugo", "scrollama partial", "gsap scrolltrigger hugo theme", "scrolly shortcode", "scroll-driven sectie toevoegen". Levert Hugo partials, shortcodes en CSS die aansluiten op bestaande design tokens, GSAP ScrollTrigger en de leaf-bundle-conventie van het theme.
version: 0.1.0
---

# Scrollytelling in Hugo

Implementeer een scrolly-sectie in een Hugo theme. Referentie-implementatie op basis van GSAP ScrollTrigger en Lenis smooth scroll. Alle CSS-waarden gebruiken design tokens uit het actieve theme.

> **Let op:** De paden en token-namen in deze skill zijn gebaseerd op een referentie-theme. Pas ze aan voor je eigen theme-structuur en CSS custom properties.

## Wanneer Hugo kiezen

Kies Hugo als:
- Het verhaal publiceert op een Hugo-site
- Je het theme al beheert en tokens consistent wilt houden
- Content-first werkt: tekst staat in markdown, visuals in de leaf bundle
- SEO en performance uit de Hugo-pipeline nodig zijn (responsive-image partial)

Kies niet Hugo als:
- Je complexe state-management nodig hebt (React dan)
- Het een zeer lange multimedia-productie is met hoofdstukken (Pageflow-structuur)

## Architectuur in het theme

### Leaf bundle met scrolly front matter

Voeg aan een bestaand `content/tekst/{slug}/index.md` het volgende toe:

```yaml
---
title: "De eerste brief"
date: 2026-04-21
type: tekst
format: reportage
layout: scrolly
featured: true
weight: 10
description: "Reportage over huurbrieven in Arnhem-Noord."
featured_image: "cover.jpg"
cover_alt: "Handen die een brief openen"
scrolly:
  pattern: "sticky-image-overlay"   # of sticky-map, sticky-video, sticky-chart
  beats:
    - id: b01
      title: "Brief verschijnt"
      image: "01-hands-letter.jpg"
      alt: "Handen die brief openen"
      text: "Op 14 maart 2023 viel deze brief bij 847 huishoudens op de mat."
    - id: b02
      title: "De tekst"
      image: "02-letter-scan.jpg"
      alt: "Scan van brief"
      text: "Uw huurcontract wordt niet verlengd."
      variant: "pullquote"
    - id: b03
      title: "Gevolgen"
      image: "03-bewoner-portret.jpg"
      alt: "Bewoner kijkt voor zich uit"
      text: "Drie van hen vonden geen alternatief binnen de stad."
      source:
        text: "Eigen interview"
        date: "12 april 2026"
tags: ["huurrecht", "Arnhem"]
---

Gewoon artikel-tekst komt na de scrolly-sectie. Dit is long-form.
```

### Nieuwe layout: `layouts/tekst/scrolly.html`

Gebruik deze als layout-override voor tekst-items met `layout: scrolly`. Zie `references/partial-reference.md` voor de volledige implementatie.

### Nieuwe partial: `layouts/partials/scrolly-section.html`

Renderbare sticky-steps-sectie. Neemt de scrolly-data uit front matter of via shortcode-argumenten. Zie `references/partial-reference.md`.

### Nieuwe shortcode: `layouts/shortcodes/scrolly.html`

Voor het geval je binnen een normaal artikel een korte scrolly wilt inzetten zonder de hele pagina-layout te wijzigen. Gebruikt een JSON-fragment of refereert aan front matter.

```markdown
{{< scrolly pattern="sticky-image" beats="scrolly" >}}
```

## Implementatie-stappen

### Stap 1: Partial toevoegen

Kopieer `templates/hugo/scrolly-section.html` naar `themes/<jouw-theme>/layouts/partials/scrolly-section.html`.

### Stap 2: Layout-override aanmaken

Kopieer `templates/hugo/scrolly-layout.html` naar `themes/<jouw-theme>/layouts/<content-type>/scrolly.html`. Deze laadt de scrolly-section partial en daarna de reguliere content-flow.

### Stap 3: CSS toevoegen

Plak de inhoud van `templates/hugo/scrolly.css` in je theme-stylesheet (bijv. `themes/<jouw-theme>/assets/css/main.css`). Alle waarden gebruiken design tokens:

- `--bg-void`, `--bg-deep` voor dark-mode secties
- `--editorial-bg`, `--editorial-text` voor light-mode secties
- `--type-hero`, `--type-body`, `--type-quote` voor tekst-schalen
- `--space-*` voor spacing
- `--ease-default`, `--duration-slow` voor motion

Geen hardcoded hex, px, of fonts. Altijd tokens gebruiken.

### Stap 4: JavaScript toevoegen

Voeg `scrolly.js` toe als klein bestand in `themes/<jouw-theme>/assets/js/scrolly.js`, of breid bestaande `main.js` uit. Zorg dat GSAP ScrollTrigger geladen is (via CDN of npm).

### Stap 5: Shortcode toevoegen (optioneel)

Als je scrolly wilt kunnen inzetten binnen reguliere artikelen, kopieer `templates/hugo/scrolly-shortcode.html` naar `themes/<jouw-theme>/layouts/shortcodes/scrolly.html`.

### Stap 6: Dev server test

```bash
hugo server --buildDrafts
```

Controleer: scrolly laadt, triggers werken, tekst blijft leesbaar zonder JS, reduced-motion werkt.

## Accessibility vereisten

Voor elke scrolly-sectie:

1. **Tekst-track eerst renderen in DOM**. Screen reader leest in volgorde.
2. **`prefers-reduced-motion` respecteren**. Alle GSAP timelines krijgen `gsap.matchMedia()` wrapper. Bij reduced motion: geen tweens, alleen cuts.
3. **Toetsenbord-navigatie**. Bied een stepper-fallback (vorige/volgende beat) voor gebruikers zonder scroll-wheel.
4. **Alt-teksten**. `cover_alt` op hoofdafbeelding, `alt` per beat-image. Verplicht.
5. **Focus-indicators**. Alle interactieve elementen (stepper-buttons, beat-navigatie) krijgen zichtbare focus-ring (`--border-focus`).
6. **Contrast**. Tekst-overlays op fotos: WCAG AA 4.5:1. Gebruik een vignette-overlay met `--bg-void` aan 60% opacity als de foto te licht is.
7. **Touch targets**. 44x44px minimum voor alle interactieve elementen.

## Performance vereisten

1. **Responsive images via Hugo pipe**. Nooit originele 4000px foto's inline. Gebruik `{{ partial "responsive-image.html" }}`.
2. **Image-preloading voor sticky sections**. Preload de eerste 2-3 beat-images; lazy-load de rest.
3. **Video: poster + preload="metadata"**. Nooit full-video preload op mobiel.
4. **GSAP ScrollTrigger throttling**. Geen progress-callbacks met hoge frequentie als het niet hoeft.
5. **Lenis destroy bij unmount**. Theme handelt dit al af in `main.js`.

## Wat deze skill niet doet

- Geen narrative planning (scrolly-plan)
- Geen React (scrolly-react)
- Geen QA-pass op bestaande implementaties (scrolly-review)

## References

- `references/partial-reference.md` — volledige Hugo partial en shortcode code
- `references/token-mapping.md` — mapping van scrolly-elementen naar design tokens
- `references/dev-workflow.md` — stap-voor-stap van leeg theme naar werkende scrolly
