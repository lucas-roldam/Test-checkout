import { expect, test } from '@playwright/test';
import { UIActions } from '../../helpers/interactionHelper';

test.describe('UIActions helper', () => {
  test('should interact with single elements correctly', async ({ page }) => {
    await page.setContent(`
      <input id="name" />
      <button id="action" onclick="this.dataset.clicked='true'">Click</button>
      <select id="options">
        <option value="">Selecione</option>
        <option value="1">Um</option>
      </select>
      <input type="checkbox" id="agree" />
      <button id="disabled" disabled>Disabled</button>
    `);

    const uiActions = new UIActions(page);
    const nameInput = page.locator('#name');
    const actionButton = page.locator('#action');
    const select = page.locator('#options');
    const checkbox = page.locator('#agree');
    const disabledButton = page.locator('#disabled');

    await uiActions.fillInput(nameInput, 'John Doe');
    await uiActions.clickOnElement(actionButton);
    await uiActions.selectOption(select, '1');
    await uiActions.checkElementCheckbox(checkbox);

    const isVisible = await uiActions.verifyIfIsVisible(actionButton);
    await uiActions.verifyIfElementIsDisabled(disabledButton);

    await expect(nameInput).toHaveValue('John Doe');
    await expect(actionButton).toHaveAttribute('data-clicked', 'true');
    await expect(select).toHaveValue('1');
    await expect(checkbox).toBeChecked();
    expect(isVisible).toBeTruthy();
  });

  test('should interact with element arrays', async ({ page }) => {
    await page.setContent(`
      <input id="first" />
      <input id="second" />
      <div>
        <button class="batch" onclick="this.dataset.clicked='true'">A</button>
        <button class="batch" onclick="this.dataset.clicked='true'">B</button>
      </div>
    `);

    const uiActions = new UIActions(page);
    const inputs = [
      { objectSelector: page.locator('#first'), text: 'Primeiro' },
      { objectSelector: page.locator('#second'), text: 'Segundo' },
    ];

    await uiActions.fillInput(inputs);
    await uiActions.clickOnElement(page.locator('.batch'));

    await expect(page.locator('#first')).toHaveValue('Primeiro');
    await expect(page.locator('#second')).toHaveValue('Segundo');
    await expect(page.locator('.batch').first()).toHaveAttribute('data-clicked', 'true');
    await expect(page.locator('.batch').nth(1)).toHaveAttribute('data-clicked', 'true');
  });

  test('should throw helpful errors when required data is missing', async ({ page }) => {
    await page.setContent('<input id="only" /><select id="no-options"></select>');
    const uiActions = new UIActions(page);
    const loneInput = page.locator('#only');

    await expect(uiActions.fillInput(loneInput)).rejects.toThrow('Nenhum texto foi informado');
    await expect(uiActions.selectOption(page.locator('#no-options'))).rejects.toThrow('É necessário informar o valor');
    await expect(uiActions.verifyElementText(loneInput)).rejects.toThrow('É necessário informar um texto esperado');
  });
});
