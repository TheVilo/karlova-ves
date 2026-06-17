import { config, fields, collection } from "@keystatic/core";

export default config({
  storage: { kind: "local" },
  ui: {
    brand: { name: "Karlovka CMS" },
  },
  collections: {
    kategorie: collection({
      label: "Kategórie",
      slugField: "nazov",
      path: "src/content/kategorie/*",
      format: { data: "json" },
      schema: {
        nazov: fields.slug({ name: { label: "Názov kategórie" } }),
        poradie: fields.integer({
          label: "Poradie v zozname",
          defaultValue: 0,
        }),
        vekoveOznacenie: fields.text({
          label: "Vekové označenie (napr. U11)",
        }),
        vek: fields.text({ label: "Vek (napr. 9–11 rokov)" }),
        trener: fields.text({ label: "Tréner" }),
        treningy: fields.text({ label: "Tréningy (kedy)" }),
        popis: fields.text({ label: "Popis kategórie", multiline: true }),
      },
    }),
    novinky: collection({
      label: "Novinky",
      slugField: "titulok",
      path: "src/content/novinky/*",
      format: { data: "json" },
      schema: {
        titulok: fields.slug({ name: { label: "Titulok" } }),
        datum: fields.date({ label: "Dátum" }),
        perex: fields.text({ label: "Krátky perex", multiline: true }),
        telo: fields.text({ label: "Text novinky", multiline: true }),
      },
    }),
  },
});
