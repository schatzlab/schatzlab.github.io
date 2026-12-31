const calendar = new Intl.DateTimeFormat("en-US", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC"
});

function headline(item) {
  const span = document.createElement("span");
  let remaining = item.title;
  // Some historic announcements have separate links for slides, posters or press.
  for (const link of item.links || [{text: item.title, url: item.url}]) {
    const start = remaining.indexOf(link.text);
    const a = document.createElement("a");
    a.href = link.url;
    a.textContent = link.text;
    span.append(remaining.slice(0, start), a);
    remaining = remaining.slice(start + link.text.length);
  }
  span.append(remaining);
  if (item.source) {
    const source = document.createElement("span");
    source.className = "news-source";
    source.textContent = item.source;
    span.append(source);
  }
  return span;
}

renderArchive([...news].sort((a, b) => b.date.localeCompare(a.date)), item => {
  const year = item.date.slice(0, 4);
  const date = document.createElement("time");
  date.dateTime = item.date;
  date.textContent = item.label ? item.label + ", " + year : calendar.format(new Date(item.date));
  return {year, heading: year, date, details: headline(item)};
});
