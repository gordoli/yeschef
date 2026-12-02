"use client";

import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { directionsId } from "@/lib/site";

export function AboutHero() {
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
    <section className="market-hero" ref={heroRef} aria-labelledby="about-title">
      <div className="market-hero-backdrop" aria-hidden="true">
        <Image src="/photos/kitchen-after-hours.webp" alt="" fill preload sizes="100vw" className="market-hero-image" />
      </div>
      <div className="hero-center">
        <h1 id="about-title" className="hero-title" aria-label="Yes Chef">
          <span className="hero-title-word" aria-hidden="true"><span>YES</span></span>
          <span className="hero-title-word" aria-hidden="true"><span>CHEF</span></span>
        </h1>
        <p className="hero-tagline">Good food takes good company.</p>
      </div>
      <a href={`#${directionsId}`} className="hero-scroll glass-orb absolute bottom-8 grid size-12 place-items-center sm:bottom-10" aria-label="Scroll to About">
        <ArrowDown aria-hidden="true" className="size-icon-lg" />
      </a>
    </section>
  );
}
