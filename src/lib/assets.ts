import type { ImageMetadata } from "astro";

/*
  CENTRAL ASSET MAP
  -----------------
  Every image/video slot on the site is declared here once. This is the single
  place to swap in Higgsfield/MCP output — components never hardcode paths.

  Stills:  drop the generated file into `src/assets/` using the `file` name below.
           Astro's <Image> then optimises it (responsive, modern formats, lazy).
  Video:   drop the optional looping clip + poster into `public/assets/` and set
           `video` / `poster`. Served as-is (muted, looping, reduced-motion aware).

  If a slot's still is not present yet, <MediaSlot> renders a labelled placeholder
  at the correct aspect ratio (using `note`) so layout never shifts.
*/

// Eagerly import every still in src/assets. Filenames are matched against `file`.
const files = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/*.{jpg,jpeg,png,webp,avif}",
  { eager: true },
);

export interface AssetSlot {
  /** Filename expected inside src/assets/ */
  file: string;
  /** Aspect ratio, CSS `aspect-ratio` syntax — reserves space, prevents layout shift */
  ratio: string;
  /** Descriptive alt text (decorative slots may use "") */
  alt: string;
  /** Intended subject & treatment — guidance for whoever wires the real asset */
  note: string;
  /** Optional looping clip in public/assets/ (e.g. "assets/hero.mp4") */
  video?: string;
  /** Optional poster still in public/assets/ for the video */
  poster?: string;
}

export const assets = {
  "hero-dish": {
    file: "hero-dish.png",
    ratio: "3 / 2",
    alt: "A single modern British dish, plated with restraint and lit by soft window light.",
    note: "Hero — full-bleed editorial plated dish, dramatic directional light, generous negative space. Optional muted loop clip via `video`.",
    // video: "assets/hero-loop.mp4", // TODO: wire Higgsfield hero loop when produced
    // poster: "assets/hero-dish.jpg",
  },
  "signature-01": {
    file: "signature-01.png",
    ratio: "3 / 4",
    alt: "Norfolk asparagus glossed with brown butter and scattered with wild garlic.",
    note: "Signature 01 — Norfolk Asparagus · Brown Butter · Wild Garlic. Close crop.",
  },
  "signature-02": {
    file: "signature-02.png",
    ratio: "3 / 4",
    alt: "Cromer crab dressed with cucumber and sea herbs, served cool.",
    note: "Signature 02 — Cromer Crab · Cucumber · Sea Herbs. Close crop, cool light.",
  },
  "signature-03": {
    file: "signature-03.png",
    ratio: "3 / 4",
    alt: "Aged Red Poll beef cooked over fire with ember onion and bone marrow.",
    note: "Signature 03 — Aged Red Poll Beef · Ember Onion · Bone Marrow. Firelit, smoky.",
  },
  "signature-04": {
    file: "signature-04.png",
    ratio: "3 / 4",
    alt: "Burnt honey custard with sheep's milk and toasted oats.",
    note: "Signature 04 — Burnt Honey Custard · Sheep's Milk · Toasted Oats. Warm, silken.",
  },
  "story-room": {
    file: "story-room.png",
    ratio: "3 / 4",
    alt: "The intimate Benedicts dining room, set quietly in soft daylight.",
    note: "Story — interior of the small dining room, refined and calm, one set table.",
  },
  "sourcing-field": {
    file: "sourcing-field.png",
    ratio: "3 / 2",
    alt: "A Norfolk field at golden hour under a wide East Anglian sky.",
    note: "Sourcing — Norfolk farmland / produce beds, golden hour, documentary mood.",
  },
  "press-bg": {
    file: "press-bg.png",
    ratio: "16 / 9",
    alt: "",
    note: "Press — very soft, near-monochrome linen/ceramic texture as a quiet backdrop.",
  },
} satisfies Record<string, AssetSlot>;

export type AssetKey = keyof typeof assets;

/** Returns the optimised ImageMetadata for a slot, or null if the still isn't present yet. */
export function getAssetImage(key: AssetKey): ImageMetadata | null {
  const slot = assets[key];
  const mod = files[`/src/assets/${slot.file}`];
  return mod?.default ?? null;
}
