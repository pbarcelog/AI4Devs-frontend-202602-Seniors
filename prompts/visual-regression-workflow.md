# Visual regression workflow (Position Kanban)

This matches `docs/specs/position-kanban.spec.md` section 10.

## Prerequisites

1. Backend running at `http://localhost:3010` with DB seeded so position `PLAYWRIGHT_POSITION_ID` (default `1`) returns interview flow and candidates.
2. Chromium for Playwright (one-time): from `frontend/` run `npx playwright install chromium`.

## Paths


| Role                              | Path                                                                               |
| --------------------------------- | ---------------------------------------------------------------------------------- |
| Baselines (approved screenshots)  | `prompts/baselines/position-kanban/`                                               |
| Latest HTML report (diffs inline) | `prompts/runs/position-kanban/report/`                                             |
| Playwright failure artifacts      | `frontend/test-results/` (optional local copy to `prompts/diffs/position-kanban/`) |


## First-time baseline (approve visuals)

From repository root:

```bash
cd frontend
npm install
npx playwright install chromium
```

Start backend separately. Either start the CRA dev server yourself on port 3000, or let Playwright start it (default).

Create or refresh baselines:

```bash
cd frontend
npm run test:e2e:visual:update
```

Commit the generated PNGs under `prompts/baselines/position-kanban/` when the UI is intentionally correct.

## Compare loop (CI / local gate)

```bash
cd frontend
npm run test:e2e:visual
```

- **Pass:** no meaningful pixel diff vs baseline.
- **Fail:** open `prompts/runs/position-kanban/report/index.html` for side-by-side and diff. Adjust UI and rerun until pass.

## Environment variables


| Variable                    | Purpose                                                                         |
| --------------------------- | ------------------------------------------------------------------------------- |
| `PLAYWRIGHT_POSITION_ID`    | Position id in URL (default `1`).                                               |
| `PLAYWRIGHT_BASE_URL`       | Frontend URL (default `http://localhost:3000`).                                 |
| `PLAYWRIGHT_SKIP_WEBSERVER` | Set to `1` to disable Playwright starting CRA (you start `npm start` yourself). |


## Baseline update policy

Update baselines only after intentional UI change and explicit approval (see spec section 10).