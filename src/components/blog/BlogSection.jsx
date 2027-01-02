import Latest from "@/components/home/Latest";
import { MotionRoot } from "@/components/home/Motion";
import { arrangeNews, getNewsList } from "@/lib/news";
import { getPosts } from "@/lib/blog";
import "@/app/home.css";

// The home page's guides and news section, for any other page. topics and news
// are category slugs in order of fit, so each page shows its own subject first.
// skip: slugs already on the page.
export default async function BlogSection({ title, lead, topics = [], news = [], skip = [], showNews = true }) {
  const [posts, stories] = await Promise.all([getPosts(), showNews ? getNewsList() : []]);
  const rank = (list, slug) => { const i = list.indexOf(slug); return i < 0 ? list.length : i; };
  const byFit = (items, list) => items.filter((x) => !skip.includes(x.slug)).map((x, i) => [x, i]).sort((a, b) => rank(list, a[0].category) - rank(list, b[0].category) || a[1] - b[1]).map(([x]) => x);
  // One guide from each wanted topic first, then the rest in order of fit.
  const sorted = byFit(posts, topics);
  const firsts = topics.map((t) => sorted.find((p) => p.category === t)).filter(Boolean);
  const picked = [...firsts, ...sorted.filter((p) => !firsts.includes(p))].slice(0, 3);

  return (
    <div className="hm hm-once">
      <MotionRoot><Latest title={title} lead={lead} posts={picked} news={byFit(arrangeNews(stories).all, news).slice(0, 3)} /></MotionRoot>
    </div>
  );
}
