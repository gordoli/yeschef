"use client";

import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";
import { resultsTarget } from "@/lib/marketplace/search";

export function BrowseHero({ children }: { children: ReactNode }) {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const exitDistance = Number.parseFloat(getComputedStyle(hero).getPropertyValue("--hero-exit-distance")) || 1;
    let frame = 0;
    let lastProgress = "";

    function draw() {
      frame = 0;
      if (!hero) return;
      const bounds = hero.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -bounds.top / (bounds.height * exitDistance)));
      const value = reduced.matches ? "0" : progress.toFixed(3);
      if (value === lastProgress) return;
      hero.style.setProperty("--hero-exit", value);
      lastProgress = value;
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(draw);
    }

    draw();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <section className="market-hero" ref={heroRef} aria-labelledby="browse-title">
      <div className="market-hero-backdrop" aria-hidden="true">
        <Image src="/photos/kitchen-after-hours.webp" alt="" fill preload sizes="100vw" className="market-hero-image" />
      </div>
      <div className="hero-center">
        <h1 id="browse-title" className="hero-title" aria-label="Yes Chef">
          <span className="hero-title-word" aria-hidden="true"><span>YES</span></span>
          <span className="hero-title-word" aria-hidden="true"><span>CHEF</span></span>
        </h1>
        <div className="hero-search w-full max-w-hero-search">{children}</div>
      </div>
      <a href={resultsTarget} className="hero-scroll absolute bottom-8 grid size-12 place-items-center rounded-full sm:bottom-10" aria-label="Scroll to available spots">
        <ArrowDown aria-hidden="true" className="size-icon-lg" />
      </a>
    </section>
  );
}
