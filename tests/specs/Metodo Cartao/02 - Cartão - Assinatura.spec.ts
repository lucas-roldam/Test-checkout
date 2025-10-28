import { test } from '@playwright/test';
import { productsPath } from '../../data/productsData';
import { Checkout } from '../../helpers/checkoutHelper';
import { createClientData } from '../../factories/clientFactory';
import { localCreditCardData, localSecondCreditCardData, coupon } from '../../data/billingData';

const testsScenarios = [
  {testTitle: 'CT 01 - Pagamento Assinatura', productPath: productsPath.assinatura},
  {testTitle: 'CT 02 - Pagamento Assinatura sem endereço', productPath: productsPath.assinaturaSemEndereco, noAddressCheckout: true},
  {testTitle: 'CT 03 - Pagamento Assinatura + Parcelado no cartão', productPath: productsPath.assinatura, cardInstallments: true},
  {testTitle: 'CT 04 - Pagamento Assinatura + Cupom', productPath: productsPath.assinaturaCupom, hasCoupon: true},
  {testTitle: 'CT 05 - Pagamento Assinatura + Co-seller', productPath: productsPath.assinaturaCoSeller},
  {testTitle: 'CT 06 - Pagamento Assinatura + Order Bump Único', productPath: productsPath.assinaturaComOrderBumpUnico, orderBump: true},
  {testTitle: 'CT 07 - Pagamento Assinatura + Order Bump Assinatura', productPath: productsPath.assinaturaComOrderBumpAssinatura, orderBump: true},
  {testTitle: 'CT 08 - Pagamento Assinatura + Afiliado', productPath: productsPath.valorUnicoAfiliado},
  ];

testsScenarios.forEach(({ testTitle, productPath, noAddressCheckout = false, cardInstallments = false, hasCoupon = false, orderBump = false }) => {
  test(testTitle, async ({ page }) => {
    test.setTimeout(60000);
    const checkout = new Checkout(page);
    const client = await createClientData();
  
    await checkout.navigateToProductCheckout(productPath);
    await checkout.fillPersonalData(client);

    !noAddressCheckout && await checkout.fillAddress(client);
    hasCoupon && await checkout.addCoupon(coupon);

    await checkout.fillOneCreditCard(localCreditCardData, cardInstallments);

    orderBump && await checkout.addOrderBump();
    await checkout.buyProduct();
  });
});