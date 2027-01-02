import { test } from "node:test";
import assert from "node:assert/strict";
import { nationTax } from "../src/lib/propertyTax.js";
import { calculateMortgage, calculateUkIncomeTax } from "../src/lib/utils.js";
import { photoSet, uploadSet } from "../src/lib/photos.js";

// Worked out by hand from the bands on GOV.UK, revenue.scot and gov.wales.
test("property tax on a £350,000 home", () => {
  for (const [buyer, nation, due] of [
    ["first", "england", 2500], ["mover", "england", 7500], ["additional", "england", 25000],
    ["first", "scotland", 7750], ["mover", "scotland", 8350], ["additional", "scotland", 36350],
    ["first", "wales", 7500], ["mover", "wales", 7500], ["additional", "wales", 24950],
  ]) assert.equal(nationTax(350000, buyer, nation), due, `${buyer}, ${nation}`);
});

test("first-time buyer relief ends above £500,000 in England", () => {
  assert.equal(nationTax(500000, "first", "england"), 10000);
  assert.equal(nationTax(500001, "first", "england"), nationTax(500001, "mover", "england"));
  assert.equal(nationTax(0, "mover", "england"), 0);
});

test("income tax, including the allowance lost above £100,000", () => {
  const tax = (income) => calculateUkIncomeTax(income).tax;
  assert.equal(tax(12570), 0);
  assert.equal(tax(50000), 7486);
  assert.equal(tax(120000), 39432);
});

test("mortgage payment", () => {
  // £200,000 over 25 years at 5% is £1,169.18 a month, shown to the nearest pound.
  assert.equal(calculateMortgage({ loanAmount: 200000, interestRate: 5, termYears: 25 }).monthlyPayment, 1169);
  assert.equal(calculateMortgage({ loanAmount: 120000, interestRate: 0, termYears: 10 }).monthlyPayment, 1000);
});

test("photo sizes: only files that exist are offered", () => {
  assert.equal(photoSet("/images/home/a.webp", 620), "/images/home/a-480.webp 480w, /images/home/a.webp 620w");
  const u = "https://res.cloudinary.com/x/image/upload/blog/posts/a.webp";
  assert.match(uploadSet(u), /a-640\.webp 640w, .*a-1080\.webp 1080w/);
  assert.equal(uploadSet("https://example.com/a.webp"), undefined);
  assert.equal(uploadSet(u.replace("a.webp", "a-640.webp")), undefined);
});
