// Sales/checkout selection handoff for the Oráculo.
// Key documented by the Payments integration contract.
const SELECTION_KEY = "vibe.checkout.selection.v1";

export const ORACLE_PRODUCT_ID = "6b0cbd8bbfe3475417cc5c56";
export const ORACLE_PRICE_ID = "6b0cbd8bbfe3475417cc5c62";

// Post-purchase upsell: "Manual Tiradas Oráculo" (offered on /gracias only).
export const TIRADAS_PRODUCT_ID = "6b19de9ec34b35195416dfc7";
export const TIRADAS_PRICE_ID = "6b19de9ec34b35195416dfcf";

/** Persist the oracle as the only item in the checkout selection. */
export function writeOracleSelection() {
  if (typeof window === "undefined") return;
  const data = {
    items: [{ priceId: ORACLE_PRICE_ID, quantity: 1 }],
  };
  try {
    window.localStorage.setItem(SELECTION_KEY, JSON.stringify(data));
  } catch {
    /* ignore quota / private mode */
  }
}

/** Write the oracle selection to localStorage, then navigate to /checkout. */
export function buyOracle(navigate: (opts: { to: string }) => void) {
  writeOracleSelection();
  navigate({ to: "/checkout" });
}
