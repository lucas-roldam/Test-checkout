import { test, expect, BrowserContext, Page } from '@playwright/test';
import {
  fillForm,
  navigateToPaymentPage,
  clickBuyNowButton,
  verifyThankYouPageValue,
  fillCreditCardForm,
  selectCountry, captureRequests, validateRequestGateway, verifyCardlPaymentAmount,
} from '../../helpers/helpers';
import countryConfigs from '../../data/paymentInternational/countryConfigs_Ebanx';

test.describe('Validação países processando com EBANX no checkout', () => {
  let context: BrowserContext;
  let page: Page;
  const paymentId = '9253';
  const expectedValue = 'R$ 20,00';
  const expectedGateway = 'EBANX';

  test.beforeEach(async ({ browser }) => {
    context = await browser.newContext();
    page = await context.newPage();
    await navigateToPaymentPage(page, paymentId);
  });

  test.afterEach(async () => {
    await context.close();
  });

  for (const config of countryConfigs) {
    test(`Valida pagamento para ${config.country}`, async () => {
      // Seleciona o país antes de preencher o formulário
      await selectCountry(page, config.selector);
  
      // Preenchendo dados
      await fillForm(page);
  
      // Preenchendo formulário de cartão
      await fillCreditCardForm(page);
  
      // Captura as requisições de cartão
      const requests = await captureRequests(page, '/api/checkout/card', 'POST');
  
      // Executa o clique no botão "Comprar" e espera pela requisição em paralelo
      const [response] = await Promise.all([
        page.waitForResponse(response =>
          response.url().includes('/api/checkout/card') && response.request().method() === 'POST'
        ),
        clickBuyNowButton(page),
      ]);
  
      // Verifica se a requisição de cartão foi capturada
      expect(requests.length).toBeGreaterThan(0); // Pelo menos uma requisição de cartão foi feita
  
      // Valida o campo "gateway" na requisição de cartão
      validateRequestGateway(requests[0], expectedGateway);


      // Aguarda a finalização da requisição para /payment
      await page.waitForResponse(response =>
        response.url().includes('/api/payment') && response.request().method() === 'POST'
      );

      await verifyCardlPaymentAmount(page, config.sigla);
    });
  }
});