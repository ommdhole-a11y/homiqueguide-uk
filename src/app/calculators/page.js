import { withSeo, JsonLd, breadcrumbLd } from "@/lib/seo";
import Link from "next/link";
import * as Icons from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { calculators } from "@/data/calculators";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { indexFaqs } from "@/data/pageFaqs";

export const metadata = withSeo("/calculators", {
  title: "Calculators",
  description:
    "Free UK property calculators for income tax, mortgage repayments, and rental ROI.",
});

export default function CalculatorsPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([["Calculators", "/calculators"]])} />
      <PageHero
        subtitle="Tools"
        title="Property Calculators"
        description="Plan your finances with our free UK property calculators. All figures are estimates for guidance only."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Calculators", href: "/calculators" },
        ]}
      />

      <section className="container-site py-16 lg:py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {calculators.map((calc) => {
            const Icon = Icons[calc.icon] || Icons.Calculator;
            return (
              <Link
                key={calc.slug}
                href={`/calculators/${calc.slug}`}
                className="card group"
              >
                <Icon className="mb-4 h-8 w-8 text-primary" />
                <h2 className="text-lg font-semibold text-heading group-hover:text-primary">
                  {calc.title}
                </h2>
                <p className="mt-2 text-sm text-body">{calc.description}</p>
              </Link>
            );
          })}
        </div>
      </section>
      <FaqWithGuide faqs={indexFaqs.calculators()} />
    </>
  );
}
