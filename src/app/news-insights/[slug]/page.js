import { getNewsStory } from "@/lib/newsCache";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, CheckCircle2, ChevronRight, Clock, Home, Radio, RefreshCw, ShieldCheck } from "lucide-react";
import { BRAND, JsonLd, absUrl, breadcrumbLd, pageMeta } from "@/lib/seo";
import { NEWS, agoLabel, explainerCards, formatNewsDate, getNewsList, newsCategory, newsImage, newsUrl, readMins } from "@/lib/news";
import { noOutsideLinks } from "@/lib/blog";
import BlogSection from "@/components/blog/BlogSection";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { NEWS_FAQS } from "@/data/topicGuides";
import "@/components/guide/guide.css";
import { BreakingBadge, CategoryBadge, NewsCover, NewsSidebar } from "@/components/news/NewsParts";

export const revalidate = 60;

const GUIDES_FOR = { market: ["property-market", "home-selling", "home-buying"], rates: ["mortgages", "property-market", "home-buying"], policy: ["property-laws-taxes", "home-buying", "property-investing"], rentals: ["renting", "property-investing", "cost-of-living"], development: ["city-guides", "home-buying", "property-market"] };

export async function generateMetadata({ params: paramsPromise }) {
  const params = await paramsPromise;
  const story = await getNewsStory(params.slug);
  if (!story) return { title: "Story not found", robots: { index: false } };
  const meta = pageMeta(newsUrl(story), {
    title: story.metaTitle || story.title,
    absoluteTitle: Boolean(story.metaTitle),
    description: story.metaDescription || story.excerpt,
    type: "article",
    ...(story.coverUrl ? { image: newsImage(story.coverUrl) } : {}),
  });
  meta.openGraph = { ...meta.openGraph, publishedTime: story.date, modifiedTime: String(story.updatedAt || story.date).slice(0, 10), section: newsCategory(story.category).name };
  return meta;
}

function newsArticleLd(story) {
  const url = absUrl(newsUrl(story));
  return {
    "@type": "NewsArticle",
    "@id": `${url}#article`,
    headline: story.title.slice(0, 110),
    description: story.metaDescription || story.excerpt,
    image: [story.coverUrl ? newsImage(story.coverUrl) : absUrl(`${newsUrl(story)}/opengraph-image`)],
    datePublished: story.date,
    dateModified: String(story.updatedAt || story.date).slice(0, 10),
    author: { "@type": "Organization", name: story.author || BRAND.name, url: BRAND.url },
    publisher: { "@id": "https://homiqueguide.com/#organization" },
    mainEntityOfPage: url,
    articleSection: newsCategory(story.category).name,
    inLanguage: NEWS.locale,
  };
}

