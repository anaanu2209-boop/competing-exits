# First events

**Two registry teams receive exactly the same follow-up dates. One estimates 41.52% and the other 43.11%. How could a single coding convention change a report without a single extra death?**

Imagine following people until the first of two events. A transplant ends the opportunity to observe a death **before** transplant. A lost contact means we stopped observing. Treat those exits alike and the answer to the original question can change. This tool asks when a registry analyst should review the coding.

**Try this first.** Start with the year-eight report and compare the same people under two ways of recording transplants.

**002 · bio-stats1 · Provisional pilot**

Competing risks · Mayo PBC cohort · 418 participants

## Start with Codex

1. [Clone or extract this project](#get-the-files). In Codex, open the folder containing [AGENTS.md](AGENTS.md) and `compose.yaml`, then start a new session.
2. In the Codex chat box, send **`setup`** as your entire message.
3. If prompted, [install Docker](#install-docker) or start it, then reply **Docker is ready** in the same session.

Codex explains the research, starts and tests the app, then gives you a local link and walks you through how transplant coding changes the estimated risk. [Preview the walkthrough](SETUP.md).

### Choose a model and effort for each task

Send **`router on`** in the project chat. Then try **Explain this study in two sentences** followed by **Audit the statistical assumptions and design a stronger validation study**. For each new task, the assistant explains its choice of model and reasoning effort before it works. It can suggest different settings for difficult stages. Send **`router off`** to stop. For just one task try **Use $ai-task-orchestrator to review the study limitations.**

The [skill](.agents/skills/ai-task-orchestrator/SKILL.md) uses the [original decision rules](.agents/skills/ai-task-orchestrator/references/master-skill.md) and includes a [model router](.codex/agents/model-router.toml) among 12 specialist profiles. The catalogue is a snapshot. Your account and client determine which options you can use. If the client cannot change the current chat, the choice is advisory. In Codex CLI, `/model` lets you select a supported pair yourself. If a client misses the shortcut, ask it to read the skill and its linked protocol for this chat.

To **apply the choice to a fresh task**, use the optional [Python launcher](tools/route.py) in a Git checkout with a signed-in Codex CLI. From the project folder, run any one of these commands. On Windows replace `python3` with `py -3`.

```sh
python3 tools/route.py --list
python3 tools/route.py "Evaluate this study's main assumption"
python3 tools/route.py --run "Explain the main finding in README.md in two sentences"
```

- `--list` shows the model and effort pairs shared by the project and the local CLI.
- A request alone sends the text to Codex for one recommendation. It leaves the task unexecuted.
- `--run` makes a fresh selection, then starts one noninteractive `codex exec` with that model and effort. Check the run header for the settings used. The new task starts in this repository without your chat history. It can use tools within the CLI's permissions. Use interactive chat for work needing approvals.

The launcher uses your own Codex allowance. Keep secrets and private records out of prompts. It leaves global preferences unchanged. If your CLI lacks `codex debug models` or `codex exec --effort`, use the in-chat skill. The manual guide and the app work without any of these tools.

## Other coding agents

For **Claude Code**, **Gemini CLI**, **Cursor** or **GitHub Copilot**, open the same project folder in a local session with repository instructions enabled. In an editor, choose agent mode with terminal access. Send **`setup`** on its own. If prompted, start Docker and reply **Docker is ready**.

If the agent misses the shortcut, paste this message instead.

> Read AGENTS.md and follow SETUP.md for this project. Explain the research, check Docker, start and test the app, then give me the local URL and walk me through the examples.

Automatic loading depends on the client and its settings. A remote or chat-only session can explain the steps. To run the app on your computer, use a local agent or the [manual quick start](#manual-quick-start). [See the instruction files](SETUP.md#agent-instructions).

## Manual quick start

Use a browser and a terminal to run every guided experiment. No AI account, Codex, editor or programming experience is required. This project includes the code, research notes and data needed for the examples. You can explore it without downloading the original research data or fitting models.

| What you have | Where to begin |
| --- | --- |
| A downloaded ZIP and no developer tools | [Get the files](#get-the-files), then [install Docker](#install-docker) |
| Docker already running | [Start the app](#start-the-app) from the folder containing `compose.yaml` |
| Python 3.12 but no Docker or no network | [Run with Python alone](#run-with-python-alone) |
| The app already open | [Follow the experiment](#follow-the-experiment) |
| Only the files and a browser | Double-click `START-HERE.html` in the extracted folder to read this manual offline |
| A previous attempt that failed | [Troubleshooting](#troubleshooting) |

**Already set up?** From this project's folder, use the following two commands. If you have another copy running, [choose a separate port](#use-another-port) first.

```sh
docker compose up --build -d --wait
docker compose exec -T app python -m unittest -v
```

Open **[the experiment](http://127.0.0.1:8772/events/poc)** on this computer. The year-eight estimates are 41.52% and 43.11%. The gap is 1.59 percentage points. [Stop and restart](#stop-and-restart) when finished.

## Get the files

Choose **one** way to obtain the project. If you already have the folder, go straight to the folder check.

1. **Someone sent you a ZIP.** Save it in a folder you can write to. On Windows right-click and select **Extract All**. On macOS double-click the ZIP in Finder. On Linux use your archive manager’s **Extract** action. Open the extracted folder. Keep the files together, including hidden files. You can skip Git and GitHub entirely. If the ZIP came from a colleague, use only a copy from a trusted sender.
2. **Download from GitHub.** Open [competing-exits](https://github.com/anaanu2209-boop/competing-exits) and choose **Code → Download ZIP**. Extract the entire archive. GitHub may add `-main` to the folder name.
3. **You use Git.** Run this command from the directory where you want to keep the project.

```sh
git clone https://github.com/anaanu2209-boop/competing-exits.git
```

### Find the right folder

The project root contains **`README.md`, `compose.yaml`, `Dockerfile`, `server.py`, `lab.py`, `public/` and `tools/`** together. If you only see another folder, open it. If you see several studies, enter this study’s own folder. Running commands from a parent directory is a common cause of setup errors.

- **Windows** — open that folder in File Explorer, right-click empty space and choose **Open in Terminal**. Use PowerShell. You can also type `powershell` in Explorer’s address bar and press Enter.
- **macOS** — open Terminal, type `cd ` with a space, drag the extracted folder into the window and press Return.
- **Linux** — right-click inside the extracted folder and select **Open in Terminal**, or open a terminal and change directory to that folder.

To check your location on macOS or Linux, run

```sh
pwd
ls -a
```

In Windows PowerShell, run

```powershell
Get-Location
Get-ChildItem -Force
```

Look for the files above. If you need to change directories manually, use `cd "/actual/path/to/the/folder"` on macOS or Linux or `Set-Location -LiteralPath "C:\actual\path\to\the\folder"` in PowerShell. Replace the example path with yours and keep the quotes around spaces.

## Install Docker

Docker runs the project in a local Linux container with Python and its server dependencies. Compose reads the project’s configuration, builds that container and connects it to your browser. The first build needs internet access for the base image and packages. The study runs locally afterwards. External papers and optional data refreshes need network access. **There is no separate Python, Node, R or database installation for the Docker walkthrough.**

Choose the row for your computer. Use the linked installer’s current system requirements and restart the computer if the installer requests it.

| Computer | Installation and first start |
| --- | --- |
| [macOS](https://docs.docker.com/desktop/setup/install/mac-install/) | In **About This Mac**, check the chip. Download Docker Desktop for Apple silicon or Intel as appropriate. Open the disk image, drag Docker into Applications, launch Docker and complete the first-run prompts. |
| [Windows](https://docs.docker.com/desktop/setup/install/windows-install/) | Download the installer for your system, run it and follow the prompts. If using the WSL 2 backend, complete any Windows or WSL prerequisites in the linked guide. Start Docker Desktop from the Start menu. Use Linux containers. |
| [Linux Desktop](https://docs.docker.com/desktop/setup/install/linux/) | Follow the instructions for your distribution, install its package and launch Docker Desktop from the applications menu. |
| [Linux Engine](https://docs.docker.com/engine/install/) | If you use the system engine instead, follow your distribution’s instructions for Docker Engine and the [Compose plugin](https://docs.docker.com/compose/install/linux/). Start the local service if necessary. On systemd installations the administration command is `sudo systemctl start docker`. |

Wait until the local engine is running. Reopen the terminal in the project directory after installation. Enter **one line at a time**. Do not copy the surrounding Markdown or any output.

```sh
docker --version
docker compose version
docker context show
docker info --format "{{.OSType}}"
docker compose config --services
```

The first two commands should print versions. The context should point to your local Docker installation. The last two commands should print `linux` and `app` respectively. A version alone does not prove the engine is running. If a command fails, [fix it here](#troubleshooting) before continuing.

## Start the app

Use the following steps if you did not already use the quick start. Keep the same project folder open for later commands.

1. Check the [configured service](compose.yaml) with `docker compose config`. Look for the project name `anushka-002-first-events`, host address `127.0.0.1`, published port `8772` and container port `8000`. If a previous copy uses that name or port, follow [Use another port](#use-another-port).
2. Build the image and start the service. The [Compose command](https://docs.docker.com/reference/cli/docker/compose/up/) builds the image, runs it in the background and waits for the health check. Keep Docker running.

```sh
docker compose up --build -d --wait
```

3. Check that the service is running, check its port and run its built-in tests.

```sh
docker compose ps
docker compose port app 8000
docker compose exec -T app python -m unittest -v
```

Look for **healthy**, **`127.0.0.1:8772`** and a final **`OK`** in that order. These tests run inside the container. The host tests below also check documentation and onboarding.

4. Open [the health check](http://127.0.0.1:8772/health). It should return `{"ok":true}`, possibly with whitespace added by your browser. Then open the [default results as JSON](http://127.0.0.1:8772/api/events). Look for `"project"` with value `"events"` and the `parameters` and `rows` fields.
5. Open [http://127.0.0.1:8772/events/poc](http://127.0.0.1:8772/events/poc) in a browser on this same computer. Use **http** and the published port. The local address does not open a copy on another person’s computer. They need to start their own copy.

## Follow the experiment

![First events default experiment. The year-eight estimates are 41.52% and 43.11%. The gap is 1.59 percentage points.](docs/experiment.png)

**What to look for.** The year-eight estimates are 41.52% and 43.11%. The gap is 1.59 percentage points. The display rounds some values. In the default JSON, follow `current.aj` to check the underlying value of about **0.41521**. Each dot means open the next field.

**Key terms.** A percentage point is the difference between two percentages. The risk set counts people still observed and eligible for a first event. Check that count before treating a late gap as reliable.

Each heading opens a reproducible configuration. Predict the change before following the next link. Values below describe the bundled pilot. If your results differ, record the commit and settings before drawing a conclusion.

### 1. [Year eight, coding sensitivity](http://127.0.0.1:8772/events/poc)

Use **All · 418**, **8 yr**, 100% transplants censored, a one-point margin and risk-set floor 50. Read the two risks before looking at the flag. The difference is 1.59 percentage points, and the first supported crossing occurs in year seven.

### 2. [Keep the transplant codes](http://127.0.0.1:8772/events/poc?masked=0)

Change **Transplants censored** to **0%**. The gap becomes exactly zero. This is an internal control. The scenario is now the same estimator as the reference. Switch the view from **Risk gap** to **Cumulative incidence** to see the curves coincide.

### 3. [Year ten, limited follow-up](http://127.0.0.1:8772/events/poc?year=10)

Reset and choose **10 yr**. The gap grows to 3.09 percentage points, yet the dashboard says **Sparse**. Only 35 remain at risk immediately before the horizon, below the chosen floor of 50. A large estimate can accompany weak support.

### Save and compare runs

Use **View** to change the chart and the slider to inspect one position at a time. **Download results** saves JSON with parameters. **Export rows · CSV** saves the tabular observations for that run. Save the two results separately. Copy the experiment URL to preserve the analysis settings, then choose **Reset**. Local links work on a machine running this project at the specified port.

**Save your work.** Open the CSV in a spreadsheet to compare rows. Open the JSON in a text editor to see the settings and detailed results together. Keep separate files for the default and changed runs. Record the date, folder or Git revision, selected controls, result with units, and why you think it changed. The URL records analysis settings. Include any chart or slider position separately. Local downloads remain on disk when you stop the service.

On a reading page, **Print / save PDF** opens the browser’s print dialogue. Choose a PDF destination to save the section.

### Explore the rest of the study

[Idea](http://127.0.0.1:8772/events/idea) explains the decision. [Experiment](http://127.0.0.1:8772/events/poc) runs the comparisons. [Thesis proposal](http://127.0.0.1:8772/events/thesis) describes a falsifiable study. [References](http://127.0.0.1:8772/events/references) links to the research. [Knowledge](http://127.0.0.1:8772/events/knowledge) traces the methods. [Future work](http://127.0.0.1:8772/events/future) lists what remains uncertain. The [map](http://127.0.0.1:8772/map) connects all six pages.

## Stop and restart

For the default Docker instance, use the same folder as before. To pause and return later without rebuilding, run `docker compose stop`. When ready, start Docker again, run `docker compose start` and check `docker compose ps`. Wait for **healthy** before [reopening the experiment](http://127.0.0.1:8772/events/poc).

To remove this instance’s containers and its Compose network, use

```sh
docker compose down
```

[Compose down](https://docs.docker.com/reference/cli/docker/compose/down/) leaves the source files and browser downloads intact. Closing a browser tab alone leaves the container running. After shutdown or after changing application code, return to [Start the app](#start-the-app). Use the matching commands below if you chose the alternate port or Python-only route.

## Use another port

If the port is busy or you are running **two copies** of this study, choose a different port **and** a separate Compose project name. This example uses `18772`. You can use the helper below with `--port 18772` or do the following manually. Keep the original instance running.

**macOS or Linux**

```sh
STUDY_PORT=18772 docker compose -p anushka-002-first-events-p18772 up --build -d --wait
```

**Windows PowerShell**

```powershell
$env:STUDY_PORT = "18772"
docker compose -p anushka-002-first-events-p18772 up --build -d --wait
Remove-Item Env:STUDY_PORT
```

The Windows commands assume no previous `STUDY_PORT` setting in that terminal. Use a fresh terminal if needed. On either platform, confirm the actual running port and test this copy.

```sh
docker compose -p anushka-002-first-events-p18772 port app 8000
docker compose -p anushka-002-first-events-p18772 exec -T app python -m unittest -v
```

Expect `127.0.0.1:18772`. Open [the alternate experiment](http://127.0.0.1:18772/events/poc). Replace `8772` with `18772` in every other local link, including each comparison. Save the complete URL. Use the same [Compose project name](https://docs.docker.com/reference/cli/docker/compose/) for logs and shutdown.

```sh
docker compose -p anushka-002-first-events-p18772 logs --tail 60 app
docker compose -p anushka-002-first-events-p18772 down
```

## Run with Python alone

If Docker is unavailable, the bundled experiment also runs with **Python 3.12** and its standard library. This is an optional local preview for one reader. Skip it if Docker already serves this port. It uses the same research snapshot and API. It does not build or test the Docker image or repeat the offline analysis.

If necessary install version 3.12 of [Python](https://www.python.org/downloads/) and reopen your terminal. Run the following in the project folder. Check the version first. The tests should end in `OK`. The last line starts a foreground server and may remain silent until you visit a page.

**macOS or Linux**

```sh
python3 --version
python3 -B -m unittest -v
python3 -B -c "from wsgiref.simple_server import make_server; from server import app; make_server('127.0.0.1', 8772, app).serve_forever()"
```

**Windows PowerShell**

```powershell
py -3.12 --version
py -3.12 -B -m unittest -v
py -3.12 -B -c "from wsgiref.simple_server import make_server; from server import app; make_server('127.0.0.1', 8772, app).serve_forever()"
```

Leave the terminal open and visit [the health check](http://127.0.0.1:8772/health) and [the same experiment](http://127.0.0.1:8772/events/poc). Stop with **Ctrl+C** in that terminal. If the port is busy, replace `8772` in the last line and the links with `18772`. Leave `127.0.0.1` unchanged. Python’s [reference server](https://docs.python.org/3.12/library/wsgiref.html) is for local use only. The Docker and helper shutdown commands do not control it.

## Troubleshooting

| Symptom | What to check and do |
| --- | --- |
| `docker` is missing or `compose` is unknown | Reopen the terminal after installation. Check both version commands. Install the current Compose plugin or Desktop if needed. Use `docker compose` with a space. |
| Unknown `--wait` option | Update the Compose plugin. To inspect a manual start, use `docker compose up --build -d`, then run `docker compose ps` until the service is healthy. The helper requires Compose with wait support. |
| Cannot connect to the daemon | Start Desktop or the Linux service, wait, then repeat `docker info`. Confirm that the active context points to the intended local engine. |
| Permission denied on the Docker socket | Check whether `docker info` works in a regular local terminal. On a managed device request the appropriate access from its administrator. The Python-only route may be available. |
| Configuration file missing, `server` missing or no service named `app` | Check the folder. The terminal must see the extracted project's `compose.yaml` and `server.py`. Avoid running inside `tools/` or inside the ZIP. |
| Address already in use or another checkout owns the service | Use [the alternate port](#use-another-port). Do not stop a service owned by someone else. |
| An image or package cannot be fetched | The first build needs access to Docker’s registry and Python packages. Check the internet connection or your organisation’s proxy, then retry. Use the offline route if Python is already installed. |
| Page will not load or the server is unhealthy | Check `docker compose ps -a`, `docker compose port app 8000` and `docker compose logs --tail 60 app`. Verify the health URL in this browser. Use the actual published port. For a named alternate instance add its `-p` option. |
| Blank page or unexpected result | Enable JavaScript, reload, open the exact experiment link and press **Reset**. Confirm the JSON project name and settings. A rounding difference is normal. If checks still fail, keep the failing output and compare the revision with the sender. |

When requesting help, include your OS, route used, command, error, project version and first failing check. Review logs first and withhold credentials, private paths and research records.

## How the research works

The app recalculates cumulative risk from aggregate counts. The masking control is a hypothetical coding change. These historical estimates have no individual clinical use.

### Identify the event and the denominator

The historical PBC data include 418 people, of whom 312 participated in the randomized trial. The trial subgroup is nested. It is not an independent replication. Follow-up starts at registration. One displayed year is 365 days. The question is cumulative incidence of death before transplant.

At an exit time, let Y be the number at risk, D deaths and T transplants. Add S × D/Y to the cumulative probability using survival S just before that time. Multiply S by 1 − (D + (1 − q)T)/Y. Everyone who leaves is removed from subsequent risk sets. The parameter q controls how much transplant event weight is reassigned to censoring. At zero this is the Aalen–Johansen estimate. At one it equals one minus Kaplan–Meier with transplants censored. The latter answers a different question.

### Read the uncertainty on the difference

At eight years 80 people remain at risk. The pointwise 95% range for the paired difference is approximately 0.91–2.41 percentage points over 2,000 bootstrap draws. Both estimates use the same resampled people. A range that crosses the one-point margin merits caution even when the point estimate triggers review. The first crossing is descriptive, with no simultaneous guarantee over ten horizons.

Masking is a hypothetical sensitivity analysis. It cannot show that any transplant was miscoded. The thresholds are illustrative audit settings. This is a registry methods exercise and supplies no individual prognosis or treatment advice.

### Follow a setting through the code

The controls in [public/app.js](public/app.js) call [server.py](server.py) with a limited set of parameters. [lab.py](lab.py) validates the choices, computes the response and returns data for the dashboard. `tools/pbc.R` builds the aggregate table offline and checks the endpoints against `survival`. `tools/masking.R` enumerates eight recodings of a small tied example. Python’s `events` in `lab.py` selects the cohort and masking weight in `data/pbc.csv`, then applies the margin and floor. Changing the floor changes the review rule without resampling people.

Read the [data notes](data/README.md), [analysis tests](test_project.py) and [replication instructions](#reproduce-the-analysis) before changing the study. For a small first contribution, make a test that predicts one of the comparisons above before adding a new scenario. Keep the shipped data intact and rerun the tests. Use a separate copy for any offline regeneration.

## What would change the conclusion?

An MSc experiment could give a blinded reviewer a fixed budget of 20% of site-period reports. Compare missed adjudicated errors with a ranking based on transplant prevalence. A reduction below the proposed 20% would miss the target. Keep adjudicated labels hidden until scoring and validate on new sites. A PhD could bound what remains identifiable when capture errors vary over time.

## Research and references

- **B1** · R survival · dataset documentation. [Mayo Clinic Primary Biliary Cholangitis Data](https://stat.ethz.ch/R-manual/R-devel/library/survival/html/pbc.html). Data · Description and format define cohort selection, exit time and status encoding. Computations used survival 3.8-6.
- **B2** · P. Austin, D. Lee & J. Fine · Circulation, 2016. [Introduction to the Analysis of Survival Data in the Presence of Competing Risks](https://pmc.ncbi.nlm.nih.gov/articles/PMC4741409/). Estimand · Explains why competing events matter for absolute probability.
- **B4** · R. Stegherr et al. · Trials, 2021. [SAVVY — estimation of adverse event risks](https://pmc.ncbi.nlm.nih.gov/articles/PMC8244188/). Empirical study · Compared estimators in 17 trials. Adverse events differ from this historical liver cohort.

The [research record](RESEARCH.md) documents assumptions, citations and limitations. The [handoff](HANDOFF.md) records the decisions, remaining questions and next action. The [data notes](data/README.md) explain provenance. Successful software tests reproduce the examples in this folder. They do not establish that the research hypothesis holds in new data.

## Optional automated checks

These shortcuts preserve the manual workflow. The helper uses a local Docker installation and Python 3.9 or newer. On Windows use `py -3` in place of `python3`. The helper checks service ownership and supports `--port 18772` on every command. Use the same port throughout a session.

| Task | Command |
| --- | --- |
| Check prerequisites | `python3 tools/setup.py --check` |
| Build, start, test and print the study links | `python3 tools/setup.py` |
| Verify a running Docker instance and all 3 guided comparisons | `python3 tools/setup.py --verify` |
| Stop this Docker instance | `python3 tools/setup.py --stop` |
| Test application logic and documentation without Docker | `python3 -B -m unittest -v` |

The [scenario file](tools/tour.json) gives each set of controls and the exact expected fields. Check the [numerical tests](test_project.py) for additional cases. For an optional browser test, install Node 22 and Chrome, then run `npm install --ignore-scripts` followed by `npm test` against the default running instance.

## Reproduce the analysis

The main walkthrough uses the supplied data and results. For a new analysis, first make a separate copy and save the original data and outputs. Processing scripts may overwrite derived files. Record versions, input hashes, settings, seeds, observed differences and failures before adopting any new result.

Use R with survival 3.8-6. Run `Rscript tools/pbc.R` for the aggregate table and `Rscript tools/masking.R` for the synthetic identity check. Run `python3 -B tools/verify.py` to check the full settings grid.

## Pass the study on

Keep the whole project together, including the hidden files and `docs/`. Share an authorised archive or repository revision. Keep private research inputs, local environments and credentials out of it. Provide the settings, result files and any open question. A link starting with 127.0.0.1 always points to the computer opening it. They should begin with this README or the included `START-HERE.html`.

The [server](server.py), [analysis code](lab.py) and [browser client](public/app.js) run within this project. CI checks the standalone build. To update the offline guide after editing the README, install [Pandoc 3.8 or later](https://pandoc.org/installing.html) and run `python3 tools/build_manual.py`, then rerun the tests. Review data rights, scientific claims, authorship and licensing before publication. This package grants no new rights to third-party material.
