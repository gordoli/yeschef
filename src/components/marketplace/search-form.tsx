"use client";

import { ChevronDown, LayoutGrid, MapPin, Search, Store, Utensils, Wheat } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import type { VenueType } from "@mocks/types";
import { Button } from "@/components/ui/button";
import { filterQuery, formats, invalidDateRange, neighborhoods, readFilters, resultsTarget, venueTypes, type Filters } from "@/lib/marketplace/search";
import { DateRangePicker } from "./date-range-picker";

type AvailableDates = { venue: VenueType; dates: string[] };

export function SearchForm({ filters, availability }: { filters: Filters; availability: AvailableDates[] }) {
  const router = useRouter();
  const [venue, setVenue] = useState(filters.venue);
  const [dates, setDates] = useState({ from: filters.from, through: filters.through });
  const [error, setError] = useState(invalidDateRange(filters));
  const available = [...new Set(availability.flatMap((entry) => !venue || entry.venue === venue ? entry.dates : []))].sort();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = { ...filters, venue, ...dates };
    if (invalidDateRange(next)) {
      setError(true);
      return;
    }
    router.push(`/${filterQuery(next)}${resultsTarget}`);
  }

  return (
    <>
      <form aria-label="Search spots" className="hero-options grid grid-cols-2 items-stretch gap-1.5 rounded-dialog p-2 text-foreground sm:grid-cols-[1fr_1fr_auto] sm:rounded-full" onSubmit={submit}>
        <div className="search-segment relative flex min-w-0 items-center gap-2 rounded-full px-3 sm:gap-2.5 sm:px-4">
          <Store className="size-icon-md shrink-0 text-primary-hover" aria-hidden="true" />
          <div className="grid min-w-0 flex-1">
            <label className="text-caption font-semibold" htmlFor="search-venue">Venue type</label>
            <span className="relative grid min-w-0">
              <select id="search-venue" className="w-full appearance-none rounded-full bg-transparent pr-4 text-xs text-muted-foreground sm:text-sm"
                value={venue} onChange={(event) => setVenue(readFilters({ venue: event.target.value }).venue)}>
                <option value="">Any venue</option>
                {Object.entries(venueTypes).map(([value, text]) => <option key={value} value={value}>{text}</option>)}
              </select>
              <ChevronDown className="size-icon-xs pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            </span>
          </div>
        </div>
        <DateRangePicker {...dates} available={available} onChange={(from, through) => {
          setDates({ from, through });
          setError(false);
        }} />
        <Button type="submit" className="col-span-2 h-12 rounded-full px-6! font-semibold sm:col-span-1 sm:h-full">
          <Search aria-hidden="true" /> Find spots
        </Button>
      </form>
      {error && <p role="alert" className="mx-auto mt-3 w-fit rounded-full bg-card px-4 py-2 text-sm text-destructive">Choose an end date on or after the start.</p>}
    </>
  );
}

const chipIcons = { "": LayoutGrid, placement: Store, popup: Utensils, prep: Wheat };

export function ResultFilters({ filters }: { filters: Filters }) {
  const router = useRouter();

  function apply(next: Filters) {
    router.push(`/${filterQuery(next)}${resultsTarget}`, { scroll: false });
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
      <div role="group" aria-label="Spot format" className="flex flex-wrap gap-x-2 gap-y-3 sm:gap-x-3">
        {(["", "placement", "popup", "prep"] as const).map((format) => {
          const Icon = chipIcons[format];
          return (
            <button key={format} type="button" className="filter-pill" aria-pressed={filters.format === format}
              onClick={() => apply({ ...filters, format })}>
              <Icon aria-hidden="true" className="size-icon-sm" /> {format ? formats[format] : "All spots"}
            </button>
          );
        })}
      </div>
      <div className="filter-pill relative" data-active={Boolean(filters.neighborhood)}>
        <MapPin aria-hidden="true" className="size-icon-sm" />
        <span aria-hidden="true">{filters.neighborhood ? neighborhoods[filters.neighborhood] : "All Brooklyn"}</span>
        <ChevronDown aria-hidden="true" className="size-icon-xs" />
        <label htmlFor="search-neighborhood" className="sr-only">Neighborhood</label>
        <select id="search-neighborhood" className="absolute inset-0 size-full opacity-0"
          value={filters.neighborhood} onChange={(event) => apply(readFilters({ ...filters, neighborhood: event.target.value }))}>
          <option value="">All Brooklyn</option>
          {Object.entries(neighborhoods).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </div>
    </div>
  );
}
