import Image from "next/image";
import Link from "next/link";
import BeforeAfter from "@/components/BeforeAfter";
import FadeIn from "@/components/FadeIn";
import { Button, Container, Eyebrow, Heading, rich } from "@/components/ui";
import { home, images, services, site } from "@/content/site";

export default function Home() {
  const { hero, philosophy, method, feel, beforeAfter, testimonials, finalCta } = home;

  return (
    <>
      {/* 1. Hero */}
      <section className="pt-32 sm:pt-36">
        <Container>
          <div className="animate-fade-up">
            <p className="label-caps flex items-center justify-between border-b border-line pb-5 text-muted">
              <span>{hero.kicker}</span>
              <span className="hidden sm:inline">{site.location}</span>
            </p>
            <div className="mt-12 grid gap-10 sm:mt-14 lg:grid-cols-12 lg:items-end lg:gap-10">
              <h1 className="whitespace-pre-line font-serif text-[2.75rem] font-light leading-[0.98] tracking-[-0.025em] min-[400px]:text-[3.1rem] sm:text-7xl lg:col-span-8 lg:text-[5.75rem]">
                {rich(hero.heading)}
              </h1>
              <div className="lg:col-span-4 lg:pb-3">
                <p className="copy max-w-sm">{hero.subheading}</p>
                <div className="mt-8">
                  <Button href="/contact">{hero.cta}</Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
        <div
          className="animate-fade-up relative mt-14 h-[58vh] min-h-[360px] w-full sm:mt-16 sm:h-[74vh]"
          style={{ animationDelay: "300ms" }}
        >
          {/* TODO: replace with owner's photo */}
          <Image src={images.hero.src} alt={images.hero.alt} fill priority sizes="100vw" className="object-cover" />
        </div>
      </section>

      {/* 2. Philosophy */}
      <section className="py-28 sm:py-44">
        <Container>
          <div className="grid gap-16 md:grid-cols-12 md:gap-10">
            <FadeIn className="md:col-span-6 lg:col-span-5 md:self-center">
              <Eyebrow>{philosophy.eyebrow}</Eyebrow>
              <Heading>{philosophy.heading}</Heading>
              <div className="mt-10 space-y-8">
                {philosophy.paragraphs.map((sentences, i) => (
                  <p key={i} className="copy max-w-md">
                    {sentences.join(" ")}
                  </p>
                ))}
              </div>
            </FadeIn>
            <FadeIn delay={200} className="md:col-span-5 md:col-start-8">
              <div className="relative aspect-[4/5] w-full">
                {/* TODO: replace with owner's photo */}
                <Image src={images.philosophy.src} alt={images.philosophy.alt} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* 3. Method */}
      <section className="bg-cream py-28 sm:py-44">
        <Container>
          <FadeIn className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-6">
              <Eyebrow>{method.eyebrow}</Eyebrow>
              <Heading>{method.heading}</Heading>
            </div>
            <p className="copy max-w-md md:col-span-5 md:col-start-8">{method.intro}</p>
          </FadeIn>
          <ol className="mt-20 grid border-t border-ink/15 md:grid-cols-3">
            {method.steps.map((step, i) => (
              <FadeIn
                as="li"
                key={step.title}
                delay={i * 180}
                className="border-b border-line py-10 md:border-b-0 md:border-l md:px-10 md:pt-12 md:pb-2 md:first:border-l-0 md:first:pl-0 md:last:pr-0"
              >
                <span className="label-caps tabular-nums text-accent-deep">{step.number}</span>
                <h3 className="mt-6 font-serif text-[2.6rem] font-light leading-none tracking-[-0.02em]">{step.title}</h3>
                <p className="copy mt-6">{step.text}</p>
              </FadeIn>
            ))}
          </ol>
        </Container>
      </section>

      {/* 4. Services */}
      <section className="py-28 sm:py-44">
        <Container>
          <FadeIn className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>{home.services.eyebrow}</Eyebrow>
              <Heading>{home.services.heading}</Heading>
            </div>
            <Button href="/services" variant="text">
              {home.services.cta}
            </Button>
          </FadeIn>
          <div className="mt-16 grid gap-16 md:grid-cols-3 md:gap-8">
            {services.map((s, i) => (
              <FadeIn as="article" key={s.slug} delay={i * 180}>
                <Link href={`/services#${s.slug}`} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden bg-cream">
                    {/* TODO: replace with owner's photo */}
                    <Image
                      src={s.image.src}
                      alt={s.image.alt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-[2s] ease-out group-hover:scale-[1.025]"
                    />
                  </div>
                  <div className="mt-7 flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-[1.85rem] font-light leading-tight tracking-[-0.01em]">{s.title}</h3>
                    <span className="label-caps tabular-nums text-muted">0{i + 1}</span>
                  </div>
                  <p className="copy mt-3">{s.short}</p>
                  {s.price && <p className="label-caps mt-6 border-t border-line pt-4 text-accent-deep">{s.price}</p>}
                </Link>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. How you'll feel */}
      <section className="bg-cream py-28 sm:py-44">
        <Container>
          <div className="grid gap-14 md:grid-cols-12">
            <FadeIn className="md:col-span-5">
              <Eyebrow>{feel.eyebrow}</Eyebrow>
              <Heading>{feel.heading}</Heading>
            </FadeIn>
            <ul className="border-t border-ink/15 md:col-span-6 md:col-start-7">
              {feel.outcomes.map((o, i) => (
                <FadeIn
                  as="li"
                  key={o}
                  delay={i * 90}
                  className="flex items-baseline gap-8 border-b border-line py-5"
                >
                  <span className="label-caps w-5 shrink-0 tabular-nums text-muted">0{i + 1}</span>
                  <span className="font-serif text-[1.45rem] font-light sm:text-[1.65rem]">{o}</span>
                </FadeIn>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* 6. Before / after */}
      <section className="py-28 sm:py-44">
        <Container>
          <FadeIn className="flex flex-col items-center text-center">
            <Eyebrow>{beforeAfter.eyebrow}</Eyebrow>
            <Heading>{beforeAfter.heading}</Heading>
          </FadeIn>
          <FadeIn delay={150} className="mt-16">
            <BeforeAfter
              before={images.before}
              after={images.after}
              beforeLabel={beforeAfter.beforeLabel}
              afterLabel={beforeAfter.afterLabel}
            />
          </FadeIn>
          <p className="mt-8 text-center text-xs font-light tracking-wide text-muted">{beforeAfter.note}</p>
        </Container>
      </section>

      {/* 7. Testimonials (hidden until real ones are added: home.testimonials.show) */}
      {testimonials.show && (
      <section className="border-t border-line py-28 sm:py-44">
        <Container>
          <FadeIn className="max-w-2xl">
            <Eyebrow>{testimonials.eyebrow}</Eyebrow>
            <Heading>{testimonials.heading}</Heading>
          </FadeIn>
          {/* One review sits on its own, a little wider; two or three sit side by side. */}
          <div
            className={`mt-16 grid gap-14 md:gap-10 ${
              testimonials.items.length === 1 ? "max-w-3xl" : testimonials.items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
            }`}
          >
            {testimonials.items.map((t, i) => (
              <FadeIn as="article" key={i} delay={i * 180} className="border-t border-ink/15 pt-8">
                <blockquote>
                  <p
                    className={`font-serif font-light italic leading-[1.5] ${
                      t.quote.length > 280 ? "text-[1.2rem] sm:text-[1.3rem]" : "text-[1.4rem]"
                    }`}
                  >
                    “{t.quote}”
                  </p>
                  <footer className="mt-8">
                    <span className="block text-sm font-light text-ink">{t.name}</span>
                    {t.detail && <span className="label-caps mt-2 block text-muted">{t.detail}</span>}
                  </footer>
                </blockquote>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>
      )}

      {/* 8. Final CTA */}
      <section className="bg-cream py-32 sm:py-52">
        <Container>
          <FadeIn className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <Heading className="sm:text-6xl lg:text-[4.5rem]">{finalCta.heading}</Heading>
            <p className="copy mx-auto mt-8 max-w-md">{finalCta.text}</p>
            <div className="mt-12">
              <Button href="/contact">{finalCta.cta}</Button>
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
