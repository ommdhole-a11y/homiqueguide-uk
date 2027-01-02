import { JsonLd, breadcrumbLd, guideLd, pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import CalculatorWidget from "@/components/calculators/CalculatorWidget";
import BlogSection from "@/components/blog/BlogSection";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { GuideBody, GuideHero } from "@/components/guide/Guide";
import { calculators, getCalculatorBySlug } from "@/data/calculators";
import { CALCULATOR_TEXT } from "@/data/calculatorText";

export const revalidate = 60;

export function generateStaticParams() {
  return calculators.map((calc) => ({ slug: calc.slug }));
}

export async function generateMetadata({ params: paramsPromise }) {
  const params = await paramsPromise;
  const text = CALCULATOR_TEXT[params.slug];
  if (!text) return {};
  return pageMeta(`/calculators/${params.slug}`, { title: text.metaTitle, description: text.metaDescription });
}

export default async function CalculatorPage({ params: paramsPromise }) {
  const params = await paramsPromise;
  const calc = getCalculatorBySlug(params.slug);
  const text = CALCULATOR_TEXT[params.slug];
  if (!calc || !text) notFound();
  const path = `/calculators/${calc.slug}`;

  return (
    <>
      <JsonLd data={[breadcrumbLd([["Calculators", "/calculators"], [calc.title, path]]), guideLd({ path, title: text.metaTitle, description: text.metaDescription, updated: "2027-01-02" })]} />
      <GuideHero crumbs={[["Calculators", "/calculators"], [calc.title, path]]} title={text.h1} lead={text.lead} scene={text.scene} />
      <div className="gd-calc container-site"><CalculatorWidget slug={calc.slug} /></div>
      <GuideBody sections={text.sections} related={text.related} checked={text.checked} />
      <BlogSection {...text.read} />
      <FaqWithGuide faqs={text.faqs} />
    </>
  );
}
