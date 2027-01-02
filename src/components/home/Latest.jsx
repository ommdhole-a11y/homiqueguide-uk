import Link from "next/link";
import { ArrowRight, Clock, Newspaper } from "lucide-react";
import { PostCover, categoryName, postUrl, readTime } from "@/components/blog/BlogParts";
import { formatNewsDate, newsCategory, newsImage, newsUrl } from "@/lib/news";
import { uploadSet } from "@/lib/photos";
import { SectionHead } from "./Scenes";
import { Reveal } from "./Motion";

function GuideCard({ post, big = false }) {
  return (
    <Link href={postUrl(post)} className={`hm-post group ${big ? "hm-post-big" : ""}`}>
      <span className="hm-post-img"><PostCover post={post} wide={big} /></span>
      <span className="hm-post-text">
        <span className="text-sm font-medium text-primary">{categoryName(post.category)}</span>
        <h3>{post.title}</h3>
        {big && <p>{post.excerpt}</p>}
        <span className="mt-3 flex items-center gap-2 text-sm text-muted"><Clock className="h-4 w-4" aria-hidden="true" /> {readTime(post)}</span>
      </span>
    </Link>
  );
}

export default function Latest({ posts, news, title = "New guides and property news", lead: intro = "Guides explain the rules. News tells you when one changes." }) {
  const [lead, ...rest] = posts;
  return (
    <section className="hm-latest" data-scene>
      <div className="container-site py-16 lg:py-20">
      <SectionHead art="paper" title={title} lead={intro}>
        <Link href="/blog" className="hm-more group mt-3">All guides <ArrowRight aria-hidden="true" /></Link>
      </SectionHead>

      <div className="grid gap-6 lg:grid-cols-[2.2fr_1fr]">
        {lead && <Reveal><GuideCard post={lead} big /></Reveal>}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
          {rest.map((p, i) => <Reveal key={p.slug} from="right" delay={i * 0.1}><GuideCard post={p} /></Reveal>)}
        </div>
      </div>

      {news.length > 0 && (
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {news.map((n, i) => (
            <Reveal key={n.slug} delay={i * 0.08} className="h-full">
              <Link href={newsUrl(n)} className="hm-news group">
                {n.coverUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <span className="hm-news-img"><img src={newsImage(n.coverUrl)} srcSet={uploadSet(newsImage(n.coverUrl))} sizes="(min-width: 768px) 380px, 92vw" alt="" width="640" height="360" loading="lazy" decoding="async" /></span>
                )}
                <span className="flex items-center gap-2 text-sm text-muted"><Newspaper className="h-4 w-4 text-primary" aria-hidden="true" /> {newsCategory(n.category).short}, {formatNewsDate(n.date, false)}</span>
                <h3>{n.title}</h3>
              </Link>
            </Reveal>
          ))}
        </div>
      )}
      </div>
    </section>
  );
}
