# Scroll-script template

Kopieer deze structuur voor een nieuw verhaal. Vul in, laat leeg als niet van toepassing.

## Project

```
Titel:           
Onderwerp (1 zin):
Doelgroep:       
Kanaal:          
Geschatte duur:  
Hoofdinvalshoek: 
Pattern (zie references/patterns-selectie.md):
```

## Assets checklist

```
[ ] Foto's            — aantal, resolutie, bron, rechten
[ ] Video             — duur, formaat, poster-frame
[ ] Audio             — duur, bron, transcript beschikbaar?
[ ] Kaart-data        — GeoJSON, coordinaten, lagen
[ ] Chart-data        — CSV, bron, updateschema
[ ] Tekst             — concept aanwezig, lengte, gecheckt door eindredactie
[ ] Bronnenlijst APA7 — compleet?
```

## Beat-blokken

Kopieer dit blok per beat. Aanvullen wat van toepassing is, verwijderen wat niet.

```
B01 — [titel van de beat]

Trigger
  Type:      enter | exit | progress | label
  Waarde:    [voor progress: 0-1, voor label: naam]
  Offset:    [0.5 default, of custom zoals "100px"]

Visueel
  Asset:     [bestandsnaam of beschrijving]
  Staat:     [full/faded/scaled/zoomed/overlayed]
  Duur:      [viewport hoogtes, bijv. 1.5vh of 80% vh]

Tekst-track
  Type:      quote | caption | voice-over | geen
  Inhoud:    [letterlijke tekst]
  Positie:   [left | right | center | overlay-bottom]
  Bron:      [APA7-verwijzing indien claim]

Transitie uit
  Techniek:  [fade | scale | pin-release | cross-fade | slide]
  Duur:      [ms]
  Easing:    [ease-out | cubic-bezier(...)]

Fallback (reduced-motion / no-JS)
  [Wat blijft zichtbaar? Welke leesvolgorde?]

Notities
  [Redactionele opmerkingen, risico's, vragen]
```

## Narratief-zonder-scroll

Plak hier de tekst-track als lopend artikel. Dit is de fallback en de screen-reader-versie.

```
[titel]

[paragraaf 1 — beat 1 en 2]

[paragraaf 2 — beat 3 en 4]

...
```

## Bronnenlijst (APA7)

```
Auteur, A. A. (jaar). Titel. Uitgever. URL
```
