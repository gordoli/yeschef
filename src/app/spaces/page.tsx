import type { Metadata } from "next";
import { SpacesWorkspace } from "@/features/spaces/workspace";

export const metadata: Metadata = { title: "Spaces" };

export default async function SpacesPage({ searchParams }: PageProps<"/spaces">) {
  const { view } = await searchParams;
  return <SpacesWorkspace host={view === "host"} />;
}
