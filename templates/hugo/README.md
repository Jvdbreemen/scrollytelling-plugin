# Hugo templates

Kopieer in jouw Hugo-project op de volgende paden:

| Bestand hier | Doelpad in Hugo-project |
|--------------|-------------------------|
| `scrolly-layout.html` | `themes/<theme>/layouts/tekst/scrolly.html` |
| `scrolly-section.html` | `themes/<theme>/layouts/partials/scrolly-section.html` |
| `scrolly-shortcode.html` | `themes/<theme>/layouts/shortcodes/scrolly.html` |
| `scrolly.js` | `themes/<theme>/assets/js/scrolly.js` |
| `scrolly.css` | Append aan `themes/<theme>/assets/css/main.css` |

## Gebruik in content

`content/tekst/<slug>/index.md`:

```yaml
---
title: "De lege etalages"
date: 2026-05-15
layout: scrolly
slug: de-lege-etalages
subtitle: "Hoe een winkelstraat leegliep"
reading_time_min: 14
hero_image: stories/de-lege-etalages/cover.jpg
hero_alt: Verlaten winkelgalerij bij avond
authors:
  - name: Auteur Naam
    role: reportage
beats_intro:
  - id: b01
    image: "01-straat.jpg"
    alt: Overzicht straat
    text: "In 2014 waren er zes lege panden."
  - id: b02
    image: "02-detail.jpg"
    alt: Leegstaand pand close-up
    text: "In 2024 zijn er negenenveertig."
---

## Hoofdstuk 1

Normale tekst.

{{< scrolly pattern="sticky-image-side" data="beats_intro" >}}

Meer tekst.
```

## Design tokens

Alle waarden in `scrolly.css` gebruiken CSS custom properties van het theme:
`--bg-void`, `--text-primary`, `--type-body`, `--space-*`, `--ease-default`, enz.

Als je een ander theme gebruikt, pas de tokens aan of definieer equivalenten op `:root`.
