import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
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
      <section aria-labelledby="brand-assets-heading" className="grid justify-items-start gap-4">
        <h2 id="brand-assets-heading" className="section-title">Brand assets</h2>
        <div className="panel max-w-full">
          <Image src="/brand/yeschef-logo.svg" alt="YesChef chef’s hat and checkmark logo" width={254} height={64} />
        </div>
        <ul className="flex flex-wrap gap-3 text-sm">
          <li><a href="/brand/yeschef-logo.svg" download className="filter-pill">Full logo</a></li>
          <li><a href="/icon.svg" download="yeschef-mark.svg" className="filter-pill">Icon</a></li>
          <li><a href="/opengraph-image.png" download className="filter-pill">Link preview</a></li>
        </ul>
      </section>
      <section aria-labelledby="supabase-setup-heading" className="grid justify-items-start gap-2">
        <h2 id="supabase-setup-heading" className="section-title">Supabase setup</h2>
        <p className="text-sm text-muted-foreground">SQL steps and TypeScript types for Crew and Spaces.</p>
        <Link href="/resources/supabase" className="filter-pill">Open setup guide <ArrowUpRight aria-hidden="true" className="size-icon-sm" /></Link>
      </section>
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
