# Token mapping

Hoe scrolly-elementen mappen op design tokens. Dit is de autoriteit: als je een waarde hardcoded wilt, eerst hier kijken of er een token is. De token-namen hieronder zijn een referentie-implementatie; pas ze aan voor je eigen theme.

## Kleuren

| Scrolly-element | Token | Context |
|-----------------|-------|---------|
| Sticky sectie achtergrond (dark) | `--bg-void` | Default pattern |
| Sticky sectie achtergrond (deeper) | `--bg-deep` | Voor hero-secties |
| Tekst-box achtergrond (dark) | `rgba(0,0,0,0.55)` met blur | Overlay op foto |
| Tekst-box achtergrond (light) | `rgba(255,255,255,0.85)` met blur | Editorial variant |
| Tekst op dark | `--text-inverse` | Hoofdtekst overlay |
| Tekst op light | `--editorial-text` | Editorial variant |
| Tekst caption/bron | `--text-tertiary` | Secundair |
| Tekst-box border | `--border-subtle` | Default |
| Tekst-box border (editorial) | `--editorial-border` | Light variant |
| Focus-ring | `--border-focus` | Toetsenbord-navigatie |
| Stepper-pill background | `rgba(0,0,0,0.6)` met blur | Floating stepper |
| Pullquote accent | `--bordeaux` | Uitgelichte citaten |

## Typografie

| Scrolly-element | Token | Font |
|-----------------|-------|------|
| Beat-titel | `--type-h3` | Wavehaus 700 |
| Beat-tekst default | `--type-body` | Wavehaus 300 |
| Pullquote-variant | `--type-quote` | DM Serif Display italic |
| Bron / meta | `--type-caption` / `--type-meta` | JetBrains Mono 300 |
| Hero-titel (B01) | `--type-hero` | Wavehaus 800 |
| Section-titel | `--type-h1` | Wavehaus 800 |

## Spacing

| Scrolly-element | Token |
|-----------------|-------|
| Tekst-box padding | `--space-6` (32px) |
| Tekst-box kleine padding (mobiel) | `--space-4` (16px) |
| Tussenruimte elementen in box | `--space-3` (12px) |
| Beat vertical padding | `--space-8` (60px) |
| Stepper padding | `--space-2` tot `--space-4` |
| Steps container horizontal padding | `--space-5` (24px) |

## Motion

| Scrolly-element | Token |
|-----------------|-------|
| Visual-slot fade | `--duration-slow` (500ms) + `--ease-default` |
| Hover-transitions | `--duration-fast` (200ms) + `--ease-default` |
| GSAP scrub-tweens | Scrub wordt door scroll-positie bestuurd, geen duration |
| Reveal animations | `--duration-reveal` (700ms) |

## Radius

| Scrolly-element | Token |
|-----------------|-------|
| Tekst-box | `--radius-lg` (8px) |
| Stepper pill | `--radius-pill` (20px) |
| Stepper buttons | `--radius-circle` (50%) |

## Shadows / Elevation

| Scrolly-element | Token |
|-----------------|-------|
| Tekst-box default | `--shadow-card` |
| Stepper floating | `--shadow-elevated` |
| Modal / lightbox state | `--shadow-overlay` |

## Tags / pills

Scrolly-specifieke classes hergebruiken bestaande tag-conventies:

| Tag-class | Kleur-familie | Gebruik in scrolly |
|-----------|---------------|---------------------|
| `tag-w` | Bordeaux | Foto-content labels |
| `tag-c` | Sienna | Tekst-content labels |
| `tag-n` | Stone | Meta-labels (Bron, Methode) |
| `tag-audio` | Bordeaux glow | Audio-asset markers |

## Do not

Als je een waarde nodig hebt die hier niet staat, voeg een nieuw token toe aan `:root` in main.css. Nooit inline style, nooit hardcoded hex.

Check-commando tijdens dev:

```bash
grep -rn 'style="' themes/<jouw-theme>/layouts/ | grep -v "style=\"--"
```

Moet leeg zijn. Inline CSS custom properties (`style="--foo: 1"`) mag wel, die zet je via JS voor scroll-progress variabelen.
