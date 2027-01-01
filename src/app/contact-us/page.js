import { absUrl, withSeo, JsonLd, breadcrumbLd } from "@/lib/seo";
import { Mail, Clock, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import ContactForm from "@/components/forms/ContactForm";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { getContact, withAdminFaqs } from "@/lib/siteContent";
import { pageFaqs } from "@/data/pageFaqs";

export const metadata = withSeo("/contact-us", {
  title: "Contact Us",
  description:
    "Get in touch with the HomiqueGuide UK team for property advice and enquiries.",
});

const contactInfo = ({ email, phone, tel, address }) => [
  {
    icon: Mail,
    label: "Email",
    value: email,
    href: `mailto:${email}`,
  },
  ...(phone ? [{ icon: Phone, label: "Phone", value: phone, href: `tel:${tel}` }] : []),
  ...(address ? [{ icon: MapPin, label: "Address", value: address }] : []),
  {
    icon: Clock,
    label: "Hours",
    value: "Mon–Fri, 9:00–17:30 GMT",
  },
];

export default async function ContactPage() {
  const [contact, faqs] = await Promise.all([getContact(), withAdminFaqs(pageFaqs.contact)]);
  return (
    <>
      <JsonLd data={[{ "@type": "ContactPage", name: "Contact HomiqueGuide", url: absUrl("/contact-us"), about: { "@id": "https://homiqueguide.com/#organization" } }, breadcrumbLd([["Contact Us", "/contact-us"]])]} />
      <PageHero
        subtitle="Contact"
        title="Get in Touch"
        description="Have a question about UK property? We'd love to hear from you. Fill in the form below or use our contact details."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact Us", href: "/contact-us" },
        ]}
      />

      <section className="container-site py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h2 className="mb-6 text-xl font-semibold text-heading">
              Contact Information
            </h2>
            <ul className="space-y-6">
              {contactInfo(contact).map((item) => (
                <li key={item.label} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-light">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-heading">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-sm text-body hover:text-primary"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm text-body">{item.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </section>
      <FaqWithGuide faqs={faqs} />
    </>
  );
}
