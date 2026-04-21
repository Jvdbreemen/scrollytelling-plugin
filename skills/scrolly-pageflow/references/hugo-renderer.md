# Hugo renderer per scene-type

Per scene-type een partial. Schema komt uit `data/stories/<slug>.yaml`.

## Hoofdlayout

`layouts/_default/pageflow.html`:

```html
{{ define "main" }}
  {{ $slug := .Params.story }}
  {{ $story := index .Site.Data.stories $slug }}
  {{ if not $story }}
    <p>Story "{{ $slug }}" niet gevonden in data/stories/.</p>
  {{ else }}
    <article class="pageflow" data-theme="{{ default "editorial-dark" $story.theme }}">
      {{ partial "pageflow/nav.html" $story }}
      {{ partial "pageflow/hero.html" $story }}

      {{ range $chIdx, $chapter := $story.chapters }}
        <section class="pageflow__chapter" id="{{ $chapter.id }}" data-chapter="{{ $chapter.number }}">
          {{ if $chapter.title }}
            <header class="pageflow__chapter-header">
              <span class="pageflow__chapter-num">Hoofdstuk {{ $chapter.number }}</span>
              <h2 class="pageflow__chapter-title">{{ $chapter.title }}</h2>
              {{ with $chapter.intro }}<p class="pageflow__chapter-intro">{{ . }}</p>{{ end }}
            </header>
          {{ end }}

          {{ range $chapter.scenes }}
            {{ partial (printf "pageflow/scene-%s.html" .type) . }}
          {{ end }}
        </section>
      {{ end }}

      {{ partial "pageflow/footer.html" $story }}
    </article>
  {{ end }}
{{ end }}
```

## Partials per scene-type

### `pageflow/hero.html`

```html
<header class="pageflow__hero">
  {{ with .cover }}
    {{ $img := resources.Get (printf "stories/%s/%s" $.slug .image) }}
    {{ with $img }}
      {{ $large := .Resize "1920x webp q90" }}
      <img src="{{ $large.RelPermalink }}" alt="{{ .alt }}" class="pageflow__hero-img" loading="eager" />
    {{ end }}
  {{ end }}
  <div class="pageflow__hero-content">
    <h1 class="pageflow__title">{{ .title }}</h1>
    {{ with .subtitle }}<p class="pageflow__subtitle">{{ . }}</p>{{ end }}
    {{ with .authors }}
      <ul class="pageflow__authors">
        {{ range . }}<li>{{ .name }}{{ with .role }} <span class="pageflow__author-role">— {{ . }}</span>{{ end }}</li>{{ end }}
      </ul>
    {{ end }}
    {{ with .reading_time_min }}<p class="pageflow__meta">{{ . }} min leestijd</p>{{ end }}
  </div>
</header>
```

### `pageflow/scene-hero.html`

Losse hero binnen een chapter (opener op locatie):

```html
<div class="pageflow-scene pageflow-scene--hero" id="{{ .id }}">
  {{ with .background }}
    <img src="/stories/{{ $.slug }}/{{ . }}" alt="{{ $.background_alt }}" class="pageflow-scene__bg" />
  {{ end }}
  <div class="pageflow-scene__overlay">
    {{ with .title }}<h3>{{ . }}</h3>{{ end }}
    {{ with .subtitle }}<p>{{ . }}</p>{{ end }}
  </div>
</div>
```

### `pageflow/scene-longform.html`

```html
<div class="pageflow-scene pageflow-scene--longform" id="{{ .id }}">
  <div class="prose">
    {{ .body | markdownify }}
  </div>
</div>
```

### `pageflow/scene-scrolly.html`

Delegeert naar de scrolly-hugo partial. De `pattern` bepaalt de variant.

```html
<div class="pageflow-scene pageflow-scene--scrolly" id="{{ .id }}">
  {{ partial "scrolly-section.html" (dict
    "Pattern" .pattern
    "Background" .background
    "Beats" .beats
    "StoryId" $.slug
  ) }}
</div>
```

Zie `skills/scrolly-hugo/references/partial-reference.md` voor de scrolly-section partial zelf.

### `pageflow/scene-media.html`

```html
<div class="pageflow-scene pageflow-scene--media" id="{{ .id }}">
  {{ if eq .format "audio" }}
    <figure class="media-audio">
      <audio controls preload="none" src="/stories/{{ $.slug }}/{{ .source }}"></audio>
      {{ with .caption }}<figcaption>{{ . }}</figcaption>{{ end }}
      {{ with .transcript }}
        <details class="media-audio__transcript">
          <summary>Transcript</summary>
          {{ (readFile (printf "content/%s" .)) | markdownify }}
        </details>
      {{ end }}
    </figure>
  {{ else if eq .format "video" }}
    <figure class="media-video">
      <video controls preload="metadata" {{ with .poster }}poster="/stories/{{ $.slug }}/{{ . }}"{{ end }}>
        <source src="/stories/{{ $.slug }}/{{ .source }}" type="video/mp4" />
      </video>
      {{ with .caption }}<figcaption>{{ . }}</figcaption>{{ end }}
    </figure>
  {{ end }}
</div>
```

### `pageflow/scene-chart.html`

