import type { Locator, Page } from '@playwright/test';
import { UIActions } from './interactionHelper';
import type { ClientData } from '../factories/clientFactory';
import type { CreditCard } from '../data/billingData';
import { createLogger } from './logger';

export type PaymentMethods = 'card' | 'twoCards' | 'boleto' | 'pix' | 'paypal';

export class Checkout {
    private uiActions: UIActions;

    // Pré-checkout
    private readonly buttonBuyOnPreCheckout: Locator;
    private readonly iconAddTicket: Locator;

    // Dados pessoais
    private readonly inputName: Locator;
    private readonly inputEmail: Locator;
    private readonly inputPhone: Locator;
    private readonly inputDocument: Locator;

    // Endereço
    private readonly inputCep: Locator;
    private readonly inputStreet: Locator;
    private readonly inputNumber: Locator;
    private readonly inputCity: Locator;
    private readonly inputNeightborhood: Locator;
    private readonly inputComplement: Locator;
    private readonly inputDistrict: Locator;

    // Métodos de pagamento
    private readonly buttonCreditCardMethod: Locator;
    private readonly buttonBoletoMethod: Locator;
    private readonly buttonPixMethod: Locator;
    private readonly buttonPaypalMethod: Locator;

    private readonly buttonOneCreditCardMethod: Locator;
    private readonly buttonTwoCreditCardsMethod: Locator;

    private readonly selectBoletoInstallments: Locator;

    // Cartão de crédito
    private readonly inputCardNumber: Locator;
    private readonly inputCardHolderName: Locator;
    private readonly selectCardMonth: Locator;
    private readonly selectCardYear: Locator;
    private readonly inputCardCvv: Locator;
    private readonly selectCardInstallments: Locator;

    private readonly inputFirstAmountField: Locator;
    private readonly inputSecondAmountField: Locator;

    private readonly inputSecondCardNumber: Locator;
    private readonly inputSecondCardHolderName: Locator;
    private readonly selectSecondCardMonth: Locator;
    private readonly selectSecondCardYear: Locator;
    private readonly inputSecondCardCvv: Locator;

    private readonly checkboxReuseCreditCard: Locator;

    // Cupom
    private readonly spanAddCoupon: Locator;
    private readonly inputCoupon: Locator;
    private readonly buttonApllyCoupon: Locator;

    // Checkout
    private readonly divCheckOrderBump: Locator;
    private readonly buttonBuyNow: Locator;
    private readonly paragraphSaleIdAfterSale: Locator;
    private readonly logger = createLogger('Checkout');

    constructor(private page: Page) {
        this.uiActions = new UIActions(page);

        // Pré-checkout
        this.buttonBuyOnPreCheckout = page.getByTestId('buy-button-on-pre-checkout');
        this.iconAddTicket = page.getByTestId('add-ticket-icon');

        // Dados pessoais
        this.inputName = page.locator('#name-field');
        this.inputEmail = page.locator('#email-field');
        this.inputPhone = page.getByTestId('cellphone-input');
        this.inputDocument = page.locator('#document-field');

        // Endereço
        this.inputCep = page.locator('#zipcode-field');
        this.inputStreet = page.locator('#street-field');
        this.inputNumber = page.locator('#number-address-charge');
        this.inputCity = page.locator('#city-field');
        this.inputNeightborhood = page.locator('#neighborhood-field');
        this.inputComplement = page.locator('#complement-field');
        this.inputDistrict = page.locator('#district-field');

        // Métodos de pagamento
        this.buttonCreditCardMethod = page.getByTestId('TAB_CREDIT_CARD');
        this.buttonBoletoMethod = page.getByTestId('TAB_BOLETO');
        this.buttonPixMethod = page.getByTestId('TAB_PIX');
        this.buttonPaypalMethod = page.getByTestId('TAB_PAYPAL');

        this.buttonOneCreditCardMethod = page.getByTestId('one-card-method');
        this.buttonTwoCreditCardsMethod = page.getByTestId('two-cards-method');

        this.selectBoletoInstallments = page.locator('#boleto-installments');

        // Cartão de crédito
        this.inputCardNumber = page.locator('#card_number');
        this.inputCardHolderName = page.locator('#card_holder_name');
        this.selectCardMonth = page.locator('#card_month');
        this.selectCardYear = page.locator('#card_year');
        this.inputCardCvv = page.locator('#card_cvv');
        this.selectCardInstallments = page.locator('#card_installments');

        this.inputFirstAmountField = page.locator('#first-amount-field');
        this.inputSecondAmountField = page.locator('#second-amount-field');

        this.inputSecondCardNumber = page.locator('#second-number-field');
        this.inputSecondCardHolderName = page.locator('#second-holder_name-field');
        this.selectSecondCardMonth = page.locator('#second-month-field');
        this.selectSecondCardYear = page.locator('#second-year-field');
        this.inputSecondCardCvv = page.locator('#second-cvv-field');

        this.checkboxReuseCreditCard = page.getByTestId('checkbox-reuseCreditCardCheckbox');

        // Cupom
        this.spanAddCoupon = page.getByTestId('add-coupon-span');
        this.inputCoupon = page.locator('#coupon-input');
        this.buttonApllyCoupon = page.getByTestId('apply-coupon-button');

        // Checkout
        this.divCheckOrderBump = page.getByTestId('div-check-order-bump');
        this.buttonBuyNow = page.getByTestId('btn-buy-now');
        this.paragraphSaleIdAfterSale = page.getByTestId('sale-id');
    }

