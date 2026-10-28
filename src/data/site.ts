import { url } from "../lib/url";

export const club = {
  name: "Reitverein Gut Hanbruch e.V.",
  short: "RV Gut Hanbruch",
  tagline: "Reitschule und Pensionsstall im Aachener Süden",
  street: "Hanbrucher Weg 1",
  city: "52074 Aachen",
  phone: { label: "+49 241 77337", href: "tel:+4924177337" },
  teacherPhone: { label: "+49 160 92630904", href: "tel:+4916092630904" },
  mail: "buero@reitverein-gut-hanbruch.de",
  instagram: "https://www.instagram.com/rvhanbruch/",
  reitbuch: "https://rv-gut-hanbruch.reitbuch.com/course.php",
  map: "https://www.openstreetmap.org/search?query=Hanbrucher%20Weg%201%2C%2052074%20Aachen",
  iban: "DE80 3905 0000 1072 9698 82",
  bank: "Sparkasse Aachen",
  paypalButtonId: "MQT8U7TXBF954",
};

export const nav = [
  { href: url("/unterricht"), label: "Unterricht" },
  { href: url("/pension"), label: "Pension" },
  { href: url("/verein"), label: "Verein" },
  { href: url("/archiv"), label: "Aktuelles" },
  { href: url("/unterstuetzung"), label: "Unterstützen" },
];

export const downloads = {
  satzung: url("/downloads/Satzung_Hanbruch_Mrz_2026.pdf"),
  antrag: url("/downloads/Aufnahmeantrag_Infos_Mitglieder_RV_Gut_Hanbruch_2020.pdf"),
  elterninfo: url("/downloads/Elterninfo_05_2024.pdf"),
};
