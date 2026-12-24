# Credit Scoring: Fairness Evaluation & Bias Mitigation

**Python | Predictive Modeling | Threshold Optimization | Algorithmic Fairness | Risk Analytics | Responsible AI**

[View Jupyter Notebook](./Fairness_Bias_Analysis.ipynb)  
[Read Technical Report (PDF)](./Fairness_and_Bias_Mitigation_Credit_Scoring.pdf)

## Project Overview

How can automated credit decision systems balance profitability, equitable outcomes, and responsible AI principles?

Using the German Credit dataset, I developed a rule-based creditworthiness scoring model, optimized its decision threshold for simulated profitability, and evaluated disparities in lending decisions across age groups.

I then investigated threshold-based bias mitigation to quantify the trade-offs between demographic approval parity, equal opportunity, and financial performance.

## Key Findings

- Developed a rule-based credit scoring model using 1,000 historical applicant records and four selected financial attributes.
- Identified a profit-maximizing decision threshold of 42, generating $2,205 in simulated profit on the training dataset.
- Reduced Disparate Impact's deviation from its ideal value, moving from 1.0168 to 0.9989.
- Retained 99.09% of baseline simulated profit following threshold adjustment.
- Increased simulated loan approvals from 443 to 480.
- Demonstrated that improving one fairness metric does not necessarily improve another: Equal Opportunity Difference moved slightly farther from its ideal value following mitigation.

### Baseline vs. Mitigated Decision Policy

| Performance Metric | Baseline | After Mitigation |
|---|---:|---:|
| Simulated Profit | $2,205 | $2,185 |
| Profit Retained | 100% | 99.09% |
| Approved Applicants | 443 | 480 |
| Denied Applicants | 57 | 20 |
| Overall Approval Rate | 88.60% | 96.00% |
| Disparate Impact | 1.0168 | 0.9989 |
| Equal Opportunity Difference | -0.0012 | -0.0095 |

The results illustrate the importance of evaluating multiple fairness metrics alongside business objectives rather than optimizing a single measure in isolation.

## Dataset & Exploratory Data Analysis

**Dataset:** Statlog German Credit Data, UCI Machine Learning Repository.

| Dataset Characteristic | Description |
|---|---:|
| Total Observations | 1,000 |
| Predictor Variables | 20 |
| Outcome Variables | 1 |
| Good Credit Risk | 700 |
| Bad Credit Risk | 300 |
| Training Records | 500 |
| Testing Records | 500 |

The original credit-risk classifications were converted into binary reference outcomes for model evaluation.

These classifications represent historical credit-risk assessments, not verified loan approval decisions or observed repayment outcomes.

### Demographic Representation

Age was selected as the primary demographic variable for fairness evaluation.

| Age Group | Training Set | Testing Set | Total |
|---|---:|---:|---:|
| Age > 25 | 402 | 408 | 810 |
| Age ≤ 25 | 98 | 92 | 190 |
| Total | 500 | 500 | 1,000 |

A reproducible 50/50 training-testing split was generated using a fixed random seed of 42.

The testing dataset was reserved but was not used to evaluate the final model or mitigation thresholds.

## Rule-Based Creditworthiness Model

I developed a weighted scoring framework that assigns each applicant a creditworthiness score between 0 and 100.

| Financial Attribute | Maximum Points |
|---|---:|
| Credit History | 40 |
| Checking Account Status | 25 |
| Savings Account Status | 25 |
| Loan Duration | 10 |
| **Total** | **100** |

The creditworthiness score is calculated as:

**Creditworthiness = Credit History + Checking Status + Savings Status + Loan Duration**

Categorical financial attributes were converted into numerical scores using predefined mappings, while loan duration was transformed into a point-based scoring function.

Age, sex, marital status, and foreign-worker status were excluded from the underlying creditworthiness formula.

### Creditworthiness Distribution

![Creditworthiness score distribution](./Graphs/Step_4A_Creditworthiness_Histogram.png)

The training-set distribution demonstrates how applicants were distributed across creditworthiness score bands before a decision threshold was applied.

The most frequently observed score band was 70–79, containing 119 applicants.

## Profit-Based Threshold Optimization

