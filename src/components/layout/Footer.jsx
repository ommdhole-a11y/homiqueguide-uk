import Link from "next/link";
import RegionLinks from "./RegionLinks";
import { CookieSettingsButton } from "@/components/consent/CookieConsent";
import { Mail, Phone } from "lucide-react";
import { footerNav } from "@/data/navigation";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="container-site py-12 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-flex items-center gap-2" aria-label="Homique UK home">
              <img src="/logo.svg" alt="Homique" width="172" height="56" className="h-12 w-auto" loading="lazy" />
              <span className="rounded-md bg-primary-light px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-primary">UK</span>
            </Link>
            <p className="text-sm leading-relaxed text-muted">
              Your trusted guide to buying, selling, renting, and investing in
              UK property. Expert advice, tools, and city insights.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-heading">
              Advisor
            </h3>
            <ul className="space-y-2">
              {footerNav.advisor.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-heading">
              Resources
            </h3>
            <ul className="space-y-2">
              {footerNav.resources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-heading">
              Contact
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:contact@homiqueguide.com"
                  className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-primary"
                >
                  <Mail className="h-4 w-4" />
                  contact@homiqueguide.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+442071234567"
                  className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-primary"
                >
                  <Phone className="h-4 w-4" />
                  +44 20 7123 4567
                </a>
              </li>
              {footerNav.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <RegionLinks />

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 sm:flex-row">
          <p className="text-sm text-muted">
            &copy; {year} HomiqueGuide UK. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <Link
              href="/terms-of-service"
              className="text-sm text-muted transition-colors hover:text-primary"
            >
              Terms of Service
            </Link>
            <Link
              href="/privacy-policy"
              className="text-sm text-muted transition-colors hover:text-primary"
            >
              Privacy Policy
            </Link>
            <CookieSettingsButton className="text-sm text-muted transition-colors hover:text-primary" />
          </div>
        </div>
      </div>
    </footer>
  );
}
