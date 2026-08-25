# Deployment

## Measured performance (not estimated)

Checked directly against a local server, per page: **Home loads 5 local requests, ~58KB** (HTML + CSS + JS + logo + hero image), plus one external Google Fonts request for DM Sans. About/Pricing/Contact are lighter (no large hero image). Total `assets/images/` is 1.3MB across all pages combined (each page only loads its own images, not all of them at once) — genuinely light for a page with a real photo, not a bare-bones shell anymore now that real assets replaced the zero-asset first draft.

`assets/video/` (3.9MB, 2 files) is downloaded but **not yet linked from any page** — see `ARCHITECTURE.md` "Known limitations." It doesn't affect load time until it's actually embedded somewhere.

## Hosting options compared

| | Free tier | Custom domain | HTTPS | Deploy method | Catch |
|---|---|---|---|---|---|
| **Vercel** | Yes, generous | Yes, free | Automatic | CLI (`vercel --prod`) or GitHub-connected | None significant for a static site this size |
| **Netlify** | Yes, generous | Yes, free | Automatic | Drag-and-drop at netlify.com/drop, or CLI | Drop deploys aren't tied to git — you'd re-drag on every update unless you connect a repo |
| **Cloudflare Pages** | Yes, generous | Yes, free | Automatic | CLI or GitHub-connected | Slightly more setup than the other two |
| **GitHub Pages** | Yes, but only on **public** repos (or a paid GitHub plan for private ones) | Yes, free | Automatic | Push to a branch | **Doesn't work here** — the main `TractionLabs` repo is private, and Pages needs a paid plan to serve from it. Would require either upgrading GitHub, or moving just this `website/` folder into a separate public repo (see below) |

**Recommendation: Vercel or Netlify.** Both are genuinely free at this traffic level, both give HTTPS and a custom domain for nothing, and neither requires touching the private business repo's visibility. There's no meaningful reason to prefer one over the other for a static site this simple — pick whichever login flow (GitHub/email) is more convenient.

## Deploy steps

### Vercel
```bash
cd website
npx vercel login      # opens browser, sign up/in free
npx vercel --prod      # deploys, prints the live URL
```

### Netlify (no terminal needed)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag the `website/` folder onto the page
3. Live instantly; sign up afterward only if you want to manage/update it later

## If GitHub Pages is wanted specifically

Not recommended over Vercel/Netlify for this project (no functional benefit, and it's the only option here with a real obstacle), but if desired later: create a new **public** repo containing only the contents of `website/` (not the whole `TractionLabs` repo — that must stay private, it has pricing/client data in it), then enable Pages on that new repo from its default branch.

## Environment variables

None. This is a static site with no API calls, no secrets, and no build step — there's nothing to configure per-environment.

## Custom domain, once bought

Whichever host is chosen (Vercel/Netlify), add the domain in that host's dashboard and point its DNS (an A/ALIAS or CNAME record, per the host's instructions) at the host — not at GoDaddy/Hostinger's own hosting product, since neither of those actually serves this site.
