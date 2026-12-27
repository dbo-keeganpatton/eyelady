// Seasonal themes, switched on by date in the visitor's browser.
//
// Pages are prerendered, so the server can't pick the theme: it would stay whatever was right at build time.
// Instead the root layout inlines `seasonScript` in <head>. It sets `data-season` on <html> before first paint and
// re-checks every 30 seconds, so a tab left open changes over too. app/season.css does the rest.
//
// Every season recurs yearly on the same dates. Dates are US Central (CST/CDT, so the switch is local midnight there),
// whatever the visitor's own time zone. `start` is included, `end` is not (the day after the last day of the season).
// An `end` earlier in the year than `start` means the season runs into the next year.
type Rule = { season: string; start: [month: number, day: number]; end: [month: number, day: number] };
const RULES: Rule[] = [
  { season: "valentines", start: [2, 7], end: [2, 16] },
  { season: "st-patricks", start: [3, 10], end: [3, 19] },
  { season: "christmas", start: [12, 24], end: [12, 31] },
  { season: "new-year", start: [12, 31], end: [1, 3] },
];
// Windows are built for this range of years. Extend it if the site is still around after that.
const FIRST_YEAR = 2025;
const LAST_YEAR = 2040;

// The nth (1-based) Sunday of a month, as a day of the month.
function nthSunday(year: number, month: number, n: number) {
  const firstDow = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  return 1 + ((7 - firstDow) % 7) + (n - 1) * 7;
}

// Local midnight in US Central as a timestamp. Daylight time runs from the second Sunday of March to the first Sunday
// of November, both switching at 2am, so midnight of the March Sunday is still standard time and of the November one
// still daylight time.
function centralMidnight(year: number, month: number, day: number) {
  const date = Date.UTC(year, month - 1, day);
  const dstStart = Date.UTC(year, 2, nthSunday(year, 3, 2));
  const dstEnd = Date.UTC(year, 10, nthSunday(year, 11, 1));
  const offsetHours = date > dstStart && date <= dstEnd ? 5 : 6;
  return date + offsetHours * 3600000;
}

const windows: [string, number, number][] = [];
for (let year = FIRST_YEAR; year <= LAST_YEAR; year++) {
  for (const { season, start, end } of RULES) {
    const endYear = end[0] < start[0] ? year + 1 : year;
    windows.push([season, centralMidnight(year, ...start), centralMidnight(endYear, ...end)]);
  }
}

// `current` tracks the scheduled season, not the attribute, so a value set by hand in the console (to preview a
// theme) stays until the next real changeover.
export const seasonScript = `(function () {
  var windows = ${JSON.stringify(windows)};
  var root = document.documentElement;
  var current = "";
  function check() {
    var now = Date.now();
    var match = windows.filter(function (w) { return now >= w[1] && now < w[2]; })[0];
    var next = match ? match[0] : "";
    if (next === current) return;
    current = next;
    if (next) root.setAttribute("data-season", next);
    else root.removeAttribute("data-season");
  }
  check();
  setInterval(check, 30000);
  document.addEventListener("visibilitychange", check);
})();`;
