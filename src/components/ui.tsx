import { m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/** Fades content up once as it enters the viewport. Static when the user prefers reduced motion. */
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}

export function SectionHead({ id, title, lede }: { id: string; title: string; lede?: string }) {
  return (
    <Reveal className="mb-10 md:mb-14">
      <h2 id={id} className="h2 max-w-[22ch]">{title}</h2>
      {lede && <p className="lede mt-4">{lede}</p>}
    </Reveal>
  );
}

/** Opens in a new tab; external links in the artifact viewer open outside the page anyway. */
export function ExtLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

/** Lets a "Get a quote" button pre-select the engagement type in the contact form. */
export const QUOTE_EVENT = "ny:quote";
export function requestQuote(engagement: string) {
  window.dispatchEvent(new CustomEvent(QUOTE_EVENT, { detail: engagement }));
}
