const get = selector => document.querySelector(selector);
let current = 0;

function showSlide(position) {
  const total = highlights.length;
  current = (position + total) % total;
  const slide = highlights[current];
  get("#art").alt = slide.alt;
  get("#art").src = slide.image;
  get("#paper").href = slide.url;
  get("#title").textContent = slide.title;
  get("#byline").textContent = slide.citation;
  get("#journal").textContent = slide.journal;
  get("#desc").textContent = slide.description;
  get("output").textContent = String(current + 1).padStart(2, "0") + " / " + total;
}

showSlide(0);
get(".controls button:first-of-type").onclick = () => showSlide(current - 1);
get(".controls button:last-of-type").onclick = () => showSlide(current + 1);
get("figure").onkeydown = event => {
  if (event.key === "ArrowRight") showSlide(current + 1);
  if (event.key === "ArrowLeft") showSlide(current - 1);
};

function element(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

function link(item) {
  const anchor = element("a", item.title);
  anchor.href = item.url;
  return anchor;
}

const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });
const latest = [...news].sort((a, b) => b.date.localeCompare(a.date));
for (const item of latest.slice(0, 5)) {
  const date = element("time", dateFormat.format(new Date(item.date)));
  date.dateTime = item.date;
  get("#news-list").append(date, link(item));
}

for (const item of events["Upcoming events"].slice(0, 5)) {
  get("#event-list").append(element("time", item.date), link(item), item.location || "");
}

const archive = get("#archive");
for (const [heading, entries] of Object.entries(events)) {
  archive.append(element("h3", heading));
  for (const item of entries) {
    const row = document.createElement("p");
    const details = document.createElement("span");
    details.append(link(item));
    if (item.location) details.append(document.createElement("br"), item.location);
    row.append(element("time", item.date), details);
    archive.append(row);
  }
}
get('a[href="#archive"]').onclick = event => {
  event.preventDefault();
  archive.showModal();
};
