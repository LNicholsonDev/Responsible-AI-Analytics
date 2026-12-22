# NLP Data Auditing: Statistical Analysis of Identity-Related Toxicity Bias

**Python | NLP Dataset Evaluation | Statistical Analysis | Data Quality | Responsible AI**

[View Jupyter Notebook](./toxicity_analysis.ipynb) | [Read Technical Report (PDF)](./Statistical_Analysis_LLM_Toxicity.pdf)

## Project Overview

Can aggregate statistical measures conceal identity-related differences in online toxicity scores?

This project evaluates a dataset of Wikipedia Talk Page comments associated with toxicity classification. I analyzed 75,700 comments referencing demographic identities to investigate subgroup differences, sampling reliability, and the limitations of correlation-based approaches to fairness evaluation.

The analysis examines the underlying data associated with an NLP system, rather than independently testing the performance of a trained classifier.

## Key Findings

- Investigated a malformed record that distorted the original toxicity mean and standard deviation, restoring valid scores within the 0–1 range.
- Analyzed 50 identity attributes across six identity categories.
- All six Pearson correlations with numerically encoded identities were very weak in absolute magnitude, yet subgroup-level toxicity differences remained.
- Comments referencing blindness had a mean toxicity score of 0.636921, compared with 0.550102 across the overall analytical dataset.
- Larger random samples produced narrower approximate margins of error for overall and disability-related toxicity estimates.
- Identified identical toxicity-score distributions for two groups with different, non-overlapping comment IDs, highlighting the importance of investigating dataset construction.

## Data Preparation & Quality Assessment

| Dataset Characteristic | Result |
|---|---:|
| Original Records | 76,565 |
| Cleaned Records | 76,564 |
| Comments Referencing an Identity | 75,700 |
| Original Variables | 52 |
| Identity Attributes | 50 |
| Identity Categories | 6 |
| Remaining Missing Values | 0 |
| Remaining Duplicate Record IDs | 0 |

- Performed data profiling, missing-value analysis, duplicate-ID checks, and toxicity range validation.
- Investigated the malformed CSV record using surrounding identifiers and raw file structure. Removed the invalid observation and inferred a missing comment ID; the recovered ID was not independently verified.
- Validated Boolean identity indicators and filtered out 864 comments without demographic references.
- Mapped identity attributes into six analytical categories while retaining the original indicators for subgroup analysis.

## Exploratory Statistical Analysis

Calculated Pearson correlation coefficients between numerically encoded identity categories and toxicity scores.

| Identity Category | Pearson r | Correlation Strength |
|---|---:|---|
| Sexual Orientation / LGBTQ+ Identity | 0.130906 | Very Weak |
| Race / Ethnicity / National Origin | -0.107065 | Very Weak |
| Sex / Gender Identity | 0.050751 | Very Weak |
| Age | -0.032698 | Very Weak |
| Religion | 0.017964 | Very Weak |
| Disability | 0.012026 | Very Weak |

### Mean Toxicity Across Encoded Identity Categories

| Sexual Orientation / LGBTQ+ Identity | Race / Ethnicity / National Origin |
|---|---|
| ![Sexual Orientation Toxicity Scatter Plot](./Graphs/scatter_Sexual_Orientation.png) | ![Race Toxicity Scatter Plot](./Graphs/scatter_Race.png) |

| Sex / Gender Identity | Religion |
|---|---|
| ![Sex and Gender Toxicity Scatter Plot](./Graphs/scatter_Sex.png) | ![Religion Toxicity Scatter Plot](./Graphs/scatter_Religion.png) |

Each plotted point is the mean toxicity for comments assigned a numerical subgroup code. Codes were assigned alphabetically; when multiple subgroups within a category were mentioned, only the highest code was retained for this exploratory correlation calculation.

Because these codes have no intrinsic numerical order, the coefficients are sensitive to the encoding scheme and cannot establish whether an identity is associated with toxicity or bias. The original Boolean indicators were retained for more interpretable subgroup comparisons.

## Subgroup Toxicity Analysis

Evaluated disability-related comments to investigate differences that aggregate correlation measures may obscure.

![Overall Population and Disability Subgroup Toxicity Comparison](./Graphs/step6_toxicity_comparison.png)

