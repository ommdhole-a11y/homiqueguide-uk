import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import CalculatorWidget from "@/components/calculators/CalculatorWidget";
import { calculators, getCalculatorBySlug } from "@/data/calculators";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { calculatorFaqs } from "@/data/pageFaqs";

export function generateStaticParams() {
  return calculators.map((calc) => ({ slug: calc.slug }));
}

export async function generateMetadata({ params: paramsPromise }) {
  const params = await paramsPromise;
  const calc = getCalculatorBySlug(params.slug);
  if (!calc) return {};
  return pageMeta(`/calculators/${calc.slug}`, {
    title: calc.title,
    description: calc.description,
  });
}

export default async function CalculatorPage({ params: paramsPromise }) {
  const params = await paramsPromise;
  const calc = getCalculatorBySlug(params.slug);
  if (!calc) notFound();

  const otherCalcs = calculators.filter((c) => c.slug !== calc.slug);

  return (
    <>
      <JsonLd data={breadcrumbLd([["Calculators", "/calculators"], [calc.title, `/calculators/${calc.slug}`]])} />
      <PageHero
        subtitle="Calculator"
        title={calc.title}
        description={calc.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Calculators", href: "/calculators" },
          { label: calc.title, href: `/calculators/${calc.slug}` },
        ]}
      />

      <section className="container-site py-12 lg:py-16">
        <div className="mx-auto max-w-3xl">
          <CalculatorWidget slug={calc.slug} />
        </div>
      </section>

      <section className="bg-slate-50 py-12 lg:py-16">
        <div className="container-site">
          <h2 className="mb-6 text-lg font-semibold text-heading">
            Other Calculators
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {otherCalcs.map((c) => (
              <Link
                key={c.slug}
                href={`/calculators/${c.slug}`}
                className="card text-sm font-medium text-primary hover:bg-primary-light"
              >
                {c.title}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <FaqWithGuide faqs={calculatorFaqs(calc)} />
    </>
  );
}
