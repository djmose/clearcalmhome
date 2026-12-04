import type { Metadata } from "next";
import Image from "next/image";
import FadeIn from "@/components/FadeIn";
import { Button, Container, Eyebrow, Heading } from "@/components/ui";
import { images, services, servicesPage, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description: `Single Room Reset, Whole Home Declutter and Moving & Fresh Starts. Calm, kind decluttering from ${site.name}.`,
};

export default function ServicesPage() {
  const { process, pricing, cta } = servicesPage;

  return (
    <>
      <section className="pt-36 sm:pt-44">
        <Container>
          <div className="animate-fade-up max-w-3xl">
            <Eyebrow>{servicesPage.eyebrow}</Eyebrow>
            <Heading as="h1" className="sm:text-6xl lg:text-[4.6rem]">
              {servicesPage.heading}
            </Heading>
            <p className="mt-8 max-w-xl copy">{servicesPage.intro}</p>
          </div>
        </Container>
        <div className="animate-fade-up relative mt-16 h-[45vh] min-h-[300px] w-full sm:mt-20 sm:h-[60vh]" style={{ animationDelay: "250ms" }}>
          {/* TODO: replace with owner's photo */}
          <Image src={images.servicesHero.src} alt={images.servicesHero.alt} fill priority sizes="100vw" className="object-cover" />
        </div>
      </section>

      <section className="py-24 sm:py-36">
        <Container>
          <div className="space-y-28 sm:space-y-40">
            {services.map((s, i) => (
              <article key={s.slug} id={s.slug} className="scroll-mt-28 grid items-center gap-12 md:grid-cols-12 md:gap-10">
                <FadeIn className={`md:col-span-5 ${i % 2 === 1 ? "md:order-2 md:col-start-8" : ""}`}>
                  <div className="relative aspect-[4/5] w-full">
                    {/* TODO: replace with owner's photo */}
                    <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
                  </div>
                </FadeIn>
                <FadeIn delay={150} className={`md:col-span-6 ${i % 2 === 1 ? "md:order-1 md:col-start-1" : "md:col-start-7"}`}>
                  <span className="label-caps tabular-nums text-accent-deep">0{i + 1}</span>
                  <h2 className="mt-4 font-serif text-4xl font-light leading-tight sm:text-5xl">{s.title}</h2>
                  <p className="mt-6 copy">{s.description}</p>
                  <h3 className="mt-10 label-caps text-ink">{servicesPage.includedLabel}</h3>
                  <ul className="mt-4">
                    {s.included.map((item) => (
                      <li key={item} className="flex items-baseline gap-4 border-b border-line py-3.5 text-[0.95rem] font-light text-ink/90">
                        <span className="h-px w-3 shrink-0 translate-y-[-4px] bg-accent" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                  {s.price && <p className="mt-8 font-serif text-2xl text-accent-deep">{s.price}</p>}
                </FadeIn>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-cream py-28 sm:py-44">
        <Container>
          <FadeIn className="max-w-2xl">
            <Eyebrow>{process.eyebrow}</Eyebrow>
            <Heading>{process.heading}</Heading>
          </FadeIn>
          <ol className="mt-16 border-t border-line">
            {process.steps.map((step, i) => (
              <FadeIn
                as="li"
                key={step.title}
                delay={i * 100}
                className="grid gap-3 border-b border-line py-8 sm:grid-cols-12 sm:gap-10 sm:py-10"
              >
                <span className="label-caps tabular-nums text-accent-deep sm:col-span-1 sm:pt-3">0{i + 1}</span>
                <h3 className="font-serif text-3xl font-light sm:col-span-4">{step.title}</h3>
                <p className="copy sm:col-span-7 sm:pt-2">{step.text}</p>
              </FadeIn>
            ))}
          </ol>

          {/* Pricing: kept quiet, after the steps */}
          <FadeIn className="mt-20 sm:mt-24">
            <Eyebrow>{pricing.eyebrow}</Eyebrow>
            <dl className="mt-8 grid grid-cols-3 border-t border-line">
              {pricing.rates.map((r) => (
                <div key={r.label} className="flex flex-col justify-between border-b border-line py-6 pr-3 sm:py-8">
                  <dt className="label-caps text-muted">{r.label}</dt>
                  <dd className="mt-3 font-serif text-3xl font-light sm:text-4xl">
                    {r.value}
                    <span className="block font-sans text-[0.8rem] font-light text-muted sm:ml-1.5 sm:inline">{r.unit}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 max-w-xl copy">{pricing.note}</p>
          </FadeIn>
        </Container>
      </section>

      <section className="py-28 sm:py-44">
        <Container>
          <FadeIn className="mx-auto max-w-xl text-center">
            <Heading>{cta.heading}</Heading>
            <p className="mt-6 copy">{cta.text}</p>
            <div className="mt-10">
              <Button href="/contact">{cta.button}</Button>
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
