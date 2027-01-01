# First events · Research record

How much does a missing transplant code change the reported risk of death before transplant?

## Knowledge map

- [Evidence](http://127.0.0.1:8772/events/references) — Mayo PBC cohort
- [Method](http://127.0.0.1:8772/events/knowledge) — Competing risks
- [Experiment](http://127.0.0.1:8772/events/poc) — Recode transplant weight as censored
- [Decision](http://127.0.0.1:8772/events/idea) — Which reports need coding review?
- [Test](http://127.0.0.1:8772/events/thesis) — Audit budget and missed discrepancies
- [Unresolved](http://127.0.0.1:8772/events/future) — Access to adjudicated external registries

## Idea

### The reporting decision

A registry team receives an extract in which some transplants appear as administrative censoring. For a report of death before transplant, transplantation removes the possibility of that first event. An analyst needs to know which time horizons warrant a coding review.

### What is already known

The distinction between cumulative incidence and a Kaplan–Meier complement is established [B2, B3]. SAVVY documented practical differences across trial analyses [B4, B5]. Missing or misclassified event types have their own literature [B6]. This pilot treats a lost transplant code as censoring at the recorded exit time.

### A candidate research gap

Can a simple combination of absolute discrepancy, remaining risk set and uncertainty prioritize which registry extracts deserve manual adjudication? The missing evidence is usefulness under a real audit budget, across sites with differing data quality. The display alone cannot establish novelty or utility.

### How to investigate

Start with the complete public cohort [B1]. Reduce the fraction of transplant event weight retained at each exit. Inspect the first supported year crossing a chosen margin, then tighten the risk-set floor. The trial subset is nested and is useful for sensitivity analysis only.

### Interpret responsibly

The target is a descriptive first-event probability in a historical cohort. Death after transplant is outside the endpoint. An apparent gap is neither a treatment effect nor evidence of real miscoding. Do not use this tool for personal prognosis, allocation or treatment decisions.

## Thesis proposal

### Proposed MSc · Auditing first-event reports

Test whether a sensitivity-based review queue reduces missed material reporting errors by at least 20% relative to a queue ranked by transplant frequency, at an equal 20% review budget. Define material as at least one percentage point at a preselected horizon. The thresholds are illustrative and need agreement from data stewards.

### Design without oracle leakage

Unit: site × reporting period. Obtain de-identified paired raw and adjudicated extracts with governance approval. Derive feasible error bounds from a separate training audit and observable exit codes. Hide true event labels from the queue. Lock one horizon before evaluation. Rank using the largest plausible gap above a risk-set floor. Compare with random review and prevalence ranking. The current complete-label perturbation is only a feasibility check.

### Primary analysis

Count adjudication-confirmed material errors left unreviewed per 100 eligible extracts. Estimate paired relative reduction with sites resampled as clusters. Require a lower one-sided 95% bound above 20% on held-out sites. Report absolute differences if the comparator misses zero. Include unsupported horizons in a separate mandatory-review queue and charge its costs. Assess how exclusions change total workload.

### Feasibility and robustness

In a planning simulation vary site size, baseline error prevalence, within-site correlation and preferential miscoding over time. Choose site count for 80% power at a meaningful alternative and check type I error under the boundary null. Without independent sites limit the MSc to method verification and simulation. Separate this from prospective deployment claims.

### Proposed PhD · Partial identification under incomplete event capture

Derive bounds for cumulative incidence when a time-dependent fraction of censored exits may be unlabelled competing events. Incorporate interval constraints from a validation sample. Study sharpness and simultaneous uncertainty over time with dependent censoring. Benchmark against missing-event methods [B6] and an adjudicated registry, then evaluate generalization to a second disease area.

### Deliverables

Months 1–2: estimand specification and literature matrix. Months 3–5: simulation engine and validated reference fixtures. Months 6–9: external audit if approved, sensitivity report and reproducible R package. A reviewer study needs its own ethics and privacy assessment.

## Methods and assumptions

### Cohort and time origin · [B1]

Registration starts follow-up. In survival::pbc, status 0 means censored, 1 transplant, 2 death. The 418 records comprise 312 randomized participants and 106 additional cases. The full historical data contain 161 deaths, 25 transplants and 232 censorings. One displayed year is 365 days. There are no treatment comparisons.

### Estimator · [B2, B3]

At exit day u, let Y be those at risk just before u, D deaths and T transplants. Begin S = 1, F = 0. Add S × D/Y to F using pre-exit survival. Then multiply S by 1 − (D + (1 − q)T)/Y. All exits leave the next risk set. Tied failures use a common denominator before same-day censoring.

### Stress model

At q = 0, F is the Aalen–Johansen death cumulative incidence. At q = 1, F equals one minus Kaplan–Meier with transplants censored. Intermediate q downweights transplant events uniformly, preserving exit dates. This deterministic sensitivity curve is neither an estimate of coding error nor a patient-level random deletion experiment.

### Mathematical check

Condition on the complete history and preserve all exit dates. Suppose each transplant code independently becomes censoring with probability q. Then each risk denominator stays fixed. The survival factors at different days depend on disjoint independent masks, so the expectation of their product equals the product of their expectations. The fractional curve is therefore the expected recoded curve under this mechanism. tools/masking.R verifies all eight patterns in a tied toy sample. Correlated omissions can break the identity.

### Audit rule

At each annual horizon calculate 100 × (scenario − reference). Mark sparse risk sets first, then flag gaps at or above the selected margin. First crossing scans supported years up to the chosen horizon. This is an exploratory review rule. Repeated scanning cannot support a pointwise significance claim.

### Uncertainty and assumptions

Two thousand paired participant bootstrap samples per cohort, seed 1701, supply pointwise percentile ranges for the reference and gap. Both estimates use the same resampled people. Exclude replicates lacking horizon support. Independent censoring for the reference is an assumption. Informative follow-up or nonuniform coding loss can change results.

### Reproduce

tools/pbc.R checks both endpoints against survival::survfit for two cohorts at ten horizons to tolerance 1e−10. Only annual summaries are bundled. The Python endpoint filters that grid and computes the margin, sparse flag and first crossing live. The main cohort and trial subset overlap.

## Future work

### 01 · Verify difficult cases

The tied-event fixture checks the masking identity. Add competing events only and a nearly empty risk set. Compare with a second statistical package. Check bootstrap coverage under known event processes before offering inferential labels.

### 02 · Replace uniform masking

Simulate time-varying and subgroup-dependent missing codes. Evaluate loss of whole exit dates separately. A disagreement between fractional and discrete masking is a limitation to report, not a reason to select the better-looking result.

### 03 · Find a legitimate audit partner

Obtain agreements for paired extracts and a separate reference adjudication. Specify access controls, small-cell suppression and retention. Do not upload identifiable files to this demonstration.

### 04 · Test usefulness

Blind reviewers to the adjudicated result, randomize report order and measure missed discrepancies and review time at fixed cost. Stop if sparse flags disproportionately suppress smaller sites. Publish an R validation kit and an auditable report schema.

## Evidence review · 2026-12-31

The bio-stats1 source folder was empty at intake. This is a provisional public-data pilot.

| IDs | Supports | Does not establish |
| --- | --- | --- |
| [B1](https://stat.ethz.ch/R-manual/R-devel/library/survival/html/pbc.html) | Registration, status and cohort membership | Contemporary outcomes, real miscoding or randomized treatment effects from pooled data |
| [B2](https://pmc.ncbi.nlm.nih.gov/articles/PMC4741409/), [B3](https://cran.r-project.org/web/packages/survivalVignettes/vignettes/tutorial.html) | Cumulative incidence and reference software | Independent censoring in this dataset |
| [B4](https://pmc.ncbi.nlm.nih.gov/articles/PMC8244188/), [B5](https://pubmed.ncbi.nlm.nih.gov/38822392/), [B6](https://pmc.ncbi.nlm.nih.gov/articles/PMC6205187/) | Applied estimator differences and missing event types | Efficacy of a review queue or the validity of a universal one-point threshold |

Earlier R survival 3.8-6 checks matched both endpoints to 1e−10. The tied example matched the fractional estimator at five weights to 1e−12. Checks cover 1,200 settings over 100 aggregate rows.

Re-run the search with a second reviewer. Log database-specific strings and screened citations, capture full text and code versions where permitted, trace references forward and backward, and compare with software used by actual operators. For 002, include registry validation, event adjudication, probabilistic bias analysis and censoring misclassification. Ask whether existing tools already answer the intended decision. Revise or retire a proposal if the gap is closed, data access is infeasible or no stakeholder would act differently. Lock thresholds and statistical analysis before acquiring confirmatory results.

Search phrases from the initial review included

- SAVVY competing risks adverse events
- misclassification competing risk event type sensitivity analysis
- survival pbc death transplant status
- competing risks multistate models survival vignette

This targeted review is preliminary. Repeat the literature search, document exclusions and confirm data rights before claiming novelty or preparing a submission.

## References

- **B1** · R survival · dataset documentation. [Mayo Clinic Primary Biliary Cholangitis Data](https://stat.ethz.ch/R-manual/R-devel/library/survival/html/pbc.html). Data · Description and format define cohort selection, exit time and status encoding. Computations used survival 3.8-6.
- **B2** · P. Austin, D. Lee & J. Fine · Circulation, 2016. [Introduction to the Analysis of Survival Data in the Presence of Competing Risks](https://pmc.ncbi.nlm.nih.gov/articles/PMC4741409/). Estimand · Explains why competing events matter for absolute probability.
- **B3** · R survivalVignettes · methods tutorial. [Competing Risks and Multistate Models](https://cran.r-project.org/web/packages/survivalVignettes/vignettes/tutorial.html). Implementation · Independent reference for state occupation probabilities and cumulative incidence.
- **B4** · R. Stegherr et al. · Trials, 2021. [SAVVY — estimation of adverse event risks](https://pmc.ncbi.nlm.nih.gov/articles/PMC8244188/). Empirical study · Compared estimators in 17 trials. Adverse events differ from this historical liver cohort.
- **B5** · K. Rufibach et al. · Trials, 2024. [SAVVY: summary of findings and assessment of existing guidelines](https://pubmed.ncbi.nlm.nih.gov/38822392/). Synthesis · Reporting implications and estimator choice. Does not validate this audit threshold.
- **B6** · Current Epidemiology Reports · 2018 · PMID 30386717. [Missingness in the Setting of Competing Risks: from missing values to missing potential outcomes](https://pmc.ncbi.nlm.nih.gov/articles/PMC6205187/). Review · Missing event type and misclassification approaches. The fractional path here is a stress test.
