// Advisor guides. Rules checked against the linked official pages on 24 December 2026.
export const ADVISOR_UPDATED = "2026-12-24";
export const ADVISOR_UPDATED_LABEL = "24 December 2026";

const RRA = ["GOV.UK: Renters' Rights Act, overview for tenants", "https://www.gov.uk/guidance/renters-rights-act-overview-for-tenants"];
const SDLT = ["GOV.UK: Stamp Duty Land Tax residential rates", "https://www.gov.uk/stamp-duty-land-tax/residential-property-rates"];
const LBTT = ["Revenue Scotland: LBTT on residential property", "https://revenue.scot/taxes/land-buildings-transaction-tax/residential-property"];
const LTT = ["GOV.WALES: Land Transaction Tax rates and bands", "https://www.gov.wales/land-transaction-tax-rates-and-bands"];
const CGT = ["GOV.UK: Capital Gains Tax rates", "https://www.gov.uk/capital-gains-tax/rates"];
const PRT = ["mygov.scot: private residential tenancies", "https://www.mygov.scot/private-residential-tenancies"];
const DEP = ["GOV.UK: tenancy deposit protection", "https://www.gov.uk/tenancy-deposit-protection"];

export const advisorPages = {
  buying: {
    slug: "buying", title: "Home Buying Advisor", h1: ["Buying a home in the UK,", "step by step"],
    metaTitle: "Buying a House in the UK: Steps, Costs and Tax (2026)",
    description: "How to buy a home in the UK in 2026: the order of steps, what to budget for, current stamp duty, LBTT and LTT rates, and the mistakes that cost buyers money.",
    lead: "Save a deposit, get an agreement in principle, make an offer, then let a conveyancer and a surveyor check the home. In England, Wales and Northern Ireland nothing is binding until contracts are exchanged.",
    stats: [["No tax for first-time buyers up to", "£300,000", "England and Northern Ireland, if the home costs £500,000 or less"], ["Scotland", "£175,000", "first-time buyers, LBTT"], ["Wales", "£225,000", "all main homes, LTT"]],
    sections: [
      { id: "steps", title: "What are the steps to buy a home?", nav: "The steps", blocks: [
        { ol: [
          "**Work out your budget.** Add your savings, then test a monthly payment in the [mortgage calculator](/calculators/mortgage). Try a rate two points higher, so a future rise does not catch you out.",
          "**Get an agreement in principle.** A lender or broker says what it may lend. It is not a promise, but most agents ask for it before they take an offer seriously.",
          "**View homes and make an offer.** Compare sold prices on the same street, not asking prices. Ask for the home to be taken off the market once your offer is accepted.",
          "**Choose a conveyancer and apply for the mortgage.** The conveyancer runs local searches, checks the title and raises questions with the seller's side. See [how long conveyancing takes](/blog/home-buying/how-long-does-conveyancing-take).",
          "**Get your own survey.** The lender's valuation protects the lender. A Level 2 survey suits most homes in normal condition; choose Level 3 for an old, large or altered one. Our guide explains [which survey you need](/blog/home-buying/what-house-survey-do-i-need).",
          "**Exchange contracts.** You pay the deposit, agree the completion date, and both sides are now legally committed. Have buildings insurance ready from this day.",
          "**Complete.** Your conveyancer sends the money, you get the keys, and the tax return is filed.",
        ] },
        { tip: "In Scotland a solicitor makes the offer and the deal becomes binding when missives are concluded, which is often earlier. The seller also provides a Home Report with a survey and valuation." },
      ] },
      { id: "tax", title: "How much tax will you pay?", nav: "Tax by nation", blocks: [
        { p: "Each nation has its own tax and you pay the rate only on the part of the price inside each band." },
        { table: { head: ["Rate", "England and N. Ireland (SDLT)", "Scotland (LBTT)", "Wales (LTT)"], rows: [
          ["Nothing", "Up to £125,000", "Up to £145,000", "Up to £225,000"],
          ["First band", "2% to £250,000", "2% to £250,000", "6% to £400,000"],
          ["Second band", "5% to £925,000", "5% to £325,000", "7.5% to £750,000"],
          ["Third band", "10% to £1.5 million", "10% to £750,000", "10% to £1.5 million"],
          ["Top band", "12% above that", "12% above that", "12% above that"],
          ["First-time buyer", "Nothing to £300,000, then 5% to £500,000", "Nothing to £175,000", "No separate relief"],
          ["Additional home", "Add 5%", "Add 8%", "Separate higher rates"],
        ], note: "First-time buyer relief in England and Northern Ireland is lost completely if the home costs more than £500,000." } },
        { p: "Example: a first-time buyer paying £350,000 in England owes 5% on the £50,000 above £300,000, which is **£2,500**. Someone who has owned before owes £7,500 on the same home." },
      ] },
      { id: "budget", title: "What else should you budget for?", nav: "Other costs", blocks: [
        { ul: ["Conveyancer's fee, plus searches and Land Registry fees. Get at least three written quotes that list every extra.", "Your survey, and a mortgage arrangement or broker fee if there is one.", "Removals, buildings and contents insurance, and the first month's bills.", "For a leasehold flat: ground rent, service charge and money towards major works.", "A reserve for repairs. Do not put every pound into the deposit."] },
      ] },
      { id: "mistakes", title: "Which mistakes cost buyers most?", nav: "Mistakes to avoid", blocks: [
        { ul: ["Falling for the asking price. Sold prices from HM Land Registry show what people really paid.", "Skipping the survey to save money, then finding a roof or damp problem after moving in.", "Not reading the lease. Ask how many years are left before you offer, because a short lease is harder to mortgage and sell.", "Changing jobs or taking new credit between the mortgage offer and completion.", "Sending the deposit to bank details in an email. Criminals fake these messages, so confirm the account by phoning a number you already trust."] },
      ] },
    ],
    faqs: [
      { q: "How much deposit do I need to buy a house in the UK?", a: "Most lenders want at least 5% of the price. A larger deposit usually gets you a lower rate, with better deals at 10%, 15% and 25%." },
      { q: "Do first-time buyers pay stamp duty in 2026?", a: "In England and Northern Ireland you pay nothing up to £300,000 and 5% from £300,001 to £500,000. Above a £500,000 price you pay the normal rates. In Scotland the first £175,000 is tax free." },
      { q: "When is buying a home legally binding?", a: "When contracts are exchanged in England, Wales and Northern Ireland, and when missives are concluded in Scotland. Before that, either side can walk away." },
      { q: "Do I need a survey as well as the mortgage valuation?", a: "It is strongly advisable. The valuation is for the lender. Only your own survey is written to tell you about the condition of the home." },
    ],
    sources: [SDLT, LBTT, LTT, ["GOV.UK: buying or selling your home", "https://www.gov.uk/buy-sell-your-home"]],
    related: [["First-time buyer guide", "Deposits, schemes and lender rules in more detail.", "/blog/home-buying/first-time-buyer-guide-uk"], ["Stamp duty guide", "Worked examples for each nation.", "/blog/property-laws-taxes/stamp-duty-guide-2026"], ["Buying a house on your own", "Borrowing, costs and protection on one income.", "/blog/home-buying/buying-a-house-on-your-own"], ["Leasehold vs freehold", "What you own, what it costs and what to ask.", "/blog/property-laws-taxes/leasehold-vs-freehold"]],
  },
  selling: {
    slug: "selling", title: "Home Selling Advisor", h1: ["Selling your home,", "from valuation to moving day"],
    metaTitle: "Selling a House in the UK: Steps, EPC, Costs and Tax (2026)",
    description: "How to sell a home in the UK in 2026: setting the price, the EPC and paperwork you need, choosing an agent, handling offers, and when Capital Gains Tax applies.",
    lead: "Price it from recent sold prices, order the Energy Performance Certificate early, and choose a conveyancer before you find a buyer. Most sellers pay no tax on their main home.",
    stats: [["Tax on the home you live in", "Usually none", "Private Residence Relief covers most sellers"], ["Tax on a second home", "18% or 24%", "Capital Gains Tax, 2026 to 2027"], ["Tax-free gain", "£3,000", "each person, each tax year"]],
    sections: [
      { id: "price", title: "How do you set the right price?", nav: "Setting the price", blocks: [
        { p: "Look up what similar homes on your street sold for in the last six to twelve months on [HM Land Registry's price paid data](https://www.gov.uk/search-house-prices). Then ask three agents for a valuation, and ask each one which sales they based it on. The highest number is not the best agent. An overpriced home sits on the portals, and buyers start to wonder what is wrong with it." },
        { p: "The market matters too. The UK average was £273,000 in October 2026, up only 1.1% in a year, and prices in London fell. In a slow market, the first two weeks bring most of your viewings, so start at a price you can defend." },
      ] },
      { id: "paperwork", title: "What paperwork do you need?", nav: "Paperwork", blocks: [
        { ul: ["**Energy Performance Certificate (EPC).** You must order one before you market the home if there is no valid one. It lasts 10 years.", "**Property information forms.** You answer questions about boundaries, disputes, building work and what is included in the sale. Answer honestly: a wrong answer can lead to a claim later.", "**Certificates for past work**, such as building regulations approval, planning permission, window and boiler certificates.", "**Leasehold pack** if you are selling a flat. The managing agent charges for it and can take weeks, so order it early.", "**Home Report** in Scotland, which you must have ready before the home goes on the market."] },
      ] },
      { id: "agent", title: "How do you choose an estate agent?", nav: "Choosing an agent", blocks: [
        { ul: ["Compare the fee including VAT, and ask whether you pay only if the home sells.", "Read the tie-in period. A long one stops you from moving to another agent.", "Ask who will do the viewings, and how often you will get feedback.", "Check the agent belongs to a redress scheme, The Property Ombudsman or the Property Redress Scheme. It is a legal requirement."] },
        { tip: "The best offer is not always the highest. Ask each buyer whether they have an agreement in principle, whether they have a home to sell, and how soon they want to move." },
      ] },
      { id: "steps", title: "What happens after you accept an offer?", nav: "After the offer", blocks: [
        { ol: ["The agent sends a memorandum of sale to both conveyancers.", "The buyer's side orders searches and a survey, and sends questions. Quick answers are the best way to keep a sale alive.", "If the survey finds a problem, agree a repair or a price cut in writing.", "Contracts are exchanged and the date is fixed. In England and Wales either side can pull out until then.", "On completion day your conveyancer pays off your mortgage and the agent, then sends you the rest."] },
      ] },
      { id: "tax", title: "Will you pay tax when you sell?", nav: "Tax", blocks: [
        { p: "You do not usually pay tax on a home that has been your only or main home the whole time. You may have to pay if you let it out, used part of it only for business, or it is a second home." },
        { p: "Gains on a second home are taxed at **18%** within the basic-rate band and **24%** above it, after your £3,000 allowance. If tax is due on a UK home, you must report and pay it within **60 days** of completion." },
      ] },
    ],
    faqs: [
      { q: "Do I need an EPC to sell my house?", a: "Yes, in most cases. You must order an Energy Performance Certificate before you market the home, unless a valid one already exists. It is valid for 10 years." },
      { q: "Do I pay Capital Gains Tax when I sell my home?", a: "Usually not, if it was your only or main home for the whole time you owned it. Second homes and rental homes are taxed at 18% or 24% on the gain." },
      { q: "Can a buyer pull out after I accept an offer?", a: "Yes. In England and Wales either side can withdraw until contracts are exchanged. In Scotland it becomes binding when missives are concluded." },
      { q: "Should I use an online or a high street agent?", a: "Compare the total cost and when you pay it. Some online agents charge up front whether or not you sell, while most high street agents are paid only when the sale completes." },
    ],
    sources: [["GOV.UK: Energy Performance Certificates", "https://www.gov.uk/buy-sell-your-home/energy-performance-certificates"], ["GOV.UK: tax when you sell your home", "https://www.gov.uk/tax-sell-home"], CGT, ["GOV.UK: UK House Price Index, October 2026", "https://www.gov.uk/government/statistics/uk-house-price-index-for-october-2026"]],
    related: [["How to price your home", "A closer look at reading local sold prices.", "/blog/home-selling/how-to-price-your-home"], ["Moving house checklist", "What to do in the weeks before you move.", "/blog/moving-house/moving-house-checklist"]],
  },
  renting: {
    slug: "renting", title: "Renting Advisor", h1: ["Renting in the UK:", "your rights and your costs"],
    metaTitle: "Renting in the UK 2026: Tenant Rights, Deposits and Rent Rises",
    description: "Renting in the UK in 2026: what changed under the Renters' Rights Act, deposit limits, rent rises, pets, notice periods, and how the rules differ in Scotland.",
    lead: "In England, private tenancies have been rolling with no end date since 1 May 2026. You can leave with two months' notice, and a landlord needs a legal reason to ask you to go.",
    stats: [["Average UK private rent", "£1,415 a month", "November 2026, ONS"], ["Most rent in advance", "1 month", "England, after you sign"], ["Rent rises", "Once a year", "with 2 months' notice, England"]],
    sections: [
      { id: "changes", title: "What changed for tenants in England?", nav: "What changed in 2026", blocks: [
        { p: "The Renters' Rights Act applies to most private lets from 1 May 2026. Older assured shorthold tenancies became assured periodic tenancies automatically, so you do not need to sign a new agreement." },
        { ul: ["**No section 21.** A landlord can no longer evict you without a reason.", "**Notice.** You can leave by giving 2 months' notice in writing. Landlords usually have to give 4 months, though some reasons allow less.", "**Selling or moving in.** A landlord cannot use these reasons in the first 12 months.", "**Rent rises.** Once a year at most, not in the first 12 months, on Form 4A with 2 months' notice. You can challenge a rise above the market rent at a tribunal.", "**No bidding wars.** The advert must show a price, and the landlord cannot accept more.", "**Pets.** You can ask to keep one, and the landlord must consider it and should explain a refusal.", "**No blanket bans** on people with children or people who receive benefits."] },
        { p: "These rules do not cover council and housing association tenants or student halls in the same way." },
      ] },
      { id: "cost", title: "What will you pay up front?", nav: "Up-front costs", blocks: [
        { table: { head: ["Cost", "England", "Scotland"], rows: [["Deposit", "Up to 5 weeks' rent (6 weeks if the rent is £50,000 a year or more)", "Up to 2 months' rent"], ["Holding deposit", "Up to 1 week's rent", "Not allowed"], ["Rent in advance", "Up to 1 month, after signing", "Agreed in the tenancy"], ["Letting agent fees", "Banned, apart from a few listed charges", "Banned"]] } },
        { p: "In England and Wales the deposit must go into a government-approved scheme, and in England the landlord has 30 days to do it. Ask which scheme holds yours. If it was never protected, a court can order the landlord to pay you compensation." },
      ] },
      { id: "steps", title: "How do you rent safely?", nav: "Renting safely", blocks: [
        { ol: ["Set a limit that includes council tax, energy, water, broadband and travel, not only rent.", "See the home in person, or have someone you trust see it. Never pay for a home nobody has viewed.", "Check who the landlord is. In Scotland, look them up on the public register. In England, ask the council whether the home needs a licence.", "Read the agreement and keep a copy. Ask for the gas safety record, electrical report and EPC.", "On day one, take dated photos of every room and send them to the agent by email. This is what protects your deposit."] },
        { tip: "Report repairs in writing and keep the reply. If the landlord does nothing, contact the private renting team at your local council." },
      ] },
      { id: "nations", title: "Are the rules different in Scotland, Wales and Northern Ireland?", nav: "Other nations", blocks: [
        { ul: ["**Scotland:** private residential tenancies have no end date. You give 28 days' notice to leave, and the landlord must use one of the legal grounds.", "**Wales:** your agreement is called an occupation contract, and the landlord must give you a written statement of it.", "**Northern Ireland:** has its own tenancy law and deposit schemes. See [nidirect](https://www.nidirect.gov.uk/)."] },
      ] },
    ],
    faqs: [
      { q: "Can my landlord evict me without a reason in England?", a: "No. Section 21 ended on 1 May 2026. The landlord must give a legal reason, use the right form and give the right notice, which is usually 4 months." },
      { q: "How much notice do I give to leave a rented home?", a: "2 months in writing for an assured periodic tenancy in England, unless you and the landlord agree less. In Scotland it is 28 days." },
      { q: "How much deposit can a landlord ask for?", a: "In England up to 5 weeks' rent, or 6 weeks if the yearly rent is £50,000 or more. In Scotland up to 2 months' rent." },
      { q: "How often can my rent go up?", a: "Once a year in England, and not during the first 12 months. The landlord must use Form 4A and give at least 2 months' notice." },
    ],
    sources: [RRA, DEP, ["GOV.UK: private renting", "https://www.gov.uk/private-renting"], PRT, ["ONS: private rent and house prices, December 2026", "https://www.ons.gov.uk/economy/inflationandpriceindices/bulletins/privaterentandhousepricesuk/december2026"]],
    related: [["Tenant rights in England", "Section 21, repairs and rent rises in depth.", "/blog/renting/tenant-rights-england"], ["Compare city rents", "Official rents by number of bedrooms.", "/top-uk-cities"]],
  },
  investing: {
    slug: "investing", title: "Property Investing Advisor", h1: ["Buy-to-let in the UK:", "do the sums first"],
    metaTitle: "Buy-to-Let in the UK 2026: Yield, Tax and New Landlord Rules",
    description: "UK buy-to-let in 2026: how to work out yield, the 5% and 8% extra purchase tax, mortgage interest relief, higher property tax rates from April 2027 and licensing.",
    lead: "Judge a rental on what is left after tax, interest, repairs and empty weeks. Purchase tax is higher for an additional home, and tax on rent rises again in April 2027.",
    stats: [["Extra tax to buy, England", "+5%", "on the whole price, and 8% in Scotland"], ["Tax on rent from April 2027", "24 / 44 / 49%", "England, Wales and Northern Ireland"], ["Mortgage interest relief", "20%", "as a tax credit, not a deduction"]],
    sections: [
      { id: "yield", title: "How do you work out rental yield?", nav: "Yield", blocks: [
        { p: "**Gross yield** is a year's rent divided by the price. **Net yield** takes off your running costs first, and is the number to use. Example: a £200,000 home let at £1,000 a month brings in £12,000, a 6% gross yield. Take off £3,500 for insurance, agent, repairs and an empty month, and the net yield is 4.25%, before mortgage interest and tax." },
        { p: "Test your own numbers in the [property ROI calculator](/calculators/roi), and compare official prices and rents in our [city guides](/top-uk-cities)." },
      ] },
      { id: "tax", title: "What tax does a landlord pay?", nav: "Tax", blocks: [
        { table: { head: ["When", "Tax", "What to know"], rows: [["You buy", "SDLT, LBTT or LTT", "5% extra in England and Northern Ireland, 8% extra in Scotland, higher rates in Wales"], ["You let", "Income Tax on profit", "The first £1,000 of rent a year is tax free if you do not claim expenses"], ["You sell", "Capital Gains Tax", "18% or 24% after a £3,000 allowance, reported within 60 days"]] } },
        { p: "Individual landlords cannot deduct mortgage interest from rent. You get a tax reduction worth 20% of the interest, so a higher-rate taxpayer can owe tax even when there is little cash left." },
        { tip: "From 6 April 2027 rent in England, Wales and Northern Ireland will have its own tax rates: 24% basic, 44% higher and 49% additional. They follow the Budgets of 2025 and 2026 and depend on the Finance Bill becoming law. Use them if you are planning for the long term." },
      ] },
      { id: "rules", title: "Which rules must landlords follow?", nav: "Landlord rules", blocks: [
        { ul: ["**Tenancies in England are rolling.** You need a legal ground to end one, and you can raise the rent only once a year.", "**Licensing.** Large shared homes need a licence everywhere in England. Many councils also license smaller shared homes or ordinary lets in chosen areas. Our [city guides](/top-uk-cities) list schemes in Leeds, Nottingham, Bristol and more.", "**Safety.** A yearly gas check, an electrical report at least every five years, smoke alarms on every floor, and carbon monoxide alarms where needed.", "**Energy.** A rented home in England and Wales normally needs an EPC of E or better. The government has confirmed that rented homes must reach the equivalent of EPC C from 1 October 2030, so budget for upgrades. See the [official decision](https://www.gov.uk/government/consultations/improving-the-energy-performance-of-privately-rented-homes-2025-update).", "**Deposits** must be protected in an approved scheme.", "**Scotland** requires landlord registration before you let."] },
      ] },
      { id: "checks", title: "What should you check before you buy?", nav: "Before you buy", blocks: [
        { ol: ["Real rents for similar homes nearby, not the seller's estimate.", "Whether the street is in a licensing area, and what the licence costs.", "The lease, service charge and any ban on letting, if it is a flat.", "Your payment if the mortgage rate rises by two points.", "A reserve for repairs and at least one empty month a year.", "Advice from an accountant on owning it yourself or through a company. The best answer depends on your own tax position."] },
      ] },
    ],
    faqs: [
      { q: "How much extra stamp duty do you pay on a buy-to-let?", a: "In England and Northern Ireland, 5% on top of the normal rates. In Scotland the Additional Dwelling Supplement is 8% of the price. Wales has separate higher rates." },
      { q: "Can landlords deduct mortgage interest?", a: "Individual landlords cannot deduct it from rent. They get a basic-rate tax reduction worth 20% of the finance cost. Companies are treated differently." },
      { q: "What is changing for landlord tax in April 2027?", a: "Property income is due to be taxed at 24%, 44% and 49% in England, Wales and Northern Ireland, in place of 20%, 40% and 45%." },
      { q: "What is a good rental yield in the UK?", a: "There is no single right number. Compare net yield with your mortgage rate and with other places you could put the money, and allow for repairs and empty weeks." },
    ],
    sources: [SDLT, ["Revenue Scotland: Additional Dwelling Supplement", "https://revenue.scot/taxes/land-buildings-transaction-tax/additional-dwelling-supplement-ads"], ["GOV.UK: Budget 2026 document", "https://www.gov.uk/government/publications/budget-2026-document/budget-2026-html"], ["GOV.UK: tax relief for residential landlords", "https://www.gov.uk/guidance/changes-to-tax-relief-for-residential-landlords-how-its-worked-out-including-case-studies"], CGT, RRA],
    related: [["Buy-to-let basics", "Deposits, rental cover tests and first steps.", "/blog/property-investing/buy-to-let-basics"], ["UK property market outlook", "Prices, rates and what to watch.", "/blog/property-market/uk-property-market-outlook-2026"]],
  },
};

export const getAdvisorPage = (slug) => advisorPages[slug];
