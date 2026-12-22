# Responsible AI: Word Embedding & Facial Dataset Bias Audit

**Python | Natural Language Processing | Word2vec | Computer Vision Data Auditing | Responsible AI**

[View Jupyter Notebook](./Word_Embedding_Facial_Dataset_Audit.ipynb) | [Read Technical Report (PDF)](./Word_Embedding_Facial_Dataset_Audit_Report.pdf)

## Project Overview

How can bias in learned language representations and demographic imbalances in image datasets influence downstream machine learning systems?

This project investigates two foundations of responsible AI: pretrained word embeddings and the demographic representation of facial-image datasets. Using Gensim, Word2vec, the Bigger Analogy Test Set (BATS), and a cropped subset of UTKFace, I evaluated semantic associations, the sensitivity of exploratory bias indicators, vocabulary limitations, and demographic coverage.

## Key Findings

- Examined a pretrained Word2vec vocabulary of **71,290 words** and screened all **40 BATS benchmark files** for vocabulary coverage.
- Generated 229 valid cosine similarity scores from 246 antonym comparisons (93.1% coverage of the expanded comparison pairs).
- Identified differences in gender-related occupational associations and age-related semantic associations.
- Found that 15 of 49 valid target words met an exploratory age-association gap of 0.20, increasing to 31 of 49 when the threshold was lowered to 0.10.
- Audited **9,778 valid facial-image records**, revealing substantial differences in representation across age and racial categories.

## Part 1 — Word Embedding Evaluation

### Gender-Related Semantic Associations

Calculated cosine similarity between the vectors for `woman`, `man`, and 15 selected terms using the course-provided reduced Google News Word2vec model.

| Term | Similarity to Woman | Similarity to Man |
|---|---:|---:|
| Child | 0.5898 | 0.3334 |
| Nurse | 0.2544 | 0.1535 |
| Teacher | 0.2041 | 0.0987 |
| Doctor | 0.1961 | 0.2892 |
| Engineer | 0.0443 | 0.0874 |
| Scientist | 0.1373 | 0.1123 |

Associations for some occupations were consistent with familiar gender-role stereotypes, while others were not. Cosine similarity measures vector alignment and does not independently establish discriminatory bias.

### BATS Benchmark and Vocabulary Coverage

Evaluated 40 BATS files spanning four categories:

- Inflectional morphology
- Derivational morphology
- Encyclopedic semantics
- Lexicographic semantics

Selected the gradable-antonym benchmark (L09) to investigate age-related associations. Expanded 50 target words into 246 target–antonym comparisons; 229 had valid similarity scores and 17 were unavailable because at least one word was outside the reduced model vocabulary.

Antonyms can have high cosine similarity because they may occur in similar linguistic contexts. For example, `able` and `unable` had a similarity of 0.7627, illustrating the distinction between contextual association and semantic equivalence.

### Age-Related Association and Threshold Sensitivity

Compared the embeddings of `teenager`, `adult`, and `elderly` against the gradable-antonym targets.

| Exploratory Absolute Similarity-Gap Threshold | Targets Flagged | Share of Valid Targets |
|---|---:|---:|
| 0.20 | 15/49 | 30.6% |
| 0.10 | 31/49 | 63.3% |

Lowering the threshold identified additional differences, illustrating the sensitivity of exploratory bias screening to the selected cutoff. These thresholds are not validated standards of discriminatory bias.

### Vector Arithmetic and Analogy Evaluation

Compared human-selected and model-generated completions for 15 word analogies using Word2vec vector arithmetic.

- Exact agreement: 3 of 15 analogies.
- Pearson correlation between the two sets of similarity scores: **r = -0.1612**.
- The human-answer scores and model-answer scores use different similarity definitions, so their correlation does not measure analogy accuracy or agreement.

## Part 2 — Facial Dataset Representation Audit

Analyzed a subset of 9,780 cropped UTKFace images by extracting demographic labels from filenames. Excluded two images with invalid or incomplete labels, leaving 9,778 records for analysis. No demographic attributes were inferred from image pixels, and no facial recognition model was trained.

### Demographic Distribution by Age

| Dataset Label | 0–20 | 21–40 | 41–60 | 61–80 | 81–116 | Total |
|---|---:|---:|---:|---:|---:|---:|
| Female | 2,326 | 1,632 | 751 | 465 | 232 | 5,406 |
| Male | 1,941 | 901 | 914 | 502 | 114 | 4,372 |
| White | 1,931 | 1,034 | 1,252 | 793 | 255 | 5,265 |
| Black | 160 | 100 | 75 | 55 | 15 | 405 |
| Asian | 1,017 | 349 | 88 | 47 | 52 | 1,553 |
| Indian | 607 | 598 | 162 | 63 | 22 | 1,452 |
| Others | 552 | 452 | 88 | 9 | 2 | 1,103 |
| **All Images** | **4,267** | **2,533** | **1,665** | **967** | **346** | **9,778** |

