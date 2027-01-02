import Link from "next/link";
import { ArrowRight, BookOpen, ChevronRight, Home, Newspaper } from "lucide-react";
import Photo from "@/components/ui/Photo";
import { SCENES } from "@/data/scenes";
import { NEWS, newsUrl, todayLong } from "@/lib/news";

export default function NewsHero({ lead }) {
  return (
    <section className="news-hero relative overflow-hidden text-white" style={NEWS.brand}>
      <Photo src={SCENES.newHomes.src} srcSet={SCENES.newHomes.srcSet} sizes="100vw" alt={SCENES.newHomes.alt} width={1600} height={900} fetchPriority="high" className="news-hero-photo absolute inset-0 h-full w-full object-cover" />
      <div className="news-hero-shade absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6 lg:px-8 lg:pb-16 lg:pt-8 [&_h1]:max-w-[15ch]">
        <nav aria-label="Breadcrumb" className="news-rise mb-8 flex items-center gap-1.5 text-sm font-medium text-white/70">
          <Link href="/" className="inline-flex items-center gap-1 hover:text-white">
            <Home className="h-3.5 w-3.5" /> Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-white">News &amp; Insights</span>
        </nav>

        <p className="news-rise mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/85 ring-1 ring-white/20 backdrop-blur" style={{ animationDelay: "80ms" }}>
          <span className="news-live text-red-400" aria-hidden="true" />
          <span className="font-extrabold uppercase tracking-[0.18em] text-red-300">Live</span>
          <span className="text-white/30">|</span>
          {todayLong()}
        </p>

        <h1 className="news-rise font-[family-name:var(--font-display)] text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl" style={{ animationDelay: "150ms" }}>
          {NEWS.heroLead} <span className="news-gradient-text">{NEWS.heroHighlight}</span>
        </h1>
        <p className="news-rise mt-4 max-w-md text-lg leading-8 text-white/90" style={{ animationDelay: "220ms" }}>
          {NEWS.heroShort}
        </p>

        <div className="news-rise mt-6 flex flex-wrap items-center gap-3" style={{ animationDelay: "290ms" }}>
          {lead && (
            <Link href={newsUrl(lead)} className="news-shine group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-heading shadow-lg shadow-black/20 transition hover:-translate-y-0.5">
              <Newspaper className="h-4 w-4 text-primary" /> Read the top story
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          )}
          <Link href="/blog" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm font-bold text-white ring-1 ring-white/25 transition hover:-translate-y-0.5 hover:bg-white/15">
            <BookOpen className="h-4 w-4" /> Guides
          </Link>
        </div>
      </div>
    </section>
  );
}
