"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { contact, site } from "@/content/site";
import { whatsappUrl } from "@/content/links";

const field =
  "w-full border-0 border-b border-line bg-transparent px-0 py-3 text-base font-light text-ink placeholder:text-muted/60 transition-colors duration-500 focus:border-ink focus:outline-none focus:ring-0";
const label = "block label-caps text-muted";
const chip =
  "inline-block border border-line bg-white px-4 py-2.5 text-[0.8rem] font-light text-muted transition-all duration-500 peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink hover:border-ink/60";

type Status = "idle" | "sending" | "sent" | "error";

function Chips({ name, options, onChange }: { name: string; options: string[]; onChange?: (value: string) => void }) {
  return (
    <div className="mt-5 flex flex-wrap gap-3">
      {options.map((opt, i) => (
        <label key={opt} className="cursor-pointer">
          <input
            type="radio"
            name={name}
            value={opt}
            defaultChecked={i === 0}
            onChange={onChange ? () => onChange(opt) : undefined}
            className="peer sr-only"
          />
          <span className={chip}>{opt}</span>
        </label>
      ))}
    </div>
  );
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const f = contact.form;
  const [replyBy, setReplyBy] = useState(f.preferredOptions[0]);
  const phoneNeeded = f.phoneNeededFor.includes(replyBy);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (data.get("botcheck")) return; // hidden field only bots fill in

    // No delivery key yet: demo mode, just say thank you.
    if (!site.formAccessKey) {
      setStatus("sent");
      return;
    }

    setStatus("sending");
    try {
      data.append("access_key", site.formAccessKey);
      data.append("subject", `New enquiry from ${data.get("name")} · ${site.name}`);
      data.append("from_name", site.name);
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      setStatus(json.success ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent" || status === "error") {
    const ok = status === "sent";
    return (
      <div className="animate-fade-up bg-cream px-8 py-20 text-center sm:px-14 sm:py-28" role="status" aria-live="polite">
        <span className="mx-auto block h-px w-10 bg-accent" aria-hidden />
        <h2 className="mt-8 font-serif text-5xl font-light tracking-[-0.02em]">
          {ok ? contact.thanks.heading : contact.error.heading}
        </h2>
        <p className="mx-auto mt-6 max-w-sm copy">{ok ? contact.thanks.text : contact.error.text}</p>
        {!ok && (
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="h-12 bg-ink px-8 text-[0.68rem] uppercase tracking-[0.26em] text-white transition-colors duration-500 hover:bg-accent-deep"
            >
              {contact.error.retry}
            </button>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="label-caps text-ink underline decoration-line underline-offset-8 hover:decoration-ink"
            >
              {contact.channels.whatsapp.label}
            </a>
          </div>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-10 bg-cream px-6 py-10 sm:px-12 sm:py-14">
      <h2 className="font-serif text-[2rem] font-light leading-tight tracking-[-0.01em]">{f.heading}</h2>

      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

      <div>
        <label htmlFor="name" className={label}>{f.name}</label>
        <input id="name" name="name" type="text" required autoComplete="name" className={field} />
      </div>
      <div className="grid gap-10 sm:grid-cols-2 sm:gap-8">
        <div>
          <label htmlFor="email" className={label}>{f.email}</label>
          <input id="email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
        <div>
          <label htmlFor="phone" className={label}>{phoneNeeded ? f.phoneRequired : f.phone}</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required={phoneNeeded}
            aria-describedby={phoneNeeded ? "phone-needed" : undefined}
            className={field}
          />
          {phoneNeeded && (
            <p id="phone-needed" className="mt-2 text-[0.8rem] font-light text-accent-deep">
              {f.phoneNeeded}
            </p>
          )}
        </div>
      </div>
      <fieldset>
        <legend className={label}>{f.preferred}</legend>
        <Chips name="reply_by" options={f.preferredOptions} onChange={setReplyBy} />
      </fieldset>
      <fieldset>
        <legend className={label}>{f.space}</legend>
        <Chips name="space" options={f.spaceOptions} />
      </fieldset>
      <div>
        <label htmlFor="message" className={label}>{f.message}</label>
        <textarea id="message" name="message" rows={4} placeholder={f.messageHint} className={`${field} resize-none`} />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="h-12 w-full bg-ink px-8 text-[0.68rem] uppercase tracking-[0.26em] text-white transition-colors duration-500 hover:bg-accent-deep focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ink disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? f.sending : f.submit}
      </button>
      <p className="-mt-4 text-[0.8rem] font-light text-muted">
        {f.privacyNote}{" "}
        <Link href="/privacy" className="underline decoration-line underline-offset-4 transition-colors duration-500 hover:text-ink hover:decoration-ink">
          {f.privacyLink}
        </Link>
      </p>
    </form>
  );
}
