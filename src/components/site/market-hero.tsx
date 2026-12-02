"use client";

import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { useEffect, useId, useRef, type ReactNode } from "react";

export function MarketHero({ title, summary, photo, direction, actions, scroll }: {
  title: readonly [string, string];
  summary: string;
  photo: string;
  direction?: "crew" | "spaces";
  actions?: ReactNode;
  scroll?: { href: string; label: string };
}) {
  const headingId = useId();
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
    <section className={direction ? `market-hero market-hero--direction market-hero--${direction}` : "market-hero"} ref={heroRef} aria-labelledby={headingId}>
      <div className="market-hero-backdrop" aria-hidden="true">
        <Image src={photo} alt="" fill preload sizes="100vw" className="market-hero-image" />
      </div>
      <div className="hero-center">
        <h1 id={headingId} className="hero-title" aria-label={title.join(" ")}>
          {title.map((line) => <span key={line} className="hero-title-word" aria-hidden="true"><span>{line}</span></span>)}
        </h1>
        <p className="hero-tagline">{summary}</p>
        {actions && <div className="hero-actions flex flex-wrap justify-center gap-3">{actions}</div>}
      </div>
      {scroll && (
        <a href={scroll.href} className="hero-scroll glass-orb absolute bottom-8 grid size-12 place-items-center sm:bottom-10" aria-label={scroll.label}>
          <ArrowDown aria-hidden="true" className="size-icon-lg" />
        </a>
      )}
    </section>
  );
}
