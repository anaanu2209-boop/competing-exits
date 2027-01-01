# First events · A guided experiment

**Two registry teams receive exactly the same follow-up dates. One estimates 41.52% and the other 43.11%. How could a single coding convention change a report without a single extra death?**

Imagine following people until the first of two events. A transplant ends the opportunity to observe a death **before** transplant. A lost contact means we stopped observing. Treat those exits alike and the answer to the original question can change. This tool asks when a registry analyst should review the coding.

## Get it running

For [guided agent setup](#agent-instructions), open the repository locally and send **`setup`** in chat. You can also use the terminal instructions below.

1. Install [Docker Desktop](https://docs.docker.com/get-docker/) for macOS, Windows or Linux if needed. Open it and wait for the engine to start. A local Linux Docker Engine with the [Compose plugin](https://docs.docker.com/compose/install/) also works. Use Linux containers. Check `docker info` and `docker compose version`. In an agent session, reply **Docker is ready** when prompted.
2. In a terminal at the root of this clone, run `python3 tools/setup.py` with Python 3.9 or newer. On Windows use `py -3 tools/setup.py`. The helper uses the standard library. The first Docker build needs network access to fetch the base image and packages. The study data are already here.
3. Open [the working experiment](http://127.0.0.1:8772/events/poc) on the machine running Docker. The helper prints the active links. It checks the service, eight routes, browser assets, in-container unit tests and 3 numerical or categorical examples. The checks verify reproducibility of this snapshot. They cannot validate the scientific hypothesis.

**Docker-only route.** If host Python is unavailable, check that Docker uses a local context and port 8772 is free. Run these commands from this repository. The [Compose startup command](https://docs.docker.com/reference/cli/docker/compose/up/) waits for the health check.

```sh
docker compose up --build -d --wait
docker compose exec -T app python -m unittest -v
```

Confirm [health](http://127.0.0.1:8772/health) returns `{"ok":true}`, inspect the [default JSON](http://127.0.0.1:8772/api/events) and run the comparisons below in your browser. Use `docker compose down` in this folder to stop this default instance.

## Your first experiment

Each heading opens a reproducible configuration. Predict the change before following the next link. Values below describe the bundled pilot. If your results differ, record the commit and settings before drawing a conclusion.

### 1. [Year eight, coding sensitivity](http://127.0.0.1:8772/events/poc)

Use **All · 418**, **8 yr**, 100% transplants censored, a one-point margin and risk-set floor 50. Read the two risks before looking at the flag. The difference is 1.59 percentage points, and the first supported crossing occurs in year seven.

### 2. [Keep the transplant codes](http://127.0.0.1:8772/events/poc?masked=0)

Change **Transplants censored** to **0%**. The gap becomes exactly zero. This is an internal control. The scenario is now the same estimator as the reference. Switch the view from **Risk gap** to **Cumulative incidence** to see the curves coincide.

### 3. [Year ten, limited follow-up](http://127.0.0.1:8772/events/poc?year=10)

Reset and choose **10 yr**. The gap grows to 3.09 percentage points, yet the dashboard says **Sparse**. Only 35 remain at risk immediately before the horizon, below the chosen floor of 50. A large estimate can accompany weak support.

### Make the comparison reproducible

Use **View** to change the chart and the slider to inspect one position at a time. **Download results** saves JSON with parameters. **Export rows · CSV** saves the tabular observations for that run. Save the two results separately. Copy the experiment URL to preserve the analysis settings, then choose **Reset**. Local links work on a machine running this project at the specified port.

## Under the hood

### Identify the event and the denominator

The historical PBC data include 418 people, of whom 312 participated in the randomized trial. The trial subgroup is nested. It is not an independent replication. Follow-up starts at registration. One displayed year is 365 days. The question is cumulative incidence of death before transplant.

At an exit time, let Y be the number at risk, D deaths and T transplants. Add S × D/Y to the cumulative probability using survival S just before that time. Multiply S by 1 − (D + (1 − q)T)/Y. Everyone who leaves is removed from subsequent risk sets. The parameter q controls how much transplant event weight is reassigned to censoring. At zero this is the Aalen–Johansen estimate. At one it equals one minus Kaplan–Meier with transplants censored. The latter answers a different question.

### Read the uncertainty on the difference

At eight years 80 people remain at risk. The pointwise 95% range for the paired difference is approximately 0.91–2.41 percentage points over 2,000 bootstrap draws. Both estimates use the same resampled people. A range that crosses the one-point margin merits caution even when the point estimate triggers review. The first crossing is descriptive, with no simultaneous guarantee over ten horizons.

Masking is a hypothetical sensitivity analysis. It cannot show that any transplant was miscoded. The thresholds are illustrative audit settings. This is a registry methods exercise and supplies no individual prognosis or treatment advice.

### Follow a setting through the code

The controls in [public/app.js](public/app.js) call [server.py](server.py) with a limited set of parameters. [lab.py](lab.py) validates the choices, computes the response and returns data for the dashboard. `tools/pbc.R` builds the aggregate table offline and checks the endpoints against `survival`. `tools/masking.R` enumerates eight recodings of a small tied example. Python’s `events` in `lab.py` selects the cohort and masking weight in `data/pbc.csv`, then applies the margin and floor. Changing the floor changes the review rule without resampling people.

Read the [data notes](data/README.md), [analysis tests](test_project.py) and [replication instructions](README.md#reproduce-the-analysis) before changing the study. For a small first contribution, make a test that predicts one of the comparisons above before adding a new scenario. Keep the shipped data intact and rerun the tests. Use a separate copy for any offline regeneration.

## What would change the conclusion?

An MSc experiment could give a blinded reviewer a fixed budget of 20% of site-period reports. Compare missed adjudicated errors with a ranking based on transplant prevalence. A reduction below the proposed 20% would miss the target. Keep adjudicated labels hidden until scoring and validate on new sites. A PhD could bound what remains identifiable when capture errors vary over time.

## Read the evidence

- **B1** · R survival · dataset documentation. [Mayo Clinic Primary Biliary Cholangitis Data](https://stat.ethz.ch/R-manual/R-devel/library/survival/html/pbc.html). Data · Description and format define cohort selection, exit time and status encoding. Computations used survival 3.8-6.
- **B2** · P. Austin, D. Lee & J. Fine · Circulation, 2016. [Introduction to the Analysis of Survival Data in the Presence of Competing Risks](https://pmc.ncbi.nlm.nih.gov/articles/PMC4741409/). Estimand · Explains why competing events matter for absolute probability.
- **B4** · R. Stegherr et al. · Trials, 2021. [SAVVY — estimation of adverse event risks](https://pmc.ncbi.nlm.nih.gov/articles/PMC8244188/). Empirical study · Compared estimators in 17 trials. Adverse events differ from this historical liver cohort.

The [full research record](RESEARCH.md) covers the evidence review, assumptions, proposed thesis and references. [HANDOFF.md](HANDOFF.md) records decisions and open questions. From the running application use [Idea](http://127.0.0.1:8772/events/idea), [Working POC](http://127.0.0.1:8772/events/poc), [Thesis proposal](http://127.0.0.1:8772/events/thesis), [References](http://127.0.0.1:8772/events/references), [Knowledge](http://127.0.0.1:8772/events/knowledge), [Future work](http://127.0.0.1:8772/events/future) and the [Knowledge map](http://127.0.0.1:8772/map). Use **Print / save PDF** on a reading page to take a section offline.

## Return tomorrow or troubleshoot

| Goal | Command |
| --- | --- |
| Check prerequisites | `python3 tools/setup.py --check` |
| Start or rebuild | `python3 tools/setup.py` |
| Test a running instance | `python3 tools/setup.py --verify` |
| Stop this instance | `python3 tools/setup.py --stop` |
| Test the guide without Docker | `python3 -m unittest tools.test_setup -v` |

If a different checkout or program owns the default port, leave it running. Use `python3 tools/setup.py --port 18772` and open [this alternate link](http://127.0.0.1:18772/events/poc). Substitute 18772 for 8772 in the other URLs and include `--port 18772` on subsequent commands, including `--stop`. This gives the second checkout its own Compose project.

If Docker is unreachable, check `docker context show` and `docker info` in your terminal. A sandbox denial can require local tool approval even with Docker running. A permissions issue on a managed computer may require its administrator. Keep credentials private. For a default-port startup failure inspect `docker compose ps` and `docker compose logs --tail 60 app`. For an alternate port use the same project name with the suffix, for example `docker compose -p anushka-002-first-events-p18772 logs --tail 60 app`. Verify network access if the image build cannot pull packages. Avoid deleting unrelated images or containers.

## Agent instructions

Open the folder containing `compose.yaml` as a local project. Send **`setup`** as your entire chat message. Each entry below points to the same [shared instructions](AGENTS.md). This guide supplies the project-specific commands, example results and research interpretation.

| Client | Project file | How it reaches the guide |
| --- | --- | --- |
| Codex | [AGENTS.md](AGENTS.md) | Reads the project instructions directly |
| [Claude Code](https://code.claude.com/docs/en/memory) | [CLAUDE.md](CLAUDE.md) | Imports the shared instructions with `@AGENTS.md` |
| [Gemini CLI](https://geminicli.com/docs/cli/gemini-md/) | [GEMINI.md](GEMINI.md) | Imports the shared instructions with `@./AGENTS.md` |
| [Cursor](https://cursor.com/docs/context/rules) | [setup.mdc](.cursor/rules/setup.mdc) | An always-applied project rule recognises the chat request |
| [GitHub Copilot](https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions) | [copilot-instructions.md](.github/copilot-instructions.md) | Repository instructions direct an agent to this guide |

For optional [model and effort routing](README.md#choose-a-model-and-effort-for-each-task), send `router on` before your next task and `router off` when finished. Keep the hidden `.agents`, `.codex`, `.cursor` and `.github` directories when moving the project.

Start a fresh session after updating. If automatic instructions are disabled or the shortcut is missed, paste this request.

> Read AGENTS.md and follow SETUP.md for this project. Explain the research, check Docker, start and test the app, then give me the local URL and walk me through the examples.

If asked to install or start Docker, do so on the computer that will run the app and reply **Docker is ready** in the same chat. A remote session's loopback address belongs to that remote environment. For a local launch without agent access, follow the [manual quick start](README.md#manual-quick-start).
