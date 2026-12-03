"use client";

import { X } from "lucide-react";
import { Dialog } from "radix-ui";
import { useRef, type ReactNode } from "react";

export function ActionDialog({ title, description, trigger, children, appearance = "default" }: {
  title: string;
  description: string;
  trigger: ReactNode;
  children: ReactNode;
  appearance?: "default" | "glass";
}) {
  const heading = useRef<HTMLHeadingElement>(null);

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className={`fixed inset-0 z-50 ${appearance === "glass" ? "shift-dialog-overlay" : "bg-overlay"}`} />
        <Dialog.Content
          className={`motion-enter fixed inset-x-0 bottom-0 z-50 max-h-dvh overflow-y-auto overscroll-contain rounded-t-dialog px-5 pt-5 pb-6 shadow-lg sm:inset-x-auto sm:top-1/2 sm:bottom-auto sm:left-1/2 sm:max-h-action-dialog-height sm:w-full sm:max-w-action-dialog sm:-translate-1/2 sm:rounded-dialog sm:p-7 ${appearance === "glass" ? "shift-glass-dialog" : "bg-card"}`}
          onOpenAutoFocus={(event) => {
            if (!heading.current) return;
            event.preventDefault();
            heading.current.focus();
          }}
        >
          <header className="mb-5 grid gap-2 pr-12">
            <Dialog.Title ref={heading} tabIndex={-1} className="section-title outline-none">{title}</Dialog.Title>
            <Dialog.Description className="text-sm leading-relaxed text-muted-foreground">{description}</Dialog.Description>
          </header>
          {children}
          <Dialog.Close aria-label="Close" className="absolute top-3 right-3 grid size-11 place-items-center rounded-full bg-muted hover:bg-accent">
            <X aria-hidden="true" className="size-icon-lg" />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
