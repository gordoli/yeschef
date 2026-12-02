"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { readField } from "@/features/shared/format";
import { Feedback, Field, useDemoAction } from "@/features/shared/workspace";
import { postShift } from "./data";

export function ShiftForm({ cookId }: { cookId?: string }) {
  const { run, pending, message } = useDemoAction();

  return (
    <form className="grid gap-4" onSubmit={(event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const fields = new FormData(form);
      run(() => postShift({
        title: readField(fields, "title"),
        date: readField(fields, "date"),
        start: readField(fields, "start"),
        end: readField(fields, "end"),
        payCents: Math.round(Number(readField(fields, "pay")) * 100),
        details: readField(fields, "details"),
      }, cookId), cookId ? "Booking offer sent." : "Shift posted.", () => form.reset());
    }}>
      <Field label="Shift title"><Input name="title" placeholder="Dinner service" required maxLength={80} className="min-h-11" /></Field>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Shift date"><Input type="date" name="date" required className="min-h-11" /></Field>
        <Field label="Total pay ($)"><Input type="number" inputMode="decimal" name="pay" min="0.01" step="0.01" required className="min-h-11" /></Field>
        <Field label="Start time"><Input type="time" name="start" required className="min-h-11" /></Field>
        <Field label="End time"><Input type="time" name="end" required className="min-h-11" /></Field>
      </div>
      <Field label="What does the shift involve?">
        <textarea name="details" className="demo-control" rows={3} placeholder="Station, prep, service, and anything to bring" maxLength={600} required />
      </Field>
      <Button type="submit" className="min-h-11 justify-self-start" disabled={pending}>{cookId ? "Send booking offer" : "Post shift"}</Button>
      <Feedback message={message} />
    </form>
  );
}
