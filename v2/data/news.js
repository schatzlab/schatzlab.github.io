// Use YYYY-MM-DD dates. The five most recent entries appear on the homepage.
const news = [
  {
    "date": "2026-12-16",
    "title": "Congratulations to Kavya Vaddadi for defending her PhD!",
    "url": "https://www.linkedin.com/in/kavya-vaddadi-75385022/"
  },
  {
    "date": "2026-11-20",
    "title": "Congratulations to Alex Sweeten for defending his PhD!",
    "url": "https://www.linkedin.com/in/alex-sweeten/"
  },
  {
    "date": "2026-11-18",
    "title": "Schatz named a highly cited researcher by Clarivate in Biology and Biochemistry",
    "url": "https://clarivate.com/highly-cited-researchers/?action=clv_hcr_members_filter&clv-paged=1&clv-category=&clv-institution=&clv-region=&clv-name=schatz%2C%20michael"
  },
  {
    "date": "2026-11-04",
    "title": "Evolution-guided association mapping using long-read genomes from a self-identified Black or African American cohort in All of Us",
    "url": "https://www.medrxiv.org/content/10.64898/2026.11.03.26367195v1"
  },
  {
    "date": "2026-11-03",
    "title": "The Common Fund Data Ecosystem",
    "url": "https://www.cell.com/patterns/fulltext/S2666-3899(26)00223-0"
  },
  {
    "date": "2026-11-02",
    "title": "Genetic and Epigenetic Landscape of Self-Identified Hispanics/Latino in All Of Us",
    "url": "https://www.biorxiv.org/content/10.64898/2026.10.30.763191v1"
  },
  {
    "date": "2026-10-29",
    "title": "Microbiology Galaxy Lab: a community-driven gateway for reproducible and FAIR analysis of microbiological data",
    "url": "https://www.nature.com/articles/s42003-026-10750-7"
  },
  {
    "date": "2026-10-28",
    "title": "Verifiable Agentic Science on Public Infrastructure",
    "url": "https://www.biorxiv.org/content/10.64898/2026.10.26.761864v1"
  },
  {
    "date": "2026-10-22",
    "title": "Panagram reveals pangenome architectures underlying trait variation in plants and animals",
    "url": "https://www.biorxiv.org/content/10.64898/2026.10.21.760756v1"
  },
  {
    "date": "2026-10-14",
    "title": "Voices from contributors to Cell Genomics",
    "url": "https://www.cell.com/cell-genomics/fulltext/S2666-979X(26)00258-2"
  },
  {
    "date": "2026-09-29",
    "title": "Structural variation in repeat elements is widespread in normal human tissues and in tumorigenesis",
    "url": "https://www.biorxiv.org/content/10.64898/2026.09.22.753313v1"
  },
  {
    "date": "2026-09-16",
    "title": "Perseus: Lineage-Aware Refinement of Kraken2 Taxonomic Classification for Long Read Metagenomes",
    "url": "https://academic.oup.com/bioinformatics/advance-article/doi/10.1093/bioinformatics/btag687/8802100"
  },
  {
    "date": "2026-08-31",
    "title": "A 515,579-Genome Reference Panel Improves Rare-Variant Imputation Across Multiple Underrepresented Populations",
    "url": "https://www.medrxiv.org/content/10.64898/2026.08.25.26361247v1"
  },
  {
    "date": "2026-08-25",
    "title": "A high-resolution human pangenome structural variant resource for improved disease association",
    "url": "https://www.medrxiv.org/content/10.64898/2026.08.21.26361050v1.full"
  },
  {
    "date": "2026-08-18",
    "title": "AniAnn’s: alignment-free annotation of tandem repeat arrays using fast average nucleotide identity estimates",
    "url": "https://academic.oup.com/bioinformatics/article/42/8/btag581/8750945"
  },
  {
    "date": "2026-08-06",
    "title": "A complete diploid human genome benchmark for personalized genomics",
    "url": "https://www.cell.com/cell/fulltext/S0092-8674(26)00703-8"
  },
  {
    "date": "2026-08-06",
    "title": "JHU Hub article: Human Genome Milestone Opens Door for Personalized Genomics",
    "url": "https://hub.jhu.edu/2026/08/06/complete-human-genome-johns-hopkins/"
  },
  {
    "date": "2026-07-22",
    "title": "HPRC2: A human pangenome reference with near-complete coverage of common genetic variation",
    "url": "https://www.biorxiv.org/content/10.64898/2026.07.21.739710v1"
  },
  {
    "date": "2026-07-02",
    "title": "CALM: Interpretable Cross-Modal Alignment for Biomarker Discovery from Unpaired Data",
    "url": "https://arxiv.org/abs/2607.01656"
  },
  {
    "date": "2026-06-30",
    "title": "Indirect genomic effects shape cancer risk across species",
    "url": "https://www.biorxiv.org/content/10.64898/2026.06.29.735167v1"
  },
  {
    "date": "2026-06-26",
    "title": "The Vertebrate Genomes Project Phase I: A global reference genome resource",
    "url": "https://www.biorxiv.org/content/10.64898/2026.06.24.732306v1"
  },
  {
    "date": "2026-06-10",
    "title": "Galaxy for accessible, reproducible, and collaborative data analyses: 2026 update",
    "url": "https://academic.oup.com/nar/advance-article/doi/10.1093/nar/gkag469/8704296?login=false"
  },
  {
    "date": "2026-06-05",
    "title": "Population-scale variability at short tandem repeat loci reveals pathogenicity signature",
    "url": "https://www.biorxiv.org/content/10.1101/2025.01.06.631535v3"
  },
  {
    "date": "2026-05-17",
    "title": "The Common Fund Data Ecosystem (CFDE)",
    "url": "https://www.biorxiv.org/content/10.64898/2026.04.10.717672v2.abstract"
  },
  {
    "date": "2026-04-10",
    "title": "Assembling unmapped reads reveals hidden variation in South Asian genomes",
    "url": "https://www.nature.com/articles/s41467-026-71755-8"
  },
  {
    "date": "2026-03-09",
    "title": "Perseus: Lineage-Aware Refinement of Kraken2 Taxonomic Classification for Long Read Metagenomes",
    "url": "https://www.biorxiv.org/content/10.64898/2026.03.06.710148v1"
  },
  {
    "date": "2026-02-21",
    "title": "A neofunctionalized flowering antagonist created an evolutionary contingency that channeled Solanaceae adaptation",
    "url": "https://www.biorxiv.org/content/10.64898/2026.02.20.707063v1"
  },
  {
    "date": "2026-01-28",
    "title": "AniAnn's: alignment-free annotation of tandem repeat arrays using fast average nucleotide identity estimates",
    "url": "https://www.biorxiv.org/content/10.64898/2026.01.27.702063v1"
  },
  {
    "date": "2026-01-26",
    "title": "Behavioral Assessment Reliability in Clinical Phenotyping and Biomarker Research for Autism",
    "url": "https://www.medrxiv.org/content/10.64898/2026.01.24.25343227v1"
  },
  {
    "date": "2025-12-31",
    "title": "Standardizing RNA-seq Analysis of Fungal Pathogens Using BRC-Analytics and Agentic AI: A Candidozyma auris Case Study",
    "url": "https://www.biorxiv.org/content/10.64898/2025.12.30.697050v1"
  },
  {
    "date": "2025-12-29",
    "title": "Unearthing soil biodiversity through collaborative genomic research and education",
    "url": "https://www.nature.com/articles/s41588-025-02442-5"
  },
  {
    "date": "2025-12-07",
    "title": "Engineering compact Physalis peruviana (goldenberry) to promote its potential as a global crop",
    "url": "https://nph.onlinelibrary.wiley.com/doi/10.1002/ppp3.70140"
  },
  {
    "date": "2025-11-25",
    "title": "Congratulations to Dr. Bohan Ni for defending his Ph.D.!",
    "url": "https://www.linkedin.com/in/bohan-genomics/"
  },
  {
    "date": "2025-11-17",
    "title": "Genomic Next-Token Predictors are In-Context Learners",
    "url": "https://arxiv.org/abs/2511.12797"
  },
  {
    "date": "2025-11-17",
    "title": "Insights into the Datasets, Tools, and Training Needs of the AnVIL Community: 2024",
    "url": "https://www.biorxiv.org/content/10.1101/2025.11.14.688517v1"
  },
  {
    "date": "2025-11-12",
    "title": "Schatz named one of the most highly cited researchers in the world for Biology and Biochemstry by Clarivate",
    "url": "https://clarivate.com/highly-cited-researchers/?action=clv_hcr_members_filter&clv-paged=1&clv-category=&clv-institution=&clv-region=&clv-name=schatz"
  },
  {
    "date": "2025-10-15",
    "title": "From data to publication in a browser with BRC-Analytics: Evolutionary dynamics of coding overlaps in measles virus",
    "url": "https://www.biorxiv.org/content/10.1101/2025.10.13.682095v2"
  },
  {
    "date": "2025-10-05",
    "title": "Population-scale Long-read Sequencing in the All of Us Research Program",
    "url": "https://www.medrxiv.org/content/10.1101/2025.10.02.25336942v1"
  },
  {
    "date": "2025-09-22",
    "title": "A complete diploid human genome benchmark for personalized genomics",
    "url": "https://www.biorxiv.org/content/10.1101/2025.09.21.677443v1"
  },
  {
    "date": "2025-08-22",
    "title": "Learning Explainable Imaging-Genetics Associations Related to a Neurological Disorder",
    "url": "https://arxiv.org/abs/2508.18303"
  },
  {
    "date": "2025-08-19",
    "title": "Engineering compact Physalis peruviana (goldenberry) to promote its potential as a global crop",
    "url": "https://www.biorxiv.org/content/10.1101/2025.08.15.670557v1"
  },
  {
    "date": "2025-08-19",
    "title": "Improving the FAIRness and Sustainability of the NHGRI Resources Ecosystem",
    "url": "https://arxiv.org/abs/2508.13498"
  },
  {
    "date": "2025-06-24",
    "title": "Comparative genomics of the parasite Trichomonas vaginalis reveals genes involved in spillover from birds to humans",
    "url": "https://www.nature.com/articles/s41467-025-61483-w"
  },
  {
    "date": "2025-06-13",
    "title": "Congratulations to Mahler Revsine for being awarded an NSF GRFP fellowship",
    "url": "https://www.research.gov/grfp/"
  },
  {
    "date": "2025-05-14",
    "title": "Assembling unmapped reads reveals hidden variation in South Asian genomes",
    "url": "https://www.biorxiv.org/content/10.1101/2025.05.14.653340v1"
  },
  {
    "date": "2025-05-09",
    "title": "Schatz featured on NPR Science Friday \"Scientists Identify Genes For Tomato And Eggplant Size\"",
    "url": "https://www.sciencefriday.com/segments/genes-for-tomato-and-eggplant-size/"
  },
  {
    "date": "2025-04-23",
    "title": "Congratulations to Arun Das for defending his PhD",
    "url": "http://arundas.org"
  },
  {
    "date": "2025-04-09",
    "title": "Complete sequencing of ape genomes",
    "url": "https://www.nature.com/articles/s41586-025-08816-3"
  },
  {
    "date": "2025-04-09",
    "title": "Nature News and Views: Complete ape genomes offer a close-up view of human evolution",
    "url": "https://www.nature.com/articles/d41586-025-00912-8"
  },
  {
    "date": "2025-03-28",
    "title": "Uncalled4 improves nanopore DNA and RNA modification detection via fast and accurate signal alignment",
    "url": "https://www.nature.com/articles/s41592-025-02631-4"
  },
  {
    "date": "2025-03-24",
    "title": "Integration of transcriptomics and long-read genomics prioritizes structural variants in rare disease",
    "url": "https://genome.cshlp.org/content/early/2025/03/19/gr.279323.124.abstract"
  },
  {
    "date": "2025-03-22",
    "title": "Unraveling the hidden complexity of cancer through long-read sequencing",
    "url": "https://genome.cshlp.org/content/early/2025/03/19/gr.280041.124"
  },
  {
    "date": "2025-03-17",
    "title": "The Farm Animal Genotype–Tissue Expression (FarmGTEx) Project",
    "url": "https://www.nature.com/articles/s41588-025-02121-5"
  },
  {
    "date": "2025-03-05",
    "title": "Solanum pan-genetics reveals paralogues as contingencies in crop engineering",
    "url": "https://www.nature.com/articles/s41586-025-08619-6"
  },
  {
    "date": "2025-03-05",
    "title": "Nature News & Views on pan-sol paper: Genus-wide plant pangenome could inform next-generation crop design",
    "url": "https://www.nature.com/articles/d41586-025-00544-y"
  },
  {
    "date": "2025-03-05",
    "title": "JHU Hub Article: Scientists discover genes to grow bigger tomatoes and eggplants",
    "url": "https://hub.jhu.edu/2025/03/05/engineering-genes-to-grow-bigger-tomatoes-and-eggplants/"
  },
  {
    "date": "2025-03-02",
    "title": "Mem-based pangenome indexing for k-mer queries",
    "url": "https://almob.biomedcentral.com/articles/10.1186/s13015-025-00272-y"
  },
  {
    "date": "2025-01-31",
    "title": "k-mer approaches for biodiversity genomics",
    "url": "https://genome.cshlp.org/content/early/2025/01/31/gr.279452.124"
  },
  {
    "date": "2024-12-30",
    "title": "MaizeCODE reveals bi-directionally expressed enhancers that harbor molecular signatures of maize domestication",
    "url": "https://www.nature.com/articles/s41467-024-55195-w"
  },
  {
    "date": "2024-12-27",
    "title": "microGalaxy: A gateway to tools, workflows, and training for reproducible and FAIR analysis of microbial data",
    "url": "https://www.biorxiv.org/content/10.1101/2024.12.23.629682v1"
  },
  {
    "date": "2024-12-25",
    "title": "Comparative genomics of the sexually transmitted parasite Trichomonas vaginalis reveals relaxed and convergent evolution and genes involved in spillover from birds to humans",
    "url": "https://www.biorxiv.org/content/10.1101/2024.12.22.629724v1"
  },
  {
    "date": "2024-11-19",
    "title": "Schatz named among the most highly cited researchers in the world for 2024",
    "url": "https://clarivate.com/highly-cited-researchers/?action=clv_hcr_members_filter&clv-paged=1&clv-category=&clv-institution=&clv-region=&clv-name=schatz%2C%20michael"
  },
  {
    "date": "2024-11-06",
    "title": "Gapless assembly of complete human and plant chromosomes using only nanopore sequencing",
    "url": "https://genome.cshlp.org/content/early/2024/11/04/gr.279334.124"
  },
  {
    "date": "2024-10-03",
    "title": "BEATRICE: Bayesian Fine-mapping from Summary Data using Deep Variational Inference",
    "url": "https://academic.oup.com/bioinformatics/advance-article/doi/10.1093/bioinformatics/btae590/7808857"
  },
  {
    "date": "2024-10-02",
    "title": "High-coverage nanopore sequencing of samples from the 1000 Genomes Project to build a comprehensive catalog of human genetic variation",
    "url": "https://genome.cshlp.org/content/early/2024/10/02/gr.279273.124"
  },
  {
    "date": "2024-09-14",
    "title": "Solanum pan-genomics and pan-genetics reveal paralogs as contingencies in crop engineering",
    "url": "https://www.biorxiv.org/content/10.1101/2024.09.10.612244v1"
  },
  {
    "date": "2024-09-09",
    "title": "Differences in activity and stability drive transposable element variation in tropical and temperate maize",
    "url": "https://genome.cshlp.org/content/early/2024/09/06/gr.278131.123.abstract"
  },
  {
    "date": "2024-08-26",
    "title": "Welcome Nicole Brown to the lab!",
    "url": "./people/index.html"
  },
  {
    "date": "2024-08-07",
    "title": "ModDotPlot—rapid and interactive visualization of tandem repeats",
    "url": "https://academic.oup.com/bioinformatics/advance-article/doi/10.1093/bioinformatics/btae493/7729118"
  },
  {
    "date": "2024-08-06",
    "title": "Convergent evolution of plant prickles by repeated gene co-option over deep time",
    "url": "https://www.science.org/doi/10.1126/science.ado1663"
  },
  {
    "date": "2024-07-31",
    "title": "Complete sequencing of ape genomes",
    "url": "https://www.biorxiv.org/content/10.1101/2024.07.31.605654v1"
  },
  {
    "date": "2024-07-15",
    "title": "Congratulations to Dr. Katharine Jenike for defending her Ph.D.!",
    "url": "https://www.linkedin.com/in/kmjenike/"
  },
  {
    "date": "2024-07-01",
    "title": "Interspecies regulatory landscapes and elements revealed by novel joint systematic integration of human and mouse blood cell epigenomes",
    "url": "https://genome.cshlp.org/content/early/2024/07/01/gr.277950.123.abstract"
  },
  {
    "date": "2024-06-06",
    "title": "How a small group of scientists and educators are enhancing the diversity of the genomics workforce",
    "url": "https://www.genome.gov/news/news-release/how-a-small-group-of-scientists-and-educators-are-enhancing-the-diversity-of-the-genomics-workforce"
  },
  {
    "date": "2024-05-29",
    "title": "The complete sequence and comparative analysis of ape sex chromosomes",
    "url": "https://www.nature.com/articles/s41586-024-07473-2"
  },
  {
    "date": "2024-05-22",
    "title": "MEM-based pangenome indexing for k-mer queries",
    "url": "https://www.biorxiv.org/content/10.1101/2024.05.20.595044v1"
  },
  {
    "date": "2024-05-21",
    "title": "The Galaxy platform for accessible, reproducible, and collaborative data analyses: 2024 update",
    "url": "https://academic.oup.com/nar/advance-article/doi/10.1093/nar/gkae410/7676834"
  },
  {
    "date": "2024-05-17",
    "title": "Congratulations to Dr. Margaret Starostik for defending her Ph.D.!",
    "url": "",
    "links": []
  },
  {
    "date": "2024-04-25",
    "title": "Beyond the Human Genome Project: The Age of Complete Human Genome Sequences and Pangenome References",
    "url": "https://www.annualreviews.org/content/journals/10.1146/annurev-genom-021623-081639"
  },
  {
    "date": "2024-04-19",
    "title": "ModDotPlot - Rapid and interactive visualization of complex repeats",
    "url": "https://www.biorxiv.org/content/10.1101/2024.04.15.589623v1"
  },
  {
    "date": "2024-04-02",
    "title": "Guide to k-mer approaches for genomics across the tree of life",
    "url": "https://arxiv.org/abs/2404.01519"
  },
  {
    "date": "2024-03-26",
    "title": "Integration of transcriptomics and long-read genomics prioritizes structural variants in rare disease",
    "url": "https://www.medrxiv.org/content/10.1101/2024.03.22.24304565v1"
  },
  {
    "date": "2024-03-17",
    "title": "Gapless assembly of complete human and plant chromosomes using only nanopore sequencing",
    "url": "https://www.biorxiv.org/content/10.1101/2024.03.15.585294v1"
  },
  {
    "date": "2024-03-11",
    "title": "Uncalled4 improves nanopore DNA and RNA modification detection via fast and accurate signal alignment",
    "url": "https://www.biorxiv.org/content/10.1101/2024.03.05.583511v1"
  },
  {
    "date": "2024-03-07",
    "title": "Nanopore sequencing of 1000 Genomes Project samples to build a comprehensive catalog of human genetic variation",
    "url": "https://www.medrxiv.org/content/10.1101/2024.03.05.24303792v1"
  },
  {
    "date": "2024-02-23",
    "title": "MaizeCODE reveals bi-directionally expressed enhancers that harbor molecular signatures of maize domestication",
    "url": "https://www.biorxiv.org/content/10.1101/2024.02.22.581585v1"
  },
  {
    "date": "2024-02-22",
    "title": "Convergent evolution of plant prickles is driven by repeated gene co-option over deep time",
    "url": "https://www.biorxiv.org/content/10.1101/2024.02.21.581474v1"
  },
  {
    "date": "2024-02-08",
    "title": "BioDIGS at AGBT: BioDiversity and Informatics for Genomics Scholars",
    "url": "https://schatz-lab.org/presentations/2024/2024.02.08.BioDIGS.pdf"
  },
  {
    "date": "2024-01-29",
    "title": "Utility of long-read sequencing for All of Us",
    "url": "https://www.nature.com/articles/s41467-024-44804-3"
  },
  {
    "date": "2024-01-26",
    "title": "Scalable, accessible and reproducible reference genome assembly and evaluation in Galaxy",
    "url": "https://www.nature.com/articles/s41587-023-02100-3"
  },
  {
    "date": "2023-12-04",
    "title": "The Complete Sequence and Comparative Analysis of Ape Sex Chromosomes",
    "url": "https://www.biorxiv.org/content/10.1101/2023.11.30.569198v1"
  },
  {
    "date": "2023-11-15",
    "title": "Schatz named one of the most highly cited researchers in 2023 by Clarivate",
    "url": "https://clarivate.com/highly-cited-researchers/?action=clv_hcr_members_filter&clv-paged=1&clv-category=&clv-institution=&clv-region=&clv-name=schatz&utm_medium=email&utm_source=Eloqua"
  },
  {
    "date": "2023-11-10",
    "title": "Schatz selected for 2023 Alumni Achievement Award at Carnegie Mellon University",
    "url": "https://www.cmu.edu/engage//alumni-awards-recipients/bio-schatz.html"
  },
  {
    "date": "2023-10-04",
    "title": "Long-Read Sequencing Reveals Rapid Evolution of Immunity- and Cancer-Related Genes in Bats",
    "url": "https://academic.oup.com/gbe/article/15/9/evad148/7259420"
  },
  {
    "date": "2023-08-28",
    "title": "The genome of the Wollemi pine, a critically endangered living fossil unchanged since the Cretaceous, reveals extensive ancient transposon activity",
    "url": "https://www.biorxiv.org/content/10.1101/2023.08.24.554647v1"
  },
  {
    "date": "2023-08-23",
    "title": "The complete sequence of a human Y chromosome",
    "url": "https://www.nature.com/articles/s41586-023-06457-y"
  },
  {
    "date": "2023-07-27",
    "title": "Concerning the eXclusion in human genomics: The choice of sex chromosome representation in the human genome drastically affects number of identified variants",
    "url": "https://academic.oup.com/g3journal/advance-article/doi/10.1093/g3journal/jkad169/7231996"
  },
  {
    "date": "2023-07-04",
    "title": "Characterization of large-scale genomic differences in the first complete human genome",
    "url": "https://genomebiology.biomedcentral.com/articles/10.1186/s13059-023-02995-w"
  },
  {
    "date": "2023-06-30",
    "title": "Scalable, accessible, and reproducible reference genome assembly and evaluation in Galaxy",
    "url": "https://www.biorxiv.org/content/10.1101/2023.06.28.546576v1"
  },
  {
    "date": "2023-06-23",
    "title": "Fast and accurate genome-wide predictions and structural modeling of protein–protein interactions using Galaxy",
    "url": "https://bmcbioinformatics.biomedcentral.com/articles/10.1186/s12859-023-05389-8"
  },
  {
    "date": "2023-06-21",
    "title": "Genome analyses reveal population structure and a purple stigma color gene candidate in finger millet",
    "url": "https://www.nature.com/articles/s41467-023-38915-6"
  },
  {
    "date": "2023-05-30",
    "title": "Multicentre genetic diversity study of carbapenem-resistant Enterobacterales: predominance of untypeable pUVA-like blaKPC bearing plasmids",
    "url": "https://academic.oup.com/jacamr/article/5/3/dlad061/7180147"
  },
  {
    "date": "2023-05-19",
    "title": "Congratulations to Dr. Samantha Zarate for defending her Ph.D.!",
    "url": "https://www.linkedin.com/in/slzarate/"
  },
  {
    "date": "2023-04-04",
    "title": "Cross-species regulatory landscapes and elements revealed by novel joint systematic integration of human and mouse blood cell epigenomes",
    "url": "https://www.biorxiv.org/content/10.1101/2023.04.02.535219v1"
  },
  {
    "date": "2023-04-04",
    "title": "NHGRI Genomic Data Science Analysis, Visualization, and Informatics Lab-Space: Reaching out to Clinicians",
    "url": "https://www.ahajournals.org/doi/10.1161/CIRCGEN.122.003936"
  },
  {
    "date": "2023-03-30",
    "title": "The EN-TEx resource of multi-tissue personal epigenomes & variant-impact models",
    "url": "https://www.cell.com/cell/fulltext/S0092-8674(23)00161-7"
  },
  {
    "date": "2023-03-25",
    "title": "BEATRICE: Bayesian Fine-mapping from Summary Data using Deep Variational Inference",
    "url": "https://www.biorxiv.org/content/10.1101/2023.03.24.534116v1"
  },
  {
    "date": "2023-03-16",
    "title": "Johns Hopkins Team Using Long-Read Sequencing to Crack Genetic Code of Pancreatic Cancer",
    "url": "https://www.genomeweb.com/sequencing/johns-hopkins-team-using-long-read-sequencing-crack-genetic-code-pancreatic-cancer#.ZBiSj-zMIr8"
  },
  {
    "date": "2023-02-23",
    "title": "Concerning the eXclusion in human genomics: The choice of sex chromosome representation in the human genome drastically affects number of identified variants",
    "url": "https://www.biorxiv.org/content/10.1101/2023.02.22.529542v1"
  },
  {
    "date": "2023-01-28",
    "title": "Putting Genetics on the Map @ JHU Engineering",
    "url": "https://engineering.jhu.edu/magazine/2023/01/putting-genetics-on-the-map/"
  },
  {
    "date": "2023-01-25",
    "title": "Utility of long-read sequencing for All of Us",
    "url": "https://www.biorxiv.org/content/10.1101/2023.01.23.525236v1"
  },
  {
    "date": "2023-01-19",
    "title": "Jasmine and Iris: population-scale structural variant comparison and analysis",
    "url": "https://www.nature.com/articles/s41592-022-01753-3"
  },
  {
    "date": "2023-01-12",
    "title": "Approaching complete genomes, transcriptomes and epi-omes with accurate long-read sequencing",
    "url": "https://www.nature.com/articles/s41592-022-01716-8"
  },
  {
    "date": "2023-01-12",
    "title": "Method of the Year 2022: long-read sequencing",
    "url": "https://www.nature.com/articles/s41592-022-01759-x"
  },
  {
    "date": "2022-12-19",
    "title": "A refined characterization of large-scale genomic differences in the first complete human genome",
    "url": "https://www.biorxiv.org/content/10.1101/2022.12.17.520860v1"
  },
  {
    "date": "2022-12-15",
    "title": "Automated assembly scaffolding using RagTag elevates a new tomato system for high-throughput genome editing",
    "url": "https://genomebiology.biomedcentral.com/articles/10.1186/s13059-022-02823-7"
  },
  {
    "date": "2022-12-02",
    "title": "The complete sequence of a human Y chromosome",
    "url": "https://www.biorxiv.org/content/10.1101/2022.12.01.518724v1"
  },
  {
    "date": "2022-11-12",
    "title": "Save the Date for Biological Data Science Conference at CSHl on Nov 6-9 2024",
    "url": "https://twitter.com/mike_schatz/status/1591493577141616641?s=20&t=Jg3yQT63zieWQeYgjyNSzA"
  },
  {
    "date": "2022-10-31",
    "title": "Sketching and sampling approaches for fast and accurate long read classification",
    "url": "https://bmcbioinformatics.biomedcentral.com/articles/10.1186/s12859-022-05014-0"
  },
  {
    "date": "2022-10-24",
    "title": "PhD student Samantha Zarate wins Mark O. Robbins Prize in High-Performance Computing",
    "url": "https://www.cs.jhu.edu/news/phd-student-samantha-zarate-wins-mark-o-robbins-prize-in-high-performance-computing/"
  },
  {
    "date": "2022-10-21",
    "title": "Establishing Physalis as a Solanaceae model system enables genetic reevaluation of the inflated calyx syndrome",
    "url": "https://doi.org/10.1093/plcell/koac305"
  },
  {
    "date": "2022-10-19",
    "title": "Semi-automated assembly of high-quality diploid human reference genomes",
    "url": "https://www.nature.com/articles/s41586-022-05325-5"
  },
  {
    "date": "2022-10-09",
    "title": "Differences in activity and stability drive transposable element variation in tropical and temperate maize.",
    "url": "https://www.biorxiv.org/content/10.1101/2022.10.09.511471v1"
  },
  {
    "date": "2022-09-12",
    "title": "Congratulations to Schatz lab alumn Hayan Lee for starting her lab at the Fox Chase Cancer Center",
    "url": "https://www.foxchase.org/news/2022-09-12-fox-chase-cancer-center-welcomes-hayan-lee"
  },
  {
    "date": "2022-07-30",
    "title": "Establishing Physalis as a new Solanaceae model system enables genetic reevaluation of the inflated calyx syndrome",
    "url": "https://www.biorxiv.org/content/10.1101/2022.07.29.502011v1"
  },
  {
    "date": "2022-07-21",
    "title": "Diversifying the genomic data science research community",
    "url": "https://genome.cshlp.org/content/early/2022/07/18/gr.276496.121"
  },
  {
    "date": "2022-07-08",
    "title": "Modbamtools: Analysis of single-molecule epigenetic data for long-range profiling, heterogeneity, and clustering",
    "url": "https://www.biorxiv.org/content/10.1101/2022.07.07.499188v1"
  },
  {
    "date": "2022-07-08",
    "title": "Minos: variant adjudication and joint genotyping of cohorts of bacterial genomes",
    "url": "https://genomebiology.biomedcentral.com/articles/10.1186/s13059-022-02714-x"
  },
  {
    "date": "2022-05-23",
    "title": "Schatz among 'TIME 100' most influential people in the world",
    "url": "https://hub.jhu.edu/2022/05/23/michael-schatz-time-100-influential-people/"
  },
  {
    "date": "2022-04-28",
    "title": "Benchmarking challenging small variants with linked and long reads",
    "url": "https://www.cell.com/cell-genomics/fulltext/S2666-979X(22)00057-X"
  },
  {
    "date": "2022-04-22",
    "title": "The Galaxy platform for accessible, reproducible and collaborative biomedical analyses: 2022 update",
    "url": "https://academic.oup.com/nar/advance-article/doi/10.1093/nar/gkac247/6572001"
  },
  {
    "date": "2022-04-21",
    "title": "Complete sequence of a 641-kb insertion of mitochondrial DNA in the Arabidopsis thaliana nuclear genome",
    "url": "https://academic.oup.com/gbe/advance-article/doi/10.1093/gbe/evac059/6572048?login=false"
  },
  {
    "date": "2022-03-31",
    "title": "Johns Hopkins scientists contribute to first complete sequence of human genome",
    "url": "https://hub.jhu.edu/2022/03/31/johns-hopkins-scientists-first-complete-sequence-human-genome/"
  },
  {
    "date": "2022-03-16",
    "title": "Congratulations to Dr. Melanie Kirsche for defending her Ph.D.!",
    "url": "https://www.linkedin.com/in/melanie-kirsche/"
  },
  {
    "date": "2022-03-11",
    "title": "Congratulations to Dr. Sam Kovaka for defending his Ph.D.!",
    "url": "https://www.linkedin.com/in/sam-kovaka-92ba41100/"
  },
  {
    "date": "2022-03-07",
    "title": "Automated assembly of high-quality diploid human reference genomes",
    "url": "https://www.biorxiv.org/content/10.1101/2022.03.06.483034v1"
  },
  {
    "date": "2022-03-02",
    "title": "Same-Cell Co-Occurrence of RAS Hotspot and BRAF V600E Mutations in Treatment-Naive Colorectal Cancer",
    "url": "https://ascopubs.org/doi/abs/10.1200/PO.21.00365"
  },
  {
    "date": "2022-02-23",
    "title": "Complete sequence of a 641-kb insertion of mitochondrial DNA in the Arabidopsis thaliana nuclear genome",
    "url": "https://www.biorxiv.org/content/10.1101/2022.02.22.481460v1"
  },
  {
    "date": "2022-02-14",
    "title": "Artificial Intelligence and Cardiovascular Genetics",
    "url": "https://www.mdpi.com/2075-1729/12/2/279/htm"
  },
  {
    "date": "2022-01-24",
    "title": "Diversifying the Genomic Data Science Research Community",
    "url": "https://arxiv.org/abs/2201.08443"
  },
  {
    "date": "2022-01-12",
    "title": "New cloud-based platform opens genomics data to all",
    "url": "https://hub.jhu.edu/2022/01/12/michael-schatz-anvil-genomics-cloud-database/"
  },
  {
    "date": "2022-01-12",
    "title": "Inverting the model of genomics data sharing with the NHGRI Genomic Data Science Analysis, Visualization, and Informatics Lab-space",
    "url": "https://www.cell.com/cell-genomics/fulltext/S2666-979X(21)00106-3"
  },
  {
    "date": "2021-11-19",
    "title": "Automated assembly scaffolding elevates a new tomato system for high-throughput genome editing",
    "url": "https://www.biorxiv.org/content/10.1101/2021.11.18.469135v1"
  },
  {
    "date": "2021-11-16",
    "title": "Schatz named 2021 Clarivate Highly Cited Reearcher",
    "url": "https://recognition.webofscience.com/awards/highly-cited/2021/"
  },
  {
    "date": "2021-11-15",
    "title": "Uncovering the secrets of a model plant genome",
    "url": "https://hub.jhu.edu/2021/11/15/secrets-of-a-model-plant-genome/"
  },
  {
    "date": "2021-11-11",
    "title": "The genetic and epigenetic landscape of the Arabidopsis centromeres",
    "url": "https://www.science.org/doi/10.1126/science.abi7489"
  },
  {
    "date": "2021-11-05",
    "title": "Sketching and sampling approaches for fast and accurate long read classification",
    "url": "https://www.biorxiv.org/content/10.1101/2021.11.04.467374v1"
  },
  {
    "date": "2021-10-20",
    "title": "Democratizing long-read genome assembly",
    "url": "https://www.sciencedirect.com/science/article/pii/S2405471221003781"
  },
  {
    "date": "2021-10-14",
    "title": "Congratulations to Dr. Michael Alonge for defending his Ph.D.!",
    "url": "https://jscholarship.library.jhu.edu/handle/1774.2/66801"
  },
  {
    "date": "2021-09-22",
    "title": "High resolution copy number inference in cancer using short-molecule nanopore sequencing",
    "url": "https://academic.oup.com/nar/advance-article/doi/10.1093/nar/gkab812/6374175"
  },
  {
    "date": "2021-09-16",
    "title": "Local adaptation and archaic introgression shape global diversity at human structural variant loci",
    "url": "https://elifesciences.org/articles/67615"
  },
  {
    "date": "2021-09-15",
    "title": "Minos: variant adjudication and joint genotyping of cohorts of bacterial genomes",
    "url": "https://www.biorxiv.org/content/10.1101/2021.09.15.460475v1"
  },
  {
    "date": "2021-09-14",
    "title": "Random Forest Factorization Reveals Latent Structure in Single Cell RNA Sequencing Data",
    "url": "https://www.biorxiv.org/content/10.1101/2021.09.13.460168v1"
  },
  {
    "date": "2021-08-19",
    "title": "Long-read sequencing reveals rapid evolution of immunity- and cancer-related genes in bats",
    "url": "https://www.biorxiv.org/content/10.1101/2020.09.09.290502v2"
  },
  {
    "date": "2021-07-23",
    "title": "Scientists Finish the Human Genome at Last",
    "url": "https://science.sciencemag.org/content/372/6537/eabf7117/"
  },
  {
    "date": "2021-07-13",
    "title": "A complete reference genome improves analysis of human genetic variation",
    "url": "https://www.biorxiv.org/content/10.1101/2021.07.12.452063v1"
  },
  {
    "date": "2021-07-13",
    "title": "Complete genomic and epigenetic maps of human centromeres",
    "url": "https://www.biorxiv.org/content/10.1101/2021.07.12.452052v1"
  },
  {
    "date": "2021-07-13",
    "title": "From telomere to telomere: the transcriptional and epigenetic state of human repeat elements",
    "url": "https://www.biorxiv.org/content/10.1101/2021.07.12.451456v1"
  },
  {
    "date": "2021-07-01",
    "title": "Schatz Promoted to Bloomberg Distinguished Professor of Computer Science and Biology",
    "url": "https://twitter.com/mike_schatz/status/1410762773798309891"
  },
  {
    "date": "2021-06-15",
    "title": "Pan-genomic Matching Statistics for Targeted Nanopore Sequencing",
    "url": "https://www.sciencedirect.com/science/article/pii/S2589004221006647"
  },
  {
    "date": "2021-06-10",
    "title": "An anchored chromosome-scale genome assembly of spinach improves annotation and reveals extensive gene rearrangements in euasterids",
    "url": "https://acsess.onlinelibrary.wiley.com/doi/10.1002/tpg2.20101"
  },
  {
    "date": "2021-05-31",
    "title": "The genetic and epigenetic landscape of the Arabidopsis centromeres",
    "url": "https://www.biorxiv.org/content/10.1101/2021.05.30.446350v2"
  },
  {
    "date": "2021-05-28",
    "title": "Jasmine: Population-scale structural variant comparison and analysis",
    "url": "https://www.biorxiv.org/content/10.1101/2021.05.27.445886v1"
  },
  {
    "date": "2021-05-27",
    "title": "Epigenetic Patterns in a Complete Human Genome",
    "url": "https://www.biorxiv.org/content/10.1101/2021.05.26.443420v1"
  },
  {
    "date": "2021-05-27",
    "title": "The complete sequence of a human genome",
    "url": "https://www.biorxiv.org/content/10.1101/2021.05.26.445798v1"
  },
  {
    "date": "2021-04-30",
    "title": "A plasmid locus associated with Klebsiella clinical infections encodes a microbiome-dependent gut fitness factor",
    "url": "https://journals.plos.org/plospathogens/article?id=10.1371/journal.ppat.1009537"
  },
  {
    "date": "2021-04-28",
    "title": "The genomic basis of evolutionary differentiation among honey bees",
    "url": "https://genome.cshlp.org/content/early/2021/05/04/gr.272310.120.abstract"
  },
  {
    "date": "2021-04-26",
    "title": "Multi-tissue integrative analysis of personal epigenomes",
    "url": "https://www.biorxiv.org/content/10.1101/2021.04.26.441442v1.full"
  },
  {
    "date": "2021-04-25",
    "title": "Inverting the model of genomics data sharing with the NHGRI Genomic Data Science Analysis, Visualization, and Informatics Lab-space (AnVIL)",
    "url": "https://www.biorxiv.org/content/10.1101/2021.04.22.436044v1"
  },
  {
    "date": "2021-04-23",
    "title": "Natural genetic diversity in tomato flavor genes",
    "url": "https://www.frontiersin.org/articles/10.3389/fpls.2021.642828/abstract"
  },
  {
    "date": "2021-04-02",
    "title": "Optimized sample selection for cost-efficient long-read population sequencing",
    "url": "https://genome.cshlp.org/content/early/2021/04/02/gr.264879.120.abstract"
  },
  {
    "date": "2021-03-31",
    "title": "Skyhawk: an artificial neural network-based discriminator for reviewing clinically significant genomic variants",
    "url": "https://www.inderscience.com/info/inarticle.php?artid=113818"
  },
  {
    "date": "2021-03-23",
    "title": "Pan-genomic Matching Statistics for Targeted Nanopore Sequencing",
    "url": "https://www.biorxiv.org/content/10.1101/2021.03.23.436610v1"
  },
  {
    "date": "2021-03-22",
    "title": "Genomic diversity of SARS-CoV-2 during early introduction into the Baltimore–Washington metropolitan area",
    "url": "https://insight.jci.org/articles/view/144350"
  },
  {
    "date": "2021-03-20",
    "title": "Fast and accurate genome-wide predictions and structural modeling of protein-protein interactions using Galaxy",
    "url": "https://www.biorxiv.org/content/10.1101/2021.03.17.435706v1"
  },
  {
    "date": "2021-03-17",
    "title": "Cell wall protein variation, break‐induced replication, and subtelomere dynamics in Candida glabrata",
    "url": "https://onlinelibrary.wiley.com/doi/10.1111/mmi.14707"
  },
  {
    "date": "2021-02-15",
    "title": "SNPC-1.3 is a sex-specific transcription factor that drives male piRNA expression in C. elegans",
    "url": "https://elifesciences.org/articles/60681"
  },
  {
    "date": "2021-02-14",
    "title": "Using Galaxy to Perform Large‐Scale Interactive Data Analyses—An Update",
    "url": "https://currentprotocols.onlinelibrary.wiley.com/doi/10.1002/cpz1.31"
  },
  {
    "date": "2021-02-03",
    "title": "Sequencing your DNA with a USB dongle and open source code",
    "url": "https://stackoverflow.blog/2021/02/03/sequencing-your-dna-with-a-usb-dongle-and-open-source-code/"
  },
  {
    "date": "2021-02-01",
    "title": "The human Origin Recognition Complex is essential for pre-RC assembly, mitosis and maintenance of nuclear structure",
    "url": "https://elifesciences.org/articles/61797"
  },
  {
    "date": "2021-01-27",
    "title": "Local adaptation and archaic introgression shape global diversity at human structural variant loci",
    "url": "https://www.biorxiv.org/content/10.1101/2021.01.26.428314v1"
  },
  {
    "date": "2020-12-29",
    "title": "High resolution copy number inference in cancer using short-molecule nanopore sequencing",
    "url": "https://www.biorxiv.org/content/10.1101/2020.12.28.424602v1"
  },
  {
    "date": "2020-12-21",
    "title": "Complex targeted sequencing in real time",
    "url": "https://www.nature.com/articles/s41576-020-00324-6"
  },
  {
    "date": "2020-12-21",
    "title": "Parliament2: Accurate structural variant calling at scale",
    "url": "https://academic.oup.com/gigascience/article/9/12/giaa145/6042728"
  },
  {
    "date": "2020-12-11",
    "title": "Cold Spring Harbor Lab Develops iPhone App for Mobile Sequencing Analysis [GenomeWeb]",
    "url": "https://www.genomeweb.com/informatics/cold-spring-harbor-lab-develops-iphone-app-mobile-sequencing-analysis"
  },
  {
    "date": "2020-12-07",
    "title": "The world’s first DNA “tricorder” in your pocket",
    "url": "https://www.cshl.edu/the-worlds-first-dna-tricorder-in-your-pocket/"
  },
  {
    "date": "2020-12-07",
    "title": "iGenomics: Comprehensive DNA sequence analysis on your Smartphone",
    "url": "https://academic.oup.com/gigascience/article/9/12/giaa138/6025149"
  },
  {
    "date": "2020-12-04",
    "title": "Research team develops software that cuts time, cost from gene sequencing",
    "url": "https://phys.org/news/2020-12-team-software-gene-sequencing.html"
  },
  {
    "date": "2020-12-03",
    "title": "Congratulations to Dr. T. Rhyker Ranallo-Benavidez for defending his Ph.D.!",
    "url": "https://www.linkedin.com/in/trhykerranallobenavidez/"
  },
  {
    "date": "2020-11-30",
    "title": "Targeted nanopore sequencing by real-time mapping of raw electrical signal with UNCALLED",
    "url": "https://www.nature.com/articles/s41587-020-0731-9"
  },
  {
    "date": "2020-11-25",
    "title": "Clonal Hematopoiesis Before, During, and After Human Spaceflight",
    "url": "https://www.cell.com/cell-reports/fulltext/S2211-1247(20)31447-9"
  },
  {
    "date": "2020-11-11",
    "title": "LongTron: Automated Analysis of Long Read Spliced Alignment Accuracy",
    "url": "https://www.biorxiv.org/content/10.1101/2020.11.10.376871v1"
  },
  {
    "date": "2020-10-27",
    "title": "Sapling: Accelerating Suffix Array Queries with Learned Data Models",
    "url": "https://academic.oup.com/bioinformatics/advance-article-abstract/doi/10.1093/bioinformatics/btaa911/5941464?redirectedFrom=fulltext"
  },
  {
    "date": "2020-09-22",
    "title": "A diploid assembly-based benchmark for variants in the major histocompatibility complex",
    "url": "https://www.nature.com/articles/s41467-020-18564-9"
  },
  {
    "date": "2020-09-08",
    "title": "Comprehensive analysis of structural variants in breast cancer genomes using single-molecule sequencing",
    "url": "https://genome.cshlp.org/content/early/2020/09/02/gr.260497.119"
  },
  {
    "date": "2020-08-18",
    "title": "Coronavirus invaded the District and Maryland multiple times in March, genetic analysis shows",
    "url": "https://www.washingtonpost.com/health/tracking-coronavirus-dc-baltimore/2020/08/17/411a028a-e0a5-11ea-b69b-64f7b0477ed4_story.html"
  },
  {
    "date": "2020-08-18",
    "title": "Genomic Diversity of SARS-CoV-2 During Early Introduction into the United States National Capital Region",
    "url": "https://www.medrxiv.org/content/10.1101/2020.08.13.20174136v1"
  },
  {
    "date": "2020-08-11",
    "title": "Ribbon: Intuitive visualization for complex genomic variation",
    "url": "https://academic.oup.com/bioinformatics/advance-article-abstract/doi/10.1093/bioinformatics/btaa680/5885081"
  },
  {
    "date": "2020-08-08",
    "title": "SNPC-1.3 is a sex-specific transcription factor that drives male piRNA expression in C. elegans",
    "url": "https://www.biorxiv.org/content/10.1101/2020.08.06.240200v1"
  },
  {
    "date": "2020-08-07",
    "title": "SVCollector: Optimized sample selection for cost-efficient long-read population sequencing",
    "url": "https://www.biorxiv.org/content/10.1101/2020.08.06.240390v1"
  },
  {
    "date": "2020-08-07",
    "title": "The human Origin Recognition Complex is essential for pre-RC assembly, mitosis and maintenance of nuclear structure.",
    "url": "https://www.biorxiv.org/content/10.1101/2020.08.06.240358v1"
  },
  {
    "date": "2020-08-06",
    "title": "Congratulations to Dr. Timothy Gilpatrick for defending his Ph.D!",
    "url": "https://www.researchgate.net/scientific-contributions/2149409646-Timothy-Gilpatrick"
  },
  {
    "date": "2020-07-27",
    "title": "Benchmarking challenging small variants with linked and long reads",
    "url": "https://www.biorxiv.org/content/10.1101/2020.07.24.212712v1"
  },
  {
    "date": "2020-07-08",
    "title": "Resolving the roles of structural variants",
    "url": "https://www.nature.com/articles/s41576-020-0264-6"
  },
  {
    "date": "2020-06-17",
    "title": "Major Impacts of Widespread Structural Variation on Gene Expression and Crop Improvement in Tomato",
    "url": "https://www.cell.com/cell/fulltext/S0092-8674(20)30616-4"
  },
  {
    "date": "2020-06-15",
    "title": "A robust benchmark for detection of germline large deletions and insertions",
    "url": "https://www.nature.com/articles/s41587-020-0538-8"
  },
  {
    "date": "2020-06-12",
    "title": "Congratulations to Dr. Nathan Roach for defending his Ph.D!",
    "url": "https://www.linkedin.com/in/nathan-roach-b5b54219b/"
  },
  {
    "date": "2020-05-26",
    "title": "Congratulations to Dr. Charlotte Darby for defending her Ph.D!",
    "url": "https://www.linkedin.com/in/charlottedarby/"
  },
  {
    "date": "2020-04-30",
    "title": "In memory of James Taylor: the birth of Galaxy",
    "url": "https://genomebiology.biomedcentral.com/articles/10.1186/s13059-020-02016-0"
  },
  {
    "date": "2020-04-22",
    "title": "Vargas: heuristic-free alignment for assessing linear and graph read aligners",
    "url": "https://academic.oup.com/bioinformatics/advance-article/doi/10.1093/bioinformatics/btaa265/5823884"
  },
  {
    "date": "2020-03-31",
    "title": "Management, Analyses, and Distribution of the MaizeCODE Data on the Cloud",
    "url": "https://www.frontiersin.org/articles/10.3389/fpls.2020.00289/full"
  },
  {
    "date": "2020-03-25",
    "title": "The code breakers: From tomatoes to cancer cells in Johns Hopkins Magazine",
    "url": "https://hub.jhu.edu/magazine/2020/spring/genetic-code-breakers/"
  },
  {
    "date": "2020-03-18",
    "title": "GenomeScope 2.0 and Smudgeplot for reference-free profiling of polyploid genomes",
    "url": "https://www.nature.com/articles/s41467-020-14998-3"
  },
  {
    "date": "2020-02-28",
    "title": "A plasmid locus associated with Klebsiella clinical infections encodes a microbiome-dependent gut fitness factor",
    "url": "https://www.biorxiv.org/content/10.1101/2020.02.26.963322v1"
  },
  {
    "date": "2020-02-26",
    "title": "De novo genome assembly of Candida glabrata reveals cell wall protein complement and structure of dispersed tandem repeat arrays",
    "url": "https://onlinelibrary.wiley.com/doi/abs/10.1111/mmi.14488"
  },
  {
    "date": "2020-02-12",
    "title": "New Algorithms Unlock Targeted Sequencing on Nanopore Platforms in GenomeWeb",
    "url": "https://www.genomeweb.com/sequencing/new-algorithms-unlock-targeted-sequencing-nanopore-platforms#.XkRAqBNKj1K"
  },
  {
    "date": "2020-02-12",
    "title": "iGenomics: Comprehensive DNA Sequence Analysis on your Smartphone",
    "url": "https://www.biorxiv.org/content/10.1101/2020.02.11.944132v1"
  },
  {
    "date": "2020-02-03",
    "title": "Targeted nanopore sequencing by real-time mapping of raw electrical signal with UNCALLED",
    "url": "https://www.biorxiv.org/content/10.1101/2020.02.03.931923v1"
  },
  {
    "date": "2020-01-20",
    "title": "Sapling: Accelerating Suffix Array Queries with Learned Data Models",
    "url": "https://www.biorxiv.org/content/10.1101/2020.01.29.925768v1"
  },
  {
    "date": "2019-12-21",
    "title": "Vargas: heuristic-free alignment for assessing linear and graph read aligners",
    "url": "https://www.biorxiv.org/content/10.1101/2019.12.20.884676v1"
  },
  {
    "date": "2019-12-20",
    "title": "Paragraph: a graph-based structural variant genotyper for short-read sequence data",
    "url": "https://genomebiology.biomedcentral.com/articles/10.1186/s13059-019-1909-7"
  },
  {
    "date": "2019-12-17",
    "title": "Recovering rearranged cancer chromosomes from karyotype graphs",
    "url": "https://bmcbioinformatics.biomedcentral.com/articles/10.1186/s12859-019-3208-4"
  },
  {
    "date": "2019-11-29",
    "title": "Assembly of the 373k gene space of the polyploid sugarcane genome reveals reservoirs of functional diversity in the world's leading biomass crop",
    "url": "https://academic.oup.com/gigascience/article/8/12/giz129/5647371"
  },
  {
    "date": "2019-11-23",
    "title": "SciApps: A Cloud-Based Platform for Analyses and Distribution of the MaizeCODE data",
    "url": "https://www.biorxiv.org/content/10.1101/852269v1"
  },
  {
    "date": "2019-11-19",
    "title": "Schatz named a 2019 Highly Cited Researcher by Clairivate Web of Science",
    "url": "https://publons.com/researcher/1692736/michael-schatz/"
  },
  {
    "date": "2019-11-19",
    "title": "Comprehensive analysis of structural variants in breast cancer genomes using single molecule sequencing",
    "url": "https://www.biorxiv.org/content/10.1101/847855v1"
  },
  {
    "date": "2019-10-28",
    "title": "RaGOO: fast and accurate reference-guided scaffolding of draft genomes",
    "url": "https://genomebiology.biomedcentral.com/articles/10.1186/s13059-019-1829-6"
  },
  {
    "date": "2019-09-30",
    "title": "The bracteatus pineapple genome and domestication of clonally propagated crops",
    "url": "https://www.nature.com/articles/s41588-019-0506-8"
  },
  {
    "date": "2019-08-26",
    "title": "GenomeScope 2.0 and Smudgeplots: Reference-free profiling of polyploid genomes",
    "url": "https://www.biorxiv.org/content/10.1101/747568v1"
  },
  {
    "date": "2019-08-12",
    "title": "Accurate circular consensus long-read sequencing improves variant detection and assembly of a human genome",
    "url": "https://www.nature.com/articles/s41587-019-0217-9"
  },
  {
    "date": "2019-06-09",
    "title": "A robust benchmark for germline structural variant detection",
    "url": "https://www.biorxiv.org/content/10.1101/664623v1"
  },
  {
    "date": "2019-05-29",
    "title": "Samovar: Single-sample mosaic single-nucleotide variant calling with linked reads",
    "url": "https://www.cell.com/iscience/fulltext/S2589-0042(19)30174-9"
  },
  {
    "date": "2019-05-16",
    "title": "Addressing confounding artifacts in reconstruction of gene co-expression networks",
    "url": "https://genomebiology.biomedcentral.com/articles/10.1186/s13059-019-1700-9"
  },
  {
    "date": "2019-05-10",
    "title": "Paragraph: A graph-based structural variant genotyper for short-read sequence data",
    "url": "https://www.biorxiv.org/content/10.1101/635011v1"
  },
  {
    "date": "2019-05-08",
    "title": "Hypo-osmotic-like stress underlies general cellular defects of aneuploidy",
    "url": "https://www.nature.com/articles/s41586-019-1187-2"
  },
  {
    "date": "2019-05-06",
    "title": "Duplication of a domestication locus neutralized a cryptic variant that caused a breeding barrier in tomato",
    "url": "https://www.nature.com/articles/s41477-019-0422-z"
  },
  {
    "date": "2019-05-06",
    "title": "Our paper describing SAMOVAR selected for the best paper award at RECOMB-seq [preprint]",
    "url": "https://twitter.com/iScience_CP/status/1124785005861982209",
    "links": [
      {
        "text": "Our paper describing SAMOVAR selected for the best paper award at RECOMB-seq",
        "url": "https://twitter.com/iScience_CP/status/1124785005861982209"
      },
      {
        "text": "[preprint]",
        "url": "https://www.biorxiv.org/content/10.1101/560532v1"
      }
    ]
  },
  {
    "date": "2019-04-30",
    "title": "First near complete haplotype phased genome assembly of River buffalo (Bubalus bubalis)",
    "url": "https://www.biorxiv.org/content/10.1101/618785v1"
  },
  {
    "date": "2019-03-14",
    "title": "A master regulator of regeneration",
    "url": "http://science.sciencemag.org/content/363/6432/1152"
  },
  {
    "date": "2019-03-01",
    "title": "A multi-task convolutional deep neural network for variant calling in single molecule sequencing",
    "url": "https://www.nature.com/articles/s41467-019-09025-z"
  },
  {
    "date": "2019-02-25",
    "title": "Samovar: Single-sample mosaic SNV calling with linked reads",
    "url": "https://www.biorxiv.org/content/10.1101/560532v1"
  },
  {
    "date": "2019-02-01",
    "title": "Graph genomes article collection",
    "url": "https://genomebiology.biomedcentral.com/articles/10.1186/s13059-019-1636-0"
  },
  {
    "date": "2019-01-22",
    "title": "Where is genomics going next?",
    "url": "https://genomebiology.biomedcentral.com/articles/10.1186/s13059-019-1626-2"
  },
  {
    "date": "2019-01-16",
    "title": "Rapid Nanopore Sequencing of 100 Tomato Genomes Enables Structural Variant Analysis",
    "url": "https://www.genomeweb.com/sequencing/rapid-nanopore-sequencing-100-tomato-genomes-enables-structural-variant-analysis#.XFSvXM9KiB0"
  },
  {
    "date": "2019-01-13",
    "title": "Fast and accurate reference-guided scaffolding of draft genomes",
    "url": "https://www.biorxiv.org/content/early/2019/01/13/519637"
  },
  {
    "date": "2019-01-13",
    "title": "Highly-accurate long-read sequencing improves variant detection and assembly of a human genome",
    "url": "https://www.biorxiv.org/content/early/2019/01/13/519025"
  },
  {
    "date": "2019-01-01",
    "title": "Schatz recognized as a Highly Cited Research for 2018 by Clarivate Analytics",
    "url": "https://hcr.clarivate.com/#freeText%3Dschatz%26categories%3Dcross-field"
  },
  {
    "date": "2018-12-06",
    "title": "Genome‐wide patterns of transposon proliferation in an evolutionary young hybrid fish",
    "url": "https://onlinelibrary.wiley.com/doi/pdf/10.1111/mec.14969"
  },
  {
    "date": "2018-12-06",
    "title": "Parrot Genomes and the Evolution of Heightened Longevity and Cognition",
    "url": "https://www.sciencedirect.com/science/article/pii/S0960982218314179?via%3Dihub"
  },
  {
    "date": "2018-10-29",
    "title": "Applying Rapid Whole Genome Sequencing to Predict Phenotypic Antimicrobial Susceptibility Testing Results Among Carbapenem-Resistant Klebsiella pneumoniae Clinical Isolates",
    "url": "https://aac.asm.org/content/early/2018/10/23/AAC.01923-18"
  },
  {
    "date": "2018-10-10",
    "title": "Allele-defined genome of the autopolyploid sugarcane Saccharum spontaneum L.",
    "url": "https://www.nature.com/articles/s41588-018-0237-2"
  },
  {
    "date": "2018-08-01",
    "title": "Our breast cancer analysis on the cover of Genome Research",
    "url": "https://genome.cshlp.org/content/28/8.cover-expansion"
  },
  {
    "date": "2018-07-24",
    "title": "Conservation genomics of the declining North American bumblebee Bombus terricola reveals inbreeding and selection on immune genes.",
    "url": "https://www.frontiersin.org/articles/10.3389/fgene.2018.00316/abstract"
  },
  {
    "date": "2018-07-11",
    "title": "Tallying a cancer’s vast array of genetic changes",
    "url": "https://www.nature.com/articles/d41586-018-05670-4",
    "source": "Research Highlight at Nature"
  },
  {
    "date": "2018-07-11",
    "title": "Massive genome havoc in breast cancer is revealed",
    "url": "https://www.cshl.edu/massive-genome-havoc-in-breast-cancer-is-revealed/",
    "source": "Article by Peter Tarr at CSHL"
  },
  {
    "date": "2018-07-06",
    "title": "KBase: The United States Department of Energy Systems Biology Knowledgebase",
    "url": "https://www.nature.com/articles/nbt.4163"
  },
  {
    "date": "2018-07-01",
    "title": "Complex rearrangements and oncogene amplifications revealed by long-read DNA and RNA sequencing of a breast cancer cell line",
    "url": "https://genome.cshlp.org/content/early/2018/06/28/gr.231100.117.abstract"
  },
  {
    "date": "2018-06-08",
    "title": "SVCollector: Optimized sample selection for validating and long-read resequencing of structural variants",
    "url": "https://www.biorxiv.org/content/early/2018/06/08/342386"
  },
  {
    "date": "2018-06-06",
    "title": "Schatz lab receives JHU Discovery Award to study Mendelian diseases with long read sequencing",
    "url": "https://hub.jhu.edu/2018/06/11/30-teams-receive-discovery-awards/"
  },
  {
    "date": "2018-05-07",
    "title": "Precise detection of de novo single nucleotide variants in human genomes",
    "url": "http://www.pnas.org/content/early/2018/05/01/1802244115"
  },
  {
    "date": "2018-05-01",
    "title": "New Tools Highlight Long-Read Sequencing Platforms' Ability to Call Structural Variants @ GenomeWeb",
    "url": "https://www.genomeweb.com/sequencing/new-tools-highlight-long-read-sequencing-platforms-ability-call-structural-variants",
    "source": "Article by Monica Heger for GenomeWeb"
  },
  {
    "date": "2018-05-01",
    "title": "Skyhawk: An Artificial Neural Network-based discriminator for reviewing clinically significant genomic variants",
    "url": "https://www.biorxiv.org/content/early/2018/05/01/311985"
  },
  {
    "date": "2018-04-30",
    "title": "Accurate detection of complex structural variations using single-molecule sequencing",
    "url": "https://www.nature.com/articles/s41592-018-0001-7"
  },
  {
    "date": "2018-04-29",
    "title": "Clairvoyante: a multi-task convolutional deep neural network for variant calling in Single Molecule Sequencing",
    "url": "https://www.biorxiv.org/content/early/2018/04/28/310458"
  },
  {
    "date": "2018-04-13",
    "title": "Antibiotic pressure on the acquisition and loss of antibiotic resistance genes in Klebsiella pneumoniae",
    "url": "https://academic.oup.com/jac/advance-article-abstract/doi/10.1093/jac/dky121/4966148"
  },
  {
    "date": "2018-04-06",
    "title": "New HEART Seminar Course Explores Algorithms and Computational Complexity Theory",
    "url": "https://www.cs.jhu.edu/2018/04/06/new-heart-seminar-course-explores-algorithms-and-computational-complexity-theory/#.Wsen4NPwbkF"
  },
  {
    "date": "2018-03-29",
    "title": "Piercing the dark matter: bioinformatics of long- range sequencing and mapping",
    "url": "https://www.nature.com/articles/s41576-018-0003-4"
  },
  {
    "date": "2018-02-26",
    "title": "New method can more precisely determine when a cell has ‘cashed’ RNA ‘checks’ written by active genes",
    "url": "https://www.cshl.edu/new-method-can-precisely-determine-cell-cashed-rna-checks-written-active-genes/",
    "source": "Article by Peter Tarr at CSHL"
  },
  {
    "date": "2018-01-17",
    "title": "Scikit-ribo Enables Accurate Estimation and Robust Modeling of Translation Dynamics at Codon Resolution",
    "url": "http://www.cell.com/pb-assets/journals/research/cell-systems/cels_387.pdf"
  },
  {
    "date": "2018-01-16",
    "title": "Reference-quality diploid genomes without de novo assembly @ PAG",
    "url": "https://schatz-lab.org/presentations/2018/2018.PAG.DiploidGenomes.ShortLongLinkedReads.pdf"
  },
  {
    "date": "2018-01-16",
    "title": "Technology Improvements Help Elucidate Previously Indecipherable Structural Variants in GenomeWeb",
    "url": "https://www.genomeweb.com/sequencing/technology-improvements-help-elucidate-previously-indecipherable-structural-variants"
  },
  {
    "date": "2018-01-12",
    "title": "Reference quality assembly of the 3.5-Gb genome of Capsicum annuum from a single linked-read library",
    "url": "https://www.nature.com/articles/s41438-017-0011-0"
  },
  {
    "date": "2017-11-09",
    "title": "LRSim: A Linked-Reads Simulator generating insights for better genome partitioning",
    "url": "http://www.sciencedirect.com/science/article/pii/S2001037017300855"
  },
  {
    "date": "2017-10-13",
    "title": "Addressing confounding artifacts in reconstruction of gene co-expression networks",
    "url": "https://www.biorxiv.org/content/early/2017/10/13/202903"
  },
  {
    "date": "2017-08-10",
    "title": "Complex rearrangements and oncogene amplifications revealed by long-read DNA and RNA sequencing of a breast cancer cell line",
    "url": "http://www.biorxiv.org/content/early/2017/08/10/174938"
  },
  {
    "date": "2017-07-28",
    "title": "Accurate detection of complex structural variations using single molecule sequencing",
    "url": "http://www.biorxiv.org/content/early/2017/07/28/169557"
  },
  {
    "date": "2017-07-20",
    "title": "China's Direct Genomics Demonstrates Single-Molecule Sequencing of E. Coli",
    "url": "https://www.genomeweb.com/sequencing/chinas-direct-genomics-demonstrates-single-molecule-sequencing-e-coli?utm_source=Sailthru&utm_medium=email&utm_campaign=GW%20Seq%20Fri%202017-07-21&utm_term=Sequencing%20Bulletin",
    "source": "Article by Monica Heger for GenomeWeb"
  },
  {
    "date": "2017-07-19",
    "title": "Hybrid assembly with long and short reads improves discovery of gene family expansions",
    "url": "https://bmcgenomics.biomedcentral.com/articles/10.1186/s12864-017-3927-8"
  },
  {
    "date": "2017-06-28",
    "title": "Scikit-ribo: Accurate estimation and robust modeling of translation dynamics at codon resolution",
    "url": "http://www.biorxiv.org/content/early/2017/06/27/156588"
  },
  {
    "date": "2017-06-21",
    "title": "Reference Quality Assembly of the 3.5 Gb genome of Capsicum annuum from a Single Linked-Read Library",
    "url": "http://biorxiv.org/content/early/2017/06/20/152777"
  },
  {
    "date": "2017-06-15",
    "title": "16GT: a fast and sensitive variant caller using a 16-genotype probabilistic model",
    "url": "https://academic.oup.com/gigascience/article/doi/10.1093/gigascience/gix045/3868354/16GT-a-fast-and-sensitive-variant-caller-using-a"
  },
  {
    "date": "2017-05-22",
    "title": "In pursuit of perfect genome sequencing",
    "url": "https://github.com/schatzlab/presentations/blob/master/2017/2017.05.22.JIMB.PerfectGenomeSequencing.pdf"
  },
  {
    "date": "2017-05-12",
    "title": "Congratulations to Dr. Han Fang for defending his Ph.D.!",
    "url": "https://hanfang.github.io/"
  },
  {
    "date": "2017-05-08",
    "title": "Recurrent noncoding regulatory mutations in pancreatic ductal adenocarcinoma",
    "url": "https://www.nature.com/ng/journal/vaop/ncurrent/full/ng.3861.html"
  },
  {
    "date": "2017-04-04",
    "title": "GenomeScope: Fast reference-free genome profiling from short reads",
    "url": "https://academic.oup.com/bioinformatics/article/3089939/GenomeScope-Fast-reference-free-genome-profiling"
  },
  {
    "date": "2017-03-31",
    "title": "Nanopore sequencing meets epigenetics",
    "url": "http://www.nature.com/nmeth/journal/v14/n4/full/nmeth.4240.html"
  },
  {
    "date": "2017-03-29",
    "title": "The Game-Changing Technique That Cracked the Zika-Mosquito Genome",
    "url": "https://www.theatlantic.com/science/archive/2017/03/the-game-changing-technique-that-cracked-the-zika-mosquito-genome/521190/",
    "source": "Article by Ed Yong for The Atlantic"
  },
  {
    "date": "2017-03-01",
    "title": "Proceedings of the IEEE: Bioinformatics of DNA",
    "url": "http://ieeexplore.ieee.org/xpl/tocresult.jsp?isnumber=7857822"
  },
  {
    "date": "2017-02-24",
    "title": "Preprint on 16GT: a fast and sensitive variant caller using a 16-genotype probabilistic model",
    "url": "http://biorxiv.org/content/early/2017/02/24/111393"
  },
  {
    "date": "2017-02-15",
    "title": "Personalized Phased Diploid Genomes of the EN-Tex Samples @ AGBT",
    "url": "https://github.com/schatzlab/presentations/blob/master/2017/2017.02.15.ENTexAGBT.pdf"
  },
  {
    "date": "2017-01-31",
    "title": "Applied Comparative Genomics Course Begins",
    "url": "https://github.com/schatzlab/appliedgenomics"
  },
  {
    "date": "2017-01-26",
    "title": "LRSim: a Linked Reads Simulator generating insights for better genome partitioning",
    "url": "http://biorxiv.org/content/early/2017/01/26/103549"
  },
  {
    "date": "2017-01-26",
    "title": "Congratulations to Dr. Maria Nattestad for defending her Ph.D.!",
    "url": "http://marianattestad.com/"
  },
  {
    "date": "2017-01-16",
    "title": "TGF-β reduces DNA ds-break repair mechanisms to heighten genetic diversity and adaptability of CD44+/CD24- cancer cells",
    "url": "https://elifesciences.org/content/6/e21615"
  },
  {
    "date": "2017-01-02",
    "title": "NanoBLASTer: Fast alignment and characterization of Oxford Nanopore single molecule sequencing reads",
    "url": "http://ieeexplore.ieee.org/document/7802776/"
  },
  {
    "date": "2016-12-08",
    "title": "Indel variant analysis of short-read sequencing data with Scalpel",
    "url": "http://www.nature.com/nprot/journal/v11/n12/full/nprot.2016.150.html"
  },
  {
    "date": "2016-11-07",
    "title": "The evolution of inflorescence diversity in the nightshades and heterochrony during meristem maturation",
    "url": "http://genome.cshlp.org/content/early/2016/11/07/gr.207837.116.abstract"
  },
  {
    "date": "2016-10-17",
    "title": "Phased diploid genome assembly with single-molecule real-time sequencing",
    "url": "http://www.nature.com/nmeth/journal/vaop/ncurrent/full/nmeth.4035.html"
  },
  {
    "date": "2016-09-20",
    "title": "Preprint on GenomeScope: Fast reference-free genome profiling from short reads",
    "url": "http://biorxiv.org/content/early/2016/09/19/075978"
  },
  {
    "date": "2016-09-02",
    "title": "CS 600.226 Data Structures Begins!",
    "url": "http://www.cs.jhu.edu/~cs226/"
  },
  {
    "date": "2016-06-26",
    "title": "Complete telomere-to-telomere de novo assembly of the Plasmodium falciparum genome through long-read sequencing",
    "url": "http://dnaresearch.oxfordjournals.org/cgi/content/full/dsw022?ijkey=dUGUjXfyDPK8Z9y&keytype=ref"
  },
  {
    "date": "2016-06-21",
    "title": "Bloomberg gift lures star professors to Johns Hopkins",
    "url": "http://www.baltimoresun.com/health/bs-hs-hopkins-bloomberg-professors-20160621-story.html",
    "source": "Article by Scott Dance for The Baltimore Sun"
  },
  {
    "date": "2016-06-17",
    "title": "Assemblytics: a web analytics tool for the detection of variants from an assembly",
    "url": "http://bioinformatics.oxfordjournals.org/content/early/2016/06/16/bioinformatics.btw369.short"
  },
  {
    "date": "2016-06-03",
    "title": "Preprint on Phased Diploid Genome Assembly with Single Molecule Real-Time Sequencing",
    "url": "http://biorxiv.org/content/early/2016/06/03/056887"
  },
  {
    "date": "2016-05-27",
    "title": "Insight into the evolution of the Solanaceae from the parental genomes of Petunia hybrida",
    "url": "http://www.nature.com/articles/nplants201674"
  },
  {
    "date": "2016-05-26",
    "title": "Computational biologist Michael Schatz named 21st Bloomberg Professor at Johns Hopkins",
    "url": "http://hub.jhu.edu/2016/05/26/michael-schatz-bloomberg-distinguished-professor",
    "source": "Article by Julie Messersmith in JHU HUB"
  },
  {
    "date": "2016-04-22",
    "title": "Chromosomal-Level Assembly of the Asian Seabass Genome Using Long Sequence Reads and Multi-layered Scaffolding",
    "url": "http://journals.plos.org/plosgenetics/article?id=10.1371/journal.pgen.1005954"
  },
  {
    "date": "2016-04-13",
    "title": "Preprint on Third-generation sequencing and the future of genomics",
    "url": "http://www.biorxiv.org/content/early/2016/04/13/048603"
  },
  {
    "date": "2016-03-20",
    "title": "Preprint on Assemblytics: a web analytics tool for the detection of assembly-based variants",
    "url": "http://www.biorxiv.org/content/early/2016/03/20/044925"
  },
  {
    "date": "2016-03-01",
    "title": "Congratulations to Dr. Tyler Garvin for defending his Ph.D.!",
    "url": "",
    "links": []
  },
  {
    "date": "2016-02-12",
    "title": "Three presentations and two posters at Advances in Genome Biology and Technology (AGBT) 2016",
    "url": "https://schatz-lab.org/presentations/",
    "links": [
      {
        "text": "Three presentations",
        "url": "https://schatz-lab.org/presentations/"
      },
      {
        "text": "two posters",
        "url": "https://schatz-lab.org/publications/posters/"
      },
      {
        "text": "Advances in Genome Biology and Technology (AGBT) 2016",
        "url": "http://www.agbt.org"
      }
    ]
  },
  {
    "date": "2016-02-02",
    "title": "Genome assembly and geospatial phylogenomics of the bed bug Cimex lectularius",
    "url": "http://www.nature.com/ncomms/2016/160202/ncomms10164/full/ncomms10164.html"
  },
  {
    "date": "2016-01-28",
    "title": "Frontiers of Sequencing: Putting Long Reads and Graph Assemblies to Work",
    "url": "http://mendelspod.com/podcasts/frontiers-sequencing-putting-long-reads-and-graph-assemblies-work/",
    "source": "Interview by Theral Timpson for MendelsPod"
  },
  {
    "date": "2016-01-12",
    "title": "Two presentations at Plant and Animal Genomes Conference",
    "url": "https://schatz-lab.org/presentations/",
    "links": [
      {
        "text": "Two presentations",
        "url": "https://schatz-lab.org/presentations/"
      },
      {
        "text": "Plant and Animal Genomes Conference",
        "url": "http://www.intlpag.org/"
      }
    ]
  },
  {
    "date": "2015-11-03",
    "title": "Three presentations and four posters at Genome Informatics 2015",
    "url": "https://schatz-lab.org/presentations/",
    "links": [
      {
        "text": "Three presentations",
        "url": "https://schatz-lab.org/presentations/"
      },
      {
        "text": "four posters",
        "url": "https://schatz-lab.org/publications/posters/"
      },
      {
        "text": "Genome Informatics 2015",
        "url": "https://meetings.cshl.edu/meetings.aspx?meet=info&year=15"
      }
    ]
  },
  {
    "date": "2015-11-02",
    "title": "The pineapple genome and the evolution of CAM photosynthesis",
    "url": "http://www.nature.com/ng/journal/vaop/ncurrent/full/ng.3435.html"
  },
  {
    "date": "2015-10-26",
    "title": "How do genome sequencing centers store such huge amounts of data",
    "url": "http://www.technologyreview.com/readerquestions/542806/how-do-genome-sequencing-centers-store-such-huge-amounts-of-data/",
    "source": "Article by Glenn Fleishman in MIT Technology Review"
  },
  {
    "date": "2015-10-23",
    "title": "Teaser: Individualized benchmarking and optimization of read mapping results for NGS data",
    "url": "http://www.genomebiology.com/2015/16/1/235"
  },
  {
    "date": "2015-10-08",
    "title": "Oxford Nanopore sequencing, hybrid error correction, and de novo assembly of a eukaryotic genome",
    "url": "http://genome.cshlp.org/content/early/2015/10/07/gr.191395.115.abstract"
  },
  {
    "date": "2015-10-01",
    "title": "Biological data sciences in genome research",
    "url": "http://genome.cshlp.org/content/25/10/1417.full"
  },
  {
    "date": "2015-09-24",
    "title": "Metassembler: merging and optimizing de novo genome assemblies",
    "url": "http://www.genomebiology.com/2015/16/1/207"
  },
  {
    "date": "2015-09-21",
    "title": "Genome and transcriptome of the regeneration-competent flatworm, Macrostomum lignano [Press Release]",
    "url": "http://www.pnas.org/content/early/2015/09/15/1516718112.abstract",
    "links": [
      {
        "text": "Genome and transcriptome of the regeneration-competent flatworm, Macrostomum lignano",
        "url": "http://www.pnas.org/content/early/2015/09/15/1516718112.abstract"
      },
      {
        "text": "Press Release",
        "url": "http://www.cshl.edu/news-and-features/scientists-sequence-genome-of-worm-that-can-regrow-body-parts-seeking-stem-cell-insights.html"
      }
    ]
  },
  {
    "date": "2015-09-07",
    "title": "Interactive analysis and assessment of single-cell copy-number variations [Press Release]",
    "url": "http://www.nature.com/nmeth/journal/vaop/ncurrent/full/nmeth.3578.html",
    "links": [
      {
        "text": "Interactive analysis and assessment of single-cell copy-number variations",
        "url": "http://www.nature.com/nmeth/journal/vaop/ncurrent/full/nmeth.3578.html"
      },
      {
        "text": "Press Release",
        "url": "http://www.cshl.edu/news-and-features/mathematical-gingko-trees-reveal-mutations-in-single-cells-that-characterize-diseases.html"
      }
    ]
  },
  {
    "date": "2015-08-31",
    "title": "Dual functions of Macpiwi1 in transposon silencing and stem cell maintenance in the flatworm Macrostomum lignano",
    "url": "http://rnajournal.cshlp.org/content/early/2015/08/31/rna.052456.115?top=1"
  },
  {
    "date": "2015-08-11",
    "title": "Congratulations to Dr. Hayan Lee for defending her Ph.D.!",
    "url": "https://ir.stonybrook.edu/xmlui/handle/11401/77294"
  },
  {
    "date": "2015-07-15",
    "title": "Enormous quantities may soon be called ‘genomical’",
    "url": "https://www.sciencenews.org/article/enormous-quantities-may-soon-be-called-%E2%80%98genomical%E2%80%99",
    "source": "Article by Tina Hesmay Saey in Science News"
  },
  {
    "date": "2015-07-09",
    "title": "Genetic data will take up more space than youtube in 10 years",
    "url": "http://www.popsci.com/we-could-have-40-exabytes-genetic-data-next-decade",
    "source": "Article by Alexandra Ossola in Popular Science"
  },
  {
    "date": "2015-07-07",
    "title": "Big Data: Astronomical or Genomical? [Press Release]",
    "url": "http://journals.plos.org/plosbiology/article?id=10.1371/journal.pbio.1002195",
    "links": [
      {
        "text": "Big Data: Astronomical or Genomical?",
        "url": "http://journals.plos.org/plosbiology/article?id=10.1371/journal.pbio.1002195"
      },
      {
        "text": "Press Release",
        "url": "http://www.cshl.edu/news-and-features/the-biggest-beast-in-the-big-data-forest-one-field-s-astonishing-growth-is-well-genomical.html"
      }
    ]
  },
  {
    "date": "2015-07-07",
    "title": "Genome researchers raise alarm over big data",
    "url": "http://www.nature.com/news/genome-researchers-raise-alarm-over-big-data-1.17912",
    "source": "Article by Erika Check Hayden in Nature"
  },
  {
    "date": "2015-07-07",
    "title": "Sequencing the genome creates so much data we don’t know what to do with it",
    "url": "https://www.washingtonpost.com/news/speaking-of-science/wp/2015/07/07/sequencing-the-genome-creates-so-much-data-we-dont-know-what-to-do-with-it/",
    "source": "Article by Robert Gebelhoff in The Washington Post"
  },
  {
    "date": "2015-06-03",
    "title": "Rebooting the human genome in the MIT Tech Review",
    "url": "http://www.technologyreview.com/news/537916/rebooting-the-human-genome/",
    "source": "Article by Antonio Regalado in MIT Technology Review"
  },
  {
    "date": "2015-06-02",
    "title": "Preprint on The next 20 years of genome research",
    "url": "http://www.biorxiv.org/content/early/2015/06/02/020289"
  },
  {
    "date": "2015-05-05",
    "title": "Pint-sized DNA sequencer impresses first users",
    "url": "http://www.nature.com/news/pint-sized-dna-sequencer-impresses-first-users-1.17483",
    "source": "Article by Erika Check Hayden in Nature"
  },
  {
    "date": "2015-03-12",
    "title": "Molecular genetic diversity and characterization of conjugation genes in the fish parasite Ichthyophthirius multifiliis",
    "url": "http://www.sciencedirect.com/science/article/pii/S1055790315000470"
  },
  {
    "date": "2015-03-10",
    "title": "Preprint on Metassembler: Merging and optimizing de novo genome assemblies",
    "url": "http://biorxiv.org/content/early/2015/03/10/016352"
  },
  {
    "date": "2015-02-28",
    "title": "Two Schatzlab talks at AGBT",
    "url": "https://schatz-lab.org/presentations/"
  },
  {
    "date": "2015-02-23",
    "title": "Schatz named a 2015 Sloan Research Fellow",
    "url": "http://www.cshl.edu/1297-cshl-quantitative-biologist-michael-schatz-will-receive-2015-sloan-foundation-research-fellowship.html"
  },
  {
    "date": "2015-01-28",
    "title": "Extending reference assembly models",
    "url": "http://genomebiology.com/2015/16/1/13"
  },
  {
    "date": "2015-01-14",
    "title": "CSHL Scientists Sequence Yeast Genome with Oxford Nanopore MinIon",
    "url": "https://www.genomeweb.com/sequencing-technology/cshl-scientists-sequence-yeast-genome-oxford-nanopore-minion",
    "source": "Article by Andrea Anderson in Genome Web"
  },
  {
    "date": "2015-01-13",
    "title": "Three Schatzlab talks at PAGXXIII",
    "url": "https://schatz-lab.org/presentations/"
  },
  {
    "date": "2015-01-07",
    "title": "The challenge of small-scale repeats for indel discovery",
    "url": "http://journal.frontiersin.org/Journal/10.3389/fbioe.2015.00008/abstract"
  },
  {
    "date": "2014-12-03",
    "title": "Whole genome assemblies of 3 divergent strains of rice used to discover their novel genes",
    "url": "http://genomebiology.com/2014/15/11/506/abstract"
  },
  {
    "date": "2014-11-22",
    "title": "Lecture Notes from the Advanced Sequencing Course",
    "url": "http://schatzlab.cshl.edu/teaching/2014/index.shtml#2014AdvSeq"
  },
  {
    "date": "2014-11-14",
    "title": "SplitMEM: A graphical algorithm for pan-genome analysis with suffix skips",
    "url": "http://bioinformatics.oxfordjournals.org/content/early/2014/11/13/bioinformatics.btu756.abstract"
  },
  {
    "date": "2014-10-29",
    "title": "The contribution of de novo coding mutations to autism spectrum disorder",
    "url": "http://www.nature.com/nature/journal/vaop/ncurrent/full/nature13908.html"
  },
  {
    "date": "2014-10-27",
    "title": "Reducing INDEL calling errors in whole-genome and exome sequencing data",
    "url": "http://genomemedicine.com/content/6/10/89/abstract"
  },
  {
    "date": "2014-09-30",
    "title": "Schatz promoted to assoicate professor of quantitative biology",
    "url": "https://github.com/schatzlab/presentations/blob/master/2014/2014.09.09.CSHL%20Promotion%20talk2.pdf"
  },
  {
    "date": "2014-09-10",
    "title": "New algorithm detects DNA insertions and deletions",
    "url": "http://sfari.org/news-and-opinion/toolbox/2014/new-algorithm-detects-dna-insertions-and-deletions",
    "source": "Article by Kate Yandell in SFARI News"
  },
  {
    "date": "2014-08-17",
    "title": "Accurate de novo and transmitted indel detection in exome-capture data using microassembly [Press Release]",
    "url": "http://www.nature.com/nmeth/journal/vaop/ncurrent/full/nmeth.3069.html",
    "links": [
      {
        "text": "Accurate de novo and transmitted indel detection in exome-capture data using microassembly",
        "url": "http://www.nature.com/nmeth/journal/vaop/ncurrent/full/nmeth.3069.html"
      },
      {
        "text": "Press Release",
        "url": "http://www.cshl.edu/1226-a-shift-in-the-code-new-method-reveals-hidden-genetic-landscape.html"
      }
    ]
  },
  {
    "date": "2014-08-14",
    "title": "Lecture notes from our undergraduate research program in bioinformatics",
    "url": "http://schatzlab.cshl.edu/teaching/2014/urp/"
  },
  {
    "date": "2014-08-07",
    "title": "101 questions with a bioinformatician @ ACGT",
    "url": "http://www.acgt.me/blog/2014/8/6/101-questions-with-a-bioinformatician-13-michael-schatz"
  },
  {
    "date": "2014-07-30",
    "title": "CSHL quantitative biologist Michael Schatz wins prestigious NSF Early CAREER Award",
    "url": "http://www.cshl.edu/1199-cshl-quantitative-biologist-michael-schatz-wins-prestigious-nsf-early-career-award.html"
  },
  {
    "date": "2014-07-08",
    "title": "High-coverage sequencing and annotated assemblies of the budgerigar genome",
    "url": "http://www.gigasciencejournal.com/content/3/1/11/abstract"
  },
  {
    "date": "2014-06-18",
    "title": "Preprint on Error correction and assembly complexity of single molecule sequencing reads.",
    "url": "http://www.biorxiv.org/content/early/2014/06/18/006395"
  },
  {
    "date": "2014-06-18",
    "title": "Preprint on Reducing INDEL errors in whole-genome and exome sequencing.",
    "url": "http://www.biorxiv.org/content/early/2014/06/10/006148"
  },
  {
    "date": "2014-06-07",
    "title": "Schatz receives prestiguous NSF CAREER award to develop Algorithms for single molecule sequencing analysis",
    "url": "http://nsf.gov/awardsearch/showAward?AWD_ID=1350041&HistoricalAwards=false"
  },
  {
    "date": "2014-04-07",
    "title": "Accepted Preprint on the Algorithmic Complexity of the Biomolecular Sequence Assembly Problem",
    "url": "http://cs.nyu.edu/mishra/PUBLICATIONS/14.ALCOB.pdf"
  },
  {
    "date": "2014-04-06",
    "title": "Preprint on SplitMEM: Graphical pan-genome analysis with suffix skips",
    "url": "http://biorxiv.org/content/early/2014/04/06/003954"
  },
  {
    "date": "2014-03-31",
    "title": "Preprint on New whole genome de novo assemblies of three divergent strains of rice (O. sativa) documents novel gene space of aus and indica",
    "url": "http://biorxiv.org/content/early/2014/04/02/003764"
  },
  {
    "date": "2014-03-31",
    "title": "Genome Sequencing and Assembly @ Genome Access Course",
    "url": "http://schatzlab.cshl.edu/teaching/2014/2014.03.31.GenomeAccess.Sequencing%20and%20Assembly.pdf"
  },
  {
    "date": "2014-03-25",
    "title": "The next 10 years of quantitative biology @ Keystone Symposia on Big Data in Biology",
    "url": "https://schatz-lab.org/presentations/"
  },
  {
    "date": "2014-02-19",
    "title": "Genome Assembly and Disease Analytics @ Brown",
    "url": "https://schatz-lab.org/presentations/"
  },
  {
    "date": "2014-02-14",
    "title": "A near perfect assembly of a eukaryotic genome @ AGBT",
    "url": "https://schatz-lab.org/presentations/"
  },
  {
    "date": "2014-01-15",
    "title": "Is the $1000 genome for real?",
    "url": "http://www.nature.com/news/is-the-1-000-genome-for-real-1.14530",
    "source": "Article by Erika Check Hayden in Nature"
  },
  {
    "date": "2014-01-14",
    "title": "De novo assembly of complex genomes using single molecule sequencing at PAG",
    "url": "https://schatz-lab.org/presentations/"
  },
  {
    "date": "2013-12-13",
    "title": "Preprint on Accurate detection of de novo and transmitted INDELs within exome-capture data",
    "url": "http://bit.ly/1bDtrgF"
  },
  {
    "date": "2013-12-04",
    "title": "Genome Assembly with iPlant [Video]",
    "url": "https://schatz-lab.org/teaching/2013/2013.12.04.iPlant Assembly.pdf",
    "links": [
      {
        "text": "Genome Assembly with iPlant",
        "url": "https://schatz-lab.org/teaching/2013/2013.12.04.iPlant Assembly.pdf"
      },
      {
        "text": "Video",
        "url": "http://bit.ly/1bw65tB"
      }
    ]
  },
  {
    "date": "2013-11-20",
    "title": "CSHL Advanced Sequencing Course",
    "url": "http://schatzlab.cshl.edu/teaching/2013/index.shtml#2013AdvSeq"
  },
  {
    "date": "2013-10-23",
    "title": "Cultivation and Complete Genome Sequencing of Gloeobacter kilaueensis",
    "url": "http://www.plosone.org/article/info%3Adoi%2F10.1371%2Fjournal.pone.0076376"
  },
  {
    "date": "2013-10-08",
    "title": "Our Bodies, Our Data [@Wired]",
    "url": "https://www.simonsfoundation.org/quanta/20131007-our-bodies-our-data/",
    "links": [
      {
        "text": "Our Bodies, Our Data",
        "url": "https://www.simonsfoundation.org/quanta/20131007-our-bodies-our-data/"
      },
      {
        "text": "@Wired",
        "url": "http://www.wired.com/wiredscience/2013/10/big-data-biology/?cid=co13015454"
      }
    ],
    "source": "Article by Emily Singer in Quanta . Also in Wired"
  },
  {
    "date": "2013-10-08",
    "title": "Transcriptome Assembly, No Reference Required!",
    "url": "http://bit.ly/1fYifQW",
    "source": "Article by Jeffrey Perkel in Biocompare"
  },
  {
    "date": "2013-10-03",
    "title": "Beyond the Genome Informatics Challenge",
    "url": "http://schatzlab.cshl.edu/teaching/exercises/btg13/index.shtml"
  },
  {
    "date": "2013-09-03",
    "title": "WSBS QB Bootcamp",
    "url": "http://schatzlab.cshl.edu/teaching/2013/index.shtml#2013QBBootcamp",
    "label": "Sep 3–5"
  },
  {
    "date": "2013-07-22",
    "title": "Results from Assemblathon 2 competition published in GigaScience",
    "url": "http://www.gigasciencejournal.com/content/2/1/10/abstract"
  },
  {
    "date": "2013-07-03",
    "title": "The advantages of SMRT sequencing",
    "url": "http://genomebiology.com/2013/14/6/405"
  },
  {
    "date": "2013-06-28",
    "title": "The DNA60IFX Contest [blog]",
    "url": "http://genomebiology.com/2013/14/6/124",
    "links": [
      {
        "text": "The DNA60IFX Contest",
        "url": "http://genomebiology.com/2013/14/6/124"
      },
      {
        "text": "blog",
        "url": "http://labdish.cshl.edu/2013/06/28/the-dna60ifx-genome-sequencing-contest-draws-1000-competitors-worldwide/"
      }
    ]
  },
  {
    "date": "2013-06-27",
    "title": "The DNA Data Deluge in IEEE Spectrum",
    "url": "http://bit.ly/13aAAVq"
  },
  {
    "date": "2013-06-18",
    "title": "Hybrid de novo assembly of eukaryotic genomes",
    "url": "https://github.com/schatzlab/presentations/blob/master/2013/2013-06-18.PBUserMeeting.pdf"
  },
  {
    "date": "2013-06-04",
    "title": "CSHL Undergraduate Research Program in Bioinformatics",
    "url": "http://schatzlab.cshl.edu/teaching/2013/index.shtml#2013URP",
    "label": "Jun 4 – Aug 9"
  },
  {
    "date": "2013-05-29",
    "title": "Genomics puzzles and prizes",
    "url": "http://www.nature.com/news/tepid-showing-for-genomics-x-prize-1.13081",
    "source": "Article by Erika Check Hayden in Nature"
  },
  {
    "date": "2013-05-29",
    "title": "Overtaken by events",
    "url": "http://www.nature.com/news/overtaken-by-events-1.13071",
    "source": "Article by Erika Check Hayden in Nature"
  },
  {
    "date": "2013-05-10",
    "title": "Genome of the sacred lotus published in Genome Biology",
    "url": "http://genomebiology.com/2013/14/5/R41/abstract"
  },
  {
    "date": "2013-05-02",
    "title": "HMP Webinar on Microbiome Asembly [slides]",
    "url": "http://hmpdacc.org/events/microbiome-assembly-webinar.html",
    "links": [
      {
        "text": "HMP Webinar on Microbiome Asembly",
        "url": "http://hmpdacc.org/events/microbiome-assembly-webinar.html"
      },
      {
        "text": "[slides]",
        "url": "https://github.com/schatzlab/presentations/blob/master/2013/2013-05-02.Microbial Assembly.pdf"
      }
    ]
  },
  {
    "date": "2013-04-25",
    "title": "Sixty years of genome biology",
    "url": "http://genomebiology.com/2013/14/4/113"
  },
  {
    "date": "2013-04-22",
    "title": "DNA60 Bioinformatics Challenge Begins",
    "url": "http://blogs.biomedcentral.com/bmcblog/2013/04/18/the-genome-biology-special-dna60-bioinformatics-challenge-is-nearly-upon-us-starts-monday/"
  },
  {
    "date": "2013-04-21",
    "title": "Genome Access: Sequencing and Assembly",
    "url": "https://schatz-lab.org/teaching/2013/2013-04-21.GenomeAccess.SequencingAndAssembly.pdf"
  },
  {
    "date": "2013-04-10",
    "title": "De novo assembly of complex genomes @ UVA",
    "url": "http://bit.ly/17tbhfO"
  },
  {
    "date": "2013-04-05",
    "title": "Companies 'going long' generate sequencing buzz at Marco Island",
    "url": "http://bit.ly/XifJKi",
    "source": "Article by Michael Eisenstein in Nature Biotechnology"
  },
  {
    "date": "2013-03-27",
    "title": "Selling your most personal item: You",
    "url": "http://www.wired.com/business/2013/03/miinome-genetic-marketplace/",
    "source": "Article by Daniela Hernandez in Wired Business"
  },
  {
    "date": "2013-03-18",
    "title": "Cloud-scale Sequence Analysis @ NY Genome Center/AWS Meetup",
    "url": "https://github.com/schatzlab/presentations/blob/master/2013/2013-03-18.NYGC.AWS.CloudScaleSolutions.pdf"
  },
  {
    "date": "2013-03-12",
    "title": "Aluminum tolerance in maize is associated with higher MATE1 gene copy number",
    "url": "http://bit.ly/X508dX"
  },
  {
    "date": "2013-02-22",
    "title": "Assembling Crop Genomes with Single Molecule Sequencing",
    "url": "https://github.com/schatzlab/presentations/blob/master/2013/2013-02-20.AGBT.Assembling%20Crop%20Genomes.pdf"
  },
  {
    "date": "2013-02-20",
    "title": "Wired magazine on big data challenges in genomics",
    "url": "http://www.wired.com/wiredenterprise/2013/02/genetic-data-glut",
    "source": "Article by Daniela Hernandez in Wired Business"
  },
  {
    "date": "2013-02-19",
    "title": "Gene sequencing leaves the laboratory",
    "url": "http://www.nature.com/news/gene-sequencing-leaves-the-laboratory-1.12454",
    "source": "Article by Erika Check Hayden in Nature"
  },
  {
    "date": "2013-02-06",
    "title": "Searching for GATTACA: Notes on the BWT",
    "url": "https://schatz-lab.org/teaching/2012/BWT.pdf"
  },
  {
    "date": "2013-02-02",
    "title": "Schatz comments on using Knome for genomics in the NY Times",
    "url": "http://www.nytimes.com/2013/02/03/business/knomes-new-machine-to-aid-labs-in-genomic-analysis.html?_r=0",
    "source": "Article by Anne Eisenberg in NY Times"
  },
  {
    "date": "2013-01-08",
    "title": "Computer Science and Genetics at Cold Spring Harbor High School",
    "url": "http://schatzlab.cshl.edu/teaching/2013/2013-01-08.CSH%20High%20School.pdf"
  },
  {
    "date": "2012-12-15",
    "title": "Genome sequencing's big fix in the CSHL Harbor Transcript",
    "url": "http://www.cshl.edu/images/stories/news_features/harbor_transcript/HT_Issue1_2012/schatz-article.pdf",
    "links": [
      {
        "text": "Genome sequencing's big fix",
        "url": "http://www.cshl.edu/images/stories/news_features/harbor_transcript/HT_Issue1_2012/schatz-article.pdf"
      },
      {
        "text": "CSHL Harbor Transcript",
        "url": "http://www.cshl.edu/images/stories/news_features/harbor_transcript/HT_Issue1_2012/Winter2012.pdf"
      }
    ],
    "source": "Article by Edward Brydon in the CSHL Transcript"
  },
  {
    "date": "2012-12-04",
    "title": "CSHL Quantitative Biology Bioinformatics Slides.",
    "url": "https://schatz-lab.org/teaching/"
  },
  {
    "date": "2012-11-29",
    "title": "Computational thinking in the era of big data biology",
    "url": "http://bit.ly/SsI0eH"
  },
  {
    "date": "2012-11-22",
    "title": "Human Genetics and Plant Genomics: The long and the short of it.",
    "url": "https://schatz-lab.org/presentations/"
  },
  {
    "date": "2012-11-13",
    "title": "PacBio's XL Chemistry Increases Read Lengths and Throughput",
    "url": "http://www.genomeweb.com/sequencing/pacbios-xl-chemistry-increases-read-lengths-and-throughput-cshl-tests-tech-rice",
    "source": "Article by Monica Heger in GenomeWeb"
  },
  {
    "date": "2012-11-08",
    "title": "The battle for sequencing supremacy",
    "url": "http://www.nature.com/nbt/journal/v30/n11/full/nbt.2412.html?goback=.gde_4167367_member_212620740",
    "source": "Article by Michael Eisenstein in Nature Biotechnology"
  },
  {
    "date": "2012-11-06",
    "title": "SBU Graduate Genetics slides.",
    "url": "https://schatz-lab.org/teaching/"
  },
  {
    "date": "2012-10-08",
    "title": "Assembling crop genomes with 2nd and 3rd gen sequencing.",
    "url": "https://schatz-lab.org/presentations/"
  },
  {
    "date": "2012-10-04",
    "title": "Answering the demands of digital genomics.",
    "url": "./publications/index.html"
  },
  {
    "date": "2012-09-26",
    "title": "F1000 review on the Interdependence of cell growth and gene expression: origins and consequences.",
    "url": "http://f1000.com/7794956"
  },
  {
    "date": "2012-09-06",
    "title": "Genotyping in the Cloud with Crossbow",
    "url": "http://bit.ly/OXFzMv"
  },
  {
    "date": "2012-08-30",
    "title": "WSBS Quantitative Biology Bootcamp 2012",
    "url": "https://schatz-lab.org/teaching/"
  },
  {
    "date": "2012-07-27",
    "title": "Lectures posted from CSHL undergraduate research program",
    "url": "https://schatz-lab.org/teaching/"
  },
  {
    "date": "2012-07-12",
    "title": "The rise of a digital immune system",
    "url": "http://bit.ly/NjSyHP"
  },
  {
    "date": "2012-07-01",
    "title": "Hybrid error correction and de novo assembly of single-molecule sequencing reads",
    "url": "http://bit.ly/MB5mwE"
  },
  {
    "date": "2012-06-29",
    "title": "Schatz joins the editorial board at Genome Biology",
    "url": "http://genomebiology.com/about/edboard"
  },
  {
    "date": "2012-06-06",
    "title": "Genomic Dark Matter: The reliability of short read mapping illustrated by the Genome Mappability Score",
    "url": "http://bit.ly/KNrQZE"
  },
  {
    "date": "2012-05-01",
    "title": "Solving the genomic jigsaw puzzle",
    "url": "http://scienceline.org/2012/05/solving-the-genomic-jigsaw-puzzle/",
    "source": "Article by Kate Yandell in ScienceLine"
  },
  {
    "date": "2012-04-27",
    "title": "Current challenges in de novo plant genome sequencing and assembly",
    "url": "http://bit.ly/Ihdvna"
  },
  {
    "date": "2012-04-25",
    "title": "De novo gene disruptions in children on the autistic spectrum [Watch]",
    "url": "http://bit.ly/I9yvNY",
    "links": [
      {
        "text": "De novo gene disruptions in children on the autistic spectrum",
        "url": "http://bit.ly/I9yvNY"
      },
      {
        "text": "Watch",
        "url": "http://bit.ly/I9yCJt"
      }
    ]
  },
  {
    "date": "2012-04-03",
    "title": "Classic paper on precise biophysical modeling of transcriptional regulation",
    "url": "http://bit.ly/HPezix"
  },
  {
    "date": "2012-03-27",
    "title": "De novo genome assembly: what every biologist should know",
    "url": "http://bit.ly/GYQGpH",
    "source": "Article by Monya Baker in Nature Methods"
  },
  {
    "date": "2012-03-27",
    "title": "Meeting report from AGBT",
    "url": "http://genomebiology.com/2012/13/3/314",
    "source": "Meeting Report by Chris Mason and Oliver Elemento on AGBT 2012"
  },
  {
    "date": "2012-02-18",
    "title": "DNA in the Cloud at Big Think",
    "url": "http://bigthink.com/ideas/42450",
    "source": "Article and interview by Megan Erickson on Big Think"
  },
  {
    "date": "2012-02-17",
    "title": "Improving de novo genome assembler with Metassembler at AGBT",
    "url": "https://schatz-lab.org/presentations/"
  },
  {
    "date": "2012-02-14",
    "title": "Feature-by-Feature: Evaluating De Novo Sequence Assembly",
    "url": "http://schatzlab.cshl.edu/people/gnarzisi/"
  },
  {
    "date": "2012-02-12",
    "title": "F1000 review of Cortex",
    "url": "http://f1000.com/13617956"
  },
  {
    "date": "2012-01-24",
    "title": "The DNA Storage Saga",
    "url": "http://www.genomeweb.com/informatics/storage-saga",
    "source": "Article by Matthew Dublin in Genome Technology"
  },
  {
    "date": "2012-01-15",
    "title": "De novo assembly of complex genomes using 3rd generation sequencing (GenomeWeb report)",
    "url": "https://schatz-lab.org/presentations",
    "links": [
      {
        "text": "De novo assembly of complex genomes using 3rd generation sequencing",
        "url": "https://schatz-lab.org/presentations"
      },
      {
        "text": "(GenomeWeb report)",
        "url": "http://www.genomeweb.com/sequencing/cshl-led-team-develops-de-novo-genome-assembly-method-error-corrected-pacbio-rea"
      }
    ],
    "source": "Article by Andrea Anderson in GenomeWeb's InSequence"
  },
  {
    "date": "2011-12-27",
    "title": "Lippman, Schatz lab collaboration uncovers a molecular \"maturation clock\" that modulates branching architecture in tomato plants",
    "url": "http://www.cshl.edu/Article-Lippman/study-uncovers-a-molecular-maturation-clock-that-modulates-branching-architecture-in-tomato-plants#.TvtSgrwLtfU.twitter"
  },
  {
    "date": "2011-12-24",
    "title": "Visualizing and assessing the quality of genome assemblies",
    "url": "./publications/index.html"
  },
  {
    "date": "2011-12-12",
    "title": "Applications of micro-, mega- and meta- assembly",
    "url": "https://schatz-lab.org/presentations/"
  },
  {
    "date": "2011-12-12",
    "title": "Slides from 2011 Quantitative Biology class posted",
    "url": "https://schatz-lab.org/teaching/"
  },
  {
    "date": "2011-12-06",
    "title": "Genome Research paper on GAGE: A critical evaluation of genome assemblies and assembly algorithms.",
    "url": "./publications/index.html"
  },
  {
    "date": "2011-12-01",
    "title": "Schatz, McCombie interviewed by NY Times on the DNA Data Deluge",
    "url": "http://www.nytimes.com/2011/12/01/business/dna-sequencing-caught-in-deluge-of-data.html?pagewanted=1&hp",
    "source": "Article by Andrew Pollack in the NY Times"
  },
  {
    "date": "2011-11-28",
    "title": "PNAS paper on the sea squirt microbiome and the cancer-fighting agents in creates",
    "url": "./publications/index.html"
  },
  {
    "date": "2011-10-28",
    "title": "Giuseppe Narzisi joins the lab",
    "url": "./people/index.html"
  },
  {
    "date": "2011-10-24",
    "title": "Meeting report from Beyond the Genome",
    "url": "http://genomebiology.com/2011/12/10/308",
    "source": "Meeting report by David Kristensen on Beyond the Genome"
  },
  {
    "date": "2011-10-04",
    "title": "Frontiers in genomics: computational genomics",
    "url": "https://schatz-lab.org/teaching/",
    "label": "Oct 4–5"
  },
  {
    "date": "2011-09-20",
    "title": "Beyond the Genome: Keynote, Demo, and Panel",
    "url": "https://schatz-lab.org/presentations/"
  },
  {
    "date": "2011-09-16",
    "title": "Assemblathon 1 paper published in Genome Research",
    "url": "./publications/index.html"
  },
  {
    "date": "2011-09-12",
    "title": "Schatz quoted in Reuters on the future of funding of genomic research",
    "url": "http://www.reuters.com/article/2011/09/12/us-genesequencing-idUSTRE78B5TQ20110912"
  },
  {
    "date": "2011-09-07",
    "title": "SMRT-Assembly Approaches: De Novo Assembly with 3rd Generation Sequencing",
    "url": "https://schatz-lab.org/presentations/"
  },
  {
    "date": "2011-09-01",
    "title": "Got Hadoop? Commentary in Genome Technology",
    "url": "http://www.genomeweb.com/informatics/got-hadoop"
  },
  {
    "date": "2011-07-26",
    "title": "New paper on the comparative genomics of the deadly plant pathogen Xanthomonas",
    "url": "./publications/index.html"
  },
  {
    "date": "2011-07-15",
    "title": "Schatz and Ware awarded $5M DOE grant to assemble knowledgebase to aid biofuels and environmental efforts",
    "url": "http://www.cshl.edu/Article-Ware/cshl-to-help-assemble-knowledgebase-on-plants-microbes-to-aid-us-biofuel-environment-efforts"
  },
  {
    "date": "2011-07-06",
    "title": "Lecture from undergraduate research program on bioinformatics posted",
    "url": "https://schatz-lab.org/teaching/"
  },
  {
    "date": "2011-07-01",
    "title": "Schatz quoted in article on future of GPUs for genomics",
    "url": "http://www.genomeweb.com/informatics/next-gen-gpus"
  },
  {
    "date": "2011-06-19",
    "title": "New Paper Published on Genome Indexing with MapReduce",
    "url": "./publications/index.html"
  },
  {
    "date": "2011-06-08",
    "title": "Slides posted from joint ECMLS/3DAPAS Keynote and MapReduce'11",
    "url": "https://schatz-lab.org/presentations/"
  },
  {
    "date": "2011-05-25",
    "title": "Schatz appointed as associate member of the Laufer Center for Quantitative Biology at SBU",
    "url": "http://www.stonybrook.edu/commcms/laufer/people.html"
  },
  {
    "date": "2011-05-01",
    "title": "Schatz awarded 2011 CSHL Winship Herr Award for Excellence in Teaching",
    "url": "http://www.cshl.edu/Article-Page/watson-school-of-biological-sciences-commencement-recognizes-long-islanders-making-global-impact"
  },
  {
    "date": "2011-04-18",
    "title": "Proceedings from Data-Intensive Analysis Conference Available Online",
    "url": "http://www.psc.edu/data-analytics/proceedings/proceedings.php"
  },
  {
    "date": "2011-04-12",
    "title": "Computational Postdoc position posted",
    "url": "./apply/index.html"
  },
  {
    "date": "2011-02-11",
    "title": "Will Computers Crash Genomics?",
    "url": "http://www.sciencemag.org/content/331/6018/666.short",
    "source": "Article by Elizabeth Pennisi in Science Magazine Special Issue on Data"
  },
  {
    "date": "2010-12-21",
    "title": "Schatz credited for putting Hadoop \"on-the-map\" in bioinformatics",
    "url": "http://www.biomedcentral.com/1471-2105/11/S12/S1"
  },
  {
    "date": "2010-12-21",
    "title": "Call for papers announced for MapReduce 2011",
    "url": "http://graal.ens-lyon.fr/mapreduce/"
  },
  {
    "date": "2010-12-09",
    "title": "Report on the Beyond the Genome Conference",
    "url": "http://blogs.openaccesscentral.com/blogs/bmcblog/entry/beyond_the_genome_and_into1?utm_source=twitterfeed&utm_medium=twitter",
    "source": "Article by Elisabeth Glaskell in BMC Blog"
  },
  {
    "date": "2010-12-01",
    "title": "Schatz selected as a Young Investigator of the Year",
    "url": "http://www.genomeweb.com/node/956709/",
    "source": "Article by Tracy Vence in Genome Technology"
  },
  {
    "date": "2010-11-29",
    "title": "Quake error correction method published in Genome Biology",
    "url": "http://genomebiology.com/2010/11/11/R116/abstract"
  },
  {
    "date": "2010-11-18",
    "title": "Efficient Large-Scale Graph Analysis with Hadoop & Part 2",
    "url": "http://www.cloudera.com/blog/2010/11/do-the-schimmy-efficient-large-scale-graph-analysis-with-hadoop/",
    "links": [
      {
        "text": "Efficient Large-Scale Graph Analysis with Hadoop",
        "url": "http://www.cloudera.com/blog/2010/11/do-the-schimmy-efficient-large-scale-graph-analysis-with-hadoop/"
      },
      {
        "text": "Part 2",
        "url": "http://www.cloudera.com/blog/2010/11/do-the-schimmy-efficient-large-scale-graph-analysis-with-hadoop-part-2/"
      }
    ],
    "source": "Guest article with Jimmy Lin on Schimmy in the Cloudera Hadoop & Big Data Blog"
  },
  {
    "date": "2010-10-29",
    "title": "Lecture notes from 2010 CSHL QB & Bioinformatics course",
    "url": "https://schatz-lab.org/teaching/"
  },
  {
    "date": "2010-10-25",
    "title": "Genome Assembly of the honey bee pest Varroa destructor",
    "url": "http://www.biomedcentral.com/1471-2164/11/602"
  },
  {
    "date": "2010-09-16",
    "title": "Research Highlight on Hydra published on F1000.",
    "url": "http://f1000biology.com/article/id/5115958"
  },
  {
    "date": "2010-09-07",
    "title": "Turkey genome assembled from NGS reads published in PLoS Biology.",
    "url": "http://www.plosbiology.org/article/info%3Adoi%2F10.1371%2Fjournal.pbio.1000475"
  },
  {
    "date": "2010-08-25",
    "title": "Research Highlight on Galaxy published in Genome Biology.",
    "url": "http://genomebiology.com/2010/11/8/128"
  },
  {
    "date": "2010-07-01",
    "title": "Commentary on Cloud Computing published in Nature Biotechnology.",
    "url": "http://www.nature.com/nbt/journal/v28/n7/full/nbt0710-691.html"
  },
  {
    "date": "2010-07-01",
    "title": "Schatz Lab begins at CSHL",
    "url": "",
    "links": []
  },
  {
    "date": "2010-06-29",
    "title": "Next-generation sequencing: adjusting to data overload",
    "url": "http://www.nature.com/nmeth/journal/v7/n7/full/nmeth0710-495.html",
    "source": "Article by Monya Baker in Nature Methods"
  },
  {
    "date": "2009-12-08",
    "title": "Bioinformatics: SNPs while you wait",
    "url": "http://www.nature.com/nrg/journal/vaop/ncurrent/full/nrg2726.html",
    "source": "Research Highlight by Tanita Casci on Crossbow in Nature Reviews Genetics"
  },
  {
    "date": "2009-10-15",
    "title": "Analyzing Human Genomes with Hadoop",
    "url": "http://www.cloudera.com/blog/2009/10/15/analyzing-human-genomes-with-hadoop/",
    "source": "Guest article on Crossbow in the Cloudera Hadoop & Big Data Blog"
  },
  {
    "date": "2009-09-01",
    "title": "Bioinformatics, Genomes, EC2, and Hadoop",
    "url": "http://aws.typepad.com/aws/2009/09/bioinformatics-genomes-ec2-and-hadoop.html",
    "source": "Article by Jeff Barr and Deepak Singh for the Amazon Web Services Blog",
    "label": "Sept"
  },
  {
    "date": "2009-04-01",
    "title": "GPUs: Here to Stay",
    "url": "http://www.genomeweb.com/gpus-here-stay",
    "source": "Article by Matthew Dublin in Genome Technology",
    "label": "April"
  },
  {
    "date": "2007-12-21",
    "title": "UMD Team Creates GPU-Enabled Version of MUMmer to Tackle Next-Gen Sequence Data",
    "url": "http://genomeweb.advomatic.com/informatics/umd-team-creates-gpu-enabled-version-mummer-tackle-next-gen-sequence-data",
    "source": "Article by Bernadette Toner for GenomeWeb"
  }
];

// Resolve v2 page links relative to the data file, even when reused by nested pages.
const newsSiteRoot = new URL("../", document.currentScript.src);
for (const item of news) {
  if (item.url.startsWith("./")) item.url = new URL(item.url, newsSiteRoot).href;
  for (const link of item.links || []) {
    if (link.url.startsWith("./")) link.url = new URL(link.url, newsSiteRoot).href;
  }
}
