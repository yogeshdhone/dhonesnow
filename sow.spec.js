import { test } from '@playwright/test';
import { LoginPage } from '../Page/LoginPage';
import { SowPage } from '../Page/SowPage';
 
test.use({
  viewport: { width: 1200, height: 550 }
});
 
test('Create SOW using POM', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const sowPage = new SowPage(page);
 
  await loginPage.goto();
  await loginPage.login(
    'saishnehe48@gmail.com',
    'Client@8010'
  );
 
  await sowPage.openCreateSow();
  await sowPage.fillSowDetails();
  await sowPage.createMilestone();
});
 
 