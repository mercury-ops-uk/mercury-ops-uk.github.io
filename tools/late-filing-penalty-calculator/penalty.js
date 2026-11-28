// Self Assessment late filing penalties, as described on GOV.UK
// https://www.gov.uk/self-assessment-tax-returns/penalties (checked 28 Nov 2026).
// Daily-penalty days are approximated from months at 30.44 days per month.
function lateFilingPenalties(monthsLate, taxDue) {
  var m = Math.max(0, Number(monthsLate) || 0);
  var tax = Math.max(0, Number(taxDue) || 0);
  var r = { initial: 0, daily: 0, dailyDays: 0, sixMonth: 0, twelveMonth: 0, total: 0 };
  if (m <= 0) return r;
  r.initial = 100;
  if (m > 3) {
    r.dailyDays = Math.min(90, Math.floor((m - 3) * 30.44));
    r.daily = r.dailyDays * 10;
  }
  var fivePc = Math.round(tax * 0.05 * 100) / 100;
  if (m > 6) r.sixMonth = Math.max(300, fivePc);
  if (m > 12) r.twelveMonth = Math.max(300, fivePc);
  r.total = Math.round((r.initial + r.daily + r.sixMonth + r.twelveMonth) * 100) / 100;
  return r;
}
if (typeof module !== 'undefined') module.exports = { lateFilingPenalties: lateFilingPenalties };
