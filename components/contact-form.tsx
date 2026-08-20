"use client";

import { useState } from "react";
import { ArrowRight, Check } from "@phosphor-icons/react";
import { cx } from "@/lib/format";
import { btn, btnIcon } from "@/lib/ui";

type Status = "idle" | "sending" | "done" | "error";

const TOPICS = [
  "An order I have placed",
  "Sizing before I order",
  "Exchange or return",
  "Repairs",
  "Wholesale",
  "Something else",
];

interface Fields {
  name: string;
  email: string;
  order: string;
  topic: string;
  message: string;
}

export function ContactForm() {
  const [fields, setFields] = useState<Fields>({
    name: "",
    email: "",
    order: "",
    topic: TOPICS[0],
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState<Status>("idle");

  function set<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validate(): boolean {
    const next: Partial<Record<keyof Fields, string>> = {};
    if (!fields.name.trim()) next.name = "We need a name to reply to.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email.trim()))
      next.email = "That address does not look right.";
    if (fields.message.trim().length < 10)
      next.message = "Tell us a little more, ten characters or so.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setStatus("sending");
    try {
      // Wire this to your inbox, help desk or a Next.js route handler.
      await new Promise((r) => setTimeout(r, 700));
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-bezel bg-[var(--paper-2)] p-6 ring-1 ring-[var(--line)]">
        <p className="flex items-center gap-2.5 text-[15px] text-[var(--ink)]">
          <Check size={18} weight="light" className="text-[var(--accent)]" />
          Message sent.
        </p>
        <p className="mt-2 text-[14px] leading-relaxed text-[var(--ink-2)]">
          You will hear back within one working day. If it is urgent, WhatsApp is faster than
          this form.
        </p>
      </div>
    );
  }

  const field =
    "h-11 w-full rounded-field bg-[var(--surface)] px-4 text-[14px] text-[var(--ink)] " +
    "ring-1 transition-shadow duration-300 placeholder:text-[var(--ink-3)]";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="block text-[13px] font-medium text-[var(--ink)]">
            Name
          </label>
          <input
            id="c-name"
            value={fields.name}
            onChange={(e) => set("name", e.target.value)}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "c-name-error" : undefined}
            className={cx(field, "mt-2", errors.name ? "ring-[var(--accent)]" : "ring-[var(--line-strong)]")}
          />
          {errors.name && (
            <p id="c-name-error" className="mt-1.5 text-[12.5px] text-[var(--accent)]">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="c-email" className="block text-[13px] font-medium text-[var(--ink)]">
            Email
          </label>
          <input
            id="c-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={fields.email}
            onChange={(e) => set("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "c-email-error" : undefined}
            className={cx(field, "mt-2", errors.email ? "ring-[var(--accent)]" : "ring-[var(--line-strong)]")}
          />
          {errors.email && (
            <p id="c-email-error" className="mt-1.5 text-[12.5px] text-[var(--accent)]">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="c-topic" className="block text-[13px] font-medium text-[var(--ink)]">
            What is it about
          </label>
          <select
            id="c-topic"
            value={fields.topic}
            onChange={(e) => set("topic", e.target.value)}
            className={cx(field, "mt-2 pr-9 ring-[var(--line-strong)]")}
          >
            {TOPICS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="c-order" className="block text-[13px] font-medium text-[var(--ink)]">
            Order number
          </label>
          <p id="c-order-help" className="mt-1 text-[12.5px] text-[var(--ink-2)]">
            Optional. It is on your confirmation email.
          </p>
          <input
            id="c-order"
            value={fields.order}
            onChange={(e) => set("order", e.target.value)}
            aria-describedby="c-order-help"
            placeholder="BAL-00000"
            className={cx(field, "mt-2 ring-[var(--line-strong)]")}
          />
        </div>
      </div>

      <div>
        <label htmlFor="c-message" className="block text-[13px] font-medium text-[var(--ink)]">
          Message
        </label>
        <textarea
          id="c-message"
          rows={5}
          value={fields.message}
          onChange={(e) => set("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "c-message-error" : undefined}
          className={cx(
            "mt-2 w-full rounded-field bg-[var(--surface)] px-4 py-3 text-[14px] leading-relaxed",
            "text-[var(--ink)] ring-1 transition-shadow duration-300 placeholder:text-[var(--ink-3)]",
            errors.message ? "ring-[var(--accent)]" : "ring-[var(--line-strong)]",
          )}
        />
        {errors.message && (
          <p id="c-message-error" className="mt-1.5 text-[12.5px] text-[var(--accent)]">
            {errors.message}
          </p>
        )}
      </div>

      {status === "error" && (
        <p role="alert" className="text-[13px] text-[var(--accent)]">
          That did not send. Try again, or reach us on WhatsApp.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className={cx(btn.base, btn.primary, btn.md, "pr-2")}
      >
        {status === "sending" ? "Sending" : "Send message"}
        <span className={btnIcon}>
          <ArrowRight size={14} weight="light" />
        </span>
      </button>
    </form>
  );
}
