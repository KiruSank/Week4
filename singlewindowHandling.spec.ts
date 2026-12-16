import {test,expect} from "@playwright/test"


test('learn sequential way of handling windows',async ({page,context}) => {

await page.goto('https://www.leafground.com/window.xhtml')

let childWindow=context.waitForEvent('page')

await page.locator('//span[text()="Open"]').click()

let childPage = await childWindow

await childPage.locator('#email').fill('kriths.sk@gmail.com')
await childPage.locator('#message').fill('Playwright window handling')


//print the title of child page

let childPageTitle=await childPage.title()
console.log(childPageTitle);

//print the title of main page

let pageTitle=page.title()
console.log(pageTitle);


})