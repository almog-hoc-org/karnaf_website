/**
 * Real deals, for the ledger on the homepage and /premium
 * (components/home/DealLedger.tsx). The list is empty on purpose: the
 * ledger renders nothing until there is something true to show.
 *
 * Before adding a row:
 *  - the deal happened, and the numbers are the ones on the contract;
 *  - the customer agreed in writing to have it shown (city and month only —
 *    never a name, a street or anything that identifies them);
 *  - never a sample, an estimate or a "typical" deal. An empty ledger is
 *    honest; an invented row is not.
 */
export interface Deal {
  city: string;
  /** Month the contract was signed, "YYYY-MM". */
  signed: string;
  /** Rooms, e.g. 4 or 3.5. */
  rooms: number;
  /** The price on the listing or the developer's price list, ₪. */
  asking: number;
  /** The price on the signed contract, ₪. */
  paid: number;
  /** How we were involved. */
  track: "premium" | "course";
}

export const deals: Deal[] = [];
