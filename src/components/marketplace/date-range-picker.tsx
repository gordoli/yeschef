"use client";

import { CalendarDays } from "lucide-react";
import { Popover } from "radix-ui";
import { useState, useSyncExternalStore } from "react";
import { DayPicker, labelDayButton, type DateRange } from "react-day-picker";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const shortDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });

function calendarViewport() {
  const breakpoint = getComputedStyle(document.documentElement).getPropertyValue("--breakpoint-calendar");
  return window.matchMedia(`(width >= ${breakpoint})`);
}

function watchWidth(change: () => void) {
  const query = calendarViewport();
  query.addEventListener("change", change);
  return () => query.removeEventListener("change", change);
}

function calendarDate(day: string) {
  return new Date(`${day}T12:00:00`);
}

function isoDay(date: Date) {
  return [date.getFullYear().toString().padStart(4, "0"), date.getMonth() + 1, date.getDate()]
    .map((part) => String(part).padStart(2, "0")).join("-");
}

function rangeLabel(from: string, through: string) {
  if (!from && !through) return "Any dates";
  if (!from) return `Through ${shortDate.format(calendarDate(through))}`;
  const start = shortDate.format(calendarDate(from));
  if (!through) return `From ${start}`;
  return from === through ? start : `${start} – ${shortDate.format(calendarDate(through))}`;
}

type RangeProps = {
  from: string;
  through: string;
  available: string[];
  onChange: (from: string, through: string) => void;
};

export function DateRangePicker({ from, through, available, onChange }: RangeProps) {
  const wide = useSyncExternalStore(watchWidth, () => calendarViewport().matches, () => false);
  const [open, setOpen] = useState(false);
  const [popoverGap, setPopoverGap] = useState(0);
  const [range, setRange] = useState<DateRange>();
  const [month, setMonth] = useState<Date>();
  const label = rangeLabel(from, through);

  function setPickerOpen(next: boolean) {
    if (next) {
      const gap = getComputedStyle(document.documentElement).getPropertyValue("--calendar-popover-gap");
      setPopoverGap(Number.parseFloat(gap) || 0);
      setRange(from || through ? {
        from: calendarDate(from || through),
        to: through ? calendarDate(through) : undefined,
      } : undefined);
      setMonth(from || through || available[0] ? calendarDate(from || through || available[0]) : new Date());
    }
    setOpen(next);
  }

  function clear() {
    setRange(undefined);
    onChange("", "");
    setOpen(false);
  }

  function apply() {
    if (range?.from) onChange(isoDay(range.from), isoDay(range.to ?? range.from));
    else onChange("", "");
    setOpen(false);
  }

  const trigger = (
    <button type="button" className="search-segment flex w-full items-center gap-2.5 rounded-full px-3 text-left sm:px-4" aria-label={`Dates, ${label}`}>
      <CalendarDays className="size-icon-md shrink-0 text-primary-hover" aria-hidden="true" />
      <span className="grid min-w-0">
        <span className="text-caption font-semibold">Dates</span>
        <span className="truncate text-xs text-muted-foreground sm:text-sm">{label}</span>
      </span>
    </button>
  );

  const calendar = (
    <>
      <div className="search-calendar">
        <DayPicker
          mode="range"
          min={1}
          month={month}
          onMonthChange={setMonth}
          numberOfMonths={wide ? 2 : 1}
          fixedWeeks
          selected={range}
          onSelect={setRange}
          modifiers={{ available: available.map(calendarDate) }}
          modifiersClassNames={{ available: "available-day" }}
          labels={{ labelDayButton: (date, modifiers, options) =>
            labelDayButton(date, modifiers, options) + (modifiers.available ? ", spots available" : ""),
          }}
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-t border-border pt-4">
        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" /> Spots available
        </p>
        <div className="ml-auto flex items-center gap-1.5">
          <Button type="button" variant="link" className="h-10" onClick={clear}>Clear dates</Button>
          <Button type="button" className="h-10" onClick={apply}>Apply dates</Button>
        </div>
      </div>
    </>
  );

  if (!wide) return (
    <Sheet open={open} onOpenChange={setPickerOpen}>
      <SheetTrigger asChild>{trigger}</SheetTrigger>
      <SheetContent side="bottom" className="max-h-(--date-sheet-max-height) overflow-auto rounded-t-dialog bg-card px-4 pt-4 pb-5">
        <SheetHeader className="gap-1 px-1 pt-0 pb-0">
          <SheetTitle>Select dates</SheetTitle>
          <SheetDescription>Pick one day or a range.</SheetDescription>
        </SheetHeader>
        {calendar}
      </SheetContent>
    </Sheet>
  );

  return (
    <Popover.Root open={open} onOpenChange={setPickerOpen}>
      <Popover.Trigger asChild>{trigger}</Popover.Trigger>
      <Popover.Portal>
        <Popover.Content align="center" sideOffset={popoverGap} collisionPadding={popoverGap} aria-label="Select dates"
          className="z-50 max-h-(--radix-popover-content-available-height) overflow-auto rounded-xl border border-border bg-card p-5 text-foreground shadow-(--shadow-overlay)">
          <div className="mb-3 flex items-baseline justify-between gap-4 px-1">
            <h2 className="font-semibold">Select dates</h2>
            <p className="text-xs text-muted-foreground">Pick one day or a range.</p>
          </div>
          {calendar}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
