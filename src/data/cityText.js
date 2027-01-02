// The text of each city page, written city by city so no two pages share it.
// k holds the city's official figures and a few helpers (see cityGuide.js).
// Rules on licensing, driving charges, tax and registration checked 2 January 2027.

const london = (k) => ({
  lead: "The UK's most expensive city is also where prices are falling fastest. For buyers, the borough and the lease now matter more than the headline average.",
  sections: [
    { id: "prices", icon: "trend", title: "What is happening to London house prices?", blocks: [
      { p: `The average London home sold for **${k.price}** in October 2026, down 3.8% in a year. In cash, that is £21,000 less than twelve months before. Even so, a typical home here still costs almost twice the UK average.` },
      { p: "One number cannot describe 32 boroughs and the City. Prices in Inner London fell 6.9% over the year, while Outer London slipped by only 0.6%. A buyer in Croydon and a buyer in Camden are in two different markets." },
      k.bars("Average sold price by type in London, October 2026. Provisional figures."),
    ] },
    { id: "history", icon: "trend", title: "How have London prices changed over ten years?", blocks: [
      { p: "Very little, compared with the rest of the country. The average rose 6% between October 2016 and October 2026, while the UK figure rose 38%. London peaked among these Octobers in 2022 and has lost £38,000 since. Our [house price forecast](/blog/property-market/uk-property-market-outlook-2026) looks at what may come next." },
      k.history("Average price in London each October. The latest figure is provisional."),
    ] },
    { id: "flats", icon: "layers", title: "Is now a good time to buy a London flat?", blocks: [
      { photo: "townhouses" },
      { p: "Flats have lost the most value, at 6.1% in a year. That gives buyers room to negotiate, particularly on homes that have been listed for months. It also means a cheap flat may be cheap for a reason, and the reason is usually in the lease." },
      { ul: ["Ask how many years are left. A short lease is harder to mortgage and costs money to extend.", "Read three years of service charge bills, and compare the trend as well as the total.", "Ask if major works are planned, and how much is in the reserve fund.", "In a taller block, ask for the fire safety paperwork your lender will want to see."] },
      { p: "Our guide to [leasehold and freehold](/blog/property-laws-taxes/leasehold-vs-freehold) explains what each of these documents should tell you." },
    ] },
    { id: "boroughs", icon: "pound", title: "Which London boroughs are cheapest?", blocks: [
      { p: "Barking and Dagenham has the lowest average, followed by Newham and Croydon. Here are the six cheapest boroughs, then the four most expensive." },
      k.boroughs("October 2026, provisional. Few homes sell each month in the central boroughs, so their yearly changes swing widely."),
    ] },
    { id: "tax", icon: "percent", title: "Why does £500,000 matter to first-time buyers here?", blocks: [
      { p: `First-time buyers in London paid ${k.ftb} on average, which puts many of them close to an expensive line. Relief on Stamp Duty applies only to homes priced at £500,000 or less. On that price you pay £10,000. On a home at £505,000 you pay **£15,250**, because the relief disappears completely.` },
      k.taxTable("Second homes are worked out on the overall London average. Buyers living abroad usually pay 2% more."),
      { tip: "If a home is listed just over £500,000, offering £500,000 saves you more in tax than the gap in price. Sellers' agents know this too, so it is a normal thing to ask." },
    ] },
    { id: "rent", icon: "key", title: "How much is rent in London?", blocks: [
      { p: `Rent averaged **${k.rent} a month** in November 2026. Kensington and Chelsea was the dearest area in Great Britain at £3,759. A year's rent at the London average takes up 57% of the typical full-time salary before tax, which is why so many people share.` },
      { p: "Work out rent, council tax and travel as one figure. Moving two zones further out often lowers the rent, but a daily commute can hand part of that saving straight back." },
    ] },
    { id: "driving", icon: "bus", title: "What does it cost to keep a car?", blocks: [
      { p: "The Ultra Low Emission Zone covers every London borough. An older car that misses the standard costs **£12.50** for each day you drive it. Driving into the centre during charging hours adds the Congestion Charge, which went up to **£18 a day** in January 2026." },
      { p: "Parking permits are set by each borough, and some new developments are car-free, so residents cannot get a permit at all. Ask before you exchange contracts, since the seller's permit does not pass to you." },
    ] },
    { id: "areas", icon: "map", title: "Which parts of London should you compare first?", blocks: [
      { p: "These four show how different the choices are. All have strong transport links, and none is in the most expensive central boroughs." },
      { places: k.areas },
    ] },
    { id: "local", icon: "rules", title: "Which rules change from borough to borough?", blocks: [
      { h: "Landlord licences" }, { p: "Many boroughs license ordinary rented homes as well as shared houses, and schemes start and end often. Check the exact address on the borough's own website. Every London landlord must also join England's new register, with a deadline of 14 October 2027." },
      { h: "Council tax" }, { p: "Each borough sets its own bill and the Greater London Authority adds a share. Two similar flats on opposite sides of a boundary road can have very different bills." },
    ] },
  ],
  faqs: [
    { q: "What is the average house price in London?", a: `${k.price} in October 2026, which is 3.8% lower than a year before. Flats averaged ${k.type.flat} and terraced houses ${k.type.terraced}.` },
    { q: "Can I buy a house in London for £300,000?", a: `A whole house is unlikely. No borough has an average below £356,000, and the average London flat costs ${k.type.flat}. At £300,000 you would be looking at smaller flats, mostly in outer boroughs.` },
    { q: "How much deposit does a first-time buyer need in London?", a: `A 10% deposit on the average first home of ${k.ftb} is £45,900. Some lenders accept 5%, but the loan is then larger and the interest rate is usually higher.` },
    { q: "What salary do you need to buy in London?", a: "With a 10% deposit, the average first home needs a loan of about £413,000. At four and a half times income, that is roughly £92,000 a year between the buyers." },
    { q: "Are London house prices falling everywhere?", a: "No. The fall is concentrated in Inner London and in flats. Outer London was almost flat over the year to October 2026." },
    { q: "Do I have to pay the ULEZ charge if I live in London?", a: "Yes, if your vehicle does not meet the emissions standard. There is no general discount for residents, so check your number plate with Transport for London before you move." },
  ],
});