I evaluated 100 candidate decision thresholds to identify the cutoff that maximized simulated profitability on the training dataset.

Applicants with creditworthiness scores greater than or equal to the selected threshold received a favorable simulated decision.

### Simulated Profit Function

| Classification Outcome | Assigned Value |
|---|---:|
| True Positive | +$10 |
| False Negative | -$5 |
| False Positive | -$10 |
| True Negative | $0 |

The objective function was defined as:

**Profit = 10 × TP − 5 × FN − 10 × FP**

Thresholds of 41 and 42 both maximized simulated profit. The higher threshold was selected as a consistent tie-breaking rule.

![Profit-maximizing creditworthiness threshold](./Graphs/Step_4C_Creditworthiness_Threshold.png)

The selected threshold of 42 generated $2,205 in simulated profit, with 443 approvals and 57 denials.

These monetary values are illustrative and do not represent actual lending revenue or financial losses.

## Algorithmic Fairness Evaluation

Two complementary fairness metrics were implemented using Python, following the metric definitions documented by IBM AI Fairness 360.

| Fairness Metric | Purpose | Ideal Value |
|---|---|---:|
| Disparate Impact (DI) | Compares overall approval rates between demographic groups | 1.0 |
| Equal Opportunity Difference (EOD) | Compares true-positive rates between demographic groups | 0.0 |

The comparison uses applicants aged 25 or younger as the focal group and applicants older than 25 as the reference group.

### Disparate Impact

![Disparate Impact across age groups](./Graphs/Step_5B_Disparate_Impact.png)

The baseline Disparate Impact value of 1.0168 indicates that younger applicants received a slightly higher overall approval rate than older applicants.

### Equal Opportunity Difference

![Equal Opportunity Difference across age groups](./Graphs/Step_5B_Equal_Opportunity.png)

The baseline Equal Opportunity Difference of -0.0012 indicates a small difference in approval rates among applicants originally classified as good credit risks.

Both baseline metrics fell within their selected illustrative screening ranges. These results do not independently establish that the model is unbiased or legally compliant.

## Bias Mitigation & Constrained Optimization

To investigate whether approval-rate disparities could be further reduced, I evaluated different combinations of group-specific decision thresholds.

The optimization procedure:

1. Evaluated candidate thresholds from 1 to 100 for each age group.
2. Calculated simulated profit and approval rates for candidate threshold combinations.
3. Retained candidates generating at least 98% of baseline simulated profit.
4. Ranked eligible candidates by proximity of Disparate Impact to its ideal value of 1.0.
5. Used simulated profit as a secondary ranking criterion.

Several threshold combinations produced equivalent results. One representative combination was selected for further analysis.

| Age Group | Baseline Threshold | Selected Mitigation Threshold |
|---|---:|---:|
| Age > 25 | 42 | 30 |
| Age ≤ 25 | 42 | 29 |

### Group-Specific Creditworthiness Distributions

![Creditworthiness distributions and mitigation thresholds](./Graphs/Step_6C_Group_Histograms.png)

The visualizations compare creditworthiness distributions for applicants classified as good and bad credit risks, alongside the selected experimental decision thresholds.

The group-specific thresholds are evaluated as a methodological experiment rather than a recommendation for deployment in a real lending system.

## Post-Mitigation Analysis

| Metric | Before Mitigation | After Mitigation |
|---|---:|---:|
| Approval Rate: Age > 25 | 88.31% | 96.02% |
| Approval Rate: Age ≤ 25 | 89.80% | 95.92% |
| Disparate Impact | 1.0168 | 0.9989 |
| Equal Opportunity Difference | -0.0012 | -0.0095 |
| Simulated Profit | $2,205 | $2,185 |

### Fairness–Profit Trade-Off

- Overall approval rates became more closely aligned across age groups.
- Both demographic groups received additional favorable decisions.
- Simulated profit decreased by only 0.91%.
- Equal Opportunity Difference moved farther from zero despite improved approval-rate parity.

An additional observation is that a uniform threshold of 30 generated the same simulated profit and total approvals as the selected group-specific thresholds. Because lowering the younger group's threshold from 30 to 29 did not increase the total number of approvals, both approaches produced identical decisions on this training dataset.

