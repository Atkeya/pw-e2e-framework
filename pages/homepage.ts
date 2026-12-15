
import { Page, Locator } from '@playwright/test';
import { BasePage } from './basepage';

export class HomePage extends BasePage {
  readonly pageHeading: Locator; //readonly pageHeading: Locator; // Represents the main heading on the homepage
  readonly searchInput: Locator;

  constructor(page: Page) {
    super(page); //Calls the constructor of the BasePage class to initialize the page property

    this.pageHeading = page.locator('h1');
    this.searchInput = page.getByPlaceholder('Search');
  }

  async open() {
    await this.navigate('/');
  }

  async searchProduct(productName: string) {
    await this.searchInput.fill(productName);
    await this.searchInput.press('Enter');
  }
}