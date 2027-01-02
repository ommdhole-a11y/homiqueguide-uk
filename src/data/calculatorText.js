// Guide text under each calculator. Rates checked 2 January 2027.
import { calculateMortgage, calculateUkIncomeTax } from "@/lib/utils";
import { ukCities } from "./cities";

const gbp = (n) => `£${Math.round(n).toLocaleString("en-GB")}`;
const loan = (interestRate, termYears, loanAmount = 200000) => calculateMortgage({ loanAmount, interestRate, termYears });
const loanRow = (label, r) => [label, gbp(r.monthlyPayment), gbp(r.totalInterest)];
const employeeNi = (pay) => Math.max(0, Math.min(pay, 50270) - 12570) * 0.08 + Math.max(0, pay - 50270) * 0.02;
const payRow = (pay) => { const tax = calculateUkIncomeTax(pay).tax, ni = employeeNi(pay); return [gbp(pay), gbp(tax), gbp(ni), gbp((pay - tax - ni) / 12)]; };
const yields = ukCities.filter((c) => !c.scotland).map((c) => [c.name, (c.stats.rent * 1200) / c.stats.price, c.slug, c.stats]).sort((a, b) => b[1] - a[1]);

export const CALCULATOR_TEXT = {
  mortgage: {
    metaTitle: "UK Mortgage Calculator: Repayments and Interest",
    metaDescription: "Work out monthly mortgage repayments, total interest and the full cost of a UK home loan, then see how rate, term and deposit change what you pay.",
    h1: "Mortgage calculator", lead: "Enter the loan, the rate and the term to see your monthly payment and what the loan costs in total. It assumes a repayment mortgage.",
    scene: "townhouses",
    sections: [
      { id: "how", icon: "calculator", title: "How do you use the mortgage calculator?", blocks: [
        { ol: ["**Loan amount.** Enter the price of the home minus your deposit, not the full price.", "**Interest rate.** Use the rate a lender or broker has quoted. Average two and five-year fixed deals were just under 6% in early December 2026, so the box starts there.", "**Term.** Most people choose between 25 and 35 years. Try two or three lengths and watch both totals."] },
        { p: "The answer covers capital and interest only. Insurance, service charges and council tax come on top, so leave room for them." },
      ] },
      { id: "interest-rate", icon: "percent", title: "How much difference does the rate make?", blocks: [
        { p: "More than most buyers expect. Here is a £200,000 loan over 25 years at three rates." },
        { table: { head: ["Rate", "Monthly payment", "Interest over the term"], rows: [loanRow("5%", loan(5, 25)), loanRow("6%", loan(6, 25)), loanRow("7%", loan(7, 25))] } },
        { p: `One extra point adds about ${gbp(loan(7, 25).monthlyPayment - loan(6, 25).monthlyPayment)} a month. Before you commit, test a rate two points above your quote. Your fixed deal will end one day, and the next one could cost more. The Bank of England raised Bank Rate to 4% in November 2026 and held it there in December.` },
      ] },
      { id: "loan-length", icon: "calendar", title: "Is a longer mortgage term a good idea?", blocks: [
        { p: "A longer term lowers the payment and raises the total. These figures use the same £200,000 loan at 6%." },
        { table: { head: ["Term", "Monthly payment", "Interest over the term"], rows: [loanRow("20 years", loan(6, 20)), loanRow("25 years", loan(6, 25)), loanRow("30 years", loan(6, 30)), loanRow("35 years", loan(6, 35))] } },
        { p: `Going from 25 to 35 years frees up ${gbp(loan(6, 25).monthlyPayment - loan(6, 35).monthlyPayment)} a month but adds more than £92,000 in interest. If you need the longer term now, ask for a mortgage that allows overpayments, so you can shorten it when your income grows.` },
        { tip: "Many fixed deals let you overpay up to 10% of the balance each year without a charge. Check the limit in your own offer first." },
      ] },
      { id: "borrow", icon: "bank", title: "How much will a lender let you borrow?", blocks: [
        { p: "A common limit is around four and a half times yearly household income. On £45,000 that is about £202,500. Some lenders go higher for larger incomes, and others stop lower if you have car finance, childcare costs or card debt." },
        { p: "The limit is not a target. Put your real spending into a monthly budget, including the costs of owning a home that tenants never see, such as boiler repairs. Then borrow what leaves you comfortable." },
      ] },
      { id: "deposit", icon: "save", title: "What does a bigger deposit change?", blocks: [
      { photo: "keys" },
        { p: "It helps twice. You borrow less, and you may move into a cheaper band of deals. Lenders usually price their mortgages in steps, so reaching 10%, 15% or 25% of the price can matter more than the odd thousand in between." },
        { p: "Keep some money back all the same. You will need it for the survey, legal work, moving and [purchase tax](/advisor/buying#tax), and for the first thing that breaks." },
      ] },
      { id: "next", icon: "list", title: "What should you do with the result?", blocks: [
        { ul: ["Compare the payment with your current rent, then add the extra costs of owning.", "See what homes cost in [eight UK cities](/top-uk-cities) and test a realistic price.", "Read about [fixed and variable rates](/blog/mortgages/fixed-vs-variable-mortgages) before you choose a deal.", "Ask a broker for an agreement in principle, and check how they are paid."] },
      ] },
    ],
    faqs: [
      { q: "How much is a £200,000 mortgage per month?", a: `About ${gbp(loan(6, 25).monthlyPayment)} a month at 6% over 25 years on a repayment basis. At 5% it would be ${gbp(loan(5, 25).monthlyPayment)}.` },
      { q: "Does the calculator work for an interest-only mortgage?", a: "No. For interest only, multiply the loan by the rate and divide by 12. A £200,000 loan at 6% costs £1,000 a month, and you still owe the full £200,000 at the end." },
      { q: "Why is my lender's figure slightly different?", a: "Lenders may add a product fee to the loan, calculate interest daily or start part-way through a month. Use the figure in your mortgage offer as the final one." },
      { q: "Should I include my deposit in the loan amount?", a: "No. Take the deposit away from the price first, then enter what is left." },
      { q: "Can I use it for a mortgage in Scotland?", a: "Yes. Repayments are worked out in the same way across the UK. Only the purchase tax and the legal process differ." },
    ],
    checked: "Bank Rate comes from the Bank of England and average mortgage rates from Moneyfacts. Payments are worked out with the same formula as the calculator.",
    related: [["Home Buying Advisor", "Seven steps from a budget to the keys.", "/advisor/buying"], ["First-time buyer guide", "Deposits, schemes and lender checks.", "/blog/home-buying/first-time-buyer-guide-uk"], ["Income tax calculator", "Find your pay after tax before you set a budget.", "/calculators/uk-income-tax"]],
    read: { title: "Before you choose a mortgage", lead: "How deals work, and what moves the rates.", topics: ["mortgages", "home-buying", "property-market"], news: ["rates", "market"] },
  },
  roi: {
    metaTitle: "Property ROI Calculator: UK Rental Yield",
    metaDescription: "Work out the net yield and monthly cash flow on a UK rental. Includes a worked example, the costs to count and average gross yields in six English cities.",
    h1: "Property ROI calculator", lead: "Enter the price, the rent and your yearly costs to see what a rental returns before mortgage interest and tax.",
    scene: "apartments",
    sections: [
      { id: "how", icon: "calculator", title: "What does the result mean?", blocks: [
        { p: "The calculator takes a year's rent, subtracts the running costs you enter and divides what is left by the purchase price. Landlords usually call this the **net yield**. It lets you compare two homes fairly, whatever they cost and however you pay for them." },
        { p: "Monthly cash flow is the same income divided by twelve. If you have a mortgage, take the monthly interest off that figure to see what really reaches your account." },
      ] },
      { id: "example", icon: "list", title: "A worked example", blocks: [
        { p: "Suppose you buy a two-bedroom terrace for £180,000 and let it for £950 a month." },
        { table: { head: ["Step", "Amount"], rows: [["Rent for a year", "£11,400"], ["Insurance, agent, safety checks and repairs", "£2,700"], ["Income after costs", "£8,700"], ["Result shown by the calculator", "4.83%"], ["Monthly cash flow", "£725"]] } },
        { p: "With a £135,000 interest-only loan at 6%, interest is £675 a month. That leaves £50 a month before tax, and a single empty month would wipe out the year's cash." },
      ] },
      { id: "costs", icon: "receipt", title: "Which costs should you enter?", blocks: [
      { photo: "apartments" },
        { ul: ["Letting agent fees, with VAT.", "Landlord insurance.", "The yearly gas check, and a share of the five-yearly electrical report.", "Repairs and replacements, such as a boiler or carpet.", "Service charge and ground rent for a flat.", "A council licence, and £65 a year for England's landlord register.", "Lost rent while the home is empty."] },
        { tip: "Leave mortgage payments out of the expenses box. The yield then describes the home, and you can look at your own borrowing as a separate step." },
      ] },
      { id: "cities", icon: "map", title: "How do yields compare by city?", blocks: [
        { p: "These are **gross** yields, which means rent before any costs, worked out from official average rents and prices. Your net figure will be lower." },
        { table: { head: ["City", "Average price", "Rent a month", "Gross yield"], rows: yields.map(([name, y, slug, s]) => [`[${name}](/top-uk-cities/${slug})`, gbp(s.price), gbp(s.rent), `${y.toFixed(1)}%`]), note: "Prices for October 2026 and rents for November 2026. Glasgow and Edinburgh are left out because Scottish rents are published for wider areas than prices." } },
        { p: "Averages mix every kind of home, so treat the table as a place to begin. A high yield can also come with more empty weeks, older buildings or slower price growth." },
      ] },
      { id: "true", icon: "coins", title: "How do you find the return on your own cash?", blocks: [
        { p: "If you borrow, divide the money left after interest by the cash you put in. In the example above you might spend £45,000 on the deposit, £10,100 on Stamp Duty and £2,500 on legal work and a survey, or £57,600 in total." },
        { p: "With £600 a year left after interest, the return on that cash is only about 1%. The same home shows 4.83% in the calculator. Look at both numbers before you decide, and remember that tax comes after them." },
      ] },
    ],
    faqs: [
      { q: "What is the difference between ROI and yield?", a: "Yield compares a year's rent with the price of the home. Return on investment is a wider term that can include borrowing, buying costs and any change in value. This calculator shows net yield." },
      { q: "Does the calculator include tax?", a: "No. Tax on rent depends on your other income, and it is due to change in April 2027. Our property investing guide explains the rates." },
      { q: "Is a 6% gross yield good?", a: "It can be, if costs are low and you borrow little. With a large mortgage at 6%, interest alone could use up most of the rent." },
      { q: "Should I count rising house prices?", a: "Work out whether the rent pays its way first. Price growth is never certain, and you only receive it when you sell." },
    ],
    checked: "City prices and rents come from the Office for National Statistics and HM Land Registry. Purchase tax uses the GOV.UK rates.",
    related: [["Property Investing Advisor", "Tax, licensing and landlord duties in full.", "/advisor/investing"], ["Buy-to-let basics", "Deposits and how lenders test the rent.", "/blog/property-investing/buy-to-let-basics"], ["Mortgage calculator", "Check the repayments on a home loan.", "/calculators/mortgage"]],
    read: { title: "Before you buy to let", lead: "Costs, rules and the market in more depth.", topics: ["property-investing", "property-laws-taxes", "renting"], news: ["rentals", "rates"] },
  },
  "uk-income-tax": {
    metaTitle: "UK Income Tax Calculator 2026 to 2027: Tax on Your Salary",
    metaDescription: "Estimate Income Tax on your salary for 2026 to 2027, then see take-home pay after National Insurance, how the bands work and what changes in Scotland.",
    h1: "UK income tax calculator", lead: "Enter your yearly pay before tax to see your Income Tax for 2026 to 2027. It uses the bands for England, Wales and Northern Ireland.",
    scene: "arches",
    sections: [
      { id: "bands", icon: "layers", title: "What are the tax bands this year?", blocks: [
        { p: "These rates run from 6 April 2026 to 5 April 2027." },
        { table: { head: ["Band", "Income", "Rate"], rows: [["Personal Allowance", "Up to £12,570", "0%"], ["Basic rate", "£12,571 to £50,270", "20%"], ["Higher rate", "£50,271 to £125,140", "40%"], ["Additional rate", "Over £125,140", "45%"]] } },
        { p: "Each rate applies only to the slice of income inside its band. A pay rise that takes you over £50,270 does not push your whole salary into the 40% rate, only the part above the line." },
      ] },
      { id: "takehome", icon: "wallet", title: "How much will you take home?", blocks: [
        { p: "The calculator shows Income Tax on its own. Most employees also pay National Insurance, at 8% between £12,570 and £50,270 and 2% above that. This table includes both." },
        { table: { head: ["Salary", "Income Tax", "National Insurance", "Left each month"], rows: [30000, 45000, 60000].map(payRow), note: "For an employee with the standard Personal Allowance and no pension contributions or student loan." } },
        { p: "Use the last column, not your salary, when you plan rent or a mortgage payment. Lenders quote multiples of gross pay, but you will be paying them from what is left." },
      ] },
      { id: "other", icon: "receipt", title: "What else comes out of your pay?", blocks: [
        { ul: ["**Workplace pension.** Your contribution lowers your take-home pay, but you get tax relief on it and your employer usually adds money.", "**Student loan.** On Plan 2 you repay 9% of earnings above £29,385. At £45,000 that is about £117 a month.", "**Salary sacrifice.** Schemes for a bike or an electric car reduce the pay your tax is based on."] },
        { p: "Your tax code tells your employer how much allowance to give you. If it changed recently, or you have started a second job, check it through your HMRC online account." },
      ] },
      { id: "hundred", icon: "alert", title: "What happens above £100,000?", blocks: [
        { p: "You lose £1 of Personal Allowance for every £2 you earn above £100,000, until it is gone at £125,140. Within that range each extra £100 costs £60 in Income Tax. Paying more into a pension is a common way to stay below the line, and worth discussing with an adviser." },
      ] },
      { id: "scotland", icon: "map", title: "How is Income Tax different in Scotland?", blocks: [
        { p: "People who live in Scotland pay Scottish rates on their wages, so the calculator will not match their bill. There are six bands." },
        { table: { head: ["Scottish band", "Income", "Rate"], rows: [["Starter", "£12,571 to £16,537", "19%"], ["Basic", "£16,538 to £29,526", "20%"], ["Intermediate", "£29,527 to £43,662", "21%"], ["Higher", "£43,663 to £75,000", "42%"], ["Advanced", "£75,001 to £125,140", "45%"], ["Top", "Over £125,140", "48%"]] } },
        { p: "On a £45,000 salary the tax is about £6,882, which is £396 more than in the rest of the UK. National Insurance is the same everywhere." },
      ] },
      { id: "home", icon: "home", title: "How much of your pay should go on a home?", blocks: [
      { photo: "renter" },
        { p: "There is no official limit. A useful test is to add rent or mortgage, council tax, energy and travel, then see if you could still save something in an ordinary month. Compare your pay with [typical salaries and rents by city](/top-uk-cities), then try a loan in the [mortgage calculator](/calculators/mortgage)." },
      ] },
    ],
    faqs: [
      { q: "How much tax do I pay on £45,000 a year?", a: "£6,486 in Income Tax in England, Wales and Northern Ireland for 2026 to 2027. National Insurance adds about £2,594 if you are an employee." },
      { q: "Does the calculator include National Insurance?", a: "No. It shows Income Tax only. The take-home table on this page adds National Insurance at three common salaries." },
      { q: "Is rental income taxed in the same way?", a: "For 2026 to 2027, rental profit is added to your other income and taxed at the normal rates. Separate rates for property income are due to start in April 2027 outside Scotland." },
      { q: "Do I pay tax on savings and dividends here?", a: "They have their own allowances and rates, so this calculator does not cover them. Enter salary or pension income only." },
      { q: "When does the next tax year start?", a: "On 6 April 2027. The bands on this page apply until 5 April 2027." },
    ],
    checked: "Bands, allowances, National Insurance and student loan thresholds come from GOV.UK.",
    related: [["Mortgage calculator", "Turn your take-home pay into a realistic loan.", "/calculators/mortgage"], ["Renting Advisor", "Up-front costs and your rights as a tenant.", "/advisor/renting"], ["London and Manchester compared", "What the same salary buys in two cities.", "/blog/cost-of-living/cost-of-living-london-vs-manchester"]],
    read: { title: "Make your salary go further", lead: "Living costs, rent and the price of moving.", topics: ["cost-of-living", "renting", "moving-house"], news: ["policy", "rates"] },
  },
};
