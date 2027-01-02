import { JsonLd, breadcrumbLd, articleLd, pageMeta } from "@/lib/seo";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, ChevronRight, Clock, UserRound } from "lucide-react";
import { BlogSidebar, PostCover, categoryName, formatDate, readTime } from "@/components/blog/BlogParts";
import { blogSite } from "@/data/blogSite";
import { liveLinks, noOutsideLinks } from "@/lib/blog";
import { NEWS_FOR, NEXT, TOPICS } from "@/data/topicGuides";
import BlogSection from "@/components/blog/BlogSection";
import "@/components/guide/guide.css";
import { getPost, getPosts } from "@/lib/blogCache";


// Made on each visit (the post itself is cached for a minute, see lib/blogCache.js). There is no
// generateStaticParams on purpose: with it, Next.js keeps answering 404 for a post
// that was opened before it was published.

export async function generateMetadata({ params: paramsPromise }) {
  const params = await paramsPromise;
  const post = await getPost(params.category, params.slug);
  if (!post) return {};
  return pageMeta(`/blog/${post.category}/${post.slug}`, { title: post.metaTitle || post.title, absoluteTitle: Boolean(post.metaTitle), description: post.metaDescription || post.excerpt, type: "article", ...(post.image ? { image: post.image } : {}), openGraph: { publishedTime: post.date, modifiedTime: post.updated || post.date, ...(post.author ? { authors: [post.author] } : {}) } });
}

export default async function BlogPostPage({ params: paramsPromise }) {
  const params = await paramsPromise;
  const post = await getPost(params.category, params.slug);
  if (!post) notFound();
  const all = await getPosts();
  const article = noOutsideLinks(liveLinks(post.content.trim(), all));
  const topic = TOPICS[post.category];

  return (
    <div className="w-full overflow-x-clip bg-white">
      <JsonLd data={[articleLd({ ...post, updatedAt: post.updated }, { path: `/blog/${post.category}/${post.slug}`, section: categoryName(post.category) }), breadcrumbLd([["Blog", "/blog"], [categoryName(post.category), `/blog/${post.category}`], [post.title, `/blog/${post.category}/${post.slug}`]])]} />
      <header className="relative isolate overflow-hidden px-4 pb-24 pt-6 sm:px-6">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary-light via-white to-secondary-light" />
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-xs text-muted">
            <Link href="/" className="hover:text-primary">Home</Link>
            <ChevronRight size={13} />
            <Link href="/blog" className="hover:text-primary">Blog</Link>
            <ChevronRight size={13} />
            <Link href={`/blog/${post.category}`} className="hover:text-primary">{categoryName(post.category)}</Link>
          </nav>
        </div>
      </header>

      <div className="relative z-10 -mt-20 px-4 pb-16 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          <article className="min-w-0">
            <div className="aspect-[21/9] overflow-hidden rounded-3xl shadow-[0_24px_60px_-24px_rgba(30,27,75,0.35)]">
              <PostCover post={post} big />
            </div>
            <div className="mt-7">
              <Link href={`/blog/${post.category}`} className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary shadow-sm ring-1 ring-primary/10 hover:bg-primary hover:text-white">
                {categoryName(post.category)}
              </Link>
              <h1 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-heading text-balance sm:text-3xl lg:text-[2.25rem]">{post.title}</h1>
              <p className="mt-4 text-base leading-7 text-body sm:text-lg">{post.excerpt}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-slate-100 pb-6 text-sm text-muted">
                {post.author && <span className="flex items-center gap-1.5"><UserRound className="h-4 w-4 text-primary" /> {post.author}</span>}
                <span className="flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-primary" /> {post.updated && post.updated !== post.date ? <>Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time></> : <time dateTime={post.date}>{formatDate(post.date)}</time>}</span>
                <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-primary" /> {readTime(post)}</span>
              </div>
            </div>

            <div className="gd-prose mt-8 max-w-[47rem]" dangerouslySetInnerHTML={{ __html: article }} />

            <p className="mt-10 max-w-[47rem] text-base leading-7 text-muted">This article is general information about property in the {blogSite.country}, not financial, tax or legal advice. Rules and rates change, so check them before you decide.</p>
          </article>

          <BlogSidebar current={post} topic={topic} />
        </div>
      </div>

      <BlogSection title="Keep reading" lead={`More on ${categoryName(post.category).toLowerCase()}, and the news that affects it.`} topics={[post.category, ...NEXT[post.category]]} news={NEWS_FOR[post.category]} skip={[post.slug]} />
      <FaqWithGuide faqs={post.faqs?.length ? post.faqs : topic?.faqs || []} />
    </div>
  );
}
