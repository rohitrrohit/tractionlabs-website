# Architecture

## Verified against the live site (24 Aug 2026) — method, not guesswork

Every fact below was confirmed via `getComputedStyle()` and direct DOM queries against `tractionlabs.framer.website`, not read off a screenshot:

| Fact | How verified | Value |
|---|---|---|
| Font | `getComputedStyle(h1).fontFamily` | `"DM Sans", "DM Sans Placeholder", sans-serif` |
| Hero h1 size/weight/spacing/line-height | `getComputedStyle(h1)` | 86px / 400 / -3.8px / 90px |
| h2 size/weight/spacing/line-height | `getComputedStyle(h2)` | 54px / 400 / -1.9px / 50px |
| Page count | Navigated directly to `/about`, `/pricing`, `/contact` and diffed `document.body.innerText` against Home | 4 distinct pages (different text length/content each), not one scrolling page |
| Nav items | `document.body.innerText` on every route | Home, About, Pricing, Contact — no "Services" or "Results" |
| Image/video count | `document.querySelectorAll('img'/'video')` | 49 `<img>` elements (40 unique) on Home + 14 new unique on About; 2 videos site-wide |
| Contact info | Read directly off `/contact` | Real email, 2 phone numbers, 2 office addresses — see `PROJECT_OVERVIEW.md` |

## HTML

Semantic HTML5: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, real `<form>` with `<label>`s on Contact, real `<button>` for the mobile toggle. Heading hierarchy: one `<h1>` (Home hero only), `<h2>` per section/page header, `<h3>` inside repeating cards (process stages, tools). A `.skip-link` is the first focusable element on every page.

## CSS

One shared file. Same token system as before (see below), extended with real typography values and a two-column `.content-split` / `.contact-layout` pattern for the About and Contact pages.

### Typography

`h1`/`h2`/`h3` use the measured DM Sans values directly, loaded via Google Fonts `@import`. **Deviation from the source, documented rather than hidden:** the desktop hero's exact 86px/-3.8px letter-spacing was not kept verbatim on mobile — at narrow viewports that combination causes severe text overflow/wrapping, so mobile uses a `clamp()`-scaled size with proportionally reduced (not zero) negative letter-spacing instead. This is a judgment call for legibility, not a measured value — flagged here rather than presented as if it were.

### Design tokens (`:root` custom properties)

```css
--bg, --bg-raised, --border     /* surface colors */
--text, --text-dim              /* text colors */
--accent, --accent-text          /* NOT interchangeable, see below */
--accent-hover, --focus-ring
--radius, --max-width, --font
```

**`--accent` vs `--accent-text`:** `--accent` (`#3b5bff`, the real brand blue) is used for button backgrounds (5.1:1 against white text, passes AA). Used as text directly on the page background it only measures 3.98:1 (fails AA) — computed via the WCAG relative-luminance formula, not guessed. `--accent-text` (`#7d94ff`) is a lightened variant for that use, measuring 7.24:1 (passes AAA). Don't merge these back into one variable.

## JavaScript

One file (`script.js`, ~15 lines), shared across all 4 pages: opens/closes the mobile nav, closes it on link click. No routing, no state library — each page is a real, independently-loaded HTML file, so there's no client-side navigation to manage.

## Assets

40 unique images + 2 videos exist on the live site. This build downloads and self-hosts a curated subset — not all 40 — chosen by a real content-honesty rule, not convenience:

