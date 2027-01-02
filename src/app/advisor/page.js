import Photo from "@/components/ui/Photo";
import { photoSet } from "@/lib/photos";
import Link from "next/link";
import { Armchair, ArrowRight, BadgeCheck, BookOpenCheck, CalendarClock, ClipboardCheck, Coins, FileSignature, FileText, HandCoins, HeartHandshake, KeyRound, Landmark, ListChecks, MapPin, MessageCircleQuestion, Percent, PiggyBank, PoundSterling, Ruler, Scale, ScrollText, Search, Store, Tag, TrendingUp, TriangleAlert, Wallet, Wrench } from "lucide-react";
import { withSeo, JsonLd, breadcrumbLd, itemListLd } from "@/lib/seo";
import { advisorPages } from "@/data/advisor";
import { pageFaqs } from "@/data/pageFaqs";
import { MotionRoot, PauseLoops, Reveal } from "@/components/home/Motion";
import BlogSection from "@/components/blog/BlogSection";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import StartHere from "@/components/advisor/StartHere";
import "../home.css";
import "./advisor.css";

// Short names for the sections of each guide.
const TOPIC_NAMES = {
  buying: { steps: "The steps", tax: "Purchase tax", survey: "Surveys", budget: "Buying costs", mistakes: "Mistakes" },
  selling: { price: "Setting a price", paperwork: "Paperwork", agent: "Estate agents", costs: "Selling costs", ways: "Ways to sell", offers: "Offers", steps: "After an offer", tax: "Tax" },
  renting: { need: "What you need", cost: "Up-front costs", steps: "Renting safely", changes: "New rules", increases: "Rent rises", repairs: "Repairs", nations: "Other nations" },
  investing: { yield: "Rental yield", tax: "Tax", rules: "Landlord rules", running: "Hidden costs", checks: "Before you buy" },
};

export const revalidate = 60;

export const metadata = withSeo("/advisor", {
  title: "UK Property Advice: Buy, Sell, Rent or Let",
  description: "Free step-by-step guides to buying, selling, renting and buy-to-let in the UK, with current tax rates and tenancy rules checked against GOV.UK.",
  image: "/images/advisor/terrace-street.webp",
});

const TOPIC_ICONS = { offers: HandCoins, increases: TrendingUp, repairs: Wrench, running: Wallet, steps: ListChecks, survey: Ruler, tax: Percent, budget: Wallet, mistakes: TriangleAlert, price: PoundSterling, paperwork: FileText, agent: Store, costs: Wallet, ways: Scale, need: FileText, changes: CalendarClock, cost: Wallet, nations: MapPin, yield: TrendingUp, rules: ScrollText, checks: ClipboardCheck };
const GUIDES = [
  { slug: "buying", Icon: KeyRound, name: "Buying a home", cta: "Read the buying guide", alt: "A couple outside a red-brick terraced house, one of them holding up a door key", text: "Seven steps from a budget to the keys, the tax in each nation, and the mistakes that cost buyers most.", fact: "First-time buyers pay no stamp duty up to £300,000 in England and Northern Ireland, on homes up to £500,000." },
  { slug: "selling", Icon: Tag, name: "Selling a home", cta: "Read the selling guide", alt: "Two people talking on the front path of a terraced house", text: "Price it from recent sold homes, order the energy certificate early and choose an agent on evidence.", fact: "Most people pay no tax when they sell the home they live in." },
  { slug: "renting", Icon: Armchair, name: "Renting a home", cta: "Read the renting guide", alt: "A woman using a laptop on a sofa in a bright flat", text: "Your rights, the up-front costs, and the day-one photos that protect your deposit.", fact: "In England a landlord now needs a legal reason to ask you to leave." },
  { slug: "investing", Icon: Coins, name: "Letting a home out", cta: "Read the buy-to-let guide", alt: "Two people going over floor plans and figures at a table", text: "Work out what a rental leaves you after tax, interest, repairs and empty weeks.", fact: "An extra home adds 5% to the purchase tax in England, and 8% in Scotland." },
].map((g) => ({ ...g, title: advisorPages[g.slug].title, topics: advisorPages[g.slug].sections.map((s) => [TOPIC_NAMES[g.slug][s.id], s.id]) }));

const DATES = [
  ["2024-12-11", "11 December 2024", "Extra homes cost more in Wales", "Higher rates of Land Transaction Tax went up for people buying an additional home."],
  ["2025-04-01", "1 April 2025", "Stamp duty starts lower", "In England and Northern Ireland tax starts at £125,000, or £300,000 for first-time buyers."],
  ["2026-05-01", "1 May 2026", "Section 21 ends in England", "Most private tenancies became rolling. Tenants can leave with 2 months' notice, and landlords must give a legal reason."],
  ["2027-04-06", "6 April 2027", "Tax on rent is due to rise", "Planned rates are 24%, 44% and 49% in England, Wales and Northern Ireland. They still need the Finance Bill to become law.", true],
];

