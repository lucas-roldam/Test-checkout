import { test, expect, BrowserContext, Page } from '@playwright/test';
import { validateLanguageOnCheckout } from '../../helpers/helpers_translates';
import { navigateToPaymentPage } from '../../helpers/helpers';
import countryConfigs from '../../data/languageCountry/countryConfigs';

// Inicia uma suíte de testes para validar idiomas no checkout
test.describe('Validação de idioma no checkout', () => {
  let context: BrowserContext;
  let page: Page;

  // Antes de cada teste, cria um novo contexto e abre a página de pagamento
  test.beforeEach(async ({ browser }) => {
    context = await browser.newContext();
    page = await context.newPage();
    await navigateToPaymentPage(page, '4414?ch_id=1608&b_id_1=9253');
  });

  // Depois de cada teste, fecha o contexto do navegador
  test.afterEach(async () => {
    await context.close();
  });

  // Para cada configuração de país, cria um teste que valida o idioma
  countryConfigs.forEach(({ country, selector, languageAlias }) => {
    test(`Deve exibir corretamente os textos do idioma (${languageAlias}) ao selecionar ${country}`, async () => {
      // Chama a função auxiliar que valida se os textos do idioma aparecem corretamente
      await validateLanguageOnCheckout(page, languageAlias, selector);
    });
  });
});
