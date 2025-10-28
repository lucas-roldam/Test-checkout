import { test, expect, BrowserContext, Page } from '@playwright/test';
import * as helpers from '../../helpers/helpers';

test.describe('Valida pagamento para SPEI - Mexico', () => {
  let context: BrowserContext;
  let page: Page;
  const paymentId = '9253';
  const expectedText = '¡Ahora paga tu SPEI!';

  test.beforeEach(async ({ browser }) => {
    context = await browser.newContext();
    page = await context.newPage();
    await helpers.navigateToPaymentPage(page, paymentId);
  });

  test.afterEach(async () => {
    await context.close();
  });

  test('Valida pagamento para SPEI - Mexico', async () => {
    await helpers.selectCountry(page, '#country-MX');
    await helpers.fillForm(page);
    await helpers.selectPaymentMethod(page, 'SPEI');
    await helpers.clickBuyNowButton(page);
    await helpers.verifyThankYouPageTextTitle(page, expectedText);
    await helpers.verifyExternalPaymentAmount(page, 'MEX$');
  });
});
