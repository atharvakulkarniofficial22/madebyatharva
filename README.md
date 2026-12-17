# Atharva Kulkarni — Portfolio

Next.js (App Router) · React · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide.
Fonts (self-hosted, in `app/fonts`): Sora (headings, buttons), Plus Jakarta Sans (body, forms), Instrument Serif italic (accent words only).

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build && npm start
```

## Where to edit things

All content lives in `data/`. You rarely need to touch components.

| What | File |
| --- | --- |
| Name, email, WhatsApp, social links, hero text, SEO, showreel, profile photo | `data/site-config.ts` |
| Portfolio projects (titles, videos, thumbnails, details) | `data/projects.ts` |
| Filter names | `data/categories.ts` |
| Long-form section titles | `data/categories.ts` |
| FAQ / Tools / Results | `data/faq.ts`, `data/tools.ts`, `data/results.ts` |
| Colors | `app/globals.css` (`@theme`) |

## Replace placeholders

1. **Hero headline:** `hero.headline` in `site-config.ts`. Words between `*asterisks*` use the serif italic accent.
2. **Hero background video (optional):** set `hero.backgroundVideo` (e.g. `/videos/hero-bg.mp4`). It plays muted at very low opacity. Blank = animated blue aurora.
3. **Showreel (hero frame):** put the file in `public/videos` and a poster in `public/images`, then set `showreel` in `site-config.ts`.
4. **Long-form work:** `data/projects.ts` has 2 slots per section (YouTube, Documentary, Map-based, 2D/Sound). Set `video` (mp4 in `public/videos`). It autoplays muted on a loop in the grid, and opens large on click. Optionally set `thumbnail`. Then remove `placeholder: true`.
5. **Reels:** the 8 `reel-0x` entries loop right to left. Set `video` to a short, compressed vertical mp4 (under about 3 MB each) so they autoplay smoothly. Add or remove entries freely (6 to 8 recommended).
6. **Profile photo:** `profileImage`. **Socials:** `social.*` (Instagram, LinkedIn, Discord, YouTube, X, Reddit, Facebook). Empty ones show dimmed and are not clickable until you add the URL.

## Contact form

Set one of these (checked in this order):

1. `NEXT_PUBLIC_FORM_ENDPOINT` — e.g. a Formspree / Getform / Web3Forms URL. The form POSTs JSON.
2. `email` in `data/site-config.ts` — the form opens a pre-filled email draft.

If neither is set, the form shows a clear "not connected" message instead of pretending to send.

Copy `.env.example` to `.env.local` for local values.

## Deploy to Vercel

1. Push to GitHub and import the repo in Vercel (framework auto-detected).
2. Add env vars: `NEXT_PUBLIC_SITE_URL` (your domain) and optionally `NEXT_PUBLIC_FORM_ENDPOINT`.
3. Deploy.

## Placeholders still to replace

- `email`, `whatsapp`
- Social URLs (LinkedIn, Discord, YouTube, X, Reddit, Facebook) and confirm the Instagram handle
- Showreel video and poster
- All 16 sample projects and reels (thumbnails, videos, real titles and details)
- Profile photo and final bio wording
- Results numbers / testimonials (none invented)
- Production domain (`NEXT_PUBLIC_SITE_URL`)

## Notes

- Custom cursor is disabled on touch devices; all motion respects `prefers-reduced-motion`.
- No audio autoplays. Map Blue (`#5B8CFF`) is used only for map visuals.
