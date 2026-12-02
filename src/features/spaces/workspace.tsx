"use client";

import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { useState } from "react";
import type { SpaceBooking, SpaceKind } from "@mocks/types";
import { MarketHero } from "@/components/site/market-hero";
import { Button } from "@/components/ui/button";
import { BrowseCard, BrowseFeature, BrowseIntro } from "@/features/shared/browse";
import { displayDate, money, timeRange } from "@/features/shared/format";
import { Feedback, Status, useDemoAction, WorkspaceViews } from "@/features/shared/workspace";
import { findVenue, openings, spaceActors, venues } from "./catalog";
import { isOpeningAvailable, reviewSpaceRequest, spaceStatuses, useSpaces } from "./data";

const cookHref = "/spaces";
const hostHref = "/spaces?view=host";
const views = [{ href: cookHref, label: "Cook view" }, { href: hostHref, label: "Venue view" }];
const categories = ["All spaces", ...new Set(venues.map((venue) => venue.kind))] as const;

function RequestCard({ booking, host }: { booking: SpaceBooking; host: boolean }) {
  const { pending, run, message } = useDemoAction();
  const opening = openings.find((item) => item.id === booking.openingId);
  const venue = opening && findVenue(opening.venueId);
  if (!opening || !venue) return null;

  return (
    <article className="grid content-start gap-3 rounded-xl bg-background p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="text-lg font-semibold wrap-break-word tracking-heading">{booking.title}</h3>
        <Status>{spaceStatuses[booking.status]}</Status>
      </div>
      <p className="text-sm"><Link href={`/spaces/${venue.id}`} className="demo-link">{venue.name}</Link>{host && ` · Requested by ${spaceActors.cook}`}</p>
      <p className="text-xs font-medium text-primary-hover">{displayDate(opening.date)} · {timeRange(opening.start, opening.end)} ET</p>
      <p className="text-sm font-medium">{money(booking.totalCents)} total · Headcount {booking.headcount}</p>
      <p className="text-sm leading-relaxed wrap-break-word text-muted-foreground">{booking.notes}</p>
      {host && booking.status === "pending" && (
        <div className="flex flex-wrap gap-2">
          <Button className="min-h-11" disabled={pending}
            onClick={() => run(() => reviewSpaceRequest(booking.id, "confirmed"), "Request confirmed.")}>
            Confirm request
          </Button>
          <Button className="min-h-11" variant="outline" disabled={pending}
            onClick={() => run(() => reviewSpaceRequest(booking.id, "declined"), "Request declined.")}>
            Decline
          </Button>
        </div>
      )}
      <Feedback message={message} />
    </article>
  );
}

export function SpacesWorkspace({ host }: { host: boolean }) {
  const { bookings } = useSpaces();
  const [category, setCategory] = useState<SpaceKind | "All spaces">("All spaces");
  const visibleVenues = venues.filter((venue) => category === "All spaces" || venue.kind === category);

  return (
    <div className="hero-page">
      <MarketHero direction="spaces" photo="/photos/spaces-hero.webp"
        title={host ? ["Venue", "desk"] : ["A place", "to cook"]}
        summary={host ? "Review plans from cooks and confirm openings for your space." : "Find a prep kitchen, a café counter, or a dining room for your next menu."}
        actions={<>
          <a className="hero-cta" href={host ? "#space-requests" : "#browse-venues"}>
            {host ? "Review requests" : "Browse spaces"} <ArrowDown aria-hidden="true" className="size-icon-md" />
          </a>
          {host ? (
            <Link className="hero-cta hero-cta--secondary" href="/spaces#browse-venues">Browse spaces</Link>
          ) : (
            <a className="hero-cta hero-cta--secondary" href="#space-requests">My requests</a>
          )}
        </>} />
      <div className="site-width grid max-w-editorial-content gap-12 py-8 sm:gap-16 sm:py-12">
        <WorkspaceViews views={views} active={host ? hostHref : cookHref} />
        {!host && (
          <>
            <section id="browse-venues" className="grid scroll-mt-6 gap-6" aria-labelledby="browse-venues-title">
              <BrowseIntro id="browse-venues-title" title="Find your spot." description="Kitchens, counters, and dining rooms around Brooklyn." />
              <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Venue type">
                {categories.map((item) => (
                  <button key={item} type="button" aria-pressed={category === item}
                    className="venue-filter min-h-11 rounded-full border border-border px-4 text-sm font-medium" onClick={() => setCategory(item)}>{item}</button>
                ))}
              </div>
              <ul key={category} className="motion-stagger grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                {visibleVenues.map((venue) => {
                  const available = openings.filter((opening) => opening.venueId === venue.id && isOpeningAvailable(bookings, opening.id)).length;
                  return (
                    <li key={venue.id} className="min-w-0">
                      <BrowseCard href={`/spaces/${venue.id}`} photo={venue.photo} title={venue.name} location={`${venue.kind} · ${venue.neighborhood}`}>
                        <p className="text-sm text-muted-foreground">
                          <strong className="font-semibold text-foreground">{money(venue.hourlyCents)}/hr</strong>
                          {" · "}{available ? `${available} ${available === 1 ? "opening" : "openings"}` : "Fully booked"}
                        </p>
                      </BrowseCard>
                    </li>
                  );
                })}
              </ul>
            </section>
            <BrowseFeature id="host-a-cook" title="Have a kitchen to share?"
              photo={{ src: "/photos/pop-up-prep.webp", alt: "Fresh dumplings lined up on a prep tray" }}
              description="A free prep block or a quiet night can be someone’s next pop-up. See how a venue reviews a request.">
              <Link href={`${hostHref}#space-requests`} className="editorial-cta">Open venue view</Link>
            </BrowseFeature>
          </>
        )}
        <section id="space-requests" className="grid scroll-mt-6 gap-4" aria-labelledby="space-requests-heading">
          {host ? (
            <BrowseIntro id="space-requests-heading" title="Booking requests." description="Review plans from cooks and confirm the openings that fit." />
          ) : (
            <h2 id="space-requests-heading" className="section-title">My requests</h2>
          )}
          {bookings.length ? (
            <div key={host ? "venue" : "cook"} className="motion-enter grid gap-4 md:grid-cols-2">
              {bookings.toReversed().map((booking) => <RequestCard key={booking.id} booking={booking} host={host} />)}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">{host ? "Requests from the cook view will show up here." : "Choose an opening to send your first request."}</p>
          )}
        </section>
      </div>
    </div>
  );
}
