import { withSeo, REGION_HOMES } from "@/lib/seo";
import { ukCities } from "@/data/cities";
import { UK_AVERAGE } from "@/data/cityGuide";
import { getPosts } from "@/lib/blog";
import { arrangeNews, getNewsList } from "@/lib/news";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { pageFaqs } from "@/data/pageFaqs";
import { MotionRoot, Reveal } from "@/components/home/Motion";
import Hero from "@/components/home/Hero";
import TaxTool from "@/components/home/TaxTool";
import Journeys from "@/components/home/Journeys";
import CityExplorer from "@/components/home/CityExplorer";
import RoadToKeys from "@/components/home/RoadToKeys";
import Nations from "@/components/home/Nations";
import Calculators from "@/components/home/Calculators";
import Latest from "@/components/home/Latest";
import { Countryside, SectionHead } from "@/components/home/Scenes";
import { CityTicker, SourceStrip } from "@/components/home/Tickers";
import "./home.css";

export const metadata = withSeo("/", {
  absoluteTitle: true,
  title: "UK Property Guides: Costs, Tax & City Prices | HomiqueGuide UK",
  description:
    "Free UK property guides for buying, selling, renting and letting. Use the stamp duty calculator, compare house prices in eight cities and check your costs.",
  image: "/images/home/couple-with-keys.webp",
  languages: REGION_HOMES,
});

// New guides and news from the admin panel show up within a minute.
export const revalidate = 60;

export default async function HomePage() {
  const [posts, news] = await Promise.all([getPosts(), getNewsList()]);
  const cities = ukCities.map(({ slug, name, region, stats: s }) => ({ slug, name, region, price: s.price, rent: s.rent, change: s.change, pay: s.pay, byType: s.byType }));

  return (
    <div className="hm">
      <MotionRoot>
        <Hero />
        <CityTicker cities={cities} />

        <section id="property-tax" className="hm-tax scroll-mt-20" data-scene><div className="container-site py-16 lg:py-20">
          <SectionHead art="tax" title="Stamp duty calculator: how much tax will you pay to buy?" lead="Move the price and watch the bill change. The same home can cost thousands more in one nation than the next." />
          <Reveal from="pop"><TaxTool /></Reveal>
          <p className="mt-5 max-w-3xl text-sm leading-6 text-body">
            An estimate for a UK resident buying a home to live in, or an extra home. Rates from GOV.UK, Revenue Scotland and the Welsh Government. Your solicitor will confirm the final figure.
          </p>
        </div></section>

        <Journeys />

        <section className="hm-cities" data-scene>
          <div className="container-site py-16 lg:py-20">
            <SectionHead art="skyline" title="One budget, eight very different cities" lead="Choose a city to see what each type of home costs there, and what people earn." />
            <CityExplorer cities={cities} uk={UK_AVERAGE} />
          </div>
        </section>

        <section className="hm-country" data-scene>
          <Countryside />
          <div className="container-site relative pb-44 pt-16 lg:pb-52 lg:pt-20">
          <Reveal><h2 className="hm-h2">The road from budget to front door</h2><p className="hm-lead">Seven steps to buy a home. In Scotland the order differs, because a solicitor makes the offer for you.</p></Reveal>
          <RoadToKeys />
          </div>
        </section>

        <Nations />
        <Calculators />
        <Latest posts={posts.slice(0, 3)} news={arrangeNews(news).all.slice(0, 3)} />
        <SourceStrip />
      </MotionRoot>
      <FaqWithGuide faqs={pageFaqs.home} />
    </div>
  );
}
