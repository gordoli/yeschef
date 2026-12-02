import { MapPin, SearchX } from "lucide-react";
import Link from "next/link";
import { BrowseHero } from "@/components/marketplace/browse-hero";
import { OpportunityCard } from "@/components/marketplace/opportunity-card";
import { ResultFilters, SearchForm } from "@/components/marketplace/search-form";
import { Button } from "@/components/ui/button";
import { filterQuery, readFilters, resultsTarget } from "@/lib/marketplace/search";
import { findOpportunities } from "@/lib/marketplace/store";

export default async function Home({ searchParams }: PageProps<"/">) {
  const filters = readFilters(await searchParams);
  const query = filterQuery(filters);
  const results = findOpportunities(filters);
  const availability = findOpportunities({ ...filters, venue: "", from: "", through: "" }).map(({ venue, matchingWindows }) => ({
    venue: venue.type,
    dates: matchingWindows.map(({ date }) => date),
  }));

  return (
    <div className="marketplace-home">
      <BrowseHero>
        <SearchForm key={`${filters.venue}:${filters.from}:${filters.through}`} filters={filters} availability={availability} />
      </BrowseHero>
      <section id={resultsTarget.slice(1)} tabIndex={-1} aria-labelledby="results-title" className="browse-results site-width">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-7 gap-y-4 sm:mb-8">
          <h2 className="results-title" id="results-title">Available spots</h2>
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground sm:pb-1">
            <MapPin aria-hidden="true" className="size-icon-sm" /> Brooklyn, NY
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-4">
          <ResultFilters filters={filters} />
          <p aria-live="polite" className="text-xs font-medium text-muted-foreground">{results.length} {results.length === 1 ? "spot" : "spots"}</p>
        </div>
        {results.length > 0 ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-3 lg:gap-5">
            {results.map(({ matchingWindows, ...opportunity }) =>
              <OpportunityCard key={opportunity.listing.slug} opportunity={opportunity} window={matchingWindows[0]} query={query} />,
            )}
          </div>
        ) : (
          <div className="panel mt-6 flex flex-col items-center gap-2 py-10 text-center">
            <SearchX className="size-icon-display mb-2 text-primary-hover" aria-hidden="true" />
            <h3 className="font-semibold">No spots match these filters</h3>
            <p className="text-sm text-muted-foreground">Try a wider date range or clear the filters to see all spots.</p>
            <Button asChild variant="outline" className="mt-3"><Link href={`/${resultsTarget}`}>Clear filters</Link></Button>
          </div>
        )}
      </section>
    </div>
  );
}
