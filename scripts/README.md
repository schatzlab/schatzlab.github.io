# Collaboration network

From the site repository, add the publication to `v2/data/publications.js` as usual, then run

```sh
python3 scripts/update_network.py
```

Use a unique, stable number (P-prefixed for preprints), one JSON object per line, and a DOI or PMID string if known. Keep the existing category, year, title, citation, url and cover fields. The script enriches the archive in place, builds `v2/data/network.js`, writes `scripts/network_review.tsv`, and exports `v2/images/network.webp`. Review the diff before publishing. Open `v2/publications/network/index.html` locally to preview the result.

Python 3.9+, curl, and Chrome or Chromium are sufficient. Set CHROME to the executable path if necessary. The site itself uses static assets. Cached API responses under scripts/cache are local and may contain author contact metadata. Keep them out of Git.

- `--offline` rebuilds using the local cache. First run needs network access.
- `--no-snapshot` skips Chrome. Run `python3 scripts/render_network.py` to export separately.
- `--paper 211` requests fresh metadata for that number and reuses other cached records.
- `--refresh` rechecks all sources. Check the report for failures before publishing.
- `--fetch-only` populates publication caches without writing the public files.

## Review workflow

The TSV is generated. Keep permanent edits in network_overrides.json and rerun. Use the paper number to find records. A single person may appear in multiple faculty review rows.

- `include` adds a person to the Collaboration network filter across papers. Names use normalized first and last names, so check for namesakes. An author identified as corresponding on another paper is also included in this view. Neither rule certifies faculty rank.
- `full_byline` includes every contributor to the specified papers in the Collaboration network filter. The three Galaxy updates and GDSCN (PMC9341509) use the published affiliation lists with approximate city coordinates. `merge_ids` reconciles reviewed duplicate IDs.
- `additional_authors` supplements fetched records. The supplied P3 bioRxiv v2 byline includes Michael Schatz.
- `aliases` maps the roster spelling to an alternate published spelling. Lab members and alumni from people.js bypass the author-group filter. Unmatched members appear only in the review TSV.
- `corresponding` replaces the corresponding author IDs on a given paper. Use IDs from that paper in the generated network. If adding names to include changes IDs, update overrides as well. Galaxy corrections and selected affiliations come from the appendices of PMC9252830, PMC11223835 and PMC13355071. The last author is provisional only when correspondence data is missing.
- `paper_locations` corrects individual affiliations by paper and author ID. `current_locations` overrides the latest view only, preserving publication affiliations for earlier years. `locations` provides fallback institution IDs. `affiliations` matches literal fragments in raw affiliations. `places` defines extra institutions as [name, city, country, longitude, latitude].
- `projects` overrides the title and thumbnail keyword classification. `identifiers` supplies verified DOIs for changed titles. `manual` supplies author lists for unindexed publications.
- `duplicates` maps a superseded preprint number to the published number. Identical normalized titles between preprints and papers are handled automatically. Review title changes manually.

## Data boundaries

Europe PMC supplies PubMed and preprint records, including group investigators when available. OpenAlex supplies author IDs, corresponding flags and geographic metadata. IDs can split or merge people. Full text corrections are curated. OpenAlex's first resolved affiliation is used per paper. The map takes the latest available location through the chosen end year, even when another project provided that location. Publication years come from the lab archive. The first-year color uses the first year in the current selection. Regions are approximate geographic groupings.

The graph aggregates edges between visible clusters, counting each paper once per pair of clusters. Papers without a recognized Michael Schatz record are retained for review and excluded from edge construction. The map uses rounded exterior rings from Natural Earth 1:110m Admin 0 Countries (public domain).

### Location review

The January review covered 136 previously unmapped records. The name of an author can be corrected with `display_names`. Keep merges ID-specific and check the paper byline before merging. One-to-one overrides follow individual paper affiliations, including the AnVIL [Document S1](https://ars.els-cdn.com/content/image/1-s2.0-S2666979X21001063-mmc1.pdf) member table for #149, the contributor sections of PMC13689509 for #209, and the [published correction](https://doi.org/10.1186/1471-2164-9-534) for #12. For #113 the first listed PubMed affiliation was used. Coordinates approximate cities. An empty institution name indicates a city-only record, excluded from institution counts.

Two P11 fallback locations use the [Ensembl 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC12807669/) byline for Toby Hunt and Marie-Marthe Suner. The #84 fallback locations use the authors’ institutional affiliations at the time. These are only used when a paper-based location is unavailable.
