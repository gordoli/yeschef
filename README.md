# YesChef

YesChef is a local demo of a Brooklyn marketplace for makers, neighborhood food venues, and diners. It uses Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, and locally bundled Poppins.

## Run locally

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The demo uses fictional data and runs without services or setup credentials.

## Walk through the demo

1. In **Find a spot**, select **Café**, choose December 5, 2026 in the calendar, then select **Apply dates** and **Find spots**.
2. Open **Saturday pastry counter**. Use the prefilled proposal to submit a ten-unit demo request for cardamom shortbread.
3. From the role menu, select **Host · Juniper Café**. Open the incoming request and send the offer at $3 per accepted unit.
4. Switch to **Maker · Mina Park**. Open the request in **My requests** and accept the $30 offer.
5. Reopen the request in each role. Both views show revision 1 and **Accepted · review pending**. **Explore food** includes a separate seeded appearance from Crumb & Seed.

Demo changes live in this browser’s local storage. Clear this site’s storage to reset the walkthrough. Fixture dates use venue-local time in Brooklyn and stay fixed for repeatable testing.

Open **Resources** from the navigation for the theme swatches, product requirements, and demo walkthrough.

The [hero backdrop](public/photos/kitchen-after-hours.webp) was generated with the built-in ImageGen tool using this prompt:

> Use case: photorealistic-natural. Create a landscape 16:9 full-bleed website hero photograph of a working neighborhood restaurant kitchen in Brooklyn just before dinner service. Cinematic editorial 35mm film look. View across a real stainless steel pass counter, with the indistinct movement of an apron-clad cook slightly right of center, brick and muted olive tile, copper pans, warm heat lamps and a small pool of poppy-red light. Soft lens blur and a little directional motion blur, like looking into the kitchen through steamed glass, while the silhouette of the cook and recognizable kitchen details still read. Warm amber and paprika against espresso and muted olive, with deep dark tones and gentle highlights. Edge-to-edge, immersive; keep the central area uncluttered and low contrast so large cream-colored web typography can overlay it legibly. Subject and central counter must still make sense in a narrow center crop. Natural documentary photography, tactile grain and film halation, visually rich yet softly focused. No signage, letters, logos, text, borders, UI, or watermarks.

## Project layout

- `mocks/types.ts` and `mocks/fixtures.ts` hold the marketplace contracts and seeded records.
- `src/lib/marketplace/store.ts` owns fixture reads, browser persistence, and request transitions.
- `src/theme/marketplace.css` is the source for colors, typography, the spacing scale, radii, and visual effects. Use the Tailwind scale for common values and add named tokens here for custom values. `src/theme/browse.css` applies the tokens to marketplace components.

## Checks

```sh
npm run typecheck
npm run lint
npm run build
```
