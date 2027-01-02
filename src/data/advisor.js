// Advisor guides. Rules checked against the official pages on 2 January 2027.
export const ADVISOR_UPDATED = "2027-01-02";

export const advisorPages = {
  buying: {
    slug: "buying", title: "Home Buying Advisor", h1: ["How to buy a house in the UK,", "step by step"],
    metaTitle: "How to Buy a House in the UK: Steps and Costs",
    description: "The seven steps to buying a house in the UK in 2027, how long they take, what legal work, surveys and tax cost, and what changes if you buy in Scotland.",
    lead: "Save a deposit, get an agreement in principle, make an offer, then let a conveyancer and a surveyor check the home. In England, Wales and Northern Ireland nothing is binding until contracts are exchanged.",
    photo: { src: "/images/home/couple-with-keys.webp", width: 880, height: 881, alt: "A couple outside a red-brick terraced house, one of them holding up a door key" },
    stats: [["England and Northern Ireland", "No tax to £300,000", "first-time buyers, on homes up to £500,000", "key"], ["Scotland", "No tax to £175,000", "first-time buyers", "map"], ["Wales", "No tax to £225,000", "anyone buying a main home", "home"]],
    checked: "Tax rates come from GOV.UK, Revenue Scotland and the Welsh Government. Typical buying costs come from the HomeOwners Alliance.",
    // The text of each section is in src/app/advisor/buying/page.js.
    sections: [
      { id: "steps" },
      { id: "tax" },
      { id: "survey" },
      { id: "budget" },
      { id: "mistakes" },
    ],
    faqs: [
      { q: "How much deposit do I need to buy a house in the UK?", a: "Most lenders want at least 5% of the price. A larger deposit usually gets you a lower rate, with better deals at 10%, 15% and 25%." },
      { q: "What salary do I need to buy a house in the UK?", a: "Divide the loan by four and a half for a rough answer. A £250,000 home with a 10% deposit needs a £225,000 loan, so about £50,000 a year between the buyers. Lenders also look at debts, childcare and other bills." },
      { q: "Do first-time buyers pay stamp duty in 2027?", a: "In England and Northern Ireland you pay nothing up to £300,000 and 5% from £300,001 to £500,000. Above a £500,000 price you pay the normal rates. In Scotland the first £175,000 is tax free." },
      { q: "When is buying a home legally binding?", a: "When contracts are exchanged in England, Wales and Northern Ireland, and when missives are concluded in Scotland. Before that, either side can walk away." },
      { q: "Do I need a survey as well as the mortgage valuation?", a: "It is strongly advisable. The valuation is for the lender. Only your own survey is written to tell you about the condition of the home." },
      { q: "How long does it take to buy a home?", a: "About 5 months on average in England and Wales. A long chain of buyers and sellers can add to that, so avoid giving notice on a rented home until contracts are exchanged." },
      { q: "Do I pay more tax if I already own a home?", a: "Usually, if you will own more than one home afterwards. England and Northern Ireland add 5%, Scotland adds 8%, and Wales has separate higher rates. If you sell your old main home within 3 years in England you can usually claim the extra back." },
    ],
    related: [["First-time buyer guide", "Deposits, schemes and lender rules in more detail.", "/blog/home-buying/first-time-buyer-guide-uk"], ["Stamp duty guide", "Worked examples for each nation.", "/blog/property-laws-taxes/stamp-duty-guide-2026"], ["Mortgage calculator", "See the monthly payment before you offer.", "/calculators/mortgage"], ["City guides", "Prices, rents and areas in eight UK cities.", "/top-uk-cities"]],
  },
  selling: {
    slug: "selling", title: "Home Selling Advisor", h1: ["How to sell a house in the UK,", "from valuation to moving day"],
    metaTitle: "How to Sell a House in the UK: Steps and Costs",
    description: "How to sell a house in the UK: what it costs in 2027, which way to sell, the paperwork to find first, how to compare offers and when tax applies.",
    lead: "Price it from recent sold homes, order the energy certificate early, and choose a conveyancer before you find a buyer. Most sellers pay no tax on the home they live in.",
    scene: "agent",
    photo: { src: "/images/home/agent-and-homeowner.webp", width: 900, height: 754, alt: "Two people talking on the front path of a terraced house" },
    stats: [["Time to sell", "About 5 months", "average in England and Wales", "calendar"], ["Tax on your main home", "Usually none", "Private Residence Relief", "home"], ["Tax on a second home", "18% or 24%", "after a £3,000 allowance", "percent"]],
    sections: [
      { id: "price", icon: "pound", title: "How do you set the right price?", blocks: [
      { photo: "pastel" },
        { p: "Start with what buyers have paid, not with what sellers are asking. Look up homes like yours that sold on your street and the next few streets in the last six to twelve months, using HM Land Registry's price paid data. Adjust for size, condition, parking and outside space." },
        { p: "Then ask three agents to value the home. Ask each one which sales they used. An agent who can name three recent sales has done the work. One who simply gives the highest figure may be trying to win your signature." },
        { p: "The wider market gives you little help at the moment. The average UK home cost £273,000 in October 2026, only 1.1% more than a year before, and London prices fell. An ambitious price tends to sit there while better-priced homes sell around it." },
        { tip: "Decide your lowest acceptable price before the first viewing and keep it to yourself. It is much harder to think clearly with an offer on the table." },
      ] },
      { id: "paperwork", look: "wide", icon: "file", title: "What paperwork do you need?", blocks: [
        { p: "Missing documents are a common cause of slow sales, and most of them can be found before you go on the market. Tick each one as you find it." },
        { done: "ready", grid: true, tick: [
          ["energy", "Energy Performance Certificate (EPC)", "You must order one before marketing if there is no valid one. It lasts 10 years, and you can look up an old one for free."],
          ["file", "Property information forms", "These cover boundaries, disputes, building work and what stays in the home. Answer honestly, because a wrong answer can lead to a claim after the sale."],
          ["check", "Certificates for past work", "Look for planning permission, building regulations approval, and window and boiler certificates."],
          ["layers", "Leasehold pack", "If you are selling a flat, the managing agent supplies this for a fee and can take weeks."],
          ["ruler", "Home Report", "In Scotland this must be ready before the home is advertised."],
        ] },
      ] },
      { id: "agent", look: "wide", icon: "shop", title: "How do you choose an estate agent?", blocks: [
        { p: "Compare fees with VAT included. An agent charging 1.5% plus VAT really costs 1.8%. Then look past the fee, because the contract matters just as much." },
        { p: "On a £273,000 sale that fee comes to £4,914. Try your own figures to see what you would walk away with." },
        { tool: "sale" },
        { p: "Put these questions to all three agents before you sign." },
        { panels: [["file", "Check in the contract", ["How long you are tied in", "How much notice you must give", "If you pay only when the home sells", "If you would owe two fees after switching agent"]], ["people", "Ask in person", ["Who will show people round", "How often you will get feedback", "What they would change before the photos", "Which redress scheme they belong to, as the law requires"]]] },
      ] },
      { id: "costs", icon: "receipt", title: "How much does it cost to sell a house?", blocks: [
        { p: "Around £5,000 on an average home, before you pay for the move. The agent's fee is most of it. These figures are for a £273,000 sale." },
        { table: { head: ["Cost", "Typical amount", "When you pay"], rows: [
          ["Estate agent", "£3,877, at the 1.42% average with VAT", "Usually on completion"],
          ["Conveyancer", "About £929", "Mostly on completion"],
          ["Extra legal work for a flat", "£100 to £300 more", "With the conveyancer's bill"],
          ["Energy certificate (EPC)", "About £65, unless yours is still valid", "Before you go on the market"],
          ["Removals", "£330 to £1,600", "Around moving day"]], note: "Averages and ranges for 2026 from the HomeOwners Alliance, Reallymoving and Which?. Get your own quotes." } },
        { p: "Check your mortgage as well. Leaving a fixed deal early can bring a charge worth several thousand pounds, and your lender can give you the exact figure today." },
      ] },
      { id: "ways", icon: "scale", title: "Should you use an agent, an auction or sell privately?", blocks: [
        { places: [
          ["High street agent", "Shows people round, chases the chain and is normally paid only if the home sells. It suits most sellers."],
          ["Online agent", "Often a fixed fee of up to £999. Some charge it up front, so you pay even if nobody buys."],
          ["Auction", "Fast, and useful for a home that is hard to mortgage. Expect a fee of around 2.5%, and a lower price is possible."],
          ["Private sale", "No agent's fee, but you handle the photos, viewings and offers. You still need an EPC and a conveyancer."],
        ] },
      ] },
      { id: "offers", icon: "deal", title: "How do you compare offers?", blocks: [
        { photo: "keys" },
        { p: "The highest offer is only the best one if it reaches completion. A buyer with cash, or with a mortgage agreed in principle and nothing to sell, can be worth more to you than a slightly larger sum from someone at the bottom of a long chain." },
        { p: "Ask the agent to confirm three things about each buyer:" },
        { ul: ["**Proof of funds**, for the deposit and the rest of the price.", "**Their position in a chain**, and who depends on whom.", "**The date they hope to move**, and how firm it is."] },
        { p: "Agree in writing what is included, from curtains to garden sheds, so nobody argues about it later." },
      ] },
      { id: "steps", look: "dark", icon: "list", title: "What happens after you accept an offer?", blocks: [
        { guided: { look: "track", label: "Steps after an offer", bind: 4, free: "Either side can still pull out", bound: "Both sides are committed", steps: [
          ["file", "The sale is written up", "Your agent sends the agreed price and everyone's details to both conveyancers."],
          ["check", "The buyer's checks begin", "Their side orders searches and a survey, then sends questions. Quick answers are the best way to keep a sale alive."],
          ["ruler", "Problems are settled", "If the survey finds something, agree a repair or a lower price in writing. Get your own quote before you accept theirs."],
          ["deal", "Contracts are exchanged", "The completion date is fixed. In England and Wales either side can pull out until this point."],
          ["truck", "You complete and move", "Your conveyancer pays off the mortgage and the agent, then sends you what is left."],
        ] } },
        { cols: [[
        { p: "Selling in Scotland runs differently. Solicitors negotiate through letters called missives, and the sale is binding once those are concluded." },
        ], [
        { warn: "Before you send money or share bank details, phone your conveyancer on a number you already have. Criminals copy their emails at exactly this stage." },
        ]] },
      ] },
      { id: "tax", icon: "percent", title: "Will you pay tax when you sell?", blocks: [
        { p: "You do not usually pay Capital Gains Tax on a home that has been your only or main home for the whole time you owned it. Having a lodger, or using a room as an occasional office, does not normally change that." },
        { p: "You may owe tax if you let the home out, used part of it only for business, have grounds of 5,000 square metres or more, or are selling a second home." },
        { numbers: [["18%", "on gains that fall inside your basic-rate band"], ["24%", "on gains above it"], ["60 days", "to report and pay, counted from completion"]] },
        { p: "As an example, a higher-rate taxpayer who makes £60,000 on a second home takes off the £3,000 allowance and pays 24% of £57,000, which is **£13,680**." },
      ] },
    ],
    faqs: [
      { q: "Do I need an EPC to sell my house?", a: "Yes, in most cases. You must order an Energy Performance Certificate before you market the home, unless a valid one already exists. It is valid for 10 years." },
      { q: "Do I pay Capital Gains Tax when I sell my home?", a: "Usually not, if it was your only or main home for the whole time you owned it. Second homes and rental homes are taxed at 18% or 24% on the gain." },
      { q: "Can a buyer pull out after I accept an offer?", a: "Yes. In England and Wales either side can withdraw until contracts are exchanged. In Scotland it becomes binding when missives are concluded." },
      { q: "How long after selling a house are you responsible for problems?", a: "Buyers normally take the building as they find it. They can claim if you gave a false answer on the property forms, usually for up to six years, and for longer if something was hidden on purpose. Answer honestly and keep copies." },
      { q: "How long does it take to sell a house?", a: "About 5 months on average in England and Wales. A sale with no chain can be quicker, and a flat with a slow managing agent can take longer." },
      { q: "Can I sell my home before the mortgage is paid off?", a: "Yes. Your conveyancer repays the loan from the sale money on completion day. Ask your lender about early repayment charges, and whether you can move the deal to your next home." },
    ],
    checked: "Selling steps, energy certificates and tax rates come from GOV.UK. Average prices come from the UK House Price Index, and selling costs from the HomeOwners Alliance, Reallymoving and Which?.",
    related: [["How to price your home", "A closer look at reading local sold prices.", "/blog/home-selling/how-to-price-your-home"], ["Moving house checklist", "What to do in the eight weeks before you move.", "/blog/moving-house/moving-house-checklist"], ["How long conveyancing takes", "The legal stages between an offer and the keys.", "/blog/home-buying/how-long-does-conveyancing-take"], ["Home Buying Advisor", "For sellers who are buying their next home too.", "/advisor/buying"]],
  },
  renting: {
    slug: "renting", title: "Renting Advisor", h1: ["How to rent a house in the UK:", "costs, checks and your rights"],
    metaTitle: "How to Rent a House in the UK: Costs and Checks",
    description: "How to rent a house in the UK: the income and documents you need, what to pay up front, renting from abroad or with bad credit, and your rights.",
    lead: "You will normally need ID, proof of income, references and a deposit. In England, tenancies now roll with no end date, and you can leave with two months' notice.",
    scene: "renter",
    photo: { src: "/images/home/renter-with-laptop.webp", width: 900, height: 719, alt: "A woman using a laptop on a sofa in a bright flat" },
    stats: [["Average UK private rent", "£1,415 a month", "November 2026", "home"], ["Most rent in advance", "1 month", "England, after you sign", "wallet"], ["Rent rises", "Once a year", "England, with 2 months' notice", "trend"]],
    sections: [
      { id: "need", icon: "file", title: "What do you need to rent a house?", blocks: [
        { p: "An agent or landlord wants to know who you are, that you can pay and that you looked after your last home. Have these ready as files before you start viewing." },
        { ul: ["**Photo ID.** In England you must also prove your right to rent. Wales, Scotland and Northern Ireland have no such check.", "**Proof of income.** Recent payslips and bank statements, or tax returns if you work for yourself.", "**References**, from your employer and your last landlord.", "**Your addresses** for the last three years, for the credit check."] },
        { h: "How much do you need to earn?" },
        { p: "There is no legal figure. A common test is a yearly income of 30 times the monthly rent, added up across everyone who will share it. A guarantor is often asked for 36 times." },
        { table: { head: ["Monthly rent", "Your yearly income", "A guarantor's income"], rows: [["£800", "£24,000", "£28,800"], ["£1,000", "£30,000", "£36,000"], ["£1,415, the UK average", "£42,450", "£50,940"]] } },
        { h: "Moving from abroad?" },
        { p: "You can rent if your immigration status allows it. Show a share code from GOV.UK or your documents, and expect to be asked for a UK guarantor. Paying six months up front is no longer a way round this in England, because a landlord cannot ask for more than one month." },
        { h: "Bad credit?" },
        { p: "Tell the agent before you pay a holding deposit, since they will see it in the check anyway. A guarantor, steady bank statements and a good reference from your last landlord all help." },
      ] },
      { id: "cost", look: "wide", icon: "wallet", title: "What will you pay up front?", blocks: [
        { p: "You pay this before you get the keys. Set the rent you have in mind to see how much to save." },
        { tool: "rent" },
        { table: { head: ["Cost", "England", "Scotland"], rows: [["Deposit", "Up to 5 weeks' rent, or 6 weeks if the rent is £50,000 a year or more", "Up to 2 months' rent"], ["Holding deposit", "Up to 1 week's rent", "Not allowed"], ["Rent in advance", "Up to 1 month, after signing", "Agreed in the tenancy"], ["Letting agent fees", "Banned, apart from a few listed charges", "Banned"]] } },
        { p: "In England and Wales the deposit must go into a government-approved scheme, and the landlord has 30 days to do it. Ask which scheme holds yours. If it was never protected, a court can order the landlord to pay you compensation." },
      ] },
      { id: "steps", icon: "safe", title: "How do you rent safely?", blocks: [
      { photo: "brickTerraces" },
        { done: "done", tick: [
          ["wallet", "Set a full budget", "Include council tax, energy, water, broadband and travel. Rent is only part of the cost of living somewhere."],
          ["home", "See the home in person", "If you cannot go, send someone you trust. Never pay for a home nobody has viewed."],
          ["people", "Check who the landlord is", "Scotland has a public landlord register. England's register opened on 15 December 2026 and is being phased in by region during 2027."],
          ["energy", "Ask for the safety papers", "You should see the gas safety record, the electrical report and the EPC. Keep a copy of the agreement too."],
          ["file", "Photograph everything on day one", "Take dated photos of each room and email them to the agent. They are your best evidence if there is a dispute over the deposit."],
        ] },
      ] },
      { id: "changes", look: "wide", icon: "calendar", title: "What changed for tenants in England?", blocks: [
        { p: "The Renters' Rights Act has covered most private lets since 1 May 2026. Older assured shorthold tenancies became assured periodic tenancies automatically, so nobody had to sign a new agreement." },
        { h: "Can your landlord do this?" },
        { label: "Can your landlord do this?", ask: [
          ["safe", "Evict you without a reason", "No", "Section 21 has gone. A landlord needs a legal reason, and usually has to give you 4 months' notice, though some reasons allow less. You can leave with 2 months' written notice."],
          ["home", "Ask you to leave so they can sell", "Not at first", "A landlord cannot use selling or moving in as a reason during your first 12 months."],
          ["pound", "Take more than the advertised rent", "No", "The advert must show a price, and the landlord cannot accept more than that, even if you offer it."],
          ["pet", "Turn down your pet", "Only with care", "You can ask to keep one. The landlord must consider the request and should explain a refusal."],
          ["people", "Refuse families or people on benefits", "No", "A landlord cannot rule out everyone with children or everyone who receives benefits."],
        ] },
        { p: "Council and housing association tenants, lodgers and people in student halls are covered by different rules, so check which kind of agreement you have." },
      ] },
      { id: "increases", look: "dark", icon: "trend", title: "What can you do about a rent rise?", blocks: [
        { numbers: [["Once a year", "is as often as the rent can rise in England"], ["12 months", "must pass before the first rise"], ["2 months", "is the least notice, and it has to be on Form 4A"]] },
        { cols: [[
        { h: "Check the form first" },
        { p: "A text message or a word on the doorstep does not count as notice. Before you reply, compare the new figure with homes advertised nearby of the same size and condition." },
        ], [
        { h: "Then challenge it if it is too high" },
        { p: "If it is above the market rent, you can challenge it at a tribunal before the increase starts. It often helps to write to the landlord first with three similar adverts attached." },
        ]] },
      ] },
      { id: "repairs", icon: "check", title: "Who pays for repairs?", blocks: [
        { p: "The landlord must keep the home safe and free from health hazards. Day-to-day care is yours." },
        { panels: [["key", "The landlord", ["The structure of the building", "Heating and hot water", "Gas and electrics"]], ["home", "You", ["Looking after the home", "Changing light bulbs", "Repairing damage you cause"]]] },
        { tip: "Report every problem in writing with a photo, and keep the reply. If nothing happens, contact the private renting team at your local council, which can inspect the home and order the landlord to act." },
      ] },
      { id: "nations", look: "wide", icon: "map", title: "How do the rules differ outside England?", blocks: [
        { label: "Rules by nation", look: "top", tabs: [
          ["map", "Scotland", [{ h: "Tenancies with no end date" }, { p: "You have a private residential tenancy, and the landlord must use one of the legal grounds to end it. Councils are now reporting on local rents, which could lead to rent control areas." }, { facts: [["Notice you give", "28 days"], ["Deposit limit", "2 months' rent"], ["Letting agent fees", "Banned"]] }]],
          ["map", "Wales", [{ h: "An occupation contract" }, { p: "The landlord must give you a written statement of your contract, and a deposit goes into an approved scheme." }, { facts: [["Notice to you without a reason", "At least 6 months"], ["Notice of a rent rise", "2 months"], ["Deposit protected within", "30 days"]] }]],
          ["map", "Northern Ireland", [{ h: "Rent can rise once a year at most" }, { p: "The landlord must also give you a Tenancy Information Notice, which sets out the main terms in writing." }, { facts: [["Notice of a rent rise", "3 months, in writing"], ["Deposit protected within", "28 days"], ["Rent rises", "Once a year"]] }]],
        ] },
      ] },
    ],
    faqs: [
      { q: "Can my landlord evict me without a reason in England?", a: "No. Section 21 ended on 1 May 2026. The landlord must give a legal reason, use the right form and give the right notice, which is usually 4 months." },
      { q: "How much notice do I give to leave a rented home?", a: "2 months in writing for an assured periodic tenancy in England, unless you and the landlord agree less. In Scotland it is 28 days." },
      { q: "How much deposit can a landlord ask for?", a: "In England up to 5 weeks' rent, or 6 weeks if the yearly rent is £50,000 or more. In Scotland up to 2 months' rent." },
      { q: "How often can my rent go up?", a: "Once a year in England, and not during the first 12 months. The landlord must use Form 4A and give at least 2 months' notice." },
      { q: "How much do I need to earn to rent a house in the UK?", a: "Many agents look for a yearly income of 30 times the monthly rent, so £30,000 for a home at £1,000 a month. It is a custom, not a law, and couples and sharers can add their incomes together." },
      { q: "Can a foreigner rent a house in the UK?", a: "Yes, with the right immigration status. In England the landlord must check your right to rent, and must do so for every tenant, whatever their nationality." },
    ],
    checked: "Tenancy rules come from GOV.UK, the Scottish and Welsh governments and nidirect. Average rent comes from the Office for National Statistics.",
    related: [["Tenant rights in England", "Section 21, repairs and rent rises in depth.", "/blog/renting/tenant-rights-england"], ["Compare city rents", "Official rents and pay in eight cities.", "/top-uk-cities"], ["Income tax calculator", "Work out your pay after tax before you set a budget.", "/calculators/uk-income-tax"], ["Home Buying Advisor", "For renters who are starting to save for a deposit.", "/advisor/buying"]],
  },
  investing: {
    slug: "investing", title: "Property Investing Advisor", h1: ["Buy-to-let in the UK:", "tax, yield and the rules"],
    metaTitle: "Buy-to-Let Tax UK 2027: Rates and Relief",
    description: "Buy-to-let tax in 2027: rates on rent before and after April, mortgage interest relief, the costs you can deduct, extra purchase tax and the landlord rules.",
    lead: "Judge a rental on what is left after tax, interest, repairs and empty weeks. Purchase tax is higher for an extra home, and tax on rent is due to rise in April 2027.",
    scene: "review",
    photo: { src: "/images/home/property-review.webp", width: 900, height: 533, alt: "Two people reviewing a property listing on a laptop beside floor plans" },
    stats: [["Extra tax to buy", "5% or 8%", "England and N. Ireland, or Scotland", "percent"], ["Tax on rent from April 2027", "24 / 44 / 49%", "outside Scotland, if passed", "calendar"], ["Landlord register", "£65 a year", "per home, England", "file"]],
    sections: [
      { id: "yield", look: "wide", icon: "trend", title: "How do you work out rental yield?", blocks: [
        { p: "**Gross yield** is a year's rent divided by the price. **Net yield** takes off your running costs first, and it is the one to use when you compare homes." },
        { p: "The figures below start with a £200,000 home let at £1,000 a month. Change any of them to match a home you are looking at." },
        { tool: "yield" },
        { cols: [[
        { table: { head: ["Our example", "Amount"], rows: [["Rent for a year", "£12,000"], ["Gross yield", "6%"], ["Insurance, agent, repairs and an empty month", "£3,500"], ["Left after costs", "£8,500"], ["**Net yield**", "**4.25%**"]] } },
        ], [
        { h: "The same home with a loan" },
        { p: "Borrow £150,000 at 6% and the interest alone is £9,000 a year. A 6% yield sounds healthy, but this home would lose £500 before tax." },
        { p: "For a longer forecast, use the [property ROI calculator](/calculators/roi), then compare official prices and rents in our [city guides](/top-uk-cities)." },
        ]] },
      ] },
      { id: "tax", look: "wide", icon: "percent", title: "What tax does a landlord pay?", blocks: [
        { p: "There are three points at which you pay, and each has its own tax." },
        { label: "Tax at each stage", look: "top", tabs: [
          ["key", "When you buy", [{ h: "SDLT, LBTT or LTT" }, { p: "An extra home costs more to buy everywhere in the UK. Wales has separate higher rates." }, { facts: [["England and N. Ireland", "5% extra"], ["Scotland", "8% extra"], ["On our £200,000 example", "£11,500 in England"]] }, { p: "A person buying that home as their only one would pay £1,500." }]],
          ["wallet", "While you let", [{ h: "Income Tax on your profit" }, { p: "The first £1,000 of rent a year is tax free if you do not claim expenses." }, { p: "**Why a loss can still be taxed.** Individual landlords cannot deduct mortgage interest from rent. They get a tax reduction worth 20% instead. In our example, a higher-rate taxpayer is charged 40% of £8,500, which is £3,400, and gets £1,700 back. They owe £1,700 on a home that lost £500." }]],
          ["deal", "When you sell", [{ h: "Capital Gains Tax" }, { p: "You pay on the gain, after the yearly allowance. The rate depends on your income." }, { facts: [["Rates", "18% or 24%"], ["Yearly allowance", "£3,000"], ["Report and pay within", "60 days"]] }]],
        ] },
        { h: "How will the bill change in April 2027?" },
        { p: "These rows use the same £8,500 of income after costs, and assume all of it falls in one tax band." },
        { table: { head: ["Landlord", "2026 to 2027", "2027 to 2028, as planned"], rows: [["Basic rate, no mortgage", "£1,700", "£2,040"], ["Higher rate, no mortgage", "£3,400", "£3,740"], ["Higher rate, with the £150,000 loan", "£1,700", "£1,700"]] } },
        { p: "The last row does not move because relief on interest is due to rise to 24% as well. Landlords with little or no borrowing will feel the change most." },
        { h: "Which costs can you take off the rent?" },
        { split: [["Usually allowed", ["Letting agent and accountant fees", "Landlord insurance", "Repairs, such as mending a boiler", "Council tax and bills you pay while it is empty"]], ["Not allowed", ["Mortgage payments", "The price of the home and the tax to buy it", "Improvements, such as an extension", "Anything for your own use"], "", true]] },
        { warn: "From 6 April 2027 rent in England, Wales and Northern Ireland is due to have its own rates of 24%, 44% and 49%. They still depend on the Finance Bill becoming law, so use them for planning and check again in spring." },
      ] },
      { id: "rules", look: "dark", icon: "rules", title: "Which rules must landlords follow?", blocks: [
        { p: "Seven rules cover most lets. Your council can tell you about any local ones." },
        { label: "Landlord rules", look: "side", tabs: [
          ["calendar", "Rolling tenancies", [{ h: "Tenancies no longer end by themselves" }, { p: "In England you need a legal ground to end one, and you can raise the rent only once a year." }]],
          ["file", "Registration", [{ h: "Put yourself and each home on the register" }, { p: "England's landlord register opened on 15 December 2026. Deadlines run region by region until 14 November 2027, and the fine for not registering can reach £7,000." }]],
          ["rules", "Licensing", [{ h: "Ask the council before you let" }, { p: "Large shared homes need a licence everywhere in England. Many councils also license smaller shared homes, or ordinary lets in chosen areas." }]],
          ["safe", "Safety", [{ h: "Gas, electrics and smoke alarms" }, { p: "You need a yearly gas check, an electrical report at least every five years, and smoke alarms on every floor." }]],
          ["energy", "Energy", [{ h: "An E today, with C planned for 2030" }, { p: "A rented home in England and Wales normally needs an EPC of E or better. The standard is set to rise to the equivalent of C from 1 October 2030." }]],
          ["bank", "Deposits", [{ h: "Protect every deposit" }, { p: "You must protect each deposit in an approved scheme." }]],
          ["map", "Scotland", [{ h: "Register before you let" }, { p: "Scotland has its own landlord registration, which you must complete before you let." }]],
        ] },
      ] },
      { id: "running", icon: "wallet", title: "Which costs do new landlords miss?", blocks: [
        { photo: "newHomes" },
        { ul: ["Service charges and ground rent on a flat, which can rise every year.", "Council tax and bills while the home is empty.", "The licence fee, where the council runs a scheme.", "Energy upgrades to reach the 2030 standard.", "An accountant, and the time it takes to deal with repairs."] },
        { tip: "Keep at least one month's rent and the price of a new boiler in a separate account. One bad month should not force you to borrow." },
      ] },
      { id: "checks", icon: "check", title: "What should you check before you buy?", blocks: [
      { photo: "apartments" },
        { done: "checked", tick: [
          ["trend", "Real rents nearby", "Use similar homes, not the seller's estimate."],
          ["rules", "Council licensing", "Find out if the street is in a licensing area, and what the licence costs."],
          ["file", "The lease, if it is a flat", "Read the service charge and look for any ban on letting."],
          ["percent", "A higher mortgage rate", "Work out the payment if the rate rises by two points."],
          ["deal", "How you would sell", "Ask how easily it would sell, and what you would owe if you did."],
          ["people", "Who should own it", "You or a company? Ask an accountant, because the answer depends on your own tax position."],
        ] },
      ] },
    ],
    faqs: [
      { q: "How much extra stamp duty do you pay on a buy-to-let?", a: "In England and Northern Ireland, 5% on top of the normal rates. In Scotland the Additional Dwelling Supplement is 8% of the price. Wales has separate higher rates." },
      { q: "Can landlords deduct mortgage interest?", a: "Individual landlords cannot deduct it from rent. They get a basic-rate tax reduction worth 20% of the finance cost. Companies are treated differently." },
      { q: "What is changing for landlord tax in April 2027?", a: "Property income is due to be taxed at 24%, 44% and 49% in England, Wales and Northern Ireland, in place of 20%, 40% and 45%." },
      { q: "Do I have to register as a landlord in England?", a: "Yes. The register opened on 15 December 2026 and each region has its own deadline, the last being 14 November 2027. It normally costs £65 a year for each home." },
      { q: "Is buy-to-let still worth it in 2027?", a: "It can be, when the rent covers interest, costs and tax with something left over. With mortgage rates near 6%, many homes at average prices do not manage that on a 75% loan. Work out your own figures before you pay for a survey." },
    ],
    checked: "Tax and landlord duties come from GOV.UK. Registration dates and the fee come from the National Residential Landlords Association.",
    related: [["Buy-to-let basics", "Deposits, rental cover tests and first steps.", "/blog/property-investing/buy-to-let-basics"], ["Property ROI calculator", "Test the rent and the costs on a real home.", "/calculators/roi"], ["UK property market outlook", "Prices, rates and what to watch.", "/blog/property-market/uk-property-market-outlook-2026"], ["Tenant rights in England", "The same rules from the tenant's side.", "/blog/renting/tenant-rights-england"]],
  },
};

export const getAdvisorPage = (slug) => advisorPages[slug];
