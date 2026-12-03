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


**Crew and Spaces backdrops**

Both hero images were generated with the built-in ImageGen tool and saved as WebP.

[`crew-hero.webp`](public/photos/crew-hero.webp)

> Use case: photorealistic-natural. Create a wide 16:9 full-bleed hero photograph for YesChef Crew, a site where chefs find cooks. A tight kitchen team in the middle of dinner service at a Brooklyn open kitchen, seen from across the stainless pass at counter height. Two apron-clad adult cooks work in profile at the opposing edges of the frame, one plating and the other passing a pan, with softly drifting steam, a long steel counter, and warm pinpoints from heat lamps. Give the central half of the frame quiet, dark, mid-tone-blue negative space where a large white title will sit. Readable silhouettes near the central area on mobile crop. Documentary 35mm look, natural body language, tactile materials, lightly soft lens, cool inky shadows, a little copper and burgundy warmth. Cinematic photography only, no type, logos, graphics, or watermarks.

[`spaces-hero.webp`](public/photos/spaces-hero.webp)

> Use case: photorealistic-natural. Create a wide 16:9 full-bleed hero photograph for YesChef Spaces, a site where cooks find kitchens and venues. An empty Brooklyn dining room and open kitchen just before opening, viewed straight in through an archway. On the left are tall street-facing windows with soft blue dusk light and bentwood chairs, on the right there is a warm stainless prep counter, pale tile, and a few amber pendant lights. Center the sightline on the dim kitchen opening and keep the central half subdued, low contrast, and free of individual bright fixtures so white headline type can overlay it. Wide eye-level environmental composition, deep ink and slate shadows with honey-colored light, softly focused cinematic 35mm realism. Photo only. No people, letters, signage, logos, or watermark.

**Crew portfolio photos**

The portraits and featured food photos were generated with the built-in ImageGen tool.

[`maya-torres.webp`](public/photos/crew/maya-torres.webp)

> Use case: photorealistic-natural. A 4:5 vertical editorial portrait of a fictional Brooklyn pop-up cook, a Latina woman in her early thirties with dark curly hair loosely tied back, in a navy work apron over a pale blue cotton shirt. She stands at a quiet restaurant prep counter with a direct, relaxed expression. Chest-up crop with her eyes just above the center and room around her shoulders. Soft window light from camera left, simple stainless and off-white tile blurred behind her, warm skin and muted cool shadows, subtle 35mm grain, natural candid portrait. No text, logos, watermark, chef hat, or graphics.

[`jamie-cho.webp`](public/photos/crew/jamie-cho.webp)

> Use case: photorealistic-natural. A 4:5 vertical editorial portrait of a fictional Korean American pastry cook in their thirties, with short black hair, a flour-dusted dark denim apron, and a cream cotton tee. Chest-up at the doorway between a bakery kitchen and a window-lit prep room, looking at the camera with a small relaxed smile. Face centered with space around the shoulders. Honey-toned daylight, warm timber and soft steel in the blurred background, tactile film grain, natural skin texture, documentary photography. No text, logos, watermark, or graphics.

[`devon-ellis.webp`](public/photos/crew/devon-ellis.webp)

> Use case: photorealistic-natural. A 4:5 vertical editorial portrait of a fictional Black Brooklyn grill cook in his late thirties, wearing a deep olive apron over a black cotton shirt, short cropped hair and a neatly kept beard. He is standing at the end of an open-kitchen pass before dinner, chest-up, face centered, open relaxed expression. Indirect daylight and warm glow from a heat lamp in the soft background, subtle grain, documentary film photography and natural skin texture. No text, logos, watermark, or graphics.

[`maya-dumplings.webp`](public/photos/crew/maya-dumplings.webp)

> Use case: photorealistic-natural. Wide 3:2 editorial food photograph from a neighborhood Brooklyn dumpling pop-up. A shallow off-white stoneware platter of crisp-bottomed dumplings with dark soy dipping sauce and a light spring onion garnish, set on a worn timber table. Catch the sheen and uneven handmade folds, a linen towel at the edge. Indirect afternoon window light, subdued appetizing color and fine 35mm grain. Keep the plate central with breathing room for a 4:3 crop. No people, signage, text, logos, or watermark.

[`jamie-pastry.webp`](public/photos/crew/jamie-pastry.webp)

> Use case: photorealistic-natural. Wide 3:2 food editorial photo looking slightly down over a cooling rack of freshly baked, deeply laminated morning buns and croissants in a small Brooklyn bakery. Flaky layers and scattered crumbs, a blue striped tea towel, soft golden early-morning light on steel and timber, fine 35mm grain. Keep pastries in the center for a 4:3 crop. Natural documentary food styling. No text, people, signs, logos, or watermark.

[`devon-grill.webp`](public/photos/crew/devon-grill.webp)

> Use case: photorealistic-natural. Wide 3:2 editorial food photograph of a small open-fire dinner in Brooklyn. Close view of blistered peppers and a few thick-cut mushroom skewers on a well-used grill over glowing coals, a curl of smoke cut by side light. Dark inky background, textured embers, copper highlights and deep green. Center the food and grill for a 4:3 crop. Natural documentary food photography, tactile subtle 35mm grain. No text, people, logos, or watermarks.

## Checks

```sh
npm run typecheck
npm run lint
npm run build
```
