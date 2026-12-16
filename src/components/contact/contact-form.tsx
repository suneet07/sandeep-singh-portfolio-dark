"use client";

import { useRef, useState, type FormEvent } from "react";

interface ContactFormValues {
  name: string;
  email: string;
  company: string;
  message: string;
}

type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;
type SendContact = (values: ContactFormValues) => Promise<void>;

// Integration point: connect this to a server action or first-party endpoint.
// Resolve only after the server confirms delivery or persistence.
const contactIntegration: { send?: SendContact } = {};

const fields = [
  { name: "name", label: "Full Name", placeholder: "Jane Doe", autoComplete: "name", maxLength: 120 },
  { name: "email", label: "Email address", placeholder: "jane@example.com", autoComplete: "email", maxLength: 254 },
  { name: "company", label: "Company", placeholder: "Your company name", autoComplete: "organization", maxLength: 160 },
  { name: "message", label: "Message", placeholder: "Enter your message here", maxLength: 3000 },
] as const;

const fieldClass = "w-full rounded-lg border border-stone-400 bg-white px-4 py-2.5 text-sm text-stone-900 placeholder:text-stone-500 focus-visible:border-stone-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-700 aria-invalid:border-rose-700";

export default function ContactForm() {
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<{ message: string; error: boolean } | null>(null);
  const [pending, setPending] = useState(false);
  const submitting = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const values: ContactFormValues = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      company: String(data.get("company") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };

    const nextErrors: ContactFormErrors = {};
    if (!values.name) nextErrors.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!values.message) nextErrors.message = "Enter a message.";

    setErrors(nextErrors);
    setStatus(null);

    const firstInvalid = fields.find(({ name }) => nextErrors[name]);
    if (firstInvalid) {
      (form.elements.namedItem(firstInvalid.name) as HTMLElement | null)?.focus();
      return;
    }

    const { send } = contactIntegration;
    if (!send) {
      setStatus({ message: "Message delivery is unavailable. Your message was not sent.", error: true });
      return;
    }

    submitting.current = true;
    setPending(true);
    try {
      await send(values);
      form.reset();
      setStatus({ message: "Your message was sent.", error: false });
    } catch {
      setStatus({ message: "Your message could not be sent. Please try again.", error: true });
    } finally {
      submitting.current = false;
      setPending(false);
    }
  }

  return (
    <form className="mt-9 space-y-5" method="post" noValidate onSubmit={submit}>
      <fieldset disabled={pending} className="space-y-5">
        {fields.map(({ name, label, placeholder, maxLength, ...options }) => {
          const id = `contact-${name}`;
          const attributes = {
            id,
            name,
            placeholder,
            maxLength,
            required: name !== "company",
            "aria-invalid": Boolean(errors[name]),
            "aria-describedby": errors[name] ? `${id}-error` : undefined,
            onChange: () => {
              if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
              if (status) setStatus(null);
            },
          };

          return (
            <div key={name}>
              <label htmlFor={id} className="mb-2.5 block text-sm text-stone-700">
                {label}
              </label>
              {name === "message" ? (
                <textarea {...attributes} rows={5} className={`${fieldClass} block min-h-[8.5rem] resize-y`} />
              ) : (
                <input {...attributes} {...options} type={name === "email" ? "email" : "text"} className={fieldClass} />
              )}
              {errors[name] && (
                <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-rose-700">
                  {errors[name]}
                </p>
              )}
            </div>
          );
        })}
        <button
          type="submit"
          className="min-h-13 w-full cursor-pointer rounded-full border border-white/50 bg-[linear-gradient(180deg,#c73d51_0%,#a91f39_48%,#8e1730_100%)] px-5 py-3 text-sm font-semibold text-white shadow-[inset_0_2px_2px_#ffffff66,inset_0_-2px_4px_#5e102f66,0_7px_16px_#94163240,0_-3px_8px_#fff] backdrop-blur-md transition-[box-shadow,filter] hover:brightness-110 active:shadow-[inset_0_3px_8px_#5e102faa,inset_0_-1px_2px_#ffffff33] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? "Sending…" : "Submit"}
        </button>
      </fieldset>
      {status && (
        <p role={status.error ? "alert" : "status"} className={status.error ? "text-sm text-rose-700" : "text-sm text-stone-700"}>
          {status.message}
        </p>
      )}
    </form>
  );
}
