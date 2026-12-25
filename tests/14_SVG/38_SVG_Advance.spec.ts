import { test, expect, Locator } from '@playwright/test';
import { Locals } from 'express';

const URL = 'https://app.thetestingacademy.com/playwright/widgets/svg';


test('Verify the SVG elements', async ({ page }) => {
    await page.goto(URL);
    // await page.getByRole('button',{name : /Q3 bar/}).click();
    // await page.getByTestId('bar-q3').click();
    await page.getByLabel(/Q3 bar/).click();

    await page.getByRole('radio', { name: '4 stars' }).click();

    await page.pause();




});