const manchester = (k) => ({
  lead: "House prices have barely moved in a year, but rents are still climbing. That makes Manchester a city where tenants feel the pressure and buyers have a little time to think.",
  sections: [
    { id: "prices", icon: "home", title: "What does a home cost in Manchester?", blocks: [
      { p: `An average home in the city sold for **${k.price}** in October 2026. That is £2,000 more than a year earlier, a rise of 0.8%, and 8% below the average for the UK.` },
      { p: "The figure covers Manchester City Council's area and nothing else. Salford Quays, Old Trafford and much of the south side belong to other councils. An agent may describe a home as Manchester when its price trend, schools and council tax bill come from Salford, Trafford or Stockport." },
      k.bars("Average sold price by type within the city council boundary, October 2026. Provisional."),
    ] },
    { id: "history", icon: "trend", title: "Ten years of Manchester house prices", blocks: [
      { p: "Buyers in October 2016 paid £149,000 on average. Ten years later the figure is 69% higher, against 38% for the UK. Nearly all of that came before October 2023. Since then the average has risen by less than 2%." },
      k.history("Manchester City Council area, average price each October. 2026 is provisional."),
    ] },
    { id: "buy", icon: "calculator", title: "Can one salary buy a home here?", blocks: [
      { p: `Only just, and probably a flat. The typical full-time worker in the city earns ${k.pay}. A flat at the local average of ${k.type.flat}, bought with a 10% deposit, needs a loan of £175,500. At four and a half times income, that calls for a salary of £39,000.` },
      { p: "At a 6% interest rate over 25 years, close to the average fixed deal in December 2026, the repayments would be about **£1,131 a month**. Renting a one-bedroom home costs around £1,015, so buying is not automatically cheaper in the early years." },
      { p: "City centre blocks deserve extra care. Ask who manages the building, what the service charge has done over three years, and if a fire safety assessment is available for your lender." },
    ] },
    { id: "rent", icon: "key", title: "How fast are Manchester rents rising?", blocks: [
      { photo: "renter" },
      { p: `The average private rent reached **${k.rent} a month** in November 2026, up 4.7% in a year. That is £63 more each month, and about six times the pace of house prices.` },
      k.rentTable("Averages cover existing tenancies as well as new ones, so a home advertised today may cost more."),
      { p: "If you are renting, build one increase a year into your budget. That is the most a private landlord in England may ask for, and our [renting guide](/advisor/renting) explains how to challenge a figure that is above the market." },
    ] },
    { id: "tax", icon: "percent", title: "How much Stamp Duty would you pay?", blocks: [
      { p: "Most people buying a first home in the city pay none, because typical prices sit well below the £300,000 threshold. Movers and landlords do not get that help." },
      k.taxTable("The last row uses the city average and includes the 5% surcharge."),
    ] },
    { id: "travel", icon: "bus", title: "Do you need a car in Manchester?", blocks: [
      { p: "Often not. Metrolink has 99 stops across Greater Manchester, and buses and trams now run under one brand, the Bee Network. Being within a short walk of a tram stop widens your choice of suburb more than being close to the centre does." },
      { p: "Drivers are not charged for emissions. The government accepted a local plan without a Clean Air Zone in January 2025, which sets the city apart from Bristol and London." },
    ] },
    { id: "areas", icon: "map", title: "Four neighbourhoods to compare", blocks: [
      { p: "Two are suburbs with period houses, one is mostly flats and one is a more affordable terraced area with a direct train." },
      { places: k.areas },
    ] },
    { id: "local", icon: "rules", title: "What should landlords check first?", blocks: [
      { p: `Divide a year's average rent by the average price and the gross yield is **6.6%**. Costs, tax and mortgage interest all come out of that, so try the numbers in the [ROI calculator](/calculators/roi) before you view.` },
      { p: "The council runs selective licensing in chosen streets, not across the city. Its latest areas, approved in 2025, reached six wards. Search the exact address with the council's licence checker, then note the North West deadline for England's landlord register, 14 August 2027." },
      { p: `A full Band D council tax bill is ${k.bandD} for 2026 to 2027. Landlords pay it themselves whenever a home stands empty.` },
    ] },
  ],
  faqs: [
    { q: "What is the average rent in Manchester?", a: `${k.rent} a month in November 2026. A two-bedroom home averaged ${k.beds[1]} and a three-bedroom home ${k.beds[2]}.` },
    { q: "Are house prices dropping in Manchester?", a: "No, but they have almost stopped rising. The average was 0.8% higher in October 2026 than a year before." },
    { q: "Is it cheaper to rent or buy in Manchester?", a: "For an average flat with a 10% deposit and a 6% mortgage, monthly repayments are slightly higher than the rent on a one-bedroom home. Buying can still win over a longer period, because part of each payment reduces the loan." },
    { q: "Is Salford part of Manchester?", a: "No. Salford is a separate city with its own council, council tax and house price figures, although parts of it are a short walk from Manchester city centre." },
    { q: "Does Manchester have a Clean Air Zone charge?", a: "No. The government confirmed in January 2025 that drivers in Greater Manchester would not face one." },
    { q: "Do landlords need a licence in Manchester?", a: "In some streets, yes. Selective licensing covers chosen areas, and shared houses may need a separate licence. The council's website has an address checker." },
  ],
});