const HEAD = [["Purchase tax", Landmark], ["First-time buyers", KeyRound], ["A sale is binding when", FileSignature], ["A private tenancy is", ScrollText]];
const ROUTE = [Search, PiggyBank, FileSignature, KeyRound];
const NATIONS = [
  ["England", "Stamp Duty Land Tax, from £125,000", "No tax up to £300,000, on homes up to £500,000", "Contracts are exchanged", "Rolling, with no end date, since 1 May 2026"],
  ["Scotland", "Land and Buildings Transaction Tax, from £145,000", "No tax up to £175,000", "Missives are concluded between solicitors", "A private residential tenancy with no end date"],
  ["Wales", "Land Transaction Tax, from £225,000", "No separate relief", "Contracts are exchanged", "An occupation contract, with a written statement"],
  ["Northern Ireland", "Stamp Duty Land Tax, from £125,000", "No tax up to £300,000, on homes up to £500,000", "Contracts are exchanged", "Under its own law, with a Tenancy Information Notice"],
];

const PEOPLE = [
  ["Estate agent", Store, "Markets the home, arranges viewings and passes on offers. The agent works for the seller, so a buyer should not rely on them for advice.", "Which complaints scheme do you belong to?"],
  ["Mortgage broker", PiggyBank, "Searches for a mortgage that suits your income and deposit, then helps with the application. Some charge a fee.", "Which lenders do you cover, and how are you paid?"],
  ["Solicitor or conveyancer", Scale, "Does the legal work: the contract, the local searches, the money and the change of owner.", "What is the full price, with searches included?"],
  ["Surveyor", Ruler, "Checks the condition of the building for you. A lender's valuation is not a survey.", "Which survey suits the age of this home?"],
];

