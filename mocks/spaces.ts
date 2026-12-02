import type { SpacesDemo, Venue, VenueOpening } from "./types";

export const spaceActors = { cook: "Maya Torres", host: "Venue team" } as const;

export const venues: Venue[] = [
  {
    id: "daybreak-kitchen",
    name: "Daybreak Kitchen",
    kind: "Prep kitchen",
    neighborhood: "Fort Greene",
    description: "A shared commercial prep kitchen for batch cooking, recipe testing, and baking. Book a morning block and work from your own station.",
    amenities: ["Convection oven", "Cold storage", "Stainless worktops", "Dish station"],
    maxGuests: 4,
    hourlyCents: 4500,
    photo: { src: "/photos/shared-kitchen-prep.webp", alt: "Shared prep kitchen with stainless counters and a commercial oven" },
  },
  {
    id: "linen-room",
    name: "The Linen Room",
    kind: "Restaurant",
    neighborhood: "Clinton Hill",
    description: "A small dining room and open kitchen for a seated dinner or one-night pop-up. Tables, chairs, and a service pass are included.",
    amenities: ["Open kitchen", "Dining room", "Service pass", "Dishware"],
    maxGuests: 24,
    hourlyCents: 9000,
    photo: { src: "/photos/space-for-a-menu.webp", alt: "Sunlit restaurant with an open kitchen and timber seating" },
  },
  {
    id: "good-hour-cafe",
    name: "Good Hour Café",
    kind: "Café",
    neighborhood: "Bedford-Stuyvesant",
    description: "A bright café counter for a weekend bake sale or a small food drop. This opening includes counter space and a display case.",
    amenities: ["Display case", "Counter space", "Handwashing sink", "Front window"],
    maxGuests: 12,
    hourlyCents: 3500,
    photo: { src: "/photos/neighborhood-cafe.webp", alt: "Neighborhood café with a sunny pastry counter" },
  },
];

export const openings: VenueOpening[] = [
  { id: "daybreak-dec-12", venueId: "daybreak-kitchen", date: "2026-12-12", start: "08:00", end: "12:00" },
  { id: "daybreak-dec-13", venueId: "daybreak-kitchen", date: "2026-12-13", start: "09:00", end: "13:00" },
  { id: "linen-dec-13", venueId: "linen-room", date: "2026-12-13", start: "16:00", end: "22:00" },
  { id: "linen-dec-19", venueId: "linen-room", date: "2026-12-19", start: "17:00", end: "22:00" },
  { id: "good-hour-dec-12", venueId: "good-hour-cafe", date: "2026-12-12", start: "09:00", end: "13:00" },
  { id: "good-hour-dec-19", venueId: "good-hour-cafe", date: "2026-12-19", start: "09:00", end: "13:00" },
];

export const spacesDemo: SpacesDemo = { bookings: [] };
