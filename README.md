# scrollytelling

Claude Code plugin voor journalistieke scrollytelling. Van concept via script naar werkende implementatie in Hugo, React of Pageflow-structuur. Gebouwd op GSAP ScrollTrigger, Scrollama en Lenis.

## Filosofie

Scrollytelling is geen effect. Het is een verteltechniek waarbij de scroll-positie een voortgangs-parameter wordt voor je verhaal. Een goede scrolly is leesbaar zonder de animaties, toegankelijk voor toetsenbord-navigatie, en valt stil bij `prefers-reduced-motion`. Deze plugin dwingt die discipline af.

> **Taal:** Skills, commands en documentatie zijn in het Nederlands. De plugin is primair gebouwd voor Nederlandstalige journalisten en ontwikkelaars, maar de templates en code zijn taalagnostisch.

## Skills

| Skill | Wanneer | Output |
|-------|---------|--------|
| `scrolly-plan` | Voor je een regel code schrijft | Scroll-script: beats, triggers, visuele staten, fallback-narratief |
| `scrolly-hugo` | Implementeren in een Hugo theme | Hugo partials, shortcodes, CSS met design tokens |
| `scrolly-react` | Zwaardere producties, experimenten | React componenten met GSAP ScrollTrigger, BSMNT-stijl |
| `scrolly-pageflow` | Lange-vorm multimedia | Chapters/scenes schema, content-first JSON structuur |
| `scrolly-patterns` | Wanneer welke techniek kiezen | Gecureerde patterns uit 6 referentie-libraries |
| `scrolly-review` | Voor publicatie | QA op a11y, performance, UX-valkuilen |

## Commands

- `/scrolly-plan [onderwerp]` -- start narrative planning, levert scroll-script
- `/scrolly-scaffold [framework]` -- genereert scaffold in gekozen framework
- `/scrolly-review [pad]` -- draait QA-pass op bestaande scrolly

## Templates en voorbeelden

```
templates/
├── hugo/         Partials, shortcodes, CSS met design tokens
├── react/        Component boilerplate met GSAP ScrollTrigger
└── pageflow/     Schema + renderers voor chapter/scene structuur

examples/
├── hugo-demo/    Werkende Hugo scrolly (sticky steps + parallax)
└── react-demo/   Werkende React scrolly (BSMNT-style)
```

De Hugo-templates bevatten een referentie-implementatie op basis van een specifiek theme. Pas de token-namen en padstructuur aan voor je eigen theme.

## Installatie

Clone deze repo en voeg de map toe als lokale marketplace in Claude Code:

```bash
git clone https://github.com/Jvdbreemen/scrollytelling-plugin.git
```

```
/plugin marketplace add /pad/naar/scrollytelling-plugin
/plugin install scrollytelling@scrollytelling-marketplace
```

Na installatie verschijnen de skills (`scrolly-plan`, `scrolly-hugo`, etc.) en de commands (`/scrolly-plan`, `/scrolly-scaffold`, `/scrolly-review`).

## Workflow

1. **Plan** -- `/scrolly-plan "leegstand in de binnenstad"` -- scroll-script met beats.
2. **Kies format** -- Hugo (snel, bestaande theme), React (experimenteel), Pageflow (lange vorm).
3. **Scaffold** -- `/scrolly-scaffold hugo` -- werkende skeleton.
4. **Vul in** -- content + assets toevoegen.
5. **Review** -- `/scrolly-review content/tekst/jouw-story/` -- a11y, perf, UX check.
6. **Publiceer**.

## Referentie-libraries

De patterns-skill bevat samenvattingen van:

- **Scrollama** (Russell Samora) -- IntersectionObserver-based step trigger, de de-facto standaard
- **BSMNT Scrollytelling** (basement.studio) -- React + GSAP, component-based animaties
- **Pudding's how-to** -- pedagogische vergelijking van 6 libraries
- **WSJ TwoStep** -- keyboard-first, no scroll-hijack, gearchiveerd maar leerzaam
- **Pageflow** -- Rails CMS voor lange-vorm, format-inspiratie
- **buriedsignals/skills** -- SvelteKit 5 patterns

## Licenties

Plugin: MIT. GSAP valt onder GreenSock standard license (commercieel gebruik vereist licentie bij GreenSock).

## Versie

0.1.0

## Structuur

```
scrollytelling-plugin/
├── .claude-plugin/
│   └── plugin.json
├── README.md
├── LICENSE
├── commands/
│   ├── scrolly-plan.md
│   ├── scrolly-scaffold.md
│   └── scrolly-review.md
├── skills/
│   ├── scrolly-plan/        # Narratief en script
│   ├── scrolly-hugo/        # Hugo referentie-implementatie
│   ├── scrolly-react/       # React componenten met GSAP
│   ├── scrolly-pageflow/    # Long-form chapters/scenes schema
│   ├── scrolly-patterns/    # Research + library-vergelijking
│   └── scrolly-review/      # 5-gates QA
├── templates/
│   ├── hugo/                # Kopieer naar je Hugo-theme
│   ├── react/               # Kopieer naar src/scrollytelling
│   └── pageflow/            # JSON Schema + validator
└── examples/
    ├── hugo-demo/           # Werkende Hugo-demo
    └── react-demo/          # Werkende Next.js-demo
```
