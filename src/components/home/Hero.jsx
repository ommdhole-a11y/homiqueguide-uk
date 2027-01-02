import Link from "next/link";
import { ArrowRight, BadgePercent, Calculator, House, KeyRound, MapPinned, PoundSterling, ScrollText, TrendingUp } from "lucide-react";
import { UK_AVERAGE } from "@/data/cityGuide";
import { formatCurrency } from "@/lib/utils";
import { Scene } from "@/components/guide/Guide";
import Photo from "@/components/ui/Photo";
import { photoSet } from "@/lib/photos";
import { PauseLoops } from "./Motion";

const ORBIT = [PoundSterling, KeyRound, BadgePercent, House];

export default function Hero() {
  return (
    <section className="hm-hero" data-scene data-live>
      <div className="hm-backdrop"><Scene name="townhouses" first decorative /></div>
      <div className="container-site relative z-10 grid items-center gap-24 pb-20 pt-12 lg:gap-12 lg:grid-cols-[1.08fr_1fr] lg:pb-24 lg:pt-16">
        <div className="hm-enter">
          <h1 className="max-w-[14ch] font-display text-[2.4rem] font-extrabold leading-[1.1] text-white text-balance sm:text-[3.4rem] xl:text-[4.1rem]">
            UK property, with the real costs up front
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-indigo-100">
            Free, plain-English guides to buying, selling, renting and letting. Every price, rent and tax rate is checked against official figures.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="#property-tax" className="hm-btn hm-btn-light group">
              <Calculator className="h-5 w-5" aria-hidden="true" /> Work out your tax
            </Link>
            <Link href="/advisor" className="hm-btn hm-btn-ghost group">
              Read the guides <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium text-indigo-100">
            <li className="flex items-center gap-2"><ScrollText className="h-5 w-5 text-amber-300" aria-hidden="true" /> Official figures</li>
            <li className="flex items-center gap-2"><MapPinned className="h-5 w-5 text-amber-300" aria-hidden="true" /> All four UK nations</li>
            <li className="flex items-center gap-2"><PoundSterling className="h-5 w-5 text-amber-300" aria-hidden="true" /> No commission, ever</li>
          </ul>
        </div>

        <div className="hm-portrait">
          <div className="hm-orbit hm-loop" aria-hidden="true">
            {ORBIT.map((Icon, i) => (
              <span key={i} style={{ "--a": `${i * 90 + 20}deg` }}><i className="hm-loop"><Icon /></i></span>
            ))}
          </div>
          <div className="hm-arch">
            <Photo src="/images/home/couple-with-keys.webp" srcSet={photoSet("/images/home/couple-with-keys.webp", 880)} sizes="(min-width: 1024px) 540px, 410px" alt="A couple outside a red-brick terraced house, one of them holding up a door key" width="880" height="881" loading="lazy" />
          </div>
          <div className="hm-float hm-loop left-0 top-[3%] sm:-left-10">
            <span className="hm-icon"><House aria-hidden="true" /></span>
            <p><small>Average UK home</small><strong>{formatCurrency(UK_AVERAGE.price)}</strong></p>
            <span className="hm-up"><TrendingUp className="h-3.5 w-3.5" aria-hidden="true" /> {UK_AVERAGE.change}% in a year</span>
          </div>
          <div className="hm-float hm-float-b hm-loop -bottom-3 right-0 sm:-right-3">
            <span className="hm-icon"><KeyRound aria-hidden="true" /></span>
            <p><small>Average UK rent</small><strong>{formatCurrency(UK_AVERAGE.rent)} a month</strong></p>
          </div>
          <div className="hm-board" aria-hidden="true"><div className="hm-loop"><b>SOLD</b></div></div>
        </div>
      </div>
      <PauseLoops />
    </section>
  );
}
