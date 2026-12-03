"use client";

import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import Image from "next/image";
import { Dialog } from "radix-ui";
import { useRef, useState } from "react";
import type { CookPortfolioPhoto } from "@mocks/types";
import { EditorialPhoto } from "@/components/site/editorial-photo";

export function PortfolioGallery({ photos, name }: { photos: CookPortfolioPhoto[]; name: string }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const opener = useRef<HTMLButtonElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const photo = photos[index];

  function move(offset: number) {
    setIndex((current) => (current + offset + photos.length) % photos.length);
  }

  if (!photo) return null;

  return (
    <section className="grid gap-5" aria-labelledby="cook-gallery">
      <h2 id="cook-gallery" className="text-editorial-heading leading-tight font-semibold tracking-heading">Work gallery</h2>
      <ul className="portfolio-gallery-grid motion-stagger grid grid-cols-2 gap-4 sm:gap-x-6">
        {photos.map((item, position) => (
          <li key={item.src} className="min-h-0 min-w-0">
            <figure className="portfolio-gallery-tile grid h-full gap-2">
              <button type="button" aria-label={`View photo: ${item.caption}`} aria-haspopup="dialog" className="relative block min-h-0 w-full rounded-xl"
                onClick={(event) => {
                  opener.current = event.currentTarget;
                  setIndex(position);
                  setOpen(true);
                }}>
                <EditorialPhoto photo={item} sizes="(min-width: 72rem) 33rem, 50vw" />
                <span className="absolute right-2 bottom-2 grid size-7 place-items-center rounded-full bg-card text-foreground shadow-sm sm:right-3 sm:bottom-3 sm:size-8" aria-hidden="true">
                  <Maximize2 className="size-icon-sm" />
                </span>
              </button>
              <figcaption className="text-xs font-medium text-muted-foreground sm:text-sm">{item.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-overlay" />
          <Dialog.Content
            className="motion-enter fixed top-1/2 left-1/2 z-50 grid max-h-action-dialog-height w-(--content-container) max-w-editorial-content -translate-1/2 gap-4 overflow-y-auto overscroll-contain rounded-dialog bg-card p-4 shadow-lg sm:p-6"
            onOpenAutoFocus={(event) => {
              event.preventDefault();
              heading.current?.focus({ preventScroll: true });
            }}
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              opener.current?.focus({ preventScroll: true });
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") move(-1);
              if (event.key === "ArrowRight") move(1);
            }}
          >
            <div className="flex items-center justify-between gap-3">
              <Dialog.Title ref={heading} tabIndex={-1} className="section-title outline-none">{name}’s gallery</Dialog.Title>
              <Dialog.Close aria-label="Close gallery" className="grid size-11 shrink-0 place-items-center rounded-full bg-muted hover:bg-accent">
                <X aria-hidden="true" className="size-icon-lg" />
              </Dialog.Close>
            </div>
            <div className="portfolio-lightbox-photo relative overflow-hidden rounded-xl bg-muted">
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 72rem) 66rem, 94vw" className="object-contain" />
            </div>
            <div className="flex items-center justify-between gap-3">
              <Dialog.Description aria-live="polite" className="text-sm text-muted-foreground">
                {photo.caption} · {index + 1} of {photos.length}
              </Dialog.Description>
              {photos.length > 1 && (
                <div className="flex shrink-0 gap-2">
                  <button type="button" aria-label="Previous photo" className="grid size-11 place-items-center rounded-full bg-muted hover:bg-accent" onClick={() => move(-1)}>
                    <ChevronLeft aria-hidden="true" className="size-icon-lg" />
                  </button>
                  <button type="button" aria-label="Next photo" className="grid size-11 place-items-center rounded-full bg-muted hover:bg-accent" onClick={() => move(1)}>
                    <ChevronRight aria-hidden="true" className="size-icon-lg" />
                  </button>
                </div>
              )}
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
