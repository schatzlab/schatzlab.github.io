"""Validate a generated atlas without using the network."""

import unittest
import update_network as atlas


class AtlasTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.db = atlas.read_js(atlas.DATA / "network.js")
        cls.works = {p["number"]: p for p in cls.db["papers"]}

    def test_publications(self):
        self.assertEqual(len(self.works), len(self.db["papers"]))
        by_number = {p["number"]: p for p in atlas.papers}
        for number, paper in self.works.items():
            self.assertEqual(paper["title"], by_number[number]["title"])
            self.assertTrue(paper["authors"])
            if "pmid" in paper:
                self.assertTrue(paper["pmid"].isdigit())
                self.assertEqual(paper["pmid"], by_number[number]["pmid"])
            self.assertEqual(bool(paper["corresponding"]), "candidate" not in paper)
            for uid in paper["corresponding"] or [paper["candidate"]]:
                self.assertIn(uid, paper["authors"])
            for uid, place in paper["authors"].items():
                self.assertIn(uid, self.db["people"])
                if place:
                    self.assertIn(place, self.db["places"])

    def test_roster(self):
        roster = atlas.read_js(atlas.DATA / "people.js")
        actual = {a["name"] for a in self.db["people"].values() if a["lab"]}
        review = (atlas.ROOT / "scripts/network_review.tsv").read_text()
        actual.update(
            line.split("\t")[2].split(",")[0]
            for line in review.splitlines()
            if "no matched publication" in line
        )
        for group in roster.values():
            for person in group:
                self.assertIn(person["name"].split(",")[0], actual)

    def test_consortia(self):
        self.assertEqual(self.works["201"]["pmid"], "41461908")
        self.assertEqual(self.works["180"]["pmid"], "38769056")
        for n in ("158", "180", "204"):
            self.assertIn("michaelschatz", self.works[n]["corresponding"])
            self.assertIn("enisafgan", self.works[n]["authors"])

        for number, size in {"158": 100, "180": 130, "204": 171, "161": 38}.items():
            paper = self.works[number]
            self.assertTrue(paper["fullByline"])
            self.assertEqual(len(paper["authors"]), size)
            self.assertTrue(all(paper["authors"].values()))

    def test_corrections(self):
        self.assertEqual(len(self.works["P3"]["authors"]), 14)
        self.assertIn("michaelschatz", self.works["P3"]["authors"])
        self.assertEqual(self.works["188"]["project"], "Informatics")
        self.assertFalse(
            {"AnVIL", "HPRC", "T2T"} & {p["project"] for p in self.works.values()}
        )
        self.assertNotEqual(
            atlas.project({"title": "BEATRICE", "cover": "beatrice.webp"}), "Plants"
        )

    def test_projects(self):
        for category, numbers in {
            "Human Genetics": ["P18", "187", "59"],
            "Animal Genomics": ["P9", "193", "8"],
            "Microbiome": ["33", "78", "31", "2"],
            "T2T/HPRC": ["P11", "P12", "156", "162"],
        }.items():
            for n in numbers:
                self.assertEqual(self.works[n]["project"], category)
        for title, expected in [
            ("Human genetic variation", "Human Genetics"),
            ("Vertebrate genome evolution", "Animal Genomics"),
            ("Genome of Escherichia coli", "Microbiome"),
            ("HPRC assembly", "T2T/HPRC"),
            ("T2T assembly", "T2T/HPRC"),
            ("New variant caller", "Informatics"),
        ]:
            self.assertEqual(atlas.project({"title": title, "cover": ""}), expected)

    def test_affiliation_corrections(self):
        self.assertEqual(self.works["P10"]["authors"]["A5087520734"], "I145311948")
        self.assertEqual(self.works["149"]["authors"]["149-alexanderbaumann"], "I107606265")
        for n in ("P3", "P5", "149"):
            self.assertEqual(self.works[n]["authors"]["A5014429383"], "CleverCanarySantaCruz")
        self.assertNotIn("P1-richardmccombie", self.db["people"])
        self.assertIn("A5068226921", self.works["P1"]["authors"])
        for person in self.db["people"].values():
            for field in ("location", "currentPlace"):
                if field in person:
                    self.assertIn(person[field], self.db["places"])

    def test_coordinates(self):
        for name, city, country, lon, lat in self.db["places"].values():
            self.assertLessEqual(abs(lon), 180)
            self.assertLessEqual(abs(lat), 90)


if __name__ == "__main__":
    unittest.main()
