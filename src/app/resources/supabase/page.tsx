import type { Metadata } from "next";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import Link from "next/link";
import { CopyCode } from "./copy-code";

export const metadata: Metadata = { title: "Supabase setup" };

const source = "/resources/supabase";
const steps = [
  { title: "Cook profiles and portfolios", file: "01-portfolios.sql", description: "Start here. Set up cook profiles, gallery images, and ownership tied to Supabase Auth." },
  { title: "Crew shifts and offers", file: "02-crew.sql", description: "Add open shifts, applications, and private offers. The database prevents overlapping bookings for the same cook." },
  { title: "Spaces openings and requests", file: "03-spaces.sql", description: "Add venues, opening times, and requests. A pending request holds the opening. Declining it releases the hold." },
  { title: "Verify the setup", file: "04-verify.sql", description: "Check which tables and functions exist, whether row-level security is enabled, and who can call the booking functions." },
] as const;

async function readSource(file: string) {
  return readFile(join(process.cwd(), "public", "resources", "supabase", file), "utf8");
}

export default async function SupabaseResourcesPage() {
  const scripts = await Promise.all(steps.map(({ file }) => readSource(file)));
  const databaseTypes = await readSource("database.types.ts");

  return (
    <div className="mx-auto grid max-w-editorial-content gap-8 pt-6 sm:gap-10 sm:pt-10">
      <header className="grid justify-items-start gap-3">
        <Link href="/resources" className="demo-link text-sm">← Resources</Link>
        <h1 className="page-title">Supabase setup</h1>
        <p className="max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
          Once you have a new Supabase project, open its SQL Editor and run each file one at a time. Run profiles first, then add Crew, Spaces, or both. The verification step is read-only.
        </p>
      </header>
      <ol className="grid gap-4">
        {steps.map(({ title, file, description }, index) => (
          <li key={file} className="panel grid min-w-0 gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="section-title">{index + 1}. {title}</h2>
              <a href={`${source}/${file}`} download className="filter-pill">Download SQL</a>
            </div>
            <p className="text-sm text-muted-foreground">{description}</p>
            <details className="min-w-0">
              <summary className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold text-primary-hover">View {file}</summary>
              <CopyCode code={scripts[index]} label="Copy SQL" />
              <pre tabIndex={0} aria-label={file} className="mt-3 max-h-96 overflow-auto rounded-lg bg-background p-4 text-xs leading-relaxed"><code>{scripts[index]}</code></pre>
            </details>
          </li>
        ))}
      </ol>
      <section className="panel grid min-w-0 gap-3" aria-labelledby="types-title">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="types-title" className="section-title">TypeScript types</h2>
          <a href={`${source}/database.types.ts`} download className="filter-pill">Download TypeScript</a>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">The starter types cover table rows, allowed writes, booking functions, and statuses. Regenerate them from your project after applying the SQL.</p>
        <details className="min-w-0">
          <summary className="inline-flex min-h-11 cursor-pointer items-center text-sm font-semibold text-primary-hover">View database.types.ts</summary>
          <CopyCode code={databaseTypes} label="Copy types" />
          <pre tabIndex={0} aria-label="database.types.ts" className="mt-3 max-h-96 overflow-auto rounded-lg bg-background p-4 text-xs leading-relaxed"><code>{databaseTypes}</code></pre>
        </details>
        <pre tabIndex={0} className="overflow-auto rounded-md bg-background p-3 text-xs"><code>npx supabase gen types typescript --project-id YOUR_PROJECT_REF --schema public &gt; database.generated.ts</code></pre>
      </section>
      <section className="grid gap-3" aria-labelledby="wiring-title">
        <h2 id="wiring-title" className="section-title">When you connect the app</h2>
        <ul className="grid list-disc gap-2 pl-5 text-sm leading-relaxed text-muted-foreground">
          <li>Create test users in Supabase Auth. Use separate accounts for each side of an offer or request. Each cook owns their profile, and each venue owner controls its openings.</li>
          <li>Use the publishable key and the signed-in user’s session in the app. Read published records for browsing and call the booking functions for writes.</li>
          <li>Store prices as integer cents. The SQL models same-day shifts and openings in New York local time.</li>
          <li>Portfolio photos and venue photos store URLs. Use the existing site images or add Supabase Storage when you build uploads.</li>
        </ul>
        <p className="text-sm text-muted-foreground">The current YesChef demo still saves its data in the browser. These files prepare the database for a later connection.</p>
        <ul className="flex flex-wrap gap-4 text-sm">
          <li><a href="https://supabase.com/docs/guides/database/postgres/row-level-security" className="demo-link">Row-level security</a></li>
          <li><a href="https://supabase.com/docs/guides/api/rest/generating-types" className="demo-link">Generate database types</a></li>
        </ul>
      </section>
    </div>
  );
}