const leeds = (k) => ({
  lead: "Leeds combines steady growth with prices below the UK average. The council area is huge, though, so the street you choose says far more than the city figure.",
  sections: [
    { id: "prices", icon: "home", title: "How much are houses in Leeds?", blocks: [
      { p: `Homes sold for **${k.price}** on average in October 2026, 2.7% more than the year before. A detached house costs three times as much as a flat, which is one of the widest gaps of the cities we compare.` },
      k.bars("Average sold price by type across the Leeds council area, October 2026. Provisional."),
      { p: "The boundary takes in the city centre, inner suburbs, villages and market towns such as Otley and Wetherby. An average drawn from all of them fits none of them, so look up sold prices for the road itself." },
    ] },
    { id: "history", icon: "trend", title: "How far have Leeds prices risen since 2016?", blocks: [
      { p: "By half. The average went from £165,000 to £248,000 in ten years, with the sharpest jump between 2021 and 2022. Growth since then has been slow and fairly steady, which makes it easier to judge a fair price from recent sales." },
      k.history("Leeds council area, average price each October. The 2026 figure may be revised."),
    ] },
    { id: "backtoback", icon: "ruler", title: "Should you buy a back-to-back terrace?", blocks: [
      { p: "Leeds is known for back-to-backs: terraced houses that share a rear wall with the house behind, so they have windows on one side only. They are usually among the cheapest houses in an area and can make a good first home." },
      { ul: ["Ask your broker which lenders accept them before you pay for a survey.", "Check for damp and ventilation, since air cannot pass from front to back.", "Find out where the bins go and where you could store a bike.", "Look at how long similar homes took to sell, because you will be selling to the same small group of buyers."] },
    ] },
    { id: "afford", icon: "calculator", title: "What could you buy on a Leeds salary?", blocks: [
      { photo: "keys" },
      { p: `Median full-time pay in the city is ${k.pay}. A single buyer borrowing four and a half times that could reach about £176,000, enough for an average flat at ${k.type.flat} but short of an average terrace at ${k.type.terraced}.` },
      { p: "For a couple on two typical salaries, a semi-detached house comes into range. With a 10% deposit on the average first home, repayments at 6% over 25 years work out at around **£1,253 a month**. Check other rates in the [mortgage calculator](/calculators/mortgage)." },
    ] },
    { id: "rent", icon: "key", title: "What do tenants pay in Leeds?", blocks: [
      { p: `The average was **${k.rent} a month** in November 2026, a rise of 3.9%. Rent for a year equals 35% of the typical salary, the lowest share of the six English cities we cover.` },
      k.rentTable("Official averages for the Leeds council area, including long-running tenancies."),
      { p: "Around Headingley and Hyde Park, much of the market follows the university year. Other tenants should start looking early and ask for the real date a home will be empty." },
    ] },
    { id: "tax", icon: "percent", title: "Stamp Duty on a typical Leeds purchase", blocks: [
      { p: "A first home at the local average is tax free. Someone moving up the ladder pays £5,000, so it belongs in the budget beside the removal van." },
      k.taxTable("Landlords and second-home buyers pay 5% on the whole price as well as the normal rates."),
    ] },
    { id: "areas", icon: "map", title: "Where do you start looking?", blocks: [
      { places: k.areas },
      { warn: "Agents may mention the planned West Yorkshire tram. Construction is not expected before 2028, and plans can change, so do not pay extra today for a stop that has not been built." },
    ] },
    { id: "local", icon: "rules", title: "Selective licensing in six Leeds wards", blocks: [
      { p: "Private landlords need a licence in parts of Armley, Beeston and Holbeck, Burmantofts and Richmond Hill, Hunslet and Riverside, Gipton and Harehills, and Farnley and Wortley. It costs **£1,100** online or £1,225 on paper." },
      { p: "Tenants gain from this as well, because a licensed home must meet set conditions. If yours should have a licence and does not, tell the council. Landlords across Yorkshire must also register with the national service by 14 July 2027." },
      { p: `Council tax for a Band D home is ${k.bandD} in 2026 to 2027, the lowest of the English cities we list outside London.` },
    ] },
  ],
  faqs: [
    { q: "Is Leeds cheaper than Manchester?", a: "House prices are close: £248,000 in Leeds and £252,000 in Manchester. Rent shows a bigger difference, at £1,154 a month in Leeds against £1,393." },
    { q: "Are house prices going up in Leeds?", a: "Yes, slowly. The average rose 2.7% in the year to October 2026, which is faster than the UK as a whole at 1.1%." },
    { q: "Why is it harder to get a mortgage on a back-to-back house?", a: "Some lenders see a smaller resale market and concerns over light and ventilation. Others lend as normal, so a broker who knows Leeds can save you a wasted application." },
    { q: "Do first-time buyers pay Stamp Duty in Leeds?", a: `Not on a typical purchase. The average first home cost ${k.ftb}, and first-time buyers pay nothing up to £300,000.` },
    { q: "How much is a landlord licence in Leeds?", a: "The selective licence costs £1,100 online or £1,225 on paper, and it applies only in parts of six wards." },
    { q: "Is Leeds getting a tram?", a: "A West Yorkshire system linking Leeds and Bradford is planned. Work is not expected to start before 2028." },
  ],
});

