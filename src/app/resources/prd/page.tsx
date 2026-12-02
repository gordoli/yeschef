import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

export const metadata: Metadata = { title: "Product requirements" };

export default async function ProductRequirementsPage() {
  const prd = await readFile(path.join(process.cwd(), "src/content/yeschef-prd.md"), "utf8");

  return (
    <div className="pt-7 sm:pt-10">
      <Link href="/resources" className="mb-5 inline-flex min-h-10 items-center gap-2 text-sm font-medium text-primary-hover hover:underline">
        <ArrowLeft aria-hidden="true" className="size-icon-md" /> Back to resources
      </Link>
      <article className="prd-content panel">
        <Markdown remarkPlugins={[remarkGfm]} components={{
          table: ({ children }) => <div className="prd-table" role="region" aria-label="Product requirements table" tabIndex={0}><table>{children}</table></div>,
        }}>{prd}</Markdown>
      </article>
    </div>
  );
}
