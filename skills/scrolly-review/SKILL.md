---
name: scrolly-review
description: >
  Deze skill moet gebruikt worden wanneer een gebruiker een scrollytelling-stuk klaar heeft en pre-publicatie QA wil. Triggers: "scrolly review", "scrolly QA", "scrolly check", "scrollytelling review", "5-gates scrolly", "scrollytelling toegankelijkheid", "scrollytelling performance". Levert een vijf-gates review-protocol (narratief, a11y, performance, UX, tekst) met checklists en concrete testinstructies.
version: 0.1.0
---

# Scrolly review — 5 gates

Geen enkel scrolly-stuk mag live zonder deze vijf gates. Niet als formaliteit, als gezonde zelfbescherming.

## Principe

Scrollytelling kan alles mooier maken én alles slechter. De meeste fouten komen niet uit de techniek maar uit keuzes die te laat worden getoetst. Elke gate vangt één soort fout op.

## De gates

| Gate | Vraag | Slagen voor deadline minus... |
|------|-------|-------------------------------|
| 1. Narratief | Klopt het verhaal ook zonder scroll? | 3 dagen |
| 2. Accessibility | Kan iedereen het lezen en bedienen? | 2 dagen |
| 3. Performance | Laadt het snel genoeg op zwak device? | 2 dagen |
| 4. UX | Voelt het natuurlijk, niet chaotisch? | 1 dag |
| 5. Tekst | Zijn er geen feitelijke of redactionele fouten? | 1 dag |

Liever meer afstand tot deadline dan minder. De tijdwinst zit in niet meer hoeven backporten.

## Gate 1: Narratief

Scroll is een wrapper. De inhoud moet op zichzelf staan.

**Test:** lees het stuk voor aan iemand (bij voorkeur de eindredacteur), maar voeg dan mentaal geen beeld toe. Alleen de tekst. Snappen ze het verhaal?

**Rood als:**
- Een beat zegt alleen "kijk dit" zonder eigen betekenis
- Beats zijn onderling uitwisselbaar (dan is er geen verhaal, alleen een reeks)
- Het slot voegt niks toe dat je niet in de intro al wist

**Groen als:**
- Elke beat brengt iets nieuws: feit, perspectief, spanningsboog
- De volgorde is niet omkeerbaar zonder betekenisverlies
- Aan het eind weet de lezer meer, niet alleen hetzelfde beeld

Details: `references/a11y-checklist.md` dekt dit niet. Lees ook `eindredacteur`-skill.

## Gate 2: Accessibility

Scrollytelling is notoir slecht toegankelijk. Neem geen shortcuts.

**Kernchecks:**

- [ ] **Keyboard-only navigatie werkt.** Tab focus door alle interactieve elementen. Pijltoetsen voor stepper-fallback.
- [ ] **Screen reader leest in logische volgorde.** Test met VoiceOver (Cmd+F5 op Mac) of NVDA (Windows).
- [ ] **Alle beelden hebben `alt`-text** die ook zonder visuele context betekenis heeft.
- [ ] **Videos hebben captions of transcripts.**
- [ ] **Audio heeft transcript.**
- [ ] **Contrast 4.5:1 voor normale tekst, 3:1 voor grote tekst** (WCAG 2.1 AA). Test met axe-core of Lighthouse.
- [ ] **`prefers-reduced-motion` werkt.** Zet aan via DevTools Rendering → Emulate CSS `prefers-reduced-motion: reduce`. Scrolly-animaties moeten uit of gereduceerd zijn. Sticky-gedrag mag weg, fallback is lineaire opbouw.
- [ ] **Focus-indicators zichtbaar** bij elk interactief element. Geen `outline: none` zonder vervanging.
- [ ] **Touch targets ≥44x44px** voor stepper-buttons.
- [ ] **Geen `div role="button"`.** Gebruik native `<button>`.
- [ ] **Chart heeft tabel-fallback of tekstuele samenvatting.**

Zie `references/a11y-checklist.md` voor volledige tests + tools.

## Gate 3: Performance

Scrolly's staan erom bekend dat ze zwaar zijn. Elke MB is een reden waarom iemand wegklikt.

**Metrics:**

