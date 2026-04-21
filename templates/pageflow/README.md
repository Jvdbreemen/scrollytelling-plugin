# Pageflow templates

Chapter/scene-schema voor long-form multimedia. Ontkoppeld van Rails Pageflow.

## Inhoud

| Bestand | Doel |
|---------|------|
| `schema.json` | JSON Schema voor story/chapter/scene validatie |
| `validate.mjs` | Node-script om YAML/JSON te valideren tegen het schema |

Voor renderer-code zie:
- `skills/scrolly-pageflow/references/hugo-renderer.md` — Hugo partials
- `skills/scrolly-pageflow/references/react-renderer.md` — React components
- `skills/scrolly-pageflow/references/voorbeeld-story.yaml` — compleet 4-hoofdstukken voorbeeld

## Validatie

```bash
cd templates/pageflow
npm i ajv ajv-formats js-yaml
node validate.mjs /path/to/story.yaml
```

Of met globale install:

```bash
npm i -g ajv-cli
ajv validate -s schema.json -d story.yaml
```

## Workflow

1. Schrijf story in YAML volgens `voorbeeld-story.yaml`
2. Valideer: `node validate.mjs story.yaml`
3. Render via Hugo (`data/stories/<slug>.yaml` → partials) of React (JSON → Story component)
