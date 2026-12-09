"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, Home } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { cn } from "@/lib/utils";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [advisorOpen, setAdvisorOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="container-site flex h-16 items-center justify-between lg:h-18">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Home className="h-5 w-5 text-white" />
          </div>
          <span className="font-display text-xl font-semibold text-heading">
            HomiqueGuide
          </span>
          <span className="hidden rounded-md bg-primary-light px-2 py-0.5 text-xs font-medium text-primary sm:inline">
            UK
          </span>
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
                <div className="invisible absolute left-0 top-full z-50 min-w-[200px] rounded-xl border border-slate-200 bg-white py-2 opacity-0 shadow-lg transition-all group-hover:visible group-hover:opacity-100">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block px-4 py-2 text-sm text-body hover:bg-primary-light hover:text-primary"
                    >
                      {child.label}
                    </Link>
                  ))}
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
                  <div className="ml-4 space-y-1 pb-2">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block rounded-lg px-3 py-2 text-sm text-muted hover:bg-primary-light hover:text-primary"
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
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
