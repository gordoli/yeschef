import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { DemoGuide } from "@/components/site/demo-guide";
import { ThemeGuide } from "@/components/site/theme-guide/theme-guide";

export const metadata: Metadata = { title: "Resources" };

export default function ResourcesPage() {
  return (
    <div className="grid gap-10 pt-8 sm:gap-14 sm:pt-12">
      <header>
        <h1 className="page-title">Resources</h1>
        <p className="mt-3 text-sm text-muted-foreground sm:text-base">Walkthroughs for Crew and Spaces, the YesChef design theme, and visual references.</p>
      </header>
      <DemoGuide />
      <ThemeGuide />
      <section aria-labelledby="references-heading">
        <h2 id="references-heading" className="section-title mb-4">Visual references</h2>
        <ul className="flex flex-wrap gap-3 text-sm">
          <li><a href="/resources/yeschef-original-prd.md" download className="filter-pill">Original PRD (.md)</a></li>
          <li><a href="https://www.retailreadyai.com/" className="filter-pill">RetailReady <ArrowUpRight aria-hidden="true" className="size-icon-sm" /></a></li>
          <li><a href="https://github.com/react-dates/react-dates" className="filter-pill">Airbnb’s react-dates <ArrowUpRight aria-hidden="true" className="size-icon-sm" /></a></li>
        </ul>
      </section>
    </div>
  );
}
