import { test, expect, BrowserContext, Page } from '@playwright/test';
import { validateLanguageOnCheckout } from '../../helpers/helpers_translates';
import { navigateToPaymentPage } from '../../helpers/helpers';
import countryConfigs from '../../data/languageCountry/countryConfigs_off';

const validLanguages = ['pt', 'en', 'es', 'jp', 'fr', 'de'];

test.describe('Validação de idioma no checkout', () => {
  let context: BrowserContext;
  let page: Page;

  test.beforeEach(async ({ browser }) => {
    context = await browser.newContext();
    page = await context.newPage();
    await navigateToPaymentPage(page, '4414?ch_id=1608&b_id_1=9253');
  });


  test.afterEach(async () => {
    await context.close();
  });

  // Executa um teste para cada configuração presente em countryConfigs
  countryConfigs.forEach(({ country, selector, languageAlias }) => {
    test(`Deve exibir corretamente os textos do idioma (${languageAlias}) ao selecionar ${country}`, async () => {
      const finalAlias = validLanguages.includes(languageAlias) ? languageAlias : 'pt';
      await validateLanguageOnCheckout(page, finalAlias, selector);
    });
  });
});