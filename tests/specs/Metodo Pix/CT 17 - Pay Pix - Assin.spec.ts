import { test, expect } from '@playwright/test';
import percySnapshot from '@percy/playwright';
import * as helpers from '../../helpers/helpers';
import { fillForm, navigateToPaymentPage, selectPaymentMethodPix, clickBuyNowButton, verifyThankYouPageValue } from '../../helpers/helpers';

test('Pagamento Assinatura', async ({ page }) => {
  const paymentId = '35012';
  const expectedValue = 'R$ 20,00';

  // Carregando o checkout
  await navigateToPaymentPage(page, paymentId);
  
  // Preenchendo dados
  await helpers.selectCountry(page, '#country-BR');
  await fillForm(page);

  // Realizando compra
 await selectPaymentMethodPix(page);
  await clickBuyNowButton(page);
  
  // Verificando o valor na página de agradecimento
  await verifyThankYouPageValue(page, expectedValue);

  await percySnapshot(page, 'Pagina de obrigado PIX');
});