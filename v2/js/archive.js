function renderArchive(items, describe) {
  const search = document.querySelector("input");
  const picker = document.querySelector("select");
  const stories = document.querySelector("#stories");
  const statusLine = document.querySelector("[role=status]");

  const groups = new Map();
  const rowKeys = new Map();
  const categories = new Set();
  const dates = new Set();
  for (const item of items) {
    const {year: y, heading, date, details, category} = describe(item);
    const keys = [category, y].filter(Boolean);
    if (category) categories.add(category);
    if (y) dates.add(y);
    if (!groups.has(heading)) {
      const section = document.createElement("section");
      const title = document.createElement("h3");
      title.textContent = heading;
      const list = document.createElement("ul");
      section.append(title, list);
      stories.append(section);
      groups.set(heading, {section, list});
    }
    const row = document.createElement("li");
    row.append(date, details);
    row.dataset.search = (date.textContent + " " + details.textContent).toLowerCase();
    rowKeys.set(row, keys);
    groups.get(heading).list.append(row);
  }
  const years = document.querySelector(".years");
  const yearLabel = years.dataset.yearLabel;
  for (const label of categories) {
    picker.add(new Option(label, label));
  }
  let yearOptions = picker;
  if (yearLabel) {
    yearOptions = document.createElement("optgroup");
    yearOptions.label = yearLabel;
    picker.append(yearOptions);
  }
  for (const label of [...dates].sort().reverse()) {
    yearOptions.append(new Option(label, label));
  }

  const filters = new Map();
  let yearDividerAdded = false;
  for (const option of picker.options) {
    if (yearLabel && !yearDividerAdded && option.parentElement === yearOptions) {
      const divider = document.createElement("small");
      divider.className = "year-divider";
      divider.textContent = yearLabel;
      years.append(divider);
      yearDividerAdded = true;
    }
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
    for (const {section, list} of groups.values()) {
      let count = 0;
      for (const row of list.children) {
        const text = row.dataset.search;
        const keys = rowKeys.get(row);
        const matches = words.every(word => text.includes(word));
        if (matches) {
          totals.set("", totals.get("") + 1);
          for (const key of keys) totals.set(key, totals.get(key) + 1);
        }
        row.hidden = !matches || (picker.value !== "" && !keys.includes(picker.value));
        if (!row.hidden) count++;
      }

      section.hidden = !count;
      visible += count;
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
