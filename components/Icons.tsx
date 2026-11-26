// Fine line icons, drawn in the current text colour.

type P = { className?: string };

export function WhatsAppIcon({ className = "" }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M4.2 20l1.1-3.9A8.3 8.3 0 1 1 8.2 19z" />
      <path d="M9.2 7.9c-.4 0-.9.4-1 1-.2 1.6.9 3.6 2.6 5 1.4 1.2 3 1.8 4.2 1.5.6-.1 1-.6 1-1l-.1-.6-1.8-.9-.9.9c-1.1-.4-2.4-1.6-2.9-2.8l.8-.9-.8-1.9z" />
    </svg>
  );
}

export function InstagramIcon({ className = "" }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className={className} aria-hidden>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.9" />
      <circle cx="16.9" cy="7.1" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function MailIcon({ className = "" }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="3.5" y="5.5" width="17" height="13" rx="1" />
      <path d="M4 6.5l8 6.5 8-6.5" />
    </svg>
  );
}
