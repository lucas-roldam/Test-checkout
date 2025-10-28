import { expect } from '@playwright/test';
import type { Locator, Page } from '@playwright/test';

export class UIActions {
    constructor(private page: Page) {}

    private isLocator(selector: any): selector is Locator {
        return typeof selector.fill === 'function';
    }

    public async fillInput(selector: Locator | { objectSelector: Locator, text: string }[], text?: string) {
        if (this.isLocator(selector) && text) {
            await selector.fill(text);
        } else if (Array.isArray(selector)) {
            for (const { objectSelector, text } of selector) {
                await objectSelector.fill(text);
            }
        }
    }

    public async clickOnElement(selector: Locator | Locator[]) {
        if ('click' in selector && typeof selector.click === 'function') {
            await selector.first().click();
        } else if (Array.isArray(selector)) {
            for (const element of selector) {
                await element.first().click();
            }
        }
    }

    public async waitElementBeVisible(selector: Locator | Locator[], waitingTime: number = 5000) {
        if ('waitFor' in selector && typeof selector.waitFor === 'function') {
            await selector.first().waitFor({ state: 'visible', timeout: waitingTime });
        } else if (Array.isArray(selector)) {
            for (const element of selector) {
                await element.first().waitFor({ state: 'visible', timeout: waitingTime });
            }
        }
    }

    public async verifyIfIsVisible(selector: Locator) {
        await this.waitElementBeVisible(selector);
        return await selector.isVisible();
    }

    public async checkElementCheckbox(selector: Locator | Locator[]) {
        if ('check' in selector && typeof selector.check === 'function') {
            await selector.check();
        } else if (Array.isArray(selector)) {
            for (const element of selector) {
                await element.check();
            }
        }
    }

    public async verifyUrl(pageName: string) {
        await this.page.waitForURL(new RegExp(`/${pageName}(\\?.*)?$`));
    }

    public async verifyElementText(
        selector: Locator | { objectSelector: Locator, text: string }[],
        text?: string
    ) {
        if ('textContent' in selector && typeof selector.textContent === 'function' && text) {
            await expect(selector).toHaveText(text);
        } else if (Array.isArray(selector)) {
            for (const { objectSelector, text } of selector) {
                await expect(objectSelector).toHaveText(text);
            }
        }
    }

    public async verifyIfElementIsDisabled(selector: Locator | Locator[]) {
        if ('isDisabled' in selector && typeof selector.isDisabled === 'function') {
            await expect(selector).toBeDisabled();
        } else if (Array.isArray(selector)) {
            for (const element of selector) {
                await expect(element).toBeDisabled();
            }
        }
    }

    public async selectOption(selector: Locator | { objectSelector: Locator, value: string }[], value?: string) {
        if ('selectOption' in selector && typeof selector.selectOption === 'function' && value) {
            await selector.selectOption(value);
        } else if (Array.isArray(selector)) {
            for (const { objectSelector, value } of selector) {
                await objectSelector.selectOption(value);
            }
        }
    }
}
