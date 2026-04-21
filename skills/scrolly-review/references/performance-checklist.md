# Performance-checklist voor scrollytelling

Scrolly's zijn beeld-zwaar en vaak traag. Hier concrete grenzen en hoe je ze haalt.

## Budgets

| Metric | Target | Harde grens |
|--------|--------|-------------|
| LCP (Largest Contentful Paint) | < 2.5s | < 4.0s |
| CLS (Cumulative Layout Shift) | < 0.1 | < 0.25 |
| INP (Interaction to Next Paint) | < 200ms | < 500ms |
| FCP (First Contentful Paint) | < 1.8s | < 3.0s |
| TBT (Total Blocking Time) | < 200ms | < 600ms |
| Totale transfer | < 1 MB | < 2 MB |
| Totale requests | < 30 | < 50 |
| JS bundle (zonder vendor) | < 150 KB | < 300 KB |

## Images

**Formaat:**
- WebP (universeel ondersteund in 2026)
- AVIF als je < Safari 16 niet hoeft te ondersteunen
- JPG/PNG fallback alleen indien kritisch

**Quality:**
- Hero: 85
- Sticky content: 85
- Thumbnails: 75-80

**Afmetingen (max):**
- Hero full-bleed: 1920×1080
- Sticky content: 1200×800
- Portret-beeld in tekst: 800×1200
- Thumbnail: 600×400
- Social OG: 1200×630

**Responsive delivery:**
```html
<picture>
  <source type="image/avif" srcset="img-600.avif 600w, img-1200.avif 1200w, img-1920.avif 1920w" />
  <source type="image/webp" srcset="img-600.webp 600w, img-1200.webp 1200w, img-1920.webp 1920w" />
  <img src="img-1200.jpg" srcset="img-600.jpg 600w, img-1200.jpg 1200w" sizes="(max-width: 800px) 100vw, 1200px" loading="lazy" decoding="async" alt="..." />
</picture>
```

**Hugo heeft dit al.** Gebruik de `responsive-image.html` partial uit je theme.

## Video

- MP4 H.264 voor universele support (H.265/AV1 later)
- `preload="metadata"` tenzij autoplay op hero
- `poster` attribuut om placeholder te tonen
- Niet meer dan één autoplay-video per pagina
- Dimensies matchen render-grootte (geen 4K video's voor 1080px display)

Compressie via ffmpeg:
```bash
ffmpeg -i input.mov -c:v libx264 -crf 23 -preset medium -c:a aac -b:a 128k -movflags +faststart output.mp4
```

`faststart` zet moov-atom vooraan → speelt eerder af.

## JS

- GSAP ScrollTrigger alleen laden op pagina's met scrolly. Hugo conditioneel:
  ```html
  {{ if .Params.has_scrolly }}
    <script src="/js/gsap-scrolltrigger.js" defer></script>
  {{ end }}
  ```
- React: dynamisch importeren
  ```tsx
  const ScrollyScene = dynamic(() => import("./ScrollyScene"), { ssr: false });
  ```
- Geen jQuery in nieuwe code.
- Geen polyfills voor evergreen (ES2020+).

## CSS

- Kritiek-path CSS inline voor first paint (optioneel maar scheelt 100-200ms).
- Rest lazy via `<link rel="preload" as="style" onload="this.rel='stylesheet'">` (progressive enhancement).
- `font-display: swap` voor webfonts.
- Minimaliseer `@import` statements, bundel alles.

## Lazy loading

- Alle `<img>` onder de fold: `loading="lazy"` + `decoding="async"`.
- Embeds (YouTube, Vimeo, Mapbox): facade-pattern — placeholder-image die op click de echte embed laadt.
- Scrolly-section onder de fold: niet initialiseren tot IntersectionObserver triggert.

## Netwerk-profielen testen

Chrome DevTools → Network → Throttling:
- Fast 4G (13 Mbps down) — grondig
- Slow 4G (0.4 Mbps down) — stress-test
- Offline — check dat page-transities niks onherstelbaars doen

Throttle tegelijk CPU: DevTools → Performance → CPU 4x slowdown.

## Meten

**Lighthouse CLI:**
```bash
lighthouse https://jouw-site.nl/stories/jouw-story \
  --emulated-form-factor=mobile \
  --throttling-method=devtools \
  --output=html --output-path=./lighthouse.html
```

**PageSpeed Insights:** pagespeed.web.dev

**WebPageTest:** webpagetest.org (gratis tier, eerste test kan lang duren)

**Chrome UX Report (CrUX):** real-user-metrics op grote sites via crux.run

## Playwright performance-test

```ts
test("LCP onder 2.5s", async ({ page }) => {
  await page.goto("/stories/demo");
  const lcp = await page.evaluate(() => new Promise((resolve) => {
    new PerformanceObserver((list) => {
      const entries = list.getEntries();
      resolve(entries[entries.length - 1].startTime);
    }).observe({ type: "largest-contentful-paint", buffered: true });
  }));
  expect(lcp).toBeLessThan(2500);
});
```

## Veelvoorkomende sluipmoordenaars

- Hero-image niet geoptimaliseerd → LCP schiet omhoog.
- Google Fonts zonder `display=swap` → onzichtbare tekst (FOIT).
- Mapbox-script op pagina's zonder kaart (import leak).
- GSAP full bundle ipv. tree-shake ScrollTrigger.
- Image sequence van 60 PNG's à 200KB = 12 MB page weight.
- Video preload="auto" = honderden MB bij mobiele gebruiker.
- Meerdere kopieën van zelfde image in srcset (verkeerde Hugo-pipe).
