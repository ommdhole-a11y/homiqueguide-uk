export const mainNav = [
  { label: "Home", href: "/" },
  {
    label: "Advisor",
    href: "/advisor",
    children: [
      { label: "Buying", text: "Steps, surveys and purchase tax", href: "/advisor/buying" },
      { label: "Selling", text: "Price, paperwork and offers", href: "/advisor/selling" },
      { label: "Renting", text: "Your rights, deposit and bills", href: "/advisor/renting" },
      { label: "Investing", text: "Yield, tax and landlord rules", href: "/advisor/investing" },
    ],
  },
  { label: "Top UK Cities", href: "/top-uk-cities" },
  { label: "Calculators", href: "/calculators" },
  { label: "Blog", href: "/blog" },
  { label: "News & Insights", href: "/news-insights" },
  { label: "About", href: "/about-us" },
  { label: "Contact", href: "/contact-us" },
];

export const footerNav = {
  advisor: [
    { label: "Home Buying", href: "/advisor/buying" },
    { label: "Home Selling", href: "/advisor/selling" },
    { label: "Renting", href: "/advisor/renting" },
    { label: "Property Investing", href: "/advisor/investing" },
  ],
  resources: [
    { label: "Calculators", href: "/calculators" },
    { label: "Top UK Cities", href: "/top-uk-cities" },
    { label: "Blog", href: "/blog" },
    { label: "News & Insights", href: "/news-insights" },
  ],
  company: [
    { label: "About Us", href: "/about-us" },
    { label: "Contact Us", href: "/contact-us" },
    { label: "Terms of Service", href: "/terms-of-service" },
    { label: "Privacy Policy", href: "/privacy-policy" },
  ],
};
