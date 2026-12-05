"use client";

import { useRef, useState, type FormEvent } from "react";
import { ConsentCheckbox, Honeypot, SelectField, SubmitError, TextArea, TextField } from "@/components/forms/fields";
import { buttonClass } from "@/components/ui/primitives";
import { useLocale } from "@/components/layout/LocaleProvider";
import { showDone, submitLead } from "@/lib/lead";
import { isPlausiblePhone, isValidEmailShape } from "@/lib/contact-validation";
import type { CareersContent } from "@/content/careers/types";

type Errors = Partial<Record<"name" | "phone" | "email" | "consent", string>>;

/**
 * Job application → GHL (group `contact`, form `cariere` → tag `cariere`).
 * Fields: `rol` (role id or free text), `mesaj`. The CV goes by email
 * (links in the message are filtered as spam by /api/lead).
 */
export function CareersForm({
  copy,
  roles,
  email: clinicEmail,
}: {
  copy: CareersContent["form"];
  roles: CareersContent["roles"]["items"];
  email: string;
}) {
  const { locale, dict } = useLocale();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const doneRef = useRef<HTMLDivElement>(null);

  function validate(): Errors {
    const e: Errors = {};
    if (!name.trim()) e.name = dict.form.required;
    else if (name.trim().length < 3) e.name = dict.form.invalidName;
    if (!phone.trim()) e.phone = dict.form.required;
    else if (!isPlausiblePhone(phone, locale)) e.phone = dict.form.invalidPhone;
    if (email.trim() && !isValidEmailShape(email)) e.email = dict.form.invalidEmailGeneric;
    if (!consent) e.consent = dict.form.consentRequired;
    return e;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    setStatus("sending");
    const ok = await submitLead({
      group: "contact",
      form: "cariere",
      locale,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      fields: { rol: role.trim() || copy.roleOpen, mesaj: message.trim() },
      consent: true,
      website,
    });
    setStatus(ok ? "done" : "error");
    // The confirmation is shorter than the form: bring it into view (and focus
    // it for screen readers) instead of leaving the visitor at the footer.
    if (ok) requestAnimationFrame(() => showDone(doneRef.current));
  }

  if (status === "done") {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" aria-live="polite" className="py-6 text-center focus:outline-none">
        <span
          aria-hidden="true"
          className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent text-2xl font-bold text-on-accent"
        >
          ✓
        </span>
        <h2 className="mt-6 text-3xl">{copy.successTitle}</h2>
        <p className="mt-3 text-lg text-ink-soft">{copy.successText}</p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="relative space-y-6">
      <div>
        <h2 className="text-[1.9rem] sm:text-4xl">{copy.title}</h2>
        <p className="mt-3 text-ink-soft">{copy.text}</p>
      </div>
      <TextField
        id="careers-name"
        label={dict.form.name}
        placeholder={dict.form.namePlaceholder}
        autoComplete="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        error={errors.name}
        required
      />
      <TextField
        id="careers-phone"
        type="tel"
        inputMode="tel"
        label={dict.form.phone}
        placeholder={dict.form.phonePlaceholder}
        autoComplete="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        error={errors.phone}
        required
      />
      <TextField
        id="careers-email"
        type="email"
        inputMode="email"
        label={copy.emailLabel}
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={errors.email}
      />
      {roles.length > 0 ? (
        <SelectField
          id="careers-role"
          label={copy.roleLabel}
          options={[{ value: "", label: copy.roleOpen }, ...roles.map((r) => ({ value: r.id, label: r.title }))]}
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />
      ) : (
        <TextField
          id="careers-role"
          label={copy.roleLabel}
          placeholder={copy.rolePlaceholder}
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />
      )}
      <TextArea
        id="careers-message"
        label={copy.messageLabel}
        placeholder={copy.messagePlaceholder}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <p className="text-ink-soft">
        {copy.cvNote}{" "}
        <a href={`mailto:${clinicEmail}`} className="font-semibold text-accent underline underline-offset-4">
          {clinicEmail}
        </a>
        .
      </p>
      <ConsentCheckbox checked={consent} onChange={setConsent} error={errors.consent} />
      <Honeypot value={website} onChange={setWebsite} />
      <SubmitError show={status === "error"} />
      <button type="submit" disabled={status === "sending"} className={buttonClass("cta", "lg", "w-full")}>
        {status === "sending" ? dict.form.sending : copy.submit}
      </button>
      <p className="text-center text-sm text-ink-soft">{dict.form.privacyNote}</p>
    </form>
  );
}
