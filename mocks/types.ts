export type CookProfile = {
  id: string;
  name: string;
  neighborhood: string;
  specialties: string[];
  bio: string;
  projects: string[];
  availability: string;
  socials?: { instagram?: string; website?: string };
};

export type CookPortfolioPhoto = {
  src: string;
  alt: string;
  caption: string;
};

export type CookPortfolioDetails = {
  headline: string;
  portrait: Pick<CookPortfolioPhoto, "src" | "alt">;
  gallery: CookPortfolioPhoto[];
  instagramHandle: string;
};

export type ShiftDraft = {
  title: string;
  date: string;
  start: string;
  end: string;
  payCents: number;
  details: string;
};

export type CrewShift = ShiftDraft & {
  id: string;
  visibility: "open" | "direct";
};

export type CrewResponseStatus = "applied" | "invited" | "booked" | "declined" | "closed";

export type CrewResponse = {
  id: string;
  shiftId: string;
  cookId: string;
  status: CrewResponseStatus;
};

export type CrewDemo = {
  profiles: CookProfile[];
  shifts: CrewShift[];
  responses: CrewResponse[];
};

export type SpaceKind = "Prep kitchen" | "Restaurant" | "Café";

export type Venue = {
  id: string;
  name: string;
  kind: SpaceKind;
  neighborhood: string;
  description: string;
  amenities: string[];
  maxGuests: number;
  hourlyCents: number;
  photo: { src: string; alt: string };
};

export type VenueOpening = {
  id: string;
  venueId: string;
  date: string;
  start: string;
  end: string;
};

export type BookingStatus = "pending" | "confirmed" | "declined";

export type SpaceBooking = {
  id: string;
  openingId: string;
  title: string;
  headcount: number;
  notes: string;
  totalCents: number;
  status: BookingStatus;
};

export type SpacesDemo = {
  bookings: SpaceBooking[];
};
