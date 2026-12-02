import { openings, spaceActors, venues } from "@mocks/spaces";
import type { Venue, VenueOpening } from "@mocks/types";
import { minutes } from "@/features/shared/format";

export { openings, spaceActors, venues };

export function findVenue(id: string) {
  return venues.find((venue) => venue.id === id);
}

export function openingTotal(venue: Venue, opening: VenueOpening) {
  return Math.round(venue.hourlyCents * (minutes(opening.end) - minutes(opening.start)) / 60);
}
