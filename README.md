# PixelPermit Playwright demo

See how a visual change looks in a GitHub pull request before signing up. The DeployGrid sample app uses Playwright’s `toHaveScreenshot()` to check its desktop hero, pricing cards, and mobile hero. The `pixelpermit/pixelpermit-action@v1` workflow posts a PR comment with a link to the visual diff report.

## Live Demo

- **Live Demo PR #1:** https://github.com/pixelpermit/pixelpermit-playwright-demo/pull/1
- **Hosted Visual Comparison Report:** https://review.pixelpermit.de/github/review/2ee48b2a350f180b36634eba13e3e3d6f294d040911edf472d45c212b3c23872
- **PixelPermit:** https://pixelpermit.de/en/
- **GitHub Action:** https://github.com/pixelpermit/pixelpermit-action

![GitHub PR visual review summary comment](https://pixelpermit.de/assets/github-pr-comment.png)

![Hosted visual diff report](https://pixelpermit.de/assets/hosted-report-diff.png)

![Inline PR review thread](https://pixelpermit.de/assets/github-pr-review-thread.png)

## Run locally

```sh
npm ci
npx playwright install chromium
npx playwright test
```

Chromium only needs to be installed once per Playwright version. If your platform’s snapshots are missing, run `npm run test:visual:update` to create them and then rerun the tests. The **Update Baselines** GitHub Actions workflow generates and commits the Linux snapshots.

















