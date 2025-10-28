import { expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import { userData } from '../data/userData';
import { addressData } from '../data/andress';
import { creditCard } from '../data/creditCard';

// Acessa a url do checkout
export async function navigateToPaymentPage(page: Page, id: string) {
  let url = `http://localhost:3000/${id}`;
  await page.goto(url, { timeout: 60000 });
}

// Faz o preenchimento dos dados pessoais
export async function fillForm(page: Page) {
  await page.locator('#name-field').waitFor();
  await page.locator('#name-field').fill(userData.name);
  await page.locator('#email-field').fill(userData.email);
  await page.locator('.vti__input').fill(userData.phone);
  await page.locator('#document-field').fill(userData.document);
}

// Faz o preenchimento do endereço
export async function fillAddress(page: Page) {
  await page.getByPlaceholder('CEP').fill(addressData.cep);
  await page.getByPlaceholder('Digite o logradouro').waitFor();
  await page.getByPlaceholder('Digite o logradouro').fill(addressData.street);
  await page.getByPlaceholder('Número', { exact: true }).fill(addressData.number);
  await page.getByPlaceholder('Bairro').fill(addressData.neighborhood);
  await page.getByPlaceholder('Complemento do endereço').fill(addressData.complement);
  await page.getByPlaceholder('Cidade').fill(addressData.city);
  await page.getByPlaceholder('Selecione um estado').fill(addressData.state);
}

// Seleciona a opção "PIX"
export async function selectPaymentMethodPix(page: Page) {
  await page.getByRole('button', { name: 'Pix' }).click();
}

// Seleciona a opção "Boleto"
export async function selectPaymentMethodBoleto(page: Page) {
  await page.getByRole('button', { name: 'Boleto' }).click();
}

export async function selectPaymentMethod(page: Page, methodName: string) {
  try {
    await page.getByRole('button', { name: methodName }).click();
  } catch (error) {
    throw new Error(
      `Método de pagamento "${methodName}" não encontrado. Verifique se está disponível para o país selecionado e se a flag "feature_international" está habilitada para métodos internacionais.`
    );
  }
}

// Seleciona a opção "Cartão de Crédito"
export async function fillCreditCardForm(page: Page) {
  await page.locator('#card_number').fill(creditCard.cardNumber);
  await page.locator('#card_holder_name').fill(creditCard.cardHolder);
  await page.locator('#card_month').selectOption(creditCard.cardMonth);
  await page.locator('#card_year').selectOption(creditCard.cardYear);
  await page.locator('#card_cvv').fill(creditCard.cardCVV);
}

// Seleciona a opção do "Bump"
export async function clickDivInHeaderWithText(page: Page, text: string) {
  await page.locator('header', { hasText: text }).locator('div').click();
}

// Seleciona o "Cupom"
export async function applyDiscountCoupon(page: Page, coupon: string) {
  await page.getByText('Adicione um cupom de desconto').click();
  await page.getByPlaceholder('Insira um cupom').fill(coupon);
  await page.getByRole('button', { name: 'Aplicar cupom' }).click();
}

// Seleciona a opção de "Comprar"
export async function clickBuyNowButton(page: Page) {
  await page.locator('#btn_buy').click();
}

// Função genérica para verificar texto no modal de obrigado
async function verifyThankYouPageText(page: Page, selector: string, expectedText: string) {
  const element = await page.waitForSelector(selector, { timeout: 30000 });
  const text = await element.textContent();
  if (text === null) {
    throw new Error(`O texto esperado não foi encontrado para o seletor: ${selector}`);
  }
  expect(text.trim()).toBe(expectedText);
}

// Verifica o "Valor" do produto no modal de obrigado
export async function verifyThankYouPageValue(page: Page, expectedValue: string) {
  await verifyThankYouPageText(page, 'p:has-text("R$")', expectedValue);
}

// Verifica o texto "Frete" no modal de obrigado
export async function verifyThankYouPageValueFreight(page: Page, expectedValueFreight: string) {
  await verifyThankYouPageText(page, 'p:has-text("Frete") + p:has-text("R$")', expectedValueFreight);
}

// Verifica o texto do "Bump - Valor Unico" no modal de obrigado
export async function verifyThankYouPageBumpText(page: Page, expectedText: string) {
  await verifyThankYouPageText(page, 'p:has-text("Bump - Valor Unico")', expectedText);
}

// Verifica o texto "Bump - Assinatura - Mensal" no modal de obrigado
export async function verifyThankYouPageBumpTextSub(page: Page, expectedText: string) {
  await verifyThankYouPageText(page, 'p:has-text("Bump - Assinatura - Mensal")', expectedText);
}

// Verifica texto na pagina de obrigago (dinamico em qualquer lugar da tela)
export async function verifyThankYouPageTextTitle(page: Page, text: string) {
  await expect(page.getByText(text, { exact: true })).toBeVisible({ timeout: 60000 });
}

// Regex para verificar valor ou moeda no campo de valor na tela de obrigado
function escapeRegex(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Verifica valor ou moeda no campo de valor na tela de obrigado
export async function verifyExternalPaymentAmount(page: Page, expectedText: string) {
  const element = page.locator('#amountExternalPayment');
  const safeRegex = new RegExp(escapeRegex(expectedText), 'i');
  await expect(element).toHaveText(safeRegex, { timeout: 60000 });
}

// Verifica valor ou moeda no campo de valor (cartão) na tela de obrigado
export async function verifyCardlPaymentAmount(page: Page, expectedText: string) {
  const element = page.locator('#amountPayCard');
  await page.waitForSelector('#amountPayCard', { state: 'visible', timeout: 60000 });
  const safeRegex = new RegExp(escapeRegex(expectedText), 'i');
  await expect(element).toHaveText(safeRegex, { timeout: 60000 });
}

// Selecionar país no select de países no checkout (passar por parametro o id do país desejado)
export async function selectCountry(page: Page, countrySelector: string): Promise<void> {
  // Abre o seletor de países
  await page.locator('#selectCountryInter').click();

  // Seleciona o país desejado
  await page.locator(countrySelector).click();
}

export async function captureRequests(
  page: Page,
  urlPart: string,
  method: string
): Promise<Request[]> {
  const requests: Request[] = [];

  // Listener para capturar requisições
  page.on('request', (request) => {
    if (request.url().includes(urlPart) && request.method() === method) {
      requests.push(request);
    }
  });

  return requests;
}

export function validateRequestGateway(request: Request, expectedGateway: string) {
  const requestBody = request.postData();
  expect(requestBody).toBeDefined();

  const requestBodyJson = JSON.parse(requestBody!);
  expect(requestBodyJson.gateway).toBe(expectedGateway);
}