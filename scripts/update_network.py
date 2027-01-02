"""Build the static collaboration atlas. Run from any directory."""

import argparse, difflib, hashlib, json, re, subprocess, time, unicodedata
from pathlib import Path
from urllib.parse import urlencode, quote

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "v2/data"
CACHE = ROOT / "scripts/cache"
CACHE.mkdir(exist_ok=True)
cfg = json.loads((ROOT / "scripts/network_overrides.json").read_text())
source = DATA / "publications.js"


def read_js(path):
    return json.loads(
        re.sub(r",\s*]", "]", path.read_text().split("=", 1)[1].strip().rstrip(";"))
    )


papers = [p for p in read_js(source) if p["category"] in ("Papers", "Preprints")]


def norm(s):
    return re.sub("[^a-z0-9]", "", unicodedata.normalize("NFKD", s.lower()))


def similarity(a, b):
    return difflib.SequenceMatcher(None, norm(a), norm(b), autojunk=False).ratio()


def get(url):
    path = CACHE / (hashlib.sha256(url.encode()).hexdigest() + ".json")
    if (
        path.exists()
        and (not args.refresh or args.offline)
        and not getattr(args, "force", False)
    ):
        return json.loads(path.read_text())
    if args.offline:
        return {}
    time.sleep(0.15)
    try:
        raw = subprocess.check_output(
            ["curl", "-fsSL", "--max-time", "25", "--retry", "1", url]
        )
        result = json.loads(raw)
        path.write_bytes(raw)
        return result
    except (ValueError, subprocess.CalledProcessError):
        print("Lookup failed", url[:130], flush=True)
        return {}


def epmc(query):
    return (
        get(
            "https://www.ebi.ac.uk/europepmc/webservices/rest/search?"
            + urlencode(dict(query=query, format="json", resultType="core"))
        )
        .get("resultList", {})
        .get("result", [])
    )


def resolve(p):
    doi = p.get("doi") or next(
        iter(re.findall(r'10\.\d{4,9}/[^\s<>"?#]+', p["citation"] + " " + p["url"])), ""
    ).rstrip(".,")
    if p["category"] == "Preprints":
        doi = re.sub(r"v\d+.*$", "", doi)
    title = re.sub(r"[^\w ]", " ", p["title"])
    queries = []
    if p.get("pmid"):
        queries.append("EXT_ID:" + p["pmid"] + " AND SRC:MED")
    if doi:
        queries.append('DOI:"' + doi + '"')
    queries.append('TITLE:"' + " ".join(title.split()[:10]) + '"')
    for q in queries:
        hits = epmc(q)
        for r in sorted(
            hits,
            key=lambda x: (
                x.get("source") == "MED",
                similarity(p["title"], x.get("title", "")),
            ),
            reverse=True,
        ):
            if (r["source"] == "PPR") != (p["category"] == "Preprints"):
                continue
            if abs(int(p["year"]) - int(r.get("pubYear", 0))) > 2:
                continue
            score = similarity(p["title"], r.get("title", ""))
            if score >= 0.96 or (
                doi
                and r.get("doi", "").lower() == doi.lower()
                and (score > 0.78 or cfg["identifiers"].get(p["number"]) == doi)
            ):
                return r
    return {}


def fetch(p):
    r = resolve(p)
    doi = (
        r.get("doi")
        or p.get("doi")
        or next(
            iter(
                re.findall(r'10\.\d{4,9}/[^\s<>"?#]+', p["citation"] + " " + p["url"])
            ),
            "",
        ).rstrip(".,")
    )
    if "arxiv.org/abs/" in p["citation"]:
        doi = "10.48550/arXiv." + p["citation"].split("/abs/")[-1]
    oa = (
        get("https://api.openalex.org/works/https://doi.org/" + quote(doi, safe="/"))
        if doi
        else {}
    )
    if (
        oa
        and cfg["identifiers"].get(p["number"]) != doi
        and similarity(oa.get("title") or "", p["title"]) < 0.77
    ):
        oa = {}
    if not oa and not r:
        options = get(
            "https://api.openalex.org/works?"
            + urlencode({"search": p["title"], "per_page": 3})
        ).get("results", [])
        for work in options:
            if (
                similarity(work.get("title") or "", p["title"]) > 0.96
                and abs(work["publication_year"] - int(p["year"])) <= 2
            ):
                oa = work
                break
    print(
        p["number"], r.get("pmid", "-"), doi, len(oa.get("authorships", [])), flush=True
    )
    return r, oa