Consequently, the observed fairness improvement does not demonstrate that age-specific decision thresholds were necessary.

This finding highlights the importance of evaluating simpler, demographic-independent alternatives before considering interventions that explicitly use demographic attributes.

## Responsible AI Considerations

This project examines several challenges relevant to responsible automated decision-making:

- Historical outcome labels may contain existing societal or institutional biases.
- Excluding demographic attributes from a scoring formula does not guarantee equitable outcomes.
- Financial predictors may indirectly correlate with demographic characteristics.
- Different fairness metrics can produce competing optimization objectives.
- Statistical parity does not independently establish ethical acceptability or legal compliance.
- An increase in approval rates does not necessarily indicate an improvement in predictive quality.
- Interventions that explicitly use demographic attributes require careful ethical and legal evaluation.

These considerations extend beyond financial services to healthcare analytics, clinical decision support, insurance, and other high-impact predictive systems.

## Technical Methodology

- Exploratory data analysis and data validation
- Categorical encoding and feature engineering
- Weighted rule-based scoring
- Reproducible training-testing partitioning
- Exhaustive threshold search
- Confusion-matrix outcome evaluation
- Simulated cost-benefit analysis
- Constrained optimization
- Demographic subgroup analysis
- Fairness metric implementation
- Comparative model evaluation
- Statistical data visualization

## Dataset & Reproducibility

**Data Source:** UCI Machine Learning Repository — Statlog German Credit Data.

[Original Dataset and Documentation](https://doi.org/10.24432/C5NC77)

To reproduce the analysis:

1. Download the original German Credit dataset.
2. Place `german.data` in the same directory as the Jupyter notebook.
3. Install the required Python libraries: Pandas, NumPy, and Matplotlib.
4. Open `Fairness_Bias_Analysis.ipynb` in Jupyter.
5. Execute the notebook sequentially to reproduce the scoring framework, threshold optimization, fairness metrics, and mitigation analysis.

The fairness metrics are calculated directly using Python rather than requiring the AI Fairness 360 software package.

## Limitations

- The German Credit dataset is historical and may not represent contemporary lending populations.
- The scoring formula uses illustrative, manually assigned weights rather than parameters learned from data.
- The simulated profit function does not incorporate actual loan amounts, repayment behavior, or operational costs.
- Threshold optimization and fairness evaluation were performed on the training dataset; out-of-sample performance has not been established.
- The analysis focuses on two age groups and two fairness metrics.
- The original credit-risk classifications may reflect historical biases.
- The selected screening ranges are analytical heuristics, not definitive tests of fairness or legal compliance.
- The model is an experimental analytical framework and is not intended for production lending decisions.

## Technical Skills Demonstrated

Python · Pandas · NumPy · Matplotlib · Jupyter · Feature Engineering · Rule-Based Predictive Modeling · Threshold Optimization · Confusion Matrix Analysis · Cost-Benefit Modeling · Constrained Optimization · Risk Analytics · Algorithmic Fairness · Responsible AI

## Project Files

| File | Purpose |
|---|---|
| [Jupyter Notebook](./Fairness_Bias_Analysis.ipynb) | Complete scoring, optimization, and fairness analysis workflow |
| [Technical Report](./Fairness_and_Bias_Mitigation_Credit_Scoring.pdf) | Methodology, quantitative findings, and interpretation |
| [Creditworthiness Histogram](./Graphs/Step_4A_Creditworthiness_Histogram.png) | Training-set score distribution |
| [Credit Score Distribution](./Graphs/creditworthiness_histogram.png) | Alternative visualization of the score distribution |
| [Threshold Optimization](./Graphs/Step_4C_Creditworthiness_Threshold.png) | Baseline profit-maximizing threshold |
| [Disparate Impact](./Graphs/Step_5B_Disparate_Impact.png) | Overall approval-rate parity evaluation |
| [Equal Opportunity Difference](./Graphs/Step_5B_Equal_Opportunity.png) | True-positive-rate parity evaluation |
| [Group-Specific Histograms](./Graphs/Step_6C_Group_Histograms.png) | Experimental mitigation threshold comparison |
| [Visualization Gallery](./Graphs/) | Complete project figures |
