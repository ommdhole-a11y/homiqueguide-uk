import { ClipboardCheck, Hammer, ReceiptText, Scale, ShieldCheck, Truck } from "lucide-react";
import { JsonLd, breadcrumbLd, guideLd, pageMeta } from "@/lib/seo";
import { ADVISOR_UPDATED, advisorPages } from "@/data/advisor";
import { GuideBody, GuideHero } from "@/components/guide/Guide";
import BlogSection from "@/components/blog/BlogSection";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import TaxTool from "@/components/home/TaxTool";
import CostList from "@/components/advisor/CostList";
import "../../home.css";

const page = advisorPages.buying;
const PATH = "/advisor/buying";

export const metadata = pageMeta(PATH, { title: page.metaTitle, description: page.description, image: "/images/advisor/buying-hero.webp" });
export const revalidate = 60;

const COSTS = [
  ["legal", "Conveyancer and searches", "Get at least three written quotes that list every extra, including Land Registry fees.", Scale],
  ["survey", "Your survey", "Compare quotes for the same level, and ask if VAT is included.", ClipboardCheck],
  ["mortgage", "Mortgage fees", "An arrangement fee, and a broker's fee if yours charges one.", ReceiptText],
  ["insurance", "Insurance", "Buildings cover from exchange, and contents cover from the day you move.", ShieldCheck],
  ["moving", "Removals and first bills", "The van, plus the first month in the new home.", Truck],
  ["repairs", "A reserve for repairs", "Do not put every pound into the deposit.", Hammer],
];

