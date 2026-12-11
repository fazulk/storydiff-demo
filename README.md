# storydiff-demo

Demo Storybook repository exercising [fazulk/storydiff](https://github.com/fazulk/storydiff) in GitHub Actions.

## What this tests

- Baseline auto-acceptance on pushes to `main` via `actions/cache`
- Pixel-level diff detection on pull requests
- Multi-viewport stories (`Components/Card/Responsive`)
- Ignore regions (`data-storydiff-ignore` on `Components/Card/MaskedRegion`)
- Storybook `play()` interactions (`Components/Interactive/PlayToggle`)
- Sticky PR comments, GitHub check runs, job summaries, and downloadable offline HTML reports
