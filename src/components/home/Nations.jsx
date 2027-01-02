import { Landmark, ScrollText } from "lucide-react";
import { Reveal } from "./Motion";

const petals = (n, draw) => Array.from({ length: n }, (_, i) => <g key={i} transform={`rotate(${(360 / n) * i})`}>{draw}</g>);

// National flowers, drawn simply.
const ROSE = <>{petals(5, <path d="M0 0C-17-9-15-31 0-30 15-31 17-9 0 0Z" fill="#fb7185" stroke="#be123c" strokeWidth="1.5" />)}{petals(5, <path d="M0 0C-8-4-7-15 0-15 7-15 8-4 0 0Z" fill="#fff1f2" />)}<circle r="5" fill="#fbbf24" /></>;
const THISTLE = <>{[-28, -14, 0, 14, 28].map((a) => <path key={a} d="M0-2 -4-30 0-25 4-30Z" fill="#c084fc" transform={`rotate(${a})`} />)}<path d="M-14 4C-16-8 16-8 14 4 14 18 6 24 0 24S-14 18-14 4Z" fill="#34d399" stroke="#047857" strokeWidth="1.5" /><path d="M-10 4 0 14 10 4M-8 13 0 21 8 13" stroke="#047857" strokeWidth="1.5" fill="none" /></>;
const DAFFODIL = <>{petals(6, <path d="M0 0C-12-10-8-28 0-32 8-28 12-10 0 0Z" fill="#fde047" stroke="#ca8a04" strokeWidth="1.5" />)}<circle r="11" fill="#fb923c" stroke="#c2410c" strokeWidth="1.5" /><circle r="5.5" fill="#9a3412" /></>;
const FLAX = <>{petals(5, <path d="M0 0C-18-8-16-28 0-31 16-28 18-8 0 0Z" fill="#60a5fa" stroke="#1d4ed8" strokeWidth="1.5" />)}{petals(5, <path d="M0-4V-20" stroke="#1d4ed8" strokeWidth="1" />)}<circle r="6" fill="#fef9c3" /></>;

const NATIONS = [
  { name: "England", flower: ROSE, tax: "Stamp Duty Land Tax", free: "£125,000", firstTime: "£300,000 for first-time buyers, on homes up to £500,000", rule: "No end date on private tenancies since May 2026, and no eviction without a legal reason." },
  { name: "Scotland", flower: THISTLE, tax: "Land and Buildings Transaction Tax", free: "£145,000", firstTime: "£175,000 for first-time buyers", rule: "Sellers provide a Home Report, and a sale binds once missives are concluded." },
  { name: "Wales", flower: DAFFODIL, tax: "Land Transaction Tax", free: "£225,000", firstTime: "No separate first-time buyer relief", rule: "Tenants get an occupation contract, with a written statement from the landlord." },
  { name: "Northern Ireland", flower: FLAX, tax: "Stamp Duty Land Tax", free: "£125,000", firstTime: "£300,000 for first-time buyers, on homes up to £500,000", rule: "Same purchase tax as England, but its own tenancy law and deposit schemes." },
];

export default function Nations() {
  return (
    <section className="hm-nations" data-scene>
      <span className="hm-glow hm-loop" aria-hidden="true" />
      <div className="container-site relative py-16 lg:py-20">
        <Reveal><h2 className="hm-h2 !text-white">Four nations, different rules</h2><p className="hm-lead !text-indigo-200">Advice written for London can be wrong in Glasgow or Cardiff. Check the nation first.</p></Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {NATIONS.map((n, i) => (
            <Reveal key={n.name} delay={i * 0.08} className="h-full">
              <article className="hm-nation">
                <svg viewBox="-40 -40 80 80" aria-hidden="true"><g className="hm-sway hm-loop" style={{ animationDelay: `${i * -1.3}s` }}>{n.flower}</g></svg>
                <h3>{n.name}</h3>
                <p className="mt-4 text-sm text-indigo-200">{n.tax}</p>
                <p className="mt-1 text-white"><strong className="font-display text-3xl font-semibold">{n.free}</strong><br />before tax starts</p>
                <p className="mt-4 flex gap-2.5 text-sm leading-6"><Landmark aria-hidden="true" />{n.firstTime}</p>
                <p className="mt-3 flex gap-2.5 text-sm leading-6"><ScrollText aria-hidden="true" />{n.rule}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
