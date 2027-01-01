# 002 · First events

Provisional pilot for bio-stats1 · 2026-12-31 · Assistant proposal

## Decision and evidence

A registry analyst wants to know whether a lost transplant code would materially change a report of death before transplant. The [historical Mayo cohort](https://stat.ethz.ch/R-manual/R-devel/library/survival/html/pbc.html) is a public demonstration. [Competing-risk theory](https://pmc.ncbi.nlm.nih.gov/articles/PMC4741409/) and [SAVVY](https://pmc.ncbi.nlm.nih.gov/articles/PMC8244188/) are established prior work. Use Aalen–Johansen as a reference and progressively treat transplant event weight as censoring. Preserve all exit times. The objective is a data-quality decision. There is no evidence of actual miscoding or of a treatment effect.

## Pilot result

In the 418-person cohort at 2,920 days, 80 remained at risk immediately before the horizon. Censoring all transplant events yields 43.11% versus the reference 41.52%. The discrepancy is 1.59 percentage points (paired pointwise bootstrap range 0.91–2.41). With a 1-point margin and floor of 50 the first supported alert occurs at year seven. At year ten only 35 remain, so the default rule marks the horizon sparse. The trial subset is nested. It cannot establish replication.

## Research path

The proposed MSc study would compare missed confirmed discrepancies at the same review budget against a prevalence ranking. The PhD extension would bound incidence under uncertain time-varying event capture. The demonstration knows the true labels, while a deployed queue cannot use them. Next secure independent adjudicated data, define permissible observable information, and test a blinded queue. No clinical, treatment or allocation decisions are authorized.

## Developer handoff

[Experiment](http://127.0.0.1:8772/events/poc) · [Thesis](http://127.0.0.1:8772/events/thesis) · [References](http://127.0.0.1:8772/events/references) · [Map](http://127.0.0.1:8772/map)

Read the [research record](RESEARCH.md) for hypotheses, analysis limits, references and next tests. This exploratory pilot has no confirmed publication or deployment approval.

## Decision log

- 2026-12-31 · Provisional public-data study selected while the topic folder was empty. Revisit the choice when source material arrives.
- 2026-12-31 · The owner requested independent project repositories grouped by topic. Preserved this study’s original ID, evidence and limitations. The project now runs on loopback port 8772.
- 2026-12-31 · Added the Codex `setup` prompt and a guided Docker experiment. The helper checks local prerequisites, runs the analysis tests and compares 3 scenarios against the bundled pilot. The research assumptions and next study remain unchanged.
