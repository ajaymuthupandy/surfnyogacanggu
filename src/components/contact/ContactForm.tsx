"use client";

import { useRef, useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { packageOptions, validateContact, type ContactInput, type FieldErrors } from "@/lib/contact";
import { site } from "@/content/site";

type Status =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "sent" }
  | { state: "unavailable"; mailto: string }
  | { state: "error"; mailto: string };

const empty: ContactInput = { name: "", email: "", phone: "", package: "", dates: "", message: "", website: "" };

const fieldOrder: (keyof ContactInput)[] = ["name", "email", "phone", "package", "dates", "message"];

function mailtoFor(v: ContactInput) {
  const subject = `Enquiry from ${v.name || "the website"}`;
  const body = [`Name: ${v.name}`, `Phone: ${v.phone}`, `Package: ${v.package}`, `Dates: ${v.dates}`, "", v.message].join("\n");
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function ContactForm({ initialPackage = "" }: { initialPackage?: string }) {
  const [values, setValues] = useState<ContactInput>({ ...empty, package: initialPackage });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactInput, boolean>>>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const summaryRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const set = (k: keyof ContactInput) => (e: { target: { value: string } }) => {
    const next = { ...values, [k]: e.target.value };
    setValues(next);
    if (touched[k]) setErrors((prev) => ({ ...prev, [k]: validateContact(next)[k] }));
  };
  const blur = (k: keyof ContactInput) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors((prev) => ({ ...prev, [k]: validateContact(values)[k] }));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    setTouched(Object.fromEntries(fieldOrder.map((k) => [k, true])));
    if (Object.keys(found).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; errors?: FieldErrors };
      if (res.ok && data.ok) {
        setStatus({ state: "sent" });
        setValues({ ...empty });
        setTouched({});
      } else if (data.error === "validation" && data.errors) {
        setErrors(data.errors);
        setStatus({ state: "idle" });
        requestAnimationFrame(() => summaryRef.current?.focus());
        return;
      } else if (data.error === "not_configured") {
        setStatus({ state: "unavailable", mailto: mailtoFor(values) });
      } else {
        setStatus({ state: "error", mailto: mailtoFor(values) });
      }
    } catch {
      setStatus({ state: "error", mailto: mailtoFor(values) });
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  const errorList = fieldOrder.filter((k) => errors[k]);
  const sending = status.state === "sending";

  const input =
    "mt-2 block w-full border bg-white px-4 py-3 text-base text-heading transition-colors placeholder:text-muted focus:border-deep focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white aria-[invalid=true]:border-alert";
  const label = "block text-[0.875rem] font-semibold text-white";
  const errText = "mt-2 inline-block bg-white px-2 py-0.5 text-sm font-medium text-alert";
  const border = (k: keyof ContactInput) => (errors[k] ? "border-alert" : "border-white");

  if (status.state === "sent") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="border-l-4 border-lagoon bg-white p-8 text-left outline-none">
        <h2 className="t-title t-row text-teal">Thank you, your message is on its way.</h2>
        <p className="mt-3">We normally reply within 24 hours. Keep an eye on your inbox (and your spam folder, just in case).</p>
        <button type="button" onClick={() => setStatus({ state: "idle" })} className="mt-6 inline-flex min-h-11 items-center font-semibold text-deep underline underline-offset-4">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} aria-describedby="form-note">
      {errorList.length > 0 && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="mb-8 border-l-4 border-alert bg-white p-5 text-left text-body outline-none">
          <h2 className="font-semibold text-alert">
            Please check {errorList.length === 1 ? "one field" : `${errorList.length} fields`}:
          </h2>
          <ul className="mt-2 space-y-1 text-[0.9375rem]">
            {errorList.map((k) => (
              <li key={k}>
                <a href={`#cf-${k}`} className="underline underline-offset-4">
                  {errors[k]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {(status.state === "unavailable" || status.state === "error") && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="mb-8 border-l-4 border-alert bg-white p-5 text-left text-body outline-none">
          <h2 className="font-semibold text-heading">
            {status.state === "unavailable" ? "Online messages aren’t switched on yet." : "Sorry, your message couldn’t be sent."}
          </h2>
          <p className="mt-2 text-[0.9375rem]">
            Nothing was sent. Your message is still in the form below. Please{" "}
            <a href={status.mailto} className="font-semibold text-deep underline underline-offset-4">
              send it by email
            </a>{" "}
            or{" "}
            <a href={site.whatsappHref} target="_blank" rel="noopener" className="font-semibold text-deep underline underline-offset-4">
              message us on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </p>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={label}>
            Name <span className="font-normal text-white/85">(required)</span>
          </label>
          <input id="cf-name" name="name" autoComplete="name" required value={values.name} onChange={set("name")} onBlur={blur("name")} aria-invalid={!!errors.name} aria-describedby={errors.name ? "cf-name-err" : undefined} className={`${input} ${border("name")}`} />
          {errors.name && <p id="cf-name-err" className={errText}>{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="cf-email" className={label}>
            Email <span className="font-normal text-white/85">(required)</span>
          </label>
          <input id="cf-email" name="email" type="email" inputMode="email" autoComplete="email" required value={values.email} onChange={set("email")} onBlur={blur("email")} aria-invalid={!!errors.email} aria-describedby={errors.email ? "cf-email-err" : undefined} className={`${input} ${border("email")}`} />
          {errors.email && <p id="cf-email-err" className={errText}>{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="cf-phone" className={label}>
            Phone or WhatsApp <span className="font-normal text-white/85">(optional)</span>
          </label>
          <input id="cf-phone" name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={set("phone")} onBlur={blur("phone")} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "cf-phone-err" : undefined} className={`${input} ${border("phone")}`} />
          {errors.phone && <p id="cf-phone-err" className={errText}>{errors.phone}</p>}
        </div>
        <div>
          <label htmlFor="cf-package" className={label}>
            Package you’re interested in <span className="font-normal text-white/85">(optional)</span>
          </label>
          <select id="cf-package" name="package" value={values.package} onChange={set("package")} onBlur={blur("package")} aria-invalid={!!errors.package} className={`${input} ${border("package")} select-chevron`}>
            <option value="">Select a package</option>
            {packageOptions.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          {errors.package && <p className={errText}>{errors.package}</p>}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-dates" className={label}>
            Dates or length of stay <span className="font-normal text-white/85">(optional)</span>
          </label>
          <input id="cf-dates" name="dates" placeholder="e.g. 7 nights from 14 November" value={values.dates} onChange={set("dates")} onBlur={blur("dates")} aria-invalid={!!errors.dates} aria-describedby={errors.dates ? "cf-dates-err" : undefined} className={`${input} ${border("dates")}`} />
          {errors.dates && <p id="cf-dates-err" className={errText}>{errors.dates}</p>}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-message" className={label}>
            Message <span className="font-normal text-white/85">(required)</span>
          </label>
          <textarea id="cf-message" name="message" rows={6} required value={values.message} onChange={set("message")} onBlur={blur("message")} aria-invalid={!!errors.message} aria-describedby={errors.message ? "cf-message-err" : undefined} className={`${input} ${border("message")} resize-y`} />
          {errors.message && <p id="cf-message-err" className={errText}>{errors.message}</p>}
        </div>
        {/* Honeypot, hidden from people and assistive tech */}
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="cf-website">Website</label>
          <input id="cf-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set("website")} />
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={sending}
          aria-disabled={sending}
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap border-2 border-white px-9 text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-white hover:text-deep disabled:opacity-70"
        >
          {sending && <Loader2 aria-hidden className="size-4 animate-spin" />}
          {sending ? "Sending…" : "Send message"}
        </button>
        <p id="form-note" className="text-sm text-white/90">
          Your message goes by email to our team at {site.email}.
        </p>
      </div>
      <div aria-live="polite" className="sr-only">
        {sending ? "Sending your message" : ""}
      </div>
    </form>
  );
}
