"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ChevronDown, Search } from "lucide-react";

const PLANS = [
  ["buy a home to live in", "Read the steps first, then check what the monthly payment would be.", [["The steps to buy", "/advisor/buying#steps"], ["Mortgage calculator", "/calculators/mortgage"]]],
  ["rent a home", "See what you pay up front and how to rent safely before you view.", [["Up-front costs", "/advisor/renting#cost"], ["Rents by city", "/top-uk-cities"]]],
  ["choose between buying and renting", "Set the local rent beside a mortgage payment on a similar home.", [["Prices and rents by city", "/top-uk-cities"], ["Mortgage calculator", "/calculators/mortgage"]]],
  ["sell and buy another home", "Know what your home will sell for before you make an offer on the next one.", [["Set the right price", "/advisor/selling#price"], ["The steps to buy", "/advisor/buying#steps"]]],
  ["sell without buying again", "Get the paperwork ready early, and check whether any tax is due.", [["Paperwork you need", "/advisor/selling#paperwork"], ["Tax when you sell", "/advisor/selling#tax"]]],
  ["let out a home I own", "Check licensing, tenancy rules and tax before you advertise it.", [["Landlord rules", "/advisor/investing#rules"], ["Tax on rent", "/advisor/investing#tax"]]],
  ["buy a home to let", "Work out the yield and the extra purchase tax before you view.", [["How yield works", "/advisor/investing#yield"], ["ROI calculator", "/calculators/roi"]]],
];

export default function StartHere() {
  const [plan, setPlan] = useState(0);
  const [, text, links] = PLANS[plan];
  return (
    <div className="ad-find">
      <div className="ad-find-ask">
        <h2>Where should you start?</h2>
        <label htmlFor="ad-plan">I want to</label>
        <div><Search aria-hidden="true" />
          <select id="ad-plan" value={plan} onChange={(e) => setPlan(Number(e.target.value))}>
            {PLANS.map(([label], i) => <option key={label} value={i}>{label}</option>)}
          </select>
          <ChevronDown aria-hidden="true" />
        </div>
      </div>
      <div className="ad-find-out" aria-live="polite">
        <div key={plan}>
          <p>{text}</p>
          <div>{links.map(([label, href], i) => <Link key={href} href={href} className={`ad-btn ${i ? "ad-btn-line" : "ad-btn-main"}`}>{label} <ArrowRight aria-hidden="true" /></Link>)}</div>
        </div>
      </div>
    </div>
  );
}