**Downloaded and used:** the real logo SVG, the hero visual, 3 real tool-brand icons (Meta Ads Manager, Adobe Creative Cloud, Google Analytics 4 — genuinely matches the team's actual tooling), and 2 generic "person working" stock photos used as atmosphere (not paired with any name/claim).

**Downloaded but deliberately not used:** the 2 site-wide videos (`assets/video/`) — integrating background video (autoplay/muted/loop/mobile considerations) was out of scope for this pass; they're staged for a follow-up.

**Not downloaded at all — the remaining ~30 images:** mostly repeated/alternate-size variants of what's already covered, plus the 6 "team member" portrait photos. Those 6 were identified precisely, not guessed: their `alt` text reads "Man Potrait" ×5 / "Woman Potrait" ×1, matching exactly the 5-men-1-woman split of the site's 6 fake team names (Daniel Reed, James Turner, Michael Carter, William Scott, Ethan Mitchell, Isabella Hughes — none of whom match the real team documented in the Obsidian vault's Team notes). Reusing those photos here — even without the fake names attached — would recreate the shape of a fake team roster. Excluded on principle, not oversight.

## Content intentionally omitted

| Live site has | This build has | Why |
|---|---|---|
| Case studies (Zolostays, Z Hotels, etc.) | "Coming soon" placeholder | Confirmed template stock examples, not real clients |
| Testimonials (John Smith, etc.) | Omitted entirely | Fabricated names |
| Team Members (6 named people + portraits) | Omitted entirely | None match the real team — see Assets section above |
| Fixed pricing cards | "Get a Free Quote" CTA | Pricing scheme not finalized team-side |
| "Landin" branding, fake stats ("200+ Agencies Rated," "900+ People Rated," "₹10M+ Revenue Generated") | Omitted | Unedited template placeholder / unverified claims |

## Second correction pass (24 Aug 2026, same day) — animations and responsive breakpoints

The first build of this 4-page version was static (no animation) and used a single, guessed mobile breakpoint (760px). Both were flagged as real problems after visual review. Fixed, all re-verified against the live site's actual CSS/behavior rather than guessed:

- **Responsive breakpoint was wrong.** Read directly from the live site's stylesheet media queries: the real threshold is **809/810px**, not 760px. Framer's own "tablet" tier (810–1199px) keeps full desktop typography — it only shrinks below 810px. At 768px specifically, the old 760px breakpoint meant this build was still showing 86px desktop type, badly overflowing. Now fixed to switch at 809px, using the real measured mobile values (h1: 56px/-3.4px/55px, h2: 35px/-2px/32px — read from the site's own `--framer-font-size` custom properties, not eyeballed).
- **Hero background was a static image; the real one is a full-viewport autoplay/loop video.** Confirmed via `document.querySelectorAll('video')` on the live site — a 1470×810 video sits behind the whole hero section. That video was already downloaded (`assets/video/hero-glow.mp4`) but never used; it's now the actual hero background.
- **No animation anywhere.** The live site fades/slides in ~800 elements on scroll (a Framer Motion `whileInView` pattern, confirmed by inspecting inline `opacity`/`transform` styles site-wide) and fades the hero in on page load. Built two adapters for this, not a 1:1 port of Framer's internals (which isn't meaningful to replicate — it's a proprietary animation runtime, not a technique):
  - **Page-load fade:** pure CSS `@keyframes`, staggered per hero child, in `styles.css`.
  - **Scroll-reveal:** a generic `.reveal` class + small IntersectionObserver in `script.js`, applied to each page's major content blocks. This is the "custom adapter" for Framer's scroll-animation system — same visual effect (fade + slide up on enter), implemented as a reusable ~15-line utility rather than per-element bespoke code.
  - Both respect `prefers-reduced-motion`, and the reveal observer falls back to showing everything immediately if `IntersectionObserver` isn't available, so content is never permanently stuck invisible.
- **No hover transitions.** Buttons and cards changed color/border instantly. Added `transition` on the properties that actually change (`border-color`, `background-color`, `transform`) at 0.2s ease — a clean CSS equivalent, not a byte-for-byte port of Framer's animation (checked: Framer's own button hover has `transition-duration: 0s` in computed styles, meaning it's driven by Framer Motion's JS spring physics, not CSS at all — a plain CSS transition is the correct, proportionate native-web substitute here, not a gap).

## Third correction pass (24 Aug 2026, same day) — real layout differences, not just animation

Recorded a full scroll-through of the live site (screenshots + a GIF, `tractionlabs-framer-scroll-reference.gif`) and found this build had real structural gaps beyond animation:

- **"How We Work" was a plain 4-card grid; the real layout is two-column with a sticky image.** On the live site, the four stage cards stack in a left column that scrolls, while a photo stays pinned in the right column as you scroll past. Rebuilt with `position: sticky` on the image column. Each stage card also has an icon (rebuilt as clean inline SVGs — not attempting to extract Framer's exact proprietary icon paths, which isn't meaningful to replicate for 4 small icons), a "Stage N" badge, and 2 tag pills per stage (previously missing entirely).
- **The Home "About" teaser was replaced with paraphrased copy instead of the real content.** The real section has a photo, an "About Traction" eyebrow, a checklist with checkmark icons ("From ₹0 to ₹10 Lakhs+ in Revenue," "Built to Scale Revenue, Not Just Reach"), and a "View About Traction" button — none of which were in the first version. Rebuilt to match.
- **"Contact Now" in the services tag list is a distinct white CTA button on the live site, not a plain pill** like the other 10 tags. Fixed.
- **A genuine bug found while verifying the above, not present before this pass:** images using `width="2400" height="2400"` HTML attributes plus `width: 100%` in CSS (with no explicit `height`) were rendering at their literal 2400px height instead of scaling proportionally — pushing all following content down by ~1900px. Root cause: relying on implicit aspect-ratio-from-attributes behavior wasn't reliable in testing. Fixed by adding explicit `height: auto` to every affected rule (`.content-split img`, `.process-sticky-image img`). Worth knowing if more large square images get added later — always set `height: auto` explicitly, don't rely on the attribute pair alone.

**Honesty note on scope:** "everything, pixel-for-pixel, including Framer's internal animation engine" isn't a well-defined target — Framer Motion is proprietary, and matching its exact spring-physics curves isn't meaningful to replicate by hand. What's tracked here is every *observable* difference (layout, copy, real assets, breakpoints, distinct animation techniques, interactive behavior) checked against the live site and fixed. If something still looks off, it's worth a fresh comparison rather than assuming this doc is exhaustive.

## Known limitations

- **Second video** (`assets/video/about-loop.mp4`) is downloaded but not integrated — on the live site it's a click-to-play video further down the page (not autoplay), likely in the "What is Traction Labs" section. `hero-glow.mp4` is integrated (see above).
- **Mobile hero typography** is a judgment call, not a measured value (see Typography above).
- **Contact form has no live backend** outside of Netlify's zero-config form handling (`data-netlify="true"`) — works if deployed there, needs a real endpoint otherwise.
- **Skip-link keyboard behavior**: CSS is correct and standard; full end-to-end confirmation in this specific browser-automation environment hit a window-focus quirk unrelated to the code (documented in the prior version of this file). Recommend one manual Tab-key check in a normal browser.
