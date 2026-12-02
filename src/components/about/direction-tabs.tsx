"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Tabs } from "radix-ui";

type Photo = { src: string; alt: string };

const directions = [
  {
    id: "crew",
    label: "Crew",
    title: "When you need another cook.",
    introduction: "A pop-up sells out. A dinner doubles in size. You know what needs doing, but finding someone for one night takes time.",
    detail: "A chef can share the date, the work, and the pay up front. Independent cooks can see what the shift involves before saying yes.",
    photo: {
      src: "/photos/before-service.webp",
      alt: "Two cooks talking through prep in a restaurant kitchen",
    },
    useCases: [
      {
        title: "Prep for a sold-out pop-up",
        description: "Dumpling night sells out. The chef needs someone for an afternoon of folding dumplings, portioning sauces, and getting the trays ready.",
        photo: {
          src: "/photos/pop-up-prep.webp",
          alt: "Hands folding dumplings beside a tray of prepared dumplings",
        },
      },
      {
        title: "Cover a dinner shift",
        description: "A line cook calls out before a full service. The chef can describe the station, shift hours, and pay so another cook can see what they’d be stepping into.",
        photo: {
          src: "/photos/cooks-on-the-line.webp",
          alt: "Two cooks plating a dish at the pass during dinner service",
        },
      },
    ],
  },
  {
    id: "spaces",
    label: "Spaces",
    title: "When you need somewhere to cook.",
    introduction: "You’ve got a menu and people who want to eat it. Now you need a prep kitchen for a morning, a counter for the weekend, or a room to serve dinner in.",
    detail: "A cook can compare when a space is open, what equipment comes with it, and what it costs before reaching out.",
    photo: {
      src: "/photos/space-for-a-menu.webp",
      alt: "A cook carrying a tray through a sunlit neighborhood restaurant",
    },
    useCases: [
      {
        title: "Book a morning in a prep kitchen",
        description: "A cook needs an oven, fridge space, and four hours to finish a batch. They can compare what’s included before asking about a morning slot.",
        photo: {
          src: "/photos/shared-kitchen-prep.webp",
          alt: "Mixing bowls and portions of dough on a shared kitchen workbench",
        },
      },
      {
        title: "Try a weekend bake sale",
        description: "A baker wants to put Saturday’s batch on a café counter. The café can share its hours, counter space, and what it charges for the slot.",
        photo: {
          src: "/photos/neighborhood-cafe.webp",
          alt: "A sunny neighborhood café with a pastry counter",
        },
      },
    ],
  },
] as const;

function EditorialPhoto({ photo, aspect }: { photo: Photo; aspect: "aspect-feature" | "aspect-video" }) {
  return (
    <div className={`editorial-photo relative overflow-hidden bg-muted ${aspect}`}>
      <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 64rem) 34rem, (min-width: 48rem) 50vw, 100vw" className="object-cover" />
    </div>
  );
}

export function DirectionTabs() {
  return (
    <Tabs.Root defaultValue="crew">
      <Tabs.List aria-label="Two ideas for YesChef" className="flex flex-wrap gap-x-6 gap-y-1 sm:gap-x-8">
        {directions.map(({ id, label }) => (
          <Tabs.Trigger key={id} value={id} className="editorial-tab inline-flex min-h-11 items-center py-2 text-sm font-semibold">
            {label}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {directions.map(({ id, label, title, introduction, detail, photo, useCases }) => (
        <Tabs.Content key={id} value={id} className="motion-enter mt-6">
          <div className="grid gap-6 md:grid-cols-2 md:items-start md:gap-10 lg:gap-16">
            <div className="grid max-w-prose gap-4 md:pt-6">
              <h3 className="text-editorial-heading leading-tight font-semibold tracking-heading">{title}</h3>
              <p className="editorial-copy text-base leading-relaxed">{introduction}</p>
              <p className="editorial-copy text-base leading-relaxed">{detail}</p>
              <Link href={`/${id}`} className="editorial-action inline-flex min-h-11 items-center gap-2 justify-self-start rounded-full px-4 text-sm font-semibold">
                Try {label} <ArrowUpRight aria-hidden="true" className="size-icon-md" />
              </Link>
            </div>
            <EditorialPhoto photo={photo} aspect="aspect-feature" />
          </div>
          <section aria-labelledby={`${id}-use-cases-heading`} className="mt-12 sm:mt-16">
            <h4 id={`${id}-use-cases-heading`} className="section-title mb-6">Use cases</h4>
            <ul className="grid gap-8 md:grid-cols-2 md:gap-10 lg:gap-16">
              {useCases.map((example) => (
                <li key={example.title} className="min-w-0">
                  <EditorialPhoto photo={example.photo} aspect="aspect-video" />
                  <h5 className="mt-5 text-lg font-semibold tracking-heading">{example.title}</h5>
                  <p className="editorial-copy mt-2 max-w-prose text-sm leading-relaxed sm:text-base">{example.description}</p>
                </li>
              ))}
            </ul>
          </section>
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
