"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { Honeypot, SubmitError, TextArea, TextField } from "@/components/forms/fields";
import { L } from "@/components/ui/L";
import { buttonClass } from "@/components/ui/primitives";
import { ArrowIcon } from "@/components/ui/icons";
import { useLocale } from "@/components/layout/LocaleProvider";
import { submitLead } from "@/lib/lead";
import { isPlausiblePhone, isValidEmailShape } from "@/lib/contact-validation";
import { CLINIC } from "@/lib/site";
import type { BrainmapPage } from "@/content/brainmap/types";

type Errors = Partial<Record<"forWhom" | "name" | "age" | "phone" | "email" | "consent", string>>;

/**
 * /brainmap booking form (client's HTML, Dec 2026): who it's for, name, age
 * of the person assessed, phone, email, what they want to find out
 * (optional), a note (optional), consent. No price and no price checkbox
 * (prices only on "Servicii & Prețuri"). GHL: group `brainmap`, form
 * `brainmap-general`; the old keys stay (`sursa`, `lp`, `concern`, `varsta`,
 * `lp_situatie`) next to the new `pentru_cine` and `mesaj`.
 */
export function BrainmapGeneralForm({ copy }: { copy: BrainmapPage["form"] }) {
  const { locale, dict } = useLocale();
  const [forWhom, setForWhom] = useState("");
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "error" | "done">("idle");
  const doneRef = useRef<HTMLDivElement>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fe: Errors = {};
    if (!forWhom) fe.forWhom = copy.errForWhom;
    if (name.trim().length < 2) fe.name = copy.errName;
    const n = Number(age);
    if (!age.trim() || !Number.isFinite(n) || n < 4 || n > 120) fe.age = copy.errAge;
    if (!phone.trim()) fe.phone = dict.form.required;
    else if (!isPlausiblePhone(phone, locale)) fe.phone = dict.form.invalidPhone;
    if (!email.trim()) fe.email = dict.form.required;
    else if (!isValidEmailShape(email)) fe.email = dict.form.invalidEmailGeneric;
    if (!consent) fe.consent = copy.errConsent;
    setErrors(fe);
    const first = Object.keys(fe)[0];
    if (first) {
      const el = document.getElementById(`bm-${first}`);
      el?.scrollIntoView({ block: "center", behavior: "smooth" });
      el?.focus({ preventScroll: true });
      return;
    }

    setStatus("submitting");
    const ok = await submitLead({
      group: "brainmap",
      form: "brainmap-general",
      locale,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      consent: true,
      website,
      fields: {
        sursa: "brainmap-general",
        lp: "general",
        concern: "brainmap-general",
        pentru_cine: forWhom,
        varsta: age.trim(),
        ...(interest ? { lp_situatie: interest } : {}),
        ...(message.trim() ? { mesaj: message.trim() } : {}),
      },
    });
    if (!ok) {
      setStatus("error");
      return;
    }
    setStatus("done");
    requestAnimationFrame(() => {
      doneRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
      doneRef.current?.focus({ preventScroll: true });
    });
  }

  if (status === "done") {
    return (
      <div
        ref={doneRef}
        tabIndex={-1}
        role="status"
        className="rounded-[var(--radius-media)] border border-line bg-surface p-8 text-center text-ink shadow-[var(--shadow-float)] focus:outline-none sm:p-14"
      >
        <span aria-hidden="true" className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent text-2xl text-on-accent">
          ✓
        </span>
        <h3 className="text-3xl sm:text-4xl">{copy.successTitle}</h3>
        <p className="mx-auto mt-4 max-w-md text-lg text-ink-soft">{copy.successText}</p>
        <p className="mt-6 text-lg">
          <a href={CLINIC.phoneHref} className="font-semibold whitespace-nowrap text-ink underline underline-offset-4">
            {CLINIC.phone}
          </a>
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative space-y-7 rounded-[var(--radius-media)] border border-line bg-surface p-6 text-ink shadow-[var(--shadow-float)] sm:p-10"
    >
      <Honeypot value={website} onChange={setWebsite} />

      <Options
        id="bm-forWhom"
        label={copy.forWhomLabel}
        options={copy.forWhom}
        value={forWhom}
        onChange={(v) => {
          setForWhom(v);
          setErrors((x) => ({ ...x, forWhom: undefined }));
        }}
        error={errors.forWhom}
      />

      <div className="grid gap-6 sm:grid-cols-[1fr_13rem]">
        <TextField id="bm-name" label={copy.nameLabel} autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} error={errors.name} />
        <TextField
          id="bm-age"
          label={copy.ageLabel}
          type="number"
          inputMode="numeric"
          min={4}
          max={120}
          required
          value={age}
          onChange={(e) => setAge(e.target.value)}
          error={errors.age}
        />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField
          id="bm-phone"
          type="tel"
          inputMode="tel"
          label={copy.phoneLabel}
          placeholder={dict.form.phonePlaceholder}
          autoComplete="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          error={errors.phone}
        />
        <TextField
          id="bm-email"
          type="email"
          inputMode="email"
          label={copy.emailLabel}
          placeholder={dict.form.emailPlaceholder}
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        />
      </div>

      <Options
        id="bm-interest"
        label={
          <>
            {copy.interestLabel} <span className="font-normal text-ink-soft">{copy.optional}</span>
          </>
        }
        options={copy.interest}
        value={interest}
        onChange={(v) => setInterest(v === interest ? "" : v)}
      />

      <TextArea
        id="bm-message"
        label={
          <>
            {copy.messageLabel} <span className="font-normal text-ink-soft">{copy.optional}</span>
          </>
        }
        rows={3}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <p className="rounded-[var(--radius)] bg-bg-alt px-5 py-4 text-base text-ink-soft">{copy.note}</p>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-[0.95rem] leading-snug text-ink-soft">
          <input
            id="bm-consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              setErrors((x) => ({ ...x, consent: undefined }));
            }}
            className="mt-0.5 h-6 w-6 flex-none accent-[var(--accent)]"
            aria-invalid={errors.consent ? true : undefined}
          />
          <span>
            {copy.consentBefore}
            <L href="/politica-de-confidentialitate" target="_blank" className="font-semibold text-ink underline underline-offset-2">
              {copy.consentLink}
            </L>
            .
          </span>
        </label>
        {errors.consent && (
          <p className="mt-2 text-sm font-medium text-danger" role="alert">
            {errors.consent}
          </p>
        )}
      </div>

      <SubmitError show={status === "error"} />

      <div>
        <button type="submit" disabled={status === "submitting"} className={buttonClass("cta", "lg", "btn-shine group w-full")}>
          {status === "submitting" ? copy.submitting : copy.submit.replace(/\s*→\s*$/, "")}
          {status !== "submitting" && <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />}
        </button>
        <p className="mt-4 text-center text-base text-ink-soft">{copy.foot}</p>
      </div>
    </form>
  );
}

/** Pill answers (one choice), big enough to tap. */
function Options({
  id,
  label,
  options,
  value,
  onChange,
  error,
}: {
  id: string;
  label: ReactNode;
  options: string[];
  value: string;
  onChange: (v: string) => void;
  error?: string;
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-base font-semibold">{label}</legend>
      <div className="flex flex-wrap gap-2.5" id={id} tabIndex={-1}>
        {options.map((o) => {
          const on = value === o;
          return (
            <label
              key={o}
              className={`press flex min-h-12 cursor-pointer items-center rounded-full border px-5 py-2 text-[1rem] leading-snug transition has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent ${
                on ? "border-primary bg-primary font-semibold text-on-primary" : "border-line bg-bg text-ink hover:border-primary/60"
              }`}
            >
              <input type="radio" name={id} value={o} checked={on} onChange={() => onChange(o)} onClick={() => on && onChange(o)} className="sr-only" />
              {o}
            </label>
          );
        })}
      </div>
      {error && (
        <p className="mt-2 text-sm font-medium text-danger" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
}
