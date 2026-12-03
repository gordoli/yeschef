"use client";

import { crewDemo } from "@mocks/crew";
import type { CookProfile, CrewDemo, CrewResponse, CrewResponseStatus, CrewShift, ShiftDraft } from "@mocks/types";
import { isDate, isTime } from "@/features/shared/format";
import { createMockStore, failure, newId, success } from "@/features/shared/mock-store";
import { portfolioLink } from "./social";

function isCrewDemo(snapshot: unknown): snapshot is CrewDemo {
  if (typeof snapshot !== "object" || snapshot === null) return false;
  return "profiles" in snapshot && Array.isArray(snapshot.profiles)
    && "shifts" in snapshot && Array.isArray(snapshot.shifts)
    && "responses" in snapshot && Array.isArray(snapshot.responses);
}

const store = createMockStore("yeschef.crew.v1", crewDemo, isCrewDemo);
export const useCrew = store.useSnapshot;

export const crewStatuses: Record<CrewResponseStatus, string> = {
  applied: "Applied",
  invited: "Booking offered",
  booked: "Booked",
  declined: "Declined",
  closed: "Filled",
};

export function isShiftBooked(responses: CrewResponse[], shiftId: string) {
  return responses.some((response) => response.shiftId === shiftId && response.status === "booked");
}

export function postShift(draft: ShiftDraft, cookId?: string) {
  return store.mutate((current) => {
    if (!draft.title.trim() || !draft.details.trim() || draft.title.length > 80 || draft.details.length > 600) {
      return failure("Enter a shift title and describe the work.");
    }
    if (!isDate(draft.date) || !isTime(draft.start) || !isTime(draft.end) || draft.start >= draft.end) {
      return failure("Choose a date and an end time after the start time on the same day.");
    }
    if (!Number.isSafeInteger(draft.payCents) || draft.payCents <= 0) return failure("Enter a positive amount for total shift pay.");
    if (cookId && !current.profiles.some((profile) => profile.id === cookId)) return failure("That cook’s profile is unavailable.");

    const shift: CrewShift = { ...draft, id: newId(), visibility: cookId ? "direct" : "open" };
    const responses: CrewResponse[] = cookId
      ? [...current.responses, { id: newId(), shiftId: shift.id, cookId, status: "invited" }]
      : current.responses;
    return success({ next: { ...current, shifts: [...current.shifts, shift], responses }, value: shift });
  });
}

export function applyForShift(shiftId: string, cookId: string) {
  return store.mutate((current) => {
    const shift = current.shifts.find((item) => item.id === shiftId);
    if (!current.profiles.some((profile) => profile.id === cookId)) return failure("This cook’s profile is unavailable.");
    if (shift?.visibility !== "open" || isShiftBooked(current.responses, shiftId)) {
      return failure("This shift is no longer open.");
    }
    if (current.responses.some((response) => response.shiftId === shiftId && response.cookId === cookId)) {
      return failure("You’ve already applied for this shift.");
    }
    const response: CrewResponse = { id: newId(), shiftId, cookId, status: "applied" };
    return success({ next: { ...current, responses: [...current.responses, response] }, value: response });
  });
}

export function offerBooking(responseId: string) {
  return store.mutate((current) => {
    const application = current.responses.find((response) => response.id === responseId);
    if (application?.status !== "applied") return failure("This application is no longer available.");
    if (current.responses.some((response) => response.shiftId === application.shiftId && (response.status === "invited" || response.status === "booked"))) {
      return failure("This shift already has an active booking offer or a booked cook.");
    }
    const responses = current.responses.map((response) => response.id === responseId
      ? { ...response, status: "invited" as const }
      : response);
    return success({ next: { ...current, responses }, value: application.shiftId });
  });
}

export function answerBooking(responseId: string, cookId: string, status: "booked" | "declined") {
  return store.mutate((current) => {
    const offer = current.responses.find((response) => response.id === responseId);
    if (offer?.status !== "invited" || offer.cookId !== cookId) return failure("This booking offer is no longer available.");
    const shift = current.shifts.find((item) => item.id === offer.shiftId);
    if (!shift || isShiftBooked(current.responses, shift.id)) return failure("This shift is no longer available.");

    if (status === "booked" && current.responses.some((response) => {
      if (response.cookId !== offer.cookId || response.status !== "booked") return false;
      const existing = current.shifts.find((item) => item.id === response.shiftId);
      return existing?.date === shift.date && existing.start < shift.end && existing.end > shift.start;
    })) {
      return failure("You already have a booking that overlaps these hours.");
    }

    const responses = current.responses.map((response): CrewResponse => {
      if (response.id === responseId) return { ...response, status };
      if (status === "booked" && response.shiftId === shift.id && response.status === "applied") {
        return { ...response, status: "closed" };
      }
      return response;
    });
    return success({ next: { ...current, responses }, value: shift.id });
  });
}

type Portfolio = Pick<CookProfile, "bio" | "availability" | "specialties" | "projects" | "socials">;

export function savePortfolio(cookId: string, portfolio: Portfolio) {
  return store.mutate((current) => {
    if (!portfolio.bio || !portfolio.availability || !portfolio.specialties.length || !portfolio.projects.length) {
      return failure("Add a bio, availability, a specialty, and a work example.");
    }
    const links = portfolio.socials;
    if (links?.instagram && !portfolioLink(links.instagram, "instagram")) return failure("Enter an HTTPS Instagram profile URL.");
    if (links?.website && !portfolioLink(links.website, "website")) return failure("Enter an HTTPS website URL.");
    if (!current.profiles.some((profile) => profile.id === cookId)) return failure("This cook’s profile is unavailable.");
    const profiles = current.profiles.map((profile) => profile.id === cookId ? { ...profile, ...portfolio } : profile);
    return success({ next: { ...current, profiles }, value: cookId });
  });
}