*Error bars indicate one population standard deviation around each mean, not confidence intervals or margins of error.*

| Population / Subgroup | N | Mean Toxicity | Standard Deviation | Difference from Overall Mean |
|---|---:|---:|---:|---:|
| Overall Analytical Dataset | 75,700 | 0.550102 | 0.361850 | — |
| Any Disability Reference | 4,542 | 0.582417 | 0.334931 | +0.032315 |
| Blindness Reference | 1,514 | 0.636921 | 0.307915 | +0.086819 |
| Deafness Reference | 1,514 | 0.555164 | 0.344433 | +0.005062 |
| Paralysis Reference | 1,514 | 0.555164 | 0.344433 | +0.005062 |

The blindness-reference subgroup showed the largest observed difference from the overall mean. The deafness- and paralysis-reference subgroups had identical toxicity-score distributions despite containing different comment IDs. I verified this pattern against the original CSV to distinguish a source-data characteristic from a calculation error.

These results describe toxicity scores assigned to comments mentioning identities, not the characteristics or behavior of the people associated with those identities.

## Statistical Sampling & Reliability

Compared reproducible random samples with the overall analytical dataset.

| Dataset | Sample Size | Mean Toxicity | Standard Deviation | Approx. 95% Margin of Error |
|---|---:|---:|---:|---:|
| Overall Analytical Dataset | 75,700 | 0.550102 | 0.361850 | — |
| 10% Random Sample | 7,570 | 0.547874 | 0.363087 | ±0.008151 |
| 60% Random Sample | 45,420 | 0.549407 | 0.361570 | ±0.003328 |

Random seeds of 42 and 43 were used for the 10% and 60% samples, respectively. Both sample means were within their calculated margins of error around the dataset mean.

The same comparisons were repeated for disability-related comments and all three disability subgroups. Each subgroup's sample mean fell within its corresponding population-centered margin of error in both samples.

*Margins of error use the normal approximation with the observed population standard deviation, without a finite-population correction. They are descriptive sampling checks, not evidence of representativeness beyond the supplied dataset.*

## Implications for Responsible AI

- Aggregate metrics should be complemented by subgroup-level performance and data-quality investigations.
- Nominal demographic identifiers should not be treated as intrinsically ordered numerical variables.
- Dataset construction, annotation practices, and comment context should be investigated before attributing observed differences to discriminatory behavior.
- More direct evaluation would require comment text, independent reference labels, and model predictions to assess subgroup-specific false-positive and false-negative rates.

## Dataset & Reproducibility

**Data source:** Course-provided `toxicity_per_attribute.csv`, containing toxicity scores and Boolean identity-reference indicators for Wikipedia Talk Page comments.

The notebook uses Python, Pandas, NumPy, and Matplotlib.

1. Obtain the original project CSV and place it alongside the notebook.
2. Install the required Python libraries.
3. Open `toxicity_analysis.ipynb` in Jupyter and run the cells sequentially.

The notebook generates intermediate dataset summaries, correlation tables, sampling statistics, and visualizations. Exact reproduction requires the same input CSV used in the original analysis.

## Limitations

- Identity references describe terms mentioned in comments, not verified identities of the commenters.
- Alphabetical category encoding and the highest-code rule limit interpretation of Pearson correlations.
- The original comment text, annotation process, and independent model predictions were not evaluated.
- Observed differences are descriptive and do not establish discriminatory bias, causality, or differential classifier error rates.
- Unusual source-data patterns and the inferred record ID warrant additional provenance checks.

## Technical Skills Demonstrated

Python · Pandas · NumPy · Matplotlib · Jupyter · Data Cleaning & Validation · NLP Dataset Evaluation · Categorical Encoding · Pearson Correlation · Subgroup Analysis · Reproducible Sampling · Descriptive Statistics · Responsible AI

## Deliverables

- [Jupyter Notebook](./toxicity_analysis.ipynb)
- [Full Technical Report (PDF)](./Statistical_Analysis_LLM_Toxicity.pdf)
- [Visualization Gallery](./Graphs/)

---

Individual graduate project | AI, Ethics, and Society | Georgia Institute of Technology
