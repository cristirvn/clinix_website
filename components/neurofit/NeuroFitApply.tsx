"use client";

import { createContext, useCallback, useContext, useEffect, useId, useRef, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import { ConsentCheckbox, Honeypot, SubmitError, TextArea, TextField } from "@/components/forms/fields";
import { buttonClass } from "@/components/ui/primitives";
import { ArrowIcon } from "@/components/ui/icons";
import { useLocale } from "@/components/layout/LocaleProvider";
import { submitLead } from "@/lib/lead";
import { isPlausiblePhone, isValidEmailShape } from "@/lib/contact-validation";
import type { ChoiceQuestion, NeuroFitApplyCopy, PlanId } from "@/content/neurofit/types";

/**
 * NeuroFit application (client brief, Dec 2026): every "Aplică" button on the
 * page opens this 3-step form in a dialog — full screen on a phone, a calm
 * centred card on a computer. A plan card's button preselects its pace
 * (question 6; still changeable). `/neurofit#aplica` opens it too (ads).
 *
 * Every answer goes to GoHighLevel as its own field (the "Altceva" text
 * included), plus the ad tags (UTM) that `submitLead` adds.
 */

type Open = (plan?: PlanId) => void;
const ApplyContext = createContext<Open | null>(null);

export const APPLY_HASH = "aplica";

export function useApply(): Open {
  const ctx = useContext(ApplyContext);
  if (!ctx) throw new Error("useApply() must be used under <NeuroFitApplyProvider>");
  return ctx;
}

/** An "Aplică" button anywhere on the page. */
export function ApplyButton({ plan, className, children }: { plan?: PlanId; className: string; children: ReactNode }) {
  const open = useApply();
  return (
    <button type="button" onClick={() => open(plan)} className={className} aria-haspopup="dialog">
      {children}
    </button>
  );
}

// ── State ──────────────────────────────────────────────────────────────────

interface Answers {
  change: number[];
  changeOther: string;
  duration: number | null;
  tried: number | null;
  triedOther: string;
  occupation: number | null;
  occupationOther: string;
  age: number | null;
  rhythm: number | null;
  start: number | null;
  travel: number | null;
  treatment: number | null;
  name: string;
  phone: string;
  email: string;
  callTime: number | null;
  reason: string;
  consent: boolean;
  website: string;
}

const EMPTY: Answers = {
  change: [],
  changeOther: "",
  duration: null,
  tried: null,
  triedOther: "",
  occupation: null,
  occupationOther: "",
  age: null,
  rhythm: null,
  start: null,
  travel: null,
  treatment: null,
  name: "",
  phone: "",
  email: "",
  callTime: null,
  reason: "",
  consent: false,
  website: "",
};

type ErrorKey = keyof Answers;
type Errors = Partial<Record<ErrorKey, string>>;

// ── Provider + dialog ──────────────────────────────────────────────────────

export function NeuroFitApplyProvider({ copy, children }: { copy: NeuroFitApplyCopy; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [plan, setPlan] = useState<PlanId | null>(null);
  const [answers, setAnswers] = useState<Answers>(EMPTY);
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  const open = useCallback<Open>(
    (p) => {
      // After a sent application, a new opening starts a fresh form.
      if (status === "done") {
        setAnswers(EMPTY);
        setStep(0);
        setStatus("idle");
      }
      setPlan(p ?? null);
      if (p) setAnswers((a) => ({ ...a, rhythm: copy.planOption[p] }));
      setIsOpen(true);
    },
    [copy.planOption, status],
  );

  const close = useCallback(() => setIsOpen(false), []);

  // Open / close the native dialog (focus trap, Esc, top layer) and lock the page behind it.
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (isOpen && !d.open) d.showModal();
    if (!isOpen && d.open) d.close();
    document.documentElement.classList.toggle("nf-locked", isOpen);
    return () => document.documentElement.classList.remove("nf-locked");
  }, [isOpen]);

  // `/neurofit#aplica` (ads, the sticky bar on a phone) opens the form.
  useEffect(() => {
    const check = () => {
      if (window.location.hash === `#${APPLY_HASH}`) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
        open();
      }
    };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, [open]);

  return (
    <ApplyContext.Provider value={open}>
      {children}
      <dialog
        ref={ref}
        aria-labelledby="nf-apply-title"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="nf-apply m-0 h-[100dvh] max-h-none w-full max-w-none bg-transparent p-0 text-ink backdrop:bg-dark/75 backdrop:backdrop-blur-[3px] sm:m-auto sm:h-fit sm:w-[min(100%-3rem,46rem)]"
      >
        {isOpen && (
          <ApplyForm
            copy={copy}
            plan={plan}
            answers={answers}
            setAnswers={setAnswers}
            step={step}
            setStep={setStep}
            status={status}
            setStatus={setStatus}
            onClose={close}
          />
        )}
      </dialog>
    </ApplyContext.Provider>
  );
}

