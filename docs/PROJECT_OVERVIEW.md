# Project Overview — Traction Labs Website

## What this is

A native (framework-free) rebuild of the Traction Labs marketing site, replacing dependence on Framer. Source: [tractionlabs.framer.website](https://tractionlabs.framer.website/), 4 real pages — Home, About, Pricing, Contact.

## History — read this before trusting any prior assumption in this repo

A first pass of this rebuild (same day) was done by looking only at the Home page and assuming the rest of the site was anchor-scroll sections on one page. That assumption was wrong and got several real things wrong: invented nav items ("Services"/"Results" instead of the real "Pricing"), a generic system font instead of the real DM Sans, and a placeholder contact email instead of the real one that was sitting on `/contact` the whole time. This version corrects all of that by checking every route directly (computed styles, not screenshots-only) before rebuilding. If something here still seems off, re-verify against the live site rather than trusting this doc blindly — see `ARCHITECTURE.md` for exactly what was verified how.

## Technology stack

Plain HTML5, CSS3, vanilla JavaScript. No framework, no build tool. Four independent HTML files share `styles.css` and `script.js`; there's no templating layer, so shared markup (nav, footer) is duplicated across the 4 files by hand. At this scale (4 small pages) that's simpler than introducing a static-site generator purely to avoid the duplication — revisit if the page count grows past single digits.

## Directory structure

```
website/
├── index.html         — Home
├── about.html
├── pricing.html
├── contact.html
├── styles.css
├── script.js           — mobile nav toggle only
├── assets/
│   ├── images/          — real assets downloaded from the live Framer site
│   └── video/            — 2 real videos, downloaded but not yet integrated (see ARCHITECTURE.md)
├── README.md
└── docs/
    ├── PROJECT_OVERVIEW.md
    ├── ARCHITECTURE.md
    └── DEPLOYMENT.md
```

## Where to look for common changes

- **Copy changes** → edit the relevant page's HTML directly.
- **Nav or footer changes** → must be repeated across all 4 HTML files (no shared partial).
- **Colors / spacing / typography** → edit `:root` custom properties and the `h1`/`h2`/`h3` rules at the top of `styles.css`, not individual selectors.
- **Real case studies / testimonials / team / pricing**, once the business has real ones → see `ARCHITECTURE.md` "Content intentionally omitted" for exactly what's missing and why.

## What not to change casually

- `h1`/`h2` font-size/letter-spacing/line-height in `styles.css` — these are measured values from the live site, not chosen. Don't "round them off."
- The `data-netlify="true"` attribute on the contact form — harmless on other hosts, but activates real form handling if deployed to Netlify. Don't remove it without providing a replacement submission mechanism.
- The 6 excluded "team portrait" images and the fake case-study/testimonial content — see `ARCHITECTURE.md` for why, before re-adding anything from the original site uncritically.
