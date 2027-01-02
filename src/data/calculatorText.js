// Guide text under each calculator. Rates checked 2 January 2027.
import { calculateMortgage, calculateUkIncomeTax } from "@/lib/utils";
import { purchaseTax } from "@/lib/propertyTax";
import { ukCities } from "./cities";

const gbp = (n) => `£${Math.round(n).toLocaleString("en-GB")}`;
const loan = (interestRate, termYears, loanAmount = 200000) => calculateMortgage({ loanAmount, interestRate, termYears });
const loanRow = (label, r) => [label, gbp(r.monthlyPayment), gbp(r.totalInterest)];
// A home at this price with a 10% deposit, 6% over 25 years, and income at four and a half times.
const homeRow = (price) => [gbp(price), gbp(price * 0.9), gbp(loan(6, 25, price * 0.9).monthlyPayment), gbp((price * 0.9) / 4.5)];
const employeeNi = (pay) => Math.max(0, Math.min(pay, 50270) - 12570) * 0.08 + Math.max(0, pay - 50270) * 0.02;
const payRow = (pay) => { const tax = calculateUkIncomeTax(pay).tax, ni = employeeNi(pay); return [gbp(pay), gbp(tax), gbp(ni), gbp((pay - tax - ni) / 12)]; };
const yields = ukCities.filter((c) => !c.scotland).map((c) => [c.name, (c.stats.rent * 1200) / c.stats.price, c.slug, c.stats]).sort((a, b) => b[1] - a[1]);

// The worked example on the ROI page. Every figure in its text comes from these.
const buy = { price: 180000, rent: 950, costs: 2700, loan: 135000, fees: 2500 };
const pct = (n, places = 1) => `${n < 0 ? "minus " : ""}${Math.abs(n * 100).toFixed(places)}%`;
const money = (n) => `${n < 0 ? "minus " : ""}${gbp(Math.abs(n))}`;
const roiNet = buy.rent * 12 - buy.costs;
const roiTax = purchaseTax(buy.price, "additional");
const roiCash = buy.price - buy.loan + roiTax + buy.fees;
const roiLeft = (rate) => roiNet - (buy.loan * rate) / 100;
const roiHigher = roiNet * 0.4 - buy.loan * 0.06 * 0.2;

