import Link from "next/link";
import { ArrowRight, BookOpen, Calculator, CircleX, Compass, House, Landmark, MapPinned, MessageSquareWarning, Newspaper, Percent, ScrollText } from "lucide-react";
import { absUrl, withSeo, JsonLd, breadcrumbLd } from "@/lib/seo";
import { GuideHero, Scene } from "@/components/guide/Guide";
import { MotionRoot, Reveal } from "@/components/home/Motion";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { pageFaqs } from "@/data/pageFaqs";
import "@/components/guide/pages.css";

export const revalidate = 60;

export const metadata = withSeo("/about-us", {
  title: "About Us: What We Do and Our Sources",
  description: "HomiqueGuide UK explains buying, selling, renting and letting in plain English, with official figures, free calculators and no property to sell.",
});

const FIND = [
  [Compass, "Advisor guides", "/advisor", "Buying, selling, renting and investing, each in the order things happen."],
  [Calculator, "Calculators", "/calculators", "Mortgage repayments, rental returns and Income Tax."],
  [MapPinned, "City guides", "/top-uk-cities", "Prices, rents and pay compared in eight cities."],
  [BookOpen, "The blog", "/blog", "Detailed answers on one subject at a time."],
  [Newspaper, "Property news", "/news-insights", "What changed when a price report, a rate or a rule is published."],
];
const SOURCES = [
  [House, "Prices and rents", "Office for National Statistics and HM Land Registry"],
  [Percent, "Tax rates", "GOV.UK, Revenue Scotland and GOV.WALES"],
  [ScrollText, "Local rules", "The council concerned, such as for landlord licences"],
  [Landmark, "Interest rates", "Bank of England"],
];
const NATIONS = [
  ["England", "Stamp Duty, and rolling tenancies since May 2026."],
  ["Scotland", "LBTT, a Home Report from the seller and its own tenancy law."],
  ["Wales", "Land Transaction Tax and occupation contracts."],
  ["Northern Ireland", "Stamp Duty applies, but tenancy rules are its own."],
];

export default function AboutPage() {
  return (
    <div className="pg">
      <JsonLd data={[{ "@type": "AboutPage", name: "About HomiqueGuide", url: absUrl("/about-us"), about: { "@id": "https://homiqueguide.com/#organization" } }, breadcrumbLd([["About Us", "/about-us"]])]} />
      <GuideHero crumbs={[["About Us", "/about-us"]]} title="Making UK property simple" lead="HomiqueGuide UK was founded to make the property market clearer for everyday people, from a first-time buyer in Manchester to a landlord in London." ctas={[["Start with the Advisor", "/advisor"], ["Contact us", "/contact-us"]]} scene="team" />
      <MotionRoot>
        <section className="pg-mission container-site"><Reveal>
          <h2>Why does HomiqueGuide UK exist?</h2>
          <p>Property rules differ between nations, tax law keeps changing, and a national average says little about the street where you want to live.</p>
          <p>We explain it in plain English. After reading a page, you should know what applies to you, what it is likely to cost and what to do next.</p>
        </Reveal></section>

        <section className="pg-find container-site">
          <Reveal from="left"><Scene name="renter" sizes="(min-width: 900px) 520px, 92vw" /></Reveal>
          <div>
            <h2>What can you find here?</h2>
            <ul>{FIND.map(([Icon, name, href, text], i) => <li key={href}><Reveal delay={i * 0.05}><Link href={href}><span className="gd-icon"><Icon aria-hidden="true" /></span><span><strong>{name}</strong>{text}</span><ArrowRight aria-hidden="true" /></Link></Reveal></li>)}</ul>
          </div>
        </section>

        <section className="pg-sources">
          <div className="container-site">
            <Reveal><h2>Where do the figures come from?</h2><p>Averages carry the month they refer to. Official price figures are revised as more sales are recorded, so a number here may differ slightly from a later release.</p></Reveal>
            <dl>{SOURCES.map(([Icon, name, text], i) => <Reveal key={name} delay={i * 0.08}><Icon aria-hidden="true" /><dt>{name}</dt><dd>{text}</dd></Reveal>)}</dl>
          </div>
        </section>

        <section className="pg-nations container-site">
          <Reveal><h2>Four nations, four sets of rules</h2><p>Purchase tax, tenancy law and the moment a sale becomes binding can all change at the border. Our guides say which nation a rule applies to.</p></Reveal>
          <dl>{NATIONS.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
        </section>

        <section className="pg-not container-site">
          <div>
            <h2>What we do not do</h2>
            <ul>{["We do not list or sell property.", "We do not take commission on a sale or a tenancy.", "We do not give personal financial, tax or legal advice."].map((t) => <li key={t}><CircleX aria-hidden="true" />{t}</li>)}</ul>
            <p>For a decision about your own money or contract, speak to a regulated mortgage adviser, a solicitor or a conveyancer. MoneyHelper and Citizens Advice offer free help.</p>
            <h3><MessageSquareWarning aria-hidden="true" /> Found something wrong?</h3>
            <p>Please <Link href="/contact-us">tell us</Link>. Include the page address, the sentence you are asking about and a source if you have one.</p>
          </div>
          <Reveal from="right"><Scene name="agent" sizes="(min-width: 900px) 520px, 92vw" /></Reveal>
        </section>
      </MotionRoot>

      <FaqWithGuide faqs={pageFaqs.about} />
    </div>
  );
}
