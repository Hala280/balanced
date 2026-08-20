"use client";

import { useState } from "react";
import { ArrowRight, Check } from "@phosphor-icons/react";
import { cx } from "@/lib/format";
import { btn, btnIcon } from "@/lib/ui";

type Status = "idle" | "sending" | "done" | "error";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
    if (!valid) {
      setStatus("error");
      setMessage("That address does not look right. Check it and try again.");
      return;
    }

    setStatus("sending");
    setMessage("");
    try {
      // Wire this to your list provider. Until then it resolves locally.
      await new Promise((r) => setTimeout(r, 700));
      setStatus("done");
      setMessage("You are on the list. Look for a note when a drop lands.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Something went wrong on our end. Try again in a moment.");
    }
  }

  if (status === "done") {
    return (
      <p className="flex items-center gap-2.5 text-[14px] text-[var(--ink)]">
        <Check size={17} weight="light" className="text-[var(--accent)]" />
        {message}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="max-w-sm">
      <label htmlFor="newsletter-email" className="block text-[13px] font-medium text-[var(--ink)]">
        Email address
      </label>
      <p id="newsletter-help" className="mt-1 text-[12.5px] text-[var(--ink-2)]">
        New pieces and restocks. Roughly twice a month.
      </p>

      <div className="mt-2.5 flex gap-2">
        <input
          id="newsletter-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          aria-describedby="newsletter-help"
          aria-invalid={status === "error"}
          placeholder="you@example.com"
          className={cx(
            "h-11 min-w-0 flex-1 rounded-field bg-[var(--surface)] px-4 text-[14px] text-[var(--ink)]",
            "ring-1 transition-shadow duration-300 placeholder:text-[var(--ink-3)]",
            status === "error" ? "ring-[var(--accent)]" : "ring-[var(--line-strong)]",
          )}
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className={cx(btn.base, btn.primary, "h-11 pl-5 pr-2 text-[14px]")}
        >
          {status === "sending" ? "Sending" : "Join"}
          <span className={btnIcon}>
            <ArrowRight size={14} weight="light" />
          </span>
        </button>
      </div>

      {status === "error" && (
        <p role="alert" className="mt-2 text-[12.5px] text-[var(--accent)]">
          {message}
        </p>
      )}
    </form>
  );
}
