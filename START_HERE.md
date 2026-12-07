# Your GitHub launch package

ADHD Flow is ready to upload as an early open-source prototype. No GitHub repository has been created or pushed by preparing these files.

## Three steps

1. Extract the ZIP and open the `adhd-flow` folder. Run `npm start` with Node.js 22 or later to try it at http://localhost:3000.
2. Create an empty GitHub repository named `adhd-flow`. Follow [GITHUB_SETUP.md](GITHUB_SETUP.md) to push this folder, including `.github`, `.gitignore` and `.env.example`.
3. Copy the description and release text from [LAUNCH_COPY.md](LAUNCH_COPY.md). Start with five useful contributor issues from [community/README.md](community/README.md).

## Included

- Working browser app, personal automation backend and tests.
- README, setup guide, architecture, agent and Telegram integration documentation.
- MIT license, contribution guide, code of conduct and security guidance.
- Bug/feature templates, pull request template, CI and optional Pages deployment.
- Release notes, launch copy, 20 proposed contributor issues and outreach drafts.

The browser app works without credentials. Telegram delivery and live agent research need a continuously running personal backend and the user's own configured services. GitHub Pages hosts only the browser app.

`package.json` uses `private: true` to prevent accidental npm publication. This does not prevent a public GitHub repository or use under the MIT license.
