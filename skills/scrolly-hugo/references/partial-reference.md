# Hugo partial reference

Volledige code voor de drie theme-bestanden die een scrolly-sectie mogelijk maken in een Hugo theme.

## 1. Layout-override — `layouts/tekst/scrolly.html`

Laadt de scrolly-sectie bovenaan, daarna normale artikel-content.

```html
{{ define "main" }}
{{/* Scrolly-sectie als front matter.scrolly aanwezig is */}}
{{ with .Params.scrolly }}
  {{ partial "scrolly-section.html" (dict "scrolly" . "page" $) }}
{{ end }}

{{/* Reguliere artikel-content */}}
<article class="editorial-article">
  <header class="editorial-header">
    <h1 class="editorial-title">{{ .Title }}</h1>
    {{ with .Params.description }}<p class="editorial-lead">{{ . }}</p>{{ end }}
  </header>

  <div class="editorial-content">
    {{ .Content }}
  </div>

  {{ with .Params.tags }}
  <ul class="editorial-tags">
    {{ range . }}<li class="tag tag-c">{{ . }}</li>{{ end }}
  </ul>
  {{ end }}
</article>
{{ end }}
```

## 2. Partial — `layouts/partials/scrolly-section.html`

Renderbare sticky-steps-sectie. Neemt een `scrolly` dict (beats, pattern) en de `page` context.

```html
{{ $scrolly := .scrolly }}
{{ $page := .page }}
{{ $pattern := default "sticky-image-overlay" $scrolly.pattern }}

<section class="scrolly scrolly--{{ $pattern }}" data-scrolly-pattern="{{ $pattern }}">
  {{/* Sticky visual layer */}}
  <div class="scrolly__visual" data-scrolly-visual>
    {{ range $i, $beat := $scrolly.beats }}
    <div class="scrolly__visual-slot"
         data-visual-slot="{{ $beat.id }}"
         {{ if eq $i 0 }}data-active="true"{{ end }}>
      {{ with $beat.image }}
        {{ $img := $page.Resources.GetMatch . }}
        {{ if $img }}
          {{ partial "responsive-image.html" (dict "resource" $img "alt" $beat.alt "sizes" "100vw") }}
        {{ end }}
      {{ end }}
      {{ with $beat.video }}
        {{ $vid := $page.Resources.GetMatch . }}
        <video class="scrolly__video"
               src="{{ $vid.RelPermalink }}"
               muted loop playsinline preload="metadata"
               {{ with $beat.poster }}poster="{{ ($page.Resources.GetMatch .).RelPermalink }}"{{ end }}></video>
      {{ end }}
    </div>
    {{ end }}
    <div class="scrolly__vignette" aria-hidden="true"></div>
  </div>

  {{/* Tekst-track (leest in volgorde voor screen readers) */}}
  <div class="scrolly__steps" data-scrolly-steps>
    {{ range $scrolly.beats }}
    <div class="scrolly__step" data-step="{{ .id }}" id="{{ .id }}">
      <div class="scrolly__step-content {{ with .variant }}scrolly__step-content--{{ . }}{{ end }}">
        {{ with .title }}<h2 class="scrolly__step-title">{{ . }}</h2>{{ end }}
        {{ with .text }}<p class="scrolly__step-text">{{ . | safeHTML }}</p>{{ end }}
        {{ with .source }}
          <p class="scrolly__step-source">
            <span class="tag-n">Bron</span>
            {{ .text }}{{ with .date }} &middot; {{ . }}{{ end }}
          </p>
        {{ end }}
      </div>
    </div>
    {{ end }}
  </div>

  {{/* Toetsenbord-stepper als fallback */}}
  <nav class="scrolly__stepper" aria-label="Stap-navigatie">
    <button type="button" class="scrolly__stepper-btn" data-scrolly-prev aria-label="Vorige beat">&larr;</button>
    <span class="scrolly__stepper-counter" data-scrolly-counter>1 / {{ len $scrolly.beats }}</span>
    <button type="button" class="scrolly__stepper-btn" data-scrolly-next aria-label="Volgende beat">&rarr;</button>
  </nav>
</section>
```

## 3. Shortcode — `layouts/shortcodes/scrolly.html`

Voor inline gebruik binnen reguliere artikelen. Refereert aan front matter key.

```html
{{ $key := .Get "beats" | default "scrolly" }}
{{ $pattern := .Get "pattern" | default "sticky-image-overlay" }}
{{ $scrolly := index .Page.Params $key }}

{{ if $scrolly }}
  {{ $data := dict "beats" $scrolly "pattern" $pattern }}
  {{ partial "scrolly-section.html" (dict "scrolly" $data "page" .Page) }}
{{ else }}
  <!-- scrolly shortcode: geen front matter key '{{ $key }}' gevonden -->
{{ end }}
```

## 4. CSS -- toevoegen aan je theme-stylesheet

Alle waarden via tokens. Geen hardcoded waarden.

