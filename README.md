# YesChef

YesChef is exploring two ways to work in food. Crew connects chefs with independent cooks for shifts. Spaces helps independent cooks request kitchens and venues.

## Run locally

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000) for the About page. [Resources](http://localhost:3000/resources) includes the design guide and demo walkthroughs. The project uses Next.js App Router, TypeScript, Tailwind, Radix UI, and locally bundled Poppins.

## Marketplace demos

- **Crew** (`/crew`) includes the cook roster, editable portfolios, open shift applications, and direct bookings. Feature code lives in `src/features/crew/`.
- **Spaces** (`/spaces`) includes venue browsing, time-slot requests, and a venue desk. Feature code lives in `src/features/spaces/`.
- The root `mocks/` folder contains types and fixtures for both. Each direction keeps its own browser-local state and uses the same persistence helper in `src/features/shared/`. The demos run without a database, credentials, or environment variables.

## Design theme

[`src/theme/marketplace.css`](src/theme/marketplace.css) contains the color, type, spacing, rounding, glass, and motion tokens. Use the Tailwind scale for common values and add named tokens there for custom values.

## Photography

The [homepage backdrop](public/photos/kitchen-after-hours.webp) and [cooks on the line](public/photos/cooks-on-the-line.webp) were generated with the built-in ImageGen tool.

**Homepage backdrop**

> Use case: photorealistic-natural. Create a landscape 16:9 full-bleed website hero photograph of a working neighborhood restaurant kitchen in Brooklyn just before dinner service. Cinematic editorial 35mm film look. View across a real stainless steel pass counter, with the indistinct movement of an apron-clad cook slightly right of center, brick and muted olive tile, copper pans, warm heat lamps and a small pool of poppy-red light. Soft lens blur and a little directional motion blur, like looking into the kitchen through steamed glass, while the silhouette of the cook and recognizable kitchen details still read. Warm amber and paprika against espresso and muted olive, with deep dark tones and gentle highlights. Edge-to-edge, immersive; keep the central area uncluttered and low contrast so large cream-colored web typography can overlay it legibly. Subject and central counter must still make sense in a narrow center crop. Natural documentary photography, tactile grain and film halation, visually rich yet softly focused. No signage, letters, logos, text, borders, UI, or watermarks.

**Cooks on the line**

> Use case: photorealistic-natural. Wide landscape editorial photograph for YesChef's About page. Two independent adult cooks shoulder to shoulder at the stainless pass of a small Brooklyn restaurant, one setting a plate down while the other finishes it. Candid side angle at counter height, relaxed concentration, practical aprons and lived-in kitchen detail. A sharp foreground plate, tactile towels and steel, warm amber spill from a heat lamp against cool blue shadows, natural skin texture, fine 35mm film grain. Compose both people and the action within the center of the frame for a responsive crop. No posed smiles, text, signage, logos, or watermarks.

**About and use-case photos**

The following images were also generated with the built-in ImageGen tool.

[`before-service.webp`](public/photos/before-service.webp)

> Use case: photorealistic-natural. A wide landscape editorial photograph for a food-industry blog, shot from just inside a small restaurant kitchen before dinner service. Two cooks in dark work aprons, seen three-quarter profile at a stainless counter, talking through the evening’s prep while one gestures toward a tray of ingredients. Candid body language, a working hood and open shelves, warm overhead light against blue shadows, subtle 35mm film grain. Frame both cooks and their hands inside the center of a 3:2 crop. No legible text, logos, or watermark.

[`space-for-a-menu.webp`](public/photos/space-for-a-menu.webp)

> Use case: photorealistic-natural. A wide landscape editorial photograph of a small neighborhood restaurant an hour before a guest dinner. Sun through front windows, white tile, warm timber stools and a visible open kitchen with a clean steel worktop. An independent cook in an apron carries a tray through the middle distance with their face turned away. The space is the subject, shot naturally at eye level with soft late-afternoon light, warm neutral color and gentle film grain. Keep the cook and doorway inside the center of a 3:2 crop. No text, signage, logos, or watermarks.

[`pop-up-prep.webp`](public/photos/pop-up-prep.webp)

> Use case: photorealistic-natural. Wide 3:2 food editorial photograph, overhead at a slight angle: a cook’s hands portioning fresh dumplings into neat rows on a parchment-lined sheet pan to get ready for a sold-out dinner pop-up. Individual irregular handmade folds, flour on the worktop, a small bowl of filling and a folded striped cloth at the frame edge. Close tactile framing, indirect kitchen light, soft desaturated warm tones, fine documentary film grain. Keep the hands and dumplings centered so a wider crop still reads. No text, signage, logos, or watermarks.

[`shared-kitchen-prep.webp`](public/photos/shared-kitchen-prep.webp)

> Use case: photorealistic-natural. Wide 3:2 food editorial photograph of a bright shared commercial prep kitchen in the morning. In the foreground, a stainless workbench holds a digital scale with an unreadable display, metal mixing bowls, blood oranges and several neatly arranged dough portions. A clean commercial oven and rolling rack sit in the background. No people in frame. Crisp cool window light and faint warm highlights, tactile film texture, documentary composition with the workbench centered. No legible text, signage, logos, or watermarks.


## Checks

```sh
npm run typecheck
npm run lint
npm run build
```
