import { test, expect, BrowserContext, Page } from '@playwright/test';
import * as helpers from '../../helpers/helpers';
import countryConfigs from '../../data/paymentInternational/countryConfigs_Ebanx';

test.describe('Valida pagamento para SENCILLITO - Chile', () => {
  let context: BrowserContext;
  let page: Page;
  const paymentId = '9253';
  const expectedText = '¡Ahora paga tu SENCILLITO!';

  test.beforeEach(async ({ browser }) => {
    context = await browser.newContext();
    page = await context.newPage();
    await helpers.navigateToPaymentPage(page, paymentId);
  });

  test.afterEach(async () => {
    await context.close();
  });

  test('Valida pagamento para SENCILLITO - Chile', async () => {
    await helpers.selectCountry(page, '#country-CL');
    await helpers.fillForm(page);
    await helpers.selectPaymentMethod(page, 'Sencillito');
    await helpers.clickBuyNowButton(page);
    await helpers.verifyThankYouPageTextTitle(page, expectedText);
    await helpers.verifyExternalPaymentAmount(page, 'CLP$');
  });
});
