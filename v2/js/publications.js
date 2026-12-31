renderArchive(publications, item => {
  const {year, category, number, title, url, cover, citation} = item;
  const details = document.createElement("div");
  const headline = document.createElement(url ? "a" : "strong");
  if (url) headline.href = url;
  headline.textContent = title;
  const reference = document.createElement("div");
  reference.className = "reference";
  // Local citations retain journal italics and supplementary links from the archive.
  reference.innerHTML = citation;
  details.append(headline, " ", reference);

  const label = document.createElement("span");
  label.className = "paper-number";
  label.textContent = number + ".";
  const preview = document.createElement("div");
  preview.className = "preview";
  preview.append(details);
  if (cover) {
    const image = document.createElement("img");
    image.src = "../images/publications/" + cover;
    image.loading = "lazy";
    image.alt = "";
    preview.append(image);
  }
  return {year: category === "Papers" ? year : null, category, heading: category === "Papers" ? year : category, date: label, details: preview};
});
