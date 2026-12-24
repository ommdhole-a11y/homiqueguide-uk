// Turns a city's data into the sections, FAQs and sources shown on its page.
import { purchaseTax } from "@/lib/propertyTax";

export const UPDATED = "2026-12-24";
export const UPDATED_LABEL = "24 December 2026";
export const UK_AVERAGE = { price: 273000, change: 1.1, rent: 1415 };

const gbp = (n) => `£${Math.round(n).toLocaleString("en-GB")}`;
const pct = (n) => `${Math.abs(n).toFixed(1)}%`;
const moved = (n) => (Math.abs(n) < 1 ? `almost unchanged (${n > 0 ? "up" : "down"} ${pct(n)})` : `${n > 0 ? "up" : "down"} ${pct(n)}`);

export function citySources(c) {
  return [
    [`ONS: housing prices in ${c.name} (October and November 2026)`, c.slug === "london" ? "https://www.ons.gov.uk/economy/inflationandpriceindices/bulletins/privaterentandhousepricesuk/december2026" : `https://www.ons.gov.uk/visualisations/housingpriceslocal/${c.stats.code}/`],
    ["HM Land Registry: UK House Price Index, October 2026", "https://www.gov.uk/government/statistics/uk-house-price-index-for-october-2026"],
    ["Nomis: Annual Survey of Hours and Earnings 2026, and mid-2025 population estimates", "https://www.nomisweb.co.uk/"],
    c.scotland
      ? ["Revenue Scotland: LBTT on residential property", "https://revenue.scot/taxes/land-buildings-transaction-tax/residential-property"]
      : ["GOV.UK: Stamp Duty Land Tax residential rates", "https://www.gov.uk/stamp-duty-land-tax/residential-property-rates"],
    ...(c.stats.bandD ? [["GOV.UK: council tax levels in England, 2026 to 2027 (Table 9)", "https://www.gov.uk/government/statistics/council-tax-levels-set-by-local-authorities-in-england-2026-to-2027"]] : []),
    c.scotland
      ? ["mygov.scot: private residential tenancies", "https://www.mygov.scot/private-residential-tenancies"]
      : ["GOV.UK: Renters' Rights Act, overview for tenants", "https://www.gov.uk/guidance/renters-rights-act-overview-for-tenants"],
    ...c.sources,
  ];
}

export function cityStatsCards(c) {
  const s = c.stats;
  return [
    ["Average house price, October 2026", gbp(s.price), `${moved(s.change)} in a year. UK average: ${gbp(UK_AVERAGE.price)}`],
    [c.rentArea ? `Monthly rent, ${c.rentArea}` : "Average monthly rent", gbp(s.rent), "November 2026"],
    ["First-time buyers paid", gbp(s.ftb), "on average"],
    ["Typical full-time pay", gbp(s.pay), "a year, median, 2026"],
    ["People", c.population, "mid-2025"],
  ];
}

