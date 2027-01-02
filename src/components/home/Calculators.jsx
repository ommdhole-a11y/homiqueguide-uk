import { photoSet } from "@/lib/photos";
import Link from "next/link";
import { ArrowRight, BadgePercent, Calculator, House, PoundSterling, TrendingUp } from "lucide-react";
import { calculators } from "@/data/calculators";
import { Reveal } from "./Motion";

// Small moving pictures of what each calculator does. They show no real figures.
export const ART = {
  mortgage: <svg viewBox="0 0 120 80"><circle cx="60" cy="40" r="28" className="hm-ring" /><circle cx="60" cy="40" r="28" className="hm-ring-fill hm-loop" pathLength="100" /><path d="M48 43 60 32l12 11M51 41v11h18V41" className="hm-line" /></svg>,
  roi: <svg viewBox="0 0 120 80">{[16, 28, 24, 40, 54].map((h, i) => <rect key={i} x={14 + i * 20} y={70 - h} width="12" height={h} rx="3" className="hm-grow hm-loop" style={{ animationDelay: `${i * 0.18}s` }} />)}<path d="M12 50 34 38l20 5 22-18 28-15" className="hm-line hm-trace hm-loop" pathLength="100" /></svg>,
  "uk-income-tax": <svg viewBox="0 0 120 80">{[["#ddd6fe", 0], ["#a78bfa", 1], ["#7c3aed", 2], ["#4c1d95", 3]].map(([c, i]) => <rect key={i} x="26" y={58 - i * 15} width="68" height="12" rx="3" fill={c} className="hm-stack hm-loop" style={{ animationDelay: `${i * 0.25}s` }} />)}</svg>,
};
const TEXT = {
  mortgage: "See the monthly payment, the total interest and what the loan really costs.",
  roi: "Set rent against costs to find the return a buy-to-let leaves you.",
  "uk-income-tax": "Estimate the tax on your salary, for a monthly budget you can trust.",
};
const ORBIT = [PoundSterling, BadgePercent, House, Calculator, TrendingUp];

export default function Calculators() {
  const list = ["mortgage", "roi", "uk-income-tax"].map((s) => calculators.find((c) => c.slug === s)).filter(Boolean);
  return (
    <section className="hm-calcs" data-scene>
      <div className="container-site grid items-end gap-10 pt-20 lg:grid-cols-[1fr_1.35fr] lg:pt-24">
        <div className="hm-adviser order-2 lg:order-1">
          <div className="hm-orbit hm-orbit-dark hm-loop" aria-hidden="true">{ORBIT.map((Icon, i) => <span key={i} style={{ "--a": `${i * 72}deg` }}><i className="hm-loop"><Icon /></i></span>)}</div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/home/woman-with-tablet.webp" srcSet={photoSet("/images/home/woman-with-tablet.webp", 620)} sizes="385px" alt="A woman in a lilac blazer sitting on a stool with a tablet" width="620" height="930" loading="lazy" decoding="async" />
        </div>
        <div className="order-1 pb-4 lg:order-2 lg:pb-24">
          <Reveal><h2 className="hm-h2">Do the sums before you view</h2><p className="hm-lead">Three free calculators. No sign-up, and nothing to download.</p></Reveal>
          <div className="mt-9 space-y-4">
            {list.map((c, i) => (
              <Reveal key={c.slug} from="right" delay={i * 0.1}>
                <Link href={`/calculators/${c.slug}`} className="hm-calc group">
                  <span className="hm-art" aria-hidden="true">{ART[c.slug]}</span>
                  <span><h3>{c.title}</h3><p>{TEXT[c.slug]}</p></span>
                  <span className="hm-go"><ArrowRight aria-hidden="true" /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
