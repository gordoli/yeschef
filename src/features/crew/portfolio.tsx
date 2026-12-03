"use client";

import { ArrowUpRight, Camera, Globe, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CookPortfolioDetails, CookProfile } from "@mocks/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ActionDialog } from "@/features/shared/action-dialog";
import { readField } from "@/features/shared/format";
import { Feedback, Field, useDemoAction } from "@/features/shared/workspace";
import { crewActors } from "./catalog";
import { savePortfolio, useCrew } from "./data";
import { PortfolioGallery } from "./portfolio-gallery";
import { ShiftForm } from "./shift-form";
import { portfolioLink } from "./social";

export function CookPortfolio({ initialProfile, details }: { initialProfile: CookProfile; details: CookPortfolioDetails }) {
  const { profiles } = useCrew();
  const profile = profiles.find((item) => item.id === initialProfile.id) ?? initialProfile;
  const firstName = profile.name.split(" ")[0];
  const instagram = portfolioLink(profile.socials?.instagram, "instagram");
  const website = portfolioLink(profile.socials?.website, "website");

  return (
    <div className="cook-portfolio mx-auto grid max-w-editorial-content gap-10 pt-6 sm:gap-14 sm:pt-10">
      <header className="motion-enter grid items-center gap-6 md:grid-cols-3 md:gap-12">
        <div className="grid min-w-0 gap-3 md:col-span-2">
          <h1 className="portfolio-title">{profile.name}</h1>
          <p className="text-lg font-semibold tracking-heading">{details.headline}</p>
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin aria-hidden="true" className="size-icon-md shrink-0" /> {profile.neighborhood}, Brooklyn
          </p>
          <p className="editorial-copy mt-2 max-w-prose text-base leading-relaxed wrap-break-word">{profile.bio}</p>
        </div>
        <div className="portfolio-portrait editorial-photo relative order-first overflow-hidden bg-muted md:order-none md:justify-self-end">
          <Image src={details.portrait.src} alt={details.portrait.alt} width={700} height={875} preload sizes="(min-width: 48rem) 17rem, 12rem" className="block h-auto w-full" />
        </div>
      </header>
      <PortfolioGallery photos={details.gallery} name={profile.name} />
      <div className="grid items-start gap-8 md:grid-cols-3 md:gap-12">
        <section className="grid gap-4 md:col-span-2" aria-labelledby="cook-experience">
          <h2 id="cook-experience" className="text-editorial-heading leading-tight font-semibold tracking-heading">Past experience</h2>
          <ul className="grid">
            {profile.projects.map((project) => {
              const [title, ...notes] = project.split(" · ");
              return (
                <li key={project} className="border-b border-border py-4">
                  <p className="text-base font-semibold wrap-break-word">{title}</p>
                  {notes.length > 0 && <p className="mt-1 text-sm wrap-break-word text-muted-foreground">{notes.join(" · ")}</p>}
                </li>
              );
            })}
          </ul>
        </section>
        <div className="grid gap-6 rounded-xl bg-background p-5 sm:p-6">
          <section aria-labelledby="cook-specialties">
            <h2 id="cook-specialties" className="text-lg font-semibold tracking-heading">Specialties</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {profile.specialties.map((specialty) => (
                <li key={specialty} className="max-w-full rounded-full border border-border bg-card px-3 py-1 text-xs font-medium wrap-break-word">{specialty}</li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="cook-availability">
            <h2 id="cook-availability" className="text-lg font-semibold tracking-heading">Availability</h2>
            <p className="mt-2 text-sm wrap-break-word text-muted-foreground">{profile.availability}</p>
          </section>
          <section aria-labelledby="cook-socials">
            <h2 id="cook-socials" className="text-lg font-semibold tracking-heading">Socials</h2>
            <ul className="mt-2 grid gap-1 text-sm">
              <li>
                {instagram ? (
                  <a className="demo-link gap-2" href={instagram} target="_blank" rel="noopener noreferrer">
                    <Camera aria-hidden="true" className="size-icon-md" /> Instagram <ArrowUpRight aria-hidden="true" className="size-icon-sm" />
                  </a>
                ) : (
                  <span className="inline-flex flex-wrap items-center gap-2 text-muted-foreground">
                    <Camera aria-hidden="true" className="size-icon-md" /> {details.instagramHandle} <span className="text-xs">(demo)</span>
                  </span>
                )}
              </li>
              {website && (
                <li>
                  <a className="demo-link gap-2" href={website} target="_blank" rel="noopener noreferrer">
                    <Globe aria-hidden="true" className="size-icon-md" /> Website <ArrowUpRight aria-hidden="true" className="size-icon-sm" />
                  </a>
                </li>
              )}
            </ul>
          </section>
        </div>
      </div>
      <div className="portfolio-dock-position pointer-events-none fixed inset-x-0 bottom-4 z-30 flex justify-center">
        <div className="portfolio-dock pointer-events-auto mx-4 flex min-w-0 items-center gap-3 rounded-full bg-card/85 p-2 pl-3">
          <div className="relative size-10 shrink-0 overflow-hidden rounded-full bg-accent">
            <Image src={details.portrait.src} alt="" fill sizes="2.5rem" className="object-cover" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm leading-tight font-semibold">{profile.name}</p>
            <p className="text-xs text-muted-foreground">Private shift offer</p>
          </div>
          <ActionDialog title="Request a booking" appearance="glass" description={`Sending to ${profile.name} as ${crewActors.chef} at ${crewActors.kitchen}.`}
            trigger={<Button type="button" className="ml-1 min-h-11 shrink-0 gap-2 font-semibold">Book now <ArrowUpRight aria-hidden="true" className="size-icon-md" /></Button>}>
            <ShiftForm cookId={profile.id} />
            <Link className="demo-link mt-3 text-sm" href={`/crew?view=sous&cook=${profile.id}#crew-activity`}>Open {firstName}’s sous view</Link>
          </ActionDialog>
        </div>
      </div>
    </div>
  );
}

export function PortfolioAction({ profile, className }: { profile: CookProfile; className: string }) {
  return (
    <ActionDialog title="Edit portfolio" description={`Editing ${profile.name}’s demo profile.`}
      trigger={<button type="button" className={className}>Edit portfolio</button>}>
      <PortfolioForm profile={profile} />
    </ActionDialog>
  );
}

function PortfolioForm({ profile }: { profile: CookProfile }) {
  const { run, pending, message } = useDemoAction();
  return (
    <form className="grid gap-4" onSubmit={(event) => {
      event.preventDefault();
      const fields = new FormData(event.currentTarget);
      run(() => savePortfolio(profile.id, {
        bio: readField(fields, "bio"),
        specialties: [...new Set(readField(fields, "specialties").split(",").map((item) => item.trim()).filter(Boolean))],
        projects: [...new Set(readField(fields, "projects").split("\n").map((item) => item.trim()).filter(Boolean))],
        availability: readField(fields, "availability"),
        socials: {
          instagram: readField(fields, "instagram"),
          website: readField(fields, "website"),
        },
      }), "Portfolio saved.");
    }}>
      <Field label="Bio"><textarea name="bio" defaultValue={profile.bio} className="demo-control" rows={4} maxLength={500} required /></Field>
      <Field label="Specialties (comma separated)"><Input name="specialties" defaultValue={profile.specialties.join(", ")} className="min-h-11" maxLength={150} required /></Field>
      <Field label="Past experience (one project per line)">
        <textarea name="projects" defaultValue={profile.projects.join("\n")} className="demo-control" rows={3} maxLength={500} required />
      </Field>
      <Field label="Availability"><Input name="availability" defaultValue={profile.availability} className="min-h-11" maxLength={150} required /></Field>
      <Field label="Instagram URL (optional)"><Input type="url" name="instagram" defaultValue={profile.socials?.instagram} className="min-h-11" maxLength={300} /></Field>
      <Field label="Website URL (optional)"><Input type="url" name="website" defaultValue={profile.socials?.website} className="min-h-11" maxLength={300} /></Field>
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" className="min-h-11" disabled={pending}>Save portfolio</Button>
        <Link className="demo-link" href={`/crew/${profile.id}`}>View portfolio</Link>
      </div>
      <Feedback message={message} />
    </form>
  );
}
