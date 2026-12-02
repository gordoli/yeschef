import { readFile } from "node:fs/promises";
import path from "node:path";
import type { ReactNode } from "react";
import { ArrowDown, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { directionsId } from "@/lib/site";
import { GlassFilterExamples } from "./glass-filters";

const groups = [
  { id: "colors", label: "Colors" },
  { id: "typography", label: "Typography" },
  { id: "spacing", label: "Spacing" },
  { id: "rounding", label: "Rounding" },
  { id: "glass", label: "Liquid glass" },
  { id: "theme-tokens", label: "CSS tokens" },
] as const;

const swatches = [
  { name: "Midnight", token: "--midnight", lightText: true },
  { name: "Cobalt", token: "--cobalt", lightText: true },
  { name: "Cobalt hover", token: "--cobalt-deep", lightText: true },
  { name: "Periwinkle", token: "--periwinkle" },
  { name: "Blush", token: "--blush" },
  { name: "Ice", token: "--ice" },
  { name: "Snow", token: "--snow" },
  { name: "Slate", token: "--slate", lightText: true },
  { name: "Silver", token: "--silver" },
  { name: "Muted surface", token: "--muted" },
  { name: "Input outline", token: "--input", lightText: true },
  { name: "Destructive", token: "--destructive", lightText: true },
  { name: "Editorial ink", token: "--editorial-ink", lightText: true },
  { name: "Editorial copy", token: "--editorial-copy", lightText: true },
  { name: "Hero ink", token: "--hero-ink", lightText: true },
  { name: "Hero blue", token: "--hero-blue", lightText: true },
  { name: "Hero rose", token: "--hero-rose", lightText: true },
  { name: "Hero highlight", token: "--hero-word-accent" },
];

const typeSamples = [
  { label: "Page heading", token: "--text-page-heading", text: "Resources", className: "page-title" },
  { label: "Editorial heading", token: "--text-editorial-heading", text: "When you need another cook.", className: "text-editorial-heading leading-tight font-semibold tracking-heading" },
  { label: "Section heading", token: "--text-section-heading", text: "Design theme", className: "section-title" },
  { label: "Wordmark", token: "--text-brand", text: "YesChef", className: "text-brand font-semibold tracking-brand text-primary-hover" },
  { label: "Card heading", token: "--text-card-heading", text: "A place to cook", className: "text-card-heading leading-tight font-semibold tracking-card-heading" },
  { label: "Body", token: "--text-base", text: "Two ideas for working in food.", className: "text-base" },
  { label: "Small", token: "--text-sm", text: "Prep kitchen or dining room", className: "text-sm text-muted-foreground" },
  { label: "Metadata", token: "--text-xs", text: "Photography and visual references", className: "text-xs text-muted-foreground" },
  { label: "Caption", token: "--text-caption", text: "For independent cooks", className: "text-caption font-semibold" },
  { label: "Compact navigation", token: "--text-micro", text: "About", className: "text-micro font-medium" },
];

const spacingSteps = [1, 2, 3, 4, 6, 8, 12, 16];

const radiusSamples = [
  { utility: "rounded-sm", label: "Small" },
  { utility: "rounded-md", label: "Medium" },
  { utility: "rounded-lg", label: "Large" },
  { utility: "rounded-xl", label: "Card" },
  { utility: "rounded-dialog", label: "Dialog" },
  { utility: "rounded-full", label: "Pill or circle" },
];

type Tokens = ReadonlyMap<string, string>;

function Section({ group, children }: { group: (typeof groups)[number]; children: ReactNode }) {
  return (
    <section id={group.id} aria-labelledby={`${group.id}-heading`} className="min-w-0 scroll-mt-6">
      <h3 id={`${group.id}-heading`} className="section-title mb-4">{group.label}</h3>
      {children}
    </section>
  );
}

function TypeLabel({ label, token, tokens }: { label: string; token: string; tokens: Tokens }) {
  return (
    <figcaption className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs">
      <span className="font-semibold">{label}</span>
      <code className="text-muted-foreground">{token}</code>
      <code className="text-primary-hover">{tokens.get(token)}</code>
    </figcaption>
  );
}

function Typography({ tokens }: { tokens: Tokens }) {
  return (
    <div className="grid gap-3">
      <div className="panel flex flex-wrap items-baseline gap-x-5 gap-y-2">
        <span className="text-sm font-semibold">Poppins</span>
        <ul aria-label="Font weights" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <li className="font-normal">Regular 400</li>
          <li className="font-medium">Medium 500</li>
          <li className="font-semibold">Semibold 600</li>
          <li className="font-black">Black 900</li>
        </ul>
      </div>
      <figure className="panel overflow-hidden">
        <TypeLabel label="Brand display" token="--hero-title-size" tokens={tokens} />
        <div className="mt-4 grid place-items-center overflow-hidden rounded-xl bg-(color:--hero-ink) px-2 py-8 text-primary-foreground sm:py-12">
          <p className="hero-title"><span>YES</span> <span className="text-(color:--hero-word-accent)">CHEF</span></p>
          <p className="hero-tagline mt-4">Good food takes good company.</p>
        </div>
      </figure>
      <figure className="panel">
        <TypeLabel label="Editorial display" token="--editorial-title-size" tokens={tokens} />
        <p className="editorial-title mt-3">Two ways to work in food.</p>
      </figure>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {typeSamples.map(({ label, token, text, className }) => (
          <figure className="panel min-w-0" key={token}>
            <TypeLabel label={label} token={token} tokens={tokens} />
            <p className={`mt-3 wrap-break-word ${className}`}>{text}</p>
          </figure>
        ))}
      </div>
    </div>
  );
}

function Spacing({ tokens }: { tokens: Tokens }) {
  const base = tokens.get("--spacing");
  const parts = /^(\d*\.?\d+)([a-z]+)$/.exec(base ?? "");

  return (
    <div className="panel">
      <p className="mb-4 text-sm text-muted-foreground">Base unit <code className="text-primary-hover">--spacing</code> · {base}</p>
      <ul className="grid gap-2" aria-label="Spacing scale examples">
        {spacingSteps.map((step) => (
          <li key={step} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-md bg-background px-3 py-2">
            <span className="flex flex-wrap gap-x-2 text-xs">
              <code className="font-semibold">gap-{step}</code>
              {parts && <span className="text-muted-foreground">{Number(parts[1]) * step}{parts[2]}</span>}
            </span>
            <span className="flex items-center" aria-hidden="true">
              <span className="h-5 w-2 rounded-sm bg-accent" />
              <span className="h-1 rounded-full bg-primary" style={{ inlineSize: `calc(var(--spacing) * ${step})` }} />
              <span className="h-5 w-2 rounded-sm bg-accent" />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Rounding() {
  return (
    <ul className="panel grid grid-cols-2 gap-3 sm:grid-cols-3">
      {radiusSamples.map(({ utility, label }) => (
        <li key={utility} className="grid justify-items-center gap-1.5 rounded-lg bg-background px-2 py-4 text-center">
          <span className={`mb-1 size-18 border border-primary bg-accent ${utility}`} aria-hidden="true" />
          <span className="text-xs font-semibold">{label}</span>
          <code className="wrap-anywhere text-xs text-muted-foreground">{utility}</code>
        </li>
      ))}
    </ul>
  );
}

function Glass() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <figure className="panel grid content-between gap-5">
        <figcaption>
          <p className="font-semibold">On light surfaces</p>
          <p className="mt-1 text-sm text-muted-foreground">Choose a pill to see its selected state. Hover or press to see it move.</p>
        </figcaption>
        <GlassFilterExamples />
      </figure>
      <figure className="relative isolate grid min-h-40 content-between gap-5 overflow-hidden rounded-xl bg-(--hero-ink) p-5 text-primary-foreground sm:p-6">
        <div className="market-hero-backdrop" aria-hidden="true">
          <Image src="/photos/kitchen-after-hours.webp" alt="" fill sizes="(min-width: 640px) 50vw, 100vw" className="market-hero-image" />
        </div>
        <figcaption>
          <p className="font-semibold">On dark surfaces</p>
          <p className="mt-1 text-sm">Hover or focus the glass circle to preview its bounce.</p>
        </figcaption>
        <Link href={`/#${directionsId}`} className="glass-orb glass-orb-preview grid size-12 place-items-center" aria-label="See the two YesChef ideas">
          <ArrowDown aria-hidden="true" className="size-icon-lg" />
        </Link>
      </figure>
    </div>
  );
}

export async function ThemeGuide() {
  const css = await readFile(path.join(process.cwd(), "src/theme/marketplace.css"), "utf8");
  const tokens = new Map(Array.from(css.matchAll(/^[ \t]*(--[\w-]+):\s*([^;]+);/gm), ([, token, value]) => [token, value.trim()]));

  return (
    <section aria-labelledby="theme-heading" className="grid min-w-0 gap-8 sm:gap-10">
      <div>
        <h2 id="theme-heading" className="section-title">Design theme</h2>
        <nav aria-label="Design theme sections" className="mt-4 flex flex-wrap gap-2.5">
          {groups.map(({ id, label }) => <a href={`#${id}`} className="filter-pill" key={id}>{label}</a>)}
        </nav>
      </div>
      <Section group={groups[0]}>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {swatches.map(({ name, token, lightText }) => (
            <li key={token} className="min-w-0 overflow-hidden rounded-xl border border-border bg-card">
              <div className={`flex min-h-20 flex-wrap items-end justify-between gap-x-2 gap-y-1 px-3 py-3 sm:px-4 ${lightText ? "text-primary-foreground" : "text-foreground"}`} style={{ backgroundColor: `var(${token})` }}>
                <span className="text-sm font-semibold">{name}</span>
                <code className="text-xs uppercase">{tokens.get(token)}</code>
              </div>
              <code className="block wrap-anywhere px-3 py-2 text-xs text-muted-foreground sm:px-4">{token}</code>
            </li>
          ))}
        </ul>
      </Section>
      <Section group={groups[1]}><Typography tokens={tokens} /></Section>
      <div className="grid items-start gap-8 lg:grid-cols-2">
        <Section group={groups[2]}><Spacing tokens={tokens} /></Section>
        <Section group={groups[3]}><Rounding /></Section>
      </div>
      <Section group={groups[4]}><Glass /></Section>
      <Section group={groups[5]}>
        <details className="panel min-w-0">
          <summary className="group flex min-h-8 cursor-pointer list-none items-center justify-between gap-3 font-semibold [&::-webkit-details-marker]:hidden">
            marketplace.css
            <ChevronDown aria-hidden="true" className="size-icon-md text-primary-hover group-open:rotate-180" />
          </summary>
          <pre tabIndex={0} aria-label="Complete marketplace.css source" className="mt-4 max-h-80 overflow-auto rounded-lg bg-muted p-4 text-xs leading-relaxed"><code>{css}</code></pre>
        </details>
      </Section>
    </section>
  );
}