| Metric | Target | Hoe meten |
|--------|--------|-----------|
| LCP (Largest Contentful Paint) | < 2.5s op 4G | Lighthouse, PageSpeed Insights |
| CLS (Cumulative Layout Shift) | < 0.1 | Lighthouse |
| INP (Interaction to Next Paint) | < 200ms | Chrome DevTools Performance |
| Totale transfer | < 2 MB (idealiter < 1 MB) | Network tab |
| Aantal requests | < 40 | Network tab |

**Kernchecks:**

- [ ] Afbeeldingen in WebP of AVIF, max 1920px breed voor hero, 1200px voor sticky content, 600px voor thumbnails.
- [ ] Lazy loading voor alle beelden onder de fold.
- [ ] Video in MP4 H.264 met `preload="metadata"`.
- [ ] GSAP/Scrollama alleen geladen op pagina's die het nodig hebben.
- [ ] Geen jQuery, geen legacy polyfills voor evergreen browsers.
- [ ] Critical CSS inline voor fold (optioneel).

Zie `references/performance-checklist.md`.

## Gate 4: UX

Voelt het natuurlijk? Of vecht de gebruiker tegen de scroll?

**Kernchecks:**

- [ ] **Geen scroll-hijack.** Scroll-snelheid volgt gewoon de scroll van de gebruiker. Geen snap-scroll tenzij uitdrukkelijk gewenst en getest.
- [ ] **Beats zijn niet te kort.** Minimaal 100-150vh per beat, anders haast-gevoel.
- [ ] **Beats zijn niet te lang.** Meer dan 400vh voelt als vastzitten.
- [ ] **Vignet of contrast-overlay** bij tekst op beeld, anders onleesbaar.
- [ ] **Sticky-sectie heeft duidelijke start en einde.** Geen "waar ben ik nu?".
- [ ] **Mobile test op echt device**, niet alleen DevTools. Sticky gedraagt zich anders op iOS Safari.
- [ ] **Touch-scroll voelt natuurlijk.** Geen momentum-vreemde patterns.
- [ ] **Progress-indicator indien sectie >4 beats.** Lezer moet weten hoeveel er nog komt.

Zie `references/ux-checklist.md`.

## Gate 5: Tekst

Laatste pass door eindredactie-filter.

**Kernchecks:**

- [ ] Feiten kloppen (bronnen gelinkt, datums correct).
- [ ] Namen en titels correct gespeld.
- [ ] Citaten letterlijk (of zichtbaar geparafraseerd).
- [ ] Bronnen in APA7 onderaan.
- [ ] Typografie consistent met huisstijl/gebruikersvoorkeuren.
- [ ] Alt-texts volledig en betekenisvol.
- [ ] Meta-description en OG-image gezet.
- [ ] URL-slug is leesbaar en blijvend.

Draai de `eindredacteur`-skill voor de volledige pass.

## Review-rapport

Na elke gate een korte status in een rapport:

```markdown
# Review: [slug]
Datum: 2026-05-15
Reviewer: [naam]

## Gate 1 narratief
✅ Beats staan op zichzelf. Overgang beat 3 naar 4 nog iets hard, pas aan.

## Gate 2 a11y
⚠️ Screen reader leest transcript-toggle niet als expandable. Aria-expanded toevoegen.
✅ Keyboard navigatie OK.
✅ prefers-reduced-motion werkt.

## Gate 3 performance
❌ LCP 3.1s. Hero-image niet geoptimaliseerd. WebP maken.

## Gate 4 UX
✅ Geen scroll-hijack.
⚠️ Beat 2 is te kort (80vh), uitbreiden naar 150vh.

## Gate 5 tekst
✅ Eindredactie-pass gedaan.

## Verdict
Niet live tot gate 2 en 3 fixes binnen.
```

## Welke skill voor welke gate

| Gate | Gerelateerde skill |
|------|---------------------|
| 1 | `eindredacteur`, `scrolly-plan` (terug naar concept) |
| 2 | Deze skill + externe axe-core |
| 3 | Deze skill + Lighthouse CLI |
| 4 | Deze skill + handmatige review |
| 5 | `eindredacteur` |

## References

- `references/a11y-checklist.md` — volledige accessibility-tests met tools
- `references/performance-checklist.md` — performance-budgets en profiling
- `references/ux-checklist.md` — UX-heuristieken specifiek voor scrolly
