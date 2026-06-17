import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const kategorie = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/kategorie" }),
  schema: z.object({
    nazov: z.string(),
    poradie: z.number().default(0),
    vekoveOznacenie: z.string(),
    vek: z.string(),
    trener: z.string().optional().default(""),
    treningy: z.string().optional().default(""),
    popis: z.string().optional().default(""),
  }),
});

const novinky = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/novinky" }),
  schema: z.object({
    titulok: z.string(),
    datum: z.coerce.date(),
    perex: z.string().optional().default(""),
    telo: z.string().optional().default(""),
  }),
});

export const collections = { kategorie, novinky };