    public async navigateToProductCheckout(productPath: string) {
        this.logger.info(`Navigating to product checkout: ${productPath}`);
        await this.page.goto(`${productPath}`);
        await this.page.waitForLoadState('domcontentloaded');
    }

    public async fillEventPreCheckout() {
        try {
            this.logger.info('Attempting to fill pre-checkout event flow.');
            await this.iconAddTicket.first().waitFor({ state: 'visible', timeout: 5000 });
        } catch (error) {
            this.logger.error('Pré-checkout sem ingresso disponível.', error);
            throw new Error('[E007] O produto não possui nenhuma opção de ingresso disponível no pré-checkout.');
        }

        await this.iconAddTicket.first().click();
        await this.buttonBuyOnPreCheckout.click();
    }

    public async fillPersonalData(client: ClientData) {
        this.logger.info('Preenchendo dados pessoais no checkout.');
        await this.uiActions.fillInput([
            {objectSelector: this.inputName, text: client.name},
            {objectSelector: this.inputEmail, text: client.email},
            {objectSelector: this.inputPhone, text: client.phone},
            {objectSelector: this.inputDocument, text: client.document},
        ]);
    }

    public async fillAddress(client: ClientData) {
        this.logger.info('Preenchendo endereço de cobrança.');
        try {
            await this.uiActions.waitElementBeVisible(this.inputCep, 5000);
        } catch (error) {
            this.logger.error('Campos de endereço indisponíveis.', error);
            throw new Error('[E001] Os campos de endereço não estão visiveis ou o produto configurado não possui endereço configurado.');
        }

        await this.uiActions.fillInput(this.inputCep, client.endereco.cep);
        await this.page.waitForTimeout(500);

        await this.uiActions.fillInput([
            {objectSelector: this.inputStreet, text: client.endereco.logradouro},
            {objectSelector: this.inputNumber, text: client.endereco.numero},
            {objectSelector: this.inputCity, text: client.endereco.cidade},
            {objectSelector: this.inputNeightborhood, text: client.endereco.bairro},
            {objectSelector: this.inputComplement, text: client.endereco.complemento},
            {objectSelector: this.inputDistrict, text: client.endereco.estado},
        ]);
    }

    public async addCoupon(couponName: string) {
        this.logger.info(`Aplicando cupom ${couponName} no checkout.`);
        if (!await this.spanAddCoupon.isVisible()) {
            this.logger.warn('Cupom indisponível para o produto.');
            throw new Error('[E008] O produto não possui opção de cupom.');
        };

        await this.spanAddCoupon.click();
        await this.inputCoupon.fill(couponName);
        await this.buttonApllyCoupon.click();

        const spanCouponAplliedName = this.page.locator(`span:has-text("${couponName}")`);

        try {
            await this.uiActions.waitElementBeVisible(spanCouponAplliedName);
        } catch (error) {
            this.logger.error('Falha ao validar aplicação de cupom.', error);
            throw new Error(`[E009] O cupom "${couponName}" não foi aplicado corretamente ou não está visível na tela.`);
        }
    }

    public async addOrderBump() {
        this.logger.info('Adicionando order bump ao pedido.');
        if (!await this.divCheckOrderBump.first().isVisible()) {
            this.logger.warn('Order bump não disponível para o produto.');
            throw new Error('[E006] O produto não possui um order bump disponivel.');
        };
        await this.divCheckOrderBump.first().click();
    }

