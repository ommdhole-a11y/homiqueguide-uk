"use client";

import { useState, useMemo } from "react";
import {
  calculateUkIncomeTax,
  calculateMortgage,
  calculateRoi,
  formatCurrency,
} from "@/lib/utils";

function IncomeTaxCalculator() {
  const [income, setIncome] = useState(45000);
  const result = useMemo(() => calculateUkIncomeTax(income), [income]);

  return (
    <div className="space-y-6">
      <div>
        <label htmlFor="income" className="label-field">
          Yearly pay before tax (£)
        </label>
        <input
          id="income"
          type="number"
          min="0"
          step="1000"
          className="input-field"
          value={income}
          onChange={(e) => setIncome(e.target.value === "" ? "" : Number(e.target.value))}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <ResultCard label="Income Tax" value={formatCurrency(result.tax)} />
        <ResultCard label="Pay after Income Tax" value={formatCurrency(result.net)} highlight />
        <ResultCard
          label="Share of pay"
          value={`${result.effectiveRate}%`}
        />
      </div>
      <p className="text-xs text-muted">
        Uses the 2026 to 2027 rates for England, Wales and Northern Ireland. Scotland has its own bands. Excludes National Insurance and
        other deductions.
      </p>
    </div>
  );
}

function MortgageCalculator() {
  const [loanAmount, setLoanAmount] = useState(200000);
  const [interestRate, setInterestRate] = useState(6);
  const [termYears, setTermYears] = useState(25);
  const result = useMemo(
    () => calculateMortgage({ loanAmount, interestRate, termYears }),
    [loanAmount, interestRate, termYears]
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="loan" className="label-field">
            Loan amount (£)
          </label>
          <input
            id="loan"
            type="number"
            min="0"
            step="5000"
            className="input-field"
            value={loanAmount}
            onChange={(e) => setLoanAmount(e.target.value === "" ? "" : Number(e.target.value))}
          />
        </div>
        <div>
          <label htmlFor="rate" className="label-field">
            Interest rate (%)
          </label>
          <input
            id="rate"
            type="number"
            min="0"
            max="20"
            step="0.1"
            className="input-field"
            value={interestRate}
            onChange={(e) => setInterestRate(e.target.value === "" ? "" : Number(e.target.value))}
          />
        </div>
        <div>
          <label htmlFor="term" className="label-field">
            Term (years)
          </label>
          <input
            id="term"
            type="number"
            min="1"
            max="40"
            className="input-field"
            value={termYears}
            onChange={(e) => setTermYears(e.target.value === "" ? "" : Number(e.target.value))}
          />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <ResultCard
          label="Monthly payment"
          value={formatCurrency(result.monthlyPayment)}
          highlight
        />
        <ResultCard
          label="Total interest"
          value={formatCurrency(result.totalInterest)}
        />
        <ResultCard
          label="Total repaid"
          value={formatCurrency(result.totalPaid)}
        />
      </div>
    </div>
  );
}

function RoiCalculator() {
  const [purchasePrice, setPurchasePrice] = useState(180000);
  const [monthlyRent, setMonthlyRent] = useState(950);
  const [annualExpenses, setAnnualExpenses] = useState(2700);
  const result = useMemo(
    () => calculateRoi({ purchasePrice, monthlyRent, annualExpenses }),
    [purchasePrice, monthlyRent, annualExpenses]
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="price" className="label-field">
            Purchase price (£)
          </label>
          <input
            id="price"
            type="number"
            min="0"
            step="5000"
            className="input-field"
            value={purchasePrice}
            onChange={(e) => setPurchasePrice(e.target.value === "" ? "" : Number(e.target.value))}
          />
        </div>
        <div>
          <label htmlFor="rent" className="label-field">
            Rent a month (£)
          </label>
          <input
            id="rent"
            type="number"
            min="0"
            step="50"
            className="input-field"
            value={monthlyRent}
            onChange={(e) => setMonthlyRent(e.target.value === "" ? "" : Number(e.target.value))}
          />
        </div>
        <div>
          <label htmlFor="expenses" className="label-field">
            Running costs a year (£)
          </label>
          <input
            id="expenses"
            type="number"
            min="0"
            step="100"
            className="input-field"
            value={annualExpenses}
            onChange={(e) => setAnnualExpenses(e.target.value === "" ? "" : Number(e.target.value))}
          />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-4">
        <ResultCard label="Rent for a year" value={formatCurrency(result.annualRent)} />
        <ResultCard label="Income after costs" value={formatCurrency(result.netIncome)} />
        <ResultCard
          label="Net yield (ROI)"
          value={`${result.roi}%`}
          highlight
        />
        <ResultCard
          label="Monthly cash flow"
          value={formatCurrency(result.monthlyCashFlow)}
        />
      </div>
    </div>
  );
}

function ResultCard({ label, value, highlight = false }) {
  return (
    <div
      className={`gd-calc-sum ${highlight ? "is-main" : ""}`}
    >
      <p>
        {label}
      </p>
      <p aria-live="polite">
        {value}
      </p>
    </div>
  );
}

const calculatorComponents = {
  "uk-income-tax": IncomeTaxCalculator,
  mortgage: MortgageCalculator,
  roi: RoiCalculator,
};

export default function CalculatorWidget({ slug, title }) {
  const Component = calculatorComponents[slug];

  if (!Component) {
    return (
      <div className="card text-center text-muted">
        Calculator not found.
      </div>
    );
  }

  return (
    <div className="card">
      {title && (
        <h2 className="mb-6 text-xl font-semibold text-heading">{title}</h2>
      )}
      <Component />
    </div>
  );
}
