function renderArchive(items, describe) {
  const search = document.querySelector("input");
  const picker = document.querySelector("select");
  const stories = document.querySelector("#stories");
  const statusLine = document.querySelector("[role=status]");

  const groups = new Map();
  const categories = new Set();
  const dates = new Set();
  for (const item of items) {
    const {year: y, heading, date, details, category} = describe(item);
    if (!groups.has(heading)) {
      const keys = category ? [category, y] : [y];
      if (category) categories.add(category);
      dates.add(y);
      const section = document.createElement("section");
      const title = document.createElement("h3");
      title.textContent = heading;
      const list = document.createElement("ul");
      section.append(title, list);
      stories.append(section);
      groups.set(heading, {section, list, keys});
    }
    const row = document.createElement("li");
    row.append(date, details);
    row.dataset.search = (date.textContent + " " + details.textContent).toLowerCase();
    groups.get(heading).list.append(row);
  }
  for (const label of [...categories, ...[...dates].sort().reverse()]) {
    picker.add(new Option(label, label));
  }

  const years = document.querySelector(".years");
  const filters = new Map();
  for (const option of picker.options) {
    const button = document.createElement("button");
    button.type = "button";
    const total = document.createElement("span");
    button.append(option.text, total);
    button.addEventListener("click", () => {
      picker.value = option.value;
      filterArchive();
      // Keep the year picker accessible when switching from deep in the archive.
      if (years.parentElement.getBoundingClientRect().top < 0) {
        years.parentElement.scrollIntoView();
      }
    });
    years.append(button);
    filters.set(option.value, {button, total});
  }

  function filterArchive() {
    const words = search.value.trim().toLowerCase().split(/\s+/);
    const totals = new Map([...filters.keys()].map(key => [key, 0]));
    let visible = 0;
    for (const {section, list, keys} of groups.values()) {
      let count = 0;
      for (const row of list.children) {
        const text = row.dataset.search;
        row.hidden = !words.every(word => text.includes(word));
        if (!row.hidden) count++;
      }

      totals.set("", totals.get("") + count);
      for (const key of keys) totals.set(key, totals.get(key) + count);
      section.hidden = !count || (picker.value !== "" && !keys.includes(picker.value));
      if (!section.hidden) visible += count;
    }

    for (const [value, {button, total}] of filters) {
      total.textContent = totals.get(value);
      button.setAttribute("aria-pressed", value === picker.value);
    }
    statusLine.textContent = !visible ? "No matches. Try another search or date."
      : search.value.trim() ? visible + (visible === 1 ? " result" : " results") : "";
  }
  search.addEventListener("input", filterArchive);
  picker.addEventListener("change", filterArchive);
  window.addEventListener("pageshow", filterArchive);
  filterArchive();
}
