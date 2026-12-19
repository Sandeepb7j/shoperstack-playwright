import {test , expect} from '@playwright/test'
import logindata from "../DDT/useridandpassword.json"
// import logind from "../POM/testlogin"

test('login with multiple user',async ({page}) => {
     for (let data of logindata){
    let url = data.url;
    let email = data.Email;
    let password = data.Password;
    await page.goto(url);
    await page.locator('//*[@id="Email"]').fill(email);
    await page.locator('//*[@id="Password"]').fill(password);
    await page.locator('//*[@id="Login"]/span[1]').click();}

})
