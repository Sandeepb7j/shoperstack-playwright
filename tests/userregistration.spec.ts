import {test} from "@playwright/test"
test ('User registration', async({page}) => {
await page.goto("https://www.shoppersstack.com/")
await page.waitForTimeout(2000);
await page.locator('//*[@id="loginBtn"]').click()
await page.waitForTimeout(2000);
await page.getByText('Create Account').click()
await page.waitForTimeout(2000);
await page.locator('//*[@id="First Name"]').fill('Sandeep')
await page.waitForTimeout(2000);
await page.locator('//*[@id="Last Name"]').fill('Prajapati')
await page.waitForTimeout(2000);
await page.locator('//*[@id="Male"]').click()
await page.locator('//*[@id="Phone Number"]').fill('8828249308')
await page.locator('//*[@id="Email Address"]').fill('sandeep99@gmail.com')
await page.locator('//*[@id="Password"]').fill('Sandeep@123')
await page.locator('//*[@id="Confirm Password"]').fill('Sandeep@123')
await page.locator('//*[@id="Terms and Conditions"]').click()
await page.locator('//*[@id="Register"]').click()
})
