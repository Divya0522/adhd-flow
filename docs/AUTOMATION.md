# Personal automation backend

One person, one instance, their own Telegram bot and agent endpoints. This is an early self-hosted implementation, not multi-tenant SaaS. Keep the server running to deliver reminders and dispatch/poll jobs when the browser is closed. GitHub Pages serves only the static app and cannot run the scheduler.

## Start

1. Install Node.js 22+, copy `.env.example` to `.env`, and generate a random API key with the command shown in that file.
2. Put the random key in `ADHD_FLOW_API_TOKEN`. Configure Telegram and/or `AGENTS_JSON` as below.
3. Run `npm run server`. Open http://localhost:3000.
4. Expand **Connect my self-hosted backend**, paste the API key and select **Connect**. Agent and Telegram secrets stay on the server. The browser connection key is kept in sessionStorage for that tab session.

The static demo uses `npm start`; the full backend uses `npm run server`. Do not run both on the same port. To host remotely, use a persistent server, restrict access to its owner and terminate HTTPS in a reverse proxy. Set HOST deliberately for your deployment; it defaults to loopback. Do not publish this as a shared service: one API key controls all jobs in this instance.

## Telegram

Create a bot with Telegram's official BotFather and set its token in `TELEGRAM_BOT_TOKEN`. Start a private chat with that bot, then obtain that chat's numeric ID from the official Bot API `getUpdates` response and set `TELEGRAM_CHAT_ID`. Do not put credentials in screenshots, issue reports, committed files or shared links. Existing webhook configurations can affect getUpdates; use the chat ID already known to your bot integration in that case.

Official references:
- https://core.telegram.org/bots/tutorial
- https://core.telegram.org/bots/api#getupdates
- https://core.telegram.org/bots/api#sendmessage

Choose **Remind** beside a task, select a future time and confirm. The UI converts local device time to UTC. Scheduled, sent, failed and unknown delivery states are visible. The scheduler checks every five seconds, so this is not an exact-to-the-second alarm. After downtime, overdue scheduled reminders are attempted when the server resumes.

With **Telegram when my next timebox ends** enabled, starting a timebox schedules a reminder; pausing or switching tasks attempts to cancel it. Cancellation needs a reachable server and cannot retract an already sent message. Completing a task also attempts to cancel its scheduled task reminder. Explicitly cancel any other reminder in the reminders list.

A timeout or restart during delivery can leave the outcome unknown. We do not blindly retry, because the message might already have been sent. Check Telegram and reschedule if needed. A definite Telegram rejection is marked failed. Task titles are sent as plain text, without Telegram HTML or Markdown parsing.

## Bring your own agent

Set AGENTS_JSON to an array of agent objects, each with a unique `id`, display `name`, HTTPS `url` and optional bearer `token`. The URL must be an adapter that supports this contract—not an arbitrary chatbot webpage or model API URL. For local development only, ALLOW_LOCAL_AGENT=true permits HTTP endpoints on loopback.

ADHD Flow POSTs JSON to the configured endpoint. Redirects are rejected to avoid forwarding credentials to another endpoint. Requests time out after 15 seconds. The optional token is passed as `Authorization: Bearer ...`.

### Run request

```json
{
  "version": 1,
  "action": "run",
  "idempotency_key": "stable-key-for-this-request",
  "task": {"title": "Draft a reply", "brief": "Prepare a friendly draft; do not send it."},
  "policy": {
    "mode": "prepare_only",
    "external_actions": false,
    "require_review_before_external_actions": true
  }
}
```

For short jobs, return:

```json
{"status":"completed","result":"The prepared draft or research result"}
```

For background work, return:

```json
{"status":"queued","jobId":"job-123"}
```

The dispatcher then polls the same endpoint roughly every 30 seconds:

```json
{"version":1,"action":"status","jobId":"job-123","idempotency_key":"stable-key-for-this-request"}
```

Return `queued`, `running`, `completed`, `failed` or `needs_review`. Asynchronous responses must contain a jobId; completed responses must contain a string result. A result is agent-reported, not independently verified. ADHD Flow does not mark the user's task complete on that basis.

The adapter MUST deduplicate run requests by idempotency_key and enforce preparation-only permissions at its tool layer. A prompt or regex classifier is not a security sandbox. Do not connect an unrestricted agent and assume the policy field constrains it. This version prepares drafts, research and organization work; it does not authorize sending messages, purchasing, booking, publishing, deleting or submitting on the user's behalf. Those require a separate reviewed execution flow.

A dispatch timeout produces `unknown`, with no automatic redispatch. Check the agent before creating another job. Polling failures retry the status lookup after a minute; they do not launch new work. Jobs and reminders are stored before dispatch. Restart recovery marks interrupted dispatch/delivery unknown instead of assuming success.

### Automatic admin-task suggestions

The browser labels possible admin tasks using explicit keyword rules. A user may opt in to sending newly captured preparation tasks to a chosen default agent. Only tasks beginning with draft, outline, summarize/summarise, proofread, format, research or compare qualify, and certain external-action/sensitive keywords exclude them. Other tasks remain review-only. Both browser and server check eligibility.

This classifier is deliberately conservative and imperfect. It cannot understand all sensitive content or intent; review what you put into tasks and give the adapter restricted tools. Auto-delegation is off by default. Turning it on does not send existing tasks. Disconnecting the browser does not cancel work already queued on the server.

## Storage and operations

- `.env` contains credentials and is ignored by Git.
- `data/automation.json` holds reminder/job content and results in plaintext with owner-only file permissions where supported. Back it up securely; the data directory is ignored by Git.
- Only one server process should use a data file. Writes are serialized and renamed atomically, but this is not a multi-process database.
- Keep sufficient disk space and monitor server errors. Do not expose the data directory as static content.
- API access requires a bearer token. No cross-origin API access is enabled.
- `/api/status` returns configured agent names/IDs and recent job/reminder states, never endpoint tokens.
- Tests use fake adapters and Telegram responses. Real delivery requires the owner's credentials and a real adapter; it has not been verified merely by passing tests.

## Adapter implementation outline

For an n8n/custom service adapter: receive the authenticated webhook, validate version/action, look up the idempotency key in durable storage, run only permitted preparation tools, persist the job and return its ID. A status action reads that stored job. Never execute commands directly from the task title or brief.
