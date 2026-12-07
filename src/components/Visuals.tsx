import type { Project } from "../data/profile";

/* Small pictures drawn from each project's real numbers. Colours come from theme
   variables so they read in light and dark. */

const box = "relative h-full w-full rounded-2xl bg-[var(--bg-soft)] p-5 sm:p-6";

function Dnssec() {
  const steps = ["Untrusted server", "DNSSEC", "ZONEMD", "TSIG", "Zone accepted"];
  return (
    <div className={`${box} flex flex-col`}>
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-2 text-[12.5px] font-medium">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-1.5">
            <span
              className={`whitespace-nowrap rounded-full px-2.5 py-1 ${
                i === 0 ? "border border-dashed border-coral-500 text-[var(--coral-ink)]" : i === steps.length - 1 ? "bg-[var(--accent)] text-[var(--accent-ink)]" : "border border-[var(--line)] bg-[var(--card)]"
              }`}
            >
              {s}
            </span>
            {i < steps.length - 1 && <span aria-hidden className="text-[var(--ink-faint)]">→</span>}
          </li>
        ))}
      </ol>
      <div className="mt-auto pt-6">
        <div className="max-w-[330px] grid grid-cols-[repeat(17,minmax(0,1fr))] gap-[4px]" aria-hidden>
          {Array.from({ length: 170 }, (_, i) => (
            <span key={i} className="aspect-square rounded-[3px] bg-[var(--accent)]" style={{ opacity: 0.72 + ((i * 37) % 29) / 100 }} />
          ))}
        </div>
        <p className="mt-3 text-[13px] text-[var(--ink-soft)]">
          <strong className="font-semibold text-[var(--ink)]">170 of 170</strong> defect mutants caught by the verifier
        </p>
      </div>
    </div>
  );
}

const CALIB = [
  { t: "intervals", r: "reference", s: 100 },
  { t: "intervals", r: "correct", s: 100 },
  { t: "intervals", r: "touching bug", s: 59 },
  { t: "intervals", r: "O(n²), mutates", s: 79 },
  { t: "lru_cache", r: "reference", s: 100 },
  { t: "lru_cache", r: "correct", s: 100 },
  { t: "lru_cache", r: "no refresh", s: 55 },
  { t: "lru_cache", r: "O(n) scan", s: 87 },
];

