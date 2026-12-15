import { withSeo, JsonLd, breadcrumbLd } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { advisorPages } from "@/data/advisor";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { pageFaqs } from "@/data/pageFaqs";

export const metadata = withSeo("/advisor", {
  title: "Property Advisor",
  description:
    "Expert guides for buying, selling, renting, and investing in UK property.",
});

export default function AdvisorPage() {
  const pages = Object.values(advisorPages);

  return (
    <>
      <JsonLd data={breadcrumbLd([["Advisor", "/advisor"]])} />
      <PageHero
        subtitle="Property Advisor"
        title="Your UK Property Journey Starts Here"
        description="Choose your path — whether you're buying your first home, selling up, finding a rental, or building an investment portfolio."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Advisor", href: "/advisor" },
        ]}
      />

      <section className="container-site py-16 lg:py-20">
        <div className="grid gap-8 sm:grid-cols-2">
          {pages.map((page) => (
            <Link
              key={page.slug}
              href={`/advisor/${page.slug}`}
              className="card group flex flex-col"
            >
              <h2 className="text-xl font-semibold text-heading group-hover:text-primary">
                {page.title}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-body">
                {page.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                Read guide
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <FaqWithGuide faqs={pageFaqs.advisor} />
    </>
  );
}
