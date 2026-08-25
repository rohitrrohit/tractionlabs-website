# Clone Notes — Framer → Native

How this site maps to the live Framer original at
<https://tractionlabs.framer.website>, what was extracted vs. decided, and
where the two deliberately differ.

Everything in the "measured" column below was pulled programmatically from the
live site (`getComputedStyle`, CSS `--token-*` custom properties, and its own
`@media` rule text) — not eyeballed from screenshots.

---

## 1. Design tokens — extracted, not sampled

Framer exposes its design system as `--token-*` custom properties on `:root`.
All 34 were read directly. The ones this build uses:

| Purpose | Framer token | Value | Used here as |
|---|---|---|---|
| Brand blue | `f951c3a8` | `#0055fe` | `--accent` |
| Brand blue 20% | `ad10564e` | `#0055fe33` | `--accent-33` |
| Brand blue 15% | `f5219c3a` | `#0055fe26` | `--accent-26` |
| Brand blue 8% | `64bf095d` | `#0055fe14` | `--accent-14` |
| Deep navy | `b673076b` | `#000e2b` | `--navy` |
| White | `59e77027` | `#fff` | `--text` |
| White 60% | `8f8054d9` | `#fff9` | `--text-90` |
| White 50% | `d2ee1de5` | `#ffffff80` | `--text-80` |
| White 30% | `14f74354` | `#ffffff4d` | `--text-50` |
| Hairline | `d86f1591` | `#ffffff1a` | `--line-1a` |
| Page background | — | `#000` (measured on `body`) | `--bg` |

**Correction this pass:** an earlier version of this build used `#3b5bff` as the
accent. That was wrong — the real brand blue is `#0055fe`.

## 2. Typography — measured

Read from the live site's `--framer-font-size` / `--framer-letter-spacing` /
`--framer-line-height` inside its own media queries:

| Element | ≥810px | ≤809px |
|---|---|---|
| `h1` | 86px / 90px / −3.8px | 56px / 55px / −3.4px |
| `h2` | 54px / 50px / −1.9px | 35px / 32px / −2.0px |

Font: **DM Sans** (`"DM Sans", "DM Sans Placeholder", sans-serif` on the
original). Loaded here from Google Fonts.

Below 380px this build adds a tier the original does not have (h1 42px) —
see §6.

## 3. Geometry — measured

| Property | Value | Source |
|---|---|---|
| Section padding | `120px 120px 0` | computed style on `section` |
| Card radius | `20px` | computed style on a stage card |
| Card padding | `40px` | computed style on a stage card |
| Button radius | `10px` | computed style on "Get In Touch" |
| Button padding | `10px 18px` | computed style |
| Breakpoints | `810px` / `1200px` | the site's own `@media` rule text |

## 4. Page & section map

Framer names every node via `data-framer-name`. The Home page's top-level
sections, read straight from the DOM in document order:

| # | Framer name | This build | Notes |
|---|---|---|---|
| 1 | `Hero` + `BG Video` | `.hero` | autoplay/muted/loop background video |
| 2 | `About` | `#about` | image + checklist + CTA |
| 3 | `Why Choose Porto` | `#results` | template's internal name; renders as "Results" |
| 4 | `Process` | `#process` | sticky two-column, 4 stage cards |
| 5 | `Benefits` | `#benefits` | tag row + feature card + 4-up bento |
| 6 | `Showcase` | `#showcase` | click-to-play video |
| 7 | `Pricing` | `#pricing` | see §6 |
| 8 | `Testimonial` | `#testimonials` | see §6 |
| 9 | `CTA` | `#cta` | closing call to action |

Other routes: `/about`, `/pricing`, `/contact` — all four are real separate
pages on the original, not anchors on one scroller.

## 5. Animation & interaction inventory

| Behaviour | Original | This build |
|---|---|---|
| Hero entrance | elements invisible ~1s after load, then rise in | CSS `@keyframes rise`, staggered per child |
| Scroll reveal (blocks) | fade + rise as element enters viewport | `.reveal` + IntersectionObserver → `.is-in` |
| Scroll reveal (headings) | blur → sharpen | `.reveal-blur` (blur 10px → 0) |
| Hero logo marquee | two rows, opposite directions, seamless | CSS `@keyframes marquee-l/-r` on duplicated track |
| Card hover | lift + border glow | `transform: translateY(-4px)` + `border-color` |
| Button hover | colour shift | `background-color` transition, 0.25s |
| Mobile nav | slide-down panel | `.nav.is-open`, hamburger morphs to X |
| Background video | autoplay, muted, looped | same, plus a bottom gradient fade |
| Reduced motion | — | all of the above disabled under `prefers-reduced-motion` |

