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
    { q: "Do first-time buyers pay stamp duty?", a: "In England and Northern Ireland you pay nothing up to £300,000, then 5% on the part up to £500,000. Above a £500,000 price the normal rates apply. In Scotland the first £175,000 is tax free. Wales has no separate first-time buyer relief, but nobody replacing or buying their only home pays tax below £225,000." },
    { q: "When is buying a home legally binding?", a: "When contracts are exchanged in England, Wales and Northern Ireland, and when missives are concluded in Scotland. Before that, either side can walk away." },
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
    { q: "Does the advice cover Scotland, Wales and Northern Ireland?", a: "Yes. Each guide says where the rules differ. Purchase tax, the legal steps and tenancy law are not the same in all four nations, so check the part for yours." },
    { q: "Who works for the buyer when you buy a home?", a: "Your own solicitor or conveyancer and your surveyor work for you. The estate agent works for the seller, so get your legal and building advice from people you have hired yourself." },
    { q: "Where can I get free personal help?", a: "MoneyHelper gives free guidance on mortgages and moving costs. Citizens Advice can help with renting problems and complaints about agents or solicitors." },
    { q: "Is the Advisor financial or legal advice?", a: NOT_ADVICE },
  ],
  calculators: (names) => [
    { q: "Which calculators are available?", a: `${names.join(", ")}.` },
    { q: "Are the calculators free?", a: "Yes. All calculators are free and you do not need to sign up." },
    { q: "Do you have a stamp duty calculator?", a: "Yes. It is on the Home Buying Advisor page and the homepage, and it compares Stamp Duty, LBTT and LTT on the same price." },
    { q: "Are the results exact?", a: "No. They are estimates based on the figures you enter. Lenders, HMRC and your own circumstances decide the final numbers." },
  ],
  blog: (cats) => [
    { q: "What does the HomiqueGuide UK blog cover?", a: `Practical guides on buying, renting and financing homes in the UK, across ${cats.join(", ")}.` },
    { q: "Is the blog financial or legal advice?", a: NOT_ADVICE },
    { q: "How do I find a guide on a specific topic?", a: "Open a category on the blog page, or use the guides linked in the sidebar." },
  ],
  cities: (names) => [
    { q: "Which UK cities do you cover?", a: `We have city guides for ${names.join(", ")}.` },
    { q: "What is the cheapest city to buy a house in?", a: "Of the eight we compare, Nottingham, at an average of £193,000 in October 2026, with Glasgow next at £198,000. Some smaller cities and towns that we do not cover are cheaper." },
    { q: "Where in the UK can I buy a house for £100,000?", a: "Not at average prices in any of our eight cities. The lowest average for a flat is £125,000, in Nottingham. Homes at £100,000 do sell, but ask why: a short lease, major repairs and non-standard construction are common reasons." },
    { q: "Where do the average prices and rents come from?", a: "House prices come from the UK House Price Index (ONS and HM Land Registry, October 2026) and rents from the ONS Price Index of Private Rents (November 2026)." },
    { q: "How do I choose the right city?", a: "Compare average prices and rents, transport links, jobs and the areas listed in each city guide, then visit before you commit." },
  ],
};

export const indexFaqs = {
  cities: () => pageFaqs.cities(CITIES.map((c) => c.name)),
  calculators: () => pageFaqs.calculators(CALCS.map((c) => c.title)),
  blog: () => pageFaqs.blog(CATS.map((c) => c.name.toLowerCase())),
};
