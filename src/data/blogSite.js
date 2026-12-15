// Site-specific pieces the shared blog components need (UK).
import { getAllPosts } from "./blog";
import { blogCategories } from "./blog-categories";
import { ukCities } from "./cities";
import { calculators } from "./calculators";

export const blogSite = {
  country: "UK",
  heroTitle: "HomiqueGuide UK Property Blog",
  heroSubtitle:
    "Clear, practical guides on buying, selling, renting and investing in UK property, from mortgages and stamp duty to tenant rights and city guides.",
  searchPlaceholder: "Search guides, e.g. stamp duty, mortgage, renting",
  categories: blogCategories,
  posts: [...getAllPosts()].sort((a, b) => String(b.date).localeCompare(String(a.date))),
  citiesHref: "/top-uk-cities",
  cities: ukCities.map((c) => ({ name: c.name, sub: c.region, href: `/top-uk-cities/${c.slug}` })),
  calculators: calculators.map((c) => ({ title: c.title, description: c.description, href: `/calculators/${c.slug}` })),
  advisor: [
    { title: "Buying a home", href: "/advisor/buying" },
    { title: "Selling a home", href: "/advisor/selling" },
    { title: "Renting", href: "/advisor/renting" },
    { title: "Property investing", href: "/advisor/investing" },
  ],
};
