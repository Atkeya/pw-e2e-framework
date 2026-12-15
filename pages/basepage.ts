
import { Page, Locator } from '@playwright/test';

export class BasePage {
  protected readonly page: Page; //protected page: Shares the browser page with child classes

  constructor(page: Page) { //constructor: Injects the Playwright Page instance
    this.page = page;
  }

  async navigate(path: string = '/') { //navigate: reusable navigation
    await this.page.goto(path);
  }

  async click(locator: Locator) { //click(): Common click operation
    await locator.click();
  }

  async fill(locator: Locator, value: string) { //fill(): Common input operation
    await locator.fill(value);
  }

  async getText(locator: Locator): Promise<string | null> { //getText(): Retrieves element text
    return await locator.textContent();
  }

  async isVisible(locator: Locator): Promise<boolean> { //isVisible(): Checks element visibility
    return await locator.isVisible();
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('domcontentloaded');
  }
}
