import type { Metadata } from "next";
import type { ReactNode } from "react";
import FadeIn from "@/components/FadeIn";
import { MarkDoorway, MarkLettingGo, MarkSeal, Wordmark } from "@/components/Logo";
import { Container, Eyebrow, Heading } from "@/components/ui";
import { brand, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Brand board",
  description: `Logo, colours, type and words for ${site.name}.`,
  robots: { index: false, follow: false },
};

const marks: Record<string, (p: { className?: string }) => ReactNode> = {
  doorway: MarkDoorway,
  "letting-go": MarkLettingGo,
  seal: MarkSeal,
};

function Section({ eyebrow, title, children, tint = false }: { eyebrow: string; title: string; children: ReactNode; tint?: boolean }) {
  return (
    <section className={`py-24 sm:py-32 ${tint ? "bg-cream" : "border-t border-line"}`}>
      <Container>
        <FadeIn className="max-w-2xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <Heading>{title}</Heading>
        </FadeIn>
        <div className="mt-14">{children}</div>
      </Container>
    </section>
  );
}

export default function BrandPage() {
  return (
    <>
      {/* Title */}
      <section className="pt-36 pb-24 sm:pt-44 sm:pb-32">
        <Container>
          <div className="animate-fade-up">
            <p className="label-caps flex items-center justify-between border-b border-line pb-5 text-muted">
              <span>Brand board · work in progress</span>
              <span className="hidden sm:inline">{site.domain}</span>
            </p>
            <div className="mt-20 flex flex-col items-center text-center sm:mt-28">
              <MarkDoorway className="h-24 w-auto sm:h-28" title={`${site.name} logo`} />
              <Wordmark className="mt-8 text-[1.15rem] sm:text-[1.6rem]" />
              <p className="label-caps mt-5 text-muted">{site.domain}</p>
              <p className="copy mx-auto mt-14 max-w-md">{brand.intro}</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Logo directions */}
      <Section eyebrow="01 · Logo" title="Three *directions.*" tint>
        <div className="grid gap-4 md:grid-cols-3">
          {brand.logos.map((l, i) => {
            const Mark = marks[l.id];
            return (
              <FadeIn key={l.id} delay={i * 150} as="article">
                <div className="flex aspect-square flex-col items-center justify-center gap-6 bg-white">
                  <Mark className="h-20 w-auto" />
                  <Wordmark className="text-[0.72rem]" />
                </div>
                <div className="flex aspect-[2/1] items-center justify-center gap-3 bg-ink text-white">
                  <Mark className="h-9 w-auto" />
                  <Wordmark className="text-[0.66rem]" />
                </div>
                <h3 className="mt-6 font-serif text-[1.7rem] font-light">
                  <span className="label-caps mr-3 align-middle text-accent-deep">{String.fromCharCode(65 + i)}</span>
                  {l.name}
                </h3>
                <p className="copy mt-2">{l.note}</p>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn className="mt-16 grid gap-4 sm:grid-cols-3">
          <div className="flex h-32 items-center justify-center bg-white px-4">
            <span className="inline-flex items-center gap-3">
              <MarkDoorway className="h-8 w-auto" />
              <Wordmark className="text-[0.85rem]" />
            </span>
          </div>
          <div className="flex h-32 items-center justify-center bg-accent text-white">
            <MarkDoorway className="h-14 w-auto [--color-accent:#fff]" />
          </div>
          <div className="flex h-32 items-center justify-center gap-5 bg-white">
            {[48, 32, 20].map((s) => (
              <div key={s} className="flex items-center justify-center rounded-[22%] bg-cream" style={{ width: s + 16, height: s + 16 }}>
                <MarkDoorway className="w-auto" />
              </div>
            ))}
          </div>
        </FadeIn>
        <p className="label-caps mt-4 text-muted">Header lockup · On sage · App and browser icon sizes</p>
      </Section>

      {/* Colour */}
      <Section eyebrow="02 · Colour" title="Mostly white. *One* soft accent.">
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
          {brand.palette.map((c, i) => (
            <FadeIn key={c.hex} delay={i * 80}>
              <div className="aspect-[3/4] border border-line" style={{ background: c.hex }} />
              <p className="mt-4 font-serif text-xl font-light">{c.name}</p>
              <p className="label-caps mt-1 text-muted">{c.hex}</p>
              <p className="mt-2 text-sm font-light text-muted">{c.use}</p>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* Type */}
      <Section eyebrow="03 · Type" title="A fine serif, a *clean* sans." tint>
        <div className="grid gap-4 md:grid-cols-2">
          <FadeIn className="bg-white p-8 sm:p-12">
            <p className="label-caps text-muted">Headings · Cormorant Garamond Light</p>
            <p className="mt-8 font-serif text-6xl font-light leading-none tracking-[-0.02em] sm:text-7xl">Aa</p>
            <p className="mt-8 font-serif text-3xl font-light leading-snug">
              A lighter home, a <em>clearer</em> head.
            </p>
          </FadeIn>
          <FadeIn delay={150} className="bg-white p-8 sm:p-12">
            <p className="label-caps text-muted">Body · Inter Light</p>
            <p className="mt-8 text-6xl font-extralight leading-none sm:text-7xl">Aa</p>
            <p className="copy mt-8">
              We walk through your space together and talk about how it makes you feel, and how you&apos;d like it to feel.
            </p>
          </FadeIn>
        </div>
      </Section>

      {/* Words */}
      <Section eyebrow="04 · Words" title="How it should *feel.*">
        <FadeIn>
          <p className="flex flex-wrap gap-y-1 font-serif text-[2rem] font-light leading-[1.35] tracking-[-0.01em] text-ink sm:text-[2.6rem]">
            {brand.words.map((w, i) => (
              <span key={w} className="whitespace-nowrap">
                <span className={i % 3 === 1 ? "italic text-accent-deep" : ""}>{w}</span>
                {i < brand.words.length - 1 && <span className="mx-3 text-ink/20 sm:mx-4">/</span>}
              </span>
            ))}
          </p>
        </FadeIn>
      </Section>

      {/* Taglines */}
      <Section eyebrow="05 · Lines" title="Taglines to *try.*" tint>
        <ol className="border-t border-ink/15">
          {brand.taglines.map((t, i) => (
            <FadeIn as="li" key={t} delay={i * 60} className="flex items-baseline gap-8 border-b border-line py-6">
              <span className="label-caps w-5 shrink-0 tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-serif text-[1.6rem] font-light leading-snug sm:text-[2rem]">{t}</span>
            </FadeIn>
          ))}
        </ol>
      </Section>

      {/* Voice */}
      <Section eyebrow="06 · Voice" title="How we *sound.*">
        <div className="grid gap-12 md:grid-cols-2 md:gap-10">
          {[
            { label: "We are", items: brand.voice.is, mark: "bg-accent" },
            { label: "We are not", items: brand.voice.isNot, mark: "bg-ink/30" },
          ].map((col, i) => (
            <FadeIn key={col.label} delay={i * 150}>
              <p className="label-caps text-muted">{col.label}</p>
              <ul className="mt-5 border-t border-ink/15">
                {col.items.map((it) => (
                  <li key={it} className="flex items-baseline gap-4 border-b border-line py-4 font-serif text-[1.4rem] font-light">
                    <span className={`h-px w-3 shrink-0 translate-y-[-5px] ${col.mark}`} aria-hidden />
                    {it}
                  </li>
                ))}
              </ul>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* Questions */}
      <Section eyebrow="07 · Questions" title="To answer *together.*" tint>
        <p className="copy -mt-6 mb-12 max-w-lg">
          Answer these in your own words, out loud or on paper. The best lines for the site usually come from here.
        </p>
        <ol className="grid gap-x-10 md:grid-cols-2">
          {brand.questions.map((q, i) => (
            <FadeIn as="li" key={q} delay={(i % 2) * 120} className="flex items-baseline gap-6 border-b border-line py-6">
              <span className="label-caps w-5 shrink-0 tabular-nums text-accent-deep">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-serif text-[1.35rem] font-light italic leading-snug">{q}</span>
            </FadeIn>
          ))}
        </ol>
      </Section>

      {/* Photos + next steps */}
      <Section eyebrow="08 · Next" title="Photos, and *what else.*">
        <div className="grid gap-14 md:grid-cols-2 md:gap-10">
          <FadeIn>
            <p className="label-caps text-muted">Shot list</p>
            <ul className="mt-5 border-t border-ink/15">
              {brand.shotList.map((s) => (
                <li key={s} className="flex items-baseline gap-4 border-b border-line py-4 text-[0.95rem] font-light">
                  <span className="h-px w-3 shrink-0 translate-y-[-4px] bg-accent" aria-hidden />
                  {s}
                </li>
              ))}
            </ul>
          </FadeIn>
          <FadeIn delay={150}>
            <p className="label-caps text-muted">Ideas for what comes next</p>
            <ul className="mt-5 border-t border-ink/15">
              {brand.nextSteps.map((s) => (
                <li key={s} className="flex items-baseline gap-4 border-b border-line py-4 text-[0.95rem] font-light">
                  <span className="h-2.5 w-2.5 shrink-0 translate-y-[1px] border border-ink/40" aria-hidden />
                  {s}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </Section>
    </>
  );
}
