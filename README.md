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
| Mitgliedsbeiträge, 10er-Karten, Voltigieren | aus der Vereins-App, siehe unten |
| Preise für Ponyclub, Kurse und Pension | `src/pages/unterricht.astro`, `pension.astro`, `src/data/offers.ts` |
| PDFs (Satzung, Antrag, Elterninfo) | `public/downloads/` |
| Fotos | `src/assets/photos/` |
| Farben und Schriften | `src/styles/global.css` |

## Preise aus der Vereins-App

Mitgliedsbeiträge, 10er-Karten und Voltigieren pflegt das Büro in der App. Der Workflow „Preise prüfen“ (`.github/workflows/preise.yml`) schaut alle 15 Minuten nach und veröffentlicht die Seite neu, wenn sich ein Preis geändert hat; nach etwa einer halben Stunde ist sie aktuell. Ein Schlüssel ist dafür nicht nötig. Steht schon ein neuer Preis mit Datum fest, zeigt die Seite beide („ab 1.7.2027: 140,00 €“); ab diesem Tag nur noch den neuen. Der Build liest die Preise unter der Adresse aus der Actions-Variable `PREISE_URL`. Antwortet die App nicht oder fehlt ein Preis, bricht der Build ab und die bisherige Seite bleibt online.

Ohne `PREISE_URL`, also auch beim Entwickeln, gelten die Preise in `src/data/preise.json`. Bis die App online ist, werden sie dort geändert.

Kommen keine neuen Preise mehr an, unter Actions nachsehen, ob „Preise prüfen“ noch eingeschaltet ist: GitHub schaltet zeitgesteuerte Workflows in öffentlichen Repositorys nach 60 Tagen ohne Aktivität ab. Der Workflow schaltet sich deshalb bei jedem Lauf selbst wieder ein.

Schriften sind lokal eingebunden (keine Google-Fonts-Abfrage), es gibt keine Tracker oder Cookies.
