import { notFound } from "next/navigation";
import { findCook, findCookPortfolio } from "@/features/crew/catalog";
import { CookPortfolio } from "@/features/crew/portfolio";

export async function generateMetadata({ params }: PageProps<"/crew/[slug]">) {
  const { slug } = await params;
  return { title: findCook(slug)?.name ?? "Cook portfolio" };
}

export default async function CookPage({ params }: PageProps<"/crew/[slug]">) {
  const { slug } = await params;
  const profile = findCook(slug);
  const details = findCookPortfolio(slug);
  if (!profile || !details) notFound();
  return <CookPortfolio initialProfile={profile} details={details} />;
}
