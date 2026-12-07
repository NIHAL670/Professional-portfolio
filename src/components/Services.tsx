import { ListChecks, FlaskConical, ScanSearch, ShieldCheck, Brain, Layers } from "lucide-react";
import { services, type Service } from "../data/profile";
import { Reveal, SectionHead } from "./ui";

const ICONS: Record<Service["icon"], typeof ListChecks> = {
  rubric: ListChecks,
  task: FlaskConical,
  review: ScanSearch,
  verifier: ShieldCheck,
  ml: Brain,
  web: Layers,
};

/** Evaluation work leads as the core offer; engineering sits beside it as support. */
export default function Services() {
  const core = services.filter((s) => s.group === "evaluation");
  const also = services.filter((s) => s.group === "engineering");

  return (
    <section id="sec-services" className="band" aria-labelledby="services-h">
      <div className="wrap">
        <SectionHead
          id="services-h"
          title="Where I can help your team"
          lede="Short engagements or ongoing contracts. I work async, write things down, and report what the evidence says, including when it says a metric is wrong."
        />

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
          <Reveal>
            <div className="grain relative isolate h-full overflow-hidden rounded-[24px] bg-[var(--hero)] p-6 text-lime-50 shadow-[var(--shadow-lift)] sm:p-8 md:p-10">
              <div
                aria-hidden
                className="absolute inset-0 -z-10 opacity-60"
                style={{
                  backgroundImage: "linear-gradient(rgba(230,245,200,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(230,245,200,.05) 1px, transparent 1px)",
                  backgroundSize: "36px 36px",
                  maskImage: "linear-gradient(160deg, #000, transparent 70%)",
                  WebkitMaskImage: "linear-gradient(160deg, #000, transparent 70%)",
                }}
              />
              <div aria-hidden className="absolute -right-24 -top-24 -z-10 size-[340px] rounded-full bg-lime-200/[.07] blur-3xl" />
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="text-[26px] font-semibold leading-tight">AI evaluation</h3>
                <p className="text-[14.5px] text-lime-50/65">My core work for the last two years</p>
              </div>
              <div className="mt-8 grid gap-x-10 gap-y-9 sm:grid-cols-2">
                {core.map((s) => {
                  const Icon = ICONS[s.icon];
                  return (
                    <article key={s.title}>
                      <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-b from-lime-50 to-lime-200 text-forest-900 shadow-[inset_0_1px_0_rgba(255,255,255,.6)]">
                        <Icon className="size-5" strokeWidth={2} />
                      </span>
                      <h4 className="mt-4 font-display text-[19px] font-semibold leading-snug">{s.title}</h4>
                      <p className="mt-2 text-[15px] leading-relaxed text-lime-50/78">{s.body}</p>
                      <p className="mt-3 text-[13.5px] leading-relaxed text-lime-200/90">{s.deliverables.join(" · ")}</p>
                    </article>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="card flex h-full flex-col p-6 sm:p-8">
              <h3 className="text-[22px] font-semibold leading-tight">Engineering</h3>
              <p className="mt-1.5 text-[14.5px] text-[var(--ink-faint)]">The systems around the models</p>
              <div className="mt-6 flex flex-1 flex-col divide-y divide-[var(--line)]">
                {also.map((s) => {
                  const Icon = ICONS[s.icon];
                  return (
                    <article key={s.title} className="flex flex-1 flex-col py-6 first:pt-0 last:pb-0">
                      <div className="flex items-center gap-3">
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--accent)] text-[var(--accent-ink)]">
                          <Icon className="size-[18px]" strokeWidth={2} />
                        </span>
                        <h4 className="font-display text-[18px] font-semibold leading-snug">{s.title}</h4>
                      </div>
                      <p className="mt-3 text-[15px] text-[var(--ink-soft)]">{s.body}</p>
                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {s.deliverables.map((d) => <li key={d} className="chip">{d}</li>)}
                      </ul>
                    </article>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