    private async validarElementosVisiveis(elementosComErro: { element: any, errorMessage: string }[]) {
        for (const { element, errorMessage } of elementosComErro) {
            if (!await element.isVisible()) {
                this.logger.warn(`Validação de elemento falhou: ${errorMessage}`);
                throw new Error(errorMessage);
            }
        }
    }

    public async selectPaymentMethod(selectedMethod: PaymentMethods) {
        this.logger.info(`Selecionando método de pagamento: ${selectedMethod}`);
        switch (selectedMethod) {
            case 'card':
                await this.validarElementosVisiveis([
                    { element: this.buttonCreditCardMethod, errorMessage: '[E002] Botão de cartão de crédito não visível ou indisponível.' },
                    { element: this.inputCardNumber, errorMessage: '[E002] Campo de número do cartão não visível ou indisponível.' }
                ]);
                await this.buttonCreditCardMethod.click();
                break;
    
            case 'twoCards':
                await this.validarElementosVisiveis([
                    { element: this.buttonTwoCreditCardsMethod, errorMessage: '[E005] O campo de dois cartões de crédito não está visível ou indisponível.' }
                ]);
                await this.buttonCreditCardMethod.click();
                await this.buttonTwoCreditCardsMethod.click();
                break;
    
            case 'boleto':
                await this.validarElementosVisiveis([
                    { element: this.buttonBoletoMethod, errorMessage: '[E010] O botão de boleto não está visível ou o método está indisponível.' }
                ]);
                await this.buttonBoletoMethod.click();
                break;
    
            case 'pix':
                await this.validarElementosVisiveis([
                    { element: this.buttonPixMethod, errorMessage: '[E011] O botão de Pix não está visível ou o método está indisponível.' }
                ]);
                await this.buttonPixMethod.click();
                break;
    
            case 'paypal':
                await this.validarElementosVisiveis([
                    { element: this.buttonPaypalMethod, errorMessage: '[E012] O botão de PayPal não está visível ou o método está indisponível.' }
                ]);
                await this.buttonPaypalMethod.click();
                break;
    
            default:
                throw new Error('[E004] O método de pagamento selecionado ainda não foi configurado no Playwright.');
        }
    }

    public async fillOneCreditCard(creditCardData: CreditCard, inInstallments: boolean) {
        this.logger.info(`Preenchendo dados do primeiro cartão. Parcelado: ${inInstallments}`);
        await this.uiActions.fillInput([
            {objectSelector: this.inputCardNumber, text: creditCardData.cardNumber},
            {objectSelector: this.inputCardHolderName, text: creditCardData.cardHolderName},
            {objectSelector: this.inputCardCvv, text: creditCardData.cardCvv},
        ]);
        await this.uiActions.selectOption([
            {objectSelector: this.selectCardMonth, value: creditCardData.cardMonth},
            {objectSelector: this.selectCardYear, value: creditCardData.cardYear},
        ]);

        if(!inInstallments && await this.selectCardInstallments.isVisible()) {
            this.logger.info('Selecionando pagamento à vista quando há campo de parcelas.');
            await this.uiActions.selectOption(this.selectCardInstallments, '1');
        } else if (inInstallments && !await this.selectCardInstallments.isVisible()) {
            this.logger.error('Checkout sem campo de parcelas quando esperado.');
            throw new Error('[E003] O campo de parcelas do cartão não está presente no checkout desse produto.');
        }
    }

    public async fillSecondCreditCard(creditCardData: CreditCard) {
        this.logger.info('Preenchendo dados do segundo cartão.');
        await this.uiActions.fillInput([
            {objectSelector: this.inputSecondCardNumber, text: creditCardData.cardNumber},
            {objectSelector: this.inputSecondCardHolderName, text: creditCardData.cardHolderName},
            {objectSelector: this.inputSecondCardCvv, text: creditCardData.cardCvv},
        ]);
        await this.uiActions.selectOption([
            {objectSelector: this.selectSecondCardMonth, value: creditCardData.cardMonth},
            {objectSelector: this.selectSecondCardYear, value: creditCardData.cardYear},
        ]);
    }

    public async buyProduct() {
        try {
            this.logger.info('Tentando finalizar a compra.');
            await this.buttonBuyNow.click();
            await this.paragraphSaleIdAfterSale.first().waitFor({ state: 'visible', timeout: 60000 });
        } catch (error) {
            this.logger.error('Falha ao finalizar a compra.', error);
            throw new Error(`[E013] Falha ao tentar finalizar a compra. Verifique se o botão "Comprar agora" está visível e se a venda foi concluída corretamente. Detalhes: ${error}`);
        }
    }
}