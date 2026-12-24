# Responsible AI & Applied Analytics

**Machine Learning | Statistical Analysis | Data Quality | Algorithmic Fairness**

A technical portfolio demonstrating how data science can support reliable, interpretable, and responsible decision-making. These seven projects span predictive modeling, healthcare analytics, natural language processing, data engineering, and AI system evaluation.

The focus is on transforming raw data into actionable findings, evaluating models beyond aggregate metrics, and communicating technical results with appropriate limitations.

## Project Portfolio

| Project | Tools & Methods | Selected Results |
|---|---|---|
| [**STEM Employment & Earnings — ML Bias Mitigation**](./STEM_Employment_Bias_Mitigation/) | Python, scikit-learn, logistic regression, survey weighting, reweighting | Filtered **82,905** ACS records to 5,676 eligible respondents. Reduced absolute Statistical Parity Difference in held-out predictions by **31.8% for disability status** and **12.9% for sex**. |
| [**Healthcare Analytics — Hospital Discharge Outcomes**](./Statistical_Analysis_Hospital_Discharge_Outcomes/) | Python, Pandas, NumPy, exploratory analysis, sampling, visualization | Analyzed **1,048,575 discharge records**. Investigated illness severity, length of stay, and demographic differences. A 50% random sample preserved recorded gender proportions within **0.005 percentage points**. |
| [**Credit Scoring — Fairness & Threshold Optimization**](./Bias_Mitigation_in_Credit_Scoring/) | Python, NumPy, rule-based scoring, constrained optimization, fairness metrics | Evaluated **1,000 applicant records**. Adjusted decision thresholds to move Disparate Impact from **1.0168 to 0.9989**, retaining **99.09% of simulated baseline profit** on the training set. Equal Opportunity Difference worsened slightly, illustrating competing objectives. |
| [**NLP Toxicity — Statistical Dataset Audit**](./Analysis_NLP_Toxicity_Bias/) | Python, Pandas, descriptive statistics, subgroup analysis, sampling | Evaluated **75,700 comments** across 50 identity indicators. Identified malformed data and unusual subgroup score distributions, demonstrating why aggregate statistics alone are insufficient. |
| [**Word Embeddings & Facial Dataset Audit**](./Audit_Word_Embeddings_Facial_Datasets/) | Python, Gensim, Word2vec, cosine similarity, benchmark evaluation, metadata analysis | Examined a **71,290-word embedding vocabulary**, 40 BATS benchmark files, and **9,778 valid facial-image records** to assess semantic associations,
