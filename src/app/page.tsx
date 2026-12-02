import { ArrowDown } from "lucide-react";
import { MarketHero } from "@/components/site/market-hero";
import { DirectionTabs } from "@/components/about/direction-tabs";
import { directionsId } from "@/lib/site";

export default function AboutPage() {
  return (
    <div className="hero-page">
      <MarketHero title={["Yes", "Chef"]} summary="Good food takes good company." photo="/photos/kitchen-after-hours.webp"
        scroll={{ href: `#${directionsId}`, label: "Scroll to About" }} />
      <article id={directionsId} tabIndex={-1} aria-labelledby="directions-heading" className="about-editorial site-width pb-6">
        <header className="mx-auto grid max-w-editorial-title justify-items-center pt-12 pb-12 text-center sm:pt-16 sm:pb-16 lg:pt-20">
          <h2 id="directions-heading" className="editorial-title">Two ways to work in food.</h2>
          <p className="editorial-copy mt-5 max-w-prose text-sm leading-relaxed sm:text-base">
            We’re exploring two ideas for YesChef. One helps chefs find independent cooks. The other helps independent cooks find kitchens and venues.
          </p>
          <a href="#direction-stories" className="editorial-action mt-7 inline-flex min-h-11 items-center justify-center gap-2 rounded-editorial-action px-4 text-xs font-semibold tracking-wide uppercase">
            Read the ideas <ArrowDown aria-hidden="true" className="size-icon-sm" />
          </a>
        </header>
        <section id="direction-stories" tabIndex={-1} aria-label="Ideas for YesChef" className="mx-auto max-w-editorial-content scroll-mt-6">
          <DirectionTabs />
        </section>
      </article>
    </div>
  );
}
