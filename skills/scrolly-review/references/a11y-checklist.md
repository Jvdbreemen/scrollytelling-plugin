# Accessibility-checklist voor scrollytelling

Concrete tests, tools, commando's. Alles WCAG 2.1 AA of beter.

## Tools

| Tool | Doel | Installatie |
|------|------|-------------|
| axe DevTools | Browser-audit, meeste dekking | Chrome/Firefox extension, gratis |
| @axe-core/playwright | Geautomatiseerd in tests | `npm i -D @axe-core/playwright` |
| Lighthouse | Audit-rapport incl. a11y-score | Ingebouwd in Chrome DevTools |
| VoiceOver | Screen reader Mac | Cmd+F5 |
| NVDA | Screen reader Windows | nvaccess.org |
| Keyboard only | Navigatie zonder muis | Tab/Shift+Tab/Enter/Space/pijlen |

## Pre-flight

Voordat je de tests draait, zet aan:

```
Chrome DevTools → More Tools → Rendering
- Emulate CSS prefers-reduced-motion: reduce
- Emulate CSS prefers-color-scheme: dark (en light)
- Disable local fonts (check font-fallback)
```

## Tekst en contrast

- [ ] Body-tekst contrast ≥ 4.5:1 tegen achtergrond
- [ ] Grote tekst (≥18pt regular of 14pt bold) contrast ≥ 3:1
- [ ] Tekst op foto-overlay: vignet of gradient laag die contrast garandeert
- [ ] Focus-ring contrast ≥ 3:1 tegen achtergrond én tegen element
- [ ] Captions op video contrast ≥ 4.5:1

**Test:**
- axe DevTools → Analyze
- Handmatig bij scrolly: scroll door het stuk, check op elke beat

## Beelden en media

- [ ] Elke `<img>` heeft `alt`. Decoratieve beelden: `alt=""`.
- [ ] Sticky background-beelden: `alt` beschrijft wat belangrijk is voor dat beat (niet "foto van een straat" maar "verlaten winkelstraat in avond, lantaarn aan").
- [ ] `<video>` heeft `<track kind="captions">` of een transcript onder de video.
- [ ] `<audio>` heeft transcript.
- [ ] Chart heeft een `<figcaption>` met samenvatting van de trend. Bij voorkeur ook een `<table>` alternatief (hidden voor visueel, beschikbaar voor screen reader via `aria-describedby` of een `<details>`).

## Beweging

- [ ] `prefers-reduced-motion: reduce` detecteert door CSS + JS
  ```css
  @media (prefers-reduced-motion: reduce) {
    .scrolly-beat { transition: none; }
    .scrolly-sticky { position: static; }
  }
  ```
  ```js
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) { /* render simpele lineaire versie */ }
  ```
- [ ] Geen autoplay van video met geluid.
- [ ] Auto-animaties (decoratief) kunnen gepauzeerd worden of duren max 5s.
- [ ] Geen flits-effecten in >3Hz range (seizure-risico).

## Navigatie

- [ ] Keyboard-only complete doorloop mogelijk (Tab, Shift+Tab, Enter, Space, pijlen voor stepper).
- [ ] Focus-indicators altijd zichtbaar.
- [ ] `Skip to main content`-link bovenaan.
- [ ] Logische tab-volgorde (volgorde in DOM = visuele volgorde).
- [ ] Stepper-buttons: native `<button>`, met `aria-label` als tekst alleen een icon is.
- [ ] Progress-indicator: `role="progressbar"` met `aria-valuenow/min/max`.

## Screen reader

- [ ] VoiceOver leest alles in leesbare volgorde
- [ ] Sticky-sectie: tekst moet NA of DOOR de visual gelezen worden, niet in de lucht
  - Goed: DOM-volgorde = beat1-text, beat1-visual (hidden for SR), beat2-text, ...
  - Met `aria-hidden="true"` op sticky visuals waar de info in alt of in beat-text al staat
- [ ] Landmark-regions: `<main>`, `<article>`, `<aside>`, `<nav>` correct gebruikt
- [ ] Koppen-hiërarchie: één `<h1>` per pagina, daarna `<h2>`, `<h3>` zonder gaten

**Test VoiceOver:**
```
Cmd+F5 (VoiceOver aan)
VO+A (lees alles vanaf cursor)
VO+rechts (volgende item)
VO+U (navigator: H voor headings, L voor links)
```

## Formulieren / interactieve elementen

- [ ] Elke input heeft `<label>`.
- [ ] Error-states hebben `aria-invalid="true"` en `aria-describedby` naar foutmelding.
- [ ] Toggles (expand/collapse): `<button aria-expanded="true|false">`.

## Geautomatiseerde test (Playwright)

```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("scrolly page passes WCAG AA", async ({ page }) => {
  await page.goto("/stories/de-lege-etalages");
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(results.violations).toEqual([]);
});
```

## Lighthouse CLI

```bash
npm i -g lighthouse
lighthouse https://jouw-site.nl/stories/jouw-story \
  --only-categories=accessibility \
  --output=html \
  --output-path=./lighthouse-a11y.html
```

Target: score 95+.

## Manuele laatste check

- Ga zelf met TAB door het hele stuk.
- Zet VoiceOver aan, luister 2-3 minuten.
- Rol het stuk uit op een oude iPhone of Samsung.
- Test met browser-zoom op 200%.

Als één van deze vier ongemakkelijk voelt, iets klopt niet.
