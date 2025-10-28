import { test } from '@playwright/test';
import { productsPath } from '../../data/productsData';
import { Checkout } from '../../helpers/checkoutHelper';
import { createClientData } from '../../factories/clientFactory';
import { localCreditCardData, localSecondCreditCardData, coupon } from '../../data/billingData';

const testsScenarios = [
  {testTitle: 'CT 01 - Pagamento Valor Unico', productPath: productsPath.valorUnico},
  {testTitle: 'CT 02 - Pagamento Valor único sem endereço', productPath: productsPath.valorUnicoSemEndereco, noAddressCheckout: true},
  {testTitle: 'CT 03 - Pagamento Valor único + Parcelado no cartão', productPath: productsPath.valorUnico, cardInstallments: true},
  {testTitle: 'CT 04 - Pagamento Valor único + Cupom', productPath: productsPath.valorUnicoCupom, hasCoupon: true},
  {testTitle: 'CT 05 - Pagamento Valor Unico + Co-seller', productPath: productsPath.valorUnicoCoSeller},
  {testTitle: 'CT 06 - Pagamento Valor Unico + Order Bump Único', productPath: productsPath.valorUnicoComOrderBumpUnico, orderBump: true},
  {testTitle: 'CT 07 - Pagamento Valor Unico + Order Bump Assinatura', productPath: productsPath.valorUnicoComOrderBumpAssinatura, orderBump: true},
  {testTitle: 'CT 08 - Pagamento Valor Unico + Afiliado', productPath: productsPath.valorUnicoAfiliado},
  {testTitle: 'CT 09 - Pagamento Valor Unico Evento', productPath: productsPath.valorUnicoEvento, isEvent: true},
  {testTitle: 'CT 10 - Pagamento Valor Unico + Dois cartões', productPath: productsPath.valorUnico, twoCards: true},
  {testTitle: 'CT 11 - Pagamento Valor Unico + Dois cartões + Parcelado nos cartões', productPath: productsPath.valorUnico, twoCards: true, cardInstallments: true},
];

testsScenarios.forEach(({ testTitle, productPath, noAddressCheckout = false, cardInstallments = false, hasCoupon = false, twoCards = false, orderBump = false, isEvent = false }) => {
  test(testTitle, async ({ page }) => {
    test.setTimeout(60000);
    const checkout = new Checkout(page);
    const client = await createClientData();
  
    await checkout.navigateToProductCheckout(productPath);
    isEvent && await checkout.fillEventPreCheckout();
    await checkout.fillPersonalData(client);

    !noAddressCheckout && await checkout.fillAddress(client);
    hasCoupon && await checkout.addCoupon(coupon);

    if(twoCards) {
      await checkout.selectPaymentMethod('twoCards');
      await checkout.fillSecondCreditCard(localSecondCreditCardData);
    };
    await checkout.fillOneCreditCard(localCreditCardData, cardInstallments);

    orderBump && await checkout.addOrderBump();
    await checkout.buyProduct();
  });
});