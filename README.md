# Traction Labs — website (native build)

Plain HTML/CSS/JS — no framework, no build step, no dependencies. Deploys anywhere unmodified. A real 4-page rebuild of the live [tractionlabs.framer.website](https://tractionlabs.framer.website/) site (Home, About, Pricing, Contact — verified as genuinely separate pages, not a single scrolling page).

See `docs/PROJECT_OVERVIEW.md` for the full picture, `docs/ARCHITECTURE.md` for what's real vs. intentionally omitted, and `docs/DEPLOYMENT.md` for how to ship it.

## What's real vs. still placeholder

- Nav (Home/About/Pricing/Contact), hero, About intro, Services tags, the 4-stage process, the Tools section, and **all contact info** (email, phone, two office addresses, the real lead-gen form fields) are the real, verified content and structure from the live site.
- **Results** section is an honest "coming soon" state — no fake case studies (the live site's "Zolostays/Z Hotels" examples are unedited template placeholders, not real clients).
- **Pricing** shows no fixed numbers — replaced with a "Get a Free Quote" CTA, since the team hasn't finalized which pricing scheme ships.
- **No fake team roster** — the live site's About page lists 6 people (Daniel Reed, James Turner, etc.) who don't match the real team; omitted entirely rather than shown as real.

## Preview locally

```bash
cd website
python3 -m http.server 8000
```
Then visit `http://localhost:8000`.

## Deploy for free

```bash
cd website
npx vercel --prod
```
or drag the `website/` folder onto [app.netlify.com/drop](https://app.netlify.com/drop).

The contact form has `data-netlify="true"` — if deployed on Netlify, form submissions work with zero backend code. On any other host, it needs a real action URL or a service like Formspree.
