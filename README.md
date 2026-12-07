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

## Edit the content

Every fact on the site lives in **`src/data/profile.ts`**: headline, stats, services, projects, experience, skills, credentials and links. Change it there and the whole site updates. Your résumé PDF is served from `public/Nihal_Yadav_Resume_2026.pdf`; replace that file to update it.

## Before you deploy: two settings

1. **Contact form.** Sign up free at formspree.io, create a form, and copy its endpoint (`https://formspree.io/f/xxxxxxx`). Set it as `VITE_FORM_ENDPOINT` in Vercel → Project → Settings → Environment Variables (or in a local `.env`, see `.env.example`). Without it, the form falls back to opening the visitor's email app.
2. **Rates.** In `src/data/profile.ts`, fill `price` on each item in `engagements` (e.g. `"$30"` with unit `"/hr"`). Empty prices show "Quoted on scope".

Testimonials: add real quotes to `testimonials` in `src/data/profile.ts` and a "What people I've worked with say" section appears after the projects. It stays hidden while the list is empty.

Link previews (`public/og.png`) need your site's full address. On Vercel it's picked up automatically from your production domain; elsewhere set `SITE_URL=https://your-domain.com` as a build environment variable.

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
