import { ArrowUpRight, BookOpen, Award, GraduationCap, Users, Trophy, ListChecks, ShieldCheck, Code2, Brain, Server } from "lucide-react";
import { experience, skills, credentials } from "../data/profile";
import { Reveal, SectionHead, ExtLink } from "./ui";

const CRED_ICON: Record<string, typeof Award> = {
  Publication: BookOpen,
  Certification: Award,
  Education: GraduationCap,
  Leadership: Users,
  "Competitive programming": Trophy,
};

export function Experience() {
  return (
    <section id="sec-experience" className="band" aria-labelledby="exp-h">
      <div className="wrap">
        <SectionHead
          id="exp-h"
          title="Two years inside frontier-model evaluation"
          lede="Contract work for evaluation teams, where every task goes through multi-stage review before it ships."
        />
        <ol>
          {experience.map((e, i) => {
            const current = /present/i.test(e.period);
            const last = i === experience.length - 1;
            return (
              <Reveal key={e.org} delay={i * 0.05}>
                <li className="grid grid-cols-[28px_minmax(0,1fr)] gap-x-4 md:grid-cols-[190px_40px_minmax(0,1fr)] md:gap-x-6">
                  {/* period (desktop) */}
                  <div className="hidden pt-6 text-right md:block">
                    <p className="whitespace-nowrap font-display text-[16px] font-semibold tabular-nums">{e.period}</p>
                    <p className="mt-1 text-[13.5px] text-[var(--ink-faint)]">{e.type}</p>
                  </div>
                  {/* rail */}
                  <div className="relative flex justify-center">
                    {!last && <span aria-hidden className="absolute bottom-0 top-[34px] w-px bg-gradient-to-b from-[var(--tint-line)] to-[var(--line)]" />}
                    <span
                      aria-hidden
                      className={`relative mt-[26px] grid size-[18px] place-items-center rounded-full border-2 ${
                        current ? "border-[var(--accent)] bg-[var(--accent)]" : "border-[var(--tint-line)] bg-[var(--bg)]"
                      }`}
                    >
                      {current && <span className="absolute inset-[-6px] animate-ping rounded-full border border-[var(--accent)] opacity-40" />}
                    </span>
                  </div>
                  {/* content */}
                  <div className={last ? "" : "pb-6 md:pb-8"}>
                    <article className="card p-6 md:p-7">
                      <p className="mb-3 flex flex-wrap items-center gap-x-2 text-[13.5px] md:hidden">
                        <span className="font-semibold tabular-nums">{e.period}</span>
                        <span className="text-[var(--ink-faint)]">· {e.type}</span>
                      </p>
                      <div className="flex items-start gap-4">
                        <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-xl bg-[var(--tint)] font-display text-[15px] font-semibold text-[var(--accent)] ring-1 ring-[var(--tint-line)]">
                          {e.org.replace(/([a-z])([A-Z])/g, "$1 $2").split(/\s+/).map((w) => w[0]).join("").slice(0, 2)}
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-[20px] font-semibold leading-tight md:text-[22px]">{e.role}</h3>
                          <p className="mt-1 text-[15.5px] font-medium text-[var(--ink-soft)]">
                            {e.org}
                            {current && <span className="ml-2 inline-flex items-center rounded-full bg-[var(--tint)] px-2 py-0.5 align-middle text-[12px] font-semibold text-[var(--accent)] ring-1 ring-[var(--tint-line)]">Current</span>}
                          </p>
                        </div>
                      </div>
                      <ul className="mt-5 space-y-2.5">
                        {e.points.map((pt) => (
                          <li key={pt} className="flex gap-3 text-[15.5px] text-[var(--ink-soft)]">
                            <span aria-hidden className="mt-[9px] size-1.5 shrink-0 rounded-full bg-[var(--accent)] opacity-70" />
                            <span className="max-w-[72ch]">{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </div>
                </li>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

const SKILL_ICON = [ListChecks, ShieldCheck, Code2, Brain, Server];

export function Skills() {
  return (
    <section id="sec-skills" className="band border-t border-[var(--line)] bg-[var(--bg-soft)]/60" aria-labelledby="skills-h">
      <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <SectionHead id="skills-h" title="Toolkit" />
          <div className="space-y-7">
            {skills.map((g, i) => (
              <Reveal key={g.group} delay={i * 0.04}>
                <h3 className="flex items-center gap-2.5 font-sans text-[15px] font-semibold tracking-normal">
                  {(() => { const Icon = SKILL_ICON[i] ?? ListChecks; return (
                    <span className="grid size-8 place-items-center rounded-lg bg-[var(--tint)] text-[var(--accent)] ring-1 ring-[var(--tint-line)]"><Icon className="size-4" /></span>
                  ); })()}
                  {g.group}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li key={s} className="rounded-xl border border-[var(--line)] bg-[var(--card)] px-3 py-1.5 text-[14.5px] shadow-[0_1px_2px_rgba(0,53,45,.04)] transition-colors hover:border-[var(--tint-line)] hover:bg-[var(--tint)]">{s}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <Reveal className="mb-10 md:mb-14">
            <h2 className="h2">Credentials</h2>
          </Reveal>
          <ul className="space-y-3">
            {credentials.map((c, i) => {
              const Icon = CRED_ICON[c.kind] ?? Award;
              const inner = (
                <>
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--accent)] text-[var(--accent-ink)]">
                    <Icon className="size-[18px]" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-[13px] font-medium text-[var(--ink-faint)]">{c.kind}</span>
                    <span className="mt-0.5 block text-[15.5px] font-semibold leading-snug">{c.title}</span>
                    <span className="mt-1 block text-[14px] text-[var(--ink-soft)]">{c.meta}</span>
                  </span>
                  {c.href && <ArrowUpRight className="mt-1 size-4 shrink-0 text-[var(--ink-faint)]" />}
                </>
              );
              return (
                <Reveal key={c.title} delay={i * 0.04}>
                  <li>
                    {c.href ? (
                      <ExtLink href={c.href} className="card lift flex gap-4 p-4">{inner}</ExtLink>
                    ) : (
                      <div className="card flex gap-4 p-4">{inner}</div>
                    )}
                  </li>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
