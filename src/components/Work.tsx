import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { ArrowUpRight, X, Lock } from "lucide-react";
import { projects, type Category, type Project } from "../data/profile";
import { ProjectVisual } from "./Visuals";
import { SectionHead, ExtLink } from "./ui";

const FILTERS: ("All" | Category)[] = ["All", "Evaluation", "Machine learning", "Full-stack"];

function Metrics({ p, size = "sm" }: { p: Project; size?: "sm" | "lg" }) {
  return (
    <dl className={`grid grid-cols-3 gap-3 border-t border-[var(--line)] ${size === "lg" ? "pt-5" : "pt-4"}`}>
      {p.metrics.map((m) => (
        <div key={m.label}>
          <dd className={`whitespace-nowrap font-display font-semibold leading-none tracking-tight tabular-nums ${size === "lg" ? "text-[26px]" : "text-[21px]"}`}>
            {m.value}
          </dd>
          <dt className="mt-1.5 text-[13px] leading-snug text-[var(--ink-faint)]">{m.label}</dt>
        </div>
      ))}
    </dl>
  );
}

function Links({ p }: { p: Project }) {
  if (!p.links.length && p.note)
    return (
      <span className="inline-flex items-center gap-1.5 text-[13.5px] text-[var(--ink-faint)]">
        <Lock className="size-3.5" /> Under NDA
      </span>
    );
  return (
    <>
      {p.links.map((l) => (
        <ExtLink
          key={l.href}
          href={l.href}
          className="inline-flex min-h-[44px] items-center gap-1 rounded-full px-1 text-[14.5px] font-medium text-[var(--ink)] underline-offset-4 hover:underline"
        >
          {l.label} <ArrowUpRight className="size-4" />
        </ExtLink>
      ))}
    </>
  );
}

