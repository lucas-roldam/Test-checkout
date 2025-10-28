import { test } from '@playwright/test';
import percySnapshot from '@percy/playwright';
import * as helpers from '../../helpers/helpers';
import { fillForm, navigateToPaymentPage, selectPaymentMethodPix, clickBuyNowButton, verifyThankYouPageValue } from '../../helpers/helpers';

test('Pagamento Valor único', async ({ page }) => {
  const paymentId = '9253';
  const expectedValue = 'R$ 20,00';

  // Carregando o checkout
  await navigateToPaymentPage(page, paymentId);
  
  // Preenchendo dados
  await helpers.selectCountry(page, '#country-BR');
  await fillForm(page);

  // Realizando compra
  await helpers.selectPaymentMethod(page, 'PIX');
  await clickBuyNowButton(page);
  
  // Verificando o valor na página de agradecimento
  await verifyThankYouPageValue(page, expectedValue);
  await percySnapshot(page, 'Pagina de obrigado PIX');
});
