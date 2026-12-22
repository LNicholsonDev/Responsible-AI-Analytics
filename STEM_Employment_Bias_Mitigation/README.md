# Machine Learning Bias Mitigation: STEM Employment & Earnings Analysis

**Python | Machine Learning | Statistical Analysis | Responsible AI**

[View Jupyter Notebook](./Bias_Mitigation_Employment_Outcomes.ipynb)  
[Read Technical Report (PDF)](./Bias_Mitigation_Employment_Outcomes_Report.pdf)  

## Project Overview

Can reweighting training data reduce demographic disparities in predictive models without altering the underlying observations?

Using the 2024 American Community Survey (ACS) Public Use Microdata Sample (PUMS), I analyzed employment outcomes among Washington State STEM degree holders and implemented a preprocessing bias mitigation technique within a logistic regression workflow.

**Key result:** Reweighting reduced absolute prediction disparities by 31.8% for disability status and 12.9% for sex, although disparities persisted after mitigation.

## Fairness Evaluation Across the ML Pipeline

| Evaluation Stage | Sex SPD | Sex DI | Disability SPD | Disability DI |
|---|---:|---:|---:|---:|
| Original Dataset | -0.2035 | 0.6349 | -0.2437 | 0.5165 |
| Reweighted Dataset | 0.0000 | 1.0000 | 0.0000 | 1.0000 |
| Baseline Logistic Regression | -0.1031 | 0.7793 | -0.1691 | 0.6181 |
| Mitigated Logistic Regression | **-0.0898** | **0.8065** | **-0.1154** | **0.7384** |

*Survey-weighted results. Dataset n = 5,676; held-out classifier test set n = 1,703. Ideal Statistical Parity Difference (SPD) = 0; ideal Disparate Impact (DI) = 1.*

### Key Findings

- Reweighting achieved statistical parity for annual earnings across both protected characteristics in the transformed dataset.
- Relative to the baseline classifier, the mitigated classifier reduced absolute SPD by 31.8% for disability status and 12.9% for sex.
- Disparities persisted in model predictions despite achieving statistical parity during preprocessing.
- Preprocessing bias mitigation can improve group fairness, but does not eliminate the need for post-training fairness evaluation.

## Data & Methodology

### Data Preparation and Exploratory Analysis

- Filtered 82,905 Washington State ACS person-level records to 7,974 STEM degree holders, with a final analytical sample of 5,676 employed civilian respondents.
- Engineered binary outcome variables for annual earnings above $120,000 and full-time employment (35+ hours per week).
- Encoded sex and disability status for subgroup fairness evaluation.
- Conducted exploratory data analysis using demographic distributions, subgroup frequency tables, and visualizations.
- Incorporated Census person survey weights (PWGTP) into fairness calculations.

### Bias Mitigation Implementation

Implemented a preprocessing reweighting technique based on IBM's AI Fairness 360 methodology. Adjustment factors were calculated using the combined sex and disability subgroups and annual earnings outcomes, then multiplied by the original ACS person survey weights.

![Reweighting Formula and Python Implementation](./reweighting_method.png)  

*Reweighting formula, calculation of demographic adjustment factors, and application to original ACS survey weights.*

### Machine Learning and Model Evaluation

- Trained baseline and bias-mitigated logistic regression classifiers to predict annual earnings above $120,000.
- Standardized predictor variables: age, educational attainment, and usual weekly work hours.
- Excluded protected characteristics and original earnings values from model predictors.
- Applied a stratified 70/30 train-test split using a fixed random seed of 42.
- Retained 3,973 training observations and 1,703 testing observations.
- Calculated reweighting factors exclusively from training data to prevent information leakage from the test set.
- Evaluated both classifiers on the same held-out test set using original ACS survey weights.

## Dataset & Reproducibility

**Data source:** U.S. Census Bureau, 2024 ACS 1-Year Public Use Microdata Sample (PUMS), Washington State person-level records.

1. Access the [2024 ACS PUMS Data Directory](https://www2.census.gov/programs-surveys/acs/data/pums/2024/1-Year/).  
2. Download and extract `csv_pwa.zip`.  
3. Place `psam_p53.csv` in the `csv_pwa` directory within the project folder.  
4. Install the Python packages imported by the notebook.  
5. Open the Jupyter notebook and execute the analysis sequentially.  

[Official PUMS Documentation and Data Dictionary](https://www.census.gov/programs-surveys/acs/microdata/documentation.html)  

## Limitations

- STEM degree holders are not necessarily employed in STEM occupations.
- Observed demographic disparities do not establish causal discrimination.
- Statistical parity and disparate impact do not independently establish individual fairness or predictive accuracy.
- Smaller demographic subgroups and the limited predictor set constrain interpretation.
- Additional performance evaluation is needed to characterize the accuracy–fairness trade-off.

## Technical Skills Demonstrated

- Python and Jupyter Notebooks
- Data Cleaning and Feature Engineering
- Exploratory Data Analysis and Visualization
- Survey-Weighted Statistical Analysis
- Logistic Regression and Predictive Modeling
- Data Preprocessing and Bias Mitigation
- Train-Test Validation and Data Leakage Prevention
- Subgroup Analysis and Algorithmic Fairness
- Scientific and Technical Communication

## Deliverables

- [Jupyter Notebook](./Bias_Mitigation_Employment_Outcomes.ipynb)
- [Full Technical Report (PDF)](./Bias_Mitigation_Employment_Outcomes_Report.pdf)

## References

1. U.S. Census Bureau. (2024). *American Community Survey 1-Year Public Use Microdata Sample (PUMS).* [Dataset](https://www2.census.gov/programs-surveys/acs/data/pums/2024/1-Year/)

2. Bellamy, R. K. E., et al. (2019). AI Fairness 360: An extensible toolkit for detecting and mitigating algorithmic bias. *IBM Journal of Research and Development, 63*(4/5). [DOI](https://doi.org/10.1147/JRD.2019.2942287)
