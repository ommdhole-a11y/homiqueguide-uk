// For each blog category: an introduction, its own questions, and the pages on
// this site that belong to the same subject. It keeps guides, tools and city
// pages linked to each other by topic.
const L = {
  buying: ["Home Buying Advisor", "/advisor/buying"], selling: ["Home Selling Advisor", "/advisor/selling"], renting: ["Renting Advisor", "/advisor/renting"], investing: ["Property Investing Advisor", "/advisor/investing"],
  mortgage: ["Mortgage calculator", "/calculators/mortgage"], roi: ["Property ROI calculator", "/calculators/roi"], tax: ["Income tax calculator", "/calculators/uk-income-tax"], cities: ["Compare eight UK cities", "/top-uk-cities"],
  london: ["London house prices", "/top-uk-cities/london"], manchester: ["Manchester house prices", "/top-uk-cities/manchester"], edinburgh: ["Edinburgh house prices", "/top-uk-cities/edinburgh"], glasgow: ["Glasgow house prices", "/top-uk-cities/glasgow"],
  leeds: ["Leeds house prices", "/top-uk-cities/leeds"], newcastle: ["Newcastle house prices", "/top-uk-cities/newcastle"], nottingham: ["Nottingham house prices", "/top-uk-cities/nottingham"], bristol: ["Bristol house prices", "/top-uk-cities/bristol"],
};

