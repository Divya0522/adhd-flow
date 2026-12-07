# Put ADHD Flow on GitHub

## Option A: Upload the files

1. Extract `adhd-flow-github.zip`.
2. Create a new repository named `adhd-flow` on GitHub. Start empty: do not add another README, license or gitignore.
3. Upload the **contents** of the extracted `adhd-flow` folder to the repository root. README.md, package.json and dist/ should be at the root—not inside a second adhd-flow folder. Upload extracted files, not the ZIP itself.
4. Include the hidden `.github` folder if you want tests and deployment workflows. Use the terminal method if your file picker hides it.
5. Commit the files. Public visibility lets people discover and star the project; choose visibility yourself when creating the repository.

## Option B: Push with Git

Create an empty repository on GitHub, open a terminal in the extracted folder, then run these commands. Replace YOUR_USERNAME with your GitHub username.

```sh
git init -b main
git status --short
git add .
git commit -m "Initial ADHD Flow prototype"
git remote add origin https://github.com/YOUR_USERNAME/adhd-flow.git
git push -u origin main
```

Use your normal GitHub authentication. Do not put tokens in source files.

## Optional: publish the app with GitHub Pages

1. In your repository, open **Settings → Pages** and choose **GitHub Actions** as the source.
2. Open **Actions → Deploy GitHub Pages → Run workflow**, selecting `main`.
3. The workflow checks the app, uploads `dist/`, and deploys it. Open the URL returned by the deployment.

Deployment is manual so pushing code does not automatically publish a website. The CI workflow runs checks on pushes and pull requests. GitHub Pages availability depends on your account plan and repository visibility.

Official reference: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages

Official Git push reference: https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github

## Before inviting contributors

- Review the MIT license and project description.
- Run `npm test` and `npm run check`.
- Try capture, focus, editing, refresh/resume and export in your browser.
- Add a screenshot of the app using sample tasks, not personal tasks.
- Enable Discussions if you want a place for feedback.

This package does not contain the private preview's hosting configuration, credentials, user tasks or Git history. No GitHub repository has been created by preparing this package.

## Launch materials

Copy the About description, topics and release text from [LAUNCH_COPY.md](LAUNCH_COPY.md). Enable a private security reporting channel and add a maintainer contact before broad recruitment. The issue drafts are proposals, not existing GitHub issues; publish only a small reviewed batch using [community/README.md](community/README.md).

If a push is rejected because the remote already contains commits, do not force-push. Clone that repository into a new folder, copy these project files into it without replacing its `.git` folder, review the combined files, then commit and push normally.
