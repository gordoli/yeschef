import type { CookPortfolioDetails } from "./types";

export const cookPortfolios: Partial<Record<string, CookPortfolioDetails>> = {
  "maya-torres": {
    headline: "Prep cook & pop-up collaborator",
    portrait: { src: "/photos/crew/maya-torres.webp", alt: "Portrait of Maya Torres in a navy apron at a prep counter" },
    gallery: [
      { src: "/photos/crew/maya-dumplings.webp", alt: "Crisp-bottomed dumplings and a bowl of dipping sauce", caption: "Dumpling night" },
      { src: "/photos/pop-up-prep.webp", alt: "Hands folding dumplings into rows on a sheet pan", caption: "Hand-folded dumpling prep" },
      { src: "/photos/before-service.webp", alt: "Two cooks talking through prep at a stainless counter", caption: "Prep before service" },
      { src: "/photos/space-for-a-menu.webp", alt: "A sunlit dining room with an open kitchen set up for service", caption: "Pop-up dining room" },
    ],
    instagramHandle: "@mayatorres.demo",
  },
  "jamie-cho": {
    headline: "Pastry cook & brunch prep",
    portrait: { src: "/photos/crew/jamie-cho.webp", alt: "Portrait of Jamie Cho in a denim apron in a bakery" },
    gallery: [
      { src: "/photos/crew/jamie-pastry.webp", alt: "Laminated morning buns and croissants cooling on a wire rack", caption: "Morning pastry batch" },
      { src: "/photos/neighborhood-cafe.webp", alt: "Croissants and small cakes arranged in a bakery display case", caption: "Weekend pastry counter" },
      { src: "/photos/shared-kitchen-prep.webp", alt: "Portioned dough and mixing bowls on a workbench", caption: "Dough prep and scaling" },
      { src: "/photos/space-for-a-menu.webp", alt: "A sunlit restaurant dining room with set tables", caption: "Guest brunch setup" },
    ],
    instagramHandle: "@jamiecho.demo",
  },
  "devon-ellis": {
    headline: "Grill cook & off-site catering",
    portrait: { src: "/photos/crew/devon-ellis.webp", alt: "Portrait of Devon Ellis in an olive apron at a kitchen pass" },
    gallery: [
      { src: "/photos/crew/devon-grill.webp", alt: "Blistered peppers and mushroom skewers over glowing coals", caption: "Open-fire dinner" },
      { src: "/photos/cooks-on-the-line.webp", alt: "Two cooks finishing a plate at the pass", caption: "Dinner service" },
      { src: "/photos/space-for-a-menu.webp", alt: "A dining room set for a guest dinner", caption: "Pop-up dining room" },
      { src: "/photos/crew-hero.webp", alt: "Cooks working on either side of a busy restaurant pass", caption: "On the line" },
    ],
    instagramHandle: "@devonellis.demo",
  },
};