export const CALCULATOR_TEXT = {
  mortgage: {
    metaTitle: "UK Mortgage Calculator: Monthly Payments",
    metaDescription: "Work out your monthly mortgage payment and total interest. See what a mortgage costs on homes from £150,000 to £500,000, and the income you would need.",
    h1: "Mortgage calculator", lead: "Enter the loan, the rate and the term to see your monthly payment and what the loan costs in total. It assumes a repayment mortgage.",
    scene: "townhouses",
    sections: [
      { id: "how", icon: "calculator", title: "How do you use the mortgage calculator?", blocks: [
        { ol: ["**Loan amount.** Enter the price of the home minus your deposit, not the full price.", "**Interest rate.** Use the rate a lender or broker has quoted. Average two and five-year fixed deals were just under 6% in early December 2026, so the box starts there.", "**Term.** Most people choose between 25 and 35 years. Try two or three lengths and watch both totals."] },
        { p: "The answer covers capital and interest only. Insurance, service charges and council tax come on top, so leave room for them." },
      ] },
      { id: "by-price", icon: "home", title: "How much is a mortgage on a £300,000 house?", blocks: [
        { p: `With a 10% deposit you would borrow £270,000. At 6% over 25 years that costs about **${gbp(loan(6, 25, 270000).monthlyPayment)} a month**. Find a price close to yours below.` },
        { table: { head: ["Home price", "Loan after 10% deposit", "Monthly payment", "Income a lender may want"], rows: [150000, 200000, 250000, 300000, 400000, 500000].map(homeRow), note: "Repayment mortgage at 6% over 25 years. Income is the loan divided by four and a half, and it can come from two people." } },
        { p: "Your own rate depends on the deposit, your credit record and the lender. Put the quote you have been given in the calculator to replace our 6%." },
      ] },
      { id: "interest-rate", icon: "percent", title: "How much difference does the rate make?", blocks: [
        { p: "More than most buyers expect. Here is a £200,000 loan over 25 years at three rates." },
        { table: { head: ["Rate", "Monthly payment", "Interest over the term"], rows: [loanRow("5%", loan(5, 25)), loanRow("6%", loan(6, 25)), loanRow("7%", loan(7, 25))] } },
        { p: `One extra point adds about ${gbp(loan(7, 25).monthlyPayment - loan(6, 25).monthlyPayment)} a month. Before you commit, test a rate two points above your quote. Your fixed deal will end one day, and the next one could cost more. The Bank of England raised Bank Rate to 4% in November 2026 and held it there in December.` },
        { h: "How is mortgage interest calculated?" },
        { p: `Take what you still owe, multiply it by the yearly rate and divide by 12. On £200,000 at 6%, the first month's interest is £1,000. The payment is ${gbp(loan(6, 25).monthlyPayment)}, so only ${gbp(loan(6, 25).monthlyPayment - 1000)} comes off the loan that month. The balance then falls a little faster each month, because the interest shrinks with it.` },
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
      { q: "How much is a mortgage on a £400,000 house?", a: `With a 10% deposit, about ${gbp(loan(6, 25, 360000).monthlyPayment)} a month at 6% over 25 years. With 25% down you would borrow £300,000 and pay about ${gbp(loan(6, 25, 300000).monthlyPayment)}, and a larger deposit may also bring a lower rate.` },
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
    metaTitle: "Property ROI Calculator UK: Work Out Your Return",
    metaDescription: "Calculate ROI on a UK investment property in three steps. See the formula, a worked example with a mortgage, the costs to count and yields in six cities.",
    h1: "Property ROI calculator", lead: "Enter the price, the rent and your yearly costs to see what a rental property returns, before mortgage interest and tax.",
    scene: "apartments",
    sections: [
      { id: "how", icon: "calculator", title: "How do you calculate ROI on an investment property?", blocks: [
        { p: "Take a year's rent, subtract your yearly costs, divide by the money you put in and multiply by 100. For a home bought without a loan, that is the price plus your buying costs. With a mortgage, take off the interest too and divide by your own cash." },
        { p: `Here is the sum for a two-bedroom terrace bought for ${gbp(buy.price)} and let for ${gbp(buy.rent)} a month, with a ${gbp(buy.loan)} interest-only mortgage at 6%.` },
        { table: { head: ["Step", "Sum", "Result"], rows: [
          ["Income after costs", `${gbp(buy.rent * 12)} rent, less ${gbp(buy.costs)} costs`, gbp(roiNet)],
          ["Cash left after interest", `${gbp(roiNet)}, less ${gbp(buy.loan * 0.06)} interest`, gbp(roiLeft(6))],
          ["Your own cash", `${gbp(buy.price - buy.loan)} deposit, ${gbp(roiTax)} Stamp Duty, ${gbp(buy.fees)} legal work and survey`, gbp(roiCash)],
          ["**ROI on your cash**", `${gbp(roiLeft(6))} divided by ${gbp(roiCash)}`, `**${pct(roiLeft(6) / roiCash)}**`]] } },
        { p: `The calculator above does the first step, then divides by the purchase price. For this home it shows ${pct(roiNet / buy.price, 2)}, which landlords call the net yield. Use its "Income after costs" figure to start the other steps.` },
      ] },
      { id: "measures", icon: "layers", title: "Should you use yield or ROI?", blocks: [
        { p: "Use both, for different jobs. The same terrace gives four different answers, so check which one an agent or a listing is quoting." },
        { table: { head: ["Measure", "What it tells you", "Our example"], rows: [
          ["Gross yield", "Rent against price, before any costs. Good for a first look", pct((buy.rent * 12) / buy.price)],
          ["Net yield", "Income after costs against price. Good for comparing two homes", pct(roiNet / buy.price)],
          ["ROI, bought with cash", "Income after costs against everything you spent", pct(roiNet / (buy.price + roiTax + buy.fees))],
          ["ROI, with the mortgage", "Cash left after interest against your own money", pct(roiLeft(6) / roiCash)]] } },
      ] },
      { id: "costs", icon: "receipt", title: "Which costs should you include?", blocks: [
        { photo: "apartments" },
        { p: "Put these yearly costs in the calculator." },
        { ul: ["Letting agent fees, with VAT.", "Landlord insurance.", "The yearly gas check, and a share of the five-yearly electrical report.", "Repairs and replacements, such as a boiler or carpet.", "Service charge and ground rent for a flat.", "A council licence, and £65 a year for England's landlord register.", "Lost rent while the home is empty."] },
        { p: `Costs you pay once, such as purchase tax, legal fees and a new kitchen, belong in the cash you put in. Purchase tax depends on where you buy: an extra home at ${gbp(buy.price)} costs ${gbp(roiTax)} in Stamp Duty in England and ${gbp(purchaseTax(buy.price, "additional", true))} in LBTT in Scotland.` },
        { tip: "Leave mortgage payments out of the running costs box. The yield then describes the home, and you can test your own borrowing as a separate step." },
      ] },
      { id: "mortgage", icon: "percent", title: "How does a mortgage change your ROI?", blocks: [
        { p: `Borrowing lifts your return when the home earns more than the loan costs. Our example earns ${pct(roiNet / (buy.price + roiTax + buy.fees))} if bought with cash, which is below all three mortgage rates here, so the loan pulls the return down. These rows change only the rate on the ${gbp(buy.loan)} loan.` },
        { table: { head: ["Mortgage rate", "Interest a year", "Cash left", "ROI on your cash"], rows: [5, 6, 7].map((r) => [`${r}%`, gbp(buy.loan * r / 100), money(roiLeft(r)), pct(roiLeft(r) / roiCash)]) } },
        { p: `At 6%, one empty month would cost ${gbp(buy.rent)} in rent and wipe out the year's ${gbp(roiLeft(6))}. At 7% you would be paying in from your own pocket. Test a higher rate before you make an offer.` },
      ] },
      { id: "cities", icon: "map", title: "What is a good return on a rental property?", blocks: [
        { p: "No single figure suits everyone. Landlord guides often quote a gross yield of 5% to 8%, but a good result for you depends on costs, borrowing and what the same money could earn elsewhere. Start with your net yield and compare it with the mortgage rate you have been offered." },
        { p: "For a local benchmark, these are **gross** yields worked out from official average rents and prices. Your net figure will be lower." },
        { table: { head: ["City", "Average price", "Rent a month", "Gross yield"], rows: yields.map(([name, y, slug, s]) => [`[${name}](/top-uk-cities/${slug})`, gbp(s.price), gbp(s.rent), `${y.toFixed(1)}%`]), note: "Prices for October 2026 and rents for November 2026. Glasgow and Edinburgh are left out because Scottish rents are published for wider areas than prices." } },
        { p: "Averages mix every kind of home. A high yield can also come with more empty weeks, older buildings or slower price growth, so check real rents on the street you have in mind." },
      ] },
      { id: "tax", icon: "coins", title: "What does tax do to the return?", blocks: [
        { p: `Individual landlords cannot deduct mortgage interest from rent. They get a tax reduction worth 20% of it instead. In our example, a higher-rate taxpayer in 2026 to 2027 is charged 40% of ${gbp(roiNet)} and gets back 20% of ${gbp(buy.loan * 0.06)}. The bill is ${gbp(roiHigher)}, on a home that left ${gbp(roiLeft(6))} in cash.` },
        { p: "Rates on rent are due to rise in April 2027 in England, Wales and Northern Ireland. Our [property investing guide](/advisor/investing#tax) has the new rates and the tax you pay when you sell." },
      ] },
    ],
    faqs: [
      { q: "What is the difference between ROI and rental yield?", a: "Yield compares a year's rent with the price of the home. ROI compares what you keep with the money you put in, so it can include buying costs and a mortgage. This calculator shows the net yield." },
      { q: "Is 7% a good rental yield?", a: "As a gross yield it is higher than the average in all six English cities on this page. Take off your running costs before you judge it, and ask why the price is low for the rent." },
      { q: "Do you pay 40% tax on rental income?", a: "Only if your total income puts the rental profit in the higher-rate band. For 2026 to 2027 the rates are 20%, 40% and 45% outside Scotland, which has its own bands. Tax is charged on profit, not on all the rent." },
      { q: "Should ROI include rising house prices?", a: `You can add a year's growth to your cash income, but show it separately. If our example home gained 2%, that would be ${gbp(buy.price * 0.02)} on paper and the ROI would read ${pct((roiLeft(6) + buy.price * 0.02) / roiCash)} instead of ${pct(roiLeft(6) / roiCash)}. Growth is never certain, and you only receive it when you sell.` },
      { q: "What is the 2% rule for property?", a: `It says a month's rent should be at least 2% of the price. A ${gbp(buy.price)} home would need to let for ${gbp(buy.price * 0.02)} a month. Average rents in our city table are well under 1% of the price, so the rule is little use in the UK.` },
      { q: "Can I work out property ROI in Excel?", a: "Yes. Put the price in B1, the monthly rent in B2 and yearly costs in B3. Then enter =(B2*12-B3)/B1 in B4 and format it as a percentage. That gives the net yield." },
    ],
    checked: "City prices and rents come from the Office for National Statistics and HM Land Registry. Purchase tax and tax on rent use GOV.UK and Revenue Scotland rates.",
    related: [["Property Investing Advisor", "Tax, licensing and landlord duties in full.", "/advisor/investing"], ["Buy-to-let basics", "Deposits and how lenders test the rent.", "/blog/property-investing/buy-to-let-basics"], ["Mortgage calculator", "Check the repayments on a home loan.", "/calculators/mortgage"]],
    read: { title: "Before you buy to let", lead: "Costs, rules and the market in more depth.", topics: ["property-investing", "property-laws-taxes", "renting"], news: ["rentals", "rates"] },
  },
  "uk-income-tax": {
    metaTitle: "Income Tax Calculator UK 2026/27: Take-Home Pay",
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
        { table: { head: ["Salary", "Income Tax", "National Insurance", "Left each month"], rows: [25000, 30000, 35000, 40000, 45000, 50000, 60000].map(payRow), note: "For an employee with the standard Personal Allowance and no pension contributions or student loan." } },
        { p: "Use the last column, not your salary, when you plan rent or a mortgage payment. Lenders quote multiples of gross pay, but you will be paying them from what is left." },
      ] },
      { id: "other", icon: "receipt", title: "What else comes out of your pay?", blocks: [
        { ul: ["**Workplace pension.** Your contribution lowers your take-home pay, but you get tax relief on it and your employer usually adds money.", "**Student loan.** On Plan 2 you repay 9% of earnings above £29,385. At £45,000 that is about £117 a month.", "**Salary sacrifice.** Schemes for a bike or an electric car reduce the pay your tax is based on."] },
        { h: "If you are self-employed" },
        { p: "You pay the same Income Tax on your profit, but National Insurance is lower: 6% between £12,570 and £50,270, then 2% above that. On a £45,000 profit that is £1,946, against £2,594 for an employee. Nobody takes it from your pay, so put money aside for the bill." },
        { h: "If your pay looks wrong" },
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
      { q: "Does the calculator include National Insurance?", a: "No. It shows Income Tax only. The take-home table on this page adds National Insurance at seven common salaries." },
      { q: "What salary gives £2,300 a month after tax?", a: "About £33,450 a year for an employee outside Scotland with the standard allowance, no pension contributions and no student loan." },
      { q: "Is rental income taxed in the same way?", a: "For 2026 to 2027, rental profit is added to your other income and taxed at the normal rates. Separate rates for property income are due to start in April 2027 outside Scotland." },
      { q: "Do I pay tax on savings and dividends here?", a: "They have their own allowances and rates, so this calculator does not cover them. Enter salary or pension income only." },
      { q: "When does the next tax year start?", a: "On 6 April 2027. The bands on this page apply until 5 April 2027." },
    ],
    checked: "Bands, allowances, National Insurance and student loan thresholds come from GOV.UK.",
    related: [["Mortgage calculator", "Turn your take-home pay into a realistic loan.", "/calculators/mortgage"], ["Renting Advisor", "Up-front costs and your rights as a tenant.", "/advisor/renting"], ["London and Manchester compared", "What the same salary buys in two cities.", "/blog/cost-of-living/cost-of-living-london-vs-manchester"]],
    read: { title: "Make your salary go further", lead: "Living costs, rent and the price of moving.", topics: ["cost-of-living", "renting", "moving-house"], news: ["policy", "rates"] },
  },
};
