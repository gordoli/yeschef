"use client";

import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import type { CookProfile, CrewResponse, CrewShift } from "@mocks/types";
import { MarketHero } from "@/components/site/market-hero";
import { Button } from "@/components/ui/button";
import { ActionDialog } from "@/features/shared/action-dialog";
import { BrowseCard, BrowseFeature, BrowseIntro } from "@/features/shared/browse";
import { displayDate, money, timeRange } from "@/features/shared/format";
import { Feedback, Field, Status, useDemoAction, WorkspaceViews } from "@/features/shared/workspace";
import { cookWorkPhoto, crewActors } from "./catalog";
import { answerBooking, applyForShift, crewStatuses, isShiftBooked, offerBooking, useCrew } from "./data";
import { PortfolioAction } from "./portfolio";
import { ShiftForm } from "./shift-form";

const chefHref = "/crew";
const sousHref = "/crew?view=sous";
const prepPhoto = { src: "/photos/before-service.webp", alt: "Two cooks talking through prep before dinner service" };

function PostShiftAction({ className }: { className: string }) {
  return (
    <ActionDialog title="Post a shift" appearance="glass" description={`Posting as ${crewActors.chef} at ${crewActors.kitchen}, Brooklyn.`}
      trigger={<button type="button" className={className}>Post a shift</button>}>
      <ShiftForm />
    </ActionDialog>
  );
}

function ShiftCard({ shift, children }: { shift: CrewShift; children: ReactNode }) {
  return (
    <article className="grid content-start gap-3 rounded-xl bg-background p-5 sm:p-6">
      <div className="flex flex-wrap justify-between gap-2">
        <h3 className="text-lg font-semibold wrap-break-word tracking-heading">{shift.title}</h3>
        <span className="text-sm font-semibold">{money(shift.payCents)} total</span>
      </div>
      <p className="text-xs font-medium text-primary-hover">{displayDate(shift.date)} · {timeRange(shift.start, shift.end)} ET</p>
      <p className="text-sm leading-relaxed wrap-break-word text-muted-foreground">{shift.details}</p>
      {children}
    </article>
  );
}

function Application({ response, profile, canOffer }: { response: CrewResponse; profile: CookProfile | undefined; canOffer: boolean }) {
  const { run, pending, message } = useDemoAction();
  return (
    <li className="grid gap-2 rounded-lg bg-card p-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        {profile && <Link className="demo-link" href={`/crew/${profile.id}`}>{profile.name}</Link>}
        <Status>{crewStatuses[response.status]}</Status>
      </div>
      {response.status === "applied" && canOffer && (
        <Button className="min-h-11 justify-self-start" disabled={pending}
          onClick={() => run(() => offerBooking(response.id), "Booking offer sent.")}>
          Offer booking
        </Button>
      )}
      <Feedback message={message} />
    </li>
  );
}

function SousShift({ shift, response, cookId }: { shift: CrewShift; response?: CrewResponse; cookId: string }) {
  const { pending, run, message } = useDemoAction();

  return (
    <ShiftCard shift={shift}>
      {response && <Status>{crewStatuses[response.status]}</Status>}
      {!response && (
        <Button className="min-h-11 justify-self-start" disabled={pending}
          onClick={() => run(() => applyForShift(shift.id, cookId), "Application sent.")}>
          Apply for shift
        </Button>
      )}
      {response?.status === "invited" && (
        <div className="flex flex-wrap gap-2">
          <Button className="min-h-11" disabled={pending}
            onClick={() => run(() => answerBooking(response.id, cookId, "booked"), "Booking accepted.")}>
            Accept booking
          </Button>
          <Button className="min-h-11" variant="outline" disabled={pending}
            onClick={() => run(() => answerBooking(response.id, cookId, "declined"), "Booking declined.")}>
            Decline
          </Button>
        </div>
      )}
      <Feedback message={message} />
    </ShiftCard>
  );
}

