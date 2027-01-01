// Coordinates are [longitude, latitude]. Move the label (x, y) to avoid
// nearby names. Each person gets a separate link in both map and directory.
(() => {
  const labs = [
    { site: "University of Washington", point: [-122.31, 47.65], label: [216, 45],
      people: [["Evan Eichler", "Eichler Lab", "https://www.eichlerlab.org/"]] },
    { site: "UC Santa Cruz", project: "T2T · HPRC", point: [-122.06, 36.99], label: [20, 356],
      people: [["Karen Miga", "Miga Lab", "https://migalab.com/"]] },
    { site: "Baylor College of Medicine", point: [-95.4, 29.71], label: [207, 478],
      people: [["Fritz Sedlazeck", "Sedlazeck Lab", "https://fritzsedlazeck.github.io/"]] },
    { site: "WashU in St. Louis", project: "HPRC", point: [-90.3, 38.65], label: [310, 287],
      people: [["Ting Wang", "Wang Lab", "https://wang.wustl.edu/"]] },
    { site: "Cleveland Clinic", project: "Galaxy", point: [-81.62, 41.5], label: [390, 147],
      people: [["Daniel Blankenberg", "Blankenberg Lab", "https://www.blankenberglab.org/members/"]] },
    { site: "Penn State", project: "Galaxy", point: [-77.86, 40.8], label: [570, 44],
      people: [["Anton Nekrutenko", "Nekrutenko Lab", "https://science.psu.edu/bmb/people/aun1"]] },
    { site: "Moffitt Cancer Center", project: "Galaxy", point: [-82.42, 28.06], label: [853, 488],
      people: [["Jeremy Goecks", "Goecks Lab", "https://www.moffitt.org/research-science/researchers/jeremy-goecks/"]] },
    { site: "Broad Institute", project: "AnVIL · AoU", point: [-71.09, 42.36], label: [884, 45],
      people: [["Jonathan Lawson", "Lawson", "https://sites.broadinstitute.org/jonathanlawson/"],
               ["Stacey Gabriel", "Gabriel Lab", "https://www.broadinstitute.org/bios/stacey-gabriel"]] },
    { site: "Cold Spring Harbor Lab", point: [-73.47, 40.86], label: [935, 147],
      people: [["Zachary Lippman", "Lippman Lab", "https://www.cshl.edu/research/faculty-staff/zachary-lippman/"]] },
    { site: "Rockefeller University", project: "VGP", point: [-73.96, 40.76], label: [895, 231],
      people: [["Erich Jarvis", "Jarvis Lab", "https://www.jarvislab.net/"]] },
    { site: "Johns Hopkins University", home: true, point: [-76.62, 39.33], label: [886, 315],
      people: [["Michael Schatz", "Schatz Lab", "../people/"],
               ["Alexis Battle", "Battle Lab", "https://battlelab.jhu.edu/"]] },
    { site: "NHGRI", project: "T2T", point: [-77.1, 39], label: [882, 400],
      people: [["Adam Phillippy", "Phillippy Lab", "https://genomeinformatics.github.io/people/phillippy/"]] }
  ];

  // Regional markers represent communities served, not physical server locations.
  const galaxy = [
    { site: "Canada", domain: "usegalaxy.ca", point: [-104, 57], label: [24, 83] },
    { site: "United States", domain: "usegalaxy.org", point: [-96, 39], label: [24, 149] },
    { site: "Europe", domain: "usegalaxy.eu", point: [9, 50], label: [713, 77] },
    { site: "France", domain: "usegalaxy.fr", point: [2, 46], label: [740, 183] },
    { site: "Australia", domain: "usegalaxy.org.au", point: [134, -25], label: [937, 482] }
  ];

  const root = document.querySelector("#partners");
  const directory = document.createElement("details");
  directory.innerHTML = "<summary>Investigators and Galaxy servers</summary><ul></ul>";
  const list = directory.querySelector("ul");
  const svgNS = "http://www.w3.org/2000/svg";
  function draw(parent, tag, attrs, text) {
    const node = document.createElementNS(svgNS, tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    if (text) node.textContent = text;
    parent.append(node);
    return node;
  }

  function map(sites, world) {
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("class", world ? "world-map" : "us-map");
    svg.setAttribute("viewBox", world ? "0 0 1200 580" : "0 0 1200 540");
    svg.setAttribute("role", "group");
    svg.setAttribute("aria-label", world ? "Galaxy around the world" : "U.S. research partners");
    stage.append(svg);
    const lines = draw(svg, "g", { "aria-hidden": true });
    for (const { site, project, point: [lon, lat], label: [x, y], people, domain, home } of sites) {
      const px = world ? 600 + lon * 10 / 3 : 120 + (lon + 125) * 14;
      const py = world ? 300 - lat * 10 / 3 : 50 + (50 - lat) * 18;
      const links = people || [[domain, domain, 'https://' + domain + '/']];
      const caption = [site, project].filter(Boolean).join(" · ");
      const group = draw(svg, "g", { class: home ? "location home" : "location" });
      const label = draw(group, "g", { transform: `translate(${x} ${y})` });
      const row = document.createElement("li");
      const description = document.createElement("span");
      description.textContent = caption;
      let offset = 0;
      for (const [name, short, url] of links) {
        const link = draw(label, "a", { href: url, "aria-label": name + ", " + caption });
        draw(link, "title", {}, name + " · " + caption);
        const text = draw(link, "text", { x: offset, y: 0 }, short);
        offset += text.getComputedTextLength() + 18;
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.textContent = name;
        if (row.childNodes.length) row.append(" · ");
        row.append(anchor);
      }
      row.append(description);
      list.append(row);
      draw(label, "text", { x: 0, y: 26, class: "place" }, caption);
      const width = label.getBBox().width;
      const end = Math.max(x, Math.min(x + width, px));
      draw(lines, "line", { x1: px, y1: py, x2: end, y2: y + (py > y + 26 ? 34 : py < y - 20 ? -25 : 4) });
      const marker = draw(group, "a", { href: links[0][2], tabindex: -1, "aria-label": links[0][0] });
      draw(marker, "title", {}, links[0][0] + " · " + caption);
      draw(marker, "circle", { cx: px, cy: py, r: 7 });
    }
  }

  const stage = document.createElement("div");
  stage.className = "map-stage";
  const zoom = document.createElement("button");
  zoom.type = "button";
  zoom.className = "map-zoom";
  zoom.textContent = "Enlarge maps";
  zoom.setAttribute("aria-pressed", "false");
  zoom.addEventListener("click", () => {
    const expanded = stage.classList.toggle("expanded");
    zoom.textContent = expanded ? "Fit maps to screen" : "Enlarge maps";
    zoom.setAttribute("aria-pressed", String(expanded));
  });
  directory.open = window.matchMedia("(max-width: 700px)").matches;
  root.append(zoom, stage);
  // Attach each SVG before measuring labels so multiple names sit side by side.
  map(galaxy, true);
  map(labs, false);
  root.append(directory);
})();
