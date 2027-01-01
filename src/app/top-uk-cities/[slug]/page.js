import { notFound } from "next/navigation";
import { JsonLd, breadcrumbLd, guideLd, pageMeta } from "@/lib/seo";
import { GuideBody, GuideHero } from "@/components/guide/Guide";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { ukCities, getCityBySlug } from "@/data/cities";
import { citySeo } from "@/lib/siteContent";
import { cityFaqs, citySections, citySources, cityStatsCards, UPDATED, UPDATED_LABEL } from "@/data/cityGuide";

export const dynamicParams = false;
export const generateStaticParams = () => ukCities.map(({ slug }) => ({ slug }));

const titleOf = (city) => `${city.name} House Prices, Rents and Areas (2026)`;

export async function generateMetadata({ params: paramsPromise }) {
  const params = await paramsPromise;
  const city = getCityBySlug(params.slug);
  const seo = await citySeo(city.name);
  return pageMeta(`/top-uk-cities/${city.slug}`, { title: seo.title || titleOf(city), description: seo.description || city.description });
}

export default async function CityDetailPage({ params: paramsPromise }) {
  const params = await paramsPromise;
  const city = getCityBySlug(params.slug);
  if (!city) notFound();
  const seo = await citySeo(city.name);
  const path = `/top-uk-cities/${city.slug}`;
  const sources = citySources(city);
  const i = ukCities.indexOf(city);
  const others = [1, 2, 3].map((n) => ukCities[(i + n) % ukCities.length]);

  return (
    <>
      <JsonLd data={[breadcrumbLd([["Top UK Cities", "/top-uk-cities"], [city.name, path]]), guideLd({ path, title: titleOf(city), description: city.description, updated: UPDATED, place: city.full || city.name, sources })]} />
      <GuideHero
        crumbs={[["Top UK Cities", "/top-uk-cities"], [city.name, path]]}
        eyebrow={city.region}
        title={city.name}
        accent="property guide"
        lead={seo.lead || `${city.summary} See what homes cost, what tenants pay and which local rules to check.`}
        stats={cityStatsCards(city)}
        statsNote="Sources: ONS, HM Land Registry and Nomis. House prices are provisional."
        ctas={[["See house prices", "#prices"], ["Work out a mortgage", "/calculators/mortgage"]]}
        updated={UPDATED_LABEL}
      />
      <GuideBody
        sections={citySections(city)}
        sources={sources}
        related={[
          ...others.map((c) => [`${c.name} property guide`, c.summary, `/top-uk-cities/${c.slug}`]),
          ["Stamp duty guide", "Rates and worked examples for England, Scotland and Wales.", "/blog/property-laws-taxes/stamp-duty-guide-2026"],
        ]}
      />
      <FaqWithGuide faqs={cityFaqs(city)} />
    </>
  );
}
