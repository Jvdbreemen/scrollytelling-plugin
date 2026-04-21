---
name: scrolly-plan
description: >
  Deze skill moet gebruikt worden wanneer een gebruiker een scrollytelling-verhaal wil opzetten, plannen, structureren of uitschrijven. Triggers: "scrolly plan", "scrollytelling script", "scroll-script", "storyboard scrolly", "plan een scrollend verhaal", "welke beats heeft mijn scrolly", "scrollytelling invalshoek", "hoe structureer ik een scrolly". Ook bij "/scrolly-plan" command. Levert een scroll-script met beats, triggers, visuele staten en fallback-narratief v\u00f3\u00f3r er ook maar 1 regel code geschreven wordt.
version: 0.1.0
---

# Scrollytelling plannen

Het doel van deze skill is om van een ruw onderwerp naar een compleet scroll-script te komen. Zonder script geen goede scrolly — dan krijg je een reeks losse animaties zonder verhaal.

## Wat is een scroll-script

Een scroll-script is een storyboard waarin per beat staat:

1. **Beat-nummer en titel** (bijv. "B2 — ontdekking van de brief")
2. **Scroll-trigger** (wanneer activeert deze beat? Op enter, op exit, progress 0-1, label)
3. **Visuele staat** (wat zie je? afbeelding, video, kaart-zoom, data-punt)
4. **Tekst-track** (wat lees je? citaat, voice-over, caption)
5. **Transitie uit** (hoe ga je naar de volgende beat? fade, scale, pin-release)
6. **Fallback** (wat blijft er staan als JS uitvalt of reduced-motion actief is)

## Werkwijze

### Stap 1: Kernvragen

Begin altijd met deze vragen aan de gebruiker (AskUserQuestion indien beschikbaar):

- Wat is het centrale punt? Noem het in 1 zin.
- Wie is de doelgroep en via welk kanaal?
- Wat is de duur of leestijd? (2 min, 5 min, 10 min)
- Welke assets zijn er al? (foto's, video's, kaartmateriaal, data, interviews)
- Heeft het verhaal een duidelijke chronologie, plaats-verandering, data-verhaal of identiteitsontdekking? Dit bepaalt het pattern.

### Stap 2: Patroon kiezen

Adviseer een pattern op basis van de kern van het verhaal. Zie `references/patterns-selectie.md` voor de volledige matrix. Samenvatting:

| Kern verhaal | Primair pattern | Variant |
|--------------|-----------------|---------|
| Plaats verandert (locatie, kaart) | Sticky map + steps | MapScrolly met fly-to |
| Visuele focus verschuift | Sticky image + steps | Fade tussen stappen |
| Data vertelt het verhaal | Sticky chart + steps | Data-driven staat |
| Chronologie / tijdlijn | Horizontale scroll of stepper | Pinned timeline |
| Visuele transformatie | Image sequence / parallax | Canvas sequence |
| Identiteit / portret | Sticky video + tekst | Multi-video layers |

### Stap 3: Beats uitschrijven

Schrijf 5-12 beats. Minder is te dun, meer wordt onleesbaar. Elke beat is een stap op het scroll-pad.

Per beat minimaal:

```
B3 — "De eerste ontkenning"
trigger:   onStepEnter, index 3, progress start
visueel:   portret (scan-03.jpg), zachte vignette, ken burns +2%
tekst:     "Ze ontkende alles. Drie keer, in drie brieven."
transitie: fade-out portret, scale-in brief (stap 4)
fallback:  beide assets zichtbaar in normale leesvolgorde
bron:      APA7-verwijzing naar bron
duur:      ~8 sec leestijd, 1 viewport hoogte
```

### Stap 4: Narratief-zonder-scroll check

Schrijf de tekst-track uit als leesbaar artikel. Als dat geen lopend verhaal is, heb je scrollytelling-trukendoos verward met redactioneel werk. Fix het verhaal eerst.

### Stap 5: Accessibility-check vooraf

Voordat je code schrijft:

- Werkt het verhaal met alleen toetsenbord? (Tab/Space/Arrow-navigatie tussen beats)
- Werkt het met screenreader? (Tekst-track in leesvolgorde)
- Werkt het bij `prefers-reduced-motion`? (Fallback-state is leesbare long-form)
- Werkt het op 3G-mobiel? (Assets laadbaar, geen 50MB video's zonder poster)

## Output template

Lever het scroll-script als markdown-tabel of als beat-blokken. Beide werken. Tabel is beter voor korte verhalen (5-7 beats), beat-blokken beter voor complexe verhalen met transities.

Zie `references/script-template.md` voor kopieerbare template.

## Wat deze skill niet doet

- Geen code schrijven (dat is `scrolly-hugo`, `scrolly-react`, `scrolly-pageflow`)
- Geen framework-keuze (dat is `scrolly-patterns`)
- Geen QA (dat is `scrolly-review`)

Focus: van onderwerp naar script. Volledig.

## Gebruikersvoorkeuren

Respecteer de volgende voorkeuren als ze geconfigureerd zijn in CLAUDE.md of vergelijkbare instructies:
- Citatieformaat (bijv. APA7)
- Taalvoorkeur
- Typografische regels (bijv. geen em-dashes)
- Maximaal aantal verhelderende vragen per beurt

## References

- `references/script-template.md` — kopieerbare scroll-script template
- `references/patterns-selectie.md` — volledige matrix voor pattern-keuze
- `references/voorbeelden.md` — 3 voorbeeld-scripts uit gepubliceerde scrolly's
