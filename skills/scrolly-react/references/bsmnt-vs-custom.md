# BSMNT library vs. eigen primitives

Wanneer `@bsmnt/scrollytelling` installeren, wanneer zelf de primitives uit deze plugin gebruiken.

## Vergelijking

| Aspect | BSMNT (@bsmnt/scrollytelling) | Eigen primitives (uit deze plugin) |
|--------|-------------------------------|------------------------------------|
| Installatie | `npm i @bsmnt/scrollytelling gsap` | Kopieer `src/scrollytelling/` |
| Dependencies | Extra package + GSAP | Alleen GSAP |
| API-stijl | Declaratief: `<Root>`, `<Animation>`, `<Waypoint>` | Identiek, op BSMNT gebaseerd |
| Updates | Via npm, semver | Handmatig, jij bent de maintainer |
| Maatwerk | Lastig, library is opaque | Volledig, code staat in je repo |
| Bundle size | Library + GSAP | Alleen je eigen code + GSAP |
| Support | Active, Discord | Niemand, jij |
| Licentie | MIT (library) + GreenSock (GSAP) | MIT + GreenSock |

## Wanneer BSMNT

- Je wilt snel starten en hebt geen speciale wensen
- Je werkt in een team dat de library kent
- Je wilt updates en bugfixes niet zelf bijhouden
- Project is kort-lopend, onderhoud is minimaal

## Wanneer eigen primitives

- Je wilt extensies toevoegen die BSMNT niet heeft (bijv. eigen Stepper-fallback, useScrollama hook, Mapbox-integratie)
- Je wilt geen extra dependency voor iets wat 400 regels code is
- Je wilt volledige controle over SSR-gedrag (Next.js 15 App Router)
- Je bouwt een library/theme dat opnieuw gebruikt wordt

## Hybride

Prima om BSMNT te gebruiken voor basis (Root, Animation, Waypoint) en eigen patterns erbovenop te bouwen voor domein-specifieke behoeften:

```tsx
import { Root, Animation, Waypoint } from "@bsmnt/scrollytelling";
import { StickyImageStory, MapStory } from "@/scrollytelling/patterns";

// BSMNT voor maatwerk, eigen patterns voor standaard use cases.
```

## Vuistregel

Publiceer je op een Hugo-site? Dan is deze vraag niet van toepassing -- gebruik `scrolly-hugo`.

Voor Next.js/Vite-projecten: start met BSMNT, voeg eigen patterns toe als je merkt dat je dezelfde structuur 3 keer opschrijft. Extract naar plugin-templates zodra je vermoedt dat je het nog eens gaat gebruiken.

## Migratie

Wisselen van BSMNT naar eigen primitives of andersom is triviaal: de API is identiek (dat is opzettelijk). Import-paths swappen en klaar.
