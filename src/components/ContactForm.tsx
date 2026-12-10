import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import deRaw from "../i18n/de.json";
import enRaw from "../i18n/en.json";
import ptRaw from "../i18n/pt-br.json";
import type { Locale } from "../i18n/utils";

const dicts = { de: deRaw, en: enRaw, "pt-br": ptRaw } as const;

const Schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().optional(),
  message: z.string().min(10),
  stage: z.string().max(100).optional(),
  source: z.string().max(100).optional(),
  consent: z.literal(true),
  // Honeypot — bleibt bei Menschen leer, Bots füllen es aus.
  website: z.string().optional(),
});

type FormValues = z.infer<typeof Schema>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface Props {
  locale: Locale;
  endpoint?: string;
}

export default function ContactForm({ locale, endpoint }: Props) {
  const t = dicts[locale].contact.form;
  const e = t.errors;
  // Eindeutige IDs je Formular-Instanz für <label for> und aria-describedby
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    // Geprüft wird beim Absenden; danach aktualisiert sich jede Meldung bei der Korrektur.
    // shouldFocusError setzt den Fokus auf das erste fehlerhafte Feld.
    mode: "onSubmit",
    reValidateMode: "onChange",
    shouldFocusError: true,
  });

  async function onSubmit(values: FormValues) {
    // Der Button bleibt bedienbar; ein zweiter Klick während des Versands wird ignoriert.
    if (status === "submitting") return;
    const parsed = Schema.safeParse(values);
    if (!parsed.success) {
      setStatus("error");
      return;
    }
    setStatus("submitting");
    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(parsed.data),
        });
        if (!res.ok) throw new Error("Network");
      } else {
        // Fallback: open mailto until backend is wired up. Build the address
        // from parts at runtime so the literal never appears in bundled JS.
        const u = ["i", "n", "f", "o"].join("");
        const d = ["sajconnect", "com"].join(".");
        const to = `${u}@${d}`;
        const subject = encodeURIComponent("Kontaktanfrage von www.sajconnect.com");
        const body = encodeURIComponent(
          `Name: ${parsed.data.name}\nE-Mail: ${parsed.data.email}\nUnternehmen: ${parsed.data.company ?? ""}\n\n${parsed.data.message}`,
        );
        window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
      }
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  }

  // aria-Attribute für ein Feld mit möglicher Fehlermeldung
  const a11y = (name: keyof FormValues, hasError: boolean) => ({
    id: id(name),
    "aria-invalid": hasError ? true : undefined,
    "aria-describedby": hasError ? id(`${name}-error`) : undefined,
  });

  if (status === "success") {
    return (
      <div className="border border-[var(--color-saj-green-bright)] bg-[var(--color-carbon-soft)] p-10 text-center" role="status">
        <span
          className="inline-block h-2 w-2 rounded-full bg-[var(--color-saj-green-bright)]"
          style={{ boxShadow: "0 0 16px rgba(43,190,13,0.7)" }}
          aria-hidden="true"
        ></span>
        <p className="mono-label mt-5 text-[var(--color-saj-green-bright)]">
          {t.acknowledged}
        </p>
        <p className="heading-card mt-3 text-[var(--color-bone)]">
          {t.success}
        </p>
        <p className="mt-4 text-base text-[var(--color-text-on-carbon-muted)]">
          {t.successMore}{" "}
          <a
            href={`/${locale}/blog/cause-15/`}
            className="font-bold text-[var(--color-cobalt-light)] underline decoration-1 underline-offset-2"
          >
            Cause 15 →
          </a>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      <p className="text-sm text-[var(--color-text-on-carbon-muted)]">{t.requiredHint}</p>
      <div className="grid gap-6 md:grid-cols-2">
        <Field htmlFor={id("name")} label={t.name} required error={errors.name?.message} errorId={id("name-error")}>
          <input
            {...register("name", {
              required: e.required,
              minLength: { value: 2, message: e.nameMin },
            })}
            {...a11y("name", !!errors.name)}
            type="text"
            autoComplete="name"
            required
            className="form-input"
          />
        </Field>
        <Field htmlFor={id("email")} label={t.email} required error={errors.email?.message} errorId={id("email-error")}>
          <input
            {...register("email", {
              required: e.required,
              pattern: { value: EMAIL_RE, message: e.email },
            })}
            {...a11y("email", !!errors.email)}
            type="email"
            autoComplete="email"
            required
            className="form-input"
          />
        </Field>
      </div>
      <Field htmlFor={id("company")} label={t.company}>
        <input
          {...register("company")}
          id={id("company")}
          type="text"
          autoComplete="organization"
          className="form-input"
        />
      </Field>
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", height: 0, overflow: "hidden" }}>
        <label>
          Website
          <input {...register("website")} type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <Field htmlFor={id("message")} label={t.message} required error={errors.message?.message} errorId={id("message-error")}>
        <textarea
          {...register("message", {
            required: e.required,
            minLength: { value: 10, message: e.messageMin },
          })}
          {...a11y("message", !!errors.message)}
          rows={4}
          required
          placeholder={t.messagePlaceholder}
          className="form-input resize-none"
        />
      </Field>
      <div className="grid gap-6 md:grid-cols-2">
        <Field htmlFor={id("stage")} label={`${t.stage} (${t.optional})`}>
          <select {...register("stage")} id={id("stage")} className="form-input" defaultValue="">
            <option value="">—</option>
            {t.stageOptions.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </Field>
        <Field htmlFor={id("source")} label={`${t.source} (${t.optional})`}>
          <select {...register("source")} id={id("source")} className="form-input" defaultValue="">
            <option value="">—</option>
            {t.sourceOptions.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </Field>
      </div>
      <div>
        <div className="flex items-start gap-3 text-base text-[var(--color-text-on-carbon-muted)]">
          <input
            type="checkbox"
            {...register("consent", { required: e.consent })}
            {...a11y("consent", !!errors.consent)}
            required
            className="mt-1 h-4 w-4 shrink-0 rounded-none border-[var(--color-hairline-dark)] bg-[var(--color-carbon-soft)] accent-[var(--color-cobalt-light)]"
          />
          <span>
            <label htmlFor={id("consent")}>
              {t.consent} <span aria-hidden="true">*</span>
            </label>{" "}
            <a
              href={`/${locale}/privacy/`}
              target="_blank"
              rel="noopener"
              className="underline decoration-1 underline-offset-2 hover:text-[var(--color-cobalt-light)]"
            >
              ({dicts[locale].footer.privacy})
            </a>
          </span>
        </div>
        {errors.consent?.message && (
          <p id={id("consent-error")} className="form-error mt-1.5 text-sm">
            {errors.consent.message}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          aria-disabled={status === "submitting" || undefined}
          className="btn btn-primary sm:w-auto"
        >
          {status === "submitting" ? t.submitting : t.submit} →
        </button>
        {status === "error" && (
          <p className="form-error text-sm" role="alert">
            {t.error}
          </p>
        )}
      </div>
      <style>{`
        .form-input {
          width: 100%;
          padding: 0.875rem 1rem;
          border: 1px solid var(--color-hairline-dark);
          border-radius: 2px;
          background-color: var(--color-carbon-soft);
          color: var(--color-bone);
          font: inherit;
          font-size: 1rem;
          transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
        }
        .form-input::placeholder {
          color: var(--color-text-on-carbon-faint);
        }
        .form-input:hover {
          border-color: var(--color-graphite);
        }
        .form-input:focus {
          outline: none;
          border-color: var(--color-cobalt-light);
          box-shadow: 0 0 0 1px var(--color-cobalt-light), 0 0 16px -4px var(--color-cobalt-glow);
          background-color: var(--color-carbon);
        }
        .form-input[aria-invalid="true"] {
          border-color: var(--form-error-color);
        }
        /* Fehlerfarbe je Theme mit mindestens 4,5:1 auf dem Seitenhintergrund */
        :root { --form-error-color: #f87171; }
        [data-theme="light"] { --form-error-color: #b91c1c; }
        .form-error {
          color: var(--form-error-color);
        }
      `}</style>
    </form>
  );
}

function Field({
  htmlFor,
  label,
  required,
  error,
  errorId,
  children,
}: {
  htmlFor: string;
  label: string;
  required?: boolean;
  error?: string;
  errorId?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mono-label mb-2 block text-[var(--color-text-on-carbon-faint)]">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {children}
      {error && (
        <p id={errorId} className="form-error mt-1.5 text-sm">
          {error}
        </p>
      )}
    </div>
  );
}