// ── The form ───────────────────────────────────────────────────────────────

function ApplyForm({
  copy,
  plan,
  answers: a,
  setAnswers,
  step,
  setStep,
  status,
  setStatus,
  onClose,
}: {
  copy: NeuroFitApplyCopy;
  plan: PlanId | null;
  answers: Answers;
  setAnswers: Dispatch<SetStateAction<Answers>>;
  step: number;
  setStep: (n: number) => void;
  status: "idle" | "sending" | "done" | "error";
  setStatus: (s: "idle" | "sending" | "done" | "error") => void;
  onClose: () => void;
}) {
  const { locale, dict } = useLocale();
  const [errors, setErrors] = useState<Errors>({});
  const body = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const total = copy.steps.length;

  const set = <K extends keyof Answers>(k: K, v: Answers[K]) => {
    setAnswers((prev) => ({ ...prev, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  // New step: back to its top, focus its title (screen readers hear where they are).
  useEffect(() => {
    body.current?.scrollTo({ top: 0 });
    heading.current?.focus({ preventScroll: true });
  }, [step, status]);

  const other = (q: ChoiceQuestion, picked: number | null | number[], text: string) => {
    const on = Array.isArray(picked) ? picked.includes(q.otherIndex ?? -1) : picked === q.otherIndex;
    return on && !text.trim();
  };

  function validate(s: number): Errors {
    const e: Errors = {};
    if (s === 0) {
      if (!a.change.length) e.change = copy.chooseAtLeastOne;
      else if (other(copy.change, a.change, a.changeOther)) e.changeOther = copy.writeOther;
      if (a.duration === null) e.duration = copy.chooseOne;
      if (a.tried === null) e.tried = copy.chooseOne;
      else if (other(copy.tried, a.tried, a.triedOther)) e.triedOther = copy.writeOther;
      if (a.occupation === null) e.occupation = copy.chooseOne;
      else if (other(copy.occupation, a.occupation, a.occupationOther)) e.occupationOther = copy.writeOther;
      if (a.age === null) e.age = copy.chooseOne;
    }
    if (s === 1) {
      if (a.rhythm === null) e.rhythm = copy.chooseOne;
      if (a.start === null) e.start = copy.chooseOne;
      if (a.travel === null) e.travel = copy.chooseOne;
      if (a.treatment === null) e.treatment = copy.chooseOne;
    }
    if (s === 2) {
      if (!a.name.trim()) e.name = dict.form.required;
      else if (a.name.trim().length < 3) e.name = dict.form.invalidName;
      if (!a.phone.trim()) e.phone = dict.form.required;
      else if (!isPlausiblePhone(a.phone, locale)) e.phone = dict.form.invalidPhone;
      if (!a.email.trim()) e.email = dict.form.required;
      else if (!isValidEmailShape(a.email)) e.email = dict.form.invalidEmailGeneric;
      if (a.callTime === null) e.callTime = copy.chooseOne;
      if (!a.consent) e.consent = dict.form.consentRequired;
    }
    return e;
  }

  /** Shows the errors and brings the first one into view. */
  function block(e: Errors): boolean {
    setErrors(e);
    const first = Object.keys(e)[0];
    if (!first) return false;
    requestAnimationFrame(() => {
      const el = body.current?.querySelector<HTMLElement>(`[data-q="${first}"]`);
      // Bring the error line itself into view (long answer lists put it far below the question).
      const msg = el?.querySelector<HTMLElement>('[role="alert"]') ?? el;
      msg?.scrollIntoView({ block: "center", behavior: "smooth" });
      el?.querySelector<HTMLElement>("input, textarea")?.focus({ preventScroll: true });
    });
    return true;
  }

  const pick = (q: ChoiceQuestion, i: number | null) => (i === null ? "" : q.options[i]);
  const otherText = (q: ChoiceQuestion, i: number | null, text: string) => (i !== null && i === q.otherIndex ? text.trim() : "");

  async function submit() {
    if (block(validate(2))) return;
    setStatus("sending");
    const changeOn = a.change.includes(copy.change.otherIndex ?? -1);
    const ok = await submitLead({
      group: "neurofit",
      form: "neurofit",
      locale,
      name: a.name.trim(),
      phone: a.phone.trim(),
      email: a.email.trim(),
      fields: {
        sursa: "neurofit",
        schimbare: a.change
          .slice()
          .sort((x, y) => x - y)
          .map((i) => copy.change.options[i])
          .join("; "),
        schimbare_altceva: changeOn ? a.changeOther.trim() : "",
        durata: pick(copy.duration, a.duration),
        incercat: pick(copy.tried, a.tried),
        incercat_altceva: otherText(copy.tried, a.tried, a.triedOther),
        ocupatie: pick(copy.occupation, a.occupation),
        ocupatie_altceva: otherText(copy.occupation, a.occupation, a.occupationOther),
        varsta: pick(copy.age, a.age),
        ritm: pick(copy.rhythm, a.rhythm),
        plan_ales_pe_pagina: plan ? `${plan} credite` : "",
        cand_incepe: pick(copy.start, a.start),
        poate_veni_saptamanal: pick(copy.travel, a.travel),
        tratament_actual: pick(copy.treatment, a.treatment),
        interval_apel: pick(copy.callTime, a.callTime),
        motiv: a.reason.trim(),
      },
      consent: true,
      website: a.website,
    });
    setStatus(ok ? "done" : "error");
  }

  const done = status === "done";

  return (
    <div className="animate-menu-in flex h-full flex-col overflow-hidden bg-bg sm:max-h-[calc(100dvh-3rem)] sm:rounded-[var(--radius-panel)] sm:ring-1 sm:ring-accent/30">
      {/* Head: title, close, progress */}
      <div className="flex-none border-b border-line px-5 pb-4 pt-[calc(1rem+env(safe-area-inset-top))] sm:px-9 sm:pb-5 sm:pt-7">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p id="nf-apply-title" className="font-display text-[1.35rem] font-semibold leading-tight sm:text-[1.6rem]">
              {copy.title}
            </p>
            {!done && <p className="mt-1 text-[0.95rem] text-ink-soft sm:text-base">{copy.subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="press -mr-1 flex h-11 w-11 flex-none items-center justify-center rounded-full border border-line transition hover:border-ink/40"
          >
            <svg width="13" height="13" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M1.5 1.5l11 11M12.5 1.5l-11 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        {!done && (
          <div className="mt-4">
            <div className="flex items-center justify-between gap-3 text-[0.9rem]">
              <span className="font-semibold text-accent">{copy.progress.replace("{n}", String(step + 1)).replace("{total}", String(total))}</span>
              <span className="text-ink-soft">{copy.steps[step]}</span>
            </div>
            <div
              className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-line"
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={total}
              aria-valuenow={step + 1}
              aria-label={copy.progress.replace("{n}", String(step + 1)).replace("{total}", String(total))}
            >
              <div className="h-full rounded-full bg-accent transition-[width] duration-500 ease-[var(--ease-out)]" style={{ width: `${((step + 1) / total) * 100}%` }} />
            </div>
          </div>
        )}
      </div>

      {/* Body */}
      <div ref={body} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-7 sm:px-9 sm:py-9">
        {done ? (
          <div role="status" aria-live="polite" className="flex min-h-full flex-col items-center justify-center py-8 text-center">
            <span aria-hidden="true" className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-2xl font-bold text-on-accent">
              ✓
            </span>
            <h2 ref={heading} tabIndex={-1} className="mt-7 max-w-md text-[1.9rem] leading-tight focus:outline-none sm:text-[2.3rem]">
              {copy.successTitle}
            </h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-soft">{copy.successText}</p>
            <button type="button" onClick={onClose} className={buttonClass("cta", "lg", "mt-9")}>
              {copy.successClose}
            </button>
          </div>
        ) : (
          <div key={step} className="nf-step-in space-y-10">
            <h2 ref={heading} tabIndex={-1} className="sr-only">
              {copy.steps[step]}
            </h2>

            {step === 0 && (
              <>
                <Choices
                  name="change"
                  q={copy.change}
                  hint={copy.change.hint}
                  multi
                  value={a.change}
                  onChange={(v) => set("change", v as number[])}
                  error={errors.change}
                  other={a.changeOther}
                  onOther={(v) => set("changeOther", v)}
                  otherError={errors.changeOther}
                  otherPlaceholder={copy.otherPlaceholder}
                  cols
                />
                <Choices name="duration" q={copy.duration} value={a.duration} onChange={(v) => set("duration", v as number)} error={errors.duration} />
                <Choices
                  name="tried"
                  q={copy.tried}
                  value={a.tried}
                  onChange={(v) => set("tried", v as number)}
                  error={errors.tried}
                  other={a.triedOther}
                  onOther={(v) => set("triedOther", v)}
                  otherError={errors.triedOther}
                  otherPlaceholder={copy.otherPlaceholder}
                />
                <Choices
                  name="occupation"
                  q={copy.occupation}
                  value={a.occupation}
                  onChange={(v) => set("occupation", v as number)}
                  error={errors.occupation}
                  other={a.occupationOther}
                  onOther={(v) => set("occupationOther", v)}
                  otherError={errors.occupationOther}
                  otherPlaceholder={copy.otherPlaceholder}
                />
                <Choices name="age" q={copy.age} value={a.age} onChange={(v) => set("age", v as number)} error={errors.age} cols />
              </>
            )}

            {step === 1 && (
              <>
                <Choices name="rhythm" q={copy.rhythm} value={a.rhythm} onChange={(v) => set("rhythm", v as number)} error={errors.rhythm} />
                <Choices name="start" q={copy.start} value={a.start} onChange={(v) => set("start", v as number)} error={errors.start} />
                <Choices name="travel" q={copy.travel} value={a.travel} onChange={(v) => set("travel", v as number)} error={errors.travel} cols />
                <Choices name="treatment" q={copy.treatment} value={a.treatment} onChange={(v) => set("treatment", v as number)} error={errors.treatment} />
              </>
            )}

            {step === 2 && (
              <>
                <fieldset className="space-y-5">
                  <legend className="mb-4 text-[1.2rem] font-semibold leading-snug sm:text-[1.3rem]">{copy.contactTitle}</legend>
                  <div data-q="name">
                    <TextField
                      id="nf-name"
                      label={dict.form.name}
                      placeholder={dict.form.namePlaceholder}
                      autoComplete="name"
                      value={a.name}
                      onChange={(e) => set("name", e.target.value)}
                      error={errors.name}
                      required
                    />
                  </div>
                  <div data-q="phone">
                    <TextField
                      id="nf-phone"
                      type="tel"
                      inputMode="tel"
                      label={dict.form.phone}
                      placeholder={dict.form.phonePlaceholder}
                      autoComplete="tel"
                      value={a.phone}
                      onChange={(e) => set("phone", e.target.value)}
                      error={errors.phone}
                      required
                    />
                  </div>
                  <div data-q="email">
                    <TextField
                      id="nf-email"
                      type="email"
                      inputMode="email"
                      label={dict.form.email}
                      placeholder={dict.form.emailPlaceholder}
                      autoComplete="email"
                      value={a.email}
                      onChange={(e) => set("email", e.target.value)}
                      error={errors.email}
                      required
                    />
                  </div>
                </fieldset>
                <Choices name="callTime" q={copy.callTime} value={a.callTime} onChange={(v) => set("callTime", v as number)} error={errors.callTime} cols3 />
                <div data-q="reason">
                  <TextArea
                    id="nf-reason"
                    label={
                      <>
                        {copy.reason.label} <span className="font-normal text-ink-soft">{copy.optional}</span>
                      </>
                    }
                    placeholder={copy.reason.placeholder}
                    rows={3}
                    value={a.reason}
                    onChange={(e) => set("reason", e.target.value)}
                  />
                </div>
                <div data-q="consent">
                  <ConsentCheckbox checked={a.consent} onChange={(v) => set("consent", v)} error={errors.consent} />
                </div>
                <Honeypot value={a.website} onChange={(v) => set("website", v)} />
                <SubmitError show={status === "error"} />
              </>
            )}
          </div>
        )}
      </div>

      {/* Foot: Înapoi | Continuă / Trimite — always within thumb reach */}
      {!done && (
        <div className="flex flex-none items-center gap-3 border-t border-line bg-bg px-5 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-4 sm:px-9 sm:pb-6 sm:pt-5">
          {step > 0 && (
            <button
              type="button"
              onClick={() => {
                setErrors({});
                setStep(step - 1);
              }}
              className={buttonClass("outline", "lg", "!px-6")}
            >
              {copy.back}
            </button>
          )}
          {step < total - 1 ? (
            <button
              type="button"
              onClick={() => {
                if (block(validate(step))) return;
                setStep(step + 1);
              }}
              className={buttonClass("cta", "lg", "group flex-1 sm:ml-auto sm:flex-none sm:!px-10")}
            >
              {copy.next}
              <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          ) : (
            <button
              type="button"
              onClick={submit}
              disabled={status === "sending"}
              className={buttonClass("cta", "lg", "flex-1 sm:ml-auto sm:flex-none sm:!px-10")}
            >
              {status === "sending" ? dict.form.sending : copy.submit}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * One question as big tappable answers (radio, or checkboxes with `multi`).
 * The "Altceva" answer opens a short text field right under the list.
 */
function Choices({
  name,
  q,
  hint,
  multi = false,
  value,
  onChange,
  error,
  other,
  onOther,
  otherError,
  otherPlaceholder,
  cols = false,
  cols3 = false,
}: {
  name: string;
  q: ChoiceQuestion;
  hint?: string;
  multi?: boolean;
  value: number | null | number[];
  onChange: (v: number | number[]) => void;
  error?: string;
  other?: string;
  onOther?: (v: string) => void;
  otherError?: string;
  otherPlaceholder?: string;
  /** Two columns from the tablet up (short answers). */
  cols?: boolean;
  /** Three columns from the tablet up (very short answers). */
  cols3?: boolean;
}) {
  const id = useId();
  const otherRef = useRef<HTMLInputElement>(null);
  const isOn = (i: number) => (Array.isArray(value) ? value.includes(i) : value === i);
  const otherOn = q.otherIndex !== undefined && isOn(q.otherIndex);

  const toggle = (i: number) => {
    if (multi) {
      const list = Array.isArray(value) ? value : [];
      onChange(list.includes(i) ? list.filter((x) => x !== i) : [...list, i]);
    } else {
      onChange(i);
    }
    if (i === q.otherIndex && !isOn(i)) requestAnimationFrame(() => otherRef.current?.focus());
  };

  return (
    <fieldset data-q={name} aria-describedby={error ? `${id}-err` : undefined}>
      <legend className="text-[1.2rem] font-semibold leading-snug sm:text-[1.3rem]">{q.label}</legend>
      {hint && <p className="mt-1 text-[0.95rem] text-ink-soft">{hint}</p>}
      <div className={`mt-4 grid gap-2.5 ${cols3 ? "grid-cols-3" : cols ? "sm:grid-cols-2" : ""}`}>
        {q.options.map((o, i) => {
          const on = isOn(i);
          return (
            <label
              key={o}
              className={`press flex min-h-14 cursor-pointer items-center gap-3.5 rounded-[var(--radius)] border px-4 py-3 text-[1.02rem] leading-snug transition-[background-color,border-color,box-shadow] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent ${
                cols3 ? "justify-center text-center !px-2" : ""
              } ${on ? "border-accent bg-accent/10 shadow-[inset_0_0_0_1px_var(--accent)]" : "border-line bg-surface hover:border-accent/50"}`}
            >
              <input
                type={multi ? "checkbox" : "radio"}
                name={`${id}-${name}`}
                checked={on}
                onChange={() => toggle(i)}
                className="sr-only"
              />
              {!cols3 && (
                <span
                  aria-hidden="true"
                  className={`flex h-6 w-6 flex-none items-center justify-center border-2 transition ${multi ? "rounded-md" : "rounded-full"} ${
                    on ? "border-accent bg-accent text-on-accent" : "border-ink/25"
                  }`}
                >
                  {on && (
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M2.2 6.4 4.8 9 9.8 3.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </span>
              )}
              <span className={on ? "font-semibold" : ""}>{o}</span>
            </label>
          );
        })}
      </div>
      {otherOn && onOther && (
        <div data-q={`${name}Other`} className="mt-3">
          <input
            ref={otherRef}
            type="text"
            value={other ?? ""}
            onChange={(e) => onOther(e.target.value)}
            placeholder={otherPlaceholder}
            maxLength={300}
            aria-label={`${q.label} — ${q.options[q.otherIndex!]}`}
            aria-invalid={otherError ? true : undefined}
            className="block min-h-14 w-full rounded-[var(--radius)] border border-line bg-surface px-4 py-3 text-[1.02rem] text-ink placeholder:text-ink-soft/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
          />
          {otherError && (
            <p className="mt-2 text-[0.95rem] font-medium text-danger" role="alert">
              {otherError}
            </p>
          )}
        </div>
      )}
      {error && (
        <p id={`${id}-err`} className="mt-2.5 text-[0.95rem] font-medium text-danger" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
}
