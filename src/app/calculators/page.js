import { withSeo, JsonLd, breadcrumbLd, itemListLd } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { ART } from "@/components/home/Calculators";
import { GuideBody, Scene } from "@/components/guide/Guide";
import BlogSection from "@/components/blog/BlogSection";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { calculators } from "@/data/calculators";
import { indexFaqs } from "@/data/pageFaqs";
import "../home.css";
import "@/components/guide/pages.css";

export const revalidate = 60;

export const metadata = withSeo("/calculators", {
  title: "UK Property Calculators: Mortgage, ROI and Tax",
  description: "Free UK property calculators for mortgage payments, rental ROI and Income Tax, plus where to work out Stamp Duty. No sign-up, with help reading the results.",
});

const TOOLS = [
  ["mortgage", "What would the monthly payment be?", "Enter the loan, rate and term. See the monthly payment and the total interest."],
  ["roi", "Would this rental pay its way?", "Enter the price, rent and running costs. See the net yield and monthly cash flow."],
  ["uk-income-tax", "How much tax comes out of my salary?", "Enter your yearly pay. See your Income Tax and what is left."],
];

const sections = [
  { id: "which", icon: "list", title: "Which calculator should you use first?", blocks: [
    { p: "It depends on the decision in front of you." },
    { table: { head: ["Your situation", "Start with", "Then"], rows: [
      ["Buying a home to live in", "[Income tax](/calculators/uk-income-tax), for your real monthly pay", "[Mortgage](/calculators/mortgage), for a payment that fits it"],
      ["Remortgaging", "[Mortgage](/calculators/mortgage), with what you still owe and the years left", "Add the fee for the new deal"],
      ["Buying to let", "[Property ROI](/calculators/roi), before any borrowing", "[Mortgage](/calculators/mortgage), to compare repayment costs"],
      ["Moving for a job", "[Income tax](/calculators/uk-income-tax), on the new salary", "[City guides](/top-uk-cities), for local rents"],
    ] } },
    { p: "Looking for purchase tax? Use the [Stamp Duty, LBTT and LTT calculator](/advisor/buying#tax) in our buying guide. It compares the bill in each nation." },
  ] },
  { id: "need", icon: "file", title: "What should you have ready?", blocks: [
    { photo: "review" },
    { ul: ["A recent payslip, or your salary before tax.", "The price of a real home you like, not a round guess.", "A rate from a lender or broker. If you have none yet, leave the one in the box.", "For a rental: the going rent nearby, plus quotes for insurance and letting fees."] },
  ] },
  { id: "read", icon: "check", title: "How should you read the results?", blocks: [
    { p: "Change one number at a time. If a small move in the rate or the rent turns a good result into a bad one, the plan has little room for surprises, and that is worth knowing before you sign anything." },
    { p: "None of the tools knows your credit history, your tax code or the condition of a building. A lender, HMRC and a surveyor will look at those, so their figures replace ours when you have them." },
    { tip: "Write down the worst case you could live with as well as the one you expect. It makes saying no to an overpriced home much easier." },
  ] },
  { id: "forget", icon: "receipt", title: "Which costs do calculators leave out?", blocks: [
    { p: "Each tool answers one question, so some costs need adding by hand." },
    { places: [["When you buy", "Legal work, a survey, purchase tax, mortgage fees and removals."], ["Once you own", "Insurance, council tax, service charges and repairs."], ["When you let", "Empty weeks, licences, safety checks and tax on the profit."], ["From your pay", "National Insurance, pension and any student loan."]] },
  ] },
];

export default function CalculatorsPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([["Calculators", "/calculators"]]), itemListLd(calculators.map((c) => [c.title, `/calculators/${c.slug}`]))]} />
      <header className="pg-calc">
        <div className="gd-scene"><Scene name="terraces" first /></div>
        <div className="container-site">
          <nav aria-label="Breadcrumb"><Link href="/">Home</Link> <ChevronRight aria-hidden="true" /> <span aria-current="page">Calculators</span></nav>
          <h1>UK property calculators</h1>
          <p>Three quick tools for the sums behind a move. They are free, need no sign-up and give estimates you can plan with.</p>
          <nav aria-label="Calculators" className="pg-tools hm hm-once">
            {TOOLS.map(([slug, question, text]) => (
              <Link key={slug} href={`/calculators/${slug}`}>
                <span className="hm-art" aria-hidden="true">{ART[slug]}</span>
                <strong>{question}</strong><span>{text}</span>
                <b>{calculators.find((c) => c.slug === slug).title} <ArrowRight aria-hidden="true" /></b>
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <GuideBody sections={sections} related={[["Home Buying Advisor", "All seven steps, with the purchase tax tool.", "/advisor/buying"], ["Property Investing Advisor", "What a landlord pays and must do.", "/advisor/investing"]]} />
      <BlogSection title="Put your numbers in context" lead="Guides and news on loans, costs and returns." topics={["mortgages", "property-investing", "cost-of-living"]} news={["rates", "market"]} />
      <FaqWithGuide faqs={indexFaqs.calculators()} />
    </>
  );
}
