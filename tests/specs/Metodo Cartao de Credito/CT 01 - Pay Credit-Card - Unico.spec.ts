import { test } from '@playwright/test';
import percySnapshot from '@percy/playwright';
import * as helpers from '../../helpers/helpers';
import { fillForm, navigateToPaymentPage, clickBuyNowButton, verifyThankYouPageValue, fillCreditCardForm } from '../../helpers/helpers';

test('Pagamento Valor único', async ({ page }) => {
  const paymentId = '35008';
  const expectedValue = 'R$ 20,00';

  // Carregando o checkout
  await navigateToPaymentPage(page, paymentId);
  
  // Preenchendo dados
  await fillForm(page);

  // Realizando compra
  await fillCreditCardForm(page);
  await clickBuyNowButton(page);
  
  // Verificando o valor na página de agradecimento
  await verifyThankYouPageValue(page, expectedValue);
  await percySnapshot(page, 'Pagina de obrigado PIX');
});