def key(url):
    return (url or "").split("/")[-1]


def locations(records):
    ids = {
        key(i["id"])
        for r, w in records
        for a in w.get("authorships", [])
        for i in a["institutions"]
        if i.get("id")
    }
    saved = CACHE / "institutions.json"
    places = json.loads(saved.read_text()) if saved.exists() else {}
    todo = sorted(ids if args.refresh else ids - places.keys())
    for start in range(0, len(todo), 70):
        url = (
            "https://api.openalex.org/institutions?filter=openalex:"
            + "%7C".join(todo[start : start + 70])
            + "&per_page=100&select=id,display_name,geo"
        )
        for item in get(url).get("results", []):
            g = item["geo"]
            if g.get("latitude") is not None and g.get("longitude") is not None:
                places[key(item["id"])] = [
                    item["display_name"],
                    g["city"],
                    g["country"],
                    g["longitude"],
                    g["latitude"],
                ]
        saved.write_text(json.dumps(places))
    return {k: places[k] for k in sorted(ids) if k in places}


def short(name):
    parts = re.sub(r"\([^)]*\)|\b(?:Jr|Sr|III|II)\b\.?", "", name.split(",")[0]).split()
    return norm(parts[0] + " " + parts[-1]) if parts else ""


def project(p):
    for name, pattern in [
        ("BioDIGS", "biodigs"),
        ("Galaxy", "galaxy"),
        ("GDSCN", "gdscn"),
        (
            "T2T/HPRC",
            r"t2t|hprc|chm13|human pangenome|complete sequence of a human|telomere.to.telomere consortium",
        ),
        (
            "Informatics",
            r"\b(?:algorithm|software|computational method|variant caller|genotyper|simulator|visualization|fine.mapping|scaffolding|error correction|indexing|alignment tool)s?\b",
        ),
        ("Cancer", "cancer|tumor|tumour|oncolog|leukemia|carcinoma"),
        (
            "Microbiome",
            r"microbiom|microbiot|microbial|microorganism|metagenom|bacteri|prokaryot|archaea|fungal|fungi|yeast|viral|virus|phage|protozo|plasmodium|candida|klebsiella|trichomonas|xanthomonas|escherichia|sars.cov",
        ),
        (
            "Animal Genomics",
            r"\b(?:animal|vertebrate|mammal|insect|nematode|bird|fish|reptile|amphibian|primate|ape|bat|mouse|mice|rat|bee|worm|flatworm|parrot|mosquito|mite|bovine|cow|turkey|pig|dog|cat)s?\b|drosophila|elegans|farmgtex",
        ),
        (
            "Human Genetics",
            r"\bhuman\b|all of us|1000 genomes|autism|rare disease|mendelian|population genetics|genetic association|genetic variation|germline|cardiovascular genetics",
        ),
        (
            "Plants",
            r"\b(?:plants?|rice|maize|tomato\w*|solan\w*|barley|wheat|crops?|soybean|pineapple|sugarcane|arabidopsis|papaya|physalis|spinach|lotus|wollemi)\b",
        ),
    ]:
        if re.search(pattern, p["title"] + " " + p["cover"], re.I):
            return name
    return "Other"


def publication(p):
    # The manifest lets newly written PMID/DOI fields reuse the original lookup.
    if p["number"] in cfg["manual"]:
        return {}, {}
    if p["number"] in cfg["identifiers"]:
        p["doi"] = cfg["identifiers"][p["number"]]
    path = CACHE / (p["number"] + ".record.json")
    if path.exists() and not args.refresh and p["number"] != args.paper:
        item = json.loads(path.read_text())
        if item["input"] == [p.get(k) for k in ("title", "pmid", "doi")]:
            return item["data"]
    args.force = args.paper == p["number"] and not args.offline
    r, w = fetch(p)
    args.force = False
    if w or r:
        doi = r.get("doi") or (w.get("doi") or "").replace("https://doi.org/", "")
        pmid = r.get("pmid") or key(w.get("ids", {}).get("pmid"))
        if doi:
            p["doi"] = doi
        if pmid and p["category"] == "Papers":
            p["pmid"] = str(pmid)
        path.write_text(
            json.dumps(
                dict(input=[p.get(k) for k in ("title", "pmid", "doi")], data=[r, w])
            )
        )
    return r, w


