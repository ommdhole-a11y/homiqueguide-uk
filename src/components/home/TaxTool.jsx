"use client";

import { useState } from "react";
import { Building2, House, KeyRound } from "lucide-react";
import { TAX_NATIONS, nationTax } from "@/lib/propertyTax";
import { formatCurrency } from "@/lib/utils";

const BUYERS = [
  { id: "first", label: "First home", icon: KeyRound },
  { id: "mover", label: "Moving home", icon: House },
  { id: "additional", label: "Extra home", icon: Building2 },
];
const MIN = 50000, MAX = 1500000;

export default function TaxTool() {
  const [price, setPrice] = useState(350000);
  const [buyer, setBuyer] = useState("first");
  const [nation, setNation] = useState("england");

  const rows = TAX_NATIONS.map((n) => ({ ...n, due: nationTax(price, buyer, n.id) }));
  const top = Math.max(...rows.map((r) => r.due), 1);
  const now = rows.find((r) => r.id === nation);
  const typed = (e) => setPrice(Math.min(20000000, Number(e.target.value.replace(/[^\d]/g, "")) || 0));

  return (
    <div className="hm-tool">
      <form className="p-6 sm:p-9" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="hm-price" className="text-base font-semibold text-heading">Price of the home</label>
        <div className="hm-price"><span aria-hidden="true">£</span><input id="hm-price" inputMode="numeric" autoComplete="off" value={price ? price.toLocaleString("en-GB") : ""} onChange={typed} /></div>
        <input type="range" aria-label="Price of the home" aria-valuetext={formatCurrency(price)} min={MIN} max={MAX} step="5000" value={Math.min(MAX, Math.max(MIN, price))} onChange={(e) => setPrice(Number(e.target.value))} className="hm-range" style={{ "--fill": `${Math.min(100, Math.max(0, ((price - MIN) / (MAX - MIN)) * 100))}%` }} />

        <fieldset className="mt-7">
          <legend className="text-base font-semibold text-heading">What are you buying?</legend>
          <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
            {BUYERS.map(({ id, label, icon: Icon }) => (
              <label key={id} className="hm-choice">
                <input type="radio" name="hm-buyer" checked={buyer === id} onChange={() => setBuyer(id)} />
                <Icon aria-hidden="true" /> {label}
              </label>
            ))}
          </div>
        </fieldset>
      </form>

      <div className="hm-result">
        <p className="text-indigo-200">{now.tax} in {now.name}</p>
        <p key={now.due} className="hm-sum" aria-live="polite">{formatCurrency(now.due)}</p>
        <p className="text-sm text-indigo-200">{price ? ((now.due / price) * 100).toFixed(1) : "0.0"}% of the price</p>

        <p className="mt-7 text-sm font-semibold text-white">The same home in each nation</p>
        <div className="mt-3 space-y-2">
          {rows.map((r) => (
            <button key={r.id} type="button" aria-pressed={r.id === nation} onClick={() => setNation(r.id)} className="hm-nation-row">
              <span>{r.name}</span><b>{formatCurrency(r.due)}</b>
              <i style={{ transform: `scaleX(${r.due / top})` }} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
