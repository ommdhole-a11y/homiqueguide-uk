// City guides. Every figure comes from cityStats.json (ONS, HM Land Registry,
// MHCLG and Nomis, see SOURCES in cityGuide.js). The text states only facts that
// can be checked; "areas" are starting points for a search, not rankings.
import stats from "./cityStats.json";

const CITIES = [
  {
    slug: "london", name: "London", region: "Greater London",
    description: "London house prices, rents, stamp duty and earnings from official figures, with what the numbers mean for first-time buyers, movers, renters and landlords.",
    summary: "The UK's most expensive city, and the English region where prices fell most over the past year.",
    buying: [
      "London is really 32 boroughs plus the City, and the average hides a wide gap. ONS reports that prices fell 6.9% in Inner London over the year to October 2026, but only 0.6% in Outer London. Always check the figure for the borough you want.",
      "Flats are the weak spot: the average London flat lost 6.1% in a year. That gives buyers room to negotiate, but read the lease first. Ask for the years left, the service charge for the last three years, the ground rent and any planned major works.",
    ],
    renting: ["Rent varies even more than price. ONS puts Kensington and Chelsea at £3,759 a month, the highest in Great Britain, against £2,351 for London as a whole. Compare the total of rent, council tax and travel, because a cheaper zone can cost more once fares are added."],
    areas: [["Greenwich", "South-east London on the river, with the DLR, Thames Clippers and mainline trains."], ["Walthamstow", "North-east, at the end of the Victoria line, with many Victorian terraces."], ["Croydon", "A south London centre with fast trains to London Bridge and Victoria, and trams."], ["Ealing", "West London on the Elizabeth, Central and District lines."]],
    local: [["Licences are set by each borough", "Many London boroughs run selective or additional licensing for rented homes, and schemes change often. Check the borough's own website before you let or rent a home."], ["Council tax also differs by borough", "Each borough sets its own bill and the Greater London Authority adds its share, so two similar flats a street apart can pay different amounts."]],
    sources: [],
  },
  {
    slug: "manchester", name: "Manchester", region: "Greater Manchester",
    description: "Manchester house prices by type, rent by bedrooms, stamp duty and council tax from official figures, with practical advice for buyers, renters and landlords.",
    summary: "Prices are almost flat while rents are still rising, so renters are feeling more pressure than buyers.",
    buying: [
      "These figures cover the Manchester City Council area only. Salford, Trafford and Stockport are separate councils with their own prices and council tax, even though parts of them are closer to the city centre than some Manchester suburbs.",
      "Much of the city centre is flats, so check the building as well as the home: the service charge, who manages it, and whether the building has the fire safety paperwork your lender will ask for.",
    ],
    renting: ["Rents grew far faster than house prices over the year. If you rent, a fixed budget should allow for one rise a year, because that is the most a private landlord in England can now ask for."],
    areas: [["Ancoats and New Islington", "Former mills and new flats beside the city centre."], ["Chorlton", "South Manchester suburb on the Metrolink."], ["Didsbury", "South Manchester suburb with Metrolink stops and period houses."], ["Levenshulme", "Terraced streets with a direct train to Piccadilly."]],
    local: [["Check if a rented home needs a licence", "Manchester City Council runs selective licensing in chosen areas, as well as licences for shared houses. Use the council's [licence checker](https://www.manchester.gov.uk/homes-and-property/private-landlords-information/licences-for-privately-rented-accommodation) with the exact address."]],
    sources: [["Manchester City Council: licences for privately rented homes", "https://www.manchester.gov.uk/homes-and-property/private-landlords-information/licences-for-privately-rented-accommodation"]],
  },
  {
    slug: "leeds", name: "Leeds", region: "West Yorkshire",
    description: "Leeds house prices, rents by bedroom, stamp duty and council tax from official figures, plus the selective licensing areas landlords and tenants must check.",
    summary: "Prices and rents are both rising steadily, and a typical home still costs less than the UK average.",
    buying: [
      "The Leeds council area is large. It runs from the city centre out to market towns such as Otley and Wetherby, so a citywide average mixes very different places. Compare sold prices on the same street before you offer.",
      "Leeds has many back-to-back terraces. They are often cheaper, but some lenders have extra rules for them, so ask your mortgage broker before you pay for a survey.",
    ],
    renting: ["In areas near the universities many homes are let to groups of students on a yearly cycle. If you are not a student, start earlier than you think you need to and ask when the home will really be empty."],
    areas: [["Headingley", "North-west Leeds, close to the universities, with a train station."], ["Chapel Allerton", "North Leeds suburb with its own high street."], ["Horsforth", "North-west suburb with trains to Leeds and Harrogate."], ["Holbeck", "South of the station; parts are in the licensing area below."]],
    local: [["Selective licensing in six wards", "Landlords need a licence in parts of Armley, Beeston and Holbeck, Burmantofts and Richmond Hill, Hunslet and Riverside, Gipton and Harehills, and Farnley and Wortley. The council's fee is £1,100 online or £1,225 on paper. Check the [council's page](https://www.leeds.gov.uk/housing/information-for-landlords/selective-licensing) for the exact streets."]],
    sources: [["Leeds City Council: selective licensing", "https://www.leeds.gov.uk/housing/information-for-landlords/selective-licensing"]],
  },
  {
    slug: "newcastle", name: "Newcastle", full: "Newcastle upon Tyne", region: "Tyne and Wear",
    description: "Newcastle upon Tyne house prices, rents, stamp duty and council tax from official figures, with advice on areas, licensing and buying in a rising market.",
    summary: "The fastest price growth of the eight cities we cover, from one of the lowest starting points.",
    buying: [
      "Prices rose 7.9% in a year, against 1.1% for the UK. Local figures jump around because fewer homes are sold, so treat one strong year as a signal and not a promise. ONS itself advises looking at trends over a year or longer.",
      "Look out for Tyneside flats: pairs of flats in one terrace, where each owner often holds the freehold of the other's home. It is a normal local arrangement, but your conveyancer should know how it works.",
    ],
    renting: ["The rent figure covers the city council area. Gateshead and North Tyneside are across the boundary, are linked by the Metro, and have their own averages."],
    areas: [["Jesmond", "On the Metro just north of the centre, with many shared and student homes."], ["Heaton", "Terraces and Tyneside flats east of the centre."], ["Gosforth", "Northern suburb on the Metro with its own high street."], ["Ouseburn", "Former industrial valley with newer homes, a walk from the centre."]],
    local: [["Selective licensing areas", "Newcastle City Council licenses private landlords in chosen areas, including Byker and High Cross. Boundaries change, so check the [council's licensing page](https://new.newcastle.gov.uk/property-licensing-schemes-newcastle/selective-licensing) before you let a home."]],
    sources: [["Newcastle City Council: selective licensing", "https://new.newcastle.gov.uk/property-licensing-schemes-newcastle/selective-licensing"]],
  },
  {
    slug: "nottingham", name: "Nottingham", region: "East Midlands",
    description: "Nottingham house prices, rents, stamp duty and council tax from official figures, and the landlord licensing scheme that runs until November 2028.",
    summary: "The lowest average price of our eight cities, with prices slightly down over the year.",
    buying: [
      "The city council boundary is tight. West Bridgford, Beeston and Arnold feel like part of Nottingham but belong to other councils, so their prices are not in these figures and their council tax is different.",
      "Council tax is a real cost here: the area Band D bill is the highest of the five English cities outside London that we cover. Ask for the band before you compare two homes with a similar price.",
    ],
    renting: ["Rent rose by less than in Manchester, Leeds or Newcastle. Ask any landlord for their licence number, because a large share of private lets in the city must have one."],
    areas: [["Sherwood", "North of the centre, with its own high street."], ["Lenton", "Between the centre and the main university campus, with many student homes."], ["Mapperley Park", "Large period houses in a conservation area north of the centre."], ["Wollaton", "Western suburb beside Wollaton Park."]],
    local: [["Selective licensing until November 2028", "The council's scheme runs from 1 December 2023 to 30 November 2028 and was estimated to cover over 30,000 rented homes. Renting out a home without a licence can bring a penalty of up to £30,000. Check the [council's page](https://www.nottinghamcity.gov.uk/information-for-residents/housing/private-rented-accommodation/information-for-landlords/licensing-for-landlords/selective-licensing/)."]],
    sources: [["Nottingham City Council: selective licensing", "https://www.nottinghamcity.gov.uk/information-for-residents/housing/private-rented-accommodation/information-for-landlords/licensing-for-landlords/selective-licensing/"]],
  },
  {
    slug: "glasgow", name: "Glasgow", region: "Scotland", scotland: true, rentArea: "Greater Glasgow",
    description: "Glasgow house prices, Greater Glasgow rents and LBTT from official figures, with how buying and renting works under Scottish law.",
    summary: "Close to the Scottish average for price, with rents almost unchanged over the year.",
    buying: [
      "Buying works differently in Scotland. Most homes come with a Home Report, which includes a survey and valuation, and your solicitor makes the offer for you. The deal becomes binding when the solicitors finish exchanging letters, called missives, which is usually earlier than exchange of contracts in England.",
      "Homes are often marketed at \"offers over\" a price. A mortgage is based on the Home Report valuation, so anything you pay above it must come from your own savings.",
    ],
    renting: ["ONS publishes rent for Greater Glasgow, not the city alone, and says Scottish rents have mainly been based on advertised new lets. Do not compare this figure directly with an English city."],
    areas: [["Dennistoun", "Tenement flats east of the city centre."], ["Shawlands", "South side, with tenements around Queen's Park."], ["Partick", "West End, with a rail, subway and bus interchange."], ["Finnieston", "Between the centre and the West End."]],
    local: [["Landlords must register", "Private landlords in Scotland must register with the council, and adverts must show the registration number. You can look up any landlord on the [Scottish Landlord Register](https://www.landlordregistrationscotland.gov.uk/)."], ["Tenement repairs are shared", "In a tenement, owners share the cost of common parts such as the roof and stairs. Ask who the factor is, what they charge and whether any repairs are planned."]],
    sources: [["Scottish Landlord Register", "https://www.landlordregistrationscotland.gov.uk/"]],
  },
  {
    slug: "edinburgh", name: "Edinburgh", region: "Scotland", scotland: true, rentArea: "Lothian",
    description: "Edinburgh house prices, Lothian rents, LBTT and council tax from official figures, with the Scottish buying process explained in plain English.",
    summary: "Scotland's capital costs about half as much again as the Scottish average to buy in.",
    buying: [
      "Edinburgh buyers use the Scottish system: a Home Report up front, then an offer through a solicitor. If several people are interested, the seller sets a closing date and everyone makes one sealed offer, so decide your limit before that day.",
      "Pay attention to the valuation in the Home Report. If you offer more than that, the extra has to be cash, because the lender works from the valuation.",
    ],
    renting: ["The rent figure is for Lothian, which includes areas around the city, so homes near the centre can cost more. Demand jumps in late summer when students arrive and the festivals are on."],
    areas: [["Leith", "The port area, on the tram line to the centre."], ["Marchmont", "Tenements beside the Meadows, popular with students."], ["Corstorphine", "Western suburb with houses and a village high street."], ["Portobello", "Seaside suburb east of the centre."]],
    local: [["Council tax for 2026/27", "The City of Edinburgh Council's Band D charge is £1,626.05. Water and sewerage are added to the same bill. See all bands on the [council's page](https://www.edinburgh.gov.uk/counciltaxbands)."], ["Short-term lets are restricted", "You need a licence for a short-term let in Scotland, and in Edinburgh you may need planning permission too. The city also has a visitor levy. Do not buy a flat for holiday lets before checking both with the council."]],
    sources: [["City of Edinburgh Council: council tax bands", "https://www.edinburgh.gov.uk/counciltaxbands"], ["City of Edinburgh Council: visitor levy", "https://www.edinburgh.gov.uk/visitorlevy"]],
  },
  {
    slug: "bristol", name: "Bristol", region: "South West",
    description: "Bristol house prices, rents, stamp duty and council tax from official figures, plus the citywide HMO licence and selective licensing wards.",
    summary: "The most expensive English city we cover outside London, both to buy and to rent.",
    buying: [
      "Prices have hardly moved in a year, but they are well above the average for the South West. Bath, South Gloucestershire and North Somerset are separate councils, so check which one a home is in before you compare council tax or schools.",
      "Bristol has a lot of Victorian and Georgian housing. Budget for a Level 3 survey on an older home, and ask about damp, roofs and the cost of heating it.",
    ],
    renting: ["The average rent is the highest of our cities outside London. A home for sharing may need a licence, even when it is small, because Bristol has a citywide scheme."],
    areas: [["Bedminster", "South of the river, a short walk from the centre."], ["Easton", "Terraced streets east of the centre, in a licensing ward."], ["Bishopston", "North Bristol, around Gloucester Road."], ["Southville", "Terraces near the harbour and North Street."]],
    local: [["Citywide licence for shared homes", "Since 6 August 2024 all shared houses (HMOs) in the city need a licence, with a few exceptions. The scheme runs until 5 August 2029."], ["Selective licensing in three wards", "Most other private lets in Bishopston and Ashley Down, Cotham, and Easton also need one. The council lists the selective licence at £912. Check the [council's page](https://www.bristol.gov.uk/business/licences-and-permits/property-licences/types-of-licence)."]],
    sources: [["Bristol City Council: types of property licence", "https://www.bristol.gov.uk/business/licences-and-permits/property-licences/types-of-licence"]],
  },
];

export const ukCities = CITIES.map((c) => {
  const s = stats[c.slug];
  return { ...c, stats: s, population: s.population.toLocaleString("en-GB"), avgPrice: s.price, avgRent: s.rent };
});

export const getCityBySlug = (slug) => ukCities.find((c) => c.slug === slug);
