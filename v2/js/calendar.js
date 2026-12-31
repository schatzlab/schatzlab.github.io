// Compare calendar dates in the visitor's local time. Format stored dates in UTC
// so a date such as 2027-01-08 never displays as January 7 in the Americas.
function eventSchedule(items, now = new Date()) {
  const pad = value => String(value).padStart(2, "0");
  const today = [now.getFullYear(), pad(now.getMonth() + 1), pad(now.getDate())].join("-");
  const month = new Intl.DateTimeFormat("en-US", {month: "long", year: "numeric", timeZone: "UTC"});
  const day = new Intl.DateTimeFormat("en-US", {month: "short", day: "numeric", year: "numeric", timeZone: "UTC"});
  return items.map(item => {
    const start = new Date(item.start);
    const last = item.end || item.start;
    const upcoming = last >= today.slice(0, last.length);
    const date = item.start.length === 7 ? month.format(start)
      : item.end ? day.formatRange(start, new Date(item.end)) : day.format(start);
    return {...item, upcoming, date};
  }).sort((a, b) => a.start.localeCompare(b.start));
}
