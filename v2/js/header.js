// Shared banner and navigation. Resolve preview links relative to this script on every page.
(() => {
  const script = document.currentScript;
  const root = new URL("../", script.src);
  const container = document.createElement("div");
  container.innerHTML = `<header>
<a class="artwork" id="panagram2" href="https://doi.org/10.64898/2026.10.21.760756" title="Panagram · Arabidopsis · Figure 2b" aria-label="Read the paper behind the banner"></a>
<div class="wrap"><h1>Schatz Lab</h1><div>AI, Algorithms, and Systems <span>for Genome Biology</span></div>
<p class="affiliation">Departments of Computer Science and Biology, <span>Johns Hopkins University</span></p></div>
</header>
<nav><div class="wrap">
    <a href="index.html">Home</a>
    <a href="https://schatz-lab.org/research/">Research</a>
    <a href="teaching/index.html">Teaching</a>
    <a href="https://schatz-lab.org/publications/">Publications</a>
    <a href="https://schatz-lab.org/people/">People</a>
    <a href="news/index.html">News</a>
    <a href="events/index.html">Events</a>
    <a href="https://schatz-lab.org/apply/">Join us ↗</a></div></nav>`;
  for (const link of container.querySelectorAll("nav a")) {
    link.href = new URL(link.getAttribute("href"), root);
    if (link.href.replace(/index\.html$/, "") === location.href.split(/[?#]/)[0].replace(/index\.html$/, "")) {
      link.setAttribute("aria-current", "page");
    }
  }
  script.replaceWith(...container.children);
})();
