import { withSeo } from "@/lib/seo";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";

export const metadata = withSeo("/privacy-policy", {
  title: "Privacy Policy",
  description:
    "Privacy Policy for HomiqueGuide UK — how we collect, use, and protect your personal data under UK GDPR.",
});

const sections = [
  {
    title: "1. Introduction",
    content: [
      "This Privacy Policy explains how HomiqueGuide UK (“we”, “us”, or “our”) collects, uses, stores, and shares personal data when you visit uk.homiqueguide.com or contact us.",
      "We process personal data in accordance with the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018.",
      "For privacy questions or to exercise your rights, contact contact@homiqueguide.com.",
    ],
  },
  {
    title: "2. Data we collect",
    content: [
      "Information you provide: name, email address, phone number, and message content when you use our contact forms or email us.",
      "Technical data: IP address, browser type, device information, referring pages, and usage data collected automatically when you browse the Service.",
      "Cookies and similar technologies: we use one necessary cookie (hq_consent) to remember your cookie choice for 6 months. With your consent we use Google Analytics 4 cookies (_ga and _ga_*, kept for up to 2 years) to understand, in aggregate, which pages are visited and how the site is used; Google Analytics 4 does not store IP addresses. If you are in the UK, the EEA or Switzerland, analytics cookies are only set after you accept them. You can accept, reject or change your choice at any time with the “Cookie settings” link at the bottom of every page, or through your browser settings.",
      "Advertising: we may show ads from Google AdSense. Google and other third-party vendors use cookies to serve ads based on your earlier visits to this and other websites. These cookies are used only if you accept marketing cookies. You can turn off personalised ads at adssettings.google.com, or opt out of many vendors at www.aboutads.info.",
    ],
  },
  {
    title: "3. How we use your data",
    content: [
      "We use personal data to: respond to enquiries; operate, maintain, and improve the Service; analyse site performance and content engagement; protect against misuse or security incidents; and comply with legal obligations.",
      "We do not sell your personal data.",
    ],
  },
  {
    title: "4. Legal bases for processing",
    content: [
      "Depending on the activity, we rely on: your consent (for example, optional cookies or marketing where applicable); performance of a contract or steps prior to a contract (responding to a request you make); legitimate interests (improving our Service, securing our systems, understanding aggregate usage); and legal obligation where the law requires us to process data.",
    ],
  },
  {
    title: "5. Sharing your data",
    content: [
      "We may share data with service providers who help us host the website, send email, or analyse traffic — only as needed to provide those services and under appropriate agreements.",
      "We may disclose data if required by law, regulation, court order, or to protect our rights, users, or the public.",
      "If we transfer personal data outside the UK, we will ensure appropriate safeguards are in place as required by UK data protection law.",
    ],
  },
  {
    title: "6. Retention",
    content: [
      "We keep personal data only for as long as needed for the purposes described in this policy, or as required by law. Contact enquiries are typically retained for up to 24 months unless a longer period is needed to resolve an ongoing matter.",
    ],
  },
  {
    title: "7. Your rights",
    content: [
      "Under UK GDPR you may have the right to: access your personal data; rectify inaccurate data; erase data in certain circumstances; restrict or object to processing; data portability; and withdraw consent where processing is based on consent.",
      "To exercise these rights, email contact@homiqueguide.com. You also have the right to lodge a complaint with the Information Commissioner’s Office (ICO) at ico.org.uk.",
    ],
  },
  {
    title: "8. Security",
    content: [
      "We take reasonable technical and organisational measures to protect personal data. No method of transmission or storage is completely secure, and we cannot guarantee absolute security.",
    ],
  },
  {
    title: "9. Children’s privacy",
    content: [
      "The Service is not directed at children under 16. We do not knowingly collect personal data from children. If you believe a child has provided us with personal data, contact us and we will take appropriate steps to delete it.",
    ],
  },
  {
    title: "10. Changes to this policy",
    content: [
      "We may update this Privacy Policy from time to time. The “Last updated” date at the top of this page will reflect the latest version. Continued use of the Service after changes means you acknowledge the updated policy.",
    ],
  },
  {
    title: "11. Contact",
    content: [
      "HomiqueGuide UK — contact@homiqueguide.com. You can also reach us via our Contact Us page.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        subtitle="Legal"
        title="Privacy Policy"
        description="How HomiqueGuide UK collects, uses, and protects your personal data."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy", href: "/privacy-policy" },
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
              href="/terms-of-service"
              className="font-medium text-primary hover:underline"
            >
              Terms of Service
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
