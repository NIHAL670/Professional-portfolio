import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "../data/profile";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  { id: "services", label: "Services" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "process", label: "Working together" },
  { id: "contact", label: "Contact" },
];

export function Monogram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <rect width="64" height="64" rx="16" fill="currentColor" />
      <path d="M18 33l9 9 19-20" fill="none" stroke="var(--mono-tick, #00463c)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: highlight the section in view.
  useEffect(() => {
    const els = LINKS.map((l) => document.getElementById(`sec-${l.id}`)).filter(Boolean) as HTMLElement[];
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id.replace("sec-", ""))),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => spy.observe(el));
    return () => spy.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ${
        solid ? "border-b border-white/10 bg-[var(--hero-deep)]/92 shadow-[0_8px_30px_-12px_rgba(0,0,0,.4)] backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="wrap flex h-[64px] items-center gap-4 text-lime-50" aria-label="Main">
        <a href="#top" className="flex items-center gap-2.5 font-display text-[17px] font-semibold tracking-tight" onClick={() => setOpen(false)}>
          <Monogram className="size-8 text-lime-100" />
          <span>{profile.name}</span>
        </a>

        <ul className="ml-auto hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#sec-${l.id}`}
                className={`rounded-full px-3.5 py-2 text-[14.5px] font-medium transition-colors ${
                  active === l.id ? "bg-white/10 text-lime-50" : "text-lime-50/75 hover:text-lime-50"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <ThemeToggle className="ml-1 hidden lg:grid" />
        <a href="#sec-contact" className="btn btn-lime ml-1 hidden min-h-[40px] px-5 text-[14.5px] lg:inline-flex">
          Hire me
        </a>

        <ThemeToggle className="ml-auto lg:hidden" />
        <button
          className="grid size-11 place-items-center rounded-full text-lime-50 hover:bg-white/10 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      <div id="mobile-menu" className={`overflow-hidden transition-[max-height] duration-300 lg:hidden ${open ? "max-h-[420px]" : "max-h-0"}`}>
        <ul className="wrap flex flex-col pb-5 pt-1">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#sec-${l.id}`}
                onClick={() => setOpen(false)}
                className="flex min-h-[48px] items-center border-b border-white/10 font-display text-[19px] font-medium text-lime-50"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-4">
            <a href="#sec-contact" onClick={() => setOpen(false)} className="btn btn-lime w-full">
              Hire me
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
