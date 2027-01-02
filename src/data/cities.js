// City guides. Figures come from cityStats.json (ONS, HM Land Registry, MHCLG and
// Nomis). The page text is in cityText.js. "areas" are starting points, not rankings.
import stats from "./cityStats.json";

const CITIES = [
  {
    slug: "london", name: "London", region: "Greater London",
    description: "London house prices in 2027: the average by type of home, the cheapest boroughs, ten years of change, rents and Stamp Duty, all from official figures.",
    summary: "The UK's most expensive city, and the English region where prices fell most over the past year.",
    areas: [["Greenwich", "South-east London on the river, with the DLR, Thames Clippers and mainline trains."], ["Walthamstow", "North-east, at the end of the Victoria line, with many Victorian terraces."], ["Croydon", "A south London centre with fast trains to London Bridge and Victoria, and trams."], ["Ealing", "West London on the Elizabeth, Central and District lines."]],
  },
  {
    slug: "manchester", name: "Manchester", region: "Greater Manchester",
    description: "Manchester house prices in 2027 by type of home, with ten years of change, rent by number of bedrooms, Stamp Duty and council tax from official figures.",
    summary: "Prices are almost flat while rents are still rising, so renters are feeling more pressure than buyers.",
    areas: [["Ancoats and New Islington", "Former mills and new flats beside the city centre."], ["Chorlton", "South Manchester suburb on the Metrolink."], ["Didsbury", "South Manchester suburb with Metrolink stops and period houses."], ["Levenshulme", "Terraced streets with a direct train to Piccadilly."]],
  },
  {
    slug: "leeds", name: "Leeds", region: "West Yorkshire",
    description: "Leeds house prices in 2027 by type of home, ten years of change, average rent by bedrooms and council tax, plus the streets where landlords need a licence.",
    summary: "Prices and rents are both rising steadily, and a typical home still costs less than the UK average.",
    areas: [["Headingley", "North-west Leeds, close to the universities, with a train station."], ["Chapel Allerton", "North Leeds suburb with its own high street."], ["Horsforth", "North-west suburb with trains to Leeds and Harrogate."], ["Holbeck", "South of the station; parts are in the licensing area below."]],
  },
  {
    slug: "newcastle", name: "Newcastle", full: "Newcastle upon Tyne", region: "Tyne and Wear",
    description: "Newcastle upon Tyne house prices in 2027, ten years of change, average rent by bedrooms, the areas to compare and what to ask about a Tyneside flat.",
    summary: "The fastest price growth of the eight cities we cover, from one of the lowest starting points.",
    areas: [["Jesmond", "On the Metro just north of the centre, with many shared and student homes."], ["Heaton", "Terraces and Tyneside flats east of the centre."], ["Gosforth", "Northern suburb on the Metro with its own high street."], ["Ouseburn", "Former industrial valley with newer homes, a walk from the centre."]],
  },
  {
    slug: "nottingham", name: "Nottingham", region: "East Midlands",
    description: "Nottingham house prices in 2027 by type of home, ten years of change, average rent by bedrooms, council tax, and the landlord licence that runs to 2028.",
    summary: "The lowest average price of our eight cities, with prices slightly down over the year.",
    areas: [["Sherwood", "North of the centre, with its own high street."], ["Lenton", "Between the centre and the main university campus, with many student homes."], ["Mapperley Park", "Large period houses in a conservation area north of the centre."], ["Wollaton", "Western suburb beside Wollaton Park."]],
  },
  {
    slug: "glasgow", name: "Glasgow", region: "Scotland", scotland: true, rentArea: "Greater Glasgow",
    description: "Glasgow house prices in 2027, ten years of change, Greater Glasgow rents and LBTT from official figures, and how buying a flat works under Scottish law.",
    summary: "Close to the Scottish average for price, with rents almost unchanged over the year.",
    areas: [["Dennistoun", "Tenement flats east of the city centre."], ["Shawlands", "South side, with tenements around Queen's Park."], ["Partick", "West End, with a rail, subway and bus interchange."], ["Finnieston", "Between the centre and the West End."]],
  },
  {
    slug: "edinburgh", name: "Edinburgh", region: "Scotland", scotland: true, rentArea: "Lothian",
    description: "Edinburgh house prices in 2027, ten years of change, Lothian rents and LBTT from official figures, and how to bid when a flat goes to a closing date.",
    summary: "Scotland's capital costs about half as much again as the Scottish average to buy in.",
    areas: [["Leith", "The port area, on the tram line to the centre."], ["Marchmont", "Tenements beside the Meadows, popular with students."], ["Corstorphine", "Western suburb with houses and a village high street."], ["Portobello", "Seaside suburb east of the centre."]],
  },
  {
    slug: "bristol", name: "Bristol", region: "South West",
    description: "Bristol house prices in 2027 by type of home, ten years of change, average rent by bedrooms, the Clean Air Zone and which rented homes need a licence.",
    summary: "The most expensive English city we cover outside London, both to buy and to rent.",
    areas: [["Bedminster", "South of the river, a short walk from the centre."], ["Easton", "Terraced streets east of the centre, in a licensing ward."], ["Bishopston", "North Bristol, around Gloucester Road."], ["Southville", "Terraces near the harbour and North Street."]],
  },
];

export const ukCities = CITIES.map((c) => {
  const s = stats[c.slug];
  return { ...c, stats: s, population: s.population.toLocaleString("en-GB"), avgPrice: s.price, avgRent: s.rent };
});

export const getCityBySlug = (slug) => ukCities.find((c) => c.slug === slug);
