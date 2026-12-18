# AI-Assisted Hiring: Algorithmic Bias Assessment & Mitigation

**Responsible AI | Statistical Analysis | LLM Evaluation | Algorithm Design**

[View Full Technical Report (PDF)](AI_Assisted_Screening_Mitigation.pdf)

## Overview

This project examines gender bias in LLM-assisted employment systems through a critical assessment of published empirical research. It evaluates disparities in resume generation, applicant screening, and wage recommendations, with particular attention to the limitations of aggregate fairness metrics.

Based on this analysis, I developed a proposed bias mitigation framework for organizations using proprietary AI systems without direct access to underlying model architectures or training data.

## Research and Analytical Methods

- Interpretation of regression results, effect sizes, confidence intervals, and statistical significance.
- Evaluation of experimental design, sampling methodology, and controlled variables.
- Assessment of generation bias, evaluation bias, and protected attribute proxies.
- Analysis of demographic parity and Statistical Parity Difference (SPD).
- Examination of occupation-specific disparities and the limitations of aggregate statistics.
- Development of algorithmic pseudocode and quantitative validation criteria.

```mermaid
flowchart TD
    A[Applicant Resumes and Job Requirements] --> B[Input Standardization]
    B --> C[Structured LLM Evaluation]
    C --> D[Subgroup Fairness Audit]
    D --> E{Disparity within tolerance?}
    E -->|No| F[Human Review and Refinement]
    F --> B
    E -->|Yes| G[Independent Sample Validation]
```

## Key Findings from Published Research

The underlying study evaluated 35,280 generated resumes across 98 occupations and six large language models.

| Metric | Reported Result |
|---|---:|
| Gender classification accuracy after removal of explicit gender markers | 81% |
| Overall gender wage recommendation gap | -1.6% |
| Screening SPD in occupations with under 10% female representation | -0.048 |
| Screening SPD in occupations with over 70% female representation | +0.118 |

These findings illustrate how aggregate metrics can conceal substantial subgroup disparities and how removing explicit protected attributes may not eliminate implicit bias.

## Proposed Bias Mitigation Framework

I designed a three-stage framework to address bias at the employer level:

1. **Input Standardization:** Extract job-relevant qualifications while minimizing gender-related identifiers and proxies.
2. **Structured Evaluation:** Apply standardized scoring rubrics, evaluation criteria, and selection thresholds.
3. **Fairness Auditing:** Compare baseline and mitigated outcomes using occupation-specific fairness metrics, incorporating human oversight and iterative refinement.

The framework defines data inputs, outputs, algorithmic pseudocode, measurable success criteria, and an independent validation strategy.

## Limitations

Demographic parity does not necessarily establish individual fairness or predictive accuracy. Residual proxies, information loss during standardization, and subgroup representation remain important considerations.

The proposed framework is conceptual and has not been experimentally implemented or validated.

## Deliverables

- [Technical Research Report and Algorithmic Pseudocode (PDF)](AI_Assisted_Screening_Mitigation.pdf)

## Reference

Elass, K., Gauthier, G., Nozza, D., & Profeta, P. (2026). Automating inequality? Gender bias in AI-mediated labor markets. *Proceedings of the National Academy of Sciences*, 123(47).

[Research Article](https://doi.org/10.1073/pnas.2534118123) | [Replication Data](https://doi.org/10.5281/zenodo.22817427)

---

Graduate coursework | AI, Ethics, and Society | Georgia Institute of Technology