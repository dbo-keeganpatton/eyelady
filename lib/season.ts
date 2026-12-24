// Seasonal themes, switched on by date in the visitor's browser.
//
// Pages are prerendered, so the server can't pick the theme: it would stay whatever was right at build time.
// Instead the root layout inlines `seasonScript` in <head>. It sets `data-season` on <html> before first paint and
// re-checks every 30 seconds, so a tab left open changes over too. app/season.css does the rest.
//
// Dates are US Central, whatever the visitor's own time zone. `start` is included, `end` is not.
const SCHEDULE = [
  { season: "christmas", start: "2026-12-24T00:00:00-06:00", end: "2026-12-31T00:00:00-06:00" },
  { season: "new-year", start: "2026-12-31T00:00:00-06:00", end: "2027-01-03T00:00:00-06:00" },
];

const windows = SCHEDULE.map(({ season, start, end }) => [season, Date.parse(start), Date.parse(end)]);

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
