"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Banknote, Building, Building2, House, KeyRound, MapPin, TrendingDown, TrendingUp, Warehouse } from "lucide-react";
import { photoSet } from "@/lib/photos";
import { cn, formatCurrency } from "@/lib/utils";

const METRICS = [
  { id: "price", label: "Average price", icon: House },
  { id: "rent", label: "Monthly rent", icon: KeyRound },
];
const TYPES = [["detached", "Detached", House], ["semi", "Semi-detached", Warehouse], ["terraced", "Terraced", Building], ["flat", "Flat", Building2]];

// cities: [{ slug, name, region, rentArea, price, rent, change, pay, byType }]; uk: { price, rent }
export default function CityExplorer({ cities, uk }) {
  const [metric, setMetric] = useState("price");
  const [slug, setSlug] = useState("manchester");
  const sorted = [...cities].sort((a, b) => b[metric] - a[metric]);
  const top = sorted[0][metric];
  const city = cities.find((c) => c.slug === slug);
  const typeTop = Math.max(...Object.values(city.byType));
  const Trend = city.change < 0 ? TrendingDown : TrendingUp;

  return (
    <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_1fr]">
      <div className="hm-panel">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div role="group" aria-label="Figure to compare" className="hm-tabs">
            {METRICS.map(({ id, label, icon: Icon }) => (
              <button key={id} type="button" aria-pressed={metric === id} onClick={() => setMetric(id)}><Icon aria-hidden="true" /> {label}</button>
            ))}
          </div>
          <p className="flex items-center gap-2 text-sm text-body"><i className="hm-avg-key" aria-hidden="true" /> UK average {formatCurrency(uk[metric])}</p>
        </div>
        <div className="hm-bars">
          {sorted.map((c) => (
            <button key={c.slug} type="button" aria-pressed={c.slug === slug} onClick={() => setSlug(c.slug)} className="hm-bar">
              <span>{c.name}</span>
              <span className="hm-track"><i style={{ width: `${(c[metric] / top) * 100}%` }} /><em style={{ left: `${(uk[metric] / top) * 100}%` }} /></span>
              <b>{formatCurrency(c[metric])}</b>
            </button>
          ))}
        </div>
        <p className="mt-5 text-sm text-muted">Prices: October 2026. Rents: November 2026. Edinburgh rent covers Lothian, and Glasgow rent covers Greater Glasgow. Source: ONS and HM Land Registry.</p>
      </div>

      <div className="hm-citycard" key={city.slug}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/home/pastel-terraces.webp" srcSet={photoSet("/images/home/pastel-terraces.webp", 800)} sizes="630px" alt="" width="800" height="753" loading="lazy" decoding="async" />
        <div className="relative p-6 sm:p-8">
          <p className="flex items-center gap-2 text-sm text-indigo-200"><MapPin className="h-4 w-4" aria-hidden="true" /> {city.region}</p>
          <h3 className="mt-1 font-display text-4xl font-semibold text-white">{city.name}</h3>
          <div className="mt-5 grid grid-cols-2 gap-3 text-white">
            <p className="hm-stat"><Trend aria-hidden="true" /><strong>{city.change > 0 ? "+" : ""}{city.change}%</strong> price in a year</p>
            <p className="hm-stat"><Banknote aria-hidden="true" /><strong>{formatCurrency(city.pay)}</strong> typical full-time pay</p>
          </div>
          <h4 className="mt-6 text-base font-semibold !text-white">Average price by type of home</h4>
          <dl className="mt-3 space-y-3">
            {TYPES.map(([key, label, Icon], i) => (
              <div key={key} className="hm-type">
                <dt><Icon aria-hidden="true" /> {label}</dt><dd>{formatCurrency(city.byType[key])}<i style={{ width: `${(city.byType[key] / typeTop) * 100}%`, animationDelay: `${i * 80}ms` }} /></dd>
              </div>
            ))}
          </dl>
          <Link href={`/top-uk-cities/${city.slug}`} className={cn("hm-btn hm-btn-light group mt-7 w-full justify-center")}>
            Open the {city.name} guide <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
