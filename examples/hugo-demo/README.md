# Hugo demo

Minimale Hugo-site die de scrolly-templates demonstreert. Gedachte: kopieer naar een nieuwe Hugo-map, zet er een theme bij (of gebruik plain HTML via `layouts/`), run `hugo server`.

## Structuur

```
examples/hugo-demo/
├── hugo.toml
├── content/
│   └── demo/
│       └── index.md         # Scrolly-demo content met beats in front matter
├── layouts/
│   ├── _default/
│   │   └── single.html
│   ├── partials/
│   │   └── scrolly-section.html    # Kopie uit templates/hugo/
│   └── shortcodes/
│       └── scrolly.html            # Kopie uit templates/hugo/
└── static/
    ├── css/scrolly.css             # Kopie uit templates/hugo/
    ├── js/scrolly.js               # Kopie uit templates/hugo/
    └── stories/demo/               # Plaats hier 3 demo-afbeeldingen
        ├── 01.jpg
        ├── 02.jpg
        └── 03.jpg
```

## Opstarten

```bash
cd examples/hugo-demo
hugo server
# Open http://localhost:1313/demo/
```

## Hoe het werkt

`content/demo/index.md` bevat in zijn front matter een lijst `beats`:

```yaml
beats:
  - id: b01
    image: "01.jpg"
    alt: "Foto 1"
    text: "Eerste beat tekst."
  - id: b02
    ...
```

In de body wordt de scrolly-shortcode gebruikt:

```markdown
## Titel

Inleidende tekst.

{{< scrolly pattern="sticky-image-side" data="beats" >}}

Slottekst.
```

De `scrolly.html`-shortcode roept `scrolly-section.html` partial aan met de beats uit front matter.
