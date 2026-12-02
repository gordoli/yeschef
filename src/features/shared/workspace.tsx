"use client";

import type { ReactNode } from "react";
import { useState, useTransition } from "react";
import Link from "next/link";
import type { ActionResult } from "./mock-store";

export function WorkspaceHeader({ title, summary, label, views, active }: {
  title: string;
  summary: string;
  label: string;
  views: { href: string; label: string }[];
  active: string;
}) {
  return (
    <header className="grid justify-items-start gap-3">
      <p className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">{label} · Browser demo</p>
      <h1 key={title} className="motion-enter page-title">{title}</h1>
      <p className="max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">{summary}</p>
      <nav aria-label="Demo views" className="mt-2 flex flex-wrap gap-2">
        {views.map((view) => (
          <Link key={view.href} href={view.href} aria-current={active === view.href ? "page" : undefined}
            data-active={active === view.href || undefined} className="filter-pill">
            {view.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="grid min-w-0 gap-2 text-sm font-medium">
      {label}
      {children}
    </label>
  );
}

export function useDemoAction() {
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<{ text: string; error: boolean }>();

  function run<Value>(action: () => Promise<ActionResult<Value>>, confirmation: string, onSuccess?: (value: Value) => void) {
    setMessage(undefined);
    startTransition(async () => {
      const result = await action();
      if (!result.ok) {
        setMessage({ text: result.error, error: true });
        return;
      }
      onSuccess?.(result.value);
      setMessage({ text: confirmation, error: false });
    });
  }

  return { run, pending, message };
}

export function Feedback({ message }: { message?: { text: string; error: boolean } }) {
  if (!message) return null;
  return (
    <p role={message.error ? "alert" : "status"} className={`motion-enter text-sm ${message.error ? "text-destructive" : "text-primary-hover"}`}>
      {message.text}
    </p>
  );
}

export function Status({ children }: { children: string }) {
  return <span key={children} className="motion-status w-fit rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">{children}</span>;
}
