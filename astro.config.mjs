// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import keystatic from "@keystatic/astro";

// Keystatic (CMS) beží len lokálne; pri build-e sa vynechá → web je statický.
const enableKeystatic = process.env.NODE_ENV !== "production";

export default defineConfig({
  // Cieľová adresa webu. Ak by názov organizácie bol iný, zmeň ho aj tu.
  site: "https://karlova-ves.github.io",
  integrations: [react(), ...(enableKeystatic ? [keystatic()] : [])],
});
