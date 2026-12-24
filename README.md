
# Responsible AI & Applied Analytics

**Machine Learning | Statistical Analysis | Data Quality | Algorithmic Fairness | Responsible AI**

A portfolio of applied data science and AI evaluation projects spanning predictive modeling, healthcare analytics, credit risk, natural language processing, recommendation systems, and AI-assisted hiring.

These projects demonstrate an end-to-end analytical approach: preparing and validating data, selecting appropriate statistical and machine learning methods, evaluating outcomes across demographic subgroups, and communicating findings alongside their methodological limitations.

## Project Portfolio

| Project | Tools & Methods | Key Findings |
| :--- | :--- | :--- |
| [STEM Employment & Earnings — ML Bias Mitigation](./STEM_Employment_Bias_Mitigation/) | Python, scikit-learn, logistic regression, survey weighting, preprocessing reweighting, fairness metrics | Filtered **82,905 ACS records** to **5,676 eligible respondents**. Reduced absolute Statistical Parity Difference (SPD) on held-out predictions by **31.8% for disability status** and **12.9% for sex**. Residual disparities remained after mitigation. |
| [Healthcare Analytics — Hospital Discharge Outcomes](./Statistical_Analysis_Hospital_Discharge_Outcomes/) | Python, Pandas, NumPy, Matplotlib, missing-data assessment, subgroup analysis, random sampling | Analyzed **1,048,575 discharge records**. Major or extreme illness severity occurred in **46.6%** of APR-valid discharges for patients aged 70+ versus **11.3%** for ages 0–17. A 50% random sample preserved recorded gender proportions within **0.005 percentage points** per category. |
| [Credit Scoring — Fairness & Threshold Optimization](./Bias_Mitigation_in_Credit_Scoring/) | Python, rule-based scoring, threshold optimization, constrained optimization, fairness–profit trade-off analysis | Evaluated **1,000 historical applicant records**, with optimization on a **500-record training set**. Adjusted Disparate Impact from **1.0168 to 0.9989**, retaining **99.09% of simulated baseline profit**. Equal Opportunity Difference worsened slightly; out-of-sample performance was not established. |
| [NLP Toxicity — Statistical Dataset Audit](./Analysis_NLP_Toxicity_Bias/) | Python, Pandas, descriptive statistics, correlation analysis, subgroup analysis, statistical sampling | Analyzed **75,700 comments** across **50 identity indicators** and six identity categories. Identified malformed data and unexpected subgroup distributions. Comments referencing blindness had a mean toxicity score of **0.637**, compared with **0.550** overall. |
| [Word Embeddings & Facial Dataset — Representation and Bias Audit](./Audit_Word_Embeddings_Facial_Datasets/) | Python, Gensim, Word2vec, cosine similarity, BATS benchmark analysis, demographic metadata auditing | Audited a **71,290-word embedding vocabulary**, **40 benchmark files**, and **9,778 valid facial-image records**. Obtained valid similarity scores for **93.1% of expanded antonym comparisons** and identified demographic representation imbalances in facial-image data. |
| [YouTube Recommendations — Personalization, Relevance & Privacy](./YouTube_Data_Profiling_Analysis/) | JavaScript, browser-based data extraction, Python, Pandas, deduplication, categorical annotation, descriptive analytics | Collected **2,410 recommendation records** and analyzed **400 unique videos** across **10 content categories**. Only **28.25%** strongly matched the account user's stated interests, while **10.75%** were classified as potentially sensitive or regulated-domain topics in a single-account observational audit. |
| [AI-Assisted Hiring — Gender Bias Assessment & Mitigation Proposal](./AI_Hiring_Bias_Mitigation_Proposal/) | Empirical research evaluation, statistical interpretation, subgroup fairness metrics, algorithmic pseudocode, validation design | Assessed published research involving **35,280 generated resumes**, **98 occupations**, and **6 large language models**. The study reported **81% gender classification accuracy** after removing explicit gender markers. Developed a proposed **three-stage bias mitigation framework** for employer-controlled AI workflows. |

## Technical Skills Demonstrated

| Area | Skills & Technologies |
| :--- | :--- |
| **Programming & Data Processing** | Python, JavaScript, Jupyter Notebook, Pandas, NumPy, browser-based data extraction, CSV integration, data validation, deduplication |
| **Statistical Analysis** | Exploratory data analysis, descriptive statistics, correlation, survey-weighted analysis, random sampling, demographic subgroup comparisons |
| **Machine Learning & Optimization** | scikit-learn, logistic regression, feature engineering, train-test validation, rule-based scoring, threshold optimization, constrained optimization |
| **NLP & AI Evaluation** | Gensim, Word2vec, cosine similarity, vocabulary coverage, semantic benchmarking, recommendation system auditing, LLM research evaluation |
| **Responsible AI & Data Governance** | Statistical Parity Difference, Disparate Impact, Equal Opportunity Difference, bias mitigation, demographic representation, privacy risk assessment |
| **Visualization & Communication** | Matplotlib, comparative visualizations, technical reporting, methodological documentation, reproducibility guidance |

## Analytical Approach

- **Data Quality:** Validate datasets, investigate missing or malformed records, and assess demographic representation before drawing conclusions.
- **Statistical Analysis:** Apply appropriate analytical methods while accounting for sampling limitations and subgroup differences.
- **Model Evaluation:** Evaluate predictive outcomes and multiple fairness metrics rather than relying on aggregate performance alone.
- **Responsible AI:** Investigate algorithmic disparities, quantify competing objectives, and assess the limitations of bias mitigation strategies.
- **Reproducibility:** Document analytical workflows, data sources, technical methods, and methodological limitations.

## Project Deliverables

Individual project directories contain a combination of:

- Jupyter notebooks and Python analysis scripts
- JavaScript data collection workflows
- Technical reports
- Statistical visualizations
- Algorithmic pseudocode
- Dataset documentation and reproducibility instructions
- Methodological limitations and responsible AI considerations

Some original datasets are externally sourced or withheld for privacy. Consult each project's README for specific data access requirements.

## Research & Methodological Considerations

These projects emphasize evidence-based analysis, transparency, and responsible interpretation. Observed demographic disparities do not independently establish discrimination or causation, and proposed mitigation techniques are not validated production decision systems.
