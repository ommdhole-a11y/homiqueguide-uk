import { notFound } from "next/navigation";
import { JsonLd, breadcrumbLd, guideLd, pageMeta } from "@/lib/seo";
import { GuideBody, GuideHero } from "@/components/guide/Guide";
import BlogSection from "@/components/blog/BlogSection";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { ADVISOR_UPDATED, advisorPages } from "@/data/advisor";

// /advisor/buying has its own page file, because it holds two tools.
export const dynamicParams = false;
export const revalidate = 60;
export const generateStaticParams = () => Object.keys(advisorPages).filter((k) => k !== "buying").map((slug) => ({ slug }));

const READ = {
  selling: { title: "Guides for home sellers", lead: "Pricing, paperwork and moving day in more detail.", topics: ["home-selling", "moving-house", "property-market"], news: ["market", "policy"] },
  renting: { title: "Guides for tenants", lead: "Your rights, and what each city costs to live in.", topics: ["renting", "cost-of-living", "city-guides"], news: ["rentals", "policy"] },
  investing: { title: "Guides for landlords and investors", lead: "Costs, tax and the state of the market.", topics: ["property-investing", "property-market", "property-laws-taxes"], news: ["rentals", "rates"] },
};

export async function generateMetadata({ params: paramsPromise }) {
  const params = await paramsPromise;
  const page = advisorPages[params.slug];
  return pageMeta(`/advisor/${params.slug}`, { title: page.metaTitle, description: page.description, image: page.photo.src });
}

export default async function AdvisorDetailPage({ params: paramsPromise }) {
  const params = await paramsPromise;
  const page = advisorPages[params.slug];
  if (!page) notFound();
  const path = `/advisor/${params.slug}`;

  return (
    <>
      <JsonLd data={[breadcrumbLd([["Advisor", "/advisor"], [page.title, path]]), guideLd({ path, title: page.metaTitle, description: page.description, updated: ADVISOR_UPDATED })]} />
      <GuideHero crumbs={[["Advisor", "/advisor"], [page.title, path]]} title={page.h1.join(" ")} lead={page.lead} stats={page.stats} scene={page.scene} />
      <GuideBody sections={page.sections} related={page.related} checked={page.checked} />
      <BlogSection {...READ[params.slug]} />
      <FaqWithGuide faqs={page.faqs} />
    </>
  );
}
