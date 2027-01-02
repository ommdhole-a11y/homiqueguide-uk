import Link from "next/link";
import { ArrowUpRight, Banknote, Camera, FileCheck2, Gavel, Handshake, House, KeyRound, Percent, PiggyBank, Scale, Search, ShieldCheck, Tag, TrendingUp } from "lucide-react";
import { SectionHead, StreetMap } from "./Scenes";
import { photoSet } from "@/lib/photos";
import { Reveal } from "./Motion";

const CARDS = [
  { slug: "buying", title: "Buying", icon: KeyRound, image: "brick-apartments", size: [1100, 619], text: "Seven steps from a budget to a front door, with the tax in each nation and the mistakes that cost buyers most.", points: [[PiggyBank, "Deposit"], [Search, "Survey"], [FileCheck2, "Contracts"]], wide: true },
  { slug: "renting", title: "Renting", icon: House, image: "renter-with-laptop", size: [900, 719], text: "What changed in England in May 2026, and how to protect your deposit from day one.", points: [[ShieldCheck, "Deposit cover"], [Camera, "Day-one photos"]] },
  { slug: "selling", title: "Selling", icon: Tag, image: "agent-and-homeowner", size: [900, 754], text: "Set a price from sold homes, get the paperwork ready and choose an agent on evidence.", points: [[Handshake, "Agent"], [Banknote, "Fees"]] },
  { slug: "investing", title: "Letting", icon: TrendingUp, image: "property-review", size: [900, 533], text: "Work out yield, tax and the landlord rules before you commit to a buy-to-let.", points: [[Percent, "Yield"], [Scale, "Tax"], [Gavel, "Landlord rules"]], wide: true },
];

export default function Journeys() {
  return (
    <section className="hm-plan" data-scene>
      <StreetMap />
      <div className="container-site relative py-16 lg:py-20">
      <SectionHead art="sign" title="What are you planning?" lead="Pick your move. Each guide puts the steps in order and shows what they cost." />
      <div className="mt-12 grid gap-6 lg:grid-cols-12">
        {CARDS.map(({ slug, title, icon: Icon, image, size, text, points, wide }, i) => (
          <Reveal key={slug} delay={(i % 2) * 0.1} className={wide ? "lg:col-span-7" : "lg:col-span-5"}>
            <Link href={`/advisor/${slug}`} className="hm-journey group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/images/home/${image}.webp`} srcSet={photoSet(`/images/home/${image}.webp`, size[0])} sizes={`(min-width: 1024px) ${Math.max(wide ? 700 : 495, Math.round((432 * size[0]) / size[1]))}px, max(92vw, ${Math.round((384 * size[0]) / size[1])}px)`} alt="" width={size[0]} height={size[1]} loading="lazy" decoding="async" />
              <span className="hm-journey-go"><ArrowUpRight aria-hidden="true" /></span>
              <div className="hm-journey-text">
                <span className="hm-journey-icon"><Icon aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{text}</p>
                <ul>{points.map(([P, label]) => <li key={label}><P aria-hidden="true" /> {label}</li>)}</ul>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
    </section>
  );
}
