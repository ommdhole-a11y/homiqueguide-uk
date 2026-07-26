export const advisorPages = {
  buying: {
    slug: "buying",
    title: "Home Buying Advisor",
    subtitle: "Your complete guide to purchasing property in the UK",
    description:
      "From saving your deposit to collecting the keys, we walk you through every stage of buying a home in England, Scotland, Wales, and Northern Ireland.",
    features: [
      {
        title: "Mortgage Readiness",
        description:
          "Understand affordability, agreement in principle, and how lenders assess your application.",
        icon: "Landmark",
      },
      {
        title: "Finding the Right Area",
        description:
          "Compare neighbourhoods, schools, transport links, and local amenities across UK cities.",
        icon: "MapPin",
      },
      {
        title: "Making an Offer",
        description:
          "Learn negotiation tactics, gazumping risks, and how to structure a competitive offer.",
        icon: "Handshake",
      },
      {
        title: "Legal Process",
        description:
          "Navigate conveyancing, surveys, searches, and exchange of contracts with confidence.",
        icon: "Scale",
      },
    ],
  },
  selling: {
    slug: "selling",
    title: "Home Selling Advisor",
    subtitle: "Maximise your sale price and minimise time on the market",
    description:
      "Whether you're upsizing, downsizing, or relocating, our selling guide covers valuation, marketing, viewings, and completing your sale smoothly.",
    features: [
      {
        title: "Property Valuation",
        description:
          "Get accurate pricing based on local comparables and current market conditions.",
        icon: "Calculator",
      },
      {
        title: "Preparing Your Home",
        description:
          "Staging tips, minor repairs, and presentation advice to attract serious buyers.",
        icon: "Sparkles",
      },
      {
        title: "Choosing an Agent",
        description:
          "Compare high-street and online agents, fee structures, and marketing packages.",
        icon: "Users",
      },
      {
        title: "Closing the Deal",
        description:
          "Handle offers, chains, and completion day logistics without unnecessary stress.",
        icon: "CheckCircle",
      },
    ],
  },
  renting: {
    slug: "renting",
    title: "Renting Advisor",
    subtitle: "Find and secure the right rental property in the UK",
    description:
      "Practical advice for tenants on searching for rentals, understanding tenancy agreements, managing deposits, and knowing your legal rights.",
    features: [
      {
        title: "Finding a Rental",
        description:
          "Use Rightmove, Zoopla, and OpenRent effectively. Spot red flags in listings.",
        icon: "Search",
      },
      {
        title: "Tenancy Agreements",
        description:
          "Understand AST contracts, break clauses, rent increases, and inventory checks.",
        icon: "FileText",
      },
      {
        title: "Tenant Rights",
        description:
          "Deposit protection, eviction rules, repairs responsibilities, and quiet enjoyment.",
        icon: "Shield",
      },
      {
        title: "Moving In",
        description:
          "Set up utilities, council tax, broadband, and contents insurance from day one.",
        icon: "Key",
      },
    ],
  },
  investing: {
    slug: "investing",
    title: "Property Investing Advisor",
    subtitle: "Build wealth through UK buy-to-let and property investment",
    description:
      "Strategies for evaluating rental yields, understanding tax implications, financing buy-to-let mortgages, and building a property portfolio.",
    features: [
      {
        title: "Yield Analysis",
        description:
          "Calculate gross and net yields. Compare cities and property types for best returns.",
        icon: "TrendingUp",
      },
      {
        title: "Financing Options",
        description:
          "Buy-to-let mortgages, limited company structures, and portfolio lending explained.",
        icon: "PoundSterling",
      },
      {
        title: "Tax Planning",
        description:
          "Section 24, capital gains tax, stamp duty surcharges, and allowable expenses.",
        icon: "Receipt",
      },
      {
        title: "Portfolio Strategy",
        description:
          "Diversification, refurbishment vs turnkey, and scaling your property business.",
        icon: "Building2",
      },
    ],
  },
};

export function getAdvisorPage(slug) {
  return advisorPages[slug];
}
