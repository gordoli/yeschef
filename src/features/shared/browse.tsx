import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { EditorialPhoto, type Photo } from "@/components/site/editorial-photo";

export function BrowseIntro({ id, title, description }: { id: string; title: string; description: string }) {
  return (
    <header className="mx-auto grid max-w-editorial-title justify-items-center gap-3 text-center">
      <h2 id={id} className="editorial-title">{title}</h2>
      <p className="editorial-copy max-w-prose text-sm leading-relaxed sm:text-base">{description}</p>
    </header>
  );
}

export function BrowseCard({ href, photo, title, location, children }: {
  href: string;
  photo: Photo;
  title: string;
  location: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className="group grid content-start gap-4 rounded-xl">
      <EditorialPhoto photo={photo} sizes="(min-width: 64rem) 23rem, (min-width: 40rem) 50vw, 100vw" />
      <div className="flex justify-between gap-3 px-1">
        <div className="grid gap-1">
          <h3 className="text-lg leading-tight font-semibold tracking-heading group-hover:text-primary-hover">{title}</h3>
          <p className="text-sm text-muted-foreground">{location}</p>
          {children}
        </div>
        <ArrowUpRight aria-hidden="true" className="mt-1 size-icon-lg shrink-0 text-primary-hover" />
      </div>
    </Link>
  );
}

export function BrowseFeature({ id, title, photo, description, children }: {
  id: string;
  title: string;
  photo: Photo;
  description: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="grid scroll-mt-6 items-center gap-6 md:grid-cols-2 md:gap-10 lg:gap-16" aria-labelledby={`${id}-title`}>
      <div className="grid max-w-prose justify-items-start gap-4">
        <h2 id={`${id}-title`} className="text-editorial-heading leading-tight font-semibold tracking-heading">{title}</h2>
        <p className="editorial-copy text-sm leading-relaxed sm:text-base">{description}</p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">{children}</div>
      </div>
      <EditorialPhoto photo={photo} />
    </section>
  );
}
