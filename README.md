# Reitverein Gut Hanbruch e.V. – Website

Statische Website mit [Astro](https://astro.build). Ergebnis ist ein Ordner `dist/` mit reinen HTML-, CSS- und Bilddateien, der über GitHub Pages ausgeliefert wird.

## Entwickeln

```sh
npm install
npm run dev      # http://localhost:4321 (oder per --port)
npm run build    # erzeugt dist/
```

Node 18.20+, 20.3+ oder 22+.

## Veröffentlichen

Jeder Push auf `main` baut die Seite über `.github/workflows/deploy.yml` und veröffentlicht sie mit GitHub Pages. Ohne eigene Domain liegt sie unter `https://reitverein-gut-hanbruch.github.io/website/`; ist in den Pages-Einstellungen eine eigene Domain eingetragen, baut der Workflow automatisch für diese Domain. Die Domain `reitverein-gut-hanbruch.de` liegt bei IONOS und zeigt per DNS auf GitHub Pages.

## Neuen Aushang (Aktuelles) anlegen

1. Neue Datei in `src/content/news/`, z. B. `hoffest-2027.md`. Der Dateiname wird zur Adresse: `/archiv/hoffest-2027`.
2. Kopf der Datei:

   ```md
   ---
   title: Hoffest
   date: 2027-07-01
   topic: Save the Date
   teaser: "Ein Satz für die Stalltafel auf der Startseite."
   image: /aktuelles/hoffest-2027.webp   # optional, Datei in public/aktuelles/
   imageAlt: Handzettel zum Hoffest      # Bildbeschreibung, wenn image gesetzt
   ---
   ```

3. Darunter der Text in Markdown (`**fett**`, `- Liste`, `## Zwischenüberschrift`, `[Link](https://…)`).
4. Änderung auf `main` pushen, die Seite wird automatisch veröffentlicht. Die vier neuesten Aushänge erscheinen automatisch auf der Startseite.

## Wo steht was?

| Inhalt | Datei |
|---|---|
| Adresse, Telefon, E-Mail, IBAN, Reitbuch-Link | `src/data/site.ts` |
| Angebote auf der Startseite (Boxentüren) | `src/data/offers.ts` |
| Preise Unterricht / Pension / Mitgliedschaft | `src/pages/unterricht.astro`, `pension.astro`, `verein.astro` |
| PDFs (Satzung, Antrag, Elterninfo) | `public/downloads/` |
| Fotos | `src/assets/photos/` |
| Farben und Schriften | `src/styles/global.css` |

Schriften sind lokal eingebunden (keine Google-Fonts-Abfrage), es gibt keine Tracker oder Cookies.