export function CrewWorkspace({ sous, cookId }: { sous: boolean; cookId: string }) {
  const { shifts, profiles, responses } = useCrew();
  const router = useRouter();
  const cookQuery = cookId === crewActors.sousId ? "" : `cook=${cookId}`;
  const chefView = cookQuery ? `${chefHref}?${cookQuery}` : chefHref;
  const sousView = cookQuery ? `${sousHref}&${cookQuery}` : sousHref;
  const views = [{ href: chefView, label: "Chef view" }, { href: sousView, label: "Sous view" }];
  const cook = profiles.find((profile) => profile.id === cookId);
  const openShifts = shifts.filter((shift) => shift.visibility === "open" && !isShiftBooked(responses, shift.id)
    && !responses.some((response) => response.shiftId === shift.id && response.cookId === cookId));
  const myResponses = responses.filter((response) => response.cookId === cookId);

  return (
    <div className="hero-page">
      <MarketHero direction="crew" photo="/photos/crew-hero.webp"
        title={sous ? ["Find a", "shift"] : ["Find your", "crew"]}
        summary={sous ? "Pick up a shift that fits the way you cook." : "Find independent cooks for a prep shift, a pop-up, or a full house."}
        actions={<>
          <a className="hero-cta" href={sous ? "#open-shifts" : "#roster"}>
            {sous ? "See open shifts" : "Browse cooks"} <ArrowDown aria-hidden="true" className="size-icon-md" />
          </a>
          {sous && cook ? (
            <PortfolioAction key={cookId} profile={cook} className="hero-cta hero-cta--secondary" />
          ) : (
            <PostShiftAction className="hero-cta hero-cta--secondary" />
          )}
        </>} />
      <div className="site-width grid max-w-editorial-content gap-12 py-8 sm:gap-16 sm:py-12">
        <WorkspaceViews views={views} active={sous ? sousView : chefView} />
        {sous && cook ? (
          <>
            <section id="open-shifts" className="grid scroll-mt-6 gap-6" aria-labelledby="open-shifts-title">
              <BrowseIntro id="open-shifts-title" title="Find a shift." description="See the hours, pay, and station before you apply." />
              <div className="mx-auto w-full max-w-xs">
                <Field label="Demo cook">
                  <select value={cookId} className="demo-control" onChange={(event) => router.replace(`${sousHref}&cook=${event.target.value}#open-shifts`, { scroll: false })}>
                    {profiles.map((profile) => <option key={profile.id} value={profile.id}>{profile.name}</option>)}
                  </select>
                </Field>
              </div>
              {openShifts.length ? (
                <div key={cookId} className="motion-enter grid gap-4 md:grid-cols-2">
                  {openShifts.map((shift) => <SousShift key={shift.id} shift={shift} cookId={cookId} />)}
                </div>
              ) : <p className="text-center text-sm text-muted-foreground">You’re caught up on open shifts.</p>}
            </section>
            <BrowseFeature id="my-portfolio" title="Show how you cook." photo={cookWorkPhoto(cookId)}
              description="Add your specialties and a few examples of your work so chefs know what you bring to a shift.">
              <PortfolioAction key={cookId} profile={cook} className="editorial-cta" />
              <Link href={`/crew/${cookId}`} className="demo-link text-sm">View portfolio</Link>
            </BrowseFeature>
            <section id="crew-activity" className="grid scroll-mt-6 gap-4" aria-labelledby="crew-activity-title">
              <h2 id="crew-activity-title" className="section-title">Applications and offers</h2>
              {myResponses.length ? (
                <div className="grid gap-4 md:grid-cols-2">
                  {myResponses.map((response) => {
                    const shift = shifts.find((item) => item.id === response.shiftId);
                    return shift && <SousShift key={response.id} shift={shift} response={response} cookId={cookId} />;
                  })}
                </div>
              ) : <p className="text-sm text-muted-foreground">Your applications and booking offers will show up here.</p>}
            </section>
          </>
        ) : (
          <>
            <section id="roster" className="grid scroll-mt-6 gap-8" aria-labelledby="cook-roster">
              <BrowseIntro id="cook-roster" title="Meet the cooks." description="Browse Brooklyn cooks and see what they bring to the kitchen." />
              <ul className="motion-stagger grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                {profiles.map((profile) => (
                  <li key={profile.id} className="min-w-0">
                    <BrowseCard href={`/crew/${profile.id}`} photo={cookWorkPhoto(profile.id)} title={profile.name} location={profile.neighborhood}>
                      <p className="text-sm text-muted-foreground">{profile.specialties.join(" · ")}</p>
                    </BrowseCard>
                  </li>
                ))}
              </ul>
            </section>
            <BrowseFeature id="post-shift" title="Put out a call." photo={prepPhoto}
              description="Share the date, pay, and what’s on the prep list. Cooks can see the terms before they apply.">
              <PostShiftAction className="editorial-cta" />
              <a className="demo-link text-sm" href="#crew-activity">See shift activity</a>
            </BrowseFeature>
            <section id="crew-activity" className="grid scroll-mt-6 gap-4" aria-labelledby="crew-shifts">
              <h2 id="crew-shifts" className="section-title">Shifts and bookings</h2>
              <div className="grid gap-4 md:grid-cols-2">
                {shifts.toReversed().map((shift) => {
                  const applicants = responses.filter((response) => response.shiftId === shift.id);
                  const canOffer = !applicants.some((response) => response.status === "invited" || response.status === "booked");
                  return (
                    <ShiftCard key={shift.id} shift={shift}>
                      <p className="text-xs font-medium text-muted-foreground">{shift.visibility === "direct" ? "Private booking" : "Open posting"}</p>
                      {applicants.length ? (
                        <ul className="grid gap-2">
                          {applicants.map((response) => <Application key={response.id} response={response} canOffer={canOffer} profile={profiles.find((profile) => profile.id === response.cookId)} />)}
                        </ul>
                      ) : <p className="text-sm text-muted-foreground">No applications yet.</p>}
                    </ShiftCard>
                  );
                })}
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
