# FK Karlovka — web (Astro)

Hotový web klubu. Všetko sa dá spraviť cez prehliadač na GitHube —
bez programu na počítači. Výsledná adresa: https://karlova-ves.github.io

================================================================
NÁVOD: zavesenie na GitHub Pages s adresou karlova-ves.github.io
================================================================

KROK 1 — Rozbaľ zip
- Pravý klik na karlovka-web.zip → Extract / Rozbaliť.
- Vznikne priečinok karlovka-web s množstvom súborov.

KROK 2 — Založ ORGANIZÁCIU karlova-ves (zadarmo)
- Choď na https://github.com/account/organizations/new
- Vyber bezplatný plán (Free).
- Názov organizácie napíš PRESNE:  karlova-ves
  (ak je už obsadený, zvoľ podobný, napr. fk-karlova-ves — a potom musíš
   rovnaký názov použiť aj v kroku 3 a v súbore astro.config.mjs)

KROK 3 — V organizácii vytvor repozitár
- V organizácii klikni New repository.
- Názov repozitára napíš PRESNE:  karlova-ves.github.io
  (teda názov organizácie + .github.io — vďaka tomu pôjde web na
   adrese https://karlova-ves.github.io)
- Public → Create repository.

KROK 4 — Nahraj súbory cez prehliadač
- V prázdnom repozitári klikni odkaz "uploading an existing file".
- Otvor rozbalený priečinok karlovka-web, označ VŠETKO vnútri (Ctrl+A)
  a pretiahni to myšou do okna GitHubu.
  POZOR: nahrávaš OBSAH priečinka, a musí ísť aj skrytý priečinok .github
  (spúšťa automatické zostavenie). Ak ho nevidíš, zapni zobrazenie
  skrytých súborov.
- Dole napíš správu (napr. "prva verzia") → Commit changes.

KROK 5 — Zapni GitHub Pages
- Settings → vľavo Pages → "Source" nastav na "GitHub Actions". Ulož.

KROK 6 — Počkaj na zostavenie
- Záložka Actions → uvidíš bežať "Build a nasadenie na GitHub Pages"
  (~1–2 min). Po zelenej fajke je web živý na:
      https://karlova-ves.github.io

Pri každej ďalšej zmene sa web prestaví sám.

================================================================
Úprava textov (len cez prehliadač)
================================================================
Texty sú v jednoduchých súboroch:
- Kategórie:  src/content/kategorie/  (napr. u11.json)
- Novinky:    src/content/novinky/

1. Otvor súbor v repozitári → klikni ceruzku (Edit this file).
2. Prepíš text MEDZI úvodzovkami, napr.:
       "trener": "Doplniť"   ->   "trener": "Ján Novák"
   Úvodzovky a dvojbodky nechaj tak.
3. Commit changes → web sa do ~2 min sám zaktualizuje.

================================================================
Skutočná doména (napr. karlova-ves.sk) — neskôr
================================================================
Ak raz budeš mať vlastnú platenú doménu:
Settings → Pages → Custom domain → zadáš ju a podľa pokynov nastavíš.
Vtedy v astro.config.mjs zmeň aj riadok "site" na svoju doménu.

================================================================
Poznámky
================================================================
- Obsah je zatiaľ UKÁŽKOVÝ — skutočné texty si prepíšeš podľa návodu,
  obrázky nahráš do priečinka public/ (Add file → Upload files).
- Web je čisto statický → GitHub Pages ho hostuje zadarmo.