const newcastle = (k) => ({
  lead: "Prices in Newcastle rose faster than in any other city we cover, from a low starting point. Here is what sits behind that jump and how to buy without overpaying.",
  sections: [
    { id: "prices", icon: "trend", title: "Why did Newcastle prices jump?", blocks: [
      { p: `The average home sold for **${k.price}** in October 2026, up 7.9% from £198,000 a year before. Across the UK the rise was 1.1%. The city is still 22% cheaper than the national average.` },
      { p: "Be careful with that growth rate. Far fewer homes change hands here than in London, so a few expensive sales can move the average. The statisticians themselves suggest looking at longer trends. Treat one strong year as a sign of demand, not as a forecast." },
      k.bars("Average sold price by type in the Newcastle council area, October 2026. Provisional."),
    ] },
    { id: "history", icon: "trend", title: "Newcastle house prices over the past decade", blocks: [
      { p: "The city has gained 37% in ten years, almost exactly the same as the UK. About a third of that increase arrived in the last two years. Anyone who tells you Newcastle always outpaces the country is describing the recent past only." },
      k.history("Newcastle council area, average price each October, 2026 provisional."),
    ] },
    { id: "flats", icon: "layers", title: "What is a Tyneside flat?", blocks: [
      { p: "Walk down many terraces in Heaton or Jesmond and you will see front doors in pairs. Each leads to one flat, upstairs or downstairs, in what looks like a single house. Owners usually hold the freehold of each other's home, an arrangement called crossover leases." },
      { p: "It works well when both owners cooperate. There is normally no managing agent and no service charge, but nobody is organising roof repairs either." },
      { ul: ["Use a conveyancer who has handled crossover leases before.", "Ask how the last roof or gutter repair was paid for.", "Listen for noise between floors on your second viewing.", "Insure the building jointly, or confirm that both policies match."] },
    ] },
    { id: "afford", icon: "calculator", title: "How affordable is Newcastle for local buyers?", blocks: [
      { photo: "review" },
      { p: `The average home costs 5.6 times the typical full-time salary of ${k.pay}, against 10.8 times in London. A flat at the average price of ${k.type.flat} needs a 10% deposit of £13,100, and repayments of about **£760 a month** at 6% over 25 years.` },
      { p: "That is less than the average rent on a one-bedroom home. If you expect to stay for several years and can gather the deposit, buying deserves a serious look." },
    ] },
    { id: "rent", icon: "key", title: "Rent in Newcastle by size of home", blocks: [
      { p: `Tenants paid **${k.rent} a month** on average in November 2026, 5.3% more than the year before. That is the fastest rise of the English cities we track outside London.` },
      k.rentTable("Figures cover the city council area. Gateshead and North Tyneside have their own averages."),
      { p: "Looking over the river can help. Gateshead town centre is a few minutes from Newcastle by Metro, and its council sets its own tax and licensing rules." },
    ] },
    { id: "tax", icon: "percent", title: "What will you pay in Stamp Duty?", blocks: [
      k.taxTable("Worked out at the average price paid by each group in Newcastle."),
      { p: "Someone buying a first home would have to spend more than £300,000 before any tax was due, which is well above the cost of an average semi here." },
    ] },
    { id: "travel", icon: "bus", title: "Getting around by Metro and by car", blocks: [
      { p: "The Tyne and Wear Metro has 60 stations and links the city with the coast, the airport, Gateshead and Sunderland. A new fleet took over the regular service in 2026." },
      { p: "Newcastle and Gateshead share a Clean Air Zone, but private cars are not charged. Older vans and taxis pay £12.50 a day. That matters if you run a business from a van and plan to live near the centre." },
    ] },
    { id: "areas", icon: "map", title: "Areas worth a first visit", blocks: [{ places: k.areas }] },
    { id: "local", icon: "rules", title: "Licensing and council tax", blocks: [
      { p: "The council licenses private landlords in selected areas, including Byker and High Cross. Boundaries change, so look at the council's map before you let a home or sign for one. The North East deadline for the national landlord register is 14 September 2027." },
      { p: `A Band D home is charged ${k.bandD} for 2026 to 2027, which is higher than in Manchester or Leeds. On a monthly budget that is roughly £212 before any discount.` },
    ] },
  ],
  faqs: [
    { q: "Is Newcastle a cheap place to buy a house?", a: `Compared with the UK, yes. The average price of ${k.price} is 22% lower, and a terraced house averages ${k.type.terraced}.` },
    { q: "Is Newcastle a good place to live?", a: `It suits people who want a compact city with a metro, the coast close by and homes that local pay can stretch to. The average home costs 5.6 times a typical salary of ${k.pay}. Visit on a weekday and a weekend night, since student areas change character.` },
    { q: "Are Tyneside flats hard to sell or mortgage?", a: "Not usually. Lenders who work in the region know the arrangement well. Problems tend to come from missing paperwork, which is why an experienced conveyancer matters." },
    { q: "How much is a two-bedroom flat to rent in Newcastle?", a: `Two-bedroom homes of all kinds averaged ${k.beds[1]} a month in November 2026.` },
    { q: "Do private cars pay to enter Newcastle's Clean Air Zone?", a: "No. Private cars are not charged. Older vans and taxis pay £12.50 a day, and older lorries, buses and coaches pay £50." },
    { q: "Is Gateshead cheaper than Newcastle?", a: "It is a separate council with its own price and rent figures, so compare sold prices for the two streets you like instead of relying on a city average." },
  ],
});

