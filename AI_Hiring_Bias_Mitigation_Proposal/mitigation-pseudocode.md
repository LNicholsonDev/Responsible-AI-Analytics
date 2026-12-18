# Proposed Bias Mitigation Algorithm for AI-Assisted Hiring

**Project:** AI-Assisted Hiring: Algorithmic Bias Assessment \& Mitigation  
**Author:** Leah Nicholson  
**Status:** Conceptual algorithm



## Objective

To reduce gender-related disparities in ML-assisted applicant screening through standardized applicant representation, LLM evaluation, and occupation-specific fairness auditing.  

This framework is designed for employers using proprietary screening systems without access to the underlying model or training data.  

Gender data is reserved for aggregate fairness auditing and is not provided to the screening model. Human review is required where subgroup evidence is insufficient or disparities persist.



## Algorithm



INPUT
    Applicant resumes
    Job descriptions
    Evaluation rubrics and scoring weights
    Applicant gender data (audit only)
    Occupational gender composition
    Baseline screening outcomes
    Selection thresholds
    Minimum subgroup sample size
    Acceptable absolute SPD tolerance

STAGE 1 — STANDARDIZE APPLICANT DATA

FOR each applicant:
    Extract job-relevant qualifications
    Remove explicit gender identifiers
    Standardize language and formatting
    Validate that the profile preserves relevant qualifications

STAGE 2 — EVALUATE AND SCREEN

FOR each job opening:
    Construct a structured prompt using the evaluation rubric

    FOR each applicant to the job:
        Evaluate the standardized profile using the LLM
        Validate evaluation scores against the rubric
        Calculate the weighted employability score

    Rank applicants by employability score
    Apply a consistent selection threshold
    Record screening recommendations for human review

STAGE 3 — AUDIT FAIRNESS

FOR each occupational subgroup:
    Compare baseline and mitigated outcomes for comparable cohorts

    IF either approach has insufficient observations for either gender group:
        Flag the subgroup for human review
        Mark its fairness estimate as insufficiently supported
        CONTINUE to the next subgroup

    FOR each approach IN \[baseline, mitigated]:
        FOR each gender group IN \[female, male]:
            Rate\[approach, gender] =
                Number selected in group / Number of applicants in group

        SPD\[approach] = Rate\[approach, female] - Rate\[approach, male]

    Fairness Improvement = ABS(SPD\[baseline]) - ABS(SPD\[mitigated])
    Record selection rates, SPD values, and fairness improvement

    IF ABS(SPD\[mitigated]) > acceptable tolerance:
        Flag the subgroup for human review
        Review input standardization and evaluation criteria
        Refine the methods and rerun the evaluation and audit

Validate the refined framework on an independent applicant sample
Assess information preservation and evaluation quality alongside fairness

OUTPUT
    Standardized qualification profiles
    Revised employability scores and applicant rankings
    Screening recommendations for human review
    Baseline and mitigated subgroup selection rates
    Baseline and mitigated SPD values
    Change in absolute SPD
    Subgroups flagged for further review





## Fairness Metric



For each occupational subgroup, Statistical Parity Difference (SPD) is defined as:



$$SPD = P(\\text{selected} \\mid \\text{female}) - P(\\text{selected} \\mid \\text{male})$$



The proposed measure of fairness improvement is:



$$\\Delta SPD = |SPD\_{baseline}| - |SPD\_{mitigated}|$$





|Result|Interpretation|
|-|-|
|Positive improvement|Absolute selection-rate disparity decreased|
|Zero improvement|Absolute selection-rate disparity remained unchanged|
|Negative improvement|Absolute selection-rate disparity increased|



A smaller absolute SPD is not sufficient to establish individual fairness, evaluation accuracy, or overall suitability for deployment. The binary comparison reflects the scope of the referenced study, not the full range of gender identities.



## Related Deliverable

[Full Technical Report (PDF)](AI_Assisted_Screening_Mitigation.pdf)

Adapted from Figure 4 of the technical report.

