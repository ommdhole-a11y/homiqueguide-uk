// Property purchase tax for a home that will be lived in. Rates checked 24 December 2026:
// SDLT https://www.gov.uk/stamp-duty-land-tax/residential-property-rates
// LBTT https://revenue.scot/taxes/land-buildings-transaction-tax/residential-property
const slice = (price, bands) => {
  let tax = 0, from = 0;
  for (const [upTo, rate] of bands) {
    if (price > from) tax += (Math.min(price, upTo) - from) * rate;
    from = upTo;
  }
  return Math.round(tax);
};

const SDLT = [[125000, 0], [250000, 0.02], [925000, 0.05], [1500000, 0.1], [Infinity, 0.12]];
const SDLT_FIRST = [[300000, 0], [500000, 0.05]];
const LBTT = [[145000, 0], [250000, 0.02], [325000, 0.05], [750000, 0.1], [Infinity, 0.12]];
const LBTT_FIRST = [[175000, 0], ...LBTT.slice(1)];

// buyer: "first" (first-time buyer), "mover" or "additional" (second home or buy-to-let).
export function purchaseTax(price, buyer, scotland = false) {
  if (scotland) return slice(price, buyer === "first" ? LBTT_FIRST : LBTT) + (buyer === "additional" ? Math.round(price * 0.08) : 0);
  if (buyer === "first" && price <= 500000) return slice(price, SDLT_FIRST);
  return slice(price, SDLT) + (buyer === "additional" ? Math.round(price * 0.05) : 0);
}
