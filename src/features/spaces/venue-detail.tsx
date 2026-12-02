"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Venue } from "@mocks/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
    <section className="panel grid gap-4" aria-labelledby="request-an-opening">
      <h2 id="request-an-opening" className="section-title">Request an opening</h2>
      <p className="text-sm text-muted-foreground">Requesting as {spaceActors.cook} · Browser demo</p>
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
          <Field label="Available opening">
            <select className="demo-control" name="opening" value={selected?.id ?? ""} onChange={(event) => setOpeningId(event.target.value)} required>
              <option value="" disabled>Select an opening</option>
              {available.map((opening) => (
                <option key={opening.id} value={opening.id}>{displayDate(opening.date)} · {timeRange(opening.start, opening.end)} ET</option>
              ))}
            </select>
          </Field>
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
      <Link href="/spaces#space-requests" className="demo-link justify-self-start">View my requests</Link>
    </section>
  );
}

export function VenueDetail({ venue }: { venue: Venue }) {
  return (
    <div className="grid gap-6 py-8 sm:py-12">
      <Link href="/spaces" className="demo-link justify-self-start">← Browse spaces</Link>
      <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-10">
        <article className="motion-enter grid gap-4">
          <header>
            <p className="mb-2 text-xs font-semibold text-primary-hover">{venue.kind} · {venue.neighborhood}, Brooklyn</p>
            <h1 className="page-title">{venue.name}</h1>
          </header>
          <div className="editorial-photo relative aspect-feature overflow-hidden bg-muted">
            <Image src={venue.photo.src} alt={venue.photo.alt} fill preload sizes="(min-width: 64rem) 37rem, 100vw" className="object-cover" />
          </div>
          <p className="max-w-prose leading-relaxed text-muted-foreground">{venue.description}</p>
          <p className="text-sm font-semibold">{money(venue.hourlyCents)}/hr · Up to {venue.maxGuests} people</p>
          <section aria-labelledby="venue-amenities">
            <h2 id="venue-amenities" className="section-title mb-3">What’s included</h2>
            <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
              {venue.amenities.map((amenity) => <li key={amenity}>{amenity}</li>)}
            </ul>
          </section>
        </article>
        <VenueRequestForm venue={venue} />
      </div>
    </div>
  );
}
