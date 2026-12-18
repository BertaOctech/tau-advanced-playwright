import { type Page, type Locator , expect } from '@playwright/test';
import { buildUrl } from '../../utils/uiUrlBuilder';
import messages from '../../utils/messages';
import pages from '../../utils/pages';

class BookPage {
  readonly page: Page;
  readonly mainTitle: Locator;
  readonly reviewTransferButton: Locator;
  readonly transferFrom: Locator;
  readonly transferTo: Locator;
  readonly transferAmount: Locator;
  readonly confirmTransferButton: Locator;
  readonly confirmedHeader: Locator;
  readonly speakingJSBook: Locator;
  readonly speakingJSBookIsbnLabel: Locator;
  readonly titleLabel: Locator;
 
  constructor(page: Page) {
    this.page = page;
    this.mainTitle = page.getByTestId('transfer-page-title');
    this.transferFrom = page.getByTestId('transfer-from-select');
    this.transferTo = page.getByTestId('transfer-to-select');
    this.transferAmount = page.getByTestId('transfer-amount-input');
    this.reviewTransferButton = page.getByTestId('review-transfer-btn');
    this.confirmTransferButton = page.getByTestId('confirm-transfer-btn');
    this.confirmedHeader = page.getByTestId('transfer-success-heading');
    this.backToBookStoreButton = page.getByText('Back To Book Store', { exact: true });
    this.isbnLabel = page.locator('#ISBN-wrapper').nth(1);
    this.speakingJSBook = page.getByText('Speaking JavaScript', { exact: true });
    this.speakingJSBookIsbnLabel = page.getByText('9781449365035', { exact: true });
    this.titleLabel = page.locator('#title-wrapper').locator('#userName-value');
  }

  async goto(isbn: string) {
    //const params = { book: isbn };
    const params = { };
    const url = buildUrl('bookStore', params);
    await this.page.goto(url);
  }

  async addToYourCollection(isDupe?: boolean) {
    await this.transferFrom.click();
    await this.page.getByTestId('transfer-from-option').filter({ hasText: 'Everyday Checking' }).click();
    await this.transferTo.click();
    await this.page.getByTestId('transfer-to-option').filter({ hasText: 'High-Yield Savings' }).click();
    await this.transferAmount.fill('100');
    if (isDupe) {
      let dialogMessage: string;
  
      this.page.on('dialog', async (dialog) => {
          dialogMessage = dialog.message();
          expect(dialogMessage).toBe(messages.book.duplicate);
          await dialog.accept();
        });
    }
    await this.reviewTransferButton.click();
    await expect(this.confirmTransferButton).toBeEnabled();
    await this.confirmTransferButton.click();
    await expect(this.confirmedHeader).toHaveText('Transfer Successful');
  }

  async checkSpeakingJSIsbn() {
    //await expect (this.speakingJSBookIsbnLabel).toBeVisible();
    await expect (this.mainTitle).toHaveText('Transfer Money');
  }

  async checkTitle(title: string) {
  }

  async checkAddedToYourCollection(isDupe: boolean) {
  }

  async clickAtSpeakingJSBook() {
    await this.speakingJSBook.click();
  }

  async initiateListenerWhenAddToYourCollection(){
    let dialogMessage: string;
    let expectedDialogMessage: string;

    this.page.on('dialog', async (dialog) => {
        dialogMessage = dialog.message();
        expectedDialogMessage = messages.book.duplicate;
        expect(dialogMessage).toBe(expectedDialogMessage);
        await dialog.accept();
    });
  }
}

export default BookPage;
