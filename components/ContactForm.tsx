"use client";

import { useState, type FormEvent } from "react";

type Classes = Partial<Record<"form" | "field" | "label" | "input" | "textarea" | "button" | "status" | "error", string>>;

/** Shared, unstyled-by-default contact form. Each design passes its own class names. */
export default function ContactForm({ c = {}, buttonLabel = "Send message" }: { c?: Classes; buttonLabel?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error ?? "Your message didn't send. Try again.");
      setState("sent");
      form.reset();
    } catch (err) {
      setState("error");
      setError(err instanceof Error ? err.message : "Your message didn't send. Try again.");
    }
  }

  return (
    <form className={c.form} onSubmit={onSubmit} noValidate={false}>
      <div className={c.field}>
        <label className={c.label} htmlFor="cf-name">Name</label>
        <input className={c.input} id="cf-name" name="name" required maxLength={100} autoComplete="name" />
      </div>
      <div className={c.field}>
        <label className={c.label} htmlFor="cf-email">Email</label>
        <input className={c.input} id="cf-email" name="email" type="email" required maxLength={200} autoComplete="email" />
      </div>
      <div className={c.field}>
        <label className={c.label} htmlFor="cf-message">Message</label>
        <textarea className={c.textarea} id="cf-message" name="message" required minLength={10} maxLength={4000} rows={5} />
      </div>
      {/* Honeypot. Hidden from people and screen readers. */}
      <div aria-hidden="true" className="hp">
        <label htmlFor="cf-company">Company</label>
        <input id="cf-company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <button className={c.button} type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : buttonLabel}
      </button>
      <p className={state === "error" ? c.error : c.status} role="status" aria-live="polite">
        {state === "sent" && "Message sent. I'll get back to you soon."}
        {state === "error" && error}
      </p>
    </form>
  );
}
