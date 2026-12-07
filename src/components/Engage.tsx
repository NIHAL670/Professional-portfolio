import { ArrowRight, Check } from "lucide-react";
import { engagements, workSteps, goodToKnow } from "../data/profile";
import { Reveal, SectionHead, requestQuote } from "./ui";

export default function Engage() {
  return (
    <section id="sec-process" className="band" aria-labelledby="engage-h">
      <div className="wrap">
        <SectionHead
          id="engage-h"
          title="Working together"
          lede="Three ways to engage, depending on whether you need steady hours, a defined deliverable, or a whole build."
        />

        {/* engagement types */}
        <div className="grid gap-4 md:grid-cols-3">
          {engagements.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.06}>
              <article className={`flex h-full flex-col rounded-[20px] border p-6 md:p-7 ${
                i === 0 ? "border-[var(--tint-line)] bg-[var(--tint)] shadow-[var(--shadow)]" : "card"
              }`}>
                <h3 className="text-[21px] font-semibold leading-tight">{e.title}</h3>
                <p className={`mt-2 text-[15px] ${"text-[var(--ink-soft)]"}`}>{e.bestFor}</p>
                <p className="mt-6 flex items-baseline gap-1.5">
                  {e.price ? (
                    <>
                      {e.price.startsWith("From ") && (
                        <span className={`text-[15px] font-medium ${"text-[var(--ink-faint)]"}`}>From</span>
                      )}
                      <span className="whitespace-nowrap font-display text-[38px] font-semibold leading-none tracking-tight tabular-nums">{e.price.replace(/^From /, "")}</span>
                      <span className={`text-[15px] ${"text-[var(--ink-faint)]"}`}>{e.unit}</span>
                    </>
                  ) : (
                    <span className="font-display text-[26px] font-semibold leading-none tracking-tight">Quoted on scope</span>
                  )}
                </p>
                <ul className={`mt-6 space-y-2.5 border-t pt-5 ${i === 0 ? "border-[var(--tint-line)]" : "border-[var(--line)]"}`}>
                  {e.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5 text-[15px]">
                      <Check className={`mt-[3px] size-4 shrink-0 ${"text-[var(--accent)]"}`} strokeWidth={2.5} />
                      <span className={"text-[var(--ink-soft)]"}>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex-1" />
                <a
                  href="#sec-contact"
                  onClick={() => requestQuote(e.title)}
                  className={`btn w-full ${
                    i === 0 ? "mt-8 bg-[var(--accent)] text-[var(--accent-ink)] shadow-[0_10px_24px_-12px_rgba(0,70,60,.6)] hover:opacity-90" : "mt-8 border border-[var(--line)] hover:border-[var(--ink-faint)]"
                  }`}
                >
                  Get a quote <ArrowRight className="size-4" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        {/* process */}
        <Reveal className="mt-16 md:mt-20">
          <h3 className="text-[24px] font-semibold">How a project runs</h3>
        </Reveal>
        <ol className="relative mt-8 grid gap-8 md:grid-cols-4 md:gap-6">
          <span aria-hidden className="absolute left-[19px] top-[20px] bottom-[20px] w-px bg-[var(--line)] md:inset-x-[20px] md:bottom-auto md:top-[19px] md:h-px md:w-auto" />
          {workSteps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.07}>
              <li className="relative flex gap-5 md:block">
                <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full border border-[var(--line)] bg-[var(--bg)] font-display text-[16px] font-semibold tabular-nums">
                  {i + 1}
                </span>
                <div className="md:mt-5">
                  <h4 className="text-[17px] font-semibold">{s.title}</h4>
                  <p className="mt-1.5 max-w-[34ch] text-[15px] text-[var(--ink-soft)]">{s.body}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>

        {/* good to know */}
        <Reveal>
          <dl className="mt-16 grid gap-px overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--line)] sm:grid-cols-3 md:mt-20">
            {goodToKnow.map((g) => (
              <div key={g.label} className="bg-[var(--card)] p-5 md:p-6">
                <dt className="text-[13.5px] font-medium text-[var(--ink-faint)]">{g.label}</dt>
                <dd className="mt-1 text-[16px] font-medium">{g.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
