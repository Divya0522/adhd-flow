# Contributor launch kit

1. Read [the launch plan](LAUNCH_PLAN.md).
2. Review [20 proposed issues](ISSUES.md); start with five.
3. Adapt [outreach drafts](OUTREACH.md) for your own account and permitted communities.
4. Track actual merged external contributions using the CSV template. Keep a filled tracker private if it includes nonpublic notes.

## Publish starter issues

After uploading this repository, install and authenticate the official GitHub CLI (`gh`). Python 3 is required for the helper. Replace OWNER/REPO below.

Preview without making any network calls:

```sh
python3 scripts/publish-contributor-issues.py --repo OWNER/REPO
```

Publish issues 01–05:

```sh
python3 scripts/publish-contributor-issues.py --repo OWNER/REPO --apply
```

Publish a later batch:

```sh
python3 scripts/publish-contributor-issues.py --repo OWNER/REPO --ids 06,07,08,09,10 --apply
```

The helper checks existing open and closed issues for a stable marker, skips matching issues and creates missing standard contribution labels without overwriting existing labels. It does not assign people, send recruitment messages or merge code. Do not run multiple copies concurrently. If a request fails, inspect repository state before retrying; GitHub may have accepted a request even when a response was lost.

Draft issue files intentionally have no live GitHub links until published. Confirm effort and scope before assigning them. Estimates are rough and exclude setup/review.
