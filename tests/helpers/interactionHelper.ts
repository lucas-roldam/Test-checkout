import { expect } from '@playwright/test';
import type { Locator, Page } from '@playwright/test';
import { createLogger } from './logger';

export class UIActions {
    private readonly logger = createLogger('UIActions');

    constructor(private page: Page) {}

    private isLocator(selector: any): selector is Locator {
        return typeof selector.fill === 'function';
    }

    public async fillInput(selector: Locator | { objectSelector: Locator, text: string }[], text?: string) {
        if (this.isLocator(selector)) {
            if (!text) {
                this.logger.error('Texto não informado para o preenchimento do campo.', { selector });
                throw new Error('Nenhum texto foi informado para preenchimento do campo.');
            }

            this.logger.info('Preenchendo campo com texto informado.');
            await selector.fill(text);
        } else if (Array.isArray(selector)) {
            for (const { objectSelector, text } of selector) {
                this.logger.info('Preenchendo campo listado na operação em lote.');
                await objectSelector.fill(text);
            }
        } else {
            this.logger.warn('Selector fornecido não é um Locator nem uma lista de seletores. Operação ignorada.');
        }
    }

    public async clickOnElement(selector: Locator | Locator[]) {
        if ('click' in selector && typeof selector.click === 'function') {
            this.logger.info('Clicando em elemento único.');
            await selector.first().click();
        } else if (Array.isArray(selector)) {
            for (const element of selector) {
                this.logger.info('Clicando em elementos em lote.');
                await element.first().click();
            }
        } else {
            this.logger.warn('Nenhum elemento clicável foi identificado.');
        }
    }

    public async waitElementBeVisible(selector: Locator | Locator[], waitingTime: number = 5000) {
        if ('waitFor' in selector && typeof selector.waitFor === 'function') {
            this.logger.info(`Aguardando elemento único ficar visível por até ${waitingTime}ms.`);
            await selector.first().waitFor({ state: 'visible', timeout: waitingTime });
        } else if (Array.isArray(selector)) {
            for (const element of selector) {
                this.logger.info(`Aguardando elemento de lista ficar visível por até ${waitingTime}ms.`);
                await element.first().waitFor({ state: 'visible', timeout: waitingTime });
            }
        } else {
            this.logger.warn('Não foi possível aguardar visibilidade: seletor inválido.');
        }
    }

    public async verifyIfIsVisible(selector: Locator) {
        this.logger.info('Verificando se elemento está visível.');
        await this.waitElementBeVisible(selector);
        return await selector.isVisible();
    }

    public async checkElementCheckbox(selector: Locator | Locator[]) {
        if ('check' in selector && typeof selector.check === 'function') {
            this.logger.info('Marcando checkbox único.');
            await selector.check();
        } else if (Array.isArray(selector)) {
            for (const element of selector) {
                this.logger.info('Marcando checkbox em lista.');
                await element.check();
            }
        } else {
            this.logger.warn('Seletor inválido para operação de checkbox.');
        }
    }

    public async verifyUrl(pageName: string) {
        this.logger.info(`Validando URL com o padrão informado: ${pageName}`);
        await this.page.waitForURL(new RegExp(`/${pageName}(\\?.*)?$`));
    }

    public async verifyElementText(
        selector: Locator | { objectSelector: Locator, text: string }[],
        text?: string
    ) {
        if ('textContent' in selector && typeof selector.textContent === 'function') {
            if (!text) {
                this.logger.error('Texto esperado não informado para validação.', { selector });
                throw new Error('É necessário informar um texto esperado para validação.');
            }

            this.logger.info('Validando texto de elemento único.');
            await expect(selector).toHaveText(text);
        } else if (Array.isArray(selector)) {
            for (const { objectSelector, text } of selector) {
                this.logger.info('Validando texto de elementos em lote.');
                await expect(objectSelector).toHaveText(text);
            }
        } else {
            this.logger.warn('Seletor inválido informado para validação de texto.');
        }
    }

    public async verifyIfElementIsDisabled(selector: Locator | Locator[]) {
        if ('isDisabled' in selector && typeof selector.isDisabled === 'function') {
            this.logger.info('Validando se elemento único está desabilitado.');
            await expect(selector).toBeDisabled();
        } else if (Array.isArray(selector)) {
            for (const element of selector) {
                this.logger.info('Validando se elementos em lote estão desabilitados.');
                await expect(element).toBeDisabled();
            }
        } else {
            this.logger.warn('Seletor inválido informado para validação de disabled.');
        }
    }

    public async selectOption(selector: Locator | { objectSelector: Locator, value: string }[], value?: string) {
        if ('selectOption' in selector && typeof selector.selectOption === 'function') {
            if (!value) {
                this.logger.error('Valor não informado para seleção de opção.', { selector });
                throw new Error('É necessário informar o valor que será selecionado.');
            }

            this.logger.info('Selecionando opção em elemento único.');
            await selector.selectOption(value);
        } else if (Array.isArray(selector)) {
            for (const { objectSelector, value } of selector) {
                this.logger.info('Selecionando opções para lista de elementos.');
                await objectSelector.selectOption(value);
            }
        } else {
            this.logger.warn('Seletor inválido para operação de seleção de opção.');
        }
    }
}