const nottingham = (k) => ({
  lead: "Nottingham has the lowest average price of the eight cities we compare. The bill that surprises new owners is council tax, and the rule that catches landlords is licensing.",
  sections: [
    { id: "prices", icon: "home", title: "How cheap is Nottingham?", blocks: [
      { p: `An average home cost **${k.price}** in October 2026. That is 29% below the UK figure, and £1,000 lower than a year before, so buyers are not being rushed by rising prices.` },
      k.bars("Average sold price by type inside the Nottingham City Council boundary, October 2026. Provisional."),
      { p: "The boundary is unusually tight. West Bridgford, Beeston, Arnold and Carlton feel like part of the city but sit under neighbouring councils. Homes there are missing from these figures, and some of those suburbs cost a good deal more." },
    ] },
    { id: "history", icon: "trend", title: "Have Nottingham prices stopped rising?", blocks: [
      { p: "For now, yes. They climbed quickly until October 2022 and have hardly moved since, so the average today is the same to within £1,000 or so. Over the full ten years the gain is 57%. A flat market gives you time to view twice and check the paperwork." },
      k.history("Nottingham City Council area, average price each October. 2026 is a provisional figure."),
    ] },
    { id: "counciltax", icon: "receipt", title: "Why is council tax so high?", blocks: [
      { p: `A full Band D bill is **${k.bandD}** for 2026 to 2027, the highest of the English cities outside London on this site. It is £472 a year more than in Leeds.` },
      { p: "Most inner-city terraces and flats fall into lower bands, so your own bill may be much smaller. Before you compare two homes at a similar price, look up the band of each. A single adult gets 25% off, and a household of full-time students usually pays nothing." },
      { tip: "If you are deciding between the city and a suburb just over the line, compare the full yearly cost: mortgage or rent, council tax and travel together." },
    ] },
    { id: "afford", icon: "calculator", title: "Can you buy alone on a local wage?", blocks: [
      { p: `Local pay is lower too. The typical full-time worker earns ${k.pay}, so the average home is six times salary. A flat is realistic for one buyer: at ${k.type.flat} with 10% down, the loan is £112,500, less than four times that wage.` },
      { p: `A terrace at ${k.type.terraced} needs about £34,200 of income on the same basis. Repayments on the flat would be around £725 a month at 6% over 25 years.` },
    ] },
    { id: "rent", icon: "key", title: "Renting in Nottingham", blocks: [
      { photo: "renter" },
      { p: `Average rent was **${k.rent} a month** in November 2026. It rose by 1.7%, the smallest increase of the five English cities outside London that we track.` },
      k.rentTable("All private lets in the city, new and existing."),
      { p: "Two universities shape demand in Lenton, Dunkirk and the Arboretum, where many houses are let by the room. Families and professionals tend to find more choice north of the centre and out to the west." },
    ] },
    { id: "licence", icon: "safe", title: "Does your landlord need a licence?", blocks: [
      { p: "Probably. The council's selective licensing scheme runs from 1 December 2023 to **30 November 2028** and was expected to cover more than 30,000 homes. It applies to ordinary lets, not only shared houses." },
      { split: [["If you rent", ["Ask for the licence number before you pay a deposit", "Check the address on the council's public register", "Report a home that should have a licence and does not"]], ["If you let", ["Apply before the tenancy starts", "Budget for the fee and any repairs it requires", "Expect a penalty of up to £30,000 for letting without one", "Join the national register by 14 May 2027, the East Midlands deadline"]]] },
    ] },
    { id: "tax", icon: "percent", title: "Stamp Duty at Nottingham prices", blocks: [
      { p: "This is one place where low prices help everyone. The average home mover pays just over £2,000." },
      k.taxTable("The surcharge makes up most of the bill for a second home or buy-to-let."),
    ] },
    { id: "areas", icon: "map", title: "Areas and the tram", blocks: [
      { p: "Nottingham is one of the few English cities with a modern tram. One line runs between Hucknall and Toton Lane, the other between Phoenix Park and Clifton South, and both pass through the centre. Living near a stop can remove the need for a second car." },
      { places: k.areas },
    ] },
  ],
  faqs: [
    { q: "Is Nottingham a cheap city to live in?", a: `For housing, yes. It has the lowest average price (${k.price}) and the lowest rent (${k.rent} a month) of our eight cities. Council tax is higher than in most of them.` },
    { q: "Is West Bridgford in Nottingham?", a: "Not officially. It belongs to Rushcliffe Borough Council, so its house prices, council tax and licensing rules are separate from the city's." },
    { q: "Do all landlords in Nottingham need a licence?", a: "Most do, but not all. The scheme covers a large part of the city until November 2028. Use the council's address checker to confirm." },
    { q: "How much Stamp Duty will I pay in Nottingham?", a: `Nothing on a typical first home at ${k.ftb}. A home mover paying ${k.mover} owes £2,080.` },
    { q: "Are house prices falling in Nottingham?", a: "They were 0.9% lower in October 2026 than a year earlier, which is close to flat. Detached houses and flats can move differently, so check sold prices for the type you want." },
  ],
});

