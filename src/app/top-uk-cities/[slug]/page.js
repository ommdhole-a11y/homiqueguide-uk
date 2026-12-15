import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MapPin, CheckCircle } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { ukCities, getCityBySlug } from "@/data/cities";
import { formatCurrency } from "@/lib/utils";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { cityFaqs } from "@/data/pageFaqs";

export function generateStaticParams() {
  return ukCities.map((city) => ({ slug: city.slug }));
}

export function generateMetadata({ params }) {
  const city = getCityBySlug(params.slug);
  if (!city) return {};
  return pageMeta(`/top-uk-cities/${city.slug}`, {
    title: `${city.name} — City Guide`,
    description: city.description,
  });
}

export default function CityDetailPage({ params }) {
  const city = getCityBySlug(params.slug);
  if (!city) notFound();

  const otherCities = ukCities.filter((c) => c.slug !== city.slug);

  return (
    <>
      <JsonLd data={breadcrumbLd([["Top UK Cities", "/top-uk-cities"], [city.name, `/top-uk-cities/${city.slug}`]])} />
      <PageHero
        subtitle="City Guide"
        title={city.name}
        description={city.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Top UK Cities", href: "/top-uk-cities" },
          { label: city.name, href: `/top-uk-cities/${city.slug}` },
        ]}
      />

      <section className="container-site py-12 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="mb-6 text-xl font-semibold text-heading">
              Why {city.name}?
            </h2>
            <ul className="space-y-4">
              {city.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3">
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="text-body">{highlight}</span>
                </li>
              ))}
            </ul>

            <h2 className="mb-4 mt-10 text-xl font-semibold text-heading">
              Popular Areas
            </h2>
            <div className="flex flex-wrap gap-2">
              {city.areas.map((area) => (
                <span
                  key={area}
                  className="rounded-full bg-primary-light px-4 py-1.5 text-sm font-medium text-primary"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="card sticky top-24">
              <MapPin className="mb-4 h-8 w-8 text-secondary" />
              <h3 className="text-lg font-semibold text-heading">
                At a Glance
              </h3>
              <dl className="mt-4 space-y-4">
                <div>
                  <dt className="text-xs font-medium uppercase text-muted">
                    Region
                  </dt>
                  <dd className="text-body">{city.region}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase text-muted">
                    Population
                  </dt>
                  <dd className="text-body">{city.population}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase text-muted">
                    Avg. Property Price
                  </dt>
                  <dd className="text-lg font-semibold text-primary">
                    {formatCurrency(city.avgPrice)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase text-muted">
                    Avg. Monthly Rent
                  </dt>
                  <dd className="text-lg font-semibold text-primary">
                    {formatCurrency(city.avgRent)}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-12 lg:py-16">
        <div className="container-site">
          <h2 className="mb-6 text-lg font-semibold text-heading">
            Explore Other Cities
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {otherCities.slice(0, 4).map((c) => (
              <Link
                key={c.slug}
                href={`/top-uk-cities/${c.slug}`}
                className="card text-sm font-medium text-primary hover:bg-primary-light"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <FaqWithGuide faqs={cityFaqs(city)} />
    </>
  );
}
