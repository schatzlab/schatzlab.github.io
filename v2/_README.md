# Schatz Lab preview

Open index.html in a browser or visit https://schatz-lab.org/v2/ after GitHub Pages publishes. No local build or package installation is needed. The URL is public. The robots meta tag asks search engines to leave the preview out of their results.

## Routine edits

- Edit the overview and contact details in index.html.
- Add an entry in data/news.js with an ISO date. The five newest appear automatically. The All news link still points to the original news archive.
- Edit data/events.js in display order. Move completed events to a past year group. The homepage shows five upcoming events and the All events dialog uses every group.
- Add a figure under images/highlights/ and copy an entry in data/highlights.js. Include a paper URL and descriptive alt text. Reorder entries to change the slides. The first entry opens by default.

These lists use plain JavaScript with one object per item. Separate items with commas. Reload the page after editing.

## Adding pages

Use index.html as a starting point. Keep the robots tag, css/site.css and js/header.js, adjusting relative paths for nested pages. The banner and navigation are shared through js/header.js. Update the relevant link there when a new page is ready. Use new URL("people/", root) for a path relative to the preview root.

The data scripts and js/home.js are specific to the homepage. Omit them on other pages and replace the overview, highlights, lower columns and events dialog with the new page content. The wrap class aligns content with the banner.

Before launch, review navigation, remove the noindex tag from production pages and check all dates and links.
