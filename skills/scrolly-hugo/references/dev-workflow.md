# Dev workflow

Stap-voor-stap: van leeg theme naar werkende scrolly-pagina.

## Pre-check

```bash
cd /pad/naar/je-hugo-project
git status                    # schone working tree
hugo version                  # Hugo 0.x
ls themes/<jouw-theme>/layouts/partials/  # theme aanwezig
```

## Stap 1: Branch aanmaken

```bash
git checkout -b scrolly-feature
```

Backlog-taak aanmaken:

```bash
backlog task create "Scrollytelling: eerste sectie 'de eerste brief'" \
  -d "Scrolly-sectie binnen bestaande reportage. Pattern: sticky-image-overlay. 4 beats." \
  --ac "Partial scrolly-section.html aanwezig" \
  --ac "Layout tekst/scrolly.html aanwezig" \
  --ac "CSS aan main.css toegevoegd, alleen tokens gebruikt" \
  --ac "JS scrolly.js toegevoegd en geladen" \
  --ac "Front matter voorbeeld in content/tekst/<slug>/index.md" \
  --ac "Hugo build: 0 errors, 0 warnings" \
  --ac "Reduced-motion getest" \
  --ac "Mobile breakpoint 375px, 768px, 1024px getest"
```

## Stap 2: Files kopieren uit plugin

Plugin-templates staan in `projects/scrollytelling-plugin/templates/hugo/`. Kopieer:

```bash
cp /pad/naar/scrollytelling-plugin/templates/hugo/scrolly-section.html \
   themes/<jouw-theme>/layouts/partials/scrolly-section.html

cp /pad/naar/scrollytelling-plugin/templates/hugo/scrolly-layout.html \
   themes/<jouw-theme>/layouts/tekst/scrolly.html

cp /pad/naar/scrollytelling-plugin/templates/hugo/scrolly-shortcode.html \
   themes/<jouw-theme>/layouts/shortcodes/scrolly.html

cp /pad/naar/scrollytelling-plugin/templates/hugo/scrolly.js \
   themes/<jouw-theme>/assets/js/scrolly.js
```

CSS append:

```bash
cat /pad/naar/scrollytelling-plugin/templates/hugo/scrolly.css \
  >> themes/<jouw-theme>/assets/css/main.css
```

## Stap 3: JS includen

Voeg aan het einde van `themes/<jouw-theme>/assets/js/main.js` toe:

```js
import './scrolly.js';
```

Of als je geen bundler gebruikt, laadt het via een `{{ $scrollyJS := resources.Get "js/scrolly.js" | resources.Minify }}<script src="{{ $scrollyJS.RelPermalink }}" defer></script>` in baseof.html.

## Stap 4: Content front matter uitbreiden

Open het content-item:

```bash
code content/tekst/de-eerste-brief/index.md
```

Voeg toe:

```yaml
layout: scrolly
scrolly:
  pattern: sticky-image-overlay
  beats:
    - id: b01
      title: "Brief verschijnt"
      image: "01.jpg"
      alt: "Handen openen envelop"
      text: "Op 14 maart 2023 viel deze brief bij 847 huishoudens op de mat."
    - id: b02
      ...
```

Zorg dat `01.jpg`, `02.jpg` etc. als Hugo resources in de leaf bundle staan (`content/tekst/de-eerste-brief/01.jpg`).

## Stap 5: Dev server

```bash
hugo server --buildDrafts
```

Open http://localhost:1313/tekst/de-eerste-brief/

Check:

- Sticky visual blijft staan tijdens scrollen
- Tekst-boxes verschijnen en verdwijnen soepel
- Stepper-pill onderaan werkt met knoppen
- Stepper-counter telt correct
- Tab-key navigeert naar prev/next buttons
- In Firefox: disable JS en herlaad. Pagina moet leesbaar zijn.
- Check `prefers-reduced-motion: reduce` via DevTools emulation

## Stap 6: Responsive check

Test op 375px, 768px, 1024px, 1440px. Op mobiel switcht layout automatisch via de `@media (max-width: 768px)` rule.

## Stap 7: Quality gates

```bash
# 0 errors, 0 warnings
hugo

# Geen inline styles
grep -rn 'style="' themes/<jouw-theme>/layouts/ | grep -v 'style="--'

# Lighthouse (indien geinstalleerd)
lighthouse http://localhost:1313/tekst/de-eerste-brief/ \
  --output=html --output-path=./lighthouse-scrolly.html --view
```

Gewenste scores: Performance > 85, Accessibility = 100, Best Practices > 90.

## Stap 8: Backlog afronden

```bash
backlog task edit <id> --check-ac 1 --check-ac 2 --check-ac 3 --check-ac 4 --check-ac 5 --check-ac 6 --check-ac 7 --check-ac 8
backlog task edit <id> --final-summary "Scrolly-sectie geimplementeerd. Partial + layout + shortcode + CSS + JS. Getest reduced-motion, keyboard, 4 breakpoints. Lighthouse a11y 100."
backlog task edit <id> -s Done
```

## Stap 9: Commit + PR

```bash
git add .
git commit -m "scrolly: add sticky-image-overlay pattern

- partial: scrolly-section.html
- layout: tekst/scrolly.html
- shortcode: scrolly.html
- CSS: scrolly.* classes, tokens only
- JS: IntersectionObserver step tracking + GSAP enhancement
- content: de-eerste-brief uses layout: scrolly

Accessibility: reduced-motion handled, keyboard nav via stepper,
alt-texts per beat-image, contrast AA+."
```

## Troubleshooting

### Sticky werkt niet

Check:
- Parent heeft geen `overflow: hidden`. Gebruik `overflow-x: clip` op body.
- `.scrolly__visual` heeft `position: sticky` + `top: 0`.
- Sectie `.scrolly` heeft `isolation: isolate`.

### Images laden niet

Check Hugo resources call:
- Path in front matter is relatief aan leaf bundle: `"01.jpg"` niet `"/images/01.jpg"`.
- `.Resources.GetMatch` returned iets. Log met `{{ warnf "%#v" $img }}`.

### GSAP errors

Check of ScrollTrigger geladen is. In head.html:

```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js" defer></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js" defer></script>
```

En in scrolly.js wacht op load:

```js
window.addEventListener('load', initScrolly);
```

### Reduced-motion werkt niet

Check in browser DevTools -> Rendering -> Emulate CSS media -> prefers-reduced-motion: reduce.
Visual-slots moeten cuts tonen, geen fades.