const BLOCKS = {
  steps: { look: "wide", icon: "list", title: "What are the steps to buying a house?", blocks: [
    { p: "There are seven, and they take about five months on average in England and Wales. What matters most is the point where you can no longer walk away." },
    { guided: { look: "rail", label: "Steps to buy a home", bind: 6, free: "You can still walk away", bound: "Legally binding from here", steps: [
      ["wallet", "Work out your budget", "Add up your savings, then test a monthly payment in the [mortgage calculator](/calculators/mortgage). Try a rate two points higher, so a future rise does not catch you out.", "your savings total and what you spend in a month"],
      ["bank", "Get an agreement in principle", "A lender or broker says what it may lend. It is not a promise, but most agents ask for it before they take an offer seriously.", "payslips, bank statements and ID"],
      ["home", "View homes and make an offer", "Compare sold prices on the same street, not asking prices. Ask for the home to be taken off the market once your offer is accepted.", "your agreement in principle and a top price"],
      ["file", "Choose a conveyancer and apply for the mortgage", "The conveyancer checks the contract, the title and the local searches while the lender looks at your finances.", "three written quotes and your full mortgage documents"],
      ["ruler", "Get your own survey", "The lender's valuation protects the lender. Your own survey tells you about the building, and gives you grounds to renegotiate.", "the age of the home and anything that worried you"],
      ["deal", "Exchange contracts", "You pay the deposit and agree the completion date. From this moment both sides are committed.", "the deposit, and buildings insurance from today"],
      ["key", "Complete and collect the keys", "Your conveyancer sends the money and files the tax return. The home is yours.", "removals booked and meter readings"],
    ] } },
    { p: "Be sure about the survey, the mortgage offer and the moving date before you exchange." },
    { tip: "**Buying in Scotland?** A solicitor makes the offer for you, and the deal binds when missives are concluded, which is often earlier. The seller also gives you a Home Report with a survey and a valuation." },
  ] },
  tax: { look: "wide", icon: "percent", title: "How much tax will you pay?", blocks: [
    { p: "Each nation has its own tax. You pay each rate only on the part of the price inside that band." },
    { node: <div key="tool" className="hm gd-tool"><TaxTool /></div> },
    { cols: [[
    { table: { head: ["Band", "England and N. Ireland", "Scotland", "Wales"], rows: [
      ["Nothing", "Up to £125,000", "Up to £145,000", "Up to £225,000"],
      ["First band", "2% to £250,000", "2% to £250,000", "6% to £400,000"],
      ["Second band", "5% to £925,000", "5% to £325,000", "7.5% to £750,000"],
      ["Third band", "10% to £1.5 million", "10% to £750,000", "10% to £1.5 million"],
      ["Top band", "12% above that", "12% above that", "12% above that"],
      ["First-time buyer", "Nothing to £300,000, then 5% to £500,000", "Nothing to £175,000", "No separate relief"],
      ["Additional home", "Add 5%", "Add 8%", "Separate higher rates"],
    ] } },
    ], [
      { h: "A worked example" },
    { p: "The result is an estimate for a UK resident. A first-time buyer paying £350,000 in England owes 5% on the £50,000 above £300,000, which is £2,500. Someone who has owned before owes £7,500 on the same home." },
    { warn: "**Watch the £500,000 line.** In England and Northern Ireland, a first-time buyer loses the whole relief if the home costs even £1 more." },
    ]] },
  ] },
  survey: { icon: "ruler", title: "Which survey do you need?", blocks: [
    { p: "A mortgage valuation is not a survey. It tells the lender what the home is worth, and tells you nothing about the roof." },
    { tool: "survey" },
    { person: { src: "/images/advisor/building-check.webp", width: 498, height: 1122, alt: "A man in a hard hat and orange vest holding rolled plans", title: "Ask the surveyor to call you", text: "A short phone call after the visit often tells you more than the report. Ask what they would fix first, and what they would worry about if they were buying." } },
    { p: "Our guide to [house surveys](/blog/home-buying/what-house-survey-do-i-need) compares all the levels." },
  ] },
  budget: { icon: "wallet", title: "How much does it cost to buy a house?", blocks: [
    { p: "The deposit is the largest sum, usually 5% to 10% of the price or more. These costs come on top, along with any purchase tax." },
    { table: { head: ["Cost", "What to allow"], rows: [["Conveyancer and searches", "Up to £1,800"], ["Survey", "£300 to £1,500"], ["Mortgage arrangement fee", "Up to £1,500, or nothing on a fee-free deal"], ["Removals", "£330 to £1,600"]], note: "Typical ranges from the HomeOwners Alliance, December 2026." } },
    { p: "If every one came in at the top of its range, you would need £6,400 besides the deposit and tax. Tick each cost once you have a real quote for it." },
    { node: <CostList key="costs" items={COSTS.map(([id, name, text, Icon]) => [id, name, text, <Icon key={id} aria-hidden="true" />])} /> },
    { photo: "apartments" },
    { h: "Buying a leasehold flat?" },
    { p: "Ask in writing for the years left on the lease, the ground rent, the service charge and any major works already planned. Our guide to [leasehold and freehold](/blog/property-laws-taxes/leasehold-vs-freehold) explains why each one matters." },
  ] },
  mistakes: { look: "dark", icon: "alert", title: "Which mistakes cost buyers most?", blocks: [{ fixes: [
    ["Trusting the asking price", "Check what similar homes on the street really sold for."],
    ["Skipping the survey to save money", "Pay for it before exchange, while you can still renegotiate or walk away."],
    ["Not reading the lease", "Ask how many years are left before you offer. A short lease is harder to mortgage and sell."],
    ["Changing jobs or taking new credit", "Wait until you have the keys. The lender can check again after its offer."],
    ["Sending the deposit to details in an email", "Criminals fake these messages. Phone a number you already trust and confirm the account."],
  ] }] },
};

export default function BuyingPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([["Advisor", "/advisor"], [page.title, PATH]]), guideLd({ path: PATH, title: page.metaTitle, description: page.description, updated: ADVISOR_UPDATED })]} />
      <GuideHero crumbs={[["Advisor", "/advisor"], [page.title, PATH]]} title={page.h1.join(" ")} lead={page.lead} stats={page.stats} scene="keys" />
      <GuideBody sections={page.sections.map((s) => ({ ...s, ...BLOCKS[s.id] }))} related={page.related} checked={page.checked} />
      <BlogSection title="More help for home buyers" lead="Read these before you make an offer." topics={["home-buying", "mortgages", "property-laws-taxes"]} news={["policy", "rates"]} />
      <FaqWithGuide faqs={page.faqs} />
    </>
  );
}
