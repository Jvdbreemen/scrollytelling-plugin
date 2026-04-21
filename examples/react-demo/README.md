# React demo

Minimale Next.js App Router setup die de scrolly-componenten demonstreert.

## Setup

```bash
npx create-next-app@latest my-scrolly-demo --typescript --tailwind --app
cd my-scrolly-demo
npm i gsap

# Kopieer de templates
cp -r ../../../templates/react src/scrollytelling

# Kopieer demo-page
cp ../page.tsx src/app/demo/page.tsx

# Kopieer styles
cat ../../../templates/react/scrolly.css >> src/app/globals.css

npm run dev
# Open http://localhost:3000/demo
```

## Wat je ziet

Een `StickyImageStory` met drie beats:
1. Wisselende afbeeldingen per beat
2. Tekst aan de zijkant
3. Fallback naar stepper bij `prefers-reduced-motion`

## Placeholder afbeeldingen

Gebruik [picsum.photos](https://picsum.photos) of eigen foto's. De demo-page verwacht `/img/demo-{1,2,3}.jpg` in `public/`.

## Volgende stappen

- Vervang demo-beats door echte story data
- Styling aanpassen aan eigen design system
- Andere patterns proberen: `MapStory` (vereist Mapbox token)
- `Scrollytelling.Root` primitives voor maatwerk-animaties
