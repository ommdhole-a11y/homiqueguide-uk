export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function formatCurrency(amount, options = {}) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: options.decimals ?? 0,
    ...options,
  }).format(amount ?? 0);
}

export function formatDate(dateString) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(dateString));
}

export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function calculateUkIncomeTax(annualIncome) {
  const income = Math.max(0, Number(annualIncome) || 0);
  const personalAllowance = 12570;
  const basicRateLimit = 50270;
  const higherRateLimit = 125140;

  let taxable = Math.max(0, income - personalAllowance);
  let tax = 0;

  if (taxable > 0) {
    const basicBand = Math.min(taxable, basicRateLimit - personalAllowance);
    tax += basicBand * 0.2;
    taxable -= basicBand;
  }

  if (taxable > 0) {
    const higherBand = Math.min(taxable, higherRateLimit - basicRateLimit);
    tax += higherBand * 0.4;
    taxable -= higherBand;
  }

  if (taxable > 0) {
    tax += taxable * 0.45;
  }

  return {
    gross: income,
    tax: Math.round(tax),
    net: Math.round(income - tax),
    effectiveRate: income > 0 ? ((tax / income) * 100).toFixed(1) : "0.0",
  };
}

export function calculateMortgage({ loanAmount, interestRate, termYears }) {
  const principal = Math.max(0, Number(loanAmount) || 0);
  const annualRate = Math.max(0, Number(interestRate) || 0) / 100;
  const months = Math.max(1, (Number(termYears) || 0) * 12);
  const monthlyRate = annualRate / 12;

  let monthlyPayment = 0;
  if (monthlyRate === 0) {
    monthlyPayment = principal / months;
  } else {
    monthlyPayment =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);
  }

  const totalPaid = monthlyPayment * months;
  const totalInterest = totalPaid - principal;

  return {
    monthlyPayment: Math.round(monthlyPayment),
    totalPaid: Math.round(totalPaid),
    totalInterest: Math.round(totalInterest),
    principal,
  };
}

export function calculateRoi({
  purchasePrice,
  monthlyRent,
  annualExpenses = 0,
}) {
  const price = Math.max(0, Number(purchasePrice) || 0);
  const rent = Math.max(0, Number(monthlyRent) || 0);
  const expenses = Math.max(0, Number(annualExpenses) || 0);
  const annualRent = rent * 12;
  const netIncome = annualRent - expenses;
  const roi = price > 0 ? (netIncome / price) * 100 : 0;

  return {
    annualRent: Math.round(annualRent),
    netIncome: Math.round(netIncome),
    roi: roi.toFixed(2),
    monthlyCashFlow: Math.round(netIncome / 12),
  };
}