export const TOPICS = {
  "home-buying": {
    h1: "Home buying guides", metaTitle: "Home Buying Guides for the UK",
    description: "Guides to buying a home in the UK: deposits, first-time buyer schemes, surveys, conveyancing times and buying on your own, in the order you need them.",
    intro: "From saving a deposit to collecting the keys: surveys, conveyancing, schemes and buying on your own.",
    links: [L.buying, L.mortgage, L.leeds, L.newcastle],
    faqs: [
      { q: "What should I read first if I have never bought a home?", a: "Start with the first-time buyer guide for deposits and schemes. The conveyancing timeline and the survey guide are more useful once you are ready to make an offer." },
      { q: "When should I find a conveyancer?", a: "Get quotes before you start viewing. You will need to name one as soon as an offer is accepted, and a rushed choice can cost you weeks." },
      { q: "Can I buy a home with someone who is not my partner?", a: "Yes. Friends and relatives often buy together. Agree in writing what each person pays and what happens if one of you wants to sell." },
    ],
  },
  "home-selling": {
    h1: "Home selling guides", metaTitle: "Home Selling Guides for the UK",
    description: "Guides to selling a home in the UK: set an asking price from sold prices, get the paperwork ready and keep the sale moving once you accept an offer.",
    intro: "Set a price that brings viewings, prepare the paperwork and keep the sale moving after an offer.",
    links: [L.selling, L.buying, L.cities],
    faqs: [
      { q: "When is the best time of year to sell?", a: "Spring is often busy, but a fair price matters more than the month. If homes like yours are selling nearby, you do not need to wait." },
      { q: "Should I renovate before I sell?", a: "Fix what would worry a surveyor, such as leaks and broken windows. A new kitchen rarely returns everything you spend on it just before a sale." },
      { q: "What if my home has been listed for weeks without an offer?", a: "Count the viewings. Few viewings point to the price or the photos. Many viewings without an offer point to something people see when they arrive." },
    ],
  },
  renting: {
    h1: "Renting guides", metaTitle: "Renting Guides for UK Tenants",
    description: "Guides for UK tenants: your rights, deposits, rent rises, what PW and PCM mean in an advert, and what to do when something goes wrong in a rented home.",
    intro: "Your rights as a tenant, what a landlord can charge, and what to do when something goes wrong.",
    links: [L.renting, L.tax, L.manchester, L.bristol],
    faqs: [
      { q: "Is my old fixed-term tenancy still valid in England?", a: "Most private assured shorthold tenancies became rolling assured periodic tenancies on 1 May 2026, without a new agreement. The rest of your terms usually carry on." },
      { q: "What do PW and PCM mean in rent?", a: "PW is per week and PCM is per calendar month. To turn a weekly rent into a monthly one, multiply by 52 and divide by 12. £250 a week is about £1,083 a month, not £1,000." },
      { q: "How much rent can I charge for my property?", a: "Usually what similar homes nearby are let for. In England you must advertise one price and cannot accept more than that, and you can raise the rent only once a year." },
      { q: "Can I rent out a room in my home tax free?", a: "Up to £7,500 a year from a furnished room in your own home is tax free under the Rent a Room Scheme, or £3,750 if you share the income. Tell your mortgage lender and insurer first." },
      { q: "Who can help me in a dispute with a landlord?", a: "Citizens Advice and Shelter offer free help. Your council's private renting team deals with unsafe homes and missing licences." },
      { q: "Can a landlord enter whenever they like?", a: "No. Except in an emergency they should give you notice, normally at least 24 hours in writing, and visit at a reasonable time." },
    ],
  },
  "property-investing": {
    h1: "Property investing guides", metaTitle: "Property Investing Guides for the UK",
    description: "Guides to UK buy-to-let: deposits, lender checks, landlord rules, and what a rental really earns once costs, empty weeks and tax have been paid.",
    intro: "What a rental really earns after costs and tax, and what lenders and councils expect from a landlord.",
    links: [L.investing, L.roi, L.nottingham, L.manchester],
    faqs: [
      { q: "How much deposit does a buy-to-let need?", a: "Commonly around 25% of the price, though it varies by lender. Most also check that the rent covers the mortgage interest with a margin to spare." },
      { q: "Can I let out a home I bought to live in?", a: "You need your lender's permission first, and the insurer's. You may also need a licence, and tax will be due on the profit." },
      { q: "Is buy-to-let passive income?", a: "Not really. Repairs, safety checks, records and tax returns take time, even when an agent deals with the tenants." },
    ],
  },
  "cost-of-living": {
    h1: "Cost of living guides", metaTitle: "Cost of Living Guides for UK Cities",
    description: "Compare the cost of living in UK cities: rent, council tax, bills, travel and pay side by side, and what a move would do to your monthly budget.",
    intro: "Rent, bills, travel and pay side by side, to show what a move would do to your monthly budget.",
    links: [L.cities, L.tax, L.london, L.manchester],
    faqs: [
      { q: "Which costs do people forget when they compare cities?", a: "Council tax and travel. A cheaper home can lose its advantage if the bill is higher or the commute is longer." },
      { q: "Should I compare salaries before or after tax?", a: "After tax. Rent is paid from take-home pay, and Scottish Income Tax bands differ from the rest of the UK." },
      { q: "How often do rent averages change?", a: "The Office for National Statistics updates its private rent figures every month, so check the date beside any number you use." },
    ],
  },
  "moving-house": {
    h1: "Moving house guides", metaTitle: "Moving House Guides and Checklists",
    description: "Moving house in the UK? Use our checklists and timings for the weeks before and after, from booking removals to meter readings and changing your address.",
    intro: "Lists and timings for the weeks around a move, whether you own or rent.",
    links: [L.buying, L.selling, L.renting],
    faqs: [
      { q: "How early should I book a removal company?", a: "Ask for quotes as soon as you have a likely date, and confirm once contracts are exchanged. Fridays and the end of the month fill up first." },
      { q: "Who do I need to tell when I move?", a: "Start with the council, your energy and water suppliers, your bank, employer, GP, DVLA and insurers. Redirecting your post catches the ones you miss." },
      { q: "Do I need to take meter readings?", a: "Yes, at both homes on the day, with a photo. It stops you paying for energy someone else used." },
    ],
  },
  "city-guides": {
    h1: "Guides to living in UK cities", metaTitle: "UK City Guides: Where to Live and What It Costs",
    description: "Guides to living in UK cities: neighbourhoods, rents, buying costs, transport and daily life, with official figures to check before you visit or move.",
    intro: "What it is like to live, rent and buy in a UK city, with figures to check before you visit.",
    links: [L.cities, L.edinburgh, L.glasgow, L.newcastle],
    faqs: [
      { q: "How are these different from the city pages?", a: "The city pages hold official prices, rents and local rules. The articles here describe neighbourhoods and daily life in more detail." },
      { q: "How can I get to know an area before I move?", a: "Visit on a weekday morning and again at night, travel to work from there once, and talk to someone who lives on the street." },
      { q: "Where can I check crime and flood risk?", a: "Police.uk shows recorded crime by street. Flood risk is on GOV.UK for England, and the other nations publish their own maps." },
    ],
  },
  mortgages: {
    h1: "Mortgage guides", metaTitle: "Mortgage Guides for the UK",
    description: "UK mortgage guides in plain English: how fixed, tracker and variable rates work, what moves your payment, and how to choose between the deals on offer.",
    intro: "How home loans work, what moves the rate, and how to choose between the deals on offer.",
    links: [L.mortgage, L.buying, L.tax],
    faqs: [
      { q: "What happens when my fixed rate ends?", a: "You usually move to the lender's standard variable rate, which is often higher. Start looking for a new deal about six months before." },
      { q: "Does a mortgage application affect my credit score?", a: "A full application leaves a mark that other lenders can see. An agreement in principle often uses a softer check, but ask first." },
      { q: "Is a broker better than going to my bank?", a: "A broker can compare several lenders, while a bank offers only its own deals. Ask a broker which lenders they cover and if they charge a fee." },
    ],
  },
  "property-laws-taxes": {
    h1: "Property law and tax guides", metaTitle: "Property Law and Tax Guides for the UK",
    description: "Guides to UK property law and tax: stamp duty, LBTT and LTT rates, leasehold and freehold, and how to own a home with someone else in each nation.",
    intro: "Purchase tax, leases and shared ownership of a home, explained for each UK nation.",
    links: [L.buying, L.investing, L.london, L.glasgow],
    faqs: [
      { q: "Who pays Stamp Duty, the buyer or the seller?", a: "The buyer. In England and Northern Ireland the return and the payment are due within 14 days of completion, and a conveyancer normally handles both." },
      { q: "Do these articles cover Scottish law?", a: "Yes where the subject differs. Scotland has its own purchase tax, its own buying process and hardly any long residential leases." },
      { q: "When do I need a solicitor and not just a guide?", a: "For anything you sign, and for any dispute about a boundary, a lease or who owns what share. Articles can help you ask better questions." },
    ],
  },
  "property-market": {
    h1: "Property market guides", metaTitle: "UK Property Market Guides",
    description: "Where UK house prices, rents and interest rates stand, what forecasters expect in 2027, and how to read the market figures without guessing.",
    intro: "Where prices, rents and interest rates stand, and how to read the figures without guessing.",
    links: [L.cities, L.mortgage, L.investing],
    faqs: [
      { q: "Why do house price reports give different numbers?", a: "They measure different things. Lenders use their own mortgage approvals, portals use asking prices, and the official index uses completed sales." },
      { q: "Which house price figure should I trust?", a: "The UK House Price Index is the broadest, because it includes cash purchases. It arrives later than the others and is revised as more sales are recorded." },
      { q: "Should I wait for prices to fall before I buy?", a: "Nobody can time it reliably. Ask if you can afford the payments, and if you expect to stay long enough to ride out a dip." },
    ],
  },
};

