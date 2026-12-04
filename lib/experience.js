const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function parseMonth(str) {
  if (str.trim() === 'Present') return new Date();
  const [mon, year] = str.trim().split(' ');
  return new Date(parseInt(year, 10), MONTHS.indexOf(mon), 1);
}

/* Whole years since the earliest role started, e.g. "Sep 2022 - Feb 2023" */
export function getYearsExp(experiences) {
  let earliest = new Date();
  experiences.forEach((exp) => {
    const start = parseMonth(exp.period.split(' - ')[0]);
    if (start < earliest) earliest = start;
  });
  return Math.floor((new Date() - earliest) / (1000 * 60 * 60 * 24 * 365.25));
}
