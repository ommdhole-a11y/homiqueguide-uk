import { notFound } from "next/navigation";
import { JsonLd, breadcrumbLd, guideLd, pageMeta } from "@/lib/seo";
import { GuideBody, GuideHero } from "@/components/guide/Guide";
import BlogSection from "@/components/blog/BlogSection";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { ukCities, getCityBySlug } from "@/data/cities";
import { citySeo } from "@/lib/siteContent";
import { cityGuide, cityStatsCards, UPDATED } from "@/data/cityGuide";

export const dynamicParams = false;
export const revalidate = 60;
export const generateStaticParams = () => ukCities.map(({ slug }) => ({ slug }));

const titleOf = (city) => `${city.name} House Prices and Rents 2027`;

// Cities a reader would compare this one with, and the guides that suit it.
const NEAR = { london: ["bristol", "manchester"], manchester: ["leeds", "nottingham"], leeds: ["manchester", "newcastle"], newcastle: ["leeds", "edinburgh"], nottingham: ["leeds", "manchester"], glasgow: ["edinburgh", "newcastle"], edinburgh: ["glasgow", "newcastle"], bristol: ["london", "nottingham"] };
const READ = {
  london: ["property-laws-taxes", "cost-of-living", "mortgages"], manchester: ["cost-of-living", "property-investing", "renting"], leeds: ["home-buying", "renting", "mortgages"], newcastle: ["home-buying", "property-market", "mortgages"],
  nottingham: ["renting", "property-investing", "home-buying"], glasgow: ["property-laws-taxes", "city-guides", "home-buying"], edinburgh: ["city-guides", "property-laws-taxes", "moving-house"], bristol: ["home-buying", "renting", "property-market"],
};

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
  const guide = cityGuide(city);

  return (
    <>
      <JsonLd data={[breadcrumbLd([["Top UK Cities", "/top-uk-cities"], [city.name, path]]), guideLd({ path, title: titleOf(city), description: city.description, updated: UPDATED, place: city.full || city.name })]} />
      <GuideHero
        crumbs={[["Top UK Cities", "/top-uk-cities"], [city.name, path]]}
        title={`${city.full || city.name} house prices and rents`}
        lead={seo.lead || guide.lead}
        stats={cityStatsCards(city)}
        scene={city.slug}
      />
      <GuideBody
        sections={guide.sections}
        checked="House prices and rents come from the Office for National Statistics and HM Land Registry, pay from Nomis, and local rules from the council."
        related={[
          ...NEAR[city.slug].map((slug) => getCityBySlug(slug)).map((c) => [`${c.name} house prices and rents`, c.summary, `/top-uk-cities/${c.slug}`]),
          ["Home Buying Advisor", "The steps from a budget to the keys, with a tax calculator.", "/advisor/buying"],
          ["Renting Advisor", "Deposits, notice and rent rises in each nation.", "/advisor/renting"],
        ]}
      />
      <BlogSection title={`Helpful reading for ${city.name}`} lead="Guides and news picked for the questions this city raises." topics={READ[city.slug]} news={["market", "rentals"]} />
      <FaqWithGuide faqs={guide.faqs} />
    </>
  );
}
