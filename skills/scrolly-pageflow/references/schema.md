# Story schema

JSON Schema voor chapter/scene structuur. Kan gebruikt worden voor validatie tijdens build.

## Volledig schema

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "Pageflow-stijl story",
  "type": "object",
  "required": ["slug", "title", "chapters"],
  "properties": {
    "slug": { "type": "string", "pattern": "^[a-z0-9-]+$" },
    "title": { "type": "string" },
    "subtitle": { "type": "string" },
    "authors": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["name"],
        "properties": {
          "name": { "type": "string" },
          "role": { "type": "string" }
        }
      }
    },
    "date": { "type": "string", "format": "date" },
    "reading_time_min": { "type": "integer", "minimum": 1 },
    "cover": {
      "type": "object",
      "required": ["image", "alt"],
      "properties": {
        "image": { "type": "string" },
        "alt": { "type": "string" }
      }
    },
    "theme": {
      "type": "string",
      "enum": ["editorial-dark", "editorial-light", "immersive"]
    },
    "navigation": {
      "type": "object",
      "properties": {
        "type": { "type": "string", "enum": ["top-bar", "side-dots", "none"] },
        "show_progress": { "type": "boolean" },
        "show_chapter_titles": { "type": "boolean" }
      }
    },
    "chapters": {
      "type": "array",
      "minItems": 1,
      "items": { "$ref": "#/definitions/chapter" }
    }
  },
  "definitions": {
    "chapter": {
      "type": "object",
      "required": ["id", "title", "scenes"],
      "properties": {
        "id": { "type": "string" },
        "title": { "type": "string" },
        "number": { "type": "integer" },
        "intro": { "type": "string" },
        "scenes": {
          "type": "array",
          "items": { "$ref": "#/definitions/scene" }
        }
      }
    },
    "scene": {
      "type": "object",
      "required": ["id", "type"],
      "properties": {
        "id": { "type": "string" },
        "type": {
          "type": "string",
          "enum": ["hero", "scrolly", "longform", "media", "chart", "quote"]
        }
      },
      "oneOf": [
        { "$ref": "#/definitions/sceneHero" },
        { "$ref": "#/definitions/sceneScrolly" },
        { "$ref": "#/definitions/sceneLongform" },
        { "$ref": "#/definitions/sceneMedia" },
        { "$ref": "#/definitions/sceneChart" },
        { "$ref": "#/definitions/sceneQuote" }
      ]
    },
    "sceneHero": {
      "type": "object",
      "properties": {
        "type": { "const": "hero" },
        "background": { "type": "string" },
        "background_alt": { "type": "string" },
        "title": { "type": "string" },
        "subtitle": { "type": "string" }
      }
    },
    "sceneScrolly": {
      "type": "object",
      "required": ["pattern", "beats"],
      "properties": {
        "type": { "const": "scrolly" },
        "pattern": {
          "type": "string",
          "enum": [
            "sticky-image-overlay",
            "sticky-image-side",
            "sticky-video",
            "sticky-map",
            "sticky-chart",
            "image-sequence",
            "horizontal-pin"
          ]
        },
        "background": { "type": "string" },
        "beats": {
          "type": "array",
          "minItems": 2,
          "items": { "$ref": "#/definitions/beat" }
        }
      }
    },
    "sceneLongform": {
      "type": "object",
      "required": ["body"],
      "properties": {
        "type": { "const": "longform" },
        "body": { "type": "string" }
      }
    },
    "sceneMedia": {
      "type": "object",
      "required": ["format", "source"],
      "properties": {
        "type": { "const": "media" },
        "format": { "type": "string", "enum": ["audio", "video"] },
        "source": { "type": "string" },
        "poster": { "type": "string" },
        "duration_sec": { "type": "integer" },
        "transcript": { "type": "string" },
        "caption": { "type": "string" }
      }
    },
    "sceneChart": {
      "type": "object",
      "required": ["chart_type", "data_source"],
      "properties": {
        "type": { "const": "chart" },
        "chart_type": { "type": "string", "enum": ["line", "bar", "area", "scatter", "map"] },
        "data_source": { "type": "string" },
        "x": { "type": "string" },
        "y": { "type": "string" },
        "annotations": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "at": {},
              "text": { "type": "string" }
            }
          }
        },
        "caption": { "type": "string" }
      }
    },
    "sceneQuote": {
      "type": "object",
      "required": ["text"],
      "properties": {
        "type": { "const": "quote" },
        "text": { "type": "string" },
        "attribution": { "type": "string" },
        "background": { "type": "string" }
      }
    },
    "beat": {
      "type": "object",
      "required": ["id", "text"],
      "properties": {
        "id": { "type": "string" },
        "title": { "type": "string" },
        "text": { "type": "string" },
        "image": { "type": "string" },
        "alt": { "type": "string" },
        "video": { "type": "string" },
        "poster": { "type": "string" },
        "location": {
          "type": "object",
          "properties": {
            "lng": { "type": "number" },
            "lat": { "type": "number" },
            "zoom": { "type": "number" },
            "pitch": { "type": "number" },
            "bearing": { "type": "number" }
          }
        },
        "variant": { "type": "string", "enum": ["default", "pullquote"] },
        "source": {
          "type": "object",
          "properties": {
            "text": { "type": "string" },
            "url": { "type": "string" },
            "date": { "type": "string" }
          }
        }
      }
    }
  }
}
```

## Validatie

Met `ajv-cli`:

```bash
npm i -g ajv-cli
ajv validate -s schema.json -d story.yaml
```

Of in Hugo via een klein Node-script in `scripts/validate-stories.mjs`.
