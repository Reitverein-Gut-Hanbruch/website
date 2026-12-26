import stored from "./preise.json";

/**
 * Preise in Cent. Die Vereins-App kennt die aktuellen (PREISE_URL, im Workflow gesetzt); der Workflow
 * „Preise prüfen“ baut die Seite neu, wenn sich einer ändert. Antwortet sie nicht oder fehlt ein Preis, bricht der Build
 * ab und die bisherige Seite bleibt online. Ohne PREISE_URL gelten die Preise aus preise.json.
 */
const source = process.env.PREISE_URL;

interface Price {
  cents: number;
  /** Der nächste Preis und sein erster Tag, wenn er schon feststeht */
  next: { from: string; cents: number } | null;
}

async function load(url: string): Promise<Record<string, Price>> {
  const response = await fetch(url, { signal: AbortSignal.timeout(20_000) });
  if (!response.ok) throw new Error(`Preise nicht geladen: ${url} antwortet mit ${response.status}`);
  const { prices } = (await response.json()) as { prices: ({ id: string } & Price)[] };
  return Object.fromEntries(prices.map((p) => [p.id, p]));
}

const prices: Record<string, Price> = source
  ? await load(source)
  : Object.fromEntries(Object.entries(stored).map(([id, cents]) => [id, { cents, next: null }]));

export const alle = Object.entries(prices).map(([id, { cents, next }]) => ({ id, cents, next }));

const amount = (id: string) => {
  if (!prices[id]) throw new Error(`Diesen Preis gibt es nicht: ${id}`);
  return prices[id].cents;
};

const euro = (cents: number) => `${(cents / 100).toFixed(2).replace(".", ",")} €`;

/** "130,00 €" */
export const preis = (id: string) => euro(amount(id));

/** Der nächste Preis, solange er noch nicht gilt; ab dem Tag selbst liefert die App nur noch den neuen */
export const kuenftig = (id: string) => {
  const next = prices[id]?.next;
  return next ? { ab: next.from.split("-").reverse().map(Number).join("."), preis: euro(next.cents) } : null;
};

/** "130,00 €", oder "–", wenn es diesen Preis nicht gibt */
export const preisOderStrich = (id: string) => (prices[id] ? preis(id) : "–");

/** Der niedrigste dieser Preise, kurz: "130 €", "17,50 €" */
export const preisKurz = (...ids: string[]) => {
  const lowest = Math.min(...ids.map(amount));
  return `${(lowest / 100).toFixed(lowest % 100 ? 2 : 0).replace(".", ",")} €`;
};
