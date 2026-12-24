# YouTube Recommendation Audit: Personalization, Relevance & Privacy

**Python | JavaScript | Recommendation Systems | Data Profiling | Behavioral Analytics | Responsible AI**

[Read Technical Report (PDF)](./YouTube_Data_Profiling_Analysis_Report.pdf)  
[Video Data Collection Script](./YouTube_Video_Title_Scraper.js)  
[Data Integration & Deduplication Script](./youtube_analysis.py)  
[Dataset Annotation Preparation Script](./prepare_dataset.py)

## Project Overview

How accurately do personalized recommendation systems reflect a user's stated interests, and what privacy implications can arise from behavioral profiling?

I conducted a single-account observational audit of personalized YouTube Home recommendations. I developed a browser-based JavaScript collection workflow and a Python data-processing pipeline, then manually classified 400 unique recommendations across 10 content categories and three levels of personal relevance.

The project evaluates recommendation relevance, variation across content categories, and the appearance of topics that may raise privacy or sensitive-profiling concerns. It illustrates how an external observer can assess recommendation outputs without access to a platform's internal models.

## Key Findings

| Metric | Result |
|---|---:|
| Raw recommendation records collected | 2,410 |
| Unique recommendations retained for analysis | 400 |
| Content categories | 10 |
| High-relevance recommendations | 113 (28.25%) |
| Medium-relevance recommendations | 144 (36.00%) |
| Low-relevance recommendations | 143 (35.75%) |
| Recommendations assigned a potentially sensitive or regulated-domain topic | 43 (10.75%) |

- Only 28.25% of the analyzed recommendations strongly matched the account user's self-reported interests.
- Recommendation relevance varied substantially by category: the highest observed high-relevance share was 96.7% (n = 30), while one category had no high-relevance recommendations (n = 9).
- The category with the greatest low-relevance share contained 86.7% low-relevance recommendations (n = 15).
- Recommendations sometimes referenced topics classified under a study-specific sensitive-domain rubric, motivating further consideration of privacy and profiling risks.

### Recommendation Relevance by Content Category

![Within-category distribution of high, medium and low recommendation relevance](./youtube_recommendation_relevance.png)

The visualization uses within-category percentages rather than raw counts to compare categories of different sizes. Sample sizes are shown alongside each bar to support interpretation.

*Percentages are rounded to the nearest whole number and may not sum to 100%.*

## Data Collection & Processing

| Stage | Method |
|---|---|
| Data acquisition | Browser-based JavaScript extraction of rendered video links, titles, channel names, and video IDs |
| Batch export | Local CSV files with collection-order ranks |
| Data integration | Consolidation of multiple CSV batches using Pandas |
| Data validation | Combined dataset schema checks and unique video ID counts |
| Deduplication | Retention of the first occurrence of each video ID in batch processing order |
| Dataset construction | Selection of up to 400 unique recommendations following deduplication |
| Data annotation | Preparation of fields for manual classification |
| Evaluation | Category-level frequency tables and normalized relevance shares |
| Visualization | Sankey diagram and 100% stacked bar chart |

Data collection was conducted during a single collection period while signed into an account, with watch history enabled and search history and personalized advertising disabled. Videos were not clicked during collection. These settings describe the study context; the study does not isolate their causal effects.

## Evaluation Methodology

Each recommendation was manually assigned one content category and one relevance level:

| Relevance Level | Definition |
|---|---|
| High | Strong match to the user's self-reported interests |
| Medium | Partial or occasional match |
| Low | Poor match |

For each content category, I calculated:

- **High-relevance share:** Number of high-relevance recommendations divided by the total number of recommendations in the category.
- **Low-relevance share:** Number of low-relevance recommendations divided by the total number of recommendations in the category.

These measures characterize perceived recommendation quality. They are not predictive model accuracy, click-through rates, or measures of algorithmic fairness.

## Responsible AI & Privacy Considerations

Recommendations were also classified using a study-specific rubric for topics potentially associated with sensitive or regulated domains. Of the 400 analyzed records, 43 received such a designation and 357 did not.

This topic-level review highlights questions relevant to recommender-system transparency, data minimization, user autonomy, and the responsible use of behavioral information.

A recommendation about a sensitive topic does not establish that the platform inferred a protected characteristic, targeted the user on that basis, or violated a legal requirement.

### Data Privacy

The original account-derived recommendation dataset, raw CSV exports, and manually annotated item-level records are intentionally excluded from this repository.

The public project documents the collection and preprocessing methodology and presents aggregate analytical findings without distributing the underlying personal dataset.

## Reproducibility

The original account-specific results cannot be independently reproduced from the public files alone because the source records are withheld for privacy. The processing workflow can be adapted to another appropriately obtained set of recommendation exports or synthetic test data.

The expected input CSV fields are:

| Field | Description |
|---|---|
| `rank` | Collection-order position within a batch |
| `video_id` | Unique video identifier |
| `title` | Video title |
| `channel` | Channel name |
| `url` | Video URL |

To reproduce the preprocessing workflow using authorized or synthetic data:

1. Install Python and Pandas: `python -m pip install pandas`.
2. Create a local `data/` directory and place CSV batches in it using the naming pattern `youtube_batch_*.csv`.
3. Run `python youtube_analysis.py` from the project directory to consolidate batches, remove duplicate video IDs, and retain up to 400 unique recommendations.
4. Run `python prepare_dataset.py` to create the manual annotation template.
5. Populate the `category`, `relevance`, and `reg_domain` fields as appropriate.
6. Calculate category-level counts and relevance distributions using the methodology documented in the technical report.

**Note:** Running `prepare_dataset.py` again overwrites the coded CSV. Preserve a copy of any completed annotations before rerunning it.

The included Python scripts automate data integration and dataset preparation. Manual annotation, descriptive statistical analysis, and visualization results are documented in the technical report.

## Limitations

- The analysis represents one account and one collection period, not the broader YouTube user population.
- Relevance labels reflect subjective assessments by one individual rather than observed clicks or independent annotators.
- The first 400 unique recommendations are not a random sample. Collection order and the platform's changing recommendations may introduce selection effects.
- Collection-order ranks represent the order in which videos were discovered by the collection script, rather than independently verified recommendation rankings.
- Browser-based data extraction depends on the platform's rendered page structure and may omit or incorrectly parse some content.
- Small category sample sizes limit comparisons.
- The external audit cannot establish which signals the platform used, how they were weighted, or whether sensitive characteristics were inferred.
- No recommendation model was trained, benchmarked, or modified as part of this project.

## Technical Skills Demonstrated

JavaScript · DOM-Based Data Extraction · CSV Data Pipelines · Python · Pandas · Data Validation · Deduplication · Exploratory Data Analysis · Categorical Annotation · Descriptive Statistics · Data Visualization · Recommender System Evaluation · Responsible AI · Data Privacy

## Project Files

| File | Purpose |
|---|---|
| [Technical Report (PDF)](./YouTube_Data_Profiling_Analysis_Report.pdf) | Methodology, statistical analysis, visualizations, and interpretation |
| [Video Data Collection Script](./YouTube_Video_Title_Scraper.js) | Browser-based data extraction and local CSV export |
| [Data Integration & Deduplication Script](./youtube_analysis.py) | Batch consolidation, data validation, deduplication, and dataset construction |
| [Dataset Annotation Preparation Script](./prepare_dataset.py) | Creation of fields for manual categorical annotation |
| [Relevance Visualization](./youtube_recommendation_relevance.png) | Normalized comparison of recommendation relevance across content categories |
