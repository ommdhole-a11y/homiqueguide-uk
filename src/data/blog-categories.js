export const blogCategories = [
  { name: "Home Buying", slug: "home-buying" },
  { name: "Home Selling", slug: "home-selling" },
  { name: "Renting", slug: "renting" },
  { name: "Property Investing", slug: "property-investing" },
  { name: "Cost of Living", slug: "cost-of-living" },
  { name: "Moving House", slug: "moving-house" },
  { name: "City Guides", slug: "city-guides" },
  { name: "Mortgages", slug: "mortgages" },
  { name: "Property Laws & Taxes", slug: "property-laws-taxes" },
  { name: "Property Market", slug: "property-market" },
];

export function getCategoryBySlug(slug) {
  return blogCategories.find((c) => c.slug === slug);
}
