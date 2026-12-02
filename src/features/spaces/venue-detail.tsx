"use client";

import Link from "next/link";
import { useState } from "react";
import type { Venue } from "@mocks/types";
import { EditorialPhoto } from "@/components/site/editorial-photo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ActionDialog } from "@/features/shared/action-dialog";
import { displayDate, money, readField, timeRange } from "@/features/shared/format";
import { Feedback, Field, useDemoAction } from "@/features/shared/workspace";
import { openings, openingTotal, spaceActors } from "./catalog";
import { isOpeningAvailable, requestSpace, useSpaces } from "./data";

function VenueRequestForm({ venue }: { venue: Venue }) {
  const { bookings } = useSpaces();
  const { run, pending, message } = useDemoAction();
  const [openingId, setOpeningId] = useState("");
  const available = openings.filter((opening) => opening.venueId === venue.id && isOpeningAvailable(bookings, opening.id));
  const selected = available.find((opening) => opening.id === openingId);

  return (
    <div className="grid gap-4">
      {available.length ? (
        <form className="grid gap-4" onSubmit={(event) => {
          event.preventDefault();
          const form = event.currentTarget;
          const fields = new FormData(form);
          run(() => requestSpace(openingId, {
            title: readField(fields, "title"),
            headcount: Number(readField(fields, "headcount")),
            notes: readField(fields, "notes"),
          }), "Request sent. The venue can now confirm it.", () => {
            form.reset();
            setOpeningId("");
          });
        }}>
          <fieldset className="grid gap-2">
            <legend className="mb-2 text-sm font-medium">Available openings</legend>
            {available.map((opening) => (
              <label key={opening.id} className="venue-opening flex cursor-pointer flex-wrap items-center justify-between gap-2 rounded-md border border-border px-3 py-2">
                <span className="flex items-center gap-3">
                  <input type="radio" name="opening" value={opening.id} checked={selected?.id === opening.id}
                    onChange={() => setOpeningId(opening.id)} className="size-4 accent-primary" required />
                  <span className="grid gap-1">
                    <span className="text-sm font-medium">{displayDate(opening.date)}</span>
                    <span className="text-xs text-muted-foreground">{timeRange(opening.start, opening.end)} ET</span>
                  </span>
                </span>
                <span className="text-sm font-semibold">{money(openingTotal(venue, opening))}</span>
              </label>
            ))}
          </fieldset>
          {selected && <p className="text-sm font-semibold text-primary-hover">Total {money(openingTotal(venue, selected))}</p>}
          <Field label="Booking title"><Input name="title" placeholder="Dessert prep" maxLength={80} required className="min-h-11" /></Field>
          <Field label="Headcount"><Input type="number" inputMode="numeric" name="headcount" min={1} max={venue.maxGuests} required className="min-h-11" /></Field>
          <Field label="What are you planning?">
            <textarea name="notes" className="demo-control" rows={3} maxLength={600} required />
          </Field>
          <Button type="submit" className="min-h-11 justify-self-start" disabled={pending}>Send request</Button>
        </form>
      ) : <p className="text-sm text-muted-foreground">All demo openings are currently held or booked.</p>}
      <Feedback message={message} />
      <Link href="/spaces#space-requests" className="demo-link justify-self-start text-sm">View my requests</Link>
    </div>
  );
}

export function VenueDetail({ venue }: { venue: Venue }) {
  return (
    <div className="mx-auto grid max-w-editorial-content gap-6 py-8 sm:py-12">
      <Link href="/spaces#browse-venues" className="demo-link justify-self-start">← Browse spaces</Link>
      <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
        <article className="motion-enter grid gap-4">
          <header>
            <p className="mb-2 text-xs font-semibold text-primary-hover">{venue.kind} · {venue.neighborhood}, Brooklyn</p>
            <h1 className="page-title">{venue.name}</h1>
          </header>
          <EditorialPhoto photo={venue.photo} preload />
          <p className="max-w-prose leading-relaxed text-muted-foreground">{venue.description}</p>
          <section aria-labelledby="venue-amenities">
            <h2 id="venue-amenities" className="section-title mb-3">What’s included</h2>
            <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
              {venue.amenities.map((amenity) => <li key={amenity}>{amenity}</li>)}
            </ul>
          </section>
        </article>
        <aside className="panel grid justify-items-start gap-4" aria-labelledby="venue-rate">
          <h2 id="venue-rate" className="section-title">{money(venue.hourlyCents)} <span className="text-base font-medium text-muted-foreground">/ hour</span></h2>
          <p className="text-sm text-muted-foreground">Up to {venue.maxGuests} people</p>
          <ActionDialog title="Request an opening" description={`Requesting ${venue.name} as ${spaceActors.cook}.`}
            trigger={<button type="button" className="editorial-cta">Request an opening</button>}>
            <VenueRequestForm venue={venue} />
          </ActionDialog>
        </aside>
      </div>
    </div>
  );
}