function Harness() {
  return (
    <div className={box}>
      <p className="mb-3 text-[13px] font-medium text-[var(--ink-soft)]">Calibration suite: score and verdict per sample answer</p>
      <div className="relative space-y-[7px]">
        {CALIB.map((c) => {
          const pass = c.s === 100;
          return (
            <div key={c.t + c.r} className="grid grid-cols-[minmax(0,118px)_minmax(0,1fr)_34px] items-center gap-2.5 text-[12.5px]">
              <span className="truncate text-[var(--ink-soft)]">{c.r}</span>
              <span className="relative h-[13px] rounded-[4px] bg-[var(--line)]/60">
                <span className={`absolute inset-y-0 left-0 rounded-[4px] ${pass ? "bg-[var(--accent)]" : "bg-coral-500"}`} style={{ width: `${c.s}%` }} />
                <span aria-hidden className="absolute -inset-y-1 left-[85%] w-px bg-[var(--ink)]/50" />
              </span>
              <span className="text-right font-mono tabular-nums">{c.s}%</span>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-[12.5px] text-[var(--ink-faint)]">
        Line marks the 85% bar. The O(n) scan clears it and still fails: O(1) is a critical requirement.
      </p>
    </div>
  );
}

const REWARD = [
  { k: "Search 4×, then correct", v: 1.19, bad: true },
  { k: "Search once, then correct", v: 0.95 },
  { k: "Correct, no search", v: 0.8 },
  { k: "Search 5×, never answer", v: 0.47, bad: true },
  { k: "Search 4×, then wrong", v: 0.44 },
  { k: "Search once, then wrong", v: 0.2 },
];

function Reward() {
  return (
    <div className={box}>
      <p className="mb-3 text-[13px] font-medium text-[var(--ink-soft)]">Episode reward by agent strategy (task-1)</p>
      <div className="space-y-[9px]">
        {REWARD.map((r) => (
          <div key={r.k} className="text-[12.5px]">
            <div className="flex justify-between gap-2">
              <span className={r.bad ? "font-medium text-[var(--coral-ink)]" : "text-[var(--ink-soft)]"}>{r.k}</span>
              <span className="font-mono tabular-nums">{r.v.toFixed(2)}</span>
            </div>
            <span className="mt-1 block h-[7px] rounded-full bg-[var(--line)]/60">
              <span className={`block h-full rounded-full ${r.bad ? "bg-coral-500" : "bg-[var(--accent)]"}`} style={{ width: `${(r.v / 1.2) * 100}%` }} />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Audio() {
  // Deterministic schematic waveform: 30 s of speech, six overlapping 5 s windows.
  const W = 600, H = 120, N = 150;
  const pts = Array.from({ length: N }, (_, i) => {
    const env = 0.35 + 0.65 * Math.abs(Math.sin(i * 0.13) * Math.cos(i * 0.041));
    const spike = i > 62 && i < 70 ? 1.6 : 1;
    const a = Math.min(1, env * spike * (0.55 + 0.45 * Math.abs(Math.sin(i * 1.7))));
    return a * (H / 2 - 6);
  });
  const step = W / N;
  const scores = [0.12, 0.09, 0.81, 0.14, 0.1, 0.08];
  return (
    <div className={`${box} flex flex-col`}>
      <svg viewBox={`0 0 ${W} ${H + 46}`} className="my-auto h-auto w-full" role="img" aria-label="Schematic: six 5-second windows; one spikes on a cough, but the trimmed mean stays low">
        {scores.map((s, i) => {
          const x = i * (W / 6) + 4;
          const w = W / 6 - 8;
          const hi = s > 0.58;
          return (
            <g key={i}>
              <rect x={x} y={0} width={w} height={H} rx="8" fill={hi ? "var(--color-coral-500)" : "var(--accent)"} opacity={hi ? 0.14 : 0.07} />
              <text x={x + w / 2} y={H + 20} textAnchor="middle" fontSize="15" fontFamily="var(--font-mono)" fill={hi ? "var(--coral-ink)" : "var(--ink-soft)"}>
                {s.toFixed(2)}
              </text>
            </g>
          );
        })}
        {pts.map((a, i) => (
          <rect key={i} x={i * step + 0.6} y={H / 2 - a} width={Math.max(1.4, step - 1.4)} height={a * 2} rx="1" fill={i > 62 && i < 70 ? "var(--color-coral-500)" : "var(--accent)"} opacity="0.85" />
        ))}
        <text x="0" y={H + 42} fontSize="13" fill="var(--ink-faint)">chunk scores</text>
      </svg>
      <p className="pt-3 text-[13px] text-[var(--ink-soft)]">
        One window spikes on a cough; the 20% trimmed mean stays low, so the verdict stays <strong className="font-semibold text-[var(--ink)]">human</strong>.
        <span className="text-[var(--ink-faint)]"> Schematic.</span>
      </p>
    </div>
  );
}

function Commerce() {
  const node = "rounded-xl border border-[var(--line)] bg-[var(--card)] px-2.5 py-2 text-center leading-tight";
  const arrow = <span aria-hidden className="text-[var(--ink-faint)]">→</span>;
  return (
    <div className={`${box} flex flex-col justify-center text-[12px]`}>
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-1.5">
        <div className={node}><strong className="block font-semibold">Storefront</strong><span className="text-[var(--ink-faint)]">Next.js 15</span></div>
        {arrow}
        <div className="rounded-xl bg-[var(--accent)] px-2.5 py-2 text-center leading-tight text-[var(--accent-ink)]"><strong className="block font-semibold">REST API</strong><span className="opacity-75">Express · JWT</span></div>
        {arrow}
        <div className="grid gap-1.5">
          <div className={node}>MongoDB</div>
          <div className={node}>Redis</div>
          <div className={node}>Stripe · Razorpay</div>
        </div>
      </div>
      <p className="mt-4 text-center text-[12px] text-[var(--ink-faint)]">26 routes · signature-verified webhooks · 32 tests in CI</p>
    </div>
  );
}

function Agri() {
  const crops = ["Tomato", "Potato", "Rice", "Maize", "Cotton", "Banana"];
  const bars = [
    { k: "Crop recommender, test", v: 89 },
    { k: "Leaf-disease CNNs, validation", v: 92 },
  ];
  return (
    <div className={`${box} flex flex-col justify-center`}>
      <div className="space-y-3">
        {bars.map((b) => (
          <div key={b.k} className="text-[12.5px]">
            <div className="flex justify-between gap-2"><span className="text-[var(--ink-soft)]">{b.k}</span><span className="font-mono tabular-nums">{b.v}%</span></div>
            <span className="mt-1 block h-[8px] rounded-full bg-[var(--line)]/60"><span className="block h-full rounded-full bg-[var(--accent)]" style={{ width: `${b.v}%` }} /></span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[12px] text-[var(--ink-faint)]">Disease detection, 3 classes per crop</p>
      <ul className="mt-2 flex flex-wrap gap-1.5">
        {crops.map((c) => <li key={c} className="rounded-full border border-[var(--line)] bg-[var(--card)] px-2.5 py-0.5 text-[12px]">{c}</li>)}
      </ul>
    </div>
  );
}

function Forecast() {
  // Schematic: 60 days of history (solid) rolled forward recursively (dashed).
  const W = 300, H = 110, n = 60, f = 14;
  const y = (i: number) => 62 - 22 * Math.sin(i / 9) - 10 * Math.sin(i / 3.3) + i * 0.25;
  const hist = Array.from({ length: n }, (_, i) => `${(i / (n + f)) * W},${y(i)}`).join(" ");
  const fc = Array.from({ length: f + 1 }, (_, k) => {
    const i = n - 1 + k;
    return `${(i / (n + f)) * W},${y(n - 1) - k * 1.3 - 4 * Math.sin(k / 3)}`;
  }).join(" ");
  const xSplit = ((n - 1) / (n + f)) * W;
  return (
    <div className={`${box} flex flex-col justify-center`}>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full overflow-visible" role="img" aria-label="Schematic: 60 days of prices, then a dashed recursive forecast">
        <rect x={xSplit} y="0" width={W - xSplit} height={H} rx="6" fill="var(--accent)" opacity="0.07" />
        <polyline points={hist} fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinejoin="round" />
        <polyline points={fc} fill="none" stroke="var(--color-coral-500)" strokeWidth="2.2" strokeDasharray="5 4" strokeLinejoin="round" />
        <text x="2" y={H - 4} fontSize="10.5" fill="var(--ink-faint)">60-day window</text>
        <text x={W - 2} y={H - 4} fontSize="10.5" textAnchor="end" fill="var(--coral-ink)">forecast</text>
        <text x="2" y="10" fontSize="10.5" fill="var(--ink-faint)">Schematic</text>
      </svg>
      <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[12px]">
        <span className="text-[var(--ink-faint)]">Horizon</span>
        {["1 day", "7 days", "30 days"].map((h) => <span key={h} className="rounded-full border border-[var(--line)] bg-[var(--card)] px-2.5 py-0.5">{h}</span>)}
      </div>
    </div>
  );
}

export function ProjectVisual({ kind }: { kind: Project["visual"] }) {
  switch (kind) {
    case "dnssec": return <Dnssec />;
    case "harness": return <Harness />;
    case "reward": return <Reward />;
    case "audio": return <Audio />;
    case "commerce": return <Commerce />;
    case "agri": return <Agri />;
    case "forecast": return <Forecast />;
    default: return null;
  }
}
