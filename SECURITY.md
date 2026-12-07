# Security and privacy

This is an early prototype. There is no formal security audit or guaranteed support window. Use the latest code and review changes before upgrading a personal server.

## Reporting a vulnerability

Use the repository's private vulnerability reporting option if the maintainer has enabled it. If it is unavailable, use a private contact method listed on a maintainer's GitHub profile. If neither exists, open a minimal issue asking for a confidential reporting channel without exploit details, secrets or personal data. Maintainers should establish that channel before a broad launch. Do not post real tokens or task exports.

Provide the affected version, impact, reproduction steps using fictional data and any suggested mitigation. There is no promised response time or bounty.

## Deployment boundaries

The backend is single-user. Its API token grants access to that instance's jobs and reminders. Keep it restricted to its owner; use HTTPS for remote access. Do not expose it as a public multi-user service.

Tasks in browser storage and backend job data are not encrypted at rest by the app. Keep `.env`, `data/`, backups and real task exports out of version control. Agent adapters must enforce restricted tools themselves; the preparation-only policy is not a sandbox. See [automation documentation](docs/AUTOMATION.md).

If credentials leak, revoke or rotate them at the issuing service, review affected jobs and remove the secret from repository history as appropriate. Deleting only the current file does not remove past commits.
