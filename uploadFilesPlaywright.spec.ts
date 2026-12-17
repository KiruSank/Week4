import {test,expect} from "@playwright/test"

import path from 'path'

test('File upload with input<type="file">',async ({page}) => {

await page.goto('https://www.naukri.com/registration/createAccount')
await page.waitForLoadState('domcontentloaded')
await page.getByText(/I'm experienced/,{exact:true}).click();
await page.locator('(//input[@type="file"])').setInputFiles('__dirname,/Utils/KiruthikasCV.pdf')

})