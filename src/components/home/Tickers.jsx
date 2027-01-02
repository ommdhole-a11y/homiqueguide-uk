import Link from "next/link";
import { BadgeCheck, TrendingDown, TrendingUp } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

// Both strips hold the list twice so the loop has no gap. The copy is hidden
// from screen readers and the keyboard.
function Strip({ className, label, children }) {
  return (
    <div className={`hm-strip ${className}`} data-scene>
      <div className="hm-loop"><ul aria-label={label}>{children(false)}</ul><ul aria-hidden="true">{children(true)}</ul></div>
    </div>
  );
}

export function CityTicker({ cities }) {
  return (
    <Strip className="hm-strip-dark" label="Average house prices by city, October 2026">
      {(copy) => cities.map((c) => {
        const Icon = c.change < 0 ? TrendingDown : TrendingUp;
        return (
          <li key={c.slug}>
            <Link href={`/top-uk-cities/${c.slug}`} tabIndex={copy ? -1 : undefined}>
              <b>{c.name}</b> {formatCurrency(c.price)} <span><Icon aria-hidden="true" />{c.change > 0 ? "+" : ""}{c.change}%</span>
            </Link>
          </li>
        );
      })}
    </Strip>
  );
}

const SOURCES = ["Office for National Statistics", "HM Land Registry", "GOV.UK", "Revenue Scotland", "Welsh Revenue Authority", "mygov.scot", "nidirect"];

export function SourceStrip() {
  return (
    <Strip className="hm-strip-light" label="Official sources we use">
      {() => SOURCES.map((s) => <li key={s}><BadgeCheck aria-hidden="true" /> {s}</li>)}
    </Strip>
  );
}
