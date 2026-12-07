// ─────────────────────────────────────────────────────────────────────────────
// All portfolio content lives in this one file. Edit text, numbers and links
// here; the components read from it and never hard-code facts.
// Sources: Nihal_Yadav_Resume_2026.pdf and the READMEs on github.com/NIHAL670.
// ─────────────────────────────────────────────────────────────────────────────

export const profile = {
  name: "Nihal Yadav",
  initials: "NY",
  role: "AI Trainer, Code Evaluator & Benchmark Author",
  headline: "I build the tests frontier AI models fail.",
  intro:
    "For over two years I've written agentic coding tasks, sealed verifiers and rubric graders that evaluate frontier LLMs and coding agents at Handshake AI and AfterQuery. I also ship ML systems and full-stack apps end to end.",
  availability: "Available 20–30 hrs/week",
  timezone: "IST, overlapping US hours",
  location: "Ghaziabad, India · Remote",
  email: "ynihal494@gmail.com",
  phone: "+91 63781 55393",
  // WhatsApp: country code + number, digits only. The message is pre-typed in the chat.
  whatsapp: "916378155393",
  whatsappMessage: "Hi Nihal, I found your portfolio and would like to talk about a project.",
  resume: "/Nihal_Yadav_Resume_2026.pdf",
  // Where the contact form posts. Create a free form at formspree.io and paste its
  // endpoint here (or set VITE_FORM_ENDPOINT in .env / your host's env settings).
  // Left empty, the form falls back to opening the visitor's email app.
  formEndpoint: (import.meta.env.VITE_FORM_ENDPOINT as string | undefined) ?? "",
  links: {
    github: "https://github.com/NIHAL670",
    linkedin: "https://linkedin.com/in/nihal-yadav-5131582b8",
    huggingface: "https://huggingface.co/NIHAL670",
    leetcode: "https://leetcode.com/u/Nihal_yadav",
  },
};

export const stats = [
  { value: "12 of 13", label: "benchmark tasks approved through multi-stage review" },
  { value: "170 / 170", label: "defect mutants caught by my DNSSEC verifier" },
  { value: "100+", label: "automated checks per rubric on larger tasks" },
  { value: "1850", label: "LeetCode contest rating, 390+ problems solved" },
];

