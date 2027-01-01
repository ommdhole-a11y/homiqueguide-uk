import { withSeo, REGION_HOMES } from "@/lib/seo";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  MapPin,
  BookOpen,
  TrendingUp,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import FeatureGrid from "@/components/ui/FeatureGrid";
import { ukCities } from "@/data/cities";
import { calculators } from "@/data/calculators";
import { getPosts } from "@/lib/blog";
import { readTime } from "@/components/blog/BlogParts";
import { formatCurrency, formatDate } from "@/lib/utils";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { pageFaqs } from "@/data/pageFaqs";

export const metadata = withSeo("/", {
  absoluteTitle: true,
  title: "HomiqueGuide UK | UK Property Advice, Guides & Calculators",
  description:
    "Free guides to buying, selling, renting and investing in UK property, with official prices and rents for eight cities and simple calculators.",
  languages: REGION_HOMES,
});

const homeFeatures = [
  {
    title: "Step-by-Step Advice",
    description:
      "Step-by-step guides for every stage of your property journey across England, Scotland, Wales, and Northern Ireland.",
    icon: "BookOpen",
  },
  {
    title: "Free Calculators",
    description:
      "Estimate income tax, mortgage repayments, and rental ROI with our easy-to-use UK property tools.",
    icon: "Calculator",
  },
  {
    title: "City Guides",
    description:
      "Compare official house prices, rents and pay in eight UK cities.",
    icon: "MapPin",
  },
  {
    title: "Market Insights",
    description:
      "Stay informed with the latest UK property market news and trends.",
    icon: "TrendingUp",
  },
];

export default async function HomePage() {
  const latestPosts = (await getPosts()).slice(0, 3);

  return (
    <>
      <PageHero
        subtitle="UK Property Guide"
        title="Navigate the UK Property Market with Confidence"
        description="Whether you're buying your first home, selling up, renting, or building a portfolio — HomiqueGuide gives you the tools and knowledge to make informed decisions."
        cta={{ label: "Explore Our Advisor", href: "/advisor" }}
      />

      <section className="container-site py-16 lg:py-20">
        <div className="mb-10 text-center">
          <h2 className="font-display text-2xl font-bold text-heading sm:text-3xl">
            Everything You Need for UK Property
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-body">
            From first-time buyers to seasoned investors, we provide practical
            guidance tailored to the British market.
          </p>
        </div>
        <FeatureGrid features={homeFeatures} columns={2} />
      </section>

      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="container-site">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-heading sm:text-3xl">
                Top UK Cities
              </h2>
              <p className="mt-2 text-body">
                Explore property prices and living costs across Britain.
              </p>
            </div>
            <Link
              href="/top-uk-cities"
              className="hidden items-center gap-1 text-sm font-medium text-primary hover:text-primary-hover sm:flex"
            >
              View all cities
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ukCities.slice(0, 4).map((city) => (
              <Link
                key={city.slug}
                href={`/top-uk-cities/${city.slug}`}
                className="card group"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-secondary-light">
                  <MapPin className="h-5 w-5 text-secondary" />
                </div>
                <h3 className="text-lg font-semibold text-heading group-hover:text-primary">
                  {city.name}
                </h3>
                <p className="mt-1 text-sm text-muted">{city.region}</p>
                <p className="mt-3 text-sm font-medium text-primary">
                  Avg. {formatCurrency(city.avgPrice)}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-site py-16 lg:py-20">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-heading sm:text-3xl">
              Property Calculators
            </h2>
            <p className="mt-2 text-body">
              Free tools to help you plan your finances.
            </p>
          </div>
          <Link
            href="/calculators"
            className="hidden items-center gap-1 text-sm font-medium text-primary hover:text-primary-hover sm:flex"
          >
            All calculators
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-3">
          {calculators.map((calc) => (
            <Link
              key={calc.slug}
              href={`/calculators/${calc.slug}`}
              className="card group"
            >
              <Calculator className="mb-3 h-8 w-8 text-primary" />
              <h3 className="text-lg font-semibold text-heading group-hover:text-primary">
                {calc.title}
              </h3>
              <p className="mt-2 text-sm text-body">{calc.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-primary-light py-16 lg:py-20">
        <div className="container-site">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-heading sm:text-3xl">
                Latest from the Blog
              </h2>
              <p className="mt-2 text-body">
                Tips, guides, and market updates for UK property.
              </p>
            </div>
            <Link
              href="/blog"
              className="hidden items-center gap-1 text-sm font-medium text-primary hover:text-primary-hover sm:flex"
            >
              Read all articles
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {latestPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.category}/${post.slug}`}
                className="card group bg-white"
              >
                <BookOpen className="mb-3 h-6 w-6 text-secondary" />
                <p className="text-xs font-medium text-muted">
                  {formatDate(post.date)} · {readTime(post)}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-heading group-hover:text-primary">
                  {post.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-body">
                  {post.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-site py-16 lg:py-20">
        <div className="rounded-2xl bg-gradient-to-r from-primary to-secondary px-8 py-12 text-center text-white lg:px-16">
          <TrendingUp className="mx-auto mb-4 h-10 w-10" />
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Ready to Start Your Property Journey?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/90">
            Browse our advisor guides or get in touch for personalised guidance
            on your next move in the UK property market.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              href="/advisor"
              className="inline-flex items-center rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary-light"
            >
              Browse Advisor
            </Link>
            <Link
              href="/contact-us"
              className="inline-flex items-center rounded-lg border border-white/30 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
      <FaqWithGuide faqs={pageFaqs.home} />
    </>
  );
}
