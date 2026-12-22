\# Healthcare Data Analytics: Inpatient Discharge Outcomes \& Demographic Bias



\*\*Python | Healthcare Analytics | Statistical Analysis | Data Quality | Responsible Data Science\*\*



\[View Jupyter Notebook](./Hospital\_Discharge\_Outcomes\_Analysis.ipynb) | \[Read Technical Report (PDF)](./Hospital\_Discharge\_Outcomes\_Analysis\_Report.pdf)



\## Project Overview



How do data quality, demographic representation, and visualization choices influence the interpretation of healthcare outcomes?



Using an extract of the 2017 New York State Hospital Inpatient Discharges (SPARCS De-Identified) dataset, I analyzed 1,048,575 discharge records to evaluate illness severity and hospital length of stay across age group, gender, and race.



This project investigates missing data, demographic differences, visualization bias, and the preservation of demographic representation through random sampling.



\## Key Findings



\- Major or extreme illness severity occurred in 46.6% of APR-valid discharge records for patients aged 70 or older, compared with 11.3% for patients aged 0–17.

\- Normalized length-of-stay distributions were broadly similar across records coded F and M, although differences were present in individual duration categories.

\- A 50% random sample of 524,288 records preserved gender representation to within 0.005 percentage points per category.

\- Identical statistical data presented using different visualization scales demonstrated how chart design can influence the perception of demographic disparities.



\## Data Preparation \& Quality Assessment



| Dataset Characteristic | Result |

|---|---:|

| Original Discharge Records | 1,048,575 |

| Original Variables | 18 |

| Variables After Initial Cleaning | 17 |

| Missing ZIP Code Values | 16,402 |

| Records with Missing APR Severity | 88 |

| APR-Valid Records | 1,048,487 |

| Random Sample | 524,288 |



\- Conducted data profiling, missing-value analysis, and variable-level quality assessment using Pandas.

\- Investigated missing ZIP codes and preserved intentionally suppressed geographic information rather than imputing it.

\- Identified structurally missing APR severity and mortality information associated with severity code zero.

\- Retained these records in the primary dataset while excluding them from APR-specific analyses.

\- Transformed numerical severity codes into ordered categories and engineered hospital length-of-stay intervals.



\## Exploratory Data Analysis



Evaluated All Patient Refined (APR) severity of illness and length of stay across three demographic variables: age group, gender, and race.



\### Age-Based Clinical Outcomes



| APR Severity of Illness | Length of Stay |

|---|---|

| !\[APR Severity by Age](./visuals/apr\_age.webp) | !\[Length of Stay by Age](./visuals/los\_age.webp) |



Older age groups demonstrated higher proportions of major and extreme illness severity. Length-of-stay distributions also varied across age groups.



\### Gender-Based Clinical Outcomes



| APR Severity of Illness | Length of Stay |

|---|---|

| !\[APR Severity by Gender](./visuals/apr\_gender.webp) | !\[Length of Stay by Gender](./visuals/los\_gender.webp) |



\### Race-Based Clinical Outcomes



| APR Severity of Illness | Length of Stay |

|---|---|

| !\[APR Severity by Race](./visuals/apr\_race.webp) | !\[Length of Stay by Race](./visuals/los\_race.webp) |



These frequency-based visualizations provide descriptive comparisons. Differences in subgroup population sizes must be considered before interpreting differences in clinical outcomes.



\## Responsible Data Visualization



Raw discharge counts were normalized into within-gender percentages to enable comparisons between groups of different sizes.



| Length of Stay | F | M |

|---|---:|---:|

| 1–2 days | 38.6% | 37.4% |

| 3–5 days | 37.2% | 32.6% |

| 6–10 days | 14.7% | 16.9% |

| 11–20 days | 6.6% | 8.8% |

| 21+ days | 2.9% | 4.3% |



\*Records coded U were excluded from this comparison due to insufficient observations (n = 20).\*



\### Impact of Visualization Scale



| Full Percentage Scale (0–100%) | Narrower Percentage Scale (0–45%) |

|---|---|

| !\[Full Scale Visualization](./visuals/fairness\_hypothesis\_graph.webp) | !\[Narrower Scale Visualization](./visuals/biased\_hypothesis\_graph.webp) |



Both visualizations present identical underlying data. The narrower y-axis range emphasizes differences between demographic groups, while the full percentage scale reduces their apparent visual magnitude.



This comparison demonstrates the importance of transparent visualization practices when communicating statistical findings. Neither axis scale independently establishes fairness or bias.



\## Statistical Sampling \& Demographic Representation



A 50% random sample was generated using a fixed random seed of 42 to evaluate whether sampling substantially altered demographic representation or length-of-stay distributions.



| Recorded Gender | Original Dataset | 50% Random Sample |

|---|---:|---:|

| F | 55.4873% | 55.4916% |

| M | 44.5108% | 44.5065% |

| U | 0.0019% | 0.0019% |

| Total Records | 1,048,575 | 524,288 |



| Original Dataset | 50% Random Sample |

|---|---|

| !\[Original Dataset LOS](./visuals/los\_gender.webp) | !\[Reduced Dataset LOS](./visuals/los\_gender\_reduced\_dataset\_50pct.webp) |



The reduced dataset retained nearly identical gender proportions and similar length-of-stay distribution patterns. This demonstrates preservation of representation for the selected demographic variable in this particular sample.



\## Technical Methodology



\- Data profiling and exploratory data analysis

\- Missing-data investigation and structural missingness assessment

\- Categorical encoding and feature engineering

\- Frequency distributions and contingency tables

\- Within-group normalization

\- Demographic subgroup analysis

\- Reproducible random sampling

\- Statistical visualization and interpretation

\- Responsible healthcare data handling



\## Dataset \& Reproducibility



\*\*Data Source:\*\* New York State Department of Health — Hospital Inpatient Discharges (SPARCS De-Identified), 2017.



\[Official Dataset and Documentation](https://health.data.ny.gov/dataset/Hospital-Inpatient-Discharges-SPARCS-De-Identified/22g3-z7e7/about\_data)



To reproduce the analysis:



1\. Obtain the source data and the corresponding project extract.

2\. Place `hospital-discharge-2017.csv` in the project directory.

3\. Install the required Python libraries: Pandas, NumPy, and Matplotlib.

4\. Open and execute the Jupyter notebook sequentially.



Exact reproduction of the reported results requires the same 1,048,575-row, 18-column data extract used in the original analysis.



\## Limitations



\- Discharge records do not necessarily represent unique patients.

\- The completeness of the analyzed extract relative to the statewide dataset has not been established.

\- Differences in subgroup sizes require normalization for appropriate outcome comparisons.

\- Results are descriptive and do not establish causal relationships, discrimination, statistical significance, or clinical risk-adjusted differences.

\- Small demographic subgroups limit the reliability of certain comparisons.

\- Preservation of one demographic distribution does not guarantee representativeness across all variables.



\## Technical Skills Demonstrated



Python · Pandas · NumPy · Matplotlib · Jupyter · Healthcare Analytics · Large-Scale Data Cleaning · Missing Data Analysis · Feature Engineering · Statistical Sampling · Subgroup Analysis · Data Visualization · Healthcare Data Governance



\## Deliverables



\- \[Jupyter Notebook](./Hospital\_Discharge\_Outcomes\_Analysis.ipynb)

\- \[Full Technical Report (PDF)](./Hospital\_Discharge\_Outcomes\_Analysis\_Report.pdf)

\- \[Visualization Gallery](./visuals/)



\---



Individual graduate project | AI, Ethics, and Society | Georgia Institute of Technology

