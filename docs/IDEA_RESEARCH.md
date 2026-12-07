# Idea research with a user's own agent

This feature prepares and dispatches a research job; it does not bundle a search provider or claim that research ran before an agent has completed it. Your adapter must actually have web search/page-reading tools.

## Configuration

In AGENTS_JSON, add `"capabilities":["idea_research_v1"]` only to an adapter that supports current web research and the contract below. For example (placeholders, not a working service):

```json
[{"id":"researcher","name":"My research agent","url":"https://your-adapter.example/webhook","token":"YOUR_SECRET","capabilities":["idea_research_v1"]}]
```

Keep credentials in `.env`. Capability declarations are self-reported, not proof of browsing quality. Backend setup and authentication are described in [AUTOMATION.md](AUTOMATION.md).

## User flow

1. Select Explore an idea.
2. Enter the idea, audience and optional market/location.
3. Select a configured research agent and confirm sharing those details.
4. Send the job. Follow queued/running/needs_review/completed status under With my agents.
5. Review sources, alternatives, gaps, suggested improvements and uncertainty.
6. Add the proposed next step to the local task queue, then assign its personal value.

Without a connection, the user can download a research brief with the output contract. No research is claimed or fabricated by downloading a brief. The duplicate-add guard for next steps is local to the browser, not cross-device.

## Run request

The existing webhook protocol is preserved. The request has `task.type: "idea_review"`, `task.research` (idea, audience, market), a generated `task.brief`, and an `output_contract` with type `idea_research_v1`. The task is preparation-only; public web research is allowed, contacting people or publishing is not.

Return queued/running with jobId for asynchronous work and implement the existing status action. On completion, include a `report` instead of just an unstructured result:

```json
{
  "status":"completed",
  "report":{
    "searchedAt":"2026-12-07T12:00:00Z",
    "searchSummary":"Actual queries, market and sources examined",
    "sources":[{"id":"s1","title":"Actual source title","url":"https://actual-source.example/page"}],
    "alternatives":[{"name":"Existing product","overlap":"Observed overlap","difference":"Verified distinction, or not verified","sourceIds":["s1"]}],
    "gaps":[{"gap":"Potential unmet need","evidence":"What needs testing","kind":"hypothesis","sourceIds":[]}],
    "improvements":[{"action":"One improvement to test","reason":"Why it may help","effort":"Small"}],
    "nextStep":"Interview one intended user about this specific problem",
    "uncertainty":"What this search did not cover and what remains unverified"
  }
}
```

The example is a schema illustration, not actual competitor research. Replace every example fact/URL and use the timestamp of your real search. Sources must be actual HTTPS URLs opened by the agent, not fabricated citations. Prefer primary product pages, docs and repositories; date-check pricing and product claims. Do not treat an absent feature in documentation as proof that the product lacks it. Mark gaps as `sourced` only with source IDs; otherwise use `hypothesis`.

The current validator requires 1–12 sources, 0–5 alternatives, 0–5 gaps, 1–3 proposed improvements, a next step and explicit uncertainty. Alternatives and sourced gaps must cite known source IDs. It rejects invalid or credential-bearing source URLs, invalid timestamps, research dated before job creation (allowing five minutes of clock skew), duplicate source IDs and unsupported field types. Empty alternatives must be described as search scope limitations, not proof of uniqueness.

If web access fails, return `needs_review` with an explanatory text `result`. An invalid completed report is converted to `needs_review`; it is not presented as verified research. Validation checks structure and references, not whether the linked page actually supports the statement. Users still need to inspect the source links.

Idea details go to the configured agent and may be sent by that agent to search providers. Do not include confidential invention details unless the user accepts that sharing. Neither the app nor this report establishes legal/IP clearance or promises commercial success.

## Supportive feedback

The agent is a building partner: recognise the intended need, treat similar products as learning opportunities, and pair each concern with a manageable way forward. Keep feedback honest and specific, without empty praise or promises. Offer at most three improvements and one optional 10–15 minute validation step. The user chooses their direction.
