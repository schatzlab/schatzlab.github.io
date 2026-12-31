const get = selector => document.querySelector(selector);
const slides = [...highlights];
for (let index = slides.length - 1; index > 1; index--) {
  const swapIndex = 1 + Math.floor(Math.random() * index);
  [slides[index], slides[swapIndex]] = [slides[swapIndex], slides[index]];
}
let current = 0;

function showSlide(position) {
  const total = slides.length;
  current = (position + total) % total;
  const slide = slides[current];
  get("#art").alt = slide.alt;
  get("#art").src = slide.image;
  get("#paper").href = slide.url;
  get("#title").textContent = slide.title;
  get("#paper").target = slide.url.startsWith("https://") || slide.url.startsWith("http://") ? "_blank" : "_self";
  get("#citation").style.display = slide.citation ? "" : "none";
  get("#byline").textContent = slide.citation || "";
  get("#journal").textContent = slide.journal || "";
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

for (const item of eventSchedule(events).filter(item => item.upcoming).slice(0, 5)) {
  get("#event-list").append(element("time", item.date), link(item), item.location || "");
}
