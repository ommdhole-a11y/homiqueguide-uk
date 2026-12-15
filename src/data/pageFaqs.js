// FAQs shown at the bottom of each page (FaqWithGuide). Answers only state
// what the site really does; anything we cannot promise points to an official
// source or a qualified professional instead.

import { ukCities as CITIES } from "./cities";
import { calculators as CALCS } from "./calculators";
import { blogCategories as CATS } from "./blog-categories";

const gbp = (n) => `£${Number(n).toLocaleString("en-GB")}`;
const NOT_ADVICE = "No. Our content is general information, not financial or legal advice. For your own situation, speak to an FCA-regulated mortgage adviser, a solicitor or conveyancer, or another qualified professional.";

export const pageFaqs = {
  home: [
    { q: "What is HomiqueGuide UK?", a: "HomiqueGuide UK is a free guide to UK property: step-by-step advice on buying, selling, renting and investing, plus calculators, city guides and property news." },
    { q: "Does HomiqueGuide UK list homes for sale or rent?", a: "No. We do not list properties. We publish guides and tools to help you make informed decisions." },
    { q: "Which parts of the UK do you cover?", a: "England, Scotland, Wales and Northern Ireland. Some rules, such as stamp duty and the legal process, differ between nations, and our guides point this out." },
    { q: "Is HomiqueGuide UK free?", a: "Yes. All guides, calculators and city guides are free to use." },
    { q: "Is this financial advice?", a: NOT_ADVICE },
  ],
  about: [
    { q: "Who is behind HomiqueGuide UK?", a: "HomiqueGuide UK is part of HomiqueGuide, which also runs sites for India and the USA. Our UK content is written to make the property market clearer for everyday buyers, renters, sellers and landlords." },
    { q: "Do you sell property or take commission?", a: "No. We do not list or sell property." },
    { q: "Is HomiqueGuide UK free?", a: "Yes. All guides, calculators and city guides are free." },
    { q: "How can I contact you?", a: "Use the form or the email address on our Contact page." },
  ],
  contact: [
    { q: "How can I contact HomiqueGuide UK?", a: "Fill in the form on this page or email contact@homiqueguide.com." },
    { q: "What can I contact you about?", a: "Questions or feedback about our guides and calculators, corrections, partnerships and general enquiries." },
    { q: "Can you give advice on my own purchase or tenancy?", a: "We cannot give personal financial or legal advice. For your own situation, speak to an FCA-regulated mortgage adviser, a solicitor or conveyancer, or Citizens Advice." },
    { q: "Can I list my property with you?", a: "No. HomiqueGuide UK does not list properties for sale or rent." },
  ],
  advisor: [
    { q: "What is the HomiqueGuide UK Advisor?", a: "Free step-by-step guides for buying, selling, renting and investing in UK property." },
    { q: "Where should a first-time buyer start?", a: "Start with the Home Buying Advisor, then use the Mortgage Calculator to check what your monthly repayments could be." },
    { q: "Is the Advisor financial or legal advice?", a: NOT_ADVICE },
  ],
  calculators: (names) => [
    { q: "Which calculators are available?", a: `${names.join(", ")}.` },
    { q: "Are the calculators free?", a: "Yes. All calculators are free and you do not need to sign up." },
    { q: "Are the results exact?", a: "No. They are estimates based on the figures you enter. Lenders, HMRC and your own circumstances decide the final numbers." },
  ],
  blog: (cats) => [
    { q: "What does the HomiqueGuide UK blog cover?", a: `Practical guides on buying, renting and financing homes in the UK, across ${cats.join(", ")}.` },
    { q: "Is the blog financial or legal advice?", a: NOT_ADVICE },
    { q: "How do I find a guide on a specific topic?", a: "Open a category on the blog page, or use the guides linked in the sidebar." },
  ],
  news: [
    { q: "What does HomiqueGuide UK News cover?", a: "UK property news on market and prices, rates and loans, policy and tax, renting, and development and infrastructure." },
    { q: "How is news different from your guides?", a: "News tells you what changed. Our guides and calculators help you decide what to do about it." },
    { q: "Is the news financial advice?", a: NOT_ADVICE },
  ],
  cities: (names) => [
    { q: "Which UK cities do you cover?", a: `We have city guides for ${names.join(", ")}.` },
    { q: "Where do the average prices and rents come from?", a: "They are indicative figures to help you compare cities. Prices vary by area and property type, so check current listings and official house price data before you decide." },
    { q: "How do I choose the right city?", a: "Compare average prices and rents, transport links, jobs and the areas listed in each city guide, then visit before you commit." },
  ],
};

export function cityFaqs(city) {
  return [
    { q: `What is the average house price in ${city.name}?`, a: `Our guide shows an indicative average of ${gbp(city.avgPrice)}. Prices vary by area and property type, so check current listings before you decide.` },
    { q: `How much is rent in ${city.name}?`, a: `Average rent is around ${gbp(city.avgRent)} a month. Rents vary by area, size and condition.` },
    { q: `Which areas of ${city.name} are popular?`, a: `Popular areas include ${city.areas.join(", ")}.` },
    { q: `Why live in ${city.name}?`, a: `${city.highlights.join(". ")}.` },
  ];
}

export function advisorFaqs(page) {
  return [
    ...page.features.map((f) => ({ q: `${f.title}: what do I need to know?`, a: f.description })),
    { q: "Is this financial or legal advice?", a: NOT_ADVICE },
  ];
}

export function calculatorFaqs(calc) {
  return [
    { q: `What does the ${calc.title} do?`, a: calc.description },
    { q: `Is the ${calc.title} free?`, a: "Yes. It is free and you do not need to sign up." },
    { q: "Are the results exact?", a: "No. They are estimates based on the figures you enter. Lenders, HMRC and your own circumstances decide the final numbers." },
  ];
}

export function blogCategoryFaqs(category, count) {
  return [
    { q: `What will I find in ${category.name} guides?`, a: `${count} practical ${category.name.toLowerCase()} guides for UK buyers, renters, sellers and landlords.` },
    { q: "Are these guides financial or legal advice?", a: NOT_ADVICE },
    { q: "How do I find a guide on another topic?", a: "Go back to the blog page and open another category." },
  ];
}

export function newsStoryFaqs(categoryName) {
  return [
    { q: "What does this news mean for me?", a: "It depends on your situation. Our Advisor guides and calculators help you work out what to do next." },
    { q: `Where can I read more ${categoryName} news?`, a: `Open the ${categoryName} category on the News page for related stories.` },
    { q: "Is this article financial advice?", a: NOT_ADVICE },
  ];
}

export const indexFaqs = {
  cities: () => pageFaqs.cities(CITIES.map((c) => c.name)),
  calculators: () => pageFaqs.calculators(CALCS.map((c) => c.title)),
  blog: () => pageFaqs.blog(CATS.map((c) => c.name.toLowerCase())),
};
