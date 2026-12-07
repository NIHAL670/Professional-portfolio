import { LazyMotion } from "motion/react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Work from "./components/Work";
import { Experience, Skills } from "./components/Background";
import Engage from "./components/Engage";
import Contact from "./components/Contact";
import WhatsAppButton from "./components/WhatsAppButton";
import Testimonials from "./components/Testimonials";

const loadMotion = () => import("./motionFeatures").then((r) => r.default);

export default function App() {
  return (
    <LazyMotion features={loadMotion} strict>
      <a href="#sec-work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-lime-100 focus:px-4 focus:py-2 focus:text-forest-900">
        Skip to work
      </a>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Work />
        <Testimonials />
        <Experience />
        <Skills />
        <Engage />
        <Contact />
      </main>
      <WhatsAppButton />
    </LazyMotion>
  );
}
