import { useEffect, useState, type FormEvent } from "react";
import { Copy, Check, Mail, ArrowUpRight, Send, CircleCheck, CircleAlert, LoaderCircle, MessageCircle } from "lucide-react";
import { profile, whatsappUrl, engagements } from "../data/profile";
import { ExtLink, QUOTE_EVENT } from "./ui";
import { Monogram } from "./Nav";

const ENGAGE = ["Not sure yet", ...engagements.map((e) => e.title)];
const KINDS = ["LLM evaluation / rating", "Benchmark or agent tasks", "Code review of model output", "ML engineering", "Full-stack build", "Full-time remote role"];

const PROFILES = [
  { label: "GitHub", handle: "NIHAL670", href: profile.links.github },
  { label: "LinkedIn", handle: "nihal-yadav", href: profile.links.linkedin },
  { label: "Hugging Face", handle: "NIHAL670", href: profile.links.huggingface },
  { label: "LeetCode", handle: "Nihal_yadav", href: profile.links.leetcode },
];

type Status = "idle" | "sending" | "sent" | "error";

// The single-file preview can't reach outside services, so it always uses the email-app fallback.
const ENDPOINT = __SINGLE_FILE__ ? "" : profile.formEndpoint.trim();

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [kind, setKind] = useState(KINDS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [trap, setTrap] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [drafted, setDrafted] = useState(false);
  const [engage, setEngage] = useState(ENGAGE[0]);
  const [flash, setFlash] = useState(false);

  // "Get a quote" on a Working-together card pre-selects how they want to work.
  useEffect(() => {
    const onQuote = (e: Event) => {
      const v = (e as CustomEvent<string>).detail;
      if (!ENGAGE.includes(v)) return;
      setEngage(v);
      setStatus((s) => (s === "sent" ? "idle" : s));
      setFlash(true);
      window.setTimeout(() => setFlash(false), 1600);
    };
    window.addEventListener(QUOTE_EVENT, onQuote);
    return () => window.removeEventListener(QUOTE_EVENT, onQuote);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the address is visible to select by hand */
    }
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (trap) { setStatus("sent"); return; } // a bot filled the hidden field

    if (!ENDPOINT) {
      const subject = `${kind}${name ? ` — ${name}` : ""}`;
      const body = `How I'd like to work: ${engage}\n\n${msg}\n\n— ${name || "Sent from your portfolio"}${email ? `\n${email}` : ""}`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setDrafted(true);
      return;
    }

    setStatus("sending");
    setError("");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, kind, engagement: engage, message: msg, _subject: `Portfolio enquiry: ${kind}`, _replyto: email }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.errors?.[0]?.message || `The form service returned ${res.status}.`);
      }
      setStatus("sent");
      setName(""); setEmail(""); setMsg("");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error && err.message !== "Failed to fetch" ? err.message : "Couldn't reach the form service.");
    }
  };

  const field =
    "w-full rounded-xl border border-lime-100/20 bg-white/[.06] px-4 py-3 text-[16px] text-lime-50 placeholder:text-lime-50/40 outline-none transition-colors focus:border-lime-100/70 focus:bg-white/[.09] [&:user-invalid]:border-coral-400";

  return (
    <section id="sec-contact" className="grain relative isolate overflow-hidden bg-[var(--hero)] text-lime-50" aria-labelledby="contact-h">
      <div aria-hidden className="absolute -bottom-48 -left-40 -z-10 size-[560px] rounded-full bg-lime-200/[.06] blur-3xl" />
      <div className="wrap band grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <h2 id="contact-h" className="h2 max-w-[16ch]">Have models to evaluate or something to build?</h2>
          <p className="mt-5 max-w-[52ch] text-[17px] text-lime-50/80">
            Tell me about the project and the hours it needs. I'm {profile.availability.toLowerCase()}, working from India with {profile.timezone.replace("IST, ", "")}.
          </p>

          <div className="mt-8 rounded-2xl border border-lime-100/15 bg-white/[.04] p-5">
            <p className="text-[13.5px] text-lime-50/60">Email</p>
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-2">
              <a href={`mailto:${profile.email}`} className="break-all font-display text-[clamp(20px,2.6vw,26px)] font-semibold text-lime-100 underline-offset-4 hover:underline">
                {profile.email}
              </a>
              <button
                onClick={copy}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-white/10 px-3.5 text-[13.5px] font-medium hover:bg-white/15"
                aria-live="polite"
              >
                {copied ? <><Check className="size-4" /> Copied</> : <><Copy className="size-4" /> Copy</>}
              </button>
            </div>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-3 flex min-h-[72px] items-center gap-4 rounded-2xl border border-lime-100/30 bg-lime-100/[.07] p-4 transition-colors hover:border-lime-100/70 hover:bg-lime-100/[.12]"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-lime-100 text-forest-900">
              <MessageCircle className="size-[22px]" strokeWidth={2.2} />
            </span>
            <span className="flex-1">
              <span className="block text-[16px] font-semibold">Chat on WhatsApp</span>
              <span className="block whitespace-nowrap text-[14px] text-lime-50/65">{profile.phone}</span>
            </span>
            <ArrowUpRight className="size-5 shrink-0 text-lime-50/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>

          <ul className="mt-6 grid grid-cols-2 gap-2.5">
            {PROFILES.map((p) => (
              <li key={p.label}>
                <ExtLink href={p.href} className="group flex min-h-[64px] items-center justify-between gap-2 rounded-2xl border border-lime-100/15 px-4 py-3 transition-colors hover:border-lime-100/50 hover:bg-white/[.04]">
                  <span>
                    <span className="block text-[15px] font-semibold">{p.label}</span>
                    <span className="block truncate text-[13px] text-lime-50/55">{p.handle}</span>
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 text-lime-50/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </ExtLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[24px] border border-lime-100/15 bg-[var(--hero-deep)]/70 p-6 sm:p-8">
          {status === "sent" ? (
            <div className="flex min-h-[420px] flex-col items-start justify-center" role="status">
              <span className="grid size-14 place-items-center rounded-2xl bg-lime-100 text-forest-900">
                <CircleCheck className="size-7" />
              </span>
              <h3 className="mt-6 text-[28px] font-semibold leading-tight">Message sent.</h3>
              <p className="mt-3 max-w-[40ch] text-[16px] text-lime-50/75">
                Thanks. I'll reply to the address you gave. If it's urgent, message me on WhatsApp at {profile.phone}.
              </p>
              <button onClick={() => setStatus("idle")} className="btn mt-8 border border-lime-100/30 text-lime-50 hover:bg-white/5">
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={submit} aria-label="Project enquiry" noValidate={false}>
              <fieldset>
                <legend className="text-[15px] font-semibold">What do you need?</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {KINDS.map((k) => (
                    <label key={k} className="cursor-pointer">
                      <input type="radio" name="kind" value={k} checked={kind === k} onChange={() => setKind(k)} className="peer sr-only" />
                      <span className="inline-flex min-h-[40px] items-center rounded-full border border-lime-100/20 px-3.5 text-[14px] text-lime-50/80 transition-colors peer-checked:border-lime-100 peer-checked:bg-lime-100 peer-checked:text-forest-900 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-coral-500">
                        {k}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="block text-[15px] font-semibold">Name & company</label>
                  <input id="c-name" name="name" required value={name} onChange={(e) => setName(e.target.value)} className={`${field} mt-2`} placeholder="Alex, Acme AI" autoComplete="name" />
                </div>
                <div>
                  <label htmlFor="c-email" className="block text-[15px] font-semibold">Your email</label>
                  <input id="c-email" name="email" type="email" required={!!ENDPOINT} value={email} onChange={(e) => setEmail(e.target.value)} className={`${field} mt-2`} placeholder="alex@acme.ai" autoComplete="email" inputMode="email" />
                </div>
              </div>

              <label htmlFor="c-engage" className="mt-5 block text-[15px] font-semibold">How would you like to work?</label>
              <div className="relative mt-2">
                <select
                  id="c-engage"
                  name="engagement"
                  value={engage}
                  onChange={(e) => setEngage(e.target.value)}
                  className={`${field} appearance-none pr-11 [&>option]:bg-[#00352d] [&>option]:text-lime-50 ${flash ? "border-lime-100 bg-white/[.12]" : ""}`}
                >
                  {ENGAGE.map((o) => <option key={o}>{o}</option>)}
                </select>
                <span aria-hidden className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-lime-50/60">▾</span>
              </div>

              {/* honeypot: hidden from people, filled by bots */}
              <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
                <label htmlFor="c-website">Website</label>
                <input id="c-website" name="_gotcha" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
              </div>

              <label htmlFor="c-msg" className="mt-5 block text-[15px] font-semibold">Project details</label>
              <textarea
                id="c-msg"
                name="message"
                required
                minLength={10}
                rows={5}
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                className={`${field} mt-2 resize-y`}
                placeholder="Scope, timeline, hours per week, and anything I should read first."
              />

              <button type="submit" disabled={status === "sending"} className="btn btn-lime mt-6 w-full disabled:cursor-wait disabled:opacity-70">
                {status === "sending" ? (
                  <><LoaderCircle className="size-4 animate-spin" /> Sending…</>
                ) : ENDPOINT ? (
                  <><Send className="size-4" /> Send message</>
                ) : (
                  <><Send className="size-4" /> Draft the email</>
                )}
              </button>

              <div className="mt-3 min-h-[20px] text-[13.5px]" aria-live="polite">
                {status === "error" ? (
                  <p className="flex gap-2 text-coral-400">
                    <CircleAlert className="mt-0.5 size-4 shrink-0" />
                    <span>{error} Your message is still here; try again, email {profile.email}, or message me on WhatsApp.</span>
                  </p>
                ) : ENDPOINT ? (
                  <p className="text-lime-50/60">Goes straight to my inbox. I'll reply to the email you enter.</p>
                ) : drafted ? (
                  <p className="text-lime-50/60">If your email app didn't open, write to {profile.email}; there's a Copy button beside it.</p>
                ) : (
                  <p className="text-lime-50/60">Opens your email app with this filled in. Nothing is sent until you press send there.</p>
                )}
              </div>
            </form>
          )}
        </div>
      </div>

      <footer className="border-t border-lime-100/10">
        <div className="wrap flex flex-col gap-4 py-8 text-[14px] text-lime-50/60 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2.5">
            <Monogram className="size-6 text-lime-100" />
            © {new Date().getFullYear()} {profile.name} · {profile.location}
          </p>
          <p className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="flex items-center gap-2"><Mail className="size-4" /> {profile.email}</span>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-lime-50">
              <MessageCircle className="size-4" /> WhatsApp {profile.phone}
            </a>
          </p>
        </div>
      </footer>
    </section>
  );
}