```css
/* ===== Scrolly ===== */

.scrolly {
  position: relative;
  isolation: isolate;
  background: var(--bg-void);
  color: var(--text-inverse);
}

.scrolly__visual {
  position: sticky;
  top: 0;
  width: 100%;
  height: 100vh;
  z-index: 1;
  overflow: hidden;
}

.scrolly__visual-slot {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity var(--duration-slow) var(--ease-default);
}

.scrolly__visual-slot[data-active="true"] {
  opacity: 1;
}

.scrolly__visual-slot picture,
.scrolly__visual-slot img,
.scrolly__video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.scrolly__vignette {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    ellipse at center,
    transparent 30%,
    rgba(0, 0, 0, 0.6) 100%
  );
  pointer-events: none;
  z-index: 2;
}

.scrolly__steps {
  position: relative;
  z-index: 3;
  padding: 50vh var(--space-5);
  max-width: 42rem;
  margin: 0 auto;
}

.scrolly__step {
  min-height: 80vh;
  display: flex;
  align-items: center;
  padding: var(--space-8) 0;
}

.scrolly__step-content {
  background: rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(8px);
  padding: var(--space-6);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-subtle);
}

.scrolly__step-content--pullquote {
  background: rgba(0, 0, 0, 0.7);
  text-align: center;
}

.scrolly__step-content--pullquote .scrolly__step-text {
  font-family: "DM Serif Display", Georgia, serif;
  font-size: var(--type-quote);
  font-style: italic;
  line-height: 1.3;
}

.scrolly__step-title {
  font-size: var(--type-h3);
  margin: 0 0 var(--space-3) 0;
  color: var(--text-primary);
}

.scrolly__step-text {
  font-size: var(--type-body);
  line-height: 1.8;
  color: var(--text-inverse);
  margin: 0;
}

.scrolly__step-source {
  margin-top: var(--space-4);
  font-size: var(--type-caption);
  color: var(--text-tertiary);
  font-family: "JetBrains Mono", monospace;
  letter-spacing: 0.1em;
}

.scrolly__stepper {
  position: fixed;
  bottom: var(--space-5);
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
  display: flex;
  align-items: center;
  gap: var(--space-3);
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(12px);
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-pill);
  border: 1px solid var(--border-subtle);
  font-family: "JetBrains Mono", monospace;
  font-size: var(--type-meta);
  color: var(--text-inverse);
}

.scrolly__stepper-btn {
  background: none;
  border: 1px solid var(--border-subtle);
  color: var(--text-inverse);
  width: 44px;
  height: 44px;
  border-radius: var(--radius-circle);
  cursor: pointer;
  transition: border-color var(--duration-fast) var(--ease-default);
}

.scrolly__stepper-btn:hover,
.scrolly__stepper-btn:focus-visible {
  border-color: var(--border-focus);
  outline: 2px solid var(--border-focus);
  outline-offset: 2px;
}

/* Editorial variant (light background) */
.scrolly--editorial {
  background: var(--editorial-bg);
  color: var(--editorial-text);
}

.scrolly--editorial .scrolly__step-content {
  background: rgba(255, 255, 255, 0.85);
  color: var(--editorial-text);
  border-color: var(--editorial-border);
}

/* Respect prefers-reduced-motion */
@media (prefers-reduced-motion: reduce) {
  .scrolly__visual-slot {
    transition: none;
  }
  .scrolly__steps {
    padding-top: 0;
    padding-bottom: 0;
  }
}

/* Mobile stacked layout */
@media (max-width: 768px) {
  .scrolly__visual {
    height: 60vh;
  }
  .scrolly__step-content {
    padding: var(--space-4);
  }
}
```

## 5. JavaScript -- `themes/<jouw-theme>/assets/js/scrolly.js`

```js
/**
 * Scrolly handler for Hugo theme.
 * Uses GSAP ScrollTrigger (loaded globally in head.html).
 * Respects prefers-reduced-motion.
 */
(function initScrolly() {
  const sections = document.querySelectorAll('[data-scrolly-pattern]');
  if (!sections.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  sections.forEach((section) => {
    const steps = section.querySelectorAll('[data-step]');
    const visualSlots = section.querySelectorAll('[data-visual-slot]');
    const counter = section.querySelector('[data-scrolly-counter]');
    const prevBtn = section.querySelector('[data-scrolly-prev]');
    const nextBtn = section.querySelector('[data-scrolly-next]');

    let activeIndex = 0;

    function setActive(index) {
      activeIndex = Math.max(0, Math.min(steps.length - 1, index));
      visualSlots.forEach((slot, i) => {
        slot.setAttribute('data-active', i === activeIndex ? 'true' : 'false');
      });
      if (counter) {
        counter.textContent = `${activeIndex + 1} / ${steps.length}`;
      }
    }

    // Initial state
    setActive(0);

    // Stepper buttons (keyboard/touch fallback)
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        const step = steps[activeIndex - 1];
        if (step) step.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const step = steps[activeIndex + 1];
        if (step) step.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
      });
    }

    // IntersectionObserver step tracking (works without GSAP if needed)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
            const index = Array.from(steps).indexOf(entry.target);
            if (index !== -1) setActive(index);
          }
        });
      },
      { threshold: [0.5], rootMargin: '-20% 0px -20% 0px' }
    );

    steps.forEach((step) => observer.observe(step));

    // Optional GSAP ScrollTrigger for richer animations
    if (window.gsap && window.ScrollTrigger && !prefersReducedMotion) {
      gsap.registerPlugin(ScrollTrigger);
      // Example: fade sticky vignette opacity per progress
      const vignette = section.querySelector('.scrolly__vignette');
      if (vignette) {
        gsap.to(vignette, {
          opacity: 0.3,
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true
          }
        });
      }
    }
  });
})();
```

Voeg deze file toe en import/include in `main.js` of als apart Hugo asset bundle.
