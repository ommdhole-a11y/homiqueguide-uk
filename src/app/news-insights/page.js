import { withSeo, JsonLd, breadcrumbLd } from "@/lib/seo";
import Link from "next/link";
import { Newspaper } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { getAllPosts } from "@/data/blog";
import { getCategoryName } from "@/data/blog";
import { formatDate } from "@/lib/utils";

export const metadata = withSeo("/news-insights", {
  title: "News & Insights",
  description:
    "Latest UK property market news, trends, and expert insights from HomiqueGuide.",
});

export default function NewsInsightsPage() {
  const posts = getAllPosts();

  return (
    <>
      <JsonLd data={breadcrumbLd([["News & Insights", "/news-insights"]])} />
      <PageHero
        subtitle="News & Insights"
        title="UK Property Market News"
        description="Stay up to date with the latest developments in the British property market, from price trends to policy changes."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "News & Insights", href: "/news-insights" },
        ]}
      />

      <section className="container-site py-16 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-2">
          {posts.map((post, i) => (
            <Link
              key={post.slug}
              href={`/blog/${post.category}/${post.slug}`}
              className={`card group ${i === 0 ? "lg:col-span-2 lg:flex lg:gap-8" : ""}`}
            >
              <div className={i === 0 ? "lg:flex-1" : ""}>
                <div className="mb-3 flex items-center gap-2">
                  <Newspaper className="h-4 w-4 text-primary" />
                  <span className="text-xs font-medium text-primary">
                    {getCategoryName(post.category)}
                  </span>
                </div>
                <h2
                  className={`font-semibold text-heading group-hover:text-primary ${
                    i === 0 ? "text-2xl" : "text-lg"
                  }`}
                >
                  {post.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-body">
                  {post.excerpt}
                </p>
                <p className="mt-3 text-xs text-muted">
                  {formatDate(post.date)} · {post.author} · {post.readTime}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