def enrich():
    lines = source.read_text().splitlines(True)
    lookup = {(p["category"], p["number"]): p for p in papers}
    for j, line in enumerate(lines):
        if not line.lstrip().startswith('{"category"'):
            continue
        old = json.loads(line.strip().rstrip(","))
        new = lookup.get((old["category"], old["number"]))
        if new and old != new:
            lines[j] = line.replace(
                line.strip().rstrip(","), json.dumps(new, ensure_ascii=False)
            )
    source.write_text("".join(lines))


def build(records):
    places = locations(records)
    places.update(cfg["places"])
    roster = read_js(DATA / "people.js")
    lab = {
        short(person["name"]): person["name"].split(",")[0]
        for group in roster.values()
        for person in group
    }
    aliases = {short(v): short(k) for k, v in cfg["aliases"].items()}
    faculty = {short(n) for n in cfg["include"]}

    def institution(strings):
        for raw in strings:
            for text, idx in cfg["affiliations"].items():
                if text.lower() in raw.lower() and idx in places:
                    return idx
        return ""

    people = {}
    works = []
    review = []
    confirmed = set()
    used = set()
    published = {norm(p["title"]) for p in papers if p["category"] == "Papers"}
    for p, (r, w) in zip(papers, records):
        n = p["number"]
        if n in cfg["duplicates"] or (
            p["category"] == "Preprints" and norm(p["title"]) in published
        ):
            review.append([n, "skipped duplicate", p["title"]])
            continue
        unique = norm(p.get("doi") or p["title"])
        if unique in used:
            continue
        used.add(unique)
        paper = {
            k: p[k] for k in ("number", "title", "year", "url", "pmid", "doi") if k in p
        }
        paper["project"] = cfg["projects"].get(n, project(p))
        if n in cfg["full_byline"]:
            paper["fullByline"] = True
        authors = {}
        byname = {}
        corr = []

        def add(name, aid="", inst="", corresponding=False):
            if name and ", " in name and not name.endswith((", Jr.", ", Jr", ", III")):
                name = " ".join(reversed(name.split(", ", 1)))
            if (
                not name
                or len(name.split()) < 2
                or re.search(
                    r"consortium|community|collaborat|investigators|working group|study group|network|project|team|^the ",
                    name,
                    re.I,
                )
            ):
                return
            s = aliases.get(short(name), short(name))
            if s in ("mschatz", "michaelschatz"):
                s = "michaelschatz"
            if s in lab or s in faculty:
                uid = s
            else:
                uid = aid or byname.get(s) or n + "-" + norm(name)
            if not aid and s in byname:
                uid = byname[s]
            uid = cfg["merge_ids"].get(uid, uid)
            byname[s] = uid
            person = people.setdefault(
                uid,
                {"name": lab.get(s, name), "lab": s in lab, "include": s in faculty},
            )
            if inst not in places:
                inst = ""
            authors[uid] = authors.get(uid) or inst
            if corresponding and uid not in corr:
                corr.append(uid)

        for a in w.get("authorships", []):
            name = a.get("raw_author_name") or a["author"]["display_name"]
            inst = next(
                (key(i["id"]) for i in a["institutions"] if key(i["id"]) in places), ""
            )
            if not inst:
                inst = institution(a.get("raw_affiliation_strings", []))
            add(name, key(a["author"]["id"]), inst, a.get("is_corresponding"))
        for group, field in [
            ("authorList", "author"),
            ("investigatorList", "investigator"),
        ]:
            for a in r.get(group, {}).get(field, []):
                name = (a.get("firstName", "") + " " + a.get("lastName", "")).strip()
                if not name:
                    continue
                affiliations = a.get("authorAffiliationDetailsList", {}).get(
                    "authorAffiliation", []
                )
                inst = institution([aff["affiliation"] for aff in affiliations])
                s = aliases.get(short(name), short(name))
                if s in byname:
                    uid = byname[s]
                    authors[uid] = authors[uid] or inst
                else:
                    add(name, inst=inst)
        for name, place in cfg["manual"].get(n, {}).get("authors", {}).items():
            add(name, inst=place)
        for name, place in cfg["additional_authors"].get(n, {}).items():
            add(name, inst=place)
        if not authors:
            review.append([n, "missing authors", p["title"]])
            continue
        if "michaelschatz" not in authors:
            review.append([n, "verify Schatz membership", p["title"]])
        for uid, place in cfg["paper_locations"].get(n, {}).items():
            if uid in authors and place in places:
                authors[uid] = place
        if n in cfg["corresponding"]:
            corr = cfg["corresponding"][n]
            if not set(corr) <= authors.keys():
                raise ValueError("Review corresponding IDs for " + n)
            paper["correspondenceSource"] = r.get("pmcid", "manual")
        elif corr:
            paper["correspondenceSource"] = "OpenAlex"
        if corr:
            confirmed.update(corr)
        else:
            listed = r.get("authorList", {}).get("author", [])
            last = listed[-1] if listed else {}
            last_name = short(
                last.get("firstName", "") + " " + last.get("lastName", "")
            )
            paper["candidate"] = byname.get(
                aliases.get(last_name, last_name), next(reversed(authors))
            )
            review.append(
                [n, "last author candidate", people[paper["candidate"]]["name"]]
            )
        paper.update(authors=authors, corresponding=corr)
        works.append(paper)
    for uid, person in people.items():
        if uid in cfg.get("display_names", {}):
            person["name"] = cfg["display_names"][uid]
        person["corresponding"] = uid in confirmed
        if uid in cfg["current_locations"]:
            current = cfg["current_locations"][uid]
            if current not in places:
                raise ValueError(f"Unknown current institution for {uid}: {current}")
            person["currentPlace"] = current
        if uid in cfg["locations"]:
            person["location"] = cfg["locations"][uid]
    located = {uid for work in works for uid, place in work["authors"].items() if place}
    for uid, a in people.items():
        if uid not in located and "location" not in a:
            review.append(["", "missing location", a["name"], uid])
    for person in roster["members"] + roster["alumni"]:
        if short(person["name"]) not in people:
            review.append(["", "no matched publication", person["name"]])
    for paper in works:
        if not paper.get("fullByline") and paper["project"] in ("Galaxy", "BioDIGS"):
            for uid in paper["authors"]:
                a = people[uid]
                if not (a["lab"] or a["include"] or a["corresponding"]):
                    review.append([paper["number"], "faculty review", a["name"], uid])
    report = ROOT / "scripts/network_review.tsv"
    report.write_text(
        "paper\tcheck\tname or title\tid\n"
        + "".join("\t".join(row) + "\n" for row in review)
    )
    db = dict(people=people, papers=works, places=places)
    target = DATA / "network.js"
    if (
        target.exists()
        and any(row[1] == "missing authors" for row in review)
        and len(works) < len(read_js(target)["papers"])
    ):
        raise SystemExit(
            "Fewer papers than previous build. Check network_review.tsv before replacing."
        )
    target.write_text(
        "const network="
        + json.dumps(db, ensure_ascii=False, separators=(",", ":"))
        + ";\n"
    )
    enrich()
    print(
        len(works),
        "works,",
        len(people),
        "people,",
        len(places),
        "institutions,",
        len(confirmed),
        "corresponding authors",
    )


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    for flag in ("offline", "refresh", "fetch-only", "no-snapshot"):
        parser.add_argument("--" + flag, action="store_true")
    parser.add_argument("--paper")
    args = parser.parse_args()
    records = [publication(p) for p in papers]
    if not args.fetch_only:
        build(records)
        if not args.no_snapshot:
            from render_network import render

            render()
