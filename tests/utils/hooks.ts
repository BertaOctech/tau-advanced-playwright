import { Page } from '@playwright/test';
//import { buildUrl } from './uiUrlBuilder';
import uiPages from '../utils/uiPages';
import BookPage from '../ui/pages/book-page';
import LoginPage from '../ui/pages/login-page';
import ProfilePage from '../ui/pages/profile-page';

async function beforeEach(
  page: Page,
  PageObjectParam: LoginPage|BookPage|ProfilePage,
  targetPage: string,
  params?: Record<any, any>
) {
  await page.goto(uiPages[targetPage]);
  const pageObject = await new PageObjectParam(page);
  return pageObject;
}

export default { beforeEach };