```html
<div class="pageflow-scene pageflow-scene--chart" id="{{ .id }}">
  <figure class="chart" data-chart-type="{{ .chart_type }}" data-source="/stories/{{ $.slug }}/{{ .data_source }}">
    <div class="chart__canvas"
         data-x="{{ .x }}"
         data-y="{{ .y }}"
         {{ with .annotations }}data-annotations="{{ . | jsonify }}"{{ end }}>
    </div>
    {{ with .caption }}<figcaption>{{ . }}</figcaption>{{ end }}
  </figure>
</div>
```

Rendering van de grafiek gebeurt client-side via een klein JS-script (bijv. Chart.js, Observable Plot, of D3), dat alle `.chart__canvas` elementen oppakt.

### `pageflow/scene-quote.html`

```html
<div class="pageflow-scene pageflow-scene--quote" id="{{ .id }}"
     {{ with .background }}style="background-image: url('/stories/{{ $.slug }}/{{ . }}')"{{ end }}>
  <blockquote class="pageflow-quote">
    <p>"{{ .text }}"</p>
    {{ with .attribution }}<cite>— {{ . }}</cite>{{ end }}
  </blockquote>
</div>
```

> Let op: de inline `style` is hier functioneel (dynamische URL), niet presentatie. Voor presentatie altijd tokens gebruiken.

### `pageflow/nav.html`

```html
{{ if and .navigation (ne .navigation.type "none") }}
  <nav class="pageflow-nav pageflow-nav--{{ default "top-bar" .navigation.type }}" aria-label="Hoofdstukken">
    {{ if .navigation.show_progress }}
      <div class="pageflow-nav__progress" role="progressbar" aria-label="Voortgang"></div>
    {{ end }}
    <ol class="pageflow-nav__chapters">
      {{ range .chapters }}
        <li>
          <a href="#{{ .id }}" data-chapter-link="{{ .id }}">
            {{ if $.navigation.show_chapter_titles }}{{ .title }}{{ else }}{{ .number }}{{ end }}
          </a>
        </li>
      {{ end }}
    </ol>
  </nav>
{{ end }}
```

### `pageflow/footer.html`

```html
<footer class="pageflow__footer">
  {{ with .authors }}
    <p>Een productie van {{ range $i, $a := . }}{{ if $i }}, {{ end }}{{ .name }}{{ end }}.</p>
  {{ end }}
  {{ with .date }}<p class="pageflow__date">{{ dateFormat "2 January 2006" . }}</p>{{ end }}
</footer>
```

## CSS-skelet

Top-level tokens. Voeg toe aan je theme-stylesheet:

```css
.pageflow {
  --pageflow-maxw: 70ch;
  background: var(--bg-void);
  color: var(--text-primary);
}

.pageflow[data-theme="editorial-light"] {
  background: var(--editorial-bg);
  color: var(--editorial-text);
}

.pageflow__chapter {
  padding-block: var(--space-10);
}

.pageflow__chapter-header {
  max-width: var(--pageflow-maxw);
  margin: 0 auto var(--space-8);
  padding-inline: var(--space-5);
}

.pageflow__chapter-num {
  display: block;
  font-family: var(--font-mono);
  font-size: var(--type-meta);
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--text-tertiary);
}

.pageflow__chapter-title {
  font-family: var(--font-display);
  font-size: var(--type-h1);
  line-height: 1.05;
}

.pageflow-scene--longform .prose {
  max-width: var(--pageflow-maxw);
  margin-inline: auto;
  padding-inline: var(--space-5);
  font-family: var(--font-body);
  font-size: var(--type-body);
  line-height: 1.8;
}

.pageflow-scene--quote {
  min-block-size: 60vh;
  display: grid;
  place-items: center;
  background-size: cover;
  background-position: center;
}

.pageflow-quote p {
  font-family: var(--font-quote);
  font-size: var(--type-quote);
  max-width: 20ch;
  text-align: center;
}

.pageflow-nav {
  position: sticky;
  top: 0;
  z-index: 20;
  backdrop-filter: blur(8px);
  background: color-mix(in oklab, var(--bg-void) 70%, transparent);
  padding-block: var(--space-3);
}

.pageflow-nav__chapters {
  display: flex;
  gap: var(--space-4);
  list-style: none;
  padding-inline: var(--space-5);
  font-size: var(--type-caption);
}
```

## JS-skelet voor chapter-highlighting

```js
// themes/<jouw-theme>/assets/js/pageflow.js
const chapters = document.querySelectorAll(".pageflow__chapter");
const links = document.querySelectorAll("[data-chapter-link]");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      links.forEach((l) => l.classList.toggle("is-active", l.dataset.chapterLink === e.target.id));
    }
  });
}, { rootMargin: "-40% 0px -40% 0px" });

chapters.forEach((ch) => observer.observe(ch));

// Progress bar
const progress = document.querySelector(".pageflow-nav__progress");
if (progress) {
  window.addEventListener("scroll", () => {
    const h = document.documentElement;
    const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    progress.style.setProperty("--pct", `${pct}%`);
    progress.setAttribute("aria-valuenow", Math.round(pct));
  }, { passive: true });
}
```

Laad via `head.html` of als module onderaan `baseof.html` voor pageflow-layouts.
