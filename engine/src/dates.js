// ToolHatch engine: dates and money. MIT License, see ../LICENSE.

/** Parse YYYY-MM-DD as a local calendar date (no time zone shift). */
export function parseDate(s) {
  const m = String(s ?? '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) throw new Error('Enter a full date.');
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  if (d.getMonth() !== Number(m[2]) - 1) throw new Error('That date does not exist.');
  return d;
}

const DAY = 86400000;
const utcDays = (d) => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY);

export function daysBetween(a, b) { return utcDays(b) - utcDays(a); }

/** Calendar difference: whole years, months and days from a to b (a <= b). */
export function calendarDiff(a, b) {
  if (b < a) throw new Error('The end date is before the start date.');
  let y = b.getFullYear() - a.getFullYear();
  let m = b.getMonth() - a.getMonth();
  let d = b.getDate() - a.getDate();
  if (d < 0) { m -= 1; d += new Date(b.getFullYear(), b.getMonth(), 0).getDate(); }
  if (m < 0) { y -= 1; m += 12; }
  return { years: y, months: m, days: d };
}

export function age(birth, on) {
  const diff = calendarDiff(birth, on);
  const totalDays = daysBetween(birth, on);
  let next = new Date(on.getFullYear(), birth.getMonth(), birth.getDate());
  if (birth.getMonth() === 1 && birth.getDate() === 29 && next.getMonth() !== 1) next = new Date(on.getFullYear(), 2, 1); // Feb 29 → Mar 1 in common years
  if (utcDays(next) < utcDays(on)) next = new Date(on.getFullYear() + 1, birth.getMonth(), birth.getDate());
  return { ...diff, totalDays, totalWeeks: Math.floor(totalDays / 7), totalMonths: diff.years * 12 + diff.months, daysToBirthday: daysBetween(on, next) };
}

/** Business days (Mon–Fri) from a to b, counting both ends when includeEnd. */
export function weekdaysBetween(a, b, includeEnd = false) {
  const total = daysBetween(a, b) + (includeEnd ? 1 : 0);
  let n = 0;
  for (let i = 0; i < total; i++) {
    const wd = new Date(a.getFullYear(), a.getMonth(), a.getDate() + i).getDay();
    if (wd !== 0 && wd !== 6) n++;
  }
  return n;
}

export function addDays(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }

/** Fixed-rate loan: monthly payment, total paid and total interest. */
export function loanPayment(principal, annualRatePct, months) {
  const P = Number(principal), n = Math.round(Number(months)), r = Number(annualRatePct) / 100 / 12;
  if (!(P > 0)) throw new Error('Enter a loan amount above zero.');
  if (!(n > 0)) throw new Error('Enter a loan term of at least one month.');
  if (!(r >= 0)) throw new Error('The interest rate cannot be negative.');
  const payment = r === 0 ? P / n : (P * r) / (1 - (1 + r) ** -n);
  return { payment, total: payment * n, interest: payment * n - P };
}

/** Yearly amortization summary: [{ year, principal, interest, balance }]. */
export function amortizationByYear(principal, annualRatePct, months) {
  const { payment } = loanPayment(principal, annualRatePct, months);
  const r = annualRatePct / 100 / 12;
  let bal = principal; const rows = [];
  for (let i = 1; i <= months; i++) {
    const int = bal * r, pr = Math.min(payment - int, bal);
    bal = Math.max(0, bal - pr);
    const y = Math.ceil(i / 12);
    if (!rows[y - 1]) rows[y - 1] = { year: y, principal: 0, interest: 0, balance: 0 };
    rows[y - 1].principal += pr; rows[y - 1].interest += int; rows[y - 1].balance = bal;
  }
  return rows;
}

/** Price after one or two stacked percentage discounts, plus optional sales tax. */
export function discount(price, pct, extraPct = 0, taxPct = 0) {
  const p = Number(price);
  if (!(p >= 0)) throw new Error('Enter a price.');
  const afterFirst = p * (1 - Number(pct) / 100);
  const sale = afterFirst * (1 - Number(extraPct) / 100);
  const tax = sale * (Number(taxPct) / 100);
  return { sale, saved: p - sale, effectivePct: p ? ((p - sale) / p) * 100 : 0, tax, total: sale + tax };
}

// Tip: tip on the bill before tax (when the tax amount is given), split between people,
// optionally rounding each person's share up to the next whole dollar.
const cents = (x) => Math.round(x * 100) / 100;
export function tip(bill, pct, people = 1, { tax = 0, roundUp = false } = {}) {
  const b = Number(bill), p = Number(pct), n = Number(people), tx = Number(tax) || 0;
  if (!(b > 0)) throw new Error('Enter the bill amount.');
  if (!(p >= 0 && p <= 100)) throw new Error('Enter a tip between 0% and 100%.');
  if (!(Number.isInteger(n) && n >= 1 && n <= 100)) throw new Error('Enter a whole number of people from 1 to 100.');
  if (!(tx >= 0 && tx < b)) throw new Error('The tax amount must be less than the bill.');
  const base = b - tx;
  let tipAmt = cents(base * p / 100);
  let total = cents(b + tipAmt);
  let perPerson = cents(total / n);
  if (roundUp) {
    perPerson = Math.ceil(perPerson - 1e-9);
    total = perPerson * n;
    tipAmt = cents(total - b);
  }
  return { base, tip: tipAmt, total, perPerson, tipPerPerson: cents(tipAmt / n), effectivePct: (tipAmt / base) * 100 };
}
