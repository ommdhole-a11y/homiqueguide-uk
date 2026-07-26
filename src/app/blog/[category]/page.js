import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import { blogCategories, getCategoryBySlug } from "@/data/blog-categories";
import { getPostsByCategory } from "@/data/blog";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return blogCategories.map((cat) => ({ category: cat.slug }));
}

export function generateMetadata({ params }) {
  const category = getCategoryBySlug(params.category);
  if (!category) return {};
  return {
    title: `${category.name} — Blog`,
    description: `Articles and guides about ${category.name.toLowerCase()} in the UK property market.`,
  };
}

export default function BlogCategoryPage({ params }) {
  const category = getCategoryBySlug(params.category);
  if (!category) notFound();

  const posts = getPostsByCategory(params.category);

  return (
    <>
      <PageHero
        subtitle="Blog"
        title={category.name}
        description={`Expert articles and guides on ${category.name.toLowerCase()} for the UK property market.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: category.name, href: `/blog/${category.slug}` },
        ]}
      />

      <section className="container-site py-16 lg:py-20">
        {posts.length === 0 ? (
          <p className="text-center text-body">
            No articles in this category yet. Check back soon.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.category}/${post.slug}`}
                className="card group"
              >
                <h2 className="text-lg font-semibold text-heading group-hover:text-primary">
                  {post.title}
                </h2>
                <p className="mt-2 line-clamp-3 text-sm text-body">
                  {post.excerpt}
                </p>
                <p className="mt-3 text-xs text-muted">
                  {formatDate(post.date)} · {post.readTime}
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
