import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "../data/profile";

/**
 * Floating "Chat on WhatsApp" button, bottom-right. It appears once the visitor
 * scrolls past the opening screen (so it doesn't cover the grader demo) and hides
 * on the contact section, which already shows WhatsApp.
 */
export default function WhatsAppButton() {
  const [pastHero, setPastHero] = useState(false);
  const [atContact, setAtContact] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const contact = document.getElementById("sec-contact");
    const heroWatch = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting), { rootMargin: "-55% 0px 0px 0px" });
    const contactWatch = new IntersectionObserver(([e]) => setAtContact(e.isIntersecting), { threshold: 0.05 });
    if (hero) heroWatch.observe(hero);
    if (contact) contactWatch.observe(contact);
    return () => { heroWatch.disconnect(); contactWatch.disconnect(); };
  }, []);

  const show = pastHero && !atContact;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with me on WhatsApp"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className={`group fixed z-40 flex items-center gap-2.5 rounded-full border border-forest-800/10 bg-gradient-to-b from-lime-50 to-lime-200 text-forest-900 shadow-[0_14px_34px_-10px_rgba(0,42,35,.55)] transition-[transform,opacity,box-shadow] duration-500 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-8px_rgba(0,0,0,.5)]
        bottom-[max(18px,env(safe-area-inset-bottom))] right-[max(18px,env(safe-area-inset-right))] h-14 w-14 justify-center sm:h-auto sm:w-auto sm:py-3 sm:pl-4 sm:pr-5
        ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
    >
      <span className="relative grid place-items-center">
        <MessageCircle className="size-[26px] sm:size-[22px]" strokeWidth={2.2} />
        <span aria-hidden className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full border-2 border-lime-100 bg-[#25D366]" />
      </span>
      <span className="hidden text-[15px] font-semibold sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
