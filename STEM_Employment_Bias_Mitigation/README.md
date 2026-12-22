# Machine Learning Bias Mitigation: STEM Employment & Earnings Analysis

[View Jupyter Notebook](./employment_bias_analysis.ipynb)   
[Read Technical Report (PDF)](./Bias_Mitigation_Employment_Outcomes_Report.pdf)

## Project Overview

Can reweighting training data reduce demographic disparities in a predictive model without altering the underlying observations?

Using the 2024 American Community Survey (ACS) Public Use Microdata Sample (PUMS), I analyzed employment outcomes among Washington State STEM degree holders and implemented a preprocessing bias mitigation technique in a logistic regression workflow. I compared the fairness of baseline and mitigated models on the same held-out test set.

**Key result:** Reweighting reduced the absolute prediction disparity by **31.8% for disability status** and **12.9% for sex**, although disparities persisted after mitigation.

## Key Results

![Comparison of absolute Statistical Parity Difference in baseline and mitigated classifier predictions for sex and disability status.](./fairness_comparison.png)

| Protected characteristic | Baseline SPD | Mitigated SPD | Baseline DI | Mitigated DI |
|---|---:|---:|---:|---:|
| Sex | −0.1031 | −0.0898 | 0.7793 | 0.8065 |
| Disability status | −0.1691 | −0.1154 | 0.6181 | 0.7384 |

*Survey-weighted classifier predictions, held-out test set (n = 1,703). Statistical Parity Difference (SPD) approaches parity at 0; Disparate Impact (DI) approaches parity at 1.*

Reweighting achieved statistical parity for the earnings outcome in the transformed dataset, but not in subsequent classifier predictions. This highlights why fairness must be evaluated after model training, rather than inferred from preprocessing alone.

## Data & Methodology

- **Data preparation:** Filtered 82,905 Washington ACS person records to 7,974 STEM degree holders and then to 5,676 employed civilian respondents with valid work-hour and earnings data.
- **Feature engineering:** Derived annual earnings above $120,000 and full-time employment (35+ hours/week) as binary analytical outcomes; encoded sex and disability status for fairness auditing.
- **Exploratory analysis:** Compared subgroup distributions and favorable outcome rates, incorporating Census person survey weights (PWGTP) in the fairness analysis.
- **Bias mitigation:** Implemented an IBM AI Fairness 360-inspired reweighting formula using combined sex and disability groups and the earnings outcome. Adjustment factors were multiplied by original survey weights.
- **Model development:** Trained two logistic regression classifiers to predict annual earnings above $120,000, using standardized age, educational attainment, and weekly work hours as predictors. Sex, disability status, and original earnings were excluded from the predictors.
- **Reproducible evaluation:** Used a stratified 70/30 train-test split (3,973 training and 1,703 testing observations; random seed 42). Reweighting factors for model training were calculated from the training data only to prevent leakage. Both models were evaluated using the same test set and original survey weights.

## Dataset & Reproduction

**Source:** U.S. Census Bureau, 2024 ACS 1-Year PUMS, Washington person-level CSV.

1. Open the [2024 PUMS data directory](https://www2.census.gov/programs-surveys/acs/data/pums/2024/1-Year/) and download `csv_pwa.zip`.
2. Extract the archive so that `csv_pwa/psam_p53.csv` is accessible from the project directory.
3. Install the Python packages imported by the notebook, open the notebook in Jupyter, and run its cells in order. Ensure the data-loading path points to the extracted CSV.

[Official PUMS documentation and data dictionary](https://www.census.gov/programs-surveys/acs/microdata/documentation.html)

## Limitations

- The sample represents employed STEM degree holders, not necessarily people working in STEM occupations.
- Observed disparities are descriptive and do not establish causal discrimination.
- Statistical parity and disparate impact do not by themselves establish individual fairness or predictive accuracy. This evaluation does not establish the models' accuracy–fairness trade-off.
- Smaller demographic subgroups and the limited feature set constrain interpretation.

## Technical Skills Demonstrated

Python · Jupyter · scikit-learn · Data cleaning · Feature engineering · Survey-weighted analysis · Logistic regression · Train-test validation · Bias mitigation · Subgroup evaluation · Technical reporting

## References

- U.S. Census Bureau. (2024). *American Community Survey 1-Year Public Use Microdata Sample (PUMS).* [Data source](https://www2.census.gov/programs-surveys/acs/data/pums/2024/1-Year/)
- Bellamy, R. K. E., et al. (2019). AI Fairness 360: An extensible toolkit for detecting and mitigating algorithmic bias. *IBM Journal of Research and Development, 63*(4/5). [DOI](https://doi.org/10.1147/JRD.2019.2942287)
