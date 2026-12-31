// Use YYYY-MM-DD or YYYY-MM for tentative dates. End dates are inclusive.
const events = [
  {
    "start": "2028-11-08",
    "end": "2028-11-11",
    "title": "Biological Data Science",
    "url": "https://meetings.cshl.edu/meetings.aspx?meet=DATA&year=28",
    "location": "Cold Spring Harbor, NY"
  },
  {
    "start": "2027-10-26",
    "end": "2027-10-30",
    "title": "American Society of Human Genetics",
    "url": "https://www.ashg.org/meetings/",
    "location": "Nashville, TN"
  },
  {
    "start": "2027-08",
    "title": "AnVIL Community Conference",
    "url": "https://anvilproject.org/",
    "location": ""
  },
  {
    "start": "2027-06-26",
    "end": "2027-07-01",
    "title": "Galaxy Community Conference",
    "url": "https://galaxyproject.org/gcc/",
    "location": "Montreal, Canada"
  },
  {
    "start": "2027-05-11",
    "end": "2027-05-15",
    "title": "Biology of Genomes",
    "url": "https://meetings.cshl.edu/meetings.aspx?meet=GENOME&year=27",
    "location": "Cold Spring Harbor, NY"
  },
  {
    "start": "2027-04-04",
    "end": "2027-04-07",
    "title": "AGBT Agricultural Meeting",
    "url": "https://www.agbt.org/",
    "location": "Miami, FL"
  },
  {
    "start": "2027-03-01",
    "end": "2027-03-04",
    "title": "Advances in Genome Biology and Technology",
    "url": "https://www.agbt.org/",
    "location": "Orlando, FL"
  },
  {
    "start": "2027-01-08",
    "end": "2027-01-12",
    "title": "Plant and Animal Genomes Conference",
    "url": "https://intlpag.org/PAG/",
    "location": "San Diego, CA"
  },
  {
    "start": "2026-11-04",
    "end": "2026-11-07",
    "title": "Biological Data Science",
    "url": "https://meetings.cshl.edu/meetings.aspx?meet=DATA&year=26",
    "location": "Cold Spring Harbor, NY"
  },
  {
    "start": "2026-10-20",
    "end": "2026-10-24",
    "title": "American Society of Human Genetics",
    "url": "https://www.ashg.org/meetings/",
    "location": "Montreal, Canada"
  },
  {
    "start": "2026-08-31",
    "end": "2026-09-01",
    "title": "AnVIL Community Conference",
    "url": "https://anvilproject.org/events/anvil2026-community-conference",
    "location": "Cambridge, MA"
  },
  {
    "start": "2026-06-22",
    "end": "2026-06-27",
    "title": "Galaxy Community Conference",
    "url": "https://galaxyproject.org/events/gcc2026/",
    "location": "Clermont-Ferrand, France"
  },
  {
    "start": "2026-05-05",
    "end": "2026-05-09",
    "title": "Biology of Genomes",
    "url": "https://meetings.cshl.edu/meetings.aspx?meet=GENOME&year=26",
    "location": "Cold Spring Harbor, NY"
  },
  {
    "start": "2026-02-23",
    "end": "2026-02-26",
    "title": "Advances in Genome Biology and Technology",
    "url": "https://www.agbt.org/past-meetings",
    "location": "Orlando, FL"
  },
  {
    "start": "2026-01-09",
    "end": "2026-01-14",
    "title": "Plant and Animal Genomes Conference",
    "url": "https://intlpag.org/PAG/program/archives/pag-33-archives",
    "location": "San Diego, CA"
  },
  {
    "start": "2025-11-05",
    "end": "2025-11-08",
    "title": "Genome Informatics",
    "url": "https://meetings.cshl.edu/meetings.aspx?meet=INFO&year=25",
    "location": "Cold Spring Harbor, NY"
  },
  {
    "start": "2025-10-14",
    "end": "2025-10-18",
    "title": "American Society of Human Genetics",
    "url": "https://www.ashg.org/meetings/",
    "location": "Boston, MA"
  },
  {
    "start": "2025-09-03",
    "end": "2025-09-05",
    "title": "AnVIL Community Conference",
    "url": "https://anvilproject.org/events/anvil2025-community-conference",
    "location": "Nashville, TN"
  },
  {
    "start": "2025-06-23",
    "end": "2025-06-26",
    "title": "Galaxy and Bioconductor Community Conference",
    "url": "https://gbcc2025.bioconductor.org/",
    "location": "Cold Spring Harbor, NY"
  },
  {
    "start": "2025-05-06",
    "end": "2025-05-10",
    "title": "Biology of Genomes",
    "url": "https://meetings.cshl.edu/meetings.aspx?meet=GENOME&year=25",
    "location": "Cold Spring Harbor, NY"
  },
  {
    "start": "2025-03-31",
    "end": "2025-04-02",
    "title": "AGBT Agricultural Meeting",
    "url": "https://www.agbt.org/past-meetings",
    "location": "Orlando, FL"
  },
  {
    "start": "2025-02-23",
    "end": "2025-02-26",
    "title": "Advances in Genome Biology and Technology",
    "url": "https://www.agbt.org/past-meetings",
    "location": "Marco Island, FL"
  },
  {
    "start": "2025-01-10",
    "end": "2025-01-15",
    "title": "Plant and Animal Genomes Conference",
    "url": "https://intlpag.org/PAG/program/archives/pag-32-archives",
    "location": "San Diego, CA"
  },
  {
    "start": "2024-11-13",
    "end": "2024-11-16",
    "title": "Biological Data Science",
    "url": "https://meetings.cshl.edu/meetings.aspx?meet=DATA&year=24",
    "location": "Cold Spring Harbor, NY"
  },
  {
    "start": "2024-11-12",
    "end": "2024-11-13",
    "title": "AnVIL Community Conference",
    "url": "https://anvilproject.org/events/anvil2024-community-conference",
    "location": "Cold Spring Harbor, NY"
  },
  {
    "start": "2024-11-05",
    "end": "2024-11-09",
    "title": "American Society of Human Genetics",
    "url": "https://www.ashg.org/meetings/",
    "location": "Denver, CO"
  },
  {
    "start": "2024-09-04",
    "end": "2024-09-06",
    "title": "AGBT Precision Health",
    "url": "https://www.agbt.org/past-meetings",
    "location": "Denver, CO"
  },
  {
    "start": "2024-06-24",
    "end": "2024-06-29",
    "title": "Galaxy Community Conference",
    "url": "https://galaxyproject.org/events/gcc2024/",
    "location": "Brno, Czechia"
  },
  {
    "start": "2024-05-07",
    "end": "2024-05-11",
    "title": "Biology of Genomes",
    "url": "https://meetings.cshl.edu/meetings.aspx?meet=GENOME&year=24",
    "location": "Cold Spring Harbor, NY"
  },
  {
    "start": "2024-04-29",
    "end": "2024-05-02",
    "title": "RECOMB",
    "url": "https://recomb.org/recomb2024/",
    "location": "Boston, MA"
  },
  {
    "start": "2024-04-15",
    "end": "2024-04-17",
    "title": "AGBT Agricultural Meeting",
    "url": "https://www.agbt.org/past-meetings",
    "location": "Phoenix, AZ"
  },
  {
    "start": "2024-02-05",
    "end": "2024-02-08",
    "title": "Advances in Genome Biology and Technology",
    "url": "https://www.agbt.org/past-meetings",
    "location": "Orlando, FL"
  },
  {
    "start": "2024-01-12",
    "end": "2024-01-17",
    "title": "Plant and Animal Genomes Conference",
    "url": "https://intlpag.org/PAG/program/archives/pag-31-archives",
    "location": "San Diego, CA"
  },
  {
    "start": "2023-12-06",
    "end": "2023-12-09",
    "title": "Genome Informatics",
    "url": "https://meetings.cshl.edu/meetings.aspx?meet=INFO&year=23",
    "location": "Cold Spring Harbor, NY"
  },
  {
    "start": "2023-11-01",
    "end": "2023-11-05",
    "title": "American Society of Human Genetics",
    "url": "https://www.ashg.org/meetings/",
    "location": "Washington, DC"
  },
  {
    "start": "2023-09-07",
    "end": "2023-09-09",
    "title": "AGBT Precision Health",
    "url": "https://www.agbt.org/past-meetings",
    "location": "San Diego, CA"
  },
  {
    "start": "2023-07-10",
    "end": "2023-07-16",
    "title": "Galaxy Community Conference",
    "url": "https://galaxyproject.org/events/gcc2023/",
    "location": "Brisbane, Australia"
  },
  {
    "start": "2023-05-09",
    "end": "2023-05-13",
    "title": "Biology of Genomes",
    "url": "https://meetings.cshl.edu/meetings.aspx?meet=GENOME&year=23",
    "location": "Cold Spring Harbor, NY"
  },
  {
    "start": "2023-03-27",
    "end": "2023-03-29",
    "title": "AGBT Agricultural Meeting",
    "url": "https://www.agbt.org/past-meetings",
    "location": "San Antonio, TX"
  },
  {
    "start": "2023-02-06",
    "end": "2023-02-09",
    "title": "Advances in Genome Biology and Technology",
    "url": "https://www.agbt.org/past-meetings",
    "location": "Hollywood, FL"
  },
  {
    "start": "2023-01-13",
    "end": "2023-01-18",
    "title": "Plant and Animal Genomes Conference",
    "url": "https://intlpag.org/PAG/program/archives/pag-30-archives",
    "location": "San Diego, CA"
  },
  {
    "start": "2022-11-09",
    "end": "2022-11-12",
    "title": "Biological Data Science",
    "url": "https://meetings.cshl.edu/meetings.aspx?meet=DATA&year=22",
    "location": "Cold Spring Harbor, NY"
  },
  {
    "start": "2022-10-25",
    "end": "2022-10-29",
    "title": "American Society of Human Genetics",
    "url": "https://www.ashg.org/meetings/",
    "location": "Los Angeles, CA"
  },
  {
    "start": "2022-07-17",
    "end": "2022-07-23",
    "title": "Galaxy Community Conference",
    "url": "https://galaxyproject.org/events/gcc2022/",
    "location": "Minneapolis, MN"
  },
  {
    "start": "2022-06-06",
    "end": "2022-06-09",
    "title": "Advances in Genome Biology and Technology",
    "url": "https://www.agbt.org/past-meetings",
    "location": "Orlando, FL"
  },
  {
    "start": "2022-05-10",
    "end": "2022-05-14",
    "title": "Biology of Genomes",
    "url": "https://meetings.cshl.edu/meetings.aspx?meet=GENOME&year=22",
    "location": "Cold Spring Harbor, NY"
  },
  {
    "start": "2022-04-04",
    "end": "2022-04-06",
    "title": "AGBT Agricultural Meeting",
    "url": "https://www.agbt.org/past-meetings",
    "location": "Coronado, CA"
  },
  {
    "start": "2022-01-08",
    "end": "2022-01-12",
    "title": "Plant and Animal Genomes Conference",
    "url": "https://intlpag.org/PAG/",
    "location": "Virtual"
  },
  {
    "start": "2021-11-03",
    "end": "2021-11-05",
    "title": "Genome Informatics",
    "url": "https://meetings.cshl.edu/meetings.aspx?meet=INFO&year=21",
    "location": "Virtual"
  },
  {
    "start": "2021-10-18",
    "end": "2021-10-22",
    "title": "American Society of Human Genetics",
    "url": "https://www.ashg.org/meetings/future-past/",
    "location": "Virtual"
  },
  {
    "start": "2021-06-28",
    "end": "2021-07-10",
    "title": "Galaxy Community Conference",
    "url": "https://www.vibconferences.be/events/gcc2021-virtual-edition",
    "location": "Virtual"
  },
  {
    "start": "2021-05-11",
    "end": "2021-05-14",
    "title": "Biology of Genomes",
    "url": "https://meetings.cshl.edu/meetings.aspx?meet=GENOME&year=21",
    "location": "Virtual"
  },
  {
    "start": "2021-03-01",
    "end": "2021-03-03",
    "title": "Advances in Genome Biology and Technology",
    "url": "https://www.agbt.org/past-meetings",
    "location": "Virtual"
  },
  {
    "start": "2020-11-04",
    "end": "2020-11-06",
    "title": "Biological Data Science",
    "url": "https://meetings.cshl.edu/meetings.aspx?meet=DATA&year=20",
    "location": "Virtual"
  },
  {
    "start": "2020-10-27",
    "end": "2020-10-30",
    "title": "American Society of Human Genetics",
    "url": "https://www.ashg.org/meetings/future-past/",
    "location": "Virtual"
  },
  {
    "start": "2020-09-14",
    "end": "2020-09-17",
    "title": "German Conference on Bioinformatics (GCB)",
    "url": "https://gcb2020.de/",
    "location": "Virtual"
  },
  {
    "start": "2020-07-15",
    "end": "2020-07-16",
    "title": "HiTSeq",
    "url": "https://www.hitseq.org/",
    "location": "Virtual"
  },
  {
    "start": "2020-06-23",
    "end": "2020-06-26",
    "title": "JAX Workshop on Long-Read Sequencing",
    "location": "Farmington, CT (as announced)"
  },
  {
    "start": "2020-05-05",
    "end": "2020-05-08",
    "title": "Biology of Genomes",
    "url": "https://meetings.cshl.edu/meetings.aspx?meet=GENOME&year=20",
    "location": "Virtual"
  },
  {
    "start": "2020-02-23",
    "end": "2020-02-26",
    "title": "Advances in Genome Biology and Technology",
    "url": "https://www.agbt.org/past-meetings",
    "location": "Marco Island, FL"
  },
  {
    "start": "2020-01-11",
    "end": "2020-01-15",
    "title": "Plant and Animal Genomes Conference",
    "url": "https://intlpag.org/PAG/",
    "location": "San Diego, CA"
  },
  {
    "start": "2019-11-06",
    "end": "2019-11-09",
    "title": "Genome Informatics",
    "url": "https://meetings.cshl.edu/meetings.aspx?meet=INFO&year=19",
    "location": "Cold Spring Harbor, NY"
  },
  {
    "start": "2019-10-07",
    "end": "2019-10-09",
    "title": "Australian Genomic Technologies Association (AGTA)",
    "url": "https://agtaconference.org/",
    "location": "Melbourne, Australia"
  },
  {
    "start": "2019-09-17",
    "end": "2019-09-20",
    "title": "JAX Workshop on Long-Read Sequencing",
    "location": "Farmington, CT"
  },
  {
    "start": "2019-05-07",
    "end": "2019-05-11",
    "title": "Biology of Genomes",
    "url": "https://meetings.cshl.edu/meetings.aspx?meet=GENOME&year=19",
    "location": "Cold Spring Harbor, NY"
  },
  {
    "start": "2019-05-05",
    "end": "2019-05-08",
    "title": "RECOMB",
    "url": "https://recomb.org/proceedings/proceedings/2020-2016/2019/",
    "location": "Washington, DC"
  },
  {
    "start": "2019-02-27",
    "end": "2019-03-02",
    "title": "Advances in Genome Biology and Technology",
    "url": "https://www.agbt.org/past-meetings",
    "location": "Marco Island, FL"
  },
  {
    "start": "2019-01-12",
    "end": "2019-01-16",
    "title": "Plant and Animal Genomes Conference",
    "url": "https://intlpag.org/PAG/",
    "location": "San Diego, CA"
  },
  {
    "start": "2018-11-07",
    "end": "2018-11-10",
    "title": "Biological Data Science",
    "url": "https://meetings.cshl.edu/meetings.aspx?meet=DATA&year=18",
    "location": "Cold Spring Harbor, NY"
  },
  {
    "start": "2018-09-28",
    "end": "2018-09-29",
    "title": "Workshop on the Future of Algorithms in Biology",
    "location": "Carnegie Mellon University, Pittsburgh, PA"
  },
  {
    "start": "2018-05-08",
    "end": "2018-05-12",
    "title": "Biology of Genomes",
    "url": "https://meetings.cshl.edu/meetings.aspx?meet=GENOME&year=18",
    "location": "Cold Spring Harbor, NY"
  },
  {
    "start": "2018-04-23",
    "end": "2018-04-25",
    "title": "JAX Workshop on Long-Read Sequencing",
    "location": "Farmington, CT"
  },
  {
    "start": "2018-02-12",
    "end": "2018-02-15",
    "title": "Advances in Genome Biology and Technology",
    "url": "https://www.agbt.org/past-meetings",
    "location": "Orlando, FL"
  },
  {
    "start": "2018-01-13",
    "end": "2018-01-17",
    "title": "Plant and Animal Genomes Conference",
    "url": "https://intlpag.org/PAG/",
    "location": "San Diego, CA"
  },
  {
    "start": "2017-11-01",
    "end": "2017-11-04",
    "title": "Genome Informatics",
    "url": "https://meetings.cshl.edu/meetings.aspx?meet=INFO&year=17",
    "location": "Cold Spring Harbor, NY"
  },
  {
    "start": "2017-08-02",
    "title": "Making Use of Emerging Technologies",
    "location": "Cold Spring Harbor, NY"
  },
  {
    "start": "2017-07-10",
    "title": "UCLA Computational Genomics Summer Institute",
    "url": "https://computationalgenomics.bioinformatics.ucla.edu/portfolio/michael-schatz-advances-in-genome-sequencing-and-assembly/",
    "location": "Los Angeles, CA"
  },
  {
    "start": "2017-06-28",
    "title": "PacBio Users Meeting",
    "url": "https://programs.pacificbiosciences.com/l/1652/2017-03-25/3sn5p2",
    "location": "Baltimore, MD"
  }
];
