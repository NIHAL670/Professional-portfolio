import { testimonials } from "../data/profile";
import { Reveal, SectionHead, ExtLink } from "./ui";

/** Renders only when src/data/profile.ts has real quotes in `testimonials`. */
export default function Testimonials() {
  if (!testimonials.length) return null;
  const [lead, ...rest] = testimonials;

  return (
    <section id="sec-kind-words" className="band" aria-labelledby="kind-h">
      <div className="wrap">
        <SectionHead id="kind-h" title="What people I've worked with say" />
        <div className={`grid gap-4 ${rest.length ? "lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]" : ""}`}>
          <Reveal>
            <figure className="grain flex h-full flex-col overflow-hidden rounded-[24px] bg-[var(--hero)] p-7 text-lime-50 md:p-10">
              <span aria-hidden className="font-display text-[64px] leading-[.6] text-lime-200">“</span>
              <blockquote className="mt-4 font-display text-[clamp(21px,2.4vw,27px)] font-medium leading-snug tracking-tight">
                {lead.quote}
              </blockquote>
              <figcaption className="mt-auto pt-8 text-[15px]">
                <Person t={lead} dark />
              </figcaption>
            </figure>
          </Reveal>
          {rest.length > 0 && (
            <div className="grid gap-4">
              {rest.map((t, i) => (
                <Reveal key={t.name + i} delay={0.06 * (i + 1)}>
                  <figure className="card flex h-full flex-col p-6 md:p-7">
                    <blockquote className="text-[16.5px] leading-relaxed">“{t.quote}”</blockquote>
                    <figcaption className="mt-auto pt-6 text-[15px]">
                      <Person t={t} />
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Person({ t, dark = false }: { t: (typeof testimonials)[number]; dark?: boolean }) {
  const name = <span className="font-semibold">{t.name}</span>;
  return (
    <>
      {t.href ? <ExtLink href={t.href} className="underline-offset-4 hover:underline">{name}</ExtLink> : name}
      <span className={`block text-[14px] ${dark ? "text-lime-50/65" : "text-[var(--ink-faint)]"}`}>
        {t.title}, {t.org}
      </span>
    </>
  );
}
