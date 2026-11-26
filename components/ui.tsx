import Link from "next/link";
import type { ReactNode } from "react";

// Turns *word* in a content string into a fine italic, e.g. "Clear your *mind.*"
export function rich(text: string): ReactNode {
  return text.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.startsWith("*") && part.endsWith("*") ? (
      <em key={i} className="italic">
        {part.slice(1, -1)}
      </em>
    ) : (
      part
    )
  );
}

export function Button({
  href,
  children,
  variant = "solid",
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "text";
}) {
  const styles = {
    solid: "h-12 px-7 bg-ink text-white hover:bg-accent-deep",
    outline: "h-12 px-7 border border-ink/70 text-ink hover:bg-ink hover:text-white",
    text: "text-ink hover:text-accent-deep",
  }[variant];
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-4 text-[0.68rem] font-normal uppercase tracking-[0.26em] transition-colors duration-700 ease-out focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ink ${styles}`}
    >
      {children}
      <span
        className="h-px w-5 bg-current transition-all duration-700 ease-out group-hover:w-9"
        aria-hidden
      />
    </Link>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-7 flex items-center gap-4 text-[0.64rem] font-normal uppercase tracking-[0.34em] text-muted">
      <span className="h-px w-6 bg-accent" aria-hidden />
      {children}
    </p>
  );
}

export function Heading({
  children,
  as: Tag = "h2",
  className = "",
}: {
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return (
    <Tag
      className={`font-serif font-light leading-[1.04] tracking-[-0.02em] text-[2.5rem] sm:text-5xl lg:text-[3.6rem] ${className}`}
    >
      {typeof children === "string" ? rich(children) : children}
    </Tag>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-6 sm:px-10 ${className}`}>{children}</div>;
}