**Deliberate technical difference:** Framer drives hover/entrance animation
through Framer Motion's JS spring physics (its buttons compute to
`transition-duration: 0s` because CSS is not doing the work). This build uses
CSS transitions with an `cubic-bezier(.22,1,.36,1)` ease-out. Visually very
close; not a byte-identical motion curve. Replicating a proprietary spring
solver by hand would add a JS animation loop to every element for no user-
visible gain.

## 6. Deliberate content differences

These are **choices, not gaps** — all reversible in minutes.

| Original shows | This build shows | Why |
|---|---|---|
| Case studies for "Zolostays", "Loop By Zolo Co Living", "Z Vacations", "Z Hotels" with specific % results | An honest "results will be published as they come in" panel | These are the Landin template's stock example clients, not Traction Labs clients. Publishing invented client results to real prospects is deceptive and creates liability. |
| Testimonials from "John Smith", "Emily Davis", "David Lee" | An honest placeholder panel | Fabricated people. |
| Team page: Daniel Reed, James Turner, Michael Carter, William Scott, Ethan Mitchell, Isabella Hughes + portraits | Omitted | None match the real team. The 6 portrait images have `alt` text "Man Potrait" ×5 / "Woman Potrait" ×1 — exactly matching the 6 fake names. |
| "200+ Agencies Rated", "900+ People Rated", "₹10M+ Revenue Generated" | Omitted | Unverifiable claims inherited from the template. |
| Fixed pricing cards (₹45,000 / ₹1,50,000 per month, "Projects / Revisions / Licenses / Lifetime Updates") | "Quoted per business" + quote CTA | The feature list is generic SaaS-template copy unrelated to Meta Ads work, and the team has not settled which pricing scheme ships. |
| "Landin" brand name (still on the About page), "Westhill Studio" footer credit, "Made in Framer" badge | Removed | Template/platform artifacts. |

**To restore any of these:** each lives in a single `.note` block in the
relevant page — replace the block with real content once it exists.

## 7. Accessibility improvements over the original

Measured with the WCAG relative-luminance formula:

- `#0055fe` **as text** on `#000` = **3.73:1** — fails AA (needs 4.5:1). The
  original uses the raw brand blue for small accent text. This build uses
  `--accent-text: #6f9bff` = **7.81:1** for text, and keeps the true `#0055fe`
  for button fills, where white-on-blue = **5.63:1** and passes.
- Skip-to-content link on every page.
- Visible `:focus-visible` ring on all interactive elements.
- `aria-expanded` / `aria-controls` on the mobile nav; `Escape` closes it.
- Every decorative image has empty `alt`; the background video is
  `aria-hidden`.
- All motion respects `prefers-reduced-motion`.

## 8. Verification performed

- **Overflow:** all 4 pages × 9 viewport widths (320, 375, 390, 768, 810, 1024,
  1280, 1440, 1920) loaded in an iframe and checked for
  `scrollWidth > innerWidth`. **36/36 clean.**
- **Reveal system:** page scrolled in 10 increments; all 44 reveal targets
  confirmed to fire.
- **Nav:** open/close, `aria-expanded` sync, and `Escape` verified.
- **Console:** zero errors on all 4 pages.
- **Contrast:** computed, not assumed (see §7).

### Bug found and fixed during verification

`IntersectionObserver` only reports when the intersection ratio *changes*. A
fast scroll (anchor jump, End key, trackpad fling) can move an element from
below the viewport to above it between two frames — the ratio goes 0 → 0, no
callback fires, and the element stays **permanently invisible**. Measured: 18
of 44 elements stuck hidden. Fixed with a rAF-throttled scroll sweep that
reveals anything already scrolled past and unbinds itself once the pending set
is empty (`script.js`).

## 9. Known remaining gaps

Honest list — these are not done:

1. **~30 of the original's 40 images are unused.** Most are alternate crops or
   belong to the omitted fake-content sections. The decorative diagonal-line
   SVG near "Why Traction Labs" is not rebuilt.
2. **Marquee content differs.** The original scrolls client logo images; this
   build scrolls channel/service wordmarks, because the original's logos belong
   to the stock case studies (§6).
3. **No pixel-diff has been run** against the original. Verification was
   structural and measured, not image-differenced.
4. **Motion curves are CSS approximations** of Framer Motion springs (§5).
