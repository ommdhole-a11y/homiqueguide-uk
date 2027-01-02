import { absUrl, withSeo, JsonLd, breadcrumbLd } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight, Calculator, Clock, House, KeyRound, Mail, MapPin, MapPinned, Phone, Users } from "lucide-react";
import { GuideHero, Scene } from "@/components/guide/Guide";
import ContactForm from "@/components/forms/ContactForm";
import FaqWithGuide from "@/components/faq/FaqWithGuide";
import { getContact, withAdminFaqs } from "@/lib/siteContent";
import { pageFaqs } from "@/data/pageFaqs";
import "@/components/guide/pages.css";

export const metadata = withSeo("/contact-us", {
  title: "Contact Us",
  description:
    "Ask about a HomiqueGuide UK guide or calculator, report a mistake or send a general enquiry by form or email.",
});

const HELP = [["How does buying a home work?", "/advisor/buying#steps", House], ["What are my rights as a tenant?", "/advisor/renting", KeyRound], ["What would my mortgage cost?", "/calculators/mortgage", Calculator], ["How do cities compare?", "/top-uk-cities", MapPinned], ["Who runs this site?", "/about-us", Users]];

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
    <div className="pg">
      <JsonLd data={[{ "@type": "ContactPage", name: "Contact HomiqueGuide", url: absUrl("/contact-us"), about: { "@id": "https://homiqueguide.com/#organization" } }, breadcrumbLd([["Contact Us", "/contact-us"]])]} />
      <GuideHero crumbs={[["Contact Us", "/contact-us"]]} title="Get in touch" lead="Ask about a guide, report a mistake or send a general enquiry. Please do not send bank details or ID through the form." scene="agent" />
      <section className="pg-contact container-site">
        <div className="pg-contact-photo">
          <Scene name="arches" sizes="(min-width: 900px) 520px, 100vw" />
          <ul>
            {contactInfo(contact).map((item) => (
              <li key={item.label}><span className="gd-icon"><item.icon aria-hidden="true" /></span><span>{item.label}{item.href ? <a href={item.href}>{item.value}</a> : <strong>{item.value}</strong>}</span></li>
            ))}
          </ul>
        </div>
        <div>
          <ContactForm />
        </div>
      </section>

      <section className="pg-before container-site">
        <div><h2>Before you write</h2><p>These pages answer the questions people ask most. If a tenancy or a sale has gone wrong, Citizens Advice can look at your own case for free.</p></div>
        <ul>{HELP.map(([name, href, Icon]) => <li key={href}><Link href={href}><Icon aria-hidden="true" /> {name} <ArrowRight aria-hidden="true" /></Link></li>)}</ul>
      </section>
      <FaqWithGuide faqs={faqs} />
    </div>
  );
}
