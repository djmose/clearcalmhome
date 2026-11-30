// Clear Calm Home: logo marks and lockups.
// All drawn with a single fine line in the current text colour, so they work on any background.

type MarkProps = { className?: string; title?: string };

// A · The Doorway (primary): an open arch with a low sun inside. Home, light, room to breathe.
export function MarkDoorway({ className = "", title }: MarkProps) {
  return (
    <svg viewBox="0 0 40 48" fill="none" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <path d="M8 45V21a12 12 0 0 1 24 0v24" stroke="currentColor" strokeWidth="1.1" />
      <path d="M3 45h34" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="20" cy="33" r="4" fill="var(--color-accent)" />
    </svg>
  );
}

// B · Letting Go: a roofline over three lines that get shorter. Less, and lighter.
export function MarkLettingGo({ className = "", title }: MarkProps) {
  return (
    <svg viewBox="0 0 40 48" fill="none" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <path d="M4 20 20 6l16 14" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M9 28h22" stroke="currentColor" strokeWidth="1.1" />
      <path d="M13 35h14" stroke="currentColor" strokeWidth="1.1" />
      <path d="M17 42h6" stroke="var(--color-accent)" strokeWidth="1.4" />
    </svg>
  );
}

// C · The Seal: a fine circle with the initials, like a monogram stamp.
export function MarkSeal({ className = "", title }: MarkProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <circle cx="24" cy="24" r="22.5" stroke="currentColor" strokeWidth="0.9" />
      <circle cx="24" cy="24" r="19.5" stroke="var(--color-accent)" strokeWidth="0.6" />
      <text
        x="24"
        y="28.2"
        textAnchor="middle"
        fill="currentColor"
        style={{ fontFamily: "var(--font-cormorant)", fontSize: "12.5px", letterSpacing: "0.12em", fontWeight: 400 }}
      >
        CCH
      </text>
    </svg>
  );
}

// Wordmark: the name in widely spaced serif capitals.
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-serif uppercase tracking-[0.32em] ${className}`}>
      Clear Calm Home
    </span>
  );
}

// Horizontal lockup used in the header and footer.
// Pass `descriptor` to show a small line of text under the name (used in the header).
export default function Logo({ className = "", descriptor }: { className?: string; descriptor?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <MarkDoorway className="h-8 w-auto -mt-1 shrink-0" />
      <span className="flex flex-col">
        <Wordmark className="text-[0.9rem] leading-none sm:text-[0.98rem]" />
        {descriptor && (
          <span className="mt-1.5 text-[0.56rem] font-light uppercase leading-none tracking-[0.3em] text-muted sm:text-[0.6rem]">
            {descriptor}
          </span>
        )}
      </span>
    </span>
  );
}
