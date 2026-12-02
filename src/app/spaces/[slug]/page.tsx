import { notFound } from "next/navigation";
import { findVenue } from "@/features/spaces/catalog";
import { VenueDetail } from "@/features/spaces/venue-detail";

export async function generateMetadata({ params }: PageProps<"/spaces/[slug]">) {
  const { slug } = await params;
  return { title: findVenue(slug)?.name ?? "Venue" };
}

export default async function VenuePage({ params }: PageProps<"/spaces/[slug]">) {
  const { slug } = await params;
  const venue = findVenue(slug);
  if (!venue) notFound();
  return <VenueDetail venue={venue} />;
}
