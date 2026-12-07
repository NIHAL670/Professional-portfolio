import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Check, X, RotateCcw, ChevronDown } from "lucide-react";
import { lruChecks, lruRuns } from "../data/profile";

const TOTAL = lruChecks.reduce((s, c) => s + c.w, 0);
const THRESHOLD = 85;
const STEP_MS = 170;

function grade(runIdx: number) {
  const fails = lruRuns[runIdx].failures;
  const earned = lruChecks.reduce((s, c) => s + (fails[c.id] ? 0 : c.w), 0);
  const score = Math.round((earned / TOTAL) * 100);
  const criticalFail = lruChecks.some((c) => c.critical && fails[c.id]);
  const pass = !criticalFail && score >= THRESHOLD;
  const reason = pass
    ? "PASS: all critical checks met, score above 85%."
    : criticalFail
      ? `FAIL: critical check failed [${lruChecks.find((c) => c.critical && fails[c.id])!.id}].`
      : "FAIL: score below the 85% threshold.";
  return { score, pass, reason };
}

/**
 * The hero picture: a replay of the lru_cache calibration run from
 * llm-code-eval-harness. Checks tick in one by one, then the score and verdict land.
 * Cycles through the three sample answers until the visitor picks one.
 */
export default function Grader() {
  const reduce = useReducedMotion();
  const [run, setRun] = useState(1);
  const [shown, setShown] = useState(reduce ? lruChecks.length : 0);
  const [auto, setAuto] = useState(true);
  const [nonce, setNonce] = useState(0);
  const timer = useRef<number | undefined>(undefined);
  const rootRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  // Phones: list only failing checks, with one summary line for the passes.
  const [compact, setCompact] = useState(() => window.matchMedia("(max-width: 639px)").matches);
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const on = () => setCompact(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // Only animate while on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    window.clearTimeout(timer.current);
    if (reduce) { setShown(lruChecks.length); return; }
    if (!visible) return;
    if (shown < lruChecks.length) {
      timer.current = window.setTimeout(() => setShown((n) => n + 1), shown === 0 ? 350 : STEP_MS);
    } else if (auto) {
      timer.current = window.setTimeout(() => { setRun((r) => (r + 1) % lruRuns.length); setShown(0); }, 4200);
    }
    return () => window.clearTimeout(timer.current);
  }, [shown, visible, auto, reduce, run, nonce]);

  const result = useMemo(() => grade(run), [run]);
  const done = shown >= lruChecks.length;
  const fails = lruRuns[run].failures;

  const passedSoFar = lruChecks.slice(0, shown).filter((c) => !fails[c.id]).length;
  const hidePasses = compact && !expanded;

  const pick = (i: number) => { setAuto(false); setRun(i); setShown(reduce ? lruChecks.length : 0); setNonce((n) => n + 1); };

  return (
    <div
      ref={rootRef}
      className="relative overflow-hidden rounded-[22px] border border-white/10 bg-forest-950/80 text-lime-50 shadow-[0_30px_80px_-30px_rgba(0,0,0,.6)] backdrop-blur"
      aria-label="Live demo of my rubric grader scoring three sample LRU cache answers"
      role="figure"
    >
      {/* window bar */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-white/10 px-4 py-3 sm:px-5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-coral-500/90" />
          <span className="size-2.5 rounded-full bg-lime-200/70" />
          <span className="size-2.5 rounded-full bg-white/25" />
        </div>
        <p className="font-mono text-[12.5px] text-lime-100/75">
          evalkit grade <span className="text-lime-100">tasks/lru_cache</span>
        </p>
      </div>

      {/* sample picker */}
      <div className="flex gap-1.5 overflow-x-auto px-4 pt-4 sm:px-5" role="group" aria-label="Choose a sample model answer">
        {lruRuns.map((r, i) => (
          <button
            key={r.file}
            aria-pressed={run === i}
            onClick={() => pick(i)}
            className={`min-h-[36px] shrink-0 rounded-full px-3.5 text-[13px] font-medium transition-colors ${
              run === i ? "bg-lime-100 text-forest-900" : "bg-white/[.06] text-lime-100/80 hover:bg-white/[.12]"
            }`}
          >
            {r.label}
          </button>
        ))}
        <button
          onClick={() => pick(run)}
          className="ml-auto grid size-9 shrink-0 place-items-center rounded-full bg-white/[.06] text-lime-100/80 hover:bg-white/[.12]"
          aria-label="Replay this run"
          title="Replay"
        >
          <RotateCcw className="size-4" />
        </button>
      </div>

      <p className="px-4 pt-3 font-mono text-[12.5px] text-lime-100/60 sm:px-5">
        {lruRuns[run].file} <span className="text-lime-100/40">· {lruRuns[run].note}</span>
      </p>

      {/* checks */}
      <ol className="mt-3 space-y-[3px] px-4 font-mono text-[12.5px] leading-[1.5] sm:px-5" aria-live="polite">
        {lruChecks.map((c, i) => {
          const on = i < shown;
          const f = fails[c.id];
          return (
            <li
              key={c.id + run + nonce}
              className={`transition-opacity duration-300 ${on ? "opacity-100" : "opacity-0"} ${hidePasses && !f ? "hidden" : ""} ${hidePasses && f && !on ? "hidden" : ""}`}
              aria-hidden={!on}
            >
              <div className="flex items-start gap-2">
                <span className={`mt-[3px] grid size-[15px] shrink-0 place-items-center rounded-[4px] ${f ? "bg-coral-500 text-forest-950" : "bg-lime-200 text-forest-950"}`}>
                  {f ? <X className="size-3" strokeWidth={3} /> : <Check className="size-3" strokeWidth={3} />}
                </span>
                <span className={`flex-1 break-all ${f ? "text-coral-400" : "text-lime-50/90"}`}>{c.id}</span>
                <span className="hidden w-[86px] shrink-0 text-lime-100/45 sm:inline">{c.cat}</span>
                <span className="w-[42px] shrink-0 text-right text-lime-100/45">w={c.w}</span>
                <span className={`w-[14px] shrink-0 text-right ${c.critical ? "text-lime-200" : "text-transparent"}`} title={c.critical ? "critical" : undefined}>
                  {c.critical ? "◆" : "·"}
                </span>
              </div>
              {f && on && <p className="pl-[23px] text-[12px] text-coral-400/85">→ {f}</p>}
            </li>
          );
        })}
      </ol>
      {compact && (
        <button
          type="button"
          onClick={() => setExpanded((x) => !x)}
          aria-expanded={expanded}
          className="mx-4 mt-2 flex min-h-[40px] w-[calc(100%-32px)] items-center gap-2 rounded-lg bg-white/[.05] px-3 text-left font-mono text-[12.5px] text-lime-50/80"
        >
          <span className="grid size-[15px] shrink-0 place-items-center rounded-[4px] bg-lime-200 text-forest-950">
            <Check className="size-3" strokeWidth={3} />
          </span>
          <span className="flex-1 tabular-nums">
            {expanded ? "Hide passing checks" : `${passedSoFar} check${passedSoFar === 1 ? "" : "s"} passed${done ? " · show" : ""}`}
          </span>
          <ChevronDown className={`size-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
        </button>
      )}

      {/* verdict */}
      <div className="mt-4 border-t border-white/10 px-4 py-4 sm:px-5">
        <div className="flex items-center gap-3">
          <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-white/10">
            <div
              className={`absolute inset-y-0 left-0 rounded-full transition-[width] duration-700 ease-out ${result.pass ? "bg-lime-200" : "bg-coral-500"}`}
              style={{ width: done ? `${result.score}%` : "0%" }}
            />
            <div className="absolute inset-y-[-2px] w-[2px] bg-lime-50/70" style={{ left: `${THRESHOLD}%` }} title="85% threshold" />
          </div>
          <span className="w-[44px] text-right font-mono text-[15px] tabular-nums">{done ? `${result.score}%` : "··"}</span>
          <span
            className={`min-w-[58px] rounded-md px-2 py-1 text-center font-mono text-[12.5px] font-medium transition-colors ${
              !done ? "bg-white/10 text-lime-100/50" : result.pass ? "bg-lime-200 text-forest-950" : "bg-coral-500 text-forest-950"
            }`}
          >
            {done ? (result.pass ? "PASS" : "FAIL") : "RUN"}
          </span>
        </div>
        <p className={`mt-2 min-h-[20px] font-mono text-[12px] text-lime-100/65 transition-opacity ${done ? "opacity-100" : "opacity-0"}`}>
          {result.reason}
        </p>
      </div>

      <p className="border-t border-white/10 px-4 py-2.5 text-[12px] text-lime-100/50 sm:px-5">
        Replay of the calibration run in my open-source <span className="text-lime-100/75">llm-code-eval-harness</span>. ◆ marks a critical check.
      </p>
    </div>
  );
}
