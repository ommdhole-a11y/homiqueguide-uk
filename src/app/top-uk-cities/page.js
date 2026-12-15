import { withSeo, JsonLd, breadcrumbLd } from "@/lib/seo";
import Link from "next/link";
import { MapPin, Users, PoundSterling } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { ukCities } from "@/data/cities";
import { formatCurrency } from "@/lib/utils";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { indexFaqs } from "@/data/pageFaqs";

export const metadata = withSeo("/top-uk-cities", {
  title: "Top UK Cities",
  description:
    "Explore property prices, rental costs, and living guides for the UK's top cities.",
});

export default function TopUkCitiesPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([["Top UK Cities", "/top-uk-cities"]])} />
      <PageHero
        subtitle="City Guides"
        title="Top UK Cities"
        description="Compare property prices, rental yields, and lifestyle across Britain's most popular cities for buyers, renters, and investors."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Top UK Cities", href: "/top-uk-cities" },
        ]}
      />

      <section className="container-site py-16 lg:py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ukCities.map((city) => (
            <Link
              key={city.slug}
              href={`/top-uk-cities/${city.slug}`}
              className="card group"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-secondary-light">
                <MapPin className="h-6 w-6 text-secondary" />
              </div>
              <h2 className="text-xl font-semibold text-heading group-hover:text-primary">
                {city.name}
              </h2>
              <p className="mt-1 text-sm text-muted">{city.region}</p>
              <div className="mt-4 flex flex-wrap gap-4 text-sm">
                <span className="flex items-center gap-1 text-body">
                  <Users className="h-4 w-4 text-muted" />
                  {city.population}
                </span>
                <span className="flex items-center gap-1 text-body">
                  <PoundSterling className="h-4 w-4 text-muted" />
                  {formatCurrency(city.avgPrice)}
                </span>
              </div>
              <p className="mt-3 line-clamp-2 text-sm text-body">
                {city.description}
              </p>
            </Link>
          ))}
        </div>
      </section>
      <FaqWithGuide faqs={indexFaqs.cities()} />
    </>
  );
}