export function citySections(c) {
  const s = c.stats, tax = c.scotland ? "LBTT" : "Stamp Duty";
  const ratio = (s.price / s.pay).toFixed(1);
  const rentShare = Math.round(((s.rent * 12) / s.pay) * 100);
  const diff = Math.round((s.price / UK_AVERAGE.price - 1) * 100);
  const rentRise = s.rentPrev ? (s.rent / s.rentPrev - 1) * 100 : null;
  const row = (label, price, buyer) => [label, gbp(price), gbp(purchaseTax(price, buyer, c.scotland))];
  const t = s.byType;
  return [
    {
      id: "prices", title: `How much does a home cost in ${c.name}?`, nav: "House prices",
      blocks: [
        { p: `The average home in ${c.name} sold for **${gbp(s.price)}** in October 2026, ${moved(s.change)} from a year earlier. That is ${Math.abs(diff)}% ${diff > 0 ? "above" : "below"} the UK average of ${gbp(UK_AVERAGE.price)}. The type of home matters more than anything else:` },
        { bars: [["Detached", t.detached, gbp(t.detached)], ["Semi-detached", t.semi, gbp(t.semi)], ["Terraced", t.terraced, gbp(t.terraced)], ["Flat or maisonette", t.flat, gbp(t.flat)]], note: "Average sold price by type, October 2026, provisional. Source: UK House Price Index, ONS and HM Land Registry." },
        ...c.buying.map((p) => ({ p })),
      ],
    },
    {
      id: "tax", title: `What tax will you pay when you buy?`, nav: `${tax} when you buy`,
      blocks: [
        { p: c.scotland ? "In Scotland you pay Land and Buildings Transaction Tax (LBTT), not Stamp Duty. First-time buyers pay nothing up to £175,000, and other buyers pay nothing up to £145,000." : "In England you pay Stamp Duty Land Tax. First-time buyers pay nothing up to £300,000, as long as the home costs £500,000 or less. Other buyers start paying above £125,000." },
        { table: { head: ["Buyer", "Price", `${tax} to pay`], rows: [row("First-time buyer", s.ftb, "first"), row("Home mover", s.mover, "mover"), row("Second home or buy-to-let", s.price, "additional")], note: `Worked out by us from the current rates, using the average price each group paid in ${c.name} (the overall average for the last row). ${c.scotland ? "An additional home pays the 8% Additional Dwelling Supplement on top." : "An additional home pays 5% on top. Buyers who live abroad usually pay a further 2%."}` } },
      ],
    },
    {
      id: "rent", title: `How much is rent in ${c.name}?`, nav: "Rents",
      blocks: [
        { p: `Private rent averaged **${gbp(s.rent)} a month** in ${c.rentArea || c.name} in November 2026${rentRise == null ? "" : `, ${moved(rentRise)} over the year`}. The UK average is ${gbp(UK_AVERAGE.rent)}.` },
        ...(s.rentBeds ? [{ table: { head: ["Home size", "Average rent a month", "Rent for a year"], rows: ["One bedroom", "Two bedrooms", "Three bedrooms", "Four or more"].map((b, i) => [b, gbp(s.rentBeds[i]), gbp(s.rentBeds[i] * 12)]), note: "Covers all private lets, not only new ones, so homes advertised today may cost more. Source: ONS Price Index of Private Rents." } }] : []),
        ...c.renting.map((p) => ({ p })),
        { tip: c.scotland ? "Most private lets in Scotland are private residential tenancies. They have no end date, the landlord needs a legal reason to end one, and your deposit must be held by an approved scheme." : "Since 1 May 2026, private tenancies in England are rolling with no end date. A landlord can ask for no more than one month's rent in advance, can raise the rent only once a year, and can no longer use a section 21 notice." },
      ],
    },
    {
      id: "afford", title: `Is ${c.name} affordable on a local salary?`, nav: "Affordability",
      blocks: [
        { p: `The typical full-time worker living in ${c.name} earns ${gbp(s.pay)} a year before tax. The average home costs **${ratio} times** that.${c.rentArea ? "" : ` The average rent for a year equals ${rentShare}% of the same salary.`}` },
        { p: "Lenders often offer around four to four and a half times household income, so one average salary is rarely enough for an average home. Most buyers use two incomes, a larger deposit or a cheaper type of home." },
        { ul: [`Check a monthly payment with the [mortgage calculator](/calculators/mortgage).`, `See your pay after tax with the [income tax calculator](/calculators/uk-income-tax)${c.scotland ? ", which uses the rates for England, Wales and Northern Ireland. Scotland has its own bands" : ""}.`, "Read the [step-by-step buying guide](/advisor/buying) before you view homes."] },
      ],
    },
    {
      id: "areas", title: `Where should you start looking in ${c.name}?`, nav: "Areas",
      blocks: [
        { cards: c.areas },
        { p: "These are starting points and not a ranking. Visit at night and at rush hour, check [flood risk](https://www.gov.uk/check-long-term-flood-risk) in England or [SEPA's maps](https://www.sepa.org.uk/) in Scotland, and compare sold prices for the same street before you decide." },
      ],
    },
    {
      id: "local", title: `Local costs and rules to check`, nav: "Local rules",
      blocks: [
        ...(s.bandD ? [{ p: `The full council tax bill for a Band D home with two adults in ${c.name} is **${gbp(s.bandD)}** for 2026 to 2027, including police and fire. Bands run from A to H, and a person living alone gets 25% off.` }] : []),
        ...c.local.flatMap(([h, p]) => [{ h }, { p }]),
      ],
    },
  ];
}

export function cityFaqs(c) {
  const s = c.stats;
  const first = purchaseTax(s.ftb, "first", c.scotland);
  return [
    { q: `What is the average house price in ${c.name}?`, a: `${gbp(s.price)} in October 2026, ${moved(s.change)} from a year earlier, according to the UK House Price Index. The figure is provisional.` },
    { q: `How much is rent in ${c.name}?`, a: `${gbp(s.rent)} a month on average in November 2026${c.rentArea ? `, measured for ${c.rentArea}` : ""}${s.rentBeds ? `. A two-bedroom home averages ${gbp(s.rentBeds[1])}` : ""}. Source: ONS.` },
    { q: `How much ${c.scotland ? "LBTT" : "stamp duty"} does a first-time buyer pay in ${c.name}?`, a: `${first ? gbp(first) : "Nothing"} on a ${gbp(s.ftb)} home, the average price first-time buyers paid in October 2026. ${c.scotland ? "The first £175,000 is tax free for first-time buyers." : "The first £300,000 is tax free for first-time buyers when the home costs £500,000 or less."}` },
    { q: `Are house prices in ${c.name} rising or falling?`, a: `They are ${moved(s.change)} over the year to October 2026. Across the UK prices rose ${UK_AVERAGE.change}%. Local figures move more from month to month, so look at a year or longer.` },
    { q: `How many times salary is a home in ${c.name}?`, a: `About ${(s.price / s.pay).toFixed(1)} times. The average home costs ${gbp(s.price)} and median full-time pay is ${gbp(s.pay)} a year.` },
  ];
}
