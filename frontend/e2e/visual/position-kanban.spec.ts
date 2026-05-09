import { test, expect } from '@playwright/test';

/**
 * Requires backend on http://localhost:3010 with data for the chosen position.
 * Override position id: PLAYWRIGHT_POSITION_ID=2 npm run test:e2e:visual
 */
const positionId = process.env.PLAYWRIGHT_POSITION_ID ?? '1';

test.describe.configure({ mode: 'serial' });

test.describe('position kanban visual', () => {
  test('position-kanban-default', async ({ page }) => {
    await page.goto(`/position/${positionId}`);
    await page.getByTestId('position-kanban-board').waitFor({ state: 'visible', timeout: 60000 });
    await expect(page.getByTestId('position-kanban-board')).toHaveScreenshot('position-kanban-default.png');
  });

  /** Read-only snapshot; run before after-move so drag does not alter DB before other captures. */
  test('position-kanban-empty-column', async ({ page }) => {
    await page.goto(`/position/${positionId}`);
    await page.getByTestId('position-kanban-board').waitFor({ state: 'visible', timeout: 60000 });

    const columns = page.locator('[data-testid^="position-column-"]');
    const n = await columns.count();
    let hasEmpty = false;
    for (let i = 0; i < n; i++) {
      const cardsInColumn = columns.nth(i).locator('[data-testid^="position-candidate-card-"]');
      if ((await cardsInColumn.count()) === 0) {
        hasEmpty = true;
        break;
      }
    }

    test.skip(!hasEmpty, 'No empty phase column in current seed data');

    await expect(page.getByTestId('position-kanban-board')).toHaveScreenshot(
      'position-kanban-empty-column.png'
    );
  });

  /** Mutates candidate stage via UI drag; keep last in serial suite. */
  test('position-kanban-after-move', async ({ page }) => {
    await page.goto(`/position/${positionId}`);
    await page.getByTestId('position-kanban-board').waitFor({ state: 'visible', timeout: 60000 });

    const columns = page.locator('[data-testid^="position-column-"]');
    const columnCount = await columns.count();
    test.skip(columnCount < 2, 'Need at least 2 columns for drag scenario');

    const firstCard = page.locator('[data-testid^="position-candidate-card-"]').first();
    test.skip((await firstCard.count()) === 0, 'Need at least one candidate card');

    const targetColumn = columns.nth(1);
    await firstCard.dragTo(targetColumn);
    await expect(page.getByTestId('position-kanban-board')).toHaveScreenshot('position-kanban-after-move.png');
  });
});