function FeaturedCard({ p, wide, onOpen }: { p: Project; wide: boolean; onOpen: () => void }) {
  return (
    <article className={`card lift flex h-full flex-col gap-6 p-4 sm:p-5 ${wide ? "lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-stretch" : ""}`}>
      <div className={`${wide ? "min-h-[280px]" : "min-h-[260px]"}`}>
        <ProjectVisual kind={p.visual} />
      </div>
      <div className="flex flex-1 flex-col px-1 pb-1 sm:px-2">
        <p className="text-[13.5px] font-medium text-[var(--ink-faint)]">{p.kicker}</p>
        <h3 className="mt-1.5 text-[25px] font-semibold leading-tight">{p.title}</h3>
        <p className="mt-3 text-[15.5px] text-[var(--ink-soft)]">{p.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {p.stack.slice(0, 4).map((s) => <li key={s} className="chip">{s}</li>)}
        </ul>
        <div className="mt-auto pt-6"><Metrics p={p} /></div>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1">
          <button onClick={onOpen} className="btn min-h-[44px] bg-[var(--accent)] px-5 text-[14.5px] text-[var(--accent-ink)] hover:opacity-90">
            Read case study
          </button>
          <Links p={p} />
        </div>
      </div>
    </article>
  );
}

function CompactCard({ p, onOpen }: { p: Project; onOpen: () => void }) {
  return (
    <article className="card lift flex h-full flex-col p-4 sm:p-5">
      <div className="h-[210px]"><ProjectVisual kind={p.visual} /></div>
      <div className="flex flex-1 flex-col px-1 pb-1 pt-5 sm:px-2">
      <p className="text-[13.5px] font-medium text-[var(--ink-faint)]">{p.kicker}</p>
      <h3 className="mt-1.5 text-[21px] font-semibold leading-tight">{p.title}</h3>
      <p className="mt-2.5 text-[15px] text-[var(--ink-soft)]">{p.summary}</p>
      <div className="mt-auto pt-5"><Metrics p={p} /></div>
      <div className="mt-3 flex flex-wrap items-center gap-x-4">
        <button onClick={onOpen} className="inline-flex min-h-[44px] items-center text-[14.5px] font-semibold text-[var(--ink)] underline decoration-[var(--line)] decoration-2 underline-offset-4 hover:decoration-[var(--ink)]">
          Case study
        </button>
        <Links p={p} />
      </div>
      </div>
    </article>
  );
}

function CaseStudy({ p, onClose }: { p: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (p && !d.open) d.showModal();
    if (!p && d.open) d.close();
  }, [p]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto max-h-[min(92dvh,900px)] w-[min(820px,calc(100vw-24px))] rounded-[24px] border border-[var(--line)] bg-[var(--bg)] p-0 text-[var(--ink)] shadow-2xl backdrop:bg-black/55 backdrop:backdrop-blur-sm"
      aria-labelledby="cs-title"
    >
      {p && (
        <div className="p-6 sm:p-9">
          <div className="flex items-start gap-4">
            <div className="flex-1">
              <p className="text-[13.5px] font-medium text-[var(--ink-faint)]">{p.kicker}</p>
              <h3 id="cs-title" className="mt-1.5 text-[clamp(26px,4vw,36px)] font-bold leading-[1.08]">{p.title}</h3>
            </div>
            <button onClick={onClose} autoFocus className="grid size-11 shrink-0 place-items-center rounded-full border border-[var(--line)] hover:bg-[var(--bg-soft)]" aria-label="Close case study">
              <X className="size-5" />
            </button>
          </div>

          <div className="mt-6 min-h-[220px]"><ProjectVisual kind={p.visual} /></div>

          <div className="mt-7 grid gap-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
            <div>
              <h4 className="text-[15px] font-semibold">The problem</h4>
              <p className="mt-2 text-[15.5px] text-[var(--ink-soft)]">{p.problem}</p>
              <h4 className="mt-6 text-[15px] font-semibold">Outcome</h4>
              <p className="mt-2 text-[15.5px] text-[var(--ink-soft)]">{p.outcome}</p>
            </div>
            <div>
              <h4 className="text-[15px] font-semibold">What I built</h4>
              <ul className="mt-2 space-y-2.5">
                {p.built.map((b) => (
                  <li key={b} className="flex gap-3 text-[15.5px] text-[var(--ink-soft)]">
                    <span aria-hidden className="mt-[9px] size-1.5 shrink-0 rounded-full bg-coral-500" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8"><Metrics p={p} size="lg" /></div>

          <ul className="mt-6 flex flex-wrap gap-1.5">
            {p.stack.map((s) => <li key={s} className="chip">{s}</li>)}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--line)] pt-5">
            <Links p={p} />
            {p.note && <p className="text-[13.5px] text-[var(--ink-faint)]">{p.note}</p>}
          </div>
        </div>
      )}
    </dialog>
  );
}

export default function Work() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [open, setOpen] = useState<Project | null>(null);
  const reduce = useReducedMotion();

  // Open a case study from the URL hash, e.g. #ironwall-ai
  useEffect(() => {
    const fromHash = () => {
      const p = projects.find((x) => x.id === location.hash.slice(1));
      if (p) setOpen(p);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const list = projects.filter((p) => filter === "All" || p.category === filter);
  const featured = list.filter((p) => p.featured);
  const rest = list.filter((p) => !p.featured);
  const anim = reduce
    ? {}
    : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -8 }, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const } };

  return (
    <section id="sec-work" className="band dots border-t border-[var(--line)] bg-[var(--bg-soft)]/60" aria-labelledby="work-h">
      <div className="wrap">
        <SectionHead
          id="work-h"
          title="Selected work"
          lede="Evaluation systems first, because that's where I go deepest, then the ML and product builds behind them. Each case study says what I built and what the numbers showed."
        />

        <div className="-mx-1 mb-8 flex gap-2 overflow-x-auto px-1 pb-1" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => {
            const n = f === "All" ? projects.length : projects.filter((p) => p.category === f).length;
            return (
              <button
                key={f}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`min-h-[44px] shrink-0 rounded-full border px-4 text-[14.5px] font-medium transition-colors ${
                  filter === f
                    ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                    : "border-[var(--line)] bg-[var(--card)] text-[var(--ink-soft)] hover:border-[var(--ink-faint)]"
                }`}
              >
                {f} <span className="ml-1 opacity-60">{n}</span>
              </button>
            );
          })}
        </div>

        <p className="sr-only" aria-live="polite">Showing {list.length} project{list.length === 1 ? "" : "s"}</p>
        {featured.length > 0 && (
          <div className="grid gap-5 lg:grid-cols-2">
            <AnimatePresence mode="wait" initial={false}>
              {featured.map((p, i) => {
                const wide = featured.length % 2 === 1 && i === featured.length - 1;
                return (
                  <m.div key={p.id} {...anim} className={wide ? "lg:col-span-2" : ""}>
                    <FeaturedCard p={p} wide={wide} onOpen={() => setOpen(p)} />
                  </m.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}

        {rest.length > 0 && (
          <div className={`grid gap-5 md:grid-cols-2 lg:grid-cols-3 ${featured.length ? "mt-5" : ""}`}>
            <AnimatePresence mode="wait" initial={false}>
              {rest.map((p) => (
                <m.div key={p.id} {...anim}>
                  <CompactCard p={p} onOpen={() => setOpen(p)} />
                </m.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        <p className="mt-8 text-[15px] text-[var(--ink-soft)]">
          More on{" "}
          <ExtLink href="https://github.com/NIHAL670" className="font-medium text-[var(--ink)] underline underline-offset-4">GitHub</ExtLink>{" "}
          and{" "}
          <ExtLink href="https://huggingface.co/NIHAL670" className="font-medium text-[var(--ink)] underline underline-offset-4">Hugging Face</ExtLink>.
        </p>
      </div>

      <CaseStudy p={open} onClose={() => { setOpen(null); if (projects.some((x) => "#" + x.id === location.hash)) history.replaceState(null, "", location.pathname + location.search); }} />
    </section>
  );
}
