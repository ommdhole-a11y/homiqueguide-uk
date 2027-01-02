"use client";

import { useId, useState } from "react";
import { ClipboardCheck, Ruler } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

const money = (n) => (n < 0 ? `\u2212 ${formatCurrency(-n)}` : formatCurrency(n));

// A typed figure and a slider for the same value.
function Field({ label, value, set, min = 0, max, step, unit = "£" }) {
  const id = useId();
  const [text, setText] = useState(null);
  const shown = text ?? (unit === "£" ? value.toLocaleString("en-GB") : String(value));
  const typed = (e) => {
    const raw = e.target.value.replace(unit === "£" ? /[^\d]/g : /[^\d.]/g, "");
    const n = Math.min(Number(raw) || 0, unit === "£" ? 20000000 : 100);
    setText(unit === "£" ? (raw ? n.toLocaleString("en-GB") : "") : raw);
    set(n);
  };
  return (
    <div className="ad-field">
      <label htmlFor={id}>{label}</label>
      <span className="ad-input">{unit === "£" && <i aria-hidden="true">£</i>}<input id={id} inputMode={unit === "£" ? "numeric" : "decimal"} autoComplete="off" value={shown} onChange={typed} onBlur={() => setText(null)} style={{ width: `${Math.max(shown.length, 2) + 1}ch` }} />{unit === "%" && <i aria-hidden="true">%</i>}</span>
      <input type="range" aria-label={label} aria-valuetext={unit === "£" ? formatCurrency(value) : `${value}%`} min={min} max={max} step={step} value={Math.min(max, Math.max(min, value))} onChange={(e) => { setText(null); set(Number(e.target.value)); }} style={{ "--fill": `${Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100))}%` }} />
    </div>
  );
}

function Result({ label, value, note, bars, children }) {
  const top = Math.max(1, ...bars.map(([, n]) => Math.abs(n)));
  return (
    <div className="ad-result">
      <div aria-live="polite"><p>{label}</p><p key={value} className="ad-big">{value}</p>{note && <p>{note}</p>}</div>
      <dl>
        {bars.map(([name, n, shown]) => <div key={name}><dt>{name}</dt><dd>{shown ?? money(n)}</dd><i aria-hidden="true"><i style={{ transform: `scaleX(${Math.abs(n) / top})` }} /></i></div>)}
      </dl>
      {children}
    </div>
  );
}

// What a seller keeps after the agent and the mortgage.
export function SaleTool() {
  const [price, setPrice] = useState(273000);
  const [fee, setFee] = useState(1.5);
  const [loan, setLoan] = useState(120000);
  const agent = price * (fee / 100) * 1.2;
  const left = price - agent - loan;
  return (
    <div className="ad-tool">
      <form onSubmit={(e) => e.preventDefault()}>
        <Field label="Sale price" value={price} set={setPrice} min={50000} max={1000000} step={1000} />
        <Field label="Agent's fee before VAT" value={fee} set={setFee} max={4} step={0.1} unit="%" />
        <Field label="Mortgage left to repay" value={loan} set={setLoan} max={800000} step={1000} />
      </form>
      <Result label={left < 0 ? "You would be short by" : "You would keep about"} value={formatCurrency(Math.abs(left))} note="before legal fees, removals and any early repayment charge" bars={[["Sale price", price], ["Agent's fee with VAT", agent], ["Mortgage repaid", loan]]} />
    </div>
  );
}

// The most a tenant can be asked for before moving in.
export function RentTool() {
  const [rent, setRent] = useState(1415);
  const [nation, setNation] = useState("England");
  const weeks = rent * 12 >= 50000 ? 6 : 5;
  const scotland = nation === "Scotland";
  const deposit = scotland ? rent * 2 : ((rent * 12) / 52) * weeks;
  return (
    <div className="ad-tool">
      <form onSubmit={(e) => e.preventDefault()}>
        <Field label="Rent a month" value={rent} set={setRent} min={300} max={5000} step={5} />
        <fieldset>
          <legend>Where is the home?</legend>
          <div className="ad-choice">
            {["England", "Scotland"].map((n) => <label key={n}><input type="radio" name="ad-nation" checked={nation === n} onChange={() => setNation(n)} />{n}</label>)}
          </div>
        </fieldset>
      </form>
      <Result label="Have ready before the van" value={formatCurrency(deposit + rent)} note="the most you can be asked for as a deposit, plus one month's rent" bars={[[scotland ? "Two-month deposit" : `${weeks === 6 ? "Six" : "Five"}-week deposit`, deposit], ["First month's rent", rent]]} />
    </div>
  );
}

// Gross and net yield, then what a loan leaves.
export function YieldTool() {
  const [price, setPrice] = useState(200000);
  const [rent, setRent] = useState(1000);
  const [costs, setCosts] = useState(3500);
  const [loan, setLoan] = useState(150000);
  const [rate, setRate] = useState(6);
  const year = rent * 12, interest = loan * (rate / 100), left = year - costs - interest;
  const pct = (n) => (price ? `${((n / price) * 100).toFixed(2).replace(/\.?0+$/, "")}%` : "0%");
  return (
    <div className="ad-tool">
      <form onSubmit={(e) => e.preventDefault()}>
        <Field label="Price of the home" value={price} set={setPrice} min={50000} max={800000} step={5000} />
        <Field label="Rent a month" value={rent} set={setRent} min={300} max={4000} step={25} />
        <Field label="Running costs a year" value={costs} set={setCosts} max={15000} step={100} />
        <Field label="Mortgage" value={loan} set={setLoan} max={600000} step={5000} />
        <Field label="Mortgage rate" value={rate} set={setRate} max={10} step={0.1} unit="%" />
      </form>
      <Result label="Net yield" value={pct(year - costs)} note={`Gross yield ${pct(year)}`} bars={[["Rent for a year", year], ["Running costs", costs], ["Mortgage interest", interest]]}>
        <p className={`ad-left ${left < 0 ? "is-loss" : ""}`}><span>{left < 0 ? "Loss a year before tax" : "Left a year before tax"}</span><b>{money(left)}</b></p>
      </Result>
    </div>
  );
}

const SIGNS = ["It is older, large or run-down", "It has been extended or altered", "It is built in an unusual way", "You are planning major work"];

// Any of the signs points to the fuller survey.
export function SurveyPick() {
  const [on, setOn] = useState([]);
  const full = on.length > 0;
  return (
    <div className="ad-pick">
      <fieldset>
        <legend>Tick anything that is true of the home</legend>
        {SIGNS.map((s) => <label key={s}><input type="checkbox" checked={on.includes(s)} onChange={() => setOn((o) => (o.includes(s) ? o.filter((x) => x !== s) : [...o, s]))} /><span>{s}</span></label>)}
      </fieldset>
      <div className="ad-answers" aria-live="polite">
        <div className={full ? "" : "is-on"}><span className="gd-icon"><ClipboardCheck aria-hidden="true" /></span><h3>Level 2 should suit it</h3><p>This is for a conventional house or flat with no major changes, when you want repairs and upkeep explained. The surveyor does not lift floorboards or move heavy furniture.</p></div>
        <div className={full ? "is-on" : ""}><span className="gd-icon"><Ruler aria-hidden="true" /></span><h3>Ask for a Level 3</h3><p>It costs more, looks closer at the structure and sets out repair options. That matters when there is more to go wrong.</p></div>
      </div>
    </div>
  );
}
