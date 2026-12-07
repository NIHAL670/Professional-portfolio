# Nihal Yadav — Portfolio

Personal portfolio for freelance and remote work: LLM evaluation, benchmark authoring, ML engineering and full-stack builds.

**Stack:** React 19 · TypeScript · Vite 8 · Tailwind CSS 4 · Motion (Framer Motion) · lucide icons

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve dist/ locally
```

Node 20 or newer.


## Deploy (free)

**Vercel** (recommended)
1. Push this folder to a new GitHub repo, e.g. `NIHAL670/portfolio`.
2. On vercel.com → Add New → Project → import the repo. Vercel detects Vite; keep the defaults (build `npm run build`, output `dist`).
3. Deploy. Add a custom domain under Settings → Domains if you have one.

**Netlify:** same steps; build command `npm run build`, publish directory `dist`.

**GitHub Pages:** in `vite.config.ts` add `base: "/<repo-name>/"`, run `npm run build`, and publish `dist/` (e.g. with the `actions/deploy-pages` workflow).

## Structure

```
src/
  data/profile.ts         all content
  components/
    Nav.tsx               sticky nav, scroll-spy, mobile menu
    Hero.tsx              headline, CTAs, figure row
    Grader.tsx            live replay of the llm-code-eval-harness calibration run
    Services.tsx          what I offer clients
    Work.tsx              filterable projects + case-study dialog (deep-linkable: /#ironwall-ai)
    Visuals.tsx           small charts drawn from each project's real numbers
    Background.tsx        experience timeline, toolkit, credentials
    Engage.tsx            engagement types and rates, project process, working facts
    Testimonials.tsx      quotes section (renders only when testimonials exist)
    WhatsAppButton.tsx    floating WhatsApp chat button
    ThemeToggle.tsx       light/dark switch
    Contact.tsx           email, profiles, enquiry form (Formspree, with email-app fallback), footer
  index.css               design tokens, light/dark themes
```

`npm run build:single` makes one self-contained HTML file in `dist-single/` (used for the hosted preview; it hides the résumé link because the PDF isn't bundled).

## Notes

- Motion's animation engine loads after first paint (`src/motionFeatures.ts`), keeping the initial download around 110 KB gzipped.

- Light and dark themes follow the visitor's system setting until they use the sun/moon toggle in the nav; the choice is saved in their browser (`src/components/ThemeToggle.tsx`).
- Respects `prefers-reduced-motion`: the grader shows its final state and nothing slides in.
- Accessible: semantic landmarks, skip link, keyboard-operable tabs and dialog, visible focus, 44px touch targets.
