import { type Page, type Locator } from '@playwright/test';

export class TableFiltersPage {
  readonly page: Page;
  readonly resetButton: Locator;
  readonly languageAny: Locator;
  readonly languageJava: Locator;
  readonly levelBeginner: Locator;
  readonly levelIntermediate: Locator;
  readonly levelAdvanced: Locator;
  readonly minEnrollments: Locator;
  readonly tableRows: Locator;

  constructor(page: Page) {
    this.page = page;
    this.resetButton = page.locator('button:has-text("Reset")');
    this.languageAny = page.locator('label:has-text("Any")');
    this.languageJava = page.locator('label:has-text("Java")');
    this.levelBeginner = page.locator('label:has-text("Beginner")');
    this.levelIntermediate = page.locator('label:has-text("Intermediate")');
    this.levelAdvanced = page.locator('label:has-text("Advanced")');
    this.minEnrollments = page.locator('#min-enrollments');
    this.tableRows = page.locator('table tbody tr');
  }

  async goto(): Promise<void> {
    await this.page.goto('https://practicetestautomation.com/practice-test-table/');
  }

  async selectLanguage(language: string): Promise<void> {
    await this.page.locator(`label:has-text("${language}")`).click();
  }

  async clickReset(): Promise<void> {
    await this.resetButton.click();
  }
}