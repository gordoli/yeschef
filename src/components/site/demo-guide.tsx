import Link from "next/link";

export function DemoGuide() {
  return (
    <section id="workflows" aria-labelledby="workflows-heading" className="grid scroll-mt-6 gap-4">
      <header>
        <h2 id="workflows-heading" className="section-title">Demo walkthroughs</h2>
        <p className="mt-2 max-w-prose text-sm text-muted-foreground">Both demos use fictional records. Changes stay in this browser and follow you between views and after a refresh.</p>
      </header>
      <div className="grid gap-4 lg:grid-cols-2">
        <article className="panel grid content-start gap-3">
          <h3 className="text-lg font-semibold tracking-heading">Crew · Book a sous chef</h3>
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
            <li>In Chef view, select Post a shift and enter the date, hours, pay, and station at Common Table. Saturday dinner service is already posted if you want to start there.</li>
            <li>Open Sous view as Maya Torres and apply for the shift.</li>
            <li>Back in Chef view, open Shifts and bookings and offer Maya the booking.</li>
            <li>Return to Sous view and accept. Both views show <strong>Booked</strong> with the same date, hours, and pay.</li>
          </ol>
          <p className="text-sm leading-relaxed text-muted-foreground">You can also edit a cook’s portfolio in Sous view or send a private booking offer from any cook’s profile.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/crew" className="demo-link text-sm">Open Chef view</Link>
            <Link href="/crew?view=sous" className="demo-link text-sm">Open Sous view</Link>
          </div>
        </article>
        <article className="panel grid content-start gap-3">
          <h3 className="text-lg font-semibold tracking-heading">Spaces · Book a prep kitchen</h3>
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
            <li>In Cook view, browse venue types and open Daybreak Kitchen.</li>
            <li>Select Request an opening and choose a four-hour morning slot. Enter a title, headcount, and a short plan. Review the $180 total and send the request.</li>
            <li>In Venue view, review the terms and confirm the request.</li>
            <li>Return to My requests. Both views show <strong>Confirmed</strong> with the same time and price.</li>
          </ol>
          <p className="text-sm leading-relaxed text-muted-foreground">A pending request holds the opening. Declining releases it for another request.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/spaces" className="demo-link text-sm">Open Cook view</Link>
            <Link href="/spaces?view=host" className="demo-link text-sm">Open Venue view</Link>
          </div>
        </article>
      </div>
    </section>
  );
}