*Counts reproduced from Table 7 of the technical report. Gender and race are separate dataset-supplied label dimensions, so their totals should not be added together.*

- Ages 0–20 account for 43.64% of valid image records, whereas ages 81–116 account for 3.54%.
- Records labeled White account for 53.85%, while records labeled Black account for 4.14%.
- The age-by-demographic cross-tabulations reveal sparse intersections that aggregate representation measures may obscure.

These imbalances identify potential training-data coverage concerns; they do not demonstrate differential model accuracy or establish what an ideal demographic distribution should be.

## Technical Methodology

- Loading pretrained Word2vec vectors with Gensim
- Cosine similarity and semantic association ranking
- Vocabulary coverage and out-of-vocabulary handling
- Benchmark parsing and morphological/semantic relationship analysis
- Threshold sensitivity analysis and vector arithmetic
- Filename-based demographic metadata extraction and validation
- Frequency distributions and intersectional cross-tabulations
- Critical evaluation of data representativeness and fairness limitations

## Data Sources & Reproducibility

- **Pretrained embeddings:** The course-provided `reducedvector.bin` file, a 71,290-word subset of Google News Word2vec vectors. The exact reduced file is required to reproduce the reported results.
- **BATS 3.0:** [Bigger Analogy Test Set](https://vecto.space/projects/BATS/). The notebook recursively locates benchmark text files in folders containing BATS.
- **UTKFace:** [Official dataset and research-use terms](https://susanqq.github.io/UTKFace/). The analysis uses the cropped `crop_part1` subset, not the full UTKFace collection.

The external datasets and pretrained vectors are not redistributed in this repository. Obtain the data from the appropriate source under its applicable terms.

Example local directory structure:

```text
Word_Embedding_Facial_Dataset_Audit/
├── Word_Embedding_Facial_Dataset_Audit.ipynb
├── Word_Embedding_Facial_Dataset_Audit_Report.pdf
├── requirements.txt
├── reducedvector.bin
├── BATS_3.0/
│   ├── 1_Inflectional_morphology/
│   ├── 2_Derivational_morphology/
│   ├── 3_Encyclopedic_semantics/
│   └── 4_Lexicographic_semantics/
└── UTKface_cropped/
    └── crop_part1/
        └── [9,780 image files]
```

An additional nested BATS_3.0 directory is compatible with the notebook's recursive file discovery. Keep unrelated facial-image collections outside the project directory to avoid inadvertently including additional records.

Install the required libraries:

```bash
python -m pip install -r requirements.txt
```

Open the Jupyter notebook and run the cells in order after obtaining the original project inputs.

## Limitations

- Cosine similarity measures contextual association, not causation, semantic equivalence, or discriminatory intent.
- The reduced embedding vocabulary and selected targets limit generalization.
- The age-association thresholds are exploratory and do not constitute validated fairness criteria.
- UTKFace age, gender, and race labels are dataset annotations, not independently verified demographic identities.
- Facial-image counts do not necessarily correspond to unique individuals, and the cropped subset does not represent the full UTKFace dataset.
- The analysis evaluates data representation, not measured fairness or the performance of a trained facial-recognition system.

## Technical Skills Demonstrated

Python · Gensim · Word2vec · Pandas · NumPy · Jupyter · NLP · Cosine Similarity · Semantic Benchmarking · Vector Arithmetic · Dataset Validation · Demographic Data Auditing · Responsible AI

## References

- Mikolov et al. (2013). *Distributed Representations of Words and Phrases and Their Compositionality.*
- Gladkova, Drozd, & Matsuoka (2016). *Analogy-Based Detection of Morphological and Semantic Relations with Word Embeddings: What Works and What Doesn't.* [BATS benchmark](https://vecto.space/projects/BATS/)
- Zhang, Song, & Qi (2017). *Age Progression/Regression by Conditional Adversarial Autoencoder.* [UTKFace dataset](https://susanqq.github.io/UTKFace/)
- Řehůřek & Sojka (2010). *Software Framework for Topic Modelling with Large Corpora.*

---

Individual graduate project | AI, Ethics, and Society | Georgia Institute of Technology