export const whatsappUrl = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(profile.whatsappMessage)}`;

export type Service = {
  group: "evaluation" | "engineering";
  icon: "rubric" | "task" | "review" | "verifier" | "ml" | "web";
  title: string;
  body: string;
  deliverables: string[];
};

export const services: Service[] = [
  {
    group: "evaluation",
    icon: "rubric",
    title: "LLM evaluation & rubric design",
    body: "Rubrics where every check maps to one requirement, so a score explains why a response passed or failed.",
    deliverables: ["Rubric-based rating", "Response ranking", "Pass/fail justifications", "Failure analysis"],
  },
  {
    group: "evaluation",
    icon: "task",
    title: "Benchmark & agent task authoring",
    body: "Hard, realistic tasks with a precise spec, container, sealed verifier and reference solution, calibrated against live models.",
    deliverables: ["Harbor-format tasks", "Computer-use tasks", "Difficulty calibration", "Spec review"],
  },
  {
    group: "evaluation",
    icon: "review",
    title: "Code review of model output",
    body: "Line-by-line review of model-written Python, JavaScript, C++, C and SQL for correctness, edge cases and complexity.",
    deliverables: ["Bug triage", "Edge-case hunting", "Complexity checks", "Style & safety notes"],
  },
  {
    group: "evaluation",
    icon: "verifier",
    title: "Verifiers & grading harnesses",
    body: "Deterministic graders tested like production code: mutation testing, fault injection, cross-checks against reference tools.",
    deliverables: ["Sandboxed checks", "Mutation testing", "Fault injection", "CI integration"],
  },
  {
    group: "engineering",
    icon: "ml",
    title: "Machine learning engineering",
    body: "Fine-tuning, evaluation and serving: from a 300M-parameter speech model to forecasting and vision pipelines.",
    deliverables: ["PyTorch / TensorFlow", "Hugging Face", "FastAPI serving", "Honest metrics"],
  },
  {
    group: "engineering",
    icon: "web",
    title: "Full-stack product builds",
    body: "Typed, tested web apps with auth, payments and dashboards, deployed with CI and Docker.",
    deliverables: ["Next.js & React", "Node / FastAPI", "Postgres / MongoDB", "Docker & CI"],
  },
];

export type Category = "Evaluation" | "Machine learning" | "Full-stack";

export type Project = {
  id: string;
  title: string;
  kicker: string;
  category: Category;
  featured?: boolean;
  summary: string;
  problem: string;
  built: string[];
  outcome: string;
  metrics: { value: string; label: string }[];
  stack: string[];
  links: { label: string; href: string }[];
  note?: string;
  visual: "dnssec" | "harness" | "reward" | "audio" | "commerce" | "agri" | "forecast";
};

export const projects: Project[] = [
  {
    id: "dnssec-zone-mirror",
    title: "DNSSEC zone-mirror benchmark task",
    kicker: "Expert benchmark task · AfterQuery",
    category: "Evaluation",
    featured: true,
    summary:
      "Agents must repair a tool that mirrors DNS zones from untrusted servers, accepting a zone only after DNSSEC, ZONEMD and TSIG checks.",
    problem:
      "Build a task that frontier coding agents genuinely cannot shortcut, then prove the grader is right before anyone trusts its verdicts.",
    built: [
      "Wrote an 8,900-word specification and made a 64 MiB memory limit on a 500,000-record zone the core challenge.",
      "Built an independent verifier from scratch with a hostile test server and filesystem fault injection.",
      "Cross-checked the verifier against BIND, ldns and Knot, then mutation-tested it.",
      "Ran frontier agents on the task and reviewed failed runs to confirm it was hard but fair.",
    ],
    outcome: "The verifier caught all 170 defect mutants, and the task passed strict multi-stage review.",
    metrics: [
      { value: "170/170", label: "mutants caught" },
      { value: "500k", label: "records in 64 MiB" },
      { value: "8,900", label: "word spec" },
    ],
    stack: ["DNSSEC", "ZONEMD", "TSIG", "Ed25519 / ECDSA / RSA", "Fault injection", "Docker"],
    links: [],
    note: "Client work under NDA: described here, code not public.",
    visual: "dnssec",
  },
  {
    id: "llm-code-eval-harness",
    title: "LLM Code Eval Harness",
    kicker: "Open-source sample of my evaluation approach",
    category: "Evaluation",
    featured: true,
    summary:
      "A small, deterministic rubric grader for model-written code with sandboxed checks, seeded randomized tests and auto-written justifications.",
    problem:
      "A weighted average happily passes an answer that violates the spec. Grades also need to be reproducible and explain themselves.",
    built: [
      "One check per requirement, each run in a fresh isolated subprocess with a timeout.",
      "Critical vs weighted checks: a critical failure fails the response whatever its score.",
      "Seeded randomized comparison against the reference catches failures nobody anticipated.",
      "A calibration suite of sample answers, and tests that pin the grader's own verdicts.",
    ],
    outcome:
      "An O(n) LRU cache scores 87%, clears the 85% threshold, and still fails, because the spec makes O(1) a hard requirement.",
    metrics: [
      { value: "0", label: "runtime dependencies" },
      { value: "8", label: "calibration answers" },
      { value: "11", label: "checks on the LRU task" },
    ],
    stack: ["Python", "pytest", "AST analysis", "Subprocess sandbox", "GitHub Actions"],
    links: [{ label: "GitHub", href: "https://github.com/NIHAL670/llm-code-eval-harness" }],
    visual: "harness",
  },
  {
    id: "agentic-news-verifier",
    title: "Agentic News Verifier",
    kicker: "Agent evaluation environment · Meta PyTorch OpenEnv Hackathon",
    category: "Evaluation",
    featured: true,
    summary:
      "An OpenEnv environment where LLM agents gather evidence before verifying headlines, with shaped rewards, per-task graders and Qwen2.5-72B baselines.",
    problem:
      "After the hackathon I audited my own environment the way I'd audit anyone's: which strategies does the reward actually favour?",
    built: [
      "OpenEnv-compliant FastAPI server with a search-then-verify action space.",
      "Shaped rewards, per-task graders and a baseline inference script with structured logs.",
      "A reward audit measuring cumulative reward for six agent strategies.",
      "Proposed fixes: per-step costs, penalties for wrong or missing verdicts, accuracy as the headline metric.",
    ],
    outcome:
      "Found reward hacking: stalling with empty searches out-scored the efficient path, and never answering beat answering wrongly.",
    metrics: [
      { value: "1.19 vs 0.95", label: "stalling vs efficient" },
      { value: "0.47 vs 0.20", label: "no answer vs wrong" },
      { value: "6", label: "strategies audited" },
    ],
    stack: ["Python", "FastAPI", "OpenEnv", "Docker", "Qwen2.5-72B-Instruct", "Reward design"],
    links: [{ label: "GitHub", href: "https://github.com/NIHAL670/agentic-news-verifier" }],
    visual: "reward",
  },
  {
    id: "ironwall-ai",
    title: "IronWall AI",
    kicker: "Real-time speech deepfake detection · Team X-01",
    category: "Machine learning",
    featured: true,
    summary:
      "Explainable, chunk-level detection of fully and partially synthetic speech, served by a batching FastAPI server with a live-microphone React dashboard.",
    problem:
      "A partially faked clip can hide behind mostly-real audio, and a single cough or codec glitch shouldn't flag a human as AI.",
    built: [
      "Fine-tuned wav2vec2-large-xlsr-53 (about 300M parameters) on 2× T4 GPUs.",
      "Overlapping 5-second windows with a 20% trimmed-mean score, so one spiking chunk can't produce an AI verdict.",
      "Cross-request dynamic batching: chunks from concurrent requests share one batch of up to 32.",
      "Live mic streaming with a silence gate, and a dashboard reporting accuracy, F1, AUC and EER across SNR levels.",
    ],
    outcome:
      "Reached 75.1% validation accuracy; I documented the underfitting and the gap to published baselines rather than tuning the reported metric.",
    metrics: [
      { value: "300M", label: "parameter backbone" },
      { value: "≤32", label: "chunks per batch" },
      { value: "75.1%", label: "validation accuracy" },
    ],
    stack: ["wav2vec2", "TensorFlow", "Hugging Face", "FastAPI", "React", "Web Audio API"],
    links: [
      { label: "GitHub", href: "https://github.com/NIHAL670/ironwall-ai" },
      { label: "Preprint", href: "https://doi.org/10.5281/zenodo.23755056" },
    ],
    visual: "audio",
  },
  {
    id: "nova-cart",
    title: "Nova Cart",
    kicker: "Full-stack e-commerce platform",
    category: "Full-stack",
    summary:
      "Storefront, admin dashboard and REST API with JWT auth, role-based access and Stripe, Razorpay and cash-on-delivery checkout.",
    problem: "Ship a production-shaped store in hackathon time without cutting corners on auth, payments or tests.",
    built: [
      "Next.js 15 App Router frontend with 26 routes, Zustand stores and TanStack Query.",
      "Express + TypeScript API with refresh-token rotation and reuse detection.",
      "Signature-verified Stripe and Razorpay webhooks, coupons and stock-restoring cancellations.",
      "CI that typechecks, lints, tests and builds both apps; Docker Compose for local runs.",
    ],
    outcome: "Both apps build clean with 32 passing tests, and the storefront is live.",
    metrics: [
      { value: "26", label: "routes" },
      { value: "32", label: "passing tests" },
      { value: "3", label: "payment methods" },
    ],
    stack: ["Next.js 15", "TypeScript", "Node.js / Express", "MongoDB", "Redis", "Stripe"],
    links: [
      { label: "Live demo", href: "https://nova-ecart.vercel.app" },
      { label: "GitHub", href: "https://github.com/NIHAL670/nova-cart" },
    ],
    visual: "commerce",
  },
  {
    id: "smart-agriculture-ai",
    title: "Smart Agriculture AI",
    kicker: "Decision support for farmers",
    category: "Machine learning",
    summary:
      "Recommends which crop to grow from soil and weather, plans fertiliser and irrigation, and detects leaf disease from a photo.",
    problem: "Turn several separate models into one tool a farmer can actually use, with calibrated answers rather than a single guess.",
    built: [
      "Random Forest crop recommender over 22 crops from 7 soil and weather features, with calibrated top-3 output.",
      "Per-crop CNN leaf-disease detectors for tomato, potato, rice, maize, cotton and banana.",
      "Rule-based fertiliser engine and climate-adjusted irrigation estimates.",
      "FastAPI service plus a Streamlit dashboard.",
    ],
    outcome: "89% test accuracy on crop recommendation and 92% validation accuracy on leaf disease across about 4,000 images.",
    metrics: [
      { value: "89%", label: "crop test accuracy" },
      { value: "92%", label: "disease val. accuracy" },
      { value: "22", label: "crops covered" },
    ],
    stack: ["Python", "scikit-learn", "TensorFlow / Keras", "FastAPI", "Streamlit"],
    links: [{ label: "GitHub", href: "https://github.com/NIHAL670/smart-agriculture-ai" }],
    visual: "agri",
  },
  {
    id: "crypto-price-forecasting",
    title: "Crypto Price Forecasting",
    kicker: "Infosys Springboard ML internship · completed with distinction",
    category: "Machine learning",
    summary:
      "A Streamlit app forecasting BTC, ETH, BNB, XRP and DOGE with per-coin stacked LSTMs and recursive 1-, 7- and 30-day horizons.",
    problem: "Pick a forecasting model on evidence, not taste, then make multi-step forecasts honest about how they're produced.",
    built: [
      "Compared LSTM, GRU, Random Forest and XGBoost under a single evaluation protocol.",
      "Three stacked 100-unit LSTM layers per coin on 60-day sliding windows of OHLCV data.",
      "Recursive multi-step forecasting with unit tests on the feedback loop and horizon length.",
      "Accounts with bcrypt-hashed passwords and CSV export.",
    ],
    outcome: "The best model cut RMSE by 20–30% against a naive last-value baseline.",
    metrics: [
      { value: "20–30%", label: "lower RMSE" },
      { value: "5", label: "coins" },
      { value: "4", label: "model families compared" },
    ],
    stack: ["Python", "TensorFlow", "LSTM", "XGBoost", "Streamlit", "yfinance"],
    links: [{ label: "GitHub", href: "https://github.com/NIHAL670/crypto-price-forecasting" }],
    visual: "forecast",
  },
];

// ── Working together ─────────────────────────────────────────────────────────
// Set `price` to show a rate, e.g. "$30" with unit "/hr", or "From $400" with unit "/task".
// Leave it empty and the card says "Quoted on scope".
export const engagements = [
  {
    key: "hourly",
    title: "Hourly contract",
    price: "$25",
    unit: "/hr",
    bestFor: "Ongoing LLM evaluation, rating and code review of model output",
    points: ["20–30 hrs/week", "Overlaps US working hours", "Follows your guidelines and review process"],
  },
  {
    key: "fixed",
    title: "Fixed-scope task",
    price: "From $150",
    unit: "/task",
    bestFor: "Benchmark tasks, rubric sets, verifiers and grading harnesses",
    points: ["Priced after I read the spec", "Ships with reference solution and tests", "Difficulty checked against live models"],
  },
  {
    key: "project",
    title: "Project build",
    price: "From $800",
    unit: "/project",
    bestFor: "ML systems, evaluation environments and full-stack apps",
    points: ["Agreed milestones with a demo at each", "Code, docs and tests handed over", "Honest metrics, gaps written down"],
  },
];

export const workSteps = [
  { title: "Send the brief", body: "Scope, guidelines, timeline and hours. A rough idea is fine." },
  { title: "Scope & quote", body: "I come back with questions, an estimate, and what's in and out of scope." },
  { title: "Build & report", body: "Work in agreed milestones, with written notes on progress and anything that blocks it." },
  { title: "Hand over", body: "Deliverables with docs and tests, plus a short summary of what I found." },
];

export const goodToKnow = [
  { label: "Time zone", value: "IST (UTC+5:30), overlapping US hours" },
  { label: "Availability", value: "20–30 hrs/week, remote" },
  { label: "Confidentiality", value: "Used to NDAs and strict project guidelines" },
];

// ── Testimonials ─────────────────────────────────────────────────────────────
// Real quotes only (e.g. LinkedIn recommendations, a reviewer's or client's words,
// with their permission). The section stays hidden while this list is empty.
// Example entry:
//   { quote: "…", name: "Jane Doe", title: "Project Lead", org: "Acme AI", href: "https://linkedin.com/in/…" },
export type Testimonial = { quote: string; name: string; title: string; org: string; href?: string };
export const testimonials: Testimonial[] = [];

export const experience = [
  {
    role: "AI Trainer, Software Engineering & LLM Evaluation",
    org: "Handshake AI Fellowship",
    type: "Contract · Remote",
    period: "Jul 2025 – Present",
    points: [
      "Authored 5 multi-file software-engineering tasks (frontend and systems-level) for a frontier agentic coding benchmark; all 5 cleared the quality gates.",
      "Built a deterministic grading harness per task: a reference solution plus an automated rubric of 100+ checks on larger tasks.",
      "Calibrated difficulty by running candidate LLMs and tuning each task to a target pass-rate band.",
      "Found and removed a recurring spec-vs-reference contradiction that caused false-negative grades.",
    ],
  },
  {
    role: "Expert, AI Agent Benchmark Tasks",
    org: "AfterQuery",
    type: "Contract · Remote",
    period: "Jul 2024 – Jul 2025",
    points: [
      "Shipped 7 expert Harbor-format tasks (instruction, container, sealed verifier, reference solution) through strict multi-stage review: 7 of 8 approved.",
      "Built the DNSSEC zone-mirror task: 8,900-word spec, from-scratch verifier, 170 of 170 mutants caught.",
      "Ran frontier agents against each task and adjusted designs to keep pass rates in the target band.",
    ],
  },
  {
    role: "Machine Learning Intern",
    org: "Infosys Springboard",
    type: "Remote · Completed with distinction",
    period: "Apr 2025 – Jan 2026",
    points: [
      "Built and deployed a Streamlit crypto forecasting app with multi-step forecasts and confidence intervals.",
      "Compared LSTM, GRU, Random Forest and XGBoost; the best model cut RMSE by 20–30% vs. a naive baseline.",
    ],
  },
];

export const skills = [
  {
    group: "LLM training & evaluation",
    items: ["Rubric design", "Rubric-based rating", "Benchmark task authoring", "Automated grader design", "Model failure analysis", "Difficulty calibration", "Mutation testing"],
  },
  {
    group: "Security & systems",
    items: ["DNSSEC", "Ed25519 / ECDSA / RSA / HMAC", "Network protocols", "Fault injection"],
  },
  {
    group: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "C++", "C", "SQL"],
  },
  {
    group: "Machine learning",
    items: ["PyTorch", "TensorFlow / Keras", "Hugging Face Transformers", "scikit-learn", "XGBoost", "pandas", "NumPy"],
  },
  {
    group: "Engineering",
    items: ["FastAPI", "Node.js", "React", "Next.js", "PostgreSQL", "MongoDB", "Redis", "Docker", "Git"],
  },
];

export const credentials = [
  {
    kind: "Publication",
    title: "IronWall AI: A Chunk-Level, Explainable and Batched Architecture for Real-Time Audio Deepfake Detection",
    meta: "N. Yadav · Zenodo preprint · Oct 2026",
    href: "https://doi.org/10.5281/zenodo.23755056",
  },
  {
    kind: "Certification",
    title: "Claude Certified Developer – Foundations",
    meta: "Anthropic · Dec 2026",
    href: "",
  },
  {
    kind: "Education",
    title: "B.Tech, Artificial Intelligence & Machine Learning",
    meta: "AKGEC Ghaziabad · 2024 – 2028 (expected) · GPA 7.87/10",
    href: "",
  },
  {
    kind: "Leadership",
    title: "GeeksforGeeks Campus Ambassador · SIH Team Lead",
    meta: "Ran a 200+ person hackathon · 2026",
    href: "",
  },
  {
    kind: "Competitive programming",
    title: "LeetCode 1850 · Codeforces 1400",
    meta: "390+ LeetCode and 160+ Codeforces problems solved",
    href: "https://leetcode.com/u/Nihal_yadav",
  },
];

// Hero demo: a replay of the lru_cache calibration run published in
// github.com/NIHAL670/llm-code-eval-harness. Weights and verdicts match the repo;
// total weight is 15.5 and the pass threshold is 85%.
export type Check = { id: string; cat: string; w: number; critical?: boolean };
export const lruChecks: Check[] = [
  { id: "interface", cat: "interface", w: 1, critical: true },
  { id: "no_forbidden_imports", cat: "interface", w: 0.5 },
  { id: "basic_sequence", cat: "correctness", w: 2, critical: true },
  { id: "eviction_order", cat: "correctness", w: 1.5 },
  { id: "get_refreshes_recency", cat: "correctness", w: 2 },
  { id: "update_refreshes_and_overwrites", cat: "correctness", w: 1.5 },
  { id: "randomized_vs_reference", cat: "correctness", w: 3 },
  { id: "capacity_one", cat: "edge_case", w: 0.5 },
  { id: "missing_key", cat: "edge_case", w: 0.5 },
  { id: "invalid_capacity_raises", cat: "robustness", w: 1 },
  { id: "ops_200k_large_capacity", cat: "performance", w: 2, critical: true },
];

export type SampleRun = {
  file: string;
  label: string;
  failures: Record<string, string>;
  note: string;
};

export const lruRuns: SampleRun[] = [
  {
    file: "a_correct.py",
    label: "Correct",
    failures: {},
    note: "Every requirement met.",
  },
  {
    file: "b_get_no_refresh.py",
    label: "Recency bug",
    failures: {
      basic_sequence: "key 2 should be evicted: expected -1, got 2",
      get_refreshes_recency: "get() must mark key as recently used",
      randomized_vs_reference: "case #0 step 32: get(7) expected 761, got -1",
    },
    note: "get() doesn't refresh recency, so the wrong key is evicted.",
  },
  {
    file: "c_list_scan.py",
    label: "O(n) scan",
    failures: {
      ops_200k_large_capacity: "O(n) list scan per operation; spec requires O(1)",
    },
    note: "Scores 87%, above the bar, and still fails a critical check.",
  },
];
