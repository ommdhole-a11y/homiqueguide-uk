import { SCENES, TOPIC_SCENES } from "@/data/scenes";
import { blogSite } from "@/data/blogSite";
import { getPosts } from "@/lib/blog";

// News & Insights: dated news stories written in the admin panel (News &
// Insights section), served by /api/public/:region/news. Kept separate from
// the blog, which holds evergreen guides.

export const NEWS = {
  region: "UK",
  country: "UK",
  locale: "en-GB",
  timeZone: "Europe/London",
  // Brand colours for the masthead gradient (same as the blog hero).
  brand: { "--news-a": "#1e1b4b", "--news-b": "#312e81", "--news-c": "#4f46e5" },
  heroLead: "UK property news",
  heroHighlight: "that moves your money",
  heroShort: "Bank of England, house prices, tax and renting updates, from the source and in plain English.",
  explainers: [
    { title: "Fixed vs variable mortgages", href: "/blog/mortgages/fixed-vs-variable-mortgages", topic: "rates" },
    { title: "Stamp duty guide 2026", href: "/blog/property-laws-taxes/stamp-duty-guide-2026", topic: "policy" },
    { title: "Tenant rights in England", href: "/blog/renting/tenant-rights-england", topic: "rentals" },
    { title: "UK property market outlook", href: "/blog/property-market/uk-property-market-outlook-2026", topic: "market" },
  ],
  tools: [
    { title: "Mortgage calculator", href: "/calculators/mortgage" },
    { title: "Rental yield and ROI calculator", href: "/calculators/roi" },
    { title: "All calculators", href: "/calculators" },
  ],
  email: "contact@homiqueguide.com",
};

// Blog explainers for the sidebar, with a topic illustration as the picture.
export async function explainerCards() {
  const posts = await getPosts();
  return NEWS.explainers.flatMap((e) => {
    const p = posts.find((x) => `/blog/${x.category}/${x.slug}` === e.href);
    return p ? [{ ...e, image: SCENES[TOPIC_SCENES[e.href.split("/")[2]] || "pastel"].src.replace("1600", "800"), excerpt: p.excerpt || "" }] : [];
  });
}

// Topic picture for each blog category (these sites have no cover photos).
const BLOG_TOPIC = { mortgages: "rates", "property-laws-taxes": "policy", renting: "rentals", "property-market": "market", "property-investing": "market", "home-buying": "guides", "home-selling": "market", "cost-of-living": "tools", "moving-house": "rentals", "city-guides": "development" };

// Newest blog guides as picture cards for the "From the blog" shelf.
export async function blogCards(limit = 4) {
  const posts = [...(await getPosts())].sort((a, b) => String(b.updated || b.date).localeCompare(String(a.updated || a.date)));
  return posts.slice(0, limit).map((p) => ({
    title: p.title,
    href: `/blog/${p.category}/${p.slug}`,
    excerpt: p.excerpt,
    image: `/news/${BLOG_TOPIC[p.category] || "guides"}.svg`,
    category: blogSite.categories.find((c) => c.slug === p.category)?.name || "Guide",
  }));
}

// ---- Shared below this line (same on the India, UK and US sites) ----

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";
const API_ORIGIN = API_BASE.replace(/\/api\/?$/, "");

// Mirrors NEWS_CATEGORIES in homiqueguide-server/src/routes/news.js.
export const NEWS_CATEGORIES = [
  { slug: "market", name: "Market & Prices", short: "Market", blurb: "House prices, sales and demand." },
  { slug: "rates", name: "Rates & Loans", short: "Rates", blurb: "Interest rates and what they do to your repayments." },
  { slug: "policy", name: "Policy & Tax", short: "Policy", blurb: "Budgets, tax rules and new laws." },
  { slug: "rentals", name: "Renting", short: "Renting", blurb: "Rules and changes for tenants and landlords." },
  { slug: "development", name: "Development & Infrastructure", short: "Development", blurb: "New homes, projects and transport links." },
];
export const newsCategory = (slug) => NEWS_CATEGORIES.find((c) => c.slug === slug) || NEWS_CATEGORIES[0];

async function load(path) {
  const res = await fetch(`${API_BASE}/public/${NEWS.region}${path}`, { next: { revalidate: 60 }, signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw Object.assign(new Error(`News API ${res.status}`), { status: res.status });
  return (await res.json()).data;
}

// Published stories, newest first. An empty list if the API is unreachable,
// so the page still renders.
export async function getNewsList() {
  try {
    return (await load("/news")) || [];
  } catch {
    return [];
  }
}

// One story, or null when there is none. Any other failure throws, so a real
// story is never reported as "not found" while the API is down.
export async function getNewsStory(slug) {
  try {
    return (await load(`/news/${encodeURIComponent(slug)}`)) || null;
  } catch (e) {
    if (e.status === 404) return null;
    throw e;
  }
}

export const newsUrl = (n) => `/news-insights/${n.slug}`;
export const newsImage = (url) => (!url ? "" : url.startsWith("/uploads/") ? `${API_ORIGIN}${url}` : url);

const asDate = (d) => new Date(`${String(d).slice(0, 10)}T00:00:00Z`);
export const formatNewsDate = (d, long = true) =>
  d ? asDate(d).toLocaleDateString(NEWS.locale, { day: "numeric", month: long ? "long" : "short", year: "numeric", timeZone: "UTC" }) : "";

export const todayIso = () => new Intl.DateTimeFormat("en-CA", { timeZone: NEWS.timeZone }).format(new Date());
export const todayLong = () =>
  new Date().toLocaleDateString(NEWS.locale, { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: NEWS.timeZone });

// "Today", "Yesterday", "3 days ago", then the date itself.
export function agoLabel(d) {
  if (!d) return "";
  const days = Math.round((asDate(todayIso()) - asDate(d)) / 86400000);
  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  return formatNewsDate(d, false);
}

export const readMins = (words) => Math.max(1, Math.round((words || 0) / 220));

// Lead story first (the one marked in the admin, else the newest), breaking
// stories next, then by date.
export function arrangeNews(list) {
  const sorted = [...list].sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const lead = sorted.find((n) => n.featured) || sorted[0] || null;
  return { lead, rest: sorted.filter((n) => n !== lead), all: sorted };
}
