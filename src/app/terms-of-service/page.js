import { withSeo } from "@/lib/seo";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";

export const metadata = withSeo("/terms-of-service", {
  title: "Terms of Service",
  description:
    "Terms of Service for HomiqueGuide UK — rules governing your use of our property guides, tools, and website.",
});

const sections = [
  {
    title: "1. About these terms",
    content: [
      "These Terms of Service (“Terms”) govern your access to and use of the HomiqueGuide UK website at uk.homiqueguide.com and any related tools, calculators, guides, and content (together, the “Service”).",
      "By accessing or using the Service, you agree to be bound by these Terms. If you do not agree, please do not use the Service.",
      "HomiqueGuide UK is operated from the United Kingdom. These Terms are governed by the laws of England and Wales, without prejudice to mandatory consumer protections that may apply in Scotland, Northern Ireland, or your place of residence.",
    ],
  },
  {
    title: "2. Who we are",
    content: [
      "References to “HomiqueGuide”, “we”, “us”, or “our” mean HomiqueGuide UK. For questions about these Terms, contact us at contact@homiqueguide.com or +44 20 7123 4567.",
    ],
  },
  {
    title: "3. Informational purpose only",
    content: [
      "The Service provides general information, educational content, city insights, and illustrative calculators related to UK residential property. Nothing on the Service constitutes legal, financial, tax, mortgage, or investment advice.",
      "Property decisions depend on your personal circumstances and local rules across England, Scotland, Wales, and Northern Ireland. You should obtain independent professional advice (for example from a solicitor, licensed conveyancer, mortgage adviser, or chartered surveyor) before acting on any information.",
      "Calculator results are estimates only and may not reflect actual stamp duty, mortgage costs, yields, or tax outcomes.",
    ],
  },
  {
    title: "4. Eligibility and acceptable use",
    content: [
      "You must use the Service only for lawful purposes and in a way that does not infringe the rights of others or restrict their use of the Service.",
      "You agree not to: scrape or harvest content systematically without our prior written consent; attempt to disrupt or compromise the Service; upload malware or harmful code; misrepresent your identity; or use the Service to send unsolicited marketing.",
    ],
  },
  {
    title: "5. Intellectual property",
    content: [
      "All content on the Service — including text, graphics, logos, layouts, and software — is owned by HomiqueGuide UK or its licensors and is protected by UK and international intellectual property laws.",
      "You may view and print pages for your personal, non-commercial use. You must not copy, modify, distribute, or commercially exploit our content without prior written permission, except where permitted by law (such as fair dealing).",
    ],
  },
  {
    title: "6. Third-party links and services",
    content: [
      "The Service may contain links to third-party websites or tools. We do not control and are not responsible for their content, policies, or practices. Following a link is at your own risk.",
    ],
  },
  {
    title: "7. Disclaimer of warranties",
    content: [
      "The Service is provided on an “as is” and “as available” basis. To the fullest extent permitted by law, we disclaim all warranties, whether express or implied, including accuracy, completeness, merchantability, and fitness for a particular purpose.",
      "We do not warrant that the Service will be uninterrupted, error-free, or free of harmful components, or that property market data will always be current.",
    ],
  },
  {
    title: "8. Limitation of liability",
    content: [
      "Nothing in these Terms excludes or limits liability for death or personal injury caused by negligence, fraud or fraudulent misrepresentation, or any other liability that cannot be excluded under English law.",
      "Subject to the above, we shall not be liable for any indirect, incidental, special, consequential, or punitive losses, or for loss of profits, data, goodwill, or business opportunity arising from your use of the Service.",
      "Our total aggregate liability arising out of or in connection with the Service shall not exceed £100.",
    ],
  },
  {
    title: "9. Privacy",
    content: [
      "How we collect and use personal data is described in our Privacy Policy. By using the Service, you acknowledge that policy.",
    ],
  },
  {
    title: "10. Changes to the Service and Terms",
    content: [
      "We may update, suspend, or discontinue any part of the Service at any time. We may also revise these Terms. The “Last updated” date at the top of this page will change when we do. Continued use after changes means you accept the revised Terms.",
    ],
  },
  {
    title: "11. Contact",
    content: [
      "For questions about these Terms, email contact@homiqueguide.com or write via our Contact Us page.",
    ],
  },
];

export default function TermsOfServicePage() {
  return (
    <>
      <PageHero
        subtitle="Legal"
        title="Terms of Service"
        description="Please read these terms carefully before using HomiqueGuide UK."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms of Service", href: "/terms-of-service" },
        ]}
      />

      <section className="container-site py-16 lg:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="mb-10 text-sm text-muted">Last updated: 26 July 2026</p>

          <div className="space-y-10">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="mb-4 font-display text-xl font-bold text-heading">
                  {section.title}
                </h2>
                <div className="space-y-3 text-body leading-relaxed">
                  {section.content.map((paragraph) => (
                    <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-12 text-body leading-relaxed">
            See also our{" "}
            <Link
              href="/privacy-policy"
              className="font-medium text-primary hover:underline"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
