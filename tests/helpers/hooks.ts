import { Before, After, Status, setDefaultTimeout } from "@cucumber/cucumber";
const { chromium } = require("@playwright/test");

import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), 'tests/.env') });

setDefaultTimeout(10000);

Before(async function() {
    this.browser = await chromium.launch({ headless: false});
    this.context = await this.browser.newContext({ baseURL: 'http://localhost:3000' });
    this.page = await this.context.newPage();
})
After(async function(scenario) {
    if (scenario.result?.status === Status.FAILED && this.page) {
        const screenshot = await this.page.screenshot();
        await this.attach(screenshot, "image/png");
    }
    await this.page?.close();
    await this.context?.close();
    await this.browser?.close();
});