import { Mail, Phone, MapPin, Clock } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import ContactForm from "@/components/forms/ContactForm";

export const metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the HomiqueGuide UK team for property advice and enquiries.",
};

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@homiqueguide.co.uk",
    href: "mailto:hello@homiqueguide.co.uk",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+44 20 7123 4567",
    href: "tel:+442071234567",
  },
  {
    icon: MapPin,
    label: "Office",
    value: "London, United Kingdom",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon–Fri, 9:00–17:30 GMT",
  },
];

export default function ContactPage() {
  return (
    <>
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
              {contactInfo.map((item) => (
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
    </>
  );
}
