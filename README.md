# ADHD Flow

### Find your next step. Keep your place.

**For dreamers, creators, founders—and anyone with ADHD.**

Big ideas, everyday tasks. One small step at a time.

ADHD Flow is a small, browser-local workspace for the moments when everything feels important and starting feels hard. Put your thoughts down, choose one manageable action, and leave a breadcrumb so you can return after an interruption.

**Early prototype · MIT licensed · Browser app needs no account or API key**

New here? Start with [START_HERE.md](START_HERE.md). Telegram and AI features use your own optional services.

## Try it locally

Install [Node.js](https://nodejs.org/) 22 or later, open this folder in a terminal, and run:

```sh
npm start
```

Open **http://localhost:3000**. There are no npm dependencies to install. Use a local server instead of opening the HTML file directly, because the app uses JavaScript modules.

```sh
npm test
npm run check
```

## What works today

| Moment | ADHD Flow helps you… |
| --- | --- |
| Too much in your head | Capture tasks, one per line or semicolon |
| Unsure where to start | Rank tasks by personal value, then choose a next action that fits your time and energy |
| The task feels too big | Edit a small next step or try a two-minute start |
| You want some structure | Start, pause and resume a focus timer |
| You got interrupted | Return to a saved next-step note |
| You made progress | Complete and reopen tasks without streaks or penalties |

Tasks, draft text, timer state and resume notes persist in the current browser. Export a JSON backup with **Export my tasks**.

## Gentle encouragement

Optional messages acknowledge capturing a task, beginning, pausing, getting stuck, finishing and returning. They avoid streak pressure, comparisons and promises of outcomes. Use **Hide encouragement** to switch them off; your preference stays in this browser. Your worth is never tied to task completion.

## How task selection works

This prototype uses transparent rules, **not AI**. Rate each task's **Value to me** from 1 (small value) to 5 (core priority). Add an optional note about why it matters. Ratings can reflect health, relationships, creativity, work or peace of mind; they are not a financial score or a measure of anyone's worth.

The queue and top-three core focus sort by personal value, then urgency, then original order. Existing and new tasks are **not rated** until the user chooses a rating; unrated tasks are shown after rated tasks. Completed tasks leave the active ranking.

The next-action suggestion takes the highest-ranked task that fits available time and energy, or the top task if none fits. The highest-value core focus stays visible even when another task fits better. Users can explicitly choose their core focus and take a small first step. Changing ratings preserves an existing running or paused timebox.

New tasks default to 15 minutes, steady energy and normal urgency. The app does not infer deadlines or personal value from text. Suggested first steps are editable templates.

## Explore an idea before building

Select **Explore an idea**, describe the idea and intended audience, and choose your web-enabled research agent. A report compares similar products, cites actual source URLs supplied by the agent, separates source-backed observations from hypotheses, proposes improvements and ends with a small validation task. Add that step to your task queue and rate its value yourself.

Feedback treats similar products as learning opportunities, pairs concerns with practical ways forward, and offers one optional 10–15 minute step. It supports the person building without promising success.

This uses your own compatible agent; the static demo does not search the web. The backend requires the agent to declare `idea_research_v1` support and return a structured, cited report before showing completed research. Source content is not independently verified by ADHD Flow. A search cannot prove an idea is unique or establish trademark/patent availability. If you have not connected an agent, download the research brief to use elsewhere.

See [docs/IDEA_RESEARCH.md](docs/IDEA_RESEARCH.md) for the adapter contract.

## Telegram reminders and your own agents

Version 0.2 adds an optional **personal self-hosted backend**. It schedules Telegram reminders while your browser is closed, sends reviewed task briefs to your configured agents, and polls their reported status. Each user runs their own isolated instance with their own credentials. This is not a shared multi-user service.

Use **Remind** or **Delegate** beside a task. The connection panel also offers opt-in automatic delegation of new preparation tasks and Telegram timebox-end reminders. Detection uses simple keyword rules and is editable through the delegation brief; it is not AI understanding. Agent results are displayed for review and do not automatically mark the original task done.

See [docs/AUTOMATION.md](docs/AUTOMATION.md) for setup, Telegram configuration, agent adapter contract and execution limits. A static deployment, including GitHub Pages, cannot run this backend.

## Privacy and limitations

- Ordinary tasks stay in this browser's `localStorage`. Scheduling a reminder sends its title to your server and Telegram; delegation sends the title and brief to your server and selected agent. There are no analytics.
- Hosting providers can receive ordinary page requests and access logs. This distribution uses system fonts and does not request Google Fonts.
- Browser storage is not encrypted or a durable backup. Clearing site data can erase tasks; other users of the same browser profile may see them.
- There is no general task sync, backup import or offline service worker yet. Agent execution requires a compatible adapter and a running personal server; a webhook URL alone is not an implementation of that adapter.
- This is a productivity prototype, not treatment or a clinically validated intervention.

## Put this on GitHub

See [GITHUB_SETUP.md](GITHUB_SETUP.md) for upload, Git commands and optional GitHub Pages hosting.

Suggested repository name: **adhd-flow**

Suggested description:
> Find your next step. Keep your place. An ADHD-focused workspace for dreamers, creators, founders, and everyday life.

Suggested topics: `adhd`, `productivity`, `task-manager`, `focus`, `javascript`, `local-first`, `accessibility`.

## Project layout

| Path | Purpose |
| --- | --- |
| `dist/index.html` | App structure and copy |
| `dist/style.css` | Responsive presentation |
| `dist/app.mjs` | UI, persistence and timer |
| `dist/core.mjs` | Task parsing, selection and step templates |
| `scripts/serve.mjs` | Local development server |
| `tests/core.test.mjs` | Core behavior tests |
| `server/` | Personal reminder scheduler and agent dispatcher |
| `dist/automation.mjs` | Connection, reminder and delegation UI |
| `.github/workflows/ci.yml` | Checks on pushes and pull requests |
| `.github/workflows/pages.yml` | Manually triggered GitHub Pages deployment |

`dist/` contains the editable source files; there is no build step.

## Contributing

**Want to help?** Pick a small accessibility, JavaScript or documentation improvement from the [contribution opportunities](community/ISSUES.md). Comment on the corresponding GitHub issue before starting.

Start with [CONTRIBUTING.md](CONTRIBUTING.md). Small usability improvements, accessibility feedback and reproducible bug reports are welcome.

Next candidates—not implemented promises: backup import, project labels, user-tested prioritization, keyboard refinements and packaged adapters for specific agents. See [ROADMAP.md](ROADMAP.md).

## Project policies and release information

See the [code of conduct](CODE_OF_CONDUCT.md), [security guidance](SECURITY.md), [architecture](docs/ARCHITECTURE.md), [changelog](CHANGELOG.md) and [launch copy](LAUNCH_COPY.md).

## License

[MIT](LICENSE). This is an original implementation; no upstream task-planner code was copied.
