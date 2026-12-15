import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import FeatureGrid from "@/components/ui/FeatureGrid";
import { advisorPages } from "@/data/advisor";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { advisorFaqs } from "@/data/pageFaqs";

export function generateStaticParams() {
  return Object.keys(advisorPages).map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  const page = advisorPages[params.slug];
  if (!page) return {};
  return pageMeta(`/advisor/${params.slug}`, {
    title: page.title,
    description: page.description,
  });
}

export default function AdvisorDetailPage({ params }) {
  const page = advisorPages[params.slug];
  if (!page) notFound();

  const otherPages = Object.values(advisorPages).filter(
    (p) => p.slug !== page.slug
  );

  return (
    <>
      <JsonLd data={breadcrumbLd([["Advisor", "/advisor"], [page.title, `/advisor/${params.slug}`]])} />
      <PageHero
        subtitle={page.title}
        title={page.subtitle}
        description={page.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Advisor", href: "/advisor" },
          { label: page.title, href: `/advisor/${page.slug}` },
        ]}
      />

      <section className="container-site py-16 lg:py-20">
        <h2 className="mb-8 font-display text-2xl font-bold text-heading">
          What You&apos;ll Learn
        </h2>
        <FeatureGrid features={page.features} columns={2} />
      </section>

      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="container-site">
          <h2 className="mb-6 font-display text-2xl font-bold text-heading">
            Explore Other Guides
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {otherPages.map((p) => (
              <Link
                key={p.slug}
                href={`/advisor/${p.slug}`}
                className="card text-sm font-medium text-primary hover:bg-primary-light"
              >
                {p.title}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <FaqWithGuide faqs={advisorFaqs(page)} />
    </>
  );
}