const glasgow = (k) => ({
  lead: "Glasgow is the most affordable city we cover when prices are set against local pay. You will buy under Scottish law, where the order of events is different.",
  sections: [
    { id: "prices", icon: "home", title: "Why is Glasgow good value?", blocks: [
      { p: `The average home sold for **${k.price}** in October 2026. Full-time workers in the city earn ${k.pay} at the midpoint, so a home costs five times local pay. The same sum gives 10.8 in London and 7 in Edinburgh.` },
      k.bars("Average sold price by type in Glasgow City, October 2026. Provisional."),
      { p: "Flats dominate. Tenements in particular set the tone of most inner neighbourhoods, which is why the average for all homes sits so close to the price of a flat." },
    ] },
    { id: "history", icon: "trend", title: "Glasgow house prices: a ten-year view", blocks: [
      { p: "Glasgow has grown faster than any other city we compare, up 72% since October 2016. The average has been higher every October than the one before. It started from only £116,000, though, so the rise in pounds is smaller than in Edinburgh." },
      k.history("Glasgow City, average price each October. The last figure is provisional."),
    ] },
    { id: "process", icon: "list", title: "How does buying work in Scotland?", blocks: [
      { photo: "team" },
      { steps: [["Read the Home Report", "The seller provides it up front. It contains a survey, a valuation, an energy report and a questionnaire about the home."], ["Ask a solicitor to note your interest", "This tells the selling agent you may make an offer, so you should hear about a closing date."], ["Make the offer through your solicitor", "Many homes are marketed at \"offers over\" a figure. Sealed bids are common when several people want the same flat."], ["Conclude missives", "The solicitors exchange formal letters. Once they agree every point, both sides are committed."]] },
      { p: "Your lender works from the valuation in the Home Report. Suppose a flat is valued at £178,000 and you offer £190,000. The extra **£12,000** cannot go on the mortgage, so it has to come from savings on top of your deposit." },
    ] },
    { id: "tenement", icon: "layers", title: "What should you ask about a tenement?", blocks: [
      { p: "Scotland has no long leases of the English kind, so you will own the flat outright. You also share responsibility for the building with your neighbours." },
      { ul: ["Who is the factor, and what do they charge each quarter?", "When was the roof last repaired, and is more work planned?", "Do any owners owe money for shared repairs?", "Are there damp or timber notes in the Home Report marked as urgent?"] },
      { tip: "Go up to the top landing when you view. Stains on the ceiling there can tell you more about the roof than the photographs will." },
    ] },
    { id: "tax", icon: "percent", title: "How much LBTT is due?", blocks: [
      { p: "Scotland charges Land and Buildings Transaction Tax. It starts at £145,000, or £175,000 if this is your first home. A typical first purchase in Glasgow sits just above that line, so the bill is tiny." },
      k.taxTable("The Additional Dwelling Supplement of 8% applies to second homes and buy-to-lets, and is included in the last row."),
    ] },
    { id: "rent", icon: "key", title: "What is rent like in Greater Glasgow?", blocks: [
      { p: `The official figure is **${k.rent} a month** for November 2026, almost the same as a year earlier. It covers Greater Glasgow, not the city alone, and it is based mainly on advertised rents. Comparing it directly with an English city would be misleading.` },
      k.rentTable("Greater Glasgow, mostly new lets."),
      { p: "Private tenancies have no end date. You can leave with 28 days' notice, and the landlord must have one of the legal grounds to ask you to go. Check the landlord's registration number, which has to appear in the advert." },
    ] },
    { id: "travel", icon: "bus", title: "Trains, the Subway and the emission zone", blocks: [
      { p: "The Subway is a loop of 15 stations joining the centre, the West End and the south side, and a full circuit takes 24 minutes. Suburban trains reach much further, so many people outside the loop never need to drive to work." },
      { p: "Cars that miss the standard are banned from the city centre Low Emission Zone. You cannot pay a daily fee to enter. Instead there is a penalty that starts at £60. Petrol cars generally need to be Euro 4 and diesels Euro 6." },
    ] },
    { id: "areas", icon: "map", title: "Neighbourhoods to start with", blocks: [{ places: k.areas }] },
  ],
  faqs: [
    { q: "How much is a flat in Glasgow?", a: `The average flat sold for ${k.type.flat} in October 2026. With a 10% deposit of £16,600, repayments are about £963 a month at 6% over 25 years.` },
    { q: "Is Glasgow a good place to buy property?", a: "Prices are low against local pay, and they rose 2.7% in the year to October 2026. Check the building as carefully as the flat, because repairs to a tenement are shared between the owners. Past growth does not promise more." },
    { q: "What does \"offers over\" mean in Scotland?", a: "The seller wants offers above the stated price. How far above depends on demand, so ask your solicitor what similar flats have sold for and compare it with the Home Report valuation." },
    { q: "Do first-time buyers pay LBTT in Glasgow?", a: `Only above £175,000. On the average first purchase of ${k.ftb} the tax is £60.` },
    { q: "Does Greater Glasgow mean the same as Glasgow?", a: "No. Greater Glasgow takes in towns and suburbs under neighbouring councils. On this page, house prices cover Glasgow City only and rents cover Greater Glasgow." },
    { q: "How do I check a landlord in Glasgow?", a: "Private landlords must register with the council. You can search for the name or address on the public Scottish Landlord Register." },
    { q: "Is there a tourist tax in Glasgow?", a: "A 5% levy on overnight stays is due to start on 25 January 2027. Anyone planning a short-term let should allow for it and check the licence rules." },
  ],
});