export default async function NewsStoryPage({ params: paramsPromise }) {
  const params = await paramsPromise;
  const story = await getNewsStory(params.slug);
  if (!story) notFound();
  const others = (await getNewsList()).filter((n) => n.slug !== story.slug).map((n) => ({ ...n, ago: agoLabel(n.date) }));
  const cat = newsCategory(story.category);
  const explainers = await explainerCards();
  const updated = String(story.updatedAt || "").slice(0, 10);
  const showUpdated = updated && updated > story.date;

  return (
    <div className="w-full overflow-x-clip bg-white">
      <div className="news-progress fixed left-0 right-0 top-0 z-[60] h-1 bg-gradient-to-r from-amber-400 via-fuchsia-500 to-primary" aria-hidden="true" />
      <JsonLd data={[newsArticleLd(story), breadcrumbLd([["News & Insights", "/news-insights"], [story.title, newsUrl(story)]])]} />

      <header className="relative isolate overflow-hidden px-4 pb-24 pt-6 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary-light via-white to-secondary-light" />
        <div className="news-blob absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
        <div className="mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="news-rise flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted">
            <Link href="/" className="inline-flex items-center gap-1 hover:text-primary"><Home className="h-3.5 w-3.5" /> Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/news-insights" className="hover:text-primary">News &amp; Insights</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-heading">{cat.name}</span>
          </nav>
        </div>
      </header>

      <div className="relative z-10 mx-auto -mt-20 grid max-w-7xl gap-10 px-4 pb-14 sm:px-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:px-8">
        <article className="mx-auto w-full min-w-0 max-w-3xl">
          <NewsCover story={story} size="lg" className="news-rise aspect-video rounded-3xl shadow-[0_24px_60px_-24px_rgba(30,27,75,0.35)] ring-1 ring-white" />

          <div className="news-rise mt-7" style={{ animationDelay: "80ms" }}>
            <div className="flex flex-wrap items-center gap-2">
              {story.breaking && <BreakingBadge />}
              <CategoryBadge slug={story.category} />
              <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-red-600 ring-1 ring-red-100">
                <Radio className="h-3.5 w-3.5" aria-hidden="true" /> News
              </span>
            </div>
            <h1 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-heading text-balance sm:text-3xl lg:text-[2.1rem]">{story.title}</h1>
            <p className="mt-3 text-base leading-7 text-body sm:text-lg">{story.excerpt}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-slate-100 pb-6 text-sm text-muted">
              <span className="inline-flex items-center gap-2 font-semibold text-heading">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-white">
                  <Radio className="h-4 w-4" aria-hidden="true" />
                </span>
                {story.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4" aria-hidden="true" /> <time dateTime={story.date}>{formatNewsDate(story.date)}</time>
              </span>
              {showUpdated && (
                <span className="inline-flex items-center gap-1.5">
                  <RefreshCw className="h-4 w-4" aria-hidden="true" /> Updated <time dateTime={updated}>{formatNewsDate(updated)}</time>
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4" aria-hidden="true" /> {readMins(story.words)} min read
              </span>
            </div>
          </div>


          {story.keyPoints?.length > 0 && (
            <section aria-labelledby="key-points" className="news-rise relative mt-8 overflow-hidden rounded-3xl border border-primary/15 bg-gradient-to-br from-primary-light to-white p-6 sm:p-7" style={{ animationDelay: "120ms" }}>
              <span className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-primary to-secondary" aria-hidden="true" />
              <h2 id="key-points" className="mb-4 text-xs font-extrabold uppercase tracking-[0.2em] text-primary">At a glance</h2>
              <ul className="space-y-3">
                {story.keyPoints.map((p, i) => (
                  <li key={i} className="news-rise flex gap-3 text-[15px] leading-7 text-heading" style={{ animationDelay: `${250 + i * 110}ms` }}>
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div
            className="gd-prose mt-8"
            dangerouslySetInnerHTML={{ __html: noOutsideLinks(String(story.content || "").trim()) }}
          />

          {story.sourceName && (
            <aside className="mt-10 flex items-start gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-700">Source</p>
                <p className="mt-1 font-semibold text-heading">{story.sourceName}</p>
                <p className="mt-2 text-xs leading-5 text-body">This story reports what the source published on the date shown. Figures can be revised, so check the latest ones before making a decision.</p>
              </div>
            </aside>
          )}

          <Link href="/news-insights" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary hover:gap-3">
            <ArrowLeft className="h-4 w-4" /> All news &amp; insights
          </Link>
        </article>

        <aside className="lg:sticky lg:top-24 lg:mt-24 lg:self-start">
          <NewsSidebar latest={others.slice(0, 4)} explainers={explainers} />
        </aside>
      </div>

      <BlogSection title="Understand the background" lead="Guides that explain this story, and more property news." topics={GUIDES_FOR[story.category] || GUIDES_FOR.market} news={[story.category]} skip={[story.slug]} />
      <FaqWithGuide faqs={NEWS_FAQS[story.category] || NEWS_FAQS.market} />
    </div>
  );
}
