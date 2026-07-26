import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import { blogCategories } from "@/data/blog-categories";
import { getAllPosts } from "@/data/blog";
import { getCategoryName } from "@/data/blog";
import { formatDate } from "@/lib/utils";

export const metadata = {
  title: "Blog",
  description:
    "UK property blog covering home buying, selling, renting, investing, mortgages, and more.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <PageHero
        subtitle="Blog"
        title="UK Property Blog"
        description="Guides, tips, and insights to help you navigate every aspect of the British property market."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
        ]}
      />

      <section className="container-site py-12">
        <h2 className="mb-6 text-lg font-semibold text-heading">Categories</h2>
        <div className="flex flex-wrap gap-2">
          {blogCategories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/blog/${cat.slug}`}
              className="rounded-full border border-slate-200 px-4 py-1.5 text-sm text-body transition-colors hover:border-primary hover:bg-primary-light hover:text-primary"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="container-site pb-16 lg:pb-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.category}/${post.slug}`}
              className="card group"
            >
              <span className="text-xs font-medium text-primary">
                {getCategoryName(post.category)}
              </span>
              <h2 className="mt-2 text-lg font-semibold text-heading group-hover:text-primary">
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
      </section>
    </>
  );
}