// News categories. Each list answers what readers of that subject ask next.
export const NEWS_FAQS = {
  hub: [
    { q: "What does HomiqueGuide UK News cover?", a: "UK property news on market and prices, rates and loans, policy and tax, renting, and development and infrastructure." },
    { q: "How is news different from your guides?", a: "News tells you what changed on a date. Guides explain the whole subject and are updated when a rule changes." },
    { q: "Where do the stories come from?", a: "From official announcements and published data. The source is named at the end of a story so you know who released the figures." },
    { q: "How soon does a rate change affect my mortgage?", a: "A tracker usually moves within weeks. A fixed rate stays the same until the deal ends, whatever the Bank of England does." },
  ],
  market: [
    { q: "Does a national average tell me what my home is worth?", a: "No. Local sales of similar homes are a far better guide. National figures only show the general direction." },
    { q: "Why can prices be flat while homes near me get dearer?", a: "An average combines rising and falling areas. Your street may be in demand even when the country as a whole is standing still." },
    { q: "Where can I see prices for my city?", a: "Our city guides list average prices by type of home for eight UK cities, with the month each figure refers to." },
  ],
  rates: [
    { q: "Will my monthly payment change after a Bank Rate decision?", a: "It will on a tracker, and probably on a standard variable rate. On a fixed deal nothing changes until it ends." },
    { q: "Should I fix my mortgage when rates are rising?", a: "A fix gives you certainty, not necessarily the lowest cost. Compare the fee, the length and the exit charge before deciding." },
    { q: "How can I test a higher rate?", a: "Use our mortgage calculator and add one or two points to your current rate to see the new payment." },
  ],
  policy: [
    { q: "When does a Budget announcement become law?", a: "Some changes start at once, but many need a Finance Act first. Check the start date in the story before you make plans." },
    { q: "Do tax changes apply across the whole UK?", a: "Not always. Scotland and Wales set their own property purchase taxes, and Scotland sets its own Income Tax bands for wages." },
    { q: "Where can I work out the tax on a purchase?", a: "The Home Buying Advisor has a calculator that compares Stamp Duty, LBTT and LTT on the same price." },
  ],
  rentals: [
    { q: "Does this change apply to my tenancy?", a: "Check two things: which nation you live in, and what kind of agreement you have. Lodgers and social tenants often have different rules." },
    { q: "Do I have to sign a new agreement after a law changes?", a: "Usually not. In England most private tenancies changed automatically on 1 May 2026." },
    { q: "What can I do if my landlord ignores the new rules?", a: "Put your concern in writing first. If that fails, contact your council or Citizens Advice, and keep copies of everything." },
  ],
  development: [
    { q: "Will a new transport link raise prices near me?", a: "It may, but projects are often delayed or changed. Pay for what exists today and treat the rest as a possible bonus." },
    { q: "How can I see what is planned near a home?", a: "Search the council's planning register by postcode. Your conveyancer's searches may not show every application nearby." },
    { q: "Can I object to a planning application?", a: "Yes, usually within 21 days of the notice. Comments about light, traffic or privacy carry weight, while the effect on house prices does not." },
  ],
};

// Which subjects follow on from each category.
export const NEXT = { "home-buying": ["mortgages", "property-laws-taxes"], "home-selling": ["moving-house", "property-market"], renting: ["cost-of-living", "moving-house"], "property-investing": ["property-market", "renting"], "cost-of-living": ["city-guides", "renting"], "moving-house": ["home-selling", "home-buying"], "city-guides": ["cost-of-living", "moving-house"], mortgages: ["home-buying", "property-market"], "property-laws-taxes": ["home-buying", "property-investing"], "property-market": ["mortgages", "home-selling"] };
export const NEWS_FOR = { renting: ["rentals", "policy"], "property-investing": ["rentals", "rates"], mortgages: ["rates", "market"], "property-laws-taxes": ["policy", "rentals"], "home-selling": ["market", "policy"], "property-market": ["market", "rates"] };
