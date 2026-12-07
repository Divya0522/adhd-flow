# Architecture

## Browser app

`dist/` is editable source, not generated build output. `app.mjs` handles task UI, browser persistence and timeboxes. `core.mjs` supplies deterministic selection, ranking and task helpers. `automation.mjs` handles the optional backend connection, reminder/delegation controls and research requests. `research.mjs` builds the research brief, validates report structure and renders escaped report text.

The browser uses localStorage for ordinary tasks and preferences. The backend connection key lives in sessionStorage. There is no general task synchronization. Timer state uses saved timing information so returning to a page can restore the session; browser timing is not a guaranteed background alarm.

## Personal backend

`server/index.mjs` serves the app and authenticated same-origin API. `server/engine.mjs` persists reminders and jobs, dispatches configured agent requests, and polls asynchronous jobs. It stores JSON in the configured data directory. Use one process per data file.

Telegram calls leave the server. Agent requests go only to configured adapters. The adapter must enforce preparation-only tools, authentication and idempotency. Results are agent-reported and do not automatically complete the original task.

## Research

The user explicitly submits an idea to a compatible web research agent. Reports must pass timestamp, citation-reference, HTTPS URL and shape checks. These checks do not independently verify source content, search coverage or commercial viability. Unsupported or incomplete reports require review. Feedback should be supportive, specific and actionable, with at most three improvements and one small next step.

## Tests

Run `npm test` for core, ranking, HTTP, scheduler, delegation and research tests. External services use fakes; tests do not send Telegram messages or call a live AI provider. Run `npm run check` for JavaScript syntax validation. Browser usability and real service integration still require separate verification.
