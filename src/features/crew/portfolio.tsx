"use client";

import Link from "next/link";
import type { CookProfile } from "@mocks/types";
import { EditorialPhoto } from "@/components/site/editorial-photo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ActionDialog } from "@/features/shared/action-dialog";
import { readField } from "@/features/shared/format";
import { Feedback, Field, useDemoAction } from "@/features/shared/workspace";
import { cookWorkPhoto, crewActors } from "./catalog";
import { savePortfolio, useCrew } from "./data";
import { ShiftForm } from "./shift-form";

export function CookPortfolio({ initialProfile }: { initialProfile: CookProfile }) {
  const { profiles } = useCrew();
  const profile = profiles.find((item) => item.id === initialProfile.id) ?? initialProfile;
  return (
    <div className="mx-auto grid max-w-editorial-content gap-6 py-8 sm:py-12">
      <Link href="/crew#roster" className="demo-link justify-self-start">← Cook roster</Link>
      <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
        <article className="motion-enter grid gap-5">
          <p className="text-xs font-semibold text-primary-hover">Crew · Demo portfolio</p>
          <header>
            <h1 className="page-title">{profile.name}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{profile.neighborhood}, Brooklyn</p>
          </header>
          <EditorialPhoto photo={cookWorkPhoto(profile.id)} preload />
          <p className="max-w-prose leading-relaxed text-muted-foreground">{profile.bio}</p>
          <p className="text-sm font-medium">{profile.specialties.join(" · ")}</p>
          <section aria-labelledby="cook-work">
            <h2 id="cook-work" className="section-title mb-3">Selected work</h2>
            <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
              {profile.projects.map((project) => <li key={project}>{project}</li>)}
            </ul>
          </section>
          <section aria-labelledby="cook-availability">
            <h2 id="cook-availability" className="section-title mb-2">Availability</h2>
            <p className="text-sm text-muted-foreground">{profile.availability}</p>
          </section>
        </article>
        <aside className="panel grid justify-items-start gap-4" aria-labelledby="book-this-cook">
          <h2 id="book-this-cook" className="section-title">Book {profile.name.split(" ")[0]}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">Send a private offer with the hours, pay, and work involved.</p>
          <ActionDialog title="Request a booking" description={`Sending as ${crewActors.chef} at ${crewActors.kitchen}.`}
            trigger={<button type="button" className="editorial-cta">Request a booking</button>}>
            <ShiftForm cookId={profile.id} />
            <Link className="demo-link mt-3 text-sm" href={`/crew?view=sous&cook=${profile.id}#crew-activity`}>Open {profile.name.split(" ")[0]}’s sous view</Link>
          </ActionDialog>
        </aside>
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
      }), "Portfolio saved.");
    }}>
      <Field label="Bio"><textarea name="bio" defaultValue={profile.bio} className="demo-control" rows={4} maxLength={500} required /></Field>
      <Field label="Specialties (comma separated)"><Input name="specialties" defaultValue={profile.specialties.join(", ")} className="min-h-11" maxLength={150} required /></Field>
      <Field label="Selected work (one project per line)">
        <textarea name="projects" defaultValue={profile.projects.join("\n")} className="demo-control" rows={3} maxLength={500} required />
      </Field>
      <Field label="Availability"><Input name="availability" defaultValue={profile.availability} className="min-h-11" maxLength={150} required /></Field>
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" className="min-h-11" disabled={pending}>Save portfolio</Button>
        <Link className="demo-link" href={`/crew/${profile.id}`}>View portfolio</Link>
      </div>
      <Feedback message={message} />
    </form>
  );
}
