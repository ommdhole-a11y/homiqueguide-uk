import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { withSeo, JsonLd, breadcrumbLd, itemListLd } from "@/lib/seo";
import { GuideBody, GuideHero, Scene } from "@/components/guide/Guide";
import BlogSection from "@/components/blog/BlogSection";
import { ukCities, getCityBySlug } from "@/data/cities";
import { UK_AVERAGE } from "@/data/cityGuide";
import { formatCurrency } from "@/lib/utils";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { indexFaqs } from "@/data/pageFaqs";
import "@/components/guide/pages.css";

export const revalidate = 60;

export const metadata = withSeo("/top-uk-cities", {
  title: "Average House Prices by City UK 2027",
  description: "Average house prices by city in the UK: compare prices, ten-year change, rents and local pay in London, Manchester, Leeds, Glasgow and four more cities.",
});

const times = (c) => c.stats.price / c.stats.pay;
const change = (n) => (Math.abs(n) < 0.05 ? "0.0%" : `${n > 0 ? "+" : "−"}${Math.abs(n).toFixed(1)}%`);
const decade = (c) => { const h = c.stats.history; return `+${Math.round((h[h.length - 1][1] / h[0][1] - 1) * 100)}%`; };
const link = (c) => `[${c.name}](/top-uk-cities/${c.slug})`;
const byPay = [...ukCities].sort((a, b) => times(a) - times(b));
const near = (slug) => link(getCityBySlug(slug));

const sections = [
  { id: "compare", icon: "list", title: "How do the eight cities compare?", blocks: [
    { p: `The average UK home cost ${formatCurrency(UK_AVERAGE.price)} in October 2026. Of these eight cities, ${near("nottingham")} is the cheapest and ${near("london")} the most expensive. ${near("glasgow")} has risen most in ten years, and London least.` },
    { table: { head: ["City", "Average price", "In a year", "In ten years", "Rent a month"], rows: ukCities.map((c) => [link(c), formatCurrency(c.stats.price), change(c.stats.change), decade(c), `${formatCurrency(c.stats.rent)}${c.rentArea ? "*" : ""}`]), note: "Prices are for October 2026 and provisional. Rents are for November 2026. * Scottish rents cover a wider area: Greater Glasgow and Lothian." } },
  ] },
  { id: "afford", icon: "scale", title: "Where does local pay go furthest?", blocks: [
    { p: "A cheap home is only affordable if local jobs pay enough to buy it. Dividing the average price by typical full-time pay gives a fairer comparison than price alone." },
    { bars: byPay.map((c) => [c.name, times(c), `${times(c).toFixed(1)} years of pay`]), note: "Median full-time pay for people who live in each area, 2026." },
    { p: `${near("nottingham")} shows why this matters. It has the lowest average price of the eight, yet ${near("glasgow")} and ${near("newcastle")} are easier to buy in on local wages.` },
  ] },
  { id: "choose", icon: "map", title: "Which city might suit you?", blocks: [
    { places: [
      ["Buying on one income", `Flats in ${near("newcastle")}, ${near("leeds")} and ${near("nottingham")} are within reach of a typical local salary.`],
      ["Renting", `Of the English cities, ${near("leeds")} takes the smallest share of local pay in rent. In ${near("london")} and ${near("bristol")} it is more than half before tax.`],
      ["Room to negotiate", `Prices fell in ${near("london")} over the year and stood almost still in ${near("bristol")} and ${near("manchester")}.`],
      ["A different legal system", `${near("edinburgh")} and ${near("glasgow")} follow Scottish law, with a survey provided by the seller.`],
    ] },
  ] },
  { id: "averages", icon: "alert", title: "What can an average not tell you?", blocks: [
    { p: "It mixes flats with detached houses, and the best streets with the worst. It also stops at the council boundary, which may not be where people think the city ends. Use it to build a shortlist, and then look at sold prices on the roads you like." },
    { ol: ["Pick two or three cities from the table.", "Open each guide for prices by type of home, rents by size and local rules.", "Test a real price in the [mortgage calculator](/calculators/mortgage).", "Spend a weekday there before you decide."] },
  ] },
];

export default function TopUkCitiesPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([["Top UK Cities", "/top-uk-cities"]]), itemListLd(ukCities.map((c) => [`${c.name} house prices and rents`, `/top-uk-cities/${c.slug}`]))]} />
      <GuideHero
        crumbs={[["Top UK Cities", "/top-uk-cities"]]}
        title="Average house prices by UK city"
        lead="House prices, rents and local pay for eight cities, so you can see where your money goes furthest."
        stats={[["Average UK house price", formatCurrency(UK_AVERAGE.price), `October 2026, up ${UK_AVERAGE.change}% in a year`, "home"], ["Average UK rent", `${formatCurrency(UK_AVERAGE.rent)} a month`, "November 2026", "key"], ["Easiest on local pay", byPay[0].name, `${times(byPay[0]).toFixed(1)} years of pay`, "wallet"]]}
        scene="pastel"
      />
      <section className="pg-cities container-site">
        <h2>Choose a city</h2>
        <nav aria-label="City guides">
          {ukCities.map((c) => (
            <Link key={c.slug} href={`/top-uk-cities/${c.slug}`}>
              <Scene name={c.slug} sizes="(min-width: 1000px) 300px, (min-width: 600px) 50vw, 100vw" decorative />
              <span className="pg-city-go"><ArrowUpRight aria-hidden="true" /></span>
              <span className="pg-city-text"><strong>{c.name}</strong><span><b>{formatCurrency(c.stats.price)}</b> average price</span><span><b>{change(c.stats.change)}</b> in a year</span></span>
            </Link>
          ))}
        </nav>
      </section>
      <GuideBody sections={sections} checked="House prices and rents come from the Office for National Statistics and HM Land Registry, and pay from Nomis." related={[["Home Buying Advisor", "What to do once you have chosen a place.", "/advisor/buying"], ["Renting Advisor", "Know your rights before you sign.", "/advisor/renting"], ["Property ROI calculator", "Compare rental returns by city.", "/calculators/roi"]]} />
      <BlogSection title="Explore city life and costs" lead="Neighbourhoods, budgets and the latest market reports." topics={["city-guides", "cost-of-living", "property-market"]} news={["market", "development"]} />
      <FaqWithGuide faqs={indexFaqs.cities()} />
    </>
  );
}
