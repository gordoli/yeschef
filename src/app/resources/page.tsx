import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, BookOpen, FlaskConical } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = { title: "Resources" };

const palette = [
  { name: "Midnight", token: "--midnight", use: "Headlines and text", lightText: true },
  { name: "Cobalt", token: "--cobalt", use: "Actions and focus", lightText: true },
  { name: "Periwinkle", token: "--periwinkle", use: "Selected filters and date ranges" },
  { name: "Blush", token: "--blush", use: "Pop-up labels and accents" },
  { name: "Ice", token: "--ice", use: "Page canvas" },
  { name: "Snow", token: "--snow", use: "Cards and overlays" },
];

export default function ResourcesPage() {
  return (
    <div className="grid gap-10 pt-8 sm:gap-14 sm:pt-12">
      <header>
        <h1 className="page-title">Resources</h1>
        <p className="mt-3 text-sm text-muted-foreground sm:text-base">Product requirements, the visual theme, and a walkthrough of the YesChef demo.</p>
      </header>
      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        <Link href="/resources/prd" className="panel group flex items-center gap-4 hover:border-primary">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-accent text-primary-hover"><BookOpen aria-hidden="true" className="size-icon-lg" /></span>
          <span className="flex-1">
            <strong className="block font-semibold">Product requirements</strong>
            <span className="block text-sm text-muted-foreground">Brooklyn pilot, version 1.1</span>
          </span>
          <ArrowUpRight className="size-icon-md shrink-0 text-primary-hover" aria-hidden="true" />
        </Link>
        <a href="#demo-walkthrough" className="panel group flex items-center gap-4 hover:border-primary">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-secondary text-foreground"><FlaskConical aria-hidden="true" className="size-icon-lg" /></span>
          <span className="flex-1">
            <strong className="block font-semibold">Demo walkthrough</strong>
            <span className="block text-sm text-muted-foreground">From a pastry request to an accepted offer</span>
          </span>
          <ArrowRight className="size-icon-md shrink-0 text-primary-hover" aria-hidden="true" />
        </a>
      </div>
      <section aria-labelledby="theme-heading">
        <h2 id="theme-heading" className="section-title mb-4">Design theme</h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {palette.map(({ name, token, use, lightText }) => (
            <li key={token} className="overflow-hidden rounded-xl border border-border bg-card">
              <div className={`flex min-h-22 items-end px-4 py-3 font-semibold ${lightText ? "text-primary-foreground" : "text-foreground"}`} style={{ backgroundColor: `var(${token})` }}>{name}</div>
              <div className="border-t border-border p-3.5 text-xs">
                <code className="font-mono text-primary-hover">{token}</code>
                <p className="mt-1 leading-relaxed text-muted-foreground">{use}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="panel mt-4 grid items-center gap-5 sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold text-muted-foreground">Poppins 900</p>
            <p className="mt-2 text-theme-sample leading-none font-black tracking-brand">YES CHEF</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-muted-foreground">Marketplace filters</p>
            <p className="mt-3 flex flex-wrap gap-2.5">
              <span className="filter-pill" data-active="true">Counter slots</span>
              <span className="filter-pill">Pop-ups</span>
            </p>
          </div>
        </div>
      </section>
      <section id="demo-walkthrough" className="scroll-mt-5" aria-labelledby="demo-heading">
        <h2 id="demo-heading" className="section-title mb-4">Demo walkthrough</h2>
        <ol className="panel list-decimal space-y-3 pl-10 text-sm leading-relaxed sm:pl-12">
          <li>On <Link href="/" className="text-primary-hover underline underline-offset-3">Find a spot</Link>, select Café and December 5, 2026. Open Juniper Café’s Saturday pastry counter and submit Mina’s ten-unit request.</li>
          <li>Switch to Juniper Café in the demo role menu, open the incoming request, and send a $30 wholesale offer.</li>
          <li>Switch back to Mina, open <Link href="/requests" className="text-primary-hover underline underline-offset-3">My requests</Link>, and accept the offer. Both roles show <strong>Accepted · review pending</strong>.</li>
        </ol>
      </section>
      <section aria-labelledby="references-heading">
        <h2 id="references-heading" className="section-title mb-4">Visual references</h2>
        <ul className="flex flex-wrap gap-3 text-sm">
          <li><a href="https://www.retailreadyai.com/" className="filter-pill">RetailReady <ArrowUpRight aria-hidden="true" className="size-icon-sm" /></a></li>
          <li><a href="https://github.com/react-dates/react-dates" className="filter-pill">Airbnb’s react-dates <ArrowUpRight aria-hidden="true" className="size-icon-sm" /></a></li>
        </ul>
      </section>
    </div>
  );
}
