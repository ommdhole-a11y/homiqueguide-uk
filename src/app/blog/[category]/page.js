import { JsonLd, breadcrumbLd, itemListLd, pageMeta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { BlogResources, BlogSearchHero, FeaturedPost, PostCard } from "@/components/blog/BlogParts";
import { blogSite } from "@/data/blogSite";
import { getPosts } from "@/lib/blog";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import BlogSection from "@/components/blog/BlogSection";
import { TOPIC_SCENES } from "@/data/scenes";
import { NEWS_FOR, NEXT, TOPICS } from "@/data/topicGuides";

const findCategory = (slug) => blogSite.categories.find((c) => c.slug === slug);

export const revalidate = 60;

export function generateStaticParams() {
  return blogSite.categories.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({ params: paramsPromise }) {
  const params = await paramsPromise;
  const category = findCategory(params.category);
  if (!category) return {};
  return pageMeta(`/blog/${category.slug}`, {
    title: TOPICS[category.slug].metaTitle,
    description: TOPICS[category.slug].description,
  });
}

export default async function BlogCategoryPage({ params: paramsPromise }) {
  const params = await paramsPromise;
  const category = findCategory(params.category);
  if (!category) notFound();
  const all = await getPosts();
  const posts = all.filter((p) => p.category === category.slug);

  return (
    <div className="w-full overflow-x-clip bg-white">
      <JsonLd data={[breadcrumbLd([["Blog", "/blog"], [category.name, `/blog/${category.slug}`]]), itemListLd(posts.map((p) => [p.title, `/blog/${p.category}/${p.slug}`]))]} />
      <BlogSearchHero
        crumbs={[["Blog", "/blog"], [category.name]]}
        title={TOPICS[category.slug].h1}
        subtitle={TOPICS[category.slug].intro}
        active={category.slug}
        posts={all}
        scene={TOPIC_SCENES[category.slug]}
      />

      <section className="px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-6xl">
          {posts.length === 1 ? <FeaturedPost post={posts[0]} /> : posts.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => <PostCard key={post.slug} post={post} as="h2" />)}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-10 text-center">
              <p className="font-semibold text-heading">No articles in this topic yet.</p>
              <Link href="/blog" className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-primary">Read all guides <ArrowRight className="h-4 w-4" /></Link>
            </div>
          )}
          <p className="mt-10 font-bold text-heading">Related guides and tools</p>
          <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-1">
            {TOPICS[category.slug].links.map(([name, href]) => <li key={href}><Link href={href} className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary hover:underline">{name} <ArrowRight className="h-4 w-4" /></Link></li>)}
          </ul>
        </div>
      </section>

      <BlogResources />
      <BlogSection title="Guides on related subjects" lead="Questions that usually come next." topics={NEXT[category.slug]} news={NEWS_FOR[category.slug]} skip={posts.map((p) => p.slug)} />
      <FaqWithGuide faqs={TOPICS[category.slug].faqs} />
    </div>
  );
}
