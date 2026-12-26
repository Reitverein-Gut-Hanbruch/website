import stored from "./preise.json";

/**
 * Preise in Cent. Die Vereins-App kennt die aktuellen (PREISE_URL, im Workflow gesetzt) und startet
 * einen neuen Build, wenn sich einer ändert. Antwortet sie nicht oder fehlt ein Preis, bricht der Build
 * ab und die bisherige Seite bleibt online. Ohne PREISE_URL gelten die Preise aus preise.json.
 */
const source = process.env.PREISE_URL;

async function load(url: string): Promise<Record<string, number>> {
  const response = await fetch(url, { signal: AbortSignal.timeout(20_000) });
  if (!response.ok) throw new Error(`Preise nicht geladen: ${url} antwortet mit ${response.status}`);
  const { prices } = (await response.json()) as { prices: { id: string; cents: number }[] };
  return Object.fromEntries(prices.map((p) => [p.id, p.cents]));
}

const cents: Record<string, number> = source ? await load(source) : stored;

const amount = (id: string) => {
  if (cents[id] === undefined) throw new Error(`Diesen Preis gibt es nicht: ${id}`);
  return cents[id];
};

/** "130,00 €" */
export const preis = (id: string) => `${(amount(id) / 100).toFixed(2).replace(".", ",")} €`;

/** "130,00 €", oder "–", wenn es diesen Preis nicht gibt */
export const preisOderStrich = (id: string) => (cents[id] === undefined ? "–" : preis(id));

/** Der niedrigste dieser Preise, kurz: "130 €", "17,50 €" */
export const preisKurz = (...ids: string[]) => {
  const lowest = Math.min(...ids.map(amount));
  return `${(lowest / 100).toFixed(lowest % 100 ? 2 : 0).replace(".", ",")} €`;
};
