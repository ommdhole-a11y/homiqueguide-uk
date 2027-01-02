"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ChevronDown, House, KeyRound, Menu, Tag, TrendingUp, X } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { cn } from "@/lib/utils";

const ICONS = { Buying: KeyRound, Selling: Tag, Renting: House, Investing: TrendingUp };

// One Advisor guide in the menu: icon, name and what it covers.
function GuideLink({ item, current, onClick }) {
  const Icon = ICONS[item.label];
  return (
    <Link href={item.href} onClick={onClick} aria-current={current ? "page" : undefined} className={cn("group/link flex items-center gap-3.5 rounded-xl p-3 transition-colors hover:bg-primary-light", current && "bg-primary-light")}>
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 text-white shadow-[0_10px_18px_-10px_rgba(67,56,202,.9)] transition-transform duration-300 group-hover/link:-rotate-6 group-hover/link:scale-105"><Icon className="h-5 w-5" aria-hidden="true" /></span>
      <span className="min-w-0">
        <span className="block text-base font-semibold leading-6 text-heading group-hover/link:text-primary">{item.label}</span>
        <span className="block text-sm leading-5 text-body">{item.text}</span>
      </span>
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [advisorOpen, setAdvisorOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="container-site flex h-16 items-center justify-between lg:h-18">
        <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="Homique UK home">
          <img src="/logo.svg" alt="Homique" width="148" height="48" className="h-10 w-auto sm:h-11" />
          <span className="rounded-md bg-primary-light px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-primary">UK</span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex">
          {mainNav.map((item) =>
            item.children ? (
              <div key={item.href} className="relative group">
                <Link
                  href={item.href}
                  className="flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-body transition-colors hover:bg-primary-light hover:text-primary"
                >
                  {item.label}
                  <ChevronDown className="h-4 w-4" />
                </Link>
                <div className="invisible absolute -left-40 top-full z-50 w-[46rem] translate-y-1 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="grid grid-cols-[1fr_15rem] gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-[0_30px_60px_-24px_rgba(30,27,75,.45)]">
                    <div className="grid content-center gap-1">
                      {item.children.map((child) => <GuideLink key={child.href} item={child} current={pathname === child.href} />)}
                    </div>
                    <Link href={item.href} className="group/hub relative isolate flex flex-col justify-end overflow-hidden rounded-xl p-4 text-white">
                      <img src="/images/scenes/couple-keys-800.webp" alt="" width="800" height="450" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover object-[82%_30%] transition-transform duration-500 group-hover/hub:scale-105" />
                      <span className="absolute inset-0 -z-10 bg-gradient-to-t from-[#14123a] via-[#14123a]/70 to-transparent" />
                      <span className="text-lg font-bold leading-6">Not sure where to start?</span>
                      <span className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold">Open the Advisor <ArrowRight className="h-4 w-4 transition-transform group-hover/hub:translate-x-1" aria-hidden="true" /></span>
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-body transition-colors hover:bg-primary-light hover:text-primary"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden xl:block">
          <Link href="/contact-us" className="btn-primary">
            Get in Touch
          </Link>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-body hover:bg-slate-100 xl:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <div
        className={cn(
          "border-t border-slate-200 bg-white xl:hidden",
          mobileOpen ? "block" : "hidden"
        )}
      >
        <nav className="container-site space-y-1 py-4">
          {mainNav.map((item) =>
            item.children ? (
              <div key={item.href}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-body hover:bg-primary-light"
                  onClick={() => setAdvisorOpen(!advisorOpen)}
                  aria-expanded={advisorOpen}
                >
                  {item.label}
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform",
                      advisorOpen && "rotate-180"
                    )}
                  />
                </button>
                {advisorOpen && (
                  <div className="grid gap-1 pb-3 pt-1 sm:grid-cols-2">
                    {item.children.map((child) => <GuideLink key={child.href} item={child} current={pathname === child.href} onClick={() => setMobileOpen(false)} />)}
                    <Link href={item.href} onClick={() => setMobileOpen(false)} className="mx-3 mt-1 flex items-center justify-between rounded-xl border border-primary/25 px-4 py-3 text-base font-semibold text-primary hover:bg-primary-light sm:col-span-2">Open the Advisor <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-body hover:bg-primary-light hover:text-primary"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            )
          )}
          <Link
            href="/contact-us"
            className="btn-primary mt-3 w-full"
            onClick={() => setMobileOpen(false)}
          >
            Get in Touch
          </Link>
        </nav>
      </div>
    </header>
  );
}
