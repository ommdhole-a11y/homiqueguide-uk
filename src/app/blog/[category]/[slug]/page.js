import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import { blogPosts, getPostBySlug, getCategoryName } from "@/data/blog";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    category: post.category,
    slug: post.slug,
  }));
}

export function generateMetadata({ params }) {
  const post = getPostBySlug(params.category, params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default function BlogPostPage({ params }) {
  const post = getPostBySlug(params.category, params.slug);
  if (!post) notFound();

  return (
    <>
      <PageHero
        subtitle={getCategoryName(post.category)}
        title={post.title}
        description={post.excerpt}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          {
            label: getCategoryName(post.category),
            href: `/blog/${post.category}`,
          },
          {
            label: post.title,
            href: `/blog/${post.category}/${post.slug}`,
          },
        ]}
      />

      <article className="container-site py-12 lg:py-16">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 flex flex-wrap items-center gap-3 text-sm text-muted">
            <span>{formatDate(post.date)}</span>
            <span>·</span>
            <span>{post.author}</span>
            <span>·</span>
            <span>{post.readTime}</span>
          </div>

          <div
            className="prose prose-slate max-w-none prose-headings:font-display prose-headings:text-heading prose-p:text-body prose-li:text-body prose-a:text-primary"
            dangerouslySetInnerHTML={{ __html: post.content.trim() }}
          />

          <div className="mt-12 border-t border-slate-200 pt-8">
            <Link
              href={`/blog/${post.category}`}
              className="text-sm font-medium text-primary hover:text-primary-hover"
            >
              &larr; Back to {getCategoryName(post.category)}
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
