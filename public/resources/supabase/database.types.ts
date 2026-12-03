// Starter types for the YesChef SQL steps. Regenerate from the live schema
// once your Supabase project is set up. UUIDs, dates and times are strings.

type ShiftVisibility = "open" | "direct";
type ResponseStatus = "applied" | "invited" | "booked" | "declined" | "closed";
type VenueKind = "Prep kitchen" | "Restaurant" | "Café";
type SpaceBookingStatus = "pending" | "confirmed" | "declined";

type CookProfile = {
  user_id: string;
  slug: string;
  name: string;
  neighborhood: string;
  headline: string;
  bio: string;
  specialties: string[];
  projects: string[];
  availability: string;
  instagram_url: string | null;
  website_url: string | null;
  portrait_url: string | null;
  portrait_alt: string;
  is_published: boolean;
  created_at: string;
};

type PortfolioPhoto = {
  id: string;
  cook_id: string;
  image_url: string;
  alt: string;
  caption: string;
  position: number;
};

type CrewShift = {
  id: string;
  chef_id: string;
  kitchen_name: string;
  title: string;
  shift_date: string;
  start_time: string;
  end_time: string;
  pay_cents: number;
  details: string;
  visibility: ShiftVisibility;
  is_filled: boolean;
  created_at: string;
};

type CrewResponse = {
  id: string;
  shift_id: string;
  chef_id: string;
  cook_id: string;
  status: ResponseStatus;
  booked_range: string | null;
  created_at: string;
};

type Venue = {
  id: string;
  owner_id: string;
  slug: string;
  name: string;
  kind: VenueKind;
  neighborhood: string;
  description: string;
  amenities: string[];
  max_guests: number;
  hourly_cents: number;
  photo_url: string | null;
  photo_alt: string;
  is_published: boolean;
  created_at: string;
};

type VenueOpening = {
  id: string;
  venue_id: string;
  opening_date: string;
  start_time: string;
  end_time: string;
  is_held: boolean;
};

type SpaceBooking = {
  id: string;
  opening_id: string;
  venue_id: string;
  host_id: string;
  renter_id: string;
  title: string;
  headcount: number;
  notes: string;
  total_cents: number;
  status: SpaceBookingStatus;
  created_at: string;
};

type NewRow<Row, Required extends keyof Row> = Pick<Row, Required> & Partial<Omit<Row, Required>>;
type Table<Row, Insert = never, Update = never, Relationships = []> = { Row: Row; Insert: Insert; Update: Update; Relationships: Relationships };
type Relation<Name extends string, Columns extends string[], Target extends string, TargetColumns extends string[]> = {
  foreignKeyName: Name;
  columns: Columns;
  referencedRelation: Target;
  referencedColumns: TargetColumns;
  isOneToOne: false;
};
type Rpc<Args> = { Args: Args; Returns: string };

type VenueDetails = Omit<Venue, "id" | "owner_id" | "created_at">;
type NewVenue = NewRow<VenueDetails & Pick<Venue, "owner_id">, "owner_id" | "slug" | "name" | "kind" | "neighborhood" | "description" | "max_guests" | "hourly_cents">;

export type Database = {
  public: {
    Tables: {
      cook_profiles: Table<CookProfile, NewRow<CookProfile, "user_id" | "slug" | "name" | "neighborhood">, Partial<CookProfile>>;
      cook_portfolio_photos: Table<PortfolioPhoto, NewRow<PortfolioPhoto, "cook_id" | "image_url" | "alt" | "position">, Partial<PortfolioPhoto>, [
        Relation<"cook_portfolio_photos_cook_id_fkey", ["cook_id"], "cook_profiles", ["user_id"]>,
      ]>;
      crew_shifts: Table<CrewShift>;
      crew_responses: Table<CrewResponse, never, never, [
        Relation<"crew_responses_shift_id_chef_id_fkey", ["shift_id", "chef_id"], "crew_shifts", ["id", "chef_id"]>,
        Relation<"crew_responses_cook_id_fkey", ["cook_id"], "cook_profiles", ["user_id"]>,
      ]>;
      venues: Table<Venue, NewVenue, Partial<VenueDetails>>;
      venue_openings: Table<VenueOpening, Omit<VenueOpening, "id" | "is_held">, never, [
        Relation<"venue_openings_venue_id_fkey", ["venue_id"], "venues", ["id"]>,
      ]>;
      space_bookings: Table<SpaceBooking, never, never, [
        Relation<"space_bookings_opening_id_venue_id_fkey", ["opening_id", "venue_id"], "venue_openings", ["id", "venue_id"]>,
        Relation<"space_bookings_venue_id_host_id_fkey", ["venue_id", "host_id"], "venues", ["id", "owner_id"]>,
      ]>;
    };
    Views: Record<never, never>;
    Functions: {
      crew_post_shift: Rpc<{
        p_kitchen_name: string;
        p_title: string;
        p_shift_date: string;
        p_start_time: string;
        p_end_time: string;
        p_pay_cents: number;
        p_details: string;
        p_cook_id?: string | null;
      }>;
      crew_apply: Rpc<{ p_shift_id: string }>;
      crew_offer_booking: Rpc<{ p_response_id: string }>;
      crew_answer_booking: Rpc<{ p_response_id: string; p_accept: boolean }>;
      space_request_opening: Rpc<{ p_opening_id: string; p_title: string; p_headcount: number; p_notes: string }>;
      space_review_request: Rpc<{ p_booking_id: string; p_accept: boolean }>;
    };
    Enums: {
      crew_shift_visibility: ShiftVisibility;
      crew_response_status: ResponseStatus;
      venue_kind: VenueKind;
      space_booking_status: SpaceBookingStatus;
    };
    CompositeTypes: Record<never, never>;
  };
};
