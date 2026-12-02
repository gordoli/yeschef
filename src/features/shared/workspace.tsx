"use client";

import type { ReactNode } from "react";
import { useState, useTransition } from "react";
import Link from "next/link";
import type { ActionResult } from "./mock-store";

export function WorkspaceViews({ views, active }: {
  views: { href: string; label: string }[];
  active: string;
}) {
  return (
    <nav id="demo-workspace" aria-label="Demo views" className="flex scroll-mt-6 flex-wrap items-center justify-center gap-x-5 gap-y-1">
      <span className="text-xs font-medium text-muted-foreground">Browser demo</span>
      {views.map((view) => (
        <Link key={view.href} href={`${view.href}#demo-workspace`} aria-current={active === view.href ? "page" : undefined}
          className="direction-link relative inline-flex min-h-11 items-center text-sm font-semibold">
          {view.label}
        </Link>
      ))}
    </nav>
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