export default function AdvisorPage() {
  return (
    <div className="hm ad">
      <JsonLd data={[breadcrumbLd([["Advisor", "/advisor"]]), itemListLd(GUIDES.map((g) => [g.title, `/advisor/${g.slug}`]))] } />
      <MotionRoot>
        <section className="ad-hero" data-scene data-live>
          <div className="ad-hero-photo">
            <Photo className="hm-loop" src="/images/advisor/terrace-street.webp" srcSet={photoSet("/images/advisor/terrace-street.webp", 1672)} sizes="100vw" width="1672" height="941" alt="A woman holding a tablet on a tree-lined street of red-brick terraced houses" fetchPriority="high" />
          </div>
          <div className="container-site">
            <div className="hm-enter">
              <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / <span aria-current="page">Advisor</span></nav>
              <h1>UK property advice for your next move</h1>
              <p>Each guide gives the steps, the costs and the current rules in plain English.</p>
              <div className="ad-hero-go">
                <Link href="#guides" className="ad-btn ad-btn-main"><BookOpenCheck aria-hidden="true" /> See the four guides</Link>
                <Link href="#nations" className="ad-btn ad-btn-clear"><MapPin aria-hidden="true" /> Compare the nations</Link>
              </div>
            </div>
            <div className="ad-badge hm-loop"><span className="ad-icon"><KeyRound aria-hidden="true" /></span><div><strong>£0 stamp duty</strong>First-time buyers, up to £300,000<br />England and Northern Ireland</div></div>
            <div className="ad-badge ad-badge-b hm-loop"><span className="ad-icon"><CalendarClock aria-hidden="true" /></span><div><strong>2 months</strong>Notice a tenant gives in England</div></div>
          </div>
          <PauseLoops />
        </section>
        <div className="ad-find-wrap"><div className="container-site"><StartHere /></div></div>

        <section id="guides" className="ad-guides" data-scene>
          <div className="container-site">
            <Reveal className="ad-head">
              <div><h2 className="hm-h2">Four guides, from first idea to moving day</h2><p className="hm-lead">Open a whole guide, or go straight to the part you need.</p></div>
              <div className="ad-route" aria-hidden="true"><i className="hm-loop" />{ROUTE.map((Icon, i) => <span key={i} className="hm-loop"><Icon /></span>)}</div>
            </Reveal>
            <div className="ad-cards">
              {GUIDES.map((g, i) => (
                <Reveal key={g.slug} delay={(i % 2) * 0.1}>
                  <article>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <div className="ad-card-photo"><img src={`/images/advisor/${g.slug}.webp`} srcSet={photoSet(`/images/advisor/${g.slug}.webp`, 784)} sizes="(min-width: 1024px) 590px, 92vw" alt={g.alt} width="784" height="941" loading="lazy" decoding="async" /></div>
                    <span className="ad-icon"><g.Icon aria-hidden="true" /></span>
                    <div className="ad-card-text">
                      <h3><Link href={`/advisor/${g.slug}`}>{g.name}</Link></h3>
                      <p>{g.text}</p>
                      <p className="ad-fact"><BadgeCheck aria-hidden="true" />{g.fact}</p>
                      <ul aria-label={`In the ${g.title}`}>{g.topics.map(([label, id]) => { const Icon = TOPIC_ICONS[id]; return <li key={id}><Link href={`/advisor/${g.slug}#${id}`}><Icon aria-hidden="true" />{label}</Link></li>; })}</ul>
                      <Link href={`/advisor/${g.slug}`} className="ad-btn ad-btn-main">{g.cta} <ArrowRight aria-hidden="true" /></Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="ad-rules" data-scene>
          <div className="container-site">
            <Reveal className="ad-rules-head">
              <h2 className="hm-h2">Rule changes to know about</h2>
              <p className="hm-lead">Older articles often miss these dates. Check them before you set a budget or sign anything.</p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/advisor/brick-homes.webp" srcSet={photoSet("/images/advisor/brick-homes.webp", 1000)} sizes="(min-width: 1024px) 490px, 92vw" width="1000" height="700" alt="A modern red-brick apartment building with balconies" loading="lazy" decoding="async" />
            </Reveal>
            <ol>
              {DATES.map(([iso, date, title, text, planned]) => (
                <li key={iso} className={planned ? "is-planned" : undefined}>
                  <span className="ad-dot" aria-hidden="true">{planned && <i className="hm-loop" />}<CalendarClock /></span>
                  <Reveal from="right">
                    <time dateTime={iso}>{date}{planned && <span>Planned, not yet law</span>}</time>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="nations" className="ad-nations">
          <div className="container-site">
            <Reveal className="ad-head"><h2 className="hm-h2">Your nation changes the answer</h2><p className="hm-lead">Find your row before you follow any advice, ours included.</p></Reveal>
            <Reveal className="ad-table">
              <table>
                <caption className="sr-only">Buying and renting rules in the four UK nations</caption>
                <thead><tr><th scope="col"><span><MapPin aria-hidden="true" />Nation</span></th>{HEAD.map(([h, Icon]) => <th key={h} scope="col"><span><Icon aria-hidden="true" />{h}</span></th>)}</tr></thead>
                <tbody>{NATIONS.map(([name, ...cells]) => <tr key={name}><th scope="row">{name}</th>{cells.map((c, i) => <td key={HEAD[i][0]} data-label={HEAD[i][0]}>{c}</td>)}</tr>)}</tbody>
              </table>
            </Reveal>
          </div>
        </section>

        <section className="ad-people" data-scene>
          <div className="container-site">
            <Reveal from="left" className="ad-people-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/advisor/plans-on-table.webp" srcSet={photoSet("/images/advisor/plans-on-table.webp", 1000)} sizes="(min-width: 1024px) 615px, 600px" width="1000" height="941" alt="Two people looking at a house and its figures on a laptop, with floor plans on the table" loading="lazy" decoding="async" />
              <div className="ad-badge hm-loop"><span className="ad-icon"><HeartHandshake aria-hidden="true" /></span><div><strong>Ask about referral fees</strong>Agents and lenders must tell you</div></div>
            </Reveal>
            <div>
              <Reveal><h2 className="hm-h2">Who does what in a house sale</h2></Reveal>
              <div className="ad-roles">
                {PEOPLE.map(([name, Icon, text, ask], i) => (
                  <Reveal key={name} delay={(i % 2) * 0.1}>
                    <article><span className="ad-icon"><Icon aria-hidden="true" /></span><h3>{name}</h3><p>{text}</p><p className="ad-ask"><MessageCircleQuestion aria-hidden="true" /><span><b>Ask:</b> {ask}</span></p></article>
                  </Reveal>
                ))}
              </div>
              <p className="ad-note">If an agent or lender recommends one of these people, they must tell you about any referral fee they earn. Read more about <Link href="/blog/home-buying/what-house-survey-do-i-need">which house survey you need</Link>.</p>
            </div>
          </div>
        </section>

        <section className="ad-questions" data-scene>
          <div className="container-site">
            <div className="ad-sources">
              <div><span className="ad-icon"><BadgeCheck aria-hidden="true" /></span><h2>Where our answers come from</h2><p>Rules and rates come from GOV.UK, Revenue Scotland, GOV.WALES and nidirect. House prices and rents come from the Office for National Statistics and HM Land Registry.</p></div>
              <div><span className="ad-icon"><HeartHandshake aria-hidden="true" /></span><h2>Free help with your own case</h2><p>MoneyHelper covers mortgages and the cost of moving. Citizens Advice can help with renting problems and complaints.</p></div>
            </div>
          </div>
        </section>
      </MotionRoot>
      <BlogSection title="Read more before you decide" lead="One guide for each kind of move, and the latest rule changes." topics={["home-buying", "renting", "home-selling"]} news={["policy", "rentals"]} />
      <FaqWithGuide faqs={pageFaqs.advisor} />
    </div>
  );
}
