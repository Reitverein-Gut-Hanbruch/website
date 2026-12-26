import type { ImageMetadata } from "astro";
import { url } from "../lib/url";
import { preisKurz } from "./preise";
import haflinger from "../assets/photos/haflinger.jpg";
import ferienkurse from "../assets/photos/ferienkurse.jpg";
import voltigieren from "../assets/photos/voltigieren.jpg";
import dressur from "../assets/photos/dressur.jpg";
import herbst from "../assets/photos/herbst.jpg";
import stallTuer from "../assets/photos/stall-tuer.jpg";

export type Who = "kind" | "ich" | "pferd";

export interface Offer {
  title: string;
  href: string;
  who: Who[];
  photo: ImageMetadata;
  alt: string;
  /** Focal point for object-position */
  focus?: string;
  /** Bookable as a course in the Online-Reitbuch */
  book?: boolean;
  facts: [string, string][];
}

export const whoOptions: { id: Who; label: string; summary: string }[] = [
  { id: "kind", label: "Mein Kind", summary: "Angebote für Kinder und Jugendliche" },
  { id: "ich", label: "Mich selbst", summary: "Angebote für Jugendliche und Erwachsene" },
  { id: "pferd", label: "Mein Pferd", summary: "Angebote für Pferdebesitzer:innen" },
];

export const offers: Offer[] = [
  {
    title: "Ponyclub",
    href: url("/unterricht#ponyclub"),
    book: true,
    who: ["kind"],
    photo: haflinger,
    alt: "Ein Haflinger und ein Schimmelpony schauen über den Zaun",
    focus: "30% 50%",
    facts: [
      ["Alter", "ab 4 Jahre"],
      ["Wann", "samstags, 14.30–16.30 Uhr"],
      ["Kosten", "25 € pro Termin"],
    ],
  },
  {
    title: "Ferienkurse",
    href: url("/unterricht#ferien"),
    book: true,
    who: ["kind"],
    photo: ferienkurse,
    alt: "Kinder mit Reithelmen putzen einen Haflinger vor dem Stall",
    focus: "55% 45%",
    facts: [
      ["Alter", "Grundschulalter"],
      ["Wann", "in den Schulferien"],
      ["Kosten", "ab 29 €"],
    ],
  },
  {
    title: "Voltigieren",
    href: url("/unterricht#voltigieren"),
    who: ["kind", "ich"],
    photo: voltigieren,
    alt: "Ein Mädchen im Voltigieranzug turnt auf dem Rücken eines schwarzen Pferdes, die Hände an den Griffen des Voltigiergurts",
    focus: "50% 45%",
    facts: [
      ["Für", "Einstieg bis Turnier"],
      ["Training", "zwei Gruppen"],
      ["Kosten", `${preisKurz("monthly.voltigieren")} im Monat`],
    ],
  },
  {
    title: "Reitunterricht",
    href: url("/unterricht#reiten"),
    who: ["kind", "ich", "pferd"],
    photo: dressur,
    alt: "Eine Reiterin auf einem Rappen trabt auf dem Außenplatz",
    focus: "55% 50%",
    facts: [
      ["Für", "Einstieg bis Turnier"],
      ["Wie", "Longe, Gruppe, Einzel"],
      ["Kosten", `ab ${preisKurz("cards.GRUP10A", "cards.GRUP10B")} je 10er-Karte`],
    ],
  },
  {
    title: "Ausritte & Lehrgänge",
    href: url("/unterricht#ausritte"),
    who: ["ich", "pferd"],
    photo: herbst,
    alt: "Ein dunkles Pferd steht im Herbstlaub vor gelben Bäumen",
    focus: "50% 40%",
    facts: [
      ["Wo", "Aachener Stadtwald"],
      ["Dauer", "bis 90 Minuten"],
      ["Kosten", "1 Stunde der 10er-Karte"],
    ],
  },
  {
    title: "Pferdepension",
    href: url("/pension"),
    who: ["pferd"],
    photo: stallTuer,
    alt: "Ein Pferd mit heller Mähne schaut aus seiner Box",
    focus: "50% 45%",
    facts: [
      ["Boxen", "rund 30, meist Fenster"],
      ["Futter", "3× täglich"],
      ["Kosten", "ab 355 € im Monat"],
    ],
  },
];
