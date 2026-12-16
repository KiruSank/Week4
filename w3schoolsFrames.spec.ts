import {expect,test} from '@playwright/test'


test('learn to handle frames',async ({page}) => {
    

await page.goto('https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm')

page.on('dialog',async(alert)=>{
let alertType=alert.type()
console.log(alertType)
await alert.accept()

})

await page.frameLocator('iframe[name="iframeResult"]').locator('//button[text()="Try it"]').click()

await expect(page.frameLocator('iframe[name="iframeResult"]').locator('//p[text()="You presses OK"]')).toBeVisible()


})