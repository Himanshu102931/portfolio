"use client";

import { useState } from "react";
import Script from "next/script";

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY; // public by design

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
      <p role="status" aria-live="polite" className="contact-form text-accent">
        Thanks, your message was sent. I will reply soon.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="contact-form space-y-5">
      {siteKey && <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />}

      <div className="form-field">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" required maxLength={100} autoComplete="name" className="form-control" />
      </div>
      <div className="form-field">
        <label htmlFor="email">Your email</label>
        <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" className="form-control" />
      </div>
      <div className="form-field">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" required minLength={10} maxLength={4000} rows={6} className="form-control" />
      </div>

      {/* Honeypot: hidden from people, bots fill it in. */}
      <div aria-hidden="true" className="absolute left-[-9999px]">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {siteKey && <div className="cf-turnstile" data-sitekey={siteKey} data-theme="auto" />}

      <button
        type="submit"
        disabled={status === "sending"}
        className="button-primary disabled:cursor-wait disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Send message"}
      </button>

      {status === "sending" && <p role="status" aria-live="polite">Sending your message...</p>}
      {status === "error" && (
        <p role="alert" className="form-feedback">
          {message}
        </p>
      )}
    </form>
  );
}
