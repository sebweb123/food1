import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/*
  Content lives here so the kitchen team can edit menus and press without
  touching layout. Menus are structured YAML (course → dish); press is markdown.
  Add a file, keep the shape, and the pages pick it up automatically.
*/

const dish = z.object({
  name: z.string(),
  description: z.string().optional(),
  /** e.g. ["v", "vg", "gf"] */
  dietary: z.array(z.string()).optional(),
  /** Free text so "£32" or "[Price to confirm]" both work */
  price: z.string().optional(),
});

const menus = defineCollection({
  loader: glob({ pattern: "**/*.{yaml,yml}", base: "./src/content/menus" }),
  schema: z.object({
    title: z.string(),
    kind: z.enum(["tasting", "carte", "wine"]),
    order: z.number().default(0),
    intro: z.string().optional(),
    sections: z
      .array(
        z.object({
          name: z.string().optional(),
          dishes: z.array(dish),
        }),
      )
      .optional(),
    note: z.string().optional(),
  }),
});

const press = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/press" }),
  schema: z.object({
    title: z.string(),
    order: z.number().default(0),
    source: z.string().optional(),
    date: z.string().optional(),
    excerpt: z.string().optional(),
    /** true => still a [to confirm] placeholder */
    placeholder: z.boolean().default(false),
  }),
});

export const collections = { menus, press };
