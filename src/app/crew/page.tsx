import type { Metadata } from "next";
import { crewActors, findCook } from "@/features/crew/catalog";
import { CrewWorkspace } from "@/features/crew/workspace";

export const metadata: Metadata = { title: "Crew" };

export default async function CrewPage({ searchParams }: PageProps<"/crew">) {
  const { view, cook } = await searchParams;
  const cookId = typeof cook === "string" && findCook(cook) ? cook : crewActors.sousId;
  return <CrewWorkspace sous={view === "sous"} cookId={cookId} />;
}
