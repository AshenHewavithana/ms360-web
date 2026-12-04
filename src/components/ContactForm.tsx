"use client";

import { useState, type FormEvent } from "react";
import { interests } from "@/content/site";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "preview" }
  | { kind: "error"; message: string };

/**
 * Where enquiries are sent (e.g. an Odoo endpoint), set at build time.
 * Until it is set, the form is a preview: submitting explains that it isn't connected yet.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

const field =
  "rounded-xl border border-night-line bg-night-field px-3.5 text-[15px] text-white outline-none focus:border-teal focus:ring-2 focus:ring-teal/40";
const label = "flex flex-col gap-1.5 text-[13px] text-night-text";

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!ENDPOINT) {
      setStatus({ kind: "preview" });
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Something went wrong. Please try again.");
      form.reset();
      setStatus({ kind: "sent" });
    } catch (err) {
      setStatus({ kind: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex min-w-0 flex-[1_1_440px] flex-col gap-3.5">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3.5">
        <label className={label}>
          Name
          <input name="name" type="text" required autoComplete="name" className={`${field} h-12`} />
        </label>
        <label className={label}>
          Company
          <input name="company" type="text" autoComplete="organization" className={`${field} h-12`} />
        </label>
      </div>
      <label className={label}>
        Email
        <input name="email" type="email" required autoComplete="email" className={`${field} h-12`} />
      </label>
      <label className={label}>
        I&apos;m interested in
        <select name="interest" className={`${field} h-12 px-3`}>
          {interests.map((i) => (
            <option key={i}>{i}</option>
          ))}
        </select>
      </label>
      <label className={label}>
        Message
        <textarea name="message" rows={4} required className={`${field} resize-y py-3`} />
      </label>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status.kind === "sending"}
          className="h-[50px] cursor-pointer rounded-full bg-white px-7 text-[15px] font-medium text-night hover:bg-night-strong disabled:cursor-wait disabled:opacity-70"
        >
          {status.kind === "sending" ? "Sending…" : "Send enquiry"}
        </button>
        <p role="status" aria-live="polite" className="text-sm">
          {status.kind === "sent" && <span className="text-night-strong">Thanks — we&apos;ll be in touch shortly.</span>}
          {status.kind === "preview" && (
            <span className="text-night-strong">
              The enquiry form is being connected — please reach us using the details here for now.
            </span>
          )}
          {status.kind === "error" && <span className="text-[#ffb4b4]">{status.message}</span>}
        </p>
      </div>
    </form>
  );
}
