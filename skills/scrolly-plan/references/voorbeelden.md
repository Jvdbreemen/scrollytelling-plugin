# Voorbeeld-scripts

Drie korte scroll-scripts als referentie. Niet bedoeld om te kopieren, wel om de vorm te zien.

## Voorbeeld 1: "Lokaal — de lege etalage"

Pattern: sticky image + steps (overlay). 6 beats. 3 min leestijd.

```
B01 — De straat in beeld
trigger:   hero-load, geen scroll-trigger
visueel:   foto leegstaande etalage, groothoek, avond
tekst:     [titel] "De etalage die niemand meer ziet"
           [subtitel] "Arnhem centrum telt 47 langdurig leegstaande panden"
transitie: fade-out titel bij scroll-start
fallback:  titel en subtitel blijven als <h1> zichtbaar

B02 — De vraag
trigger:   onStepEnter index 1
visueel:   zelfde foto, vignette +20%, ken-burns naar raam
tekst:     "Wie huurt nog in een wijk zonder winkels?"
transitie: cross-fade naar bewonersportret
fallback:  beide beelden onder elkaar

B03 — Bewoner aan het woord
trigger:   onStepEnter index 2
visueel:   portret bewoonster (Yvonne, 62), daglicht, medium close
tekst:     "Ik doe alles online nu. Maar ik mis het zwaaien."
           [bron: eigen interview, 12 april 2026]
transitie: fade-out portret, scale-in kaart
fallback:  portret als reguliere foto, quote eronder als blockquote

B04 — De kaart
trigger:   onStepEnter index 3, progress 0-0.4
visueel:   kaart Arnhem centrum, 47 panden als rode dots
tekst:     "Rood: langdurig leeg. Vier jaar of meer."
transitie: pin tijdens progress 0.4-1, zoom naar wijk-cluster
fallback:  statische kaart-afbeelding

B05 — Inzoom Spijkerkwartier
trigger:   progress 0.8
visueel:   kaart zoom naar Spijkerkwartier, 18 rode dots
tekst:     "In het Spijkerkwartier: 18 op 1 straat."
transitie: pin-release, vervolg reguliere tekst
fallback:  tweede statische kaart-afbeelding

B06 — Uitloop naar long-form
trigger:   exit sticky sectie
visueel:   geen sticky, reguliere tekst met foto's inline
tekst:     [reguliere artikel-paragrafen, 400 woorden]
transitie: geen
fallback:  normale artikel-flow
```

## Voorbeeld 2: "De eerste brief" (sticky video scrolly)

Pattern: multi-video scrolly. 4 beats. 90 seconden.

```
B01 — Brief verschijnt
trigger:   onStepEnter index 0
visueel:   video 1 — handen die brief openen, loop, mute
tekst:     "Op 14 maart 2023 viel deze brief bij 847 huishoudens op de mat."
transitie: video 1 pauzeert op laatste frame

B02 — De tekst
trigger:   onStepEnter index 1
visueel:   video 2 — scan van brief, ken-burns over alinea's
tekst:     [pullquote uit brief, groot] "Uw huurcontract wordt niet verlengd."
transitie: video 2 pauzeert

B03 — De gevolgen
trigger:   onStepEnter index 2
visueel:   video 3 — korte interviews met drie bewoners (montage)
tekst:     "Drie van hen vonden geen alternatief binnen de stad."
transitie: video 3 pauzeert op zwart frame

B04 — Uitleiding
trigger:   exit
visueel:   geen (regular content)
tekst:     [reguliere paragrafen over wettelijk kader]
fallback:  alle 3 video's vervangen door poster-frames + captions als carousel
```

## Voorbeeld 3: "Data-drop: huurprijzen 2019-2026"

Pattern: sticky chart + steps. 5 beats. 2 min.

```
B01 — Nulmeting
trigger:   onStepEnter 0
visueel:   line chart, alleen 2019 punt zichtbaar, y-as: eur/m2
tekst:     "In 2019 betaalde een huurder in Arnhem-Noord gemiddeld 9,40 per m2."
transitie: geen

B02 — Stijging
trigger:   onStepEnter 1, progress 0-1
visueel:   lijn tekent zichzelf 2019 -> 2024
tekst:     "Tot 2024 steeg dat gemiddelde met 38%."
transitie: pin tijdens progress

B03 — Piek en correctie
trigger:   onStepEnter 2
visueel:   piek-punt highlighted (2023), correctie-punt daarna
tekst:     "De piek van 2023 werd gecorrigeerd door de wetswijziging."
transitie: geen

B04 — Vergelijking buurt
trigger:   onStepEnter 3
visueel:   tweede lijn verschijnt (Arnhem-Zuid), kleur contrast
tekst:     "In Arnhem-Zuid ging het trager, maar begon hoger."
transitie: geen

B05 — Conclusie
trigger:   onStepEnter 4
visueel:   beide lijnen, annotatie wetswijziging markeer
tekst:     "De grootste verschillen: 2021 en 2024."
           [bron: CBS Statline, geraadpleegd 15 april 2026]
transitie: pin-release
fallback:  statisch SVG van eindstaat chart
```

## Wat deze voorbeelden gemeen hebben

1. Elk script opent met een hook, geen opbouw.
2. Elke beat heeft een tekst die op zichzelf leesbaar is.
3. Elke beat heeft een fallback. Zonder uitzondering.
4. Bronnen staan genoemd per beat waar claims worden gemaakt.
5. De transitie uit beat N is gepland, niet toevallig.
6. Na de scrolly-sectie volgt reguliere long-form tekst. De scrolly is de haak, niet het hele verhaal.
