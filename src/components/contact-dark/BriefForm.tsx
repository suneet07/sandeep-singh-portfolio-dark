"use client";

// -----------------------------------------------------------------------------
// PROJECT BRIEF FORM (contact page, dark design)
// No email server is set up yet, so the form sends the brief where it is
// actually read: it builds a tidy message and opens WhatsApp (wa.me) with it
// filled in. "Email instead" opens the visitor's mail app with the same text.
// Both work today with zero setup. To deliver into an inbox automatically
// later, swap `send()` for a fetch to an API route (e.g. with Resend).
// Validation: name required, phone OR email required, message required.
// -----------------------------------------------------------------------------

import { useState, type FormEvent } from "react";
import { topics, WHATSAPP_NUMBER } from "@/data/contact";

type Errors = Partial<Record<"name" | "reach" | "message", string>>;

const field =
  "w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-[15px] text-[#f4f1ea] placeholder:text-white/35 transition-colors focus-visible:border-[#f5c400] focus-visible:outline-none aria-invalid:border-rose-400";

export default function BriefForm() {
  const [picked, setPicked] = useState<string[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<"whatsapp" | "email" | null>(null);

  // Toggle a topic chip on/off
  function toggle(topic: string) {
    setPicked((current) => (current.includes(topic) ? current.filter((item) => item !== topic) : [...current, topic]));
  }

  // Read + check the form; returns the message text or null if invalid
  function compose(form: HTMLFormElement) {
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const reach = String(data.get("reach") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const next: Errors = {};
    if (!name) next.name = "Your name, please.";
    const digits = reach.replace(/\D/g, "");
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reach);
    if (!isEmail && digits.length < 10) next.reach = "A 10-digit phone number or an email.";
    if (!message) next.message = "A line or two about the project.";
    setErrors(next);
    if (Object.keys(next).length) {
      (form.elements.namedItem(Object.keys(next)[0]) as HTMLElement | null)?.focus();
      return null;
    }

    return [
      `Hi Sandeep, I'm ${name}.`,
      picked.length ? `Interested in: ${picked.join(", ")}.` : "",
      "",
      message,
      "",
      `Reach me at: ${reach}`,
    ]
      .filter((line, index, all) => !(line === "" && all[index - 1] === ""))
      .join("\n");
  }

  // Main button: WhatsApp
  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = compose(event.currentTarget);
    if (!text) return;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    setSent("whatsapp");
  }

  // Second button: email app
  function sendEmail(event: React.MouseEvent<HTMLButtonElement>) {
    const form = event.currentTarget.form;
    if (!form) return;
    const text = compose(form);
    if (!text) return;
    window.location.href = `mailto:info@letsdigitalmarketing.com?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(text)}`;
    setSent("email");
  }

  return (
    <form noValidate onSubmit={send} className="flex h-full flex-col gap-4">
      {/* Topic chips */}
      <fieldset>
        <legend className="text-[11px] tracking-[0.16em] text-white/50 uppercase">What do you need?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {topics.map((topic) => {
            const on = picked.includes(topic);
            return (
              <button
                key={topic}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(topic)}
                className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-300 ${
                  on ? "bg-[#f5c400] text-[#0b0a08]" : "bg-white/[0.06] text-white/80 ring-1 ring-white/15 hover:ring-white/40"
                }`}
              >
                {on ? "✓ " : "+ "}
                {topic}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-[11px] tracking-[0.16em] text-white/50 uppercase">Name</span>
          <input name="name" autoComplete="name" maxLength={120} placeholder="Your full name" aria-invalid={!!errors.name} className={`mt-2 ${field}`} />
          {errors.name && <span className="mt-1 block text-[12px] text-rose-300">{errors.name}</span>}
        </label>
        <label className="block">
          <span className="text-[11px] tracking-[0.16em] text-white/50 uppercase">Phone or email</span>
          <input name="reach" autoComplete="email" maxLength={254} placeholder="98xxxxxxxx or you@company.com" aria-invalid={!!errors.reach} className={`mt-2 ${field}`} />
          {errors.reach && <span className="mt-1 block text-[12px] text-rose-300">{errors.reach}</span>}
        </label>
      </div>

      <label className="flex min-h-0 flex-1 flex-col">
        <span className="text-[11px] tracking-[0.16em] text-white/50 uppercase">About the project</span>
        <textarea
          name="message"
          maxLength={3000}
          rows={4}
          placeholder="What are you building, and by when?"
          aria-invalid={!!errors.message}
          className={`mt-2 min-h-[7rem] flex-1 resize-none ${field}`}
        />
        {errors.message && <span className="mt-1 block text-[12px] text-rose-300">{errors.message}</span>}
      </label>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="group inline-flex h-[3.25rem] items-center gap-4 rounded-full bg-[#f5c400] pr-1.5 pl-6 text-[14px] font-semibold text-[#0b0a08] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.97]"
        >
          Send on WhatsApp
          <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-[#0b0a08] text-[#f5c400] transition-transform duration-500 group-hover:rotate-45">
            ↗
          </span>
        </button>
        <button type="button" onClick={sendEmail} className="h-[3.25rem] rounded-full px-5 text-[14px] font-medium text-white/80 ring-1 ring-white/20 transition-colors hover:text-white hover:ring-white/50">
          Email instead
        </button>
      </div>

      {/* Result line (screen readers hear it too) */}
      <p role="status" className="min-h-[1.25rem] text-[13px] text-[#f5c400]">
        {sent === "whatsapp" && "WhatsApp opened with your brief. Press send there and we'll reply soon."}
        {sent === "email" && "Your mail app opened with your brief. Press send there."}
      </p>
    </form>
  );
}
