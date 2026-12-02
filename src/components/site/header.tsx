"use client";

import { ChefHat } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { productDirections } from "@/lib/site";

const links = [
  { href: "/", label: "About" },
  { href: "/resources", label: "Resources" },
];

export function Header() {
  const pathname = usePathname();
  const hasHero = pathname === "/" || productDirections.some(({ href }) => pathname === href);

  return (
    <header className={hasHero ? "site-header--hero" : "border-b border-border"}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-card focus:p-3 focus:text-foreground">Skip to content</a>
      <div className="site-width site-nav-grid">
        <Link href="/" className="inline-flex shrink-0 items-center gap-2.5 justify-self-start text-brand font-semibold tracking-brand text-foreground">
          <span className={hasHero ? "grid size-9 place-items-center rounded-full bg-primary text-primary-foreground" : "contents"}>
            <ChefHat aria-hidden="true" className="size-icon-brand" />
          </span>
          YesChef
        </Link>
        <nav aria-label="Main navigation" className="site-main-nav flex items-stretch justify-center gap-5 sm:gap-7">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}
              className="nav-link relative inline-flex min-h-11 items-center text-sm font-medium text-muted-foreground hover:text-primary-hover sm:min-h-header-nav">
              {label}
            </Link>
          ))}
        </nav>
        <nav aria-label="YesChef directions" className="flex shrink-0 items-center justify-self-end gap-3 sm:gap-5">
          {productDirections.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined}
              className="direction-link relative inline-flex min-h-11 items-center text-sm font-semibold">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
