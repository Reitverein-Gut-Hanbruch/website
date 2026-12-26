import { alle } from "../data/preise";

/** Die Preise, mit denen diese Seite gebaut wurde. Der Workflow „Preise prüfen“ vergleicht sie mit denen der App. */
export const GET = () => Response.json({ prices: alle });
