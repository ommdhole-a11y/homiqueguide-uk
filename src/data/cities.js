export const ukCities = [
  {
    slug: "london",
    name: "London",
    region: "Greater London",
    population: "8.8 million",
    avgPrice: 535000,
    avgRent: 2200,
    description:
      "The UK's capital and global financial hub, London offers unparalleled career opportunities, world-class culture, and diverse neighbourhoods from leafy suburbs to vibrant inner-city districts.",
    highlights: [
      "Strong job market across finance, tech, and creative industries",
      "Excellent public transport with the Tube, Overground, and Elizabeth line",
      "World-renowned museums, theatres, and dining scene",
    ],
    areas: ["Shoreditch", "Clapham", "Greenwich", "Islington"],
  },
  {
    slug: "manchester",
    name: "Manchester",
    region: "Greater Manchester",
    population: "2.8 million",
    avgPrice: 245000,
    avgRent: 1100,
    description:
      "A northern powerhouse with a thriving tech scene, two Premier League clubs, and a revitalised city centre. Manchester consistently ranks among the UK's best cities for young professionals.",
    highlights: [
      "MediaCityUK and growing digital economy",
      "Affordable living compared to southern cities",
      "Excellent tram network connecting Greater Manchester",
    ],
    areas: ["Northern Quarter", "Didsbury", "Salford Quays", "Ancoats"],
  },
  {
    slug: "leeds",
    name: "Leeds",
    region: "West Yorkshire",
    population: "1.9 million",
    avgPrice: 230000,
    avgRent: 950,
    description:
      "Yorkshire's commercial capital blends Victorian architecture with modern development. Leeds offers strong employment in legal, financial, and digital sectors with a lively social scene.",
    highlights: [
      "Major financial and legal services hub",
      "Leeds Bradford Airport for European travel",
      "Strong rental yields for property investors",
    ],
    areas: ["Headingley", "Roundhay", "Holbeck", "Chapel Allerton"],
  },
  {
    slug: "newcastle",
    name: "Newcastle",
    region: "Tyne and Wear",
    population: "800,000",
    avgPrice: 195000,
    avgRent: 850,
    description:
      "Famous for its friendly Geordie culture, iconic bridges, and vibrant nightlife. Newcastle offers some of the most affordable city living in England with excellent universities.",
    highlights: [
      "Low cost of living and strong rental demand",
      "Metro system linking city centre to coast",
      "Growing tech and life sciences sector",
    ],
    areas: ["Jesmond", "Ouseburn", "Quayside", "Gosforth"],
  },
  {
    slug: "nottingham",
    name: "Nottingham",
    region: "Nottinghamshire",
    population: "770,000",
    avgPrice: 210000,
    avgRent: 900,
    description:
      "A compact, walkable city with rich history, two major universities, and a growing creative quarter. Nottingham balances affordability with excellent transport links to London and Birmingham.",
    highlights: [
      "Tram network and central location in the Midlands",
      "Strong student rental market",
      "BioCity and life sciences investment",
    ],
    areas: ["West Bridgford", "Lace Market", "Beeston", "Mapperley"],
  },
  {
    slug: "glasgow",
    name: "Glasgow",
    region: "Scotland",
    population: "1.7 million",
    avgPrice: 185000,
    avgRent: 900,
    description:
      "Scotland's largest city combines Victorian grandeur with a contemporary arts scene. Glasgow offers affordable property, friendly communities, and easy access to the Scottish Highlands.",
    highlights: [
      "Vibrant music and arts culture",
      "Affordable property prices for a major city",
      "Excellent motorway and rail connections",
    ],
    areas: ["West End", "Merchant City", "Shawlands", "Finnieston"],
  },
  {
    slug: "edinburgh",
    name: "Edinburgh",
    region: "Scotland",
    population: "540,000",
    avgPrice: 280000,
    avgRent: 1200,
    description:
      "Scotland's capital is a UNESCO World Heritage city famed for its festivals, historic Old Town, and strong finance and tech sectors. Edinburgh consistently ranks highly for quality of life.",
    highlights: [
      "Home to the Edinburgh Festival Fringe",
      "Strong financial services and tech employment",
      "Excellent schools and family-friendly areas",
    ],
    areas: ["Leith", "Stockbridge", "Morningside", "Portobello"],
  },
  {
    slug: "bristol",
    name: "Bristol",
    region: "South West England",
    population: "700,000",
    avgPrice: 350000,
    avgRent: 1300,
    description:
      "A creative, eco-conscious city with harbourside living, independent shops, and a booming aerospace and tech industry. Bristol attracts professionals seeking a balanced lifestyle.",
    highlights: [
      "Thriving creative and tech startup scene",
      "Green spaces and access to the Mendips and coast",
      "Strong commuter links to London via train",
    ],
    areas: ["Clifton", "Bedminster", "Stokes Croft", "Redland"],
  },
];

export function getCityBySlug(slug) {
  return ukCities.find((c) => c.slug === slug);
}