const edinburgh = (k) => ({
  lead: "Edinburgh costs about half as much again as the Scottish average. Competition is common, so your limit and your savings matter as much as the asking price.",
  sections: [
    { id: "prices", icon: "home", title: "What does property cost in Edinburgh?", blocks: [
      { p: `Buyers paid **${k.price}** on average in October 2026, up 3.1% in a year and 12% above the UK average. Houses are where the city gets expensive: a semi costs ${k.type.semi}, almost double the price of one in Newcastle.` },
      k.bars("Average sold price by type in the City of Edinburgh, October 2026. Provisional."),
    ] },
    { id: "history", icon: "trend", title: "Are Edinburgh prices still climbing?", blocks: [
      { p: "Yes, after a pause in 2023. The average has added £107,000 in ten years, a rise of 54%. Waiting for a fall has rarely helped buyers here, but nobody can promise the next ten years will match. See our [UK price forecast](/blog/property-market/uk-property-market-outlook-2026) for the wider picture." },
      k.history("City of Edinburgh, average price each October. Provisional for 2026."),
    ] },
    { id: "closing", icon: "deal", title: "How do you win at a closing date?", blocks: [
      { photo: "agent" },
      { p: "When several buyers note their interest, the seller's agent sets a closing date. Everyone submits one sealed offer through a solicitor, and you will not be told what the others bid. The seller may choose a lower offer if the entry date suits them better." },
      { ol: ["Read the Home Report valuation first. Lenders will not go above it.", "Look at what nearby flats sold for over their valuation, not over the advertised price.", "Set your limit the day before and write it down.", "Tell your solicitor how flexible you can be on the moving date."] },
      { p: "Say a flat is valued at £255,000 and you win with £270,000. You need the £15,000 difference in cash as well as the deposit. With 10% down, that means **£40,500** before tax and fees." },
    ] },
    { id: "tax", icon: "percent", title: "LBTT at Edinburgh prices", blocks: [
      { p: "Higher prices push more people into the tax than in Glasgow. First-time buyer relief is worth up to £600, because it lifts the starting point from £145,000 to £175,000." },
      k.taxTable("Based on average prices paid in the city. The additional home includes the 8% supplement."),
    ] },
    { id: "afford", icon: "calculator", title: "Is one income enough?", blocks: [
      { p: `For an average flat, usually not. Edinburgh's typical salary of ${k.pay} is higher than in any other city here except London, but a flat at ${k.type.flat} with a 10% deposit still calls for about £49,200.` },
      { p: "Single buyers often look at smaller flats, or at areas beyond the city bypass with a good train. Scottish taxpayers should also budget from their own pay slip, since [income tax bands differ](/calculators/uk-income-tax) from those in England." },
    ] },
    { id: "rent", icon: "key", title: "When should you look for a rented flat?", blocks: [
      { p: `Avoid late summer if you can. Students arrive just as the festivals are taking up rooms, and good flats can go within hours. Across Lothian the average rent was **${k.rent} a month** in November 2026, slightly lower than a year before.` },
      k.rentTable("Lothian as a whole. Central Edinburgh can cost more."),
      { p: "Deposits are limited to two months' rent, and letting agents may not charge tenants fees." },
    ] },
    { id: "short", icon: "calendar", title: "Can you run a holiday let here?", blocks: [
      { p: "Edinburgh has some of the strictest controls in the UK. You need a licence for a short-term let, and you may need planning permission for a whole flat. Since 24 July 2026 guests have also paid a **5% visitor levy**, for up to five nights in a row." },
      { warn: "Do not buy a flat on the strength of holiday income until the council has confirmed both the licence and the planning position for that address." },
    ] },
    { id: "areas", icon: "map", title: "Where to look, and how to get around", blocks: [
      { places: k.areas },
      { p: "Trams run from Newhaven through Leith and the centre to the airport, with 23 stops. The Low Emission Zone covers the city centre, where older cars face a £60 penalty, not a daily charge. Our guide to [living in Edinburgh](/blog/city-guides/living-in-edinburgh-guide) has more on each neighbourhood." },
      { p: "The Band D council tax charge is £1,626.05 for 2026 to 2027, with water and sewerage added to the same bill." },
    ] },
  ],
  faqs: [
    { q: "Why is Edinburgh so expensive?", a: "Well-paid jobs, a large student population and a protected historic centre all push on a limited number of homes. The average price is about half as much again as in Scotland overall." },
    { q: "How much over the Home Report should I offer?", a: "There is no fixed percentage. Ask your solicitor what comparable flats in the same street achieved, and remember that anything above the valuation must be paid in cash." },
    { q: "How much LBTT does a first-time buyer pay in Edinburgh?", a: `£1,750 on the average first purchase of ${k.ftb}. Nothing is due on the first £175,000.` },
    { q: "Is it cheaper to live in Leith?", a: "Prices vary street by street, with new flats by the water and older tenements side by side. The tram has made the area quicker to reach, so compare recent sales for the exact street." },
    { q: "Does Edinburgh have rent controls?", a: "No rent control area had been set up when we checked on 2 January 2027. Scottish councils have to report on local rents by 31 May 2027, and ministers can then decide." },
  ],
});

