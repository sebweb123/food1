# Benedicts — concept restaurant site

A fast, minimalist, editorial marketing site for *Benedicts*, a modern British
restaurant in Norwich. Built as a **portfolio concept / spec mockup** — not the
live brand. All copy is concept copy in a fine-dining voice; anything marked
`[to confirm]` is a placeholder a real engagement would replace with
client-approved content.

Built with **Astro** (static-first), **vanilla CSS** design tokens, and
**GSAP** for a choreographed hero timeline + restrained scroll reveals. No
backend this pass: booking and contact are designed front-end flows only.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # runs `astro check` then a static build → dist/
npm run preview  # serve the built site
```

> This machine had no Node installed during the build, so a local Node 22 runtime
> was unpacked to `~/.local/node`. If `node`/`npm` aren't on your PATH, prepend it:
> `export PATH="$HOME/.local/node/bin:$PATH"`. Any Node ≥ 18 works.

## Pages

| Route | What it is |
|-------|-----------|
| `/` | Home — hero (GSAP showpiece), editorial intro, signature dishes, story teaser, sourcing, menu teaser, booking band, press strip |
| `/menus` | Native, indexable HTML menus (tasting / à la carte / wine) — **never PDFs** |
| `/story` | Chef philosophy, sourcing, sense of place (narrative, image-led) |
| `/book` | Inline multi-step reservation flow + designed confirmation (front-end only) |
| `/press` | Awards, rosettes, features |
| `/contact` | Location, hours, map placeholder, contact form + designed success state |

## Where things live

```
src/
├── styles/
│   ├── tokens.css        ← design tokens: colour, type scale, spacing (edit here)
│   └── global.css        ← reset, base type, layout primitives, no-FOUC + reduced-motion rules
├── lib/assets.ts         ← CENTRAL ASSET MAP (image/video slots → files, alt, ratios)
├── layouts/Base.astro    ← html shell, SEO/OG, Restaurant JSON-LD, header + footer
├── components/
│   ├── Header / Footer / Seo / Container / Section / MediaSlot
│   ├── home/             ← one component per homepage section
│   └── booking/BookingFlow.astro
├── content/
│   ├── menus/*.yaml       ← structured menu data (edit to change the menus)
│   └── press/*.md         ← press entries
├── content.config.ts     ← content collection schemas (menus, press)
├── scripts/              ← client-side TS: hero.client, reveals.client, booking.client
└── pages/                ← the six routes
src/assets/               ← generated stills (optimised by Astro <Image>)
public/assets/            ← static assets served as-is (OG image, optional video clips)
```

### Tokens & fonts
All visual variables are in [`src/styles/tokens.css`](src/styles/tokens.css).
Fonts are **Fraunces** (display) + **Inter** (body), self-hosted via
`@fontsource` (imported at the top of `global.css`) for performance and no
layout shift. These are free stand-ins — a real engagement could swap the
display face to a licensed Didone (Canela / GT Sectra) and body to Söhne by
changing `--font-display` / `--font-body` and the `@fontsource` imports.

### Editing menus & press (no layout changes needed)
- **Menus** — edit/add YAML files in `src/content/menus/`. Shape: `title`,
  `kind` (`tasting` | `carte` | `wine`), `order`, optional `intro`/`note`, and
  `sections[]` each with `dishes[]` (`name`, `description?`, `dietary?`,
  `price?`). The `/menus` page renders whatever is there, sorted by `order`.
- **Press** — add markdown files in `src/content/press/` with frontmatter
  (`title`, `order`, `source?`, `date?`, `excerpt?`, `placeholder?`). Set
  `placeholder: true` for `[to confirm]` items so they read as pending.

Schemas live in [`src/content.config.ts`](src/content.config.ts).

## Imagery & video — the asset map (Higgsfield / MCP)

All photography here was **AI-generated with Higgsfield** and dropped into clean,
named slots. Every slot is declared once in
[`src/lib/assets.ts`](src/lib/assets.ts) — components never hardcode paths.

- **Stills**: put the file in `src/assets/` using the slot's `file` name; Astro's
  `<Image>` then optimises it (responsive `widths`, modern formats, lazy, reserved
  aspect ratio → no layout shift). Current slots: `hero-dish`, `signature-01..04`,
  `story-room`, `sourcing-field`, `press-bg`.
- **Video** (first-class, optional): set `video` (and `poster`) on a slot to a
  file in `public/assets/`. `MediaSlot` renders a muted, looping clip with a
  poster fallback and **only autoplays when motion is allowed** (see
  `scripts/reveals.client.ts`). The hero `video` slot is wired but commented out
  until a clip is produced.
- If a slot's still is missing, `MediaSlot` renders a **labelled placeholder** at
  the correct ratio (using the slot's `note`) so nothing shifts.

To swap any asset: replace the file (or change `file`/`alt`/`ratio`) in the map.

## Motion & accessibility
- Hero uses a single GSAP master timeline (heading lines → subtext → image clip
  wipe → CTA, overlapped). Subsequent sections use ScrollTrigger reveals
  (`[data-reveal]`, `[data-reveal-group]`).
- Initial hidden states are set in CSS only when JS is present (`.js` on
  `<html>`), so there's **no FOUC** and no-JS users still see content.
- **`prefers-reduced-motion` is honoured everywhere**: animations are skipped and
  the final state shows instantly; background video shows its poster and does not
  autoplay.
- Semantic HTML, logical headings, visible focus styles, labelled form fields,
  keyboard-navigable booking flow with focus moved to each step.

## SEO
Per-page `<title>`/description/Open Graph via `Seo.astro`; site-wide `Restaurant`
structured data (JSON-LD) in `Base.astro`. Menus are native HTML, so they're
fully indexable.

## Out of scope (clean extension points left for later)
- **Booking backend** — `scripts/booking.client.ts` `confirmBooking()` is a stub;
  POST the reservation there and wire a real availability source.
- **Contact backend** — `contact.astro`'s submit handler is front-end only.
- **Headless CMS** — content collections are ready to be backed by a CMS;
  schemas in `content.config.ts` define the contract.
- **Real Higgsfield production + hero video** — slots and the asset map are
  populated and ready; see `src/lib/assets.ts`.
- Analytics, map embed (`contact.astro` has a placeholder), real address/hours.

Search the source for `TODO` / `[to confirm]` to find every extension point.
