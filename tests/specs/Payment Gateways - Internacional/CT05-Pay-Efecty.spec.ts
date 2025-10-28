import { test, expect, BrowserContext, Page } from '@playwright/test';
import * as helpers from '../../helpers/helpers'; // importa todos os helpers

test.describe('Valida pagamento para Efecty - Colombia', () => {
  let context: BrowserContext;
  let page: Page;
  const paymentId = '9253';

  test.beforeEach(async ({ browser }) => {
    context = await browser.newContext();
    page = await context.newPage();
    await helpers.navigateToPaymentPage(page, paymentId);
  });

  test.afterEach(async () => {
    await context.close();
  });

  test(`Valida pagamento para Efecty - Colombia`, async () => {
    await helpers.selectCountry(page, '#country-CO');
    await helpers.fillForm(page);
    await helpers.selectPaymentMethod(page, 'Efecty');
    await helpers.clickBuyNowButton(page);
    await helpers.verifyThankYouPageTextTitle(page, '¡Ahora paga tu EFECTY!');
    await helpers.verifyExternalPaymentAmount(page, 'COL$');
  });
});
