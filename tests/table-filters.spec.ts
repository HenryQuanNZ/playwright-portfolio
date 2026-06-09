import { test, expect } from '@playwright/test';
import { TableFiltersPage } from '../pages/TableFiltersPage.js';

test.describe('Table Filter Tests', () => {

  test('TC6: Reset button visibility and behavior', async ({ page }) => {
    const filtersPage = new TableFiltersPage(page);
    await filtersPage.goto();

    // 1. Verify Reset button is hidden by default
    await expect(filtersPage.resetButton).toBeHidden();

    // 2. Change a filter - select Java
    await filtersPage.selectLanguage('Java');

    // 3. Verify Reset button becomes visible
    await expect(filtersPage.resetButton).toBeVisible();

    // 4. Click Reset
    await filtersPage.clickReset();

    // 5. Verify defaults restored
    await expect(filtersPage.languageAny).toBeChecked();
    await expect(filtersPage.levelBeginner).toBeChecked();
    await expect(filtersPage.levelIntermediate).toBeChecked();
    await expect(filtersPage.levelAdvanced).toBeChecked();

    // 6. Verify Reset button is hidden again
    await expect(filtersPage.resetButton).toBeHidden();
  });

});