const bristol = (k) => ({
  lead: "Outside London, Bristol is the most expensive English city we cover, for buyers and tenants alike. Prices have stood still for a year, which gives buyers some breathing space.",
  sections: [
    { id: "prices", icon: "home", title: "How expensive is Bristol?", blocks: [
      { p: `The average sale was **${k.price}** in October 2026, level with the year before and 29% above the UK. Measured against local pay of ${k.pay}, a home costs 8.4 years of salary. Only London is harder to reach.` },
      k.bars("Average sold price by type in the Bristol council area, October 2026. Provisional."),
      { p: "Some addresses with a Bristol postcode belong to South Gloucestershire or North Somerset. Filton, Kingswood and Portishead are examples. The change of council affects your tax bill, schools and parking, so confirm it before you compare." },
    ] },
    { id: "history", icon: "trend", title: "What has happened to Bristol prices since 2016?", blocks: [
      { p: "Most of the growth came in a rush. The average jumped from £309,000 to £355,000 between October 2021 and October 2022, then slipped back a little and stayed there. The ten-year rise is 34%, slightly less than the UK managed." },
      k.history("Bristol council area, average price each October, with 2026 provisional."),
    ] },
    { id: "older", icon: "ruler", title: "What should you check in an older house?", blocks: [
      { photo: "pastel" },
      { p: "Georgian and Victorian streets are part of the city's appeal, and part of the cost of living here. Many houses have solid walls, which lose heat quickly and need breathable repairs." },
      { ul: ["Choose a Level 3 survey for anything old, altered or on a steep slope.", "Ask for a year of gas and electricity bills, not only the energy rating.", "Look for cracks around bays and extensions.", "Check if the house is listed or in a conservation area before planning new windows."] },
      { p: "Our [survey guide](/blog/home-buying/what-house-survey-do-i-need) compares the levels and what each one leaves out." },
    ] },
    { id: "tax", icon: "percent", title: "When does a first home stop being tax free?", blocks: [
      { p: `Of the English cities we cover outside London, this is the only one where the average first-time buyer crosses the £300,000 threshold. They paid ${k.ftb} on average, which means a **£600** bill. Negotiating £12,000 off would remove it.` },
      k.taxTable("The surcharge on an additional home accounts for about 70% of the last figure."),
    ] },
    { id: "rent", icon: "key", title: "How do tenants manage Bristol rents?", blocks: [
      { p: `At **${k.rent} a month**, the average rent is £500 above the UK figure and rose 3.1% in a year. It takes up 55% of one typical salary before tax, so sharing is normal well beyond student years.` },
      k.rentTable("Every private let in the council area, not only homes on the market today."),
      { p: "The maximum deposit at that average rent would be about £2,211. Have references, proof of income and ID ready as files on your phone, because viewings fill up quickly." },
    ] },
    { id: "car", icon: "bus", title: "Will your car cost £9 a day?", blocks: [
      { p: "Bristol's Clean Air Zone covers a small area in the centre and runs every hour of every day. Unlike Newcastle's, it includes private cars. A vehicle that misses the standard pays **£9 a day**." },
      { p: "As a guide, petrol cars from about 2006 and diesels from about the end of 2015 are fine. Older diesels are the ones most often caught. If you would cross the zone to reach work, five days a week comes to £45." },
    ] },
    { id: "licence", icon: "rules", title: "Which rented homes need a licence?", blocks: [
      { places: [["Shared houses, citywide", "All houses in multiple occupation have needed a licence since 6 August 2024, with a few exceptions. The scheme ends on 5 August 2029."], ["Three wards", "In Bishopston and Ashley Down, in Cotham and in Easton, most other private lets need a selective licence as well. The council lists the fee at £912."]] },
      { p: "Landlords in the South West have the latest deadline for England's national register, 14 November 2027. Registering does not replace either licence." },
    ] },
    { id: "areas", icon: "map", title: "Where should you look first?", blocks: [
      { places: k.areas },
      { p: `Council tax is not low either. Band D is ${k.bandD} for 2026 to 2027, so ask for the band at the first viewing.` },
    ] },
  ],
  faqs: [
    { q: "Is Bristol more expensive than Manchester?", a: "Yes, by about £99,000 on the average home. Rent is also higher, at £1,916 a month compared with £1,393." },
    { q: "What salary do I need to buy a flat in Bristol?", a: `An average flat costs ${k.type.flat}. With a 10% deposit you would borrow £216,000, which needs an income of around £48,000 at four and a half times earnings.` },
    { q: "Does Bristol's Clean Air Zone apply to residents?", a: "Yes. Living in the city does not exempt an older car. Check the number plate on GOV.UK, because newer petrol cars and most recent diesels pay nothing." },
    { q: "Do I need a licence to rent to three friends in Bristol?", a: "Almost certainly. The citywide scheme covers small shared houses, not only large ones. Confirm with the council before anyone moves in." },
    { q: "Are Bristol house prices going down?", a: "They were flat. The average in October 2026 was only 0.2% higher than a year earlier." },
  ],
});

export const CITY_TEXT = { london, manchester, leeds, newcastle, nottingham, glasgow, edinburgh, bristol };
