// Gives each city's text (cityText.js) its official figures, and builds the
// charts and tables shown with it.
import { purchaseTax } from "@/lib/propertyTax";
import { CITY_TEXT } from "./cityText";

export const UPDATED = "2027-01-02";
export const UK_AVERAGE = { price: 273000, change: 1.1, rent: 1415 };

const gbp = (n) => `£${Math.round(n).toLocaleString("en-GB")}`;

export function cityStatsCards(c) {
  const s = c.stats;
  const move = Math.abs(s.change) < 0.5 ? "flat" : `${s.change > 0 ? "up" : "down"} ${Math.abs(s.change).toFixed(1)}%`;
  return [
    ["Average house price", gbp(s.price), `October 2026, ${move} in a year`, "home"],
    [c.rentArea ? `Rent, ${c.rentArea}` : "Average rent", `${gbp(s.rent)} a month`, "November 2026", "key"],
    ["First-time buyers paid", gbp(s.ftb), "on average", "save"],
    ["Typical full-time pay", gbp(s.pay), "a year, before tax", "wallet"],
  ];
}

export function cityGuide(c) {
  const s = c.stats, t = s.byType, tax = c.scotland ? "LBTT" : "Stamp Duty";
  const row = (label, price, buyer) => [label, gbp(price), gbp(purchaseTax(price, buyer, c.scotland))];
  return CITY_TEXT[c.slug]({
    price: gbp(s.price), rent: gbp(s.rent), ftb: gbp(s.ftb), mover: gbp(s.mover), pay: gbp(s.pay), bandD: s.bandD && gbp(s.bandD),
    type: { detached: gbp(t.detached), semi: gbp(t.semi), terraced: gbp(t.terraced), flat: gbp(t.flat) },
    beds: (s.rentBeds || []).map(gbp),
    areas: c.areas,
    bars: (note) => ({ bars: [["Detached", t.detached, gbp(t.detached)], ["Semi-detached", t.semi, gbp(t.semi)], ["Terraced", t.terraced, gbp(t.terraced)], ["Flat or maisonette", t.flat, gbp(t.flat)]], note }),
    history: (note) => ({ bars: s.history.map(([year, price]) => [`October ${year}`, price, gbp(price)]), note }),
    boroughs: (note) => {
      const row = ([name, price, change]) => [name, gbp(price), `${change > 0 ? "up" : "down"} ${Math.abs(change).toFixed(1)}%`];
      return { table: { head: ["Borough", "Average price", "In a year"], rows: [...s.boroughs.slice(0, 6), ...s.boroughs.slice(-4)].map(row), note } };
    },
    taxTable: (note) => ({ table: { head: ["Buyer", "Price", tax], rows: [row("First-time buyer", s.ftb, "first"), row("Home mover", s.mover, "mover"), row("Second home or buy-to-let", s.price, "additional")], note } }),
    rentTable: (note) => ({ table: { head: ["Size of home", "A month", "A year"], rows: ["One bedroom", "Two bedrooms", "Three bedrooms", "Four or more"].map((b, i) => [b, gbp(s.rentBeds[i]), gbp(s.rentBeds[i] * 12)]), note } }),
  });
}
