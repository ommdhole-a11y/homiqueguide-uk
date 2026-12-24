import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { withSeo, JsonLd, breadcrumbLd, itemListLd } from "@/lib/seo";
import { GuideHero } from "@/components/guide/Guide";
import { ukCities } from "@/data/cities";
import { UK_AVERAGE, UPDATED_LABEL } from "@/data/cityGuide";
import { formatCurrency } from "@/lib/utils";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { indexFaqs } from "@/data/pageFaqs";

export const metadata = withSeo("/top-uk-cities", {
  title: "UK City House Prices and Rents Compared (2026)",
  description: "Compare average house prices, private rents, yearly price change and pay in London, Manchester, Leeds, Newcastle, Nottingham, Glasgow, Edinburgh and Bristol.",
});

export default function TopUkCitiesPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([["Top UK Cities", "/top-uk-cities"]]), itemListLd(ukCities.map((c) => [`${c.name} property guide`, `/top-uk-cities/${c.slug}`]))]} />
      <GuideHero
        crumbs={[["Top UK Cities", "/top-uk-cities"]]}
        eyebrow="City guides"
        title="Compare UK cities"
        accent="with official figures"
        lead="House prices, rents and local pay for eight cities, all from government statistics, so you can see where your money goes furthest."
        stats={[["Average UK house price, October 2026", formatCurrency(UK_AVERAGE.price), `up ${UK_AVERAGE.change}% in a year`], ["Average UK rent", `${formatCurrency(UK_AVERAGE.rent)}/month`, "November 2026"], ["Cities compared", String(ukCities.length), "England and Scotland"]]}
        ctas={[["Compare all cities", "#compare"], ["Work out a mortgage", "/calculators/mortgage"]]}
        updated={UPDATED_LABEL}
      />
      <section id="compare" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-12 sm:px-6 lg:py-16">
        <h2 className="text-2xl font-bold tracking-tight text-heading sm:text-3xl">Prices, rents and pay side by side</h2>
        <div className="mt-6 overflow-x-auto rounded-2xl ring-1 ring-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-heading"><tr>{["City", "Average price", "Change in a year", "Rent a month", "Price compared with pay"].map((h) => <th key={h} scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">{h}</th>)}</tr></thead>
            <tbody>
              {ukCities.map((c) => (
                <tr key={c.slug} className="border-t border-slate-100 text-body">
                  <th scope="row" className="px-4 py-3 font-semibold"><Link href={`/top-uk-cities/${c.slug}`} className="text-primary hover:underline">{c.name}</Link></th>
                  <td className="px-4 py-3">{formatCurrency(c.stats.price)}</td>
                  <td className="px-4 py-3">{c.stats.change > 0 ? "+" : "−"}{Math.abs(c.stats.change).toFixed(1)}%</td>
                  <td className="px-4 py-3">{formatCurrency(c.stats.rent)}{c.rentArea ? "*" : ""}</td>
                  <td className="px-4 py-3">{(c.stats.price / c.stats.pay).toFixed(1)} times</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-5 text-muted">Prices: UK House Price Index, October 2026, provisional. Rents: ONS, November 2026. Pay: median full-time, 2026. * Scottish rents cover a wider area, Greater Glasgow and Lothian.</p>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ukCities.map((c) => (
            <Link key={c.slug} href={`/top-uk-cities/${c.slug}`} className="group rounded-2xl bg-white p-6 ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 hover:ring-primary/40">
              <MapPin className="h-6 w-6 text-primary" />
              <h3 className="mt-4 text-lg font-bold text-heading group-hover:text-primary">{c.name}</h3>
              <p className="mt-1 text-sm leading-6 text-body">{c.summary}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">Open guide <ArrowRight className="h-4 w-4" /></span>
            </Link>
          ))}
        </div>
      </section>
      <FaqWithGuide faqs={indexFaqs.cities()} />
    </>
  );
}
