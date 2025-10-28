import { test, expect } from '@playwright/test';

// Helper functions for common actions
const clickElement = async (page: any, selector: any) => {
  const element = typeof selector === 'string' ? page.locator(selector) : selector;
  await element.waitFor({ state: 'visible' });
  await element.click();
};

const fillElement = async (page: any, selector: any, text: any) => {
  const element = typeof selector === 'string' ? page.locator(selector) : selector;
  await element.waitFor({ state: 'visible' });
  await element.fill(text);
  await expect(element).toHaveValue(text);
};

const assertVisible = async (page: any, selector: any) => {
  const element = typeof selector === 'string' ? page.locator(selector) : selector;
  await expect(element).toBeVisible();
};

const assertText = async (page: any, selector: any, expectedText: any) => {
  const element = typeof selector === 'string' ? page.locator(selector) : selector;
  await expect(element).toHaveText(expectedText);
};

const formDataAddress = {
  address1:   'Rua Pedro Alexandrino Assunção',
  address2:   'Rua da Clinica Habilitar',
  city:       'Iguatu',
  region:     'Ceará',
  postalCode: '63508564',
};

test.use({ video: 'on' });

test('Cenário de teste', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  
  await page.goto('http://localhost:3000/446?fn=Douglas%2520da%2520Silva%2520ROcha&ph=%2B5588997107245&em=douglas@gmail.com&document=05815898317', {
    waitUntil: 'networkidle'
  });
  await expect(page).toHaveURL('http://localhost:3000/446?fn=Douglas%2520da%2520Silva%2520ROcha&ph=%2B5588997107245&em=douglas@gmail.com&document=05815898317');
  await clickElement(page, page.getByText('Alterar País'));
  await page.waitForSelector('input[placeholder="Buscar país"]', { state: 'visible', timeout: 60000 });
  await clickElement(page, page.locator('#country-PT'));

  await fillElement(page, page.locator('#card_number'), '5200 0000 0000 1096');
  await clickElement(page, page.locator('#card_holder_name'));
  await fillElement(page, page.locator('#card_holder_name'), 'Douglas Rocha');
  await page.locator('#card_month').selectOption("09");
  await page.locator('#card_year').selectOption("2030");
  await page.locator('#card_cvv').fill("123");


  await page.waitForTimeout(4000);  //Esperar um pouco pra dar tempo fazer a request de BIN

  for (const [id, value] of Object.entries(formDataAddress)) {
    await fillElement(page, page.locator(`#${id}`), value);
  }

  await clickElement(page, page.locator('[data-testid="btn-buy-now"]'));

  await page.waitForTimeout(4000); //Esperar um pouco pra dar tempo fazer a request para exibir o iframe

  // pega o input dentro do inner iframe e preenche "1234"
  const challengeInput = page
    .frameLocator('iframe[name="stepup-frame"]')           // outer
    .frameLocator('iframe[name^="cardinal-stepUpIframe"]') // inner
    .locator('input[name="challengeDataEntry"]');

  await challengeInput.fill('1234');

  const challengeButton = page
    .frameLocator('iframe[name="stepup-frame"]')           // outer
    .frameLocator('iframe[name^="cardinal-stepUpIframe"]') // inner
    .locator('input[type="submit"][value="SUBMIT"]');

  await challengeButton.click();

 
});