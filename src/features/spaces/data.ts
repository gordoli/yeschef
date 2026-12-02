"use client";

import { spacesDemo } from "@mocks/spaces";
import type { BookingStatus, SpaceBooking, SpacesDemo } from "@mocks/types";
import { createMockStore, failure, newId, success } from "@/features/shared/mock-store";
import { findVenue, openings, openingTotal } from "./catalog";

function isSpacesDemo(snapshot: unknown): snapshot is SpacesDemo {
  return typeof snapshot === "object" && snapshot !== null && "bookings" in snapshot && Array.isArray(snapshot.bookings);
}

const store = createMockStore("yeschef.spaces.v1", spacesDemo, isSpacesDemo);
export const useSpaces = store.useSnapshot;

export const spaceStatuses: Record<BookingStatus, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  declined: "Declined",
};

export function isOpeningAvailable(bookings: SpaceBooking[], openingId: string) {
  return !bookings.some((booking) => booking.openingId === openingId && booking.status !== "declined");
}

export function requestSpace(openingId: string, draft: Pick<SpaceBooking, "title" | "headcount" | "notes">) {
  return store.mutate((current) => {
    const opening = openings.find((item) => item.id === openingId);
    const venue = opening && findVenue(opening.venueId);
    if (!opening || !venue || !isOpeningAvailable(current.bookings, openingId)) return failure("That opening is unavailable. Choose another time.");
    if (!Number.isInteger(draft.headcount) || draft.headcount < 1 || draft.headcount > venue.maxGuests) {
      return failure(`Enter a headcount between 1 and ${venue.maxGuests}.`);
    }
    if (!draft.title.trim() || !draft.notes.trim() || draft.title.length > 80 || draft.notes.length > 600) {
      return failure("Add a title and tell the venue what you’re using the space for.");
    }
    const booking: SpaceBooking = {
      ...draft,
      id: newId(),
      openingId,
      totalCents: openingTotal(venue, opening),
      status: "pending",
    };
    return success({ next: { bookings: [...current.bookings, booking] }, value: booking });
  });
}

export function reviewSpaceRequest(id: string, status: "confirmed" | "declined") {
  return store.mutate((current) => {
    const request = current.bookings.find((booking) => booking.id === id);
    if (request?.status !== "pending") return failure("This request has already been reviewed.");
    const bookings = current.bookings.map((booking) => booking.id === id ? { ...booking, status } : booking);
    return success({ next: { bookings }, value: id });
  });
}
