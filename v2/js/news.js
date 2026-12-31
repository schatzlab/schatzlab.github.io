const search = document.querySelector("input");
const year = document.querySelector("select");
const stories = document.querySelector("#stories");
const statusLine = document.querySelector("[role=status]");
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
  return span;
}

const groups = new Map();
for (const item of [...news].sort((a, b) => b.date.localeCompare(a.date))) {
  const y = item.date.slice(0, 4);
  if (!groups.has(y)) {
    year.add(new Option(y, y));
    const section = document.createElement("section");
    const heading = document.createElement("h3");
    heading.textContent = y;
    const list = document.createElement("ul");
    section.append(heading, list);
    stories.append(section);
    groups.set(y, {section, list});
  }
  const row = document.createElement("li");
  const date = document.createElement("time");
  date.dateTime = item.date;
  date.textContent = item.label ? item.label + ", " + y : calendar.format(new Date(item.date));
  row.append(date, headline(item));
  groups.get(y).list.append(row);
}

const years = document.querySelector(".years");
const filters = new Map();
for (const option of year.options) {
  const button = document.createElement("button");
  button.type = "button";
  const total = document.createElement("span");
  button.append(option.text, total);
  button.addEventListener("click", () => {
    year.value = option.value;
    filterNews();
    // Keep the year picker accessible when switching from deep in the archive.
    if (years.parentElement.getBoundingClientRect().top < 0) {
      years.parentElement.scrollIntoView();
    }
  });
  years.append(button);
  filters.set(option.value, {button, total});
}

function filterNews() {
  const words = search.value.trim().toLowerCase().split(/\s+/);
  let matches = 0;
  let visible = 0;
  for (const [y, {section, list}] of groups) {
    let count = 0;
    for (const row of list.children) {
      const text = row.textContent.toLowerCase();
      row.hidden = !words.every(word => text.includes(word));
      if (!row.hidden) count++;
    }
    matches += count;
    filters.get(y).total.textContent = count;
    section.hidden = !count || (year.value !== "" && year.value !== y);
    if (!section.hidden) visible += count;
  }
  filters.get("").total.textContent = matches;
  for (const [value, {button}] of filters) {
    button.setAttribute("aria-pressed", value === year.value);
  }
  statusLine.textContent = !visible ? "No matches. Try another search or year."
    : search.value.trim() ? visible + (visible === 1 ? " result" : " results") : "";
}
search.addEventListener("input", filterNews);
year.addEventListener("change", filterNews);
window.addEventListener("pageshow", filterNews);
filterNews();
