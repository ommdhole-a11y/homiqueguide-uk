export const calculators = [
  {
    slug: "uk-income-tax",
    title: "UK Income Tax Calculator",
    description:
      "Estimate your income tax liability based on current UK tax bands and personal allowance.",
    icon: "PoundSterling",
  },
  {
    slug: "mortgage",
    title: "Mortgage Calculator",
    description:
      "Calculate monthly mortgage repayments, total interest, and overall cost of your home loan.",
    icon: "Home",
  },
  {
    slug: "roi",
    title: "Property ROI Calculator",
    description:
      "Work out the return on investment for buy-to-let properties including rental income and expenses.",
    icon: "TrendingUp",
  },
];

export function getCalculatorBySlug(slug) {
  return calculators.find((c) => c.slug === slug);
}
