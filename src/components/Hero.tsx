import { m, useReducedMotion } from "motion/react";
import { ArrowRight, MapPin, Clock, FileText } from "lucide-react";
import Grader from "./Grader";
import { profile, stats } from "../data/profile";

export default function Hero() {
  const reduce = useReducedMotion();
  const rise = (d: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] as const } };

  return (
    <section id="top" className="grain relative isolate overflow-hidden bg-[var(--hero)] text-lime-50">
      {/* graph-paper ground, like a printed test report */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[.5]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(230,245,200,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(230,245,200,.06) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage: "radial-gradient(ellipse 90% 70% at 70% 30%, #000 30%, transparent 85%)",
          WebkitMaskImage: "radial-gradient(ellipse 90% 70% at 70% 30%, #000 30%, transparent 85%)",
        }}
      />
      <div aria-hidden className="absolute -right-40 -top-40 -z-10 size-[620px] rounded-full bg-lime-200/[.07] blur-3xl" />

      <div className="wrap pt-[96px] md:pt-[136px]">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <m.p {...rise(0)} className="inline-flex items-center gap-2.5 rounded-full border border-lime-100/20 bg-white/[.05] py-1.5 pl-3 pr-4 text-[14px] font-medium text-lime-100">
              <span className="relative flex size-2.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-lime-200/70" />
                <span className="relative size-2.5 rounded-full bg-lime-200" />
              </span>
              Open to freelance & remote roles<span className="hidden sm:inline"> · {profile.availability}</span>
            </m.p>

            <m.h1 {...rise(0.08)} className="mt-6 text-[clamp(40px,6.4vw,66px)] font-bold leading-[1.02] tracking-[-0.035em]">
              {profile.headline}
            </m.h1>

            <m.p {...rise(0.16)} className="mt-6 max-w-[56ch] text-[17px] leading-relaxed text-lime-50/80 md:text-[18px]">
              <strong className="font-semibold text-lime-50">{profile.role}.</strong> {profile.intro}
            </m.p>

            <m.div {...rise(0.24)} className="mt-8 flex flex-wrap gap-3">
              <a href="#sec-contact" className="btn btn-lime">
                Start a project <ArrowRight className="size-4" />
              </a>
              <a href="#sec-work" className="btn border border-lime-100/30 text-lime-50 hover:border-lime-100/70 hover:bg-white/5">
                See the work
              </a>
              {!__SINGLE_FILE__ && (
                <a href={profile.resume} target="_blank" rel="noopener" className="btn text-lime-50/85 hover:text-lime-50">
                  <FileText className="size-4" /> Résumé
                </a>
              )}
            </m.div>

            <m.ul {...rise(0.3)} className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[14.5px] text-lime-50/70">
              <li className="flex items-center gap-2"><MapPin className="size-4" /> {profile.location}</li>
              <li className="flex items-center gap-2"><Clock className="size-4" /> {profile.timezone}</li>
            </m.ul>
          </div>

          <m.div
            className="relative"
            initial={reduce ? false : { opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div aria-hidden className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(211,236,165,.16),transparent)] blur-2xl" />
            <Grader />
          </m.div>
        </div>

        {/* ruled figure row */}
        <dl className="mt-14 grid grid-cols-2 border-t border-lime-100/15 md:mt-16 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`py-7 pr-4 md:py-9 ${i % 2 ? "pl-5 md:pl-7" : ""} ${i > 0 ? "lg:border-l lg:border-lime-100/15 lg:pl-7" : ""} ${
                i % 2 ? "border-l border-lime-100/15 lg:border-l" : ""
              } ${i > 1 ? "border-t border-lime-100/15 lg:border-t-0" : ""}`}
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="whitespace-nowrap font-display text-[clamp(28px,3.6vw,40px)] font-semibold leading-none tracking-tight text-lime-100 tabular-nums">
                {s.value}
              </dd>
              <dd className="mt-2.5 max-w-[24ch] text-[14px] leading-snug text-lime-50/65">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
