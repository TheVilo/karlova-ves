// Pomocník na odkazy, ktorý funguje aj keď web beží v podpriečinku
// (napr. /karlova-ves/). BASE_URL nastavuje astro.config.mjs.
const BASE = import.meta.env.BASE_URL;

export function withBase(path: string): string {
  const base = BASE.endsWith("/") ? BASE : BASE + "/";
  return base + String(path).replace(/^\//, "");
}
