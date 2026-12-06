"use client";

import { useState } from "react";
import Script from "next/script";

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY; // public by design

const field =
  "mt-1 w-full rounded border border-line bg-surface px-3 py-2 text-ink placeholder:text-muted focus:border-accent";

export default function ContactForm({ fallbackEmail }: { fallbackEmail: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        setStatus("sent");
      } else {
        setStatus("error");
        setMessage(json.error || `Something went wrong. Please email ${fallbackEmail} directly.`);
      }
    } catch {
      setStatus("error");
      setMessage(`Network error. Please email ${fallbackEmail} directly.`);
    }
  }

  if (status === "sent") {
    return (
      <p role="status" className="rounded border border-accent p-4 text-accent">
        Thanks, your message was sent. I will reply soon.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate={false}>
      {siteKey && <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />}

      <div>
        <label htmlFor="name" className="font-mono text-sm text-muted">
          Name
        </label>
        <input id="name" name="name" required maxLength={100} autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="email" className="font-mono text-sm text-muted">
          Your email
        </label>
        <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor="message" className="font-mono text-sm text-muted">
          Message
        </label>
        <textarea id="message" name="message" required minLength={10} maxLength={4000} rows={6} className={field} />
      </div>

      {/* Honeypot: hidden from people, bots fill it in. */}
      <div aria-hidden="true" className="absolute left-[-9999px]">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {siteKey && <div className="cf-turnstile" data-sitekey={siteKey} data-theme="dark" />}

      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded border border-accent bg-accent px-5 py-2.5 font-mono text-sm text-page hover:border-ink hover:bg-ink disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Send message"}
      </button>

      {status === "error" && (
        <p role="alert" className="text-coral">
          {message}
        </p>
      )}
    </form>
  );
}
