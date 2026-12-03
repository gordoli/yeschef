"use client";

import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { displayDate, isDate, isTime, money, readField, timeRange } from "@/features/shared/format";
import { Feedback, Field, useDemoAction } from "@/features/shared/workspace";
import { postShift } from "./data";

const steps = ["Details", "Schedule", "Pay & review"] as const;

const emptyDraft = { title: "", details: "", date: "", start: "", end: "", pay: "" };

export function ShiftForm({ cookId }: { cookId?: string }) {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState(emptyDraft);
  const [error, setError] = useState<string>();
  const [complete, setComplete] = useState(false);
  const { run, pending, message } = useDemoAction();
  const heading = useRef<HTMLHeadingElement>(null);
  const previousStep = useRef(step);
  const confirmation = cookId ? "Booking offer sent." : "Shift posted.";

  useEffect(() => {
    if (previousStep.current !== step) heading.current?.focus();
    previousStep.current = step;
  }, [step]);

  function readDraft(form: HTMLFormElement) {
    const fields = new FormData(form);
    const next = { ...draft };
    for (const field of Object.keys(next) as (keyof typeof emptyDraft)[]) {
      if (fields.has(field)) next[field] = readField(fields, field);
    }
    return next;
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || complete) return;

    const next = readDraft(event.currentTarget);
    const { date, start, end, title, details } = next;
    setDraft(next);
    if (step === 0 && (!title || !details)) {
      setError("Enter a title and a short description.");
      return;
    }
    if (step === 1 && (!isDate(date) || !isTime(start) || !isTime(end) || start >= end)) {
      setError("Choose an end time after the start time on the same day.");
      return;
    }
    if (step < steps.length - 1) {
      setError(undefined);
      setStep(step + 1);
      return;
    }

    const payCents = Math.round(Number(next.pay) * 100);
    if (!Number.isSafeInteger(payCents) || payCents <= 0) {
      setError("Enter a positive amount for total shift pay.");
      return;
    }
    run(() => postShift({ title, date, start, end, payCents, details }, cookId), confirmation, () => setComplete(true));
  }

  if (complete) {
    return (
      <div className="shift-review motion-enter grid gap-3 rounded-xl p-5">
        <span className="grid size-10 place-items-center rounded-full bg-accent text-primary-hover"><Check aria-hidden="true" className="size-icon-lg" /></span>
        <h3 role="status" className="section-title">{confirmation}</h3>
        <p className="text-sm text-muted-foreground">{draft.title.trim()} · {displayDate(draft.date)}</p>
        <Button type="button" variant="outline" className="min-h-11 justify-self-start" onClick={() => {
          setDraft(emptyDraft);
          setStep(0);
          setComplete(false);
        }}>{cookId ? "Write another offer" : "Post another shift"}</Button>
      </div>
    );
  }

  return (
    <form className="grid gap-5" onSubmit={submit}>
      <div role="progressbar" aria-label="Shift form progress" aria-valuemin={0} aria-valuemax={steps.length}
        aria-valuenow={step + 1} aria-valuetext={`Step ${step + 1} of ${steps.length}: ${steps[step]}`}
        className="h-1 overflow-hidden rounded-full bg-border">
        <span className="shift-progress-fill block h-full rounded-full bg-primary" style={{ inlineSize: `${(step + 1) / steps.length * 100}%` }} />
      </div>
      <div key={step} className="motion-enter grid gap-4">
        <h3 ref={heading} tabIndex={-1} className="text-editorial-heading leading-tight font-semibold tracking-heading outline-none">
          {steps[step]}
        </h3>
        {step === 0 && (
          <>
            <Field label="Shift title">
              <Input name="title" defaultValue={draft.title}
                placeholder="Dinner service" required maxLength={80} className="shift-input min-h-11" />
            </Field>
            <Field label="What does the shift involve?">
              <textarea name="details" defaultValue={draft.details}
                className="demo-control shift-input resize-y" rows={2} placeholder="Station, prep, and anything to bring" maxLength={600} required />
            </Field>
          </>
        )}
        {step === 1 && (
          <>
            <Field label="Shift date">
              <Input type="date" name="date" defaultValue={draft.date} required className="shift-input min-h-11" />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Start time">
                <Input type="time" name="start" defaultValue={draft.start} required className="shift-input min-h-11" />
              </Field>
              <Field label="End time">
                <Input type="time" name="end" defaultValue={draft.end} required className="shift-input min-h-11" />
              </Field>
            </div>
            <p className="text-xs text-muted-foreground">Times are shown in Eastern time.</p>
          </>
        )}
        {step === 2 && (
          <>
            <Field label="Total pay ($)">
              <Input type="number" inputMode="decimal" name="pay" min="0.01" step="0.01" defaultValue={draft.pay}
                onInput={(event) => {
                  const pay = event.currentTarget.value;
                  setDraft((current) => ({ ...current, pay }));
                  setError(undefined);
                }} placeholder="180.00" required className="shift-input min-h-11" />
            </Field>
            <div className="grid gap-2 pt-1 text-sm wrap-break-word">
              <span className="font-semibold">{draft.title.trim()}</span>
              <span className="text-muted-foreground">{displayDate(draft.date)} · {timeRange(draft.start, draft.end)} ET</span>
              <p className="whitespace-pre-wrap text-muted-foreground">{draft.details.trim()}</p>
              {Number(draft.pay) > 0 && Number.isFinite(Number(draft.pay)) && <p className="font-semibold">{money(Math.round(Number(draft.pay) * 100))} total</p>}
            </div>
          </>
        )}
      </div>
      <Feedback message={error ? { text: error, error: true } : message?.error ? message : undefined} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        {step > 0 && (
          <Button type="button" variant="ghost" className="min-h-11" disabled={pending}
            onClick={(event) => {
              if (event.currentTarget.form) setDraft(readDraft(event.currentTarget.form));
              setError(undefined);
              setStep(step - 1);
            }}>
            <ArrowLeft aria-hidden="true" /> Back
          </Button>
        )}
        <Button type="submit" className="ml-auto min-h-11" disabled={pending}>
          {step < 2 ? <>Continue <ArrowRight aria-hidden="true" /></> : cookId ? "Send booking offer" : "Post shift"}
        </Button>
      </div>
    </form>
  );
}
