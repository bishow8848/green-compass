import type { Block, Table } from "./build";

/**
 * Shorthand for the 2027 weekly series (./y2027-01.ts to ./y2027-13.ts): one
 * article every Tuesday from 5 January to 28 December 2027, rotating through
 * trekking, tours, climbing and activities.
 *
 * Two clusters, so the series can be written on its own and so that dated
 * pieces never crowd year-round guides off a product page:
 *   2027-guides    evergreen: comparisons, how-tos, destinations
 *   2027-seasonal  tied to a month, a festival or the year itself
 *
 * scripts/schedule-2027-series.mts writes them to the database.
 */
export const GUIDES = "2027-guides";
export const SEASONAL = "2027-seasonal";

export const fig = (image: string, alt: string, caption?: string): Block => ({ figure: { image, alt, caption } });

export const table = (head: string[], rows: string[][], note?: string): Block => ({
  table: { head, rows, note } satisfies Table,
});

export const faq = (question: string, answer: string) => ({ question, answer });

/** The Department of Tourism royalty table the climbing articles quote from. */
export const DOT_FEES = "https://tourismdepartment.gov.np/pages/mountaineering-fee/";
