import { absUrl, withSeo, JsonLd, breadcrumbLd } from "@/lib/seo";
import Link from "next/link";
import { Users } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import FeatureGrid from "@/components/ui/FeatureGrid";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { pageFaqs } from "@/data/pageFaqs";

export const metadata = withSeo("/about-us", {
  title: "About Us",
  description:
    "Learn about HomiqueGuide UK — free property guides and calculators for the UK, built on official figures.",
});

const values = [
  {
    title: "Official Sources",
    description:
      "Prices, rents, tax rates and tenancy rules come from ONS, HM Land Registry, GOV.UK and Revenue Scotland. City and advisor guides link to each source.",
    icon: "Award",
  },
  {
    title: "No Sales Pressure",
    description:
      "We do not sell property or take commission. The guides are information to help you decide.",
    icon: "Target",
  },
  {
    title: "Four Nations",
    description:
      "Tax and renting rules differ between nations, so our guides say which nation a rule applies to.",
    icon: "Users",
  },
  {
    title: "Accessible Tools",
    description:
      "Free calculators and guides that simplify complex property and financial concepts.",
    icon: "Heart",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={[{ "@type": "AboutPage", name: "About HomiqueGuide", url: absUrl("/about-us"), about: { "@id": "https://homiqueguide.com/#organization" } }, breadcrumbLd([["About Us", "/about-us"]])]} />
      <PageHero
        subtitle="About HomiqueGuide"
        title="Making UK Property Simple"
        description="HomiqueGuide UK was founded to demystify the property market for everyday Britons. Whether you're a first-time buyer in Manchester or a landlord in London, we provide clear, actionable advice."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about-us" },
        ]}
      />

      <section className="container-site py-16 lg:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-6 font-display text-2xl font-bold text-heading">
            Our Mission
          </h2>
          <div className="space-y-4 text-body leading-relaxed">
            <p>
              The UK property market can be complex — with different rules across
              nations, ever-changing tax legislation, and regional price
              variations that make national averages misleading.
            </p>
            <p>
              We cut through the noise with practical guides, accurate
              calculators, and city-specific insights that help you understand
              what matters for your situation.
            </p>
            <p>
              From deposits and stamp duty to buy-to-let yields and
              tenant rights, HomiqueGuide covers the full spectrum of property
              topics relevant to the British market.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="container-site">
          <h2 className="mb-8 text-center font-display text-2xl font-bold text-heading">
            Our Values
          </h2>
          <FeatureGrid features={values} columns={2} />
        </div>
      </section>

      <section className="container-site py-16 lg:py-20 text-center">
        <Users className="mx-auto mb-4 h-10 w-10 text-primary" />
        <h2 className="font-display text-2xl font-bold text-heading">
          Have Questions?
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-body">
          We&apos;re here to help. Reach out to our team for guidance on your
          property journey.
        </p>
        <Link href="/contact-us" className="btn-primary mt-6 inline-flex">
          Contact Us
        </Link>
      </section>
      <FaqWithGuide faqs={pageFaqs.about} />
    </>
  );
}
