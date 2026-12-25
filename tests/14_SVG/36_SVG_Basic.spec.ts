import { test, expect, Locator } from '@playwright/test';
import { Locals } from 'express';

const URL = 'https://www.flipkart.com/search';


test('Verify the SVG elements', async ({ page }) => {
    await page.goto(URL);
    await page.locator("input[name='q']").fill("macmini");
    const svgElements: Locator = await page.locator('svg');
    await svgElements.first().click();

    await page.waitForTimeout(5000);

    const titleResults: Locator = page.locator("//div[contains(@data-id,'CPU') or contains(@data-id,'ACC') or contains(@data-id,'COM') or contains(@data-id,'MP')]/div/a[2]");

    for(let i=0; i< await titleResults.count();i++){
            const title: string | null = await titleResults.nth(i).textContent();
            console.log(title);
        }

    // await page.pause();



});
