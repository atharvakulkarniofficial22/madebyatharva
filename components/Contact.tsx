"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/data/site-config";
import { buildMailto, validateContact, type ContactErrors, type ContactValues } from "@/lib/validation";
import Reveal from "./Reveal";
import SocialLinks from "./SocialLinks";

const empty: ContactValues = { name: "", email: "", company: "", projectType: "", budget: "", details: "" };
type Status = "idle" | "loading" | "success" | "error";

const field =
  "w-full rounded-lg border border-line2 bg-graphite/60 px-4 py-3 text-[15px] text-bone placeholder:text-ash/60 transition-colors duration-300 focus:border-signal focus:outline-none";

function Field({ id, label, required, error, children }: { id: string; label: string; required?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="label mb-2 block text-ash">
        {label} {required ? <span className="text-signal" aria-hidden="true">*</span> : <span className="text-ash/60">(optional)</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-2 text-[13px] text-signal">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default function Contact() {
  const [values, setValues] = useState<ContactValues>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  const set = (k: keyof ContactValues) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus("idle");
      return;
    }

    setStatus("loading");
    try {
      if (siteConfig.formEndpoint) {
        const res = await fetch(siteConfig.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(values),
        });
        if (!res.ok) throw new Error("Request failed");
        setMessage("Thanks. Your message is on its way and I will reply soon.");
        setStatus("success");
        setValues(empty);
      } else if (siteConfig.email) {
        window.location.href = buildMailto(siteConfig.email, values);
        setMessage(`Your email app should open with a draft addressed to ${siteConfig.email}. Press send there to finish.`);
        setStatus("success");
      } else {
        setMessage("The contact form is not connected yet. Add an email or form endpoint in data/site-config.ts before going live.");
        setStatus("error");
      }
    } catch {
      setMessage(
        siteConfig.email
          ? `Something went wrong. Please email ${siteConfig.email} directly.`
          : "Something went wrong. Please try again in a moment.",
      );
      setStatus("error");
    }
  };

  const links: { label: string; href: string }[] = [
    siteConfig.email ? { label: "Email", href: `mailto:${siteConfig.email}` } : null,
    siteConfig.whatsapp ? { label: "WhatsApp", href: `https://wa.me/${siteConfig.whatsapp}` } : null,
  ].filter((l): l is { label: string; href: string } => !!l);

  return (
    <section id="contact" className="section-pad" aria-labelledby="contact-title">
      <div className="wrap grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <div className="label mb-6 flex items-center gap-3 text-ash">
              <span className="text-signal">08</span>
              <span className="h-px w-8 bg-line2" aria-hidden="true" />
              CONTACT
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 id="contact-title" className="h-section">
              Have a story? <em>Let&apos;s make it move.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-ash md:text-[19px]">
              Have a project in mind? Whether it&apos;s a YouTube video, a documentary, motion graphics, or brand content, I&apos;d love to
              hear about it.
            </p>
          </Reveal>
          <Reveal delay={0.3} className="mt-14">
            <SocialLinks keys={["instagram", "linkedin", "discord"]} row />
          </Reveal>

          {links.length > 0 && (
            <Reveal delay={0.34} className="mt-6">
              <ul className="label flex flex-wrap gap-x-8 gap-y-3 text-ash">
                {links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target={l.href.startsWith("http") ? "_blank" : undefined}
                      rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      data-cursor="button"
                      className="transition-colors duration-300 hover:text-signal"
                    >
                      {l.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>

        <Reveal className="lg:col-span-6 lg:col-start-7" y={36}>
          <div id="contact-form" className="mx-auto w-full max-w-[540px] scroll-mt-28 rounded-xl border border-line bg-graphite/30 p-5 sm:p-8 lg:mr-0">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  role="status"
                  className="flex min-h-[420px] flex-col items-center justify-center gap-6 text-center"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
                >
                  <svg viewBox="0 0 80 80" className="h-20 w-20" fill="none" aria-hidden="true">
                    <motion.circle cx="40" cy="40" r="36" stroke="#a9c0ff" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8 }} />
                    <motion.path d="M24 41l11 11 21-24" stroke="#a9c0ff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.5 }} />
                  </svg>
                  <h3 className="font-display font-semibold tracking-tight text-3xl">
                    Message <em className="text-signal">ready.</em>
                  </h3>
                  <p className="max-w-sm text-ash">{message}</p>
                  <button type="button" onClick={() => setStatus("idle")} className="label rounded-full border border-line2 px-5 py-3 text-ash transition-colors hover:border-signal hover:text-signal">
                    SEND ANOTHER
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={onSubmit} noValidate className="grid gap-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field id="name" label="Name" required error={errors.name}>
                      <input id="name" name="name" autoComplete="name" value={values.name} onChange={set("name")} className={field} placeholder="Your name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />
                    </Field>
                    <Field id="email" label="Email" required error={errors.email}>
                      <input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={set("email")} className={field} placeholder="you@example.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
                    </Field>
                  </div>
                  <Field id="company" label="Company / Brand">
                    <input id="company" name="company" autoComplete="organization" value={values.company} onChange={set("company")} className={field} placeholder="Company or channel name" />
                  </Field>
                  <div className="grid gap-5">
                    <Field id="projectType" label="Project Type" error={errors.projectType}>
                      <select id="projectType" name="projectType" value={values.projectType} onChange={set("projectType")} className={`${field} appearance-none`} aria-invalid={!!errors.projectType} aria-describedby={errors.projectType ? "projectType-error" : undefined}>
                        <option value="">Select a type</option>
                        {siteConfig.projectTypes.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>
                  <Field id="details" label="Project Details" required error={errors.details}>
                    <textarea id="details" name="details" rows={5} value={values.details} onChange={set("details")} className={`${field} resize-y`} placeholder="What are you making, and what do you need?" aria-invalid={!!errors.details} aria-describedby={errors.details ? "details-error" : undefined} />
                  </Field>

                  {status === "error" && (
                    <p role="alert" className="rounded-lg border border-signal/40 bg-signal/10 px-4 py-3 text-[14px] text-bone">
                      {message}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <p className="label text-[10px] text-ash">
                      <span className="text-signal">*</span> REQUIRED
                    </p>
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      data-cursor="button"
                      className="btn-sheen btn-sheen-idle label inline-flex items-center gap-2 rounded-full bg-action px-8 py-4 text-onaction transition-colors duration-300 hover:bg-signal hover:text-ink disabled:cursor-wait disabled:opacity-70"
                    >
                      {status === "loading" ? "SENDING..." : "SEND MESSAGE ↗"}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
