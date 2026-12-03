"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { productDirections } from "@/lib/site";
import { BrandLogo } from "./brand-logo";

const mainLinks = [
  { href: "/", label: "About" },
  ...productDirections,
];

const navLink = "nav-link relative inline-flex min-h-11 items-center text-sm font-medium text-muted-foreground hover:text-primary-hover sm:min-h-header-nav";

export function Header() {
  const pathname = usePathname();
  const hasHero = pathname === "/" || productDirections.some(({ href }) => pathname === href);

  function currentPage(href: string) {
    return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`)) ? "page" : undefined;
  }

  return (
    <header className={hasHero ? "site-header--hero" : "border-b border-border"}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-card focus:p-3 focus:text-foreground">Skip to content</a>
      <nav aria-label="Main navigation" className="site-width site-nav-grid">
        <Link href="/" className="col-span-2 inline-flex shrink-0 justify-self-start rounded-md text-foreground sm:col-span-1">
          <BrandLogo />
        </Link>
        <div className="col-start-1 row-start-2 flex items-stretch gap-4 sm:col-start-2 sm:row-start-1 sm:justify-center sm:gap-7">
          {mainLinks.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={currentPage(href)} className={navLink}>
              {label}
            </Link>
          ))}
        </div>
        <Link href="/resources" aria-current={currentPage("/resources")}
          className={`${navLink} col-start-2 row-start-2 justify-self-end sm:col-start-3 sm:row-start-1`}>
          Resources
        </Link>
      </nav>
    </header>
  );
}
