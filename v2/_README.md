# Schatz Lab preview

Open index.html in a browser or visit https://schatz-lab.org/v2/ after GitHub Pages publishes. No local build or package installation is needed. The URL is public. The robots meta tag asks search engines to leave the preview out of their results.

## Routine edits

- Add entries to data/publications.js in display order. Set category and year for the filters, put the cover thumbnail in images/publications/ (or leave cover empty if unavailable), and use an empty URL for an unlinked title. Citations support inline HTML for journal names and related links.
- Edit data/people.js to update the directory. Add portrait files under images/people/ and set photo to the filename. Leave photo out for initials. The pi, members, staff and alumni arrays set the display order.
- Edit the overview and contact details in index.html.
- Add an entry in data/news.js with an ISO date. The five newest appear automatically. The All news link opens news/index.html, which groups the same list by year. For multiple links, supply links in reading order with text matching the title and a url for each. Use paths beginning with ./ for links to other v2 pages (for example ./people/index.html), and keep archival resource URLs for material that has not been migrated.
- Add meetings in data/events.js with start and optional inclusive end dates (YYYY-MM-DD). Use YYYY-MM for a month-only announcement. The archive shows upcoming meetings in chronological order, followed by past meetings from newest to oldest. The homepage shows the nearest five meetings including ongoing events through their last day, or through the month for month-only entries. Both pages use the visitor’s local date.
- Add a figure under images/highlights/ and copy an entry in data/highlights.js. Include a paper URL and descriptive alt text. Keep the overview as the first entry. The homepage shows it first and shuffles the other slides on each load.

These lists use plain JavaScript with one object per item. Separate items with commas. Reload the page after editing.

## Adding pages

Use index.html as a starting point. Keep the robots tag, css/site.css and js/header.js, adjusting relative paths for nested pages. The banner and navigation are shared through js/header.js. Update the relevant link there when a new page is ready. Use new URL("people/", root) for a path relative to the preview root.

Load only the data scripts each page needs. Keep js/home.js on the homepage. Omit them on other pages and replace the overview, highlights, lower columns and events dialog with the new page content. The wrap class aligns content with the banner.

Before launch, review navigation, remove the noindex tag from production pages and check all dates and links.
