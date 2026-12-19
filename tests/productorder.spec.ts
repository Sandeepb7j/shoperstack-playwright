import { test, expect } from '@playwright/test';
import order from '../POM/productorder'
import product from '../DDT/productorder.json'

test('order_the_product', async ({ page }) => {

    let otp = new order(page)
    let url = product.url
    let email = product.email
    let pass = product.pass

    await page.goto(url)

    await expect(otp.loginButton).toBeVisible();
    await otp.loginButton.click();
    
    await expect(otp.first_tf).toBeEditable()
    await otp.first_tf.fill(email)

    await expect(otp.second_tf).toBeEditable()
    await otp.second_tf.fill(pass)

    await expect(otp.submit_btn).toBeEnabled()
    await otp.submit_btn.click()

    await expect(otp.electronic).toBeEnabled()
    await   otp.electronic.click()

    await expect(otp.laptops).toBeEnabled()
    await   otp.laptops.click()

    await expect(otp.add_to_cart).toBeEnabled()
    await otp.add_to_cart.click()

    await expect(otp.buy_now).toBeEnabled()
    await otp.buy_now.click()

    await expect(otp.view_cart).toBeEnabled()
    await otp.view_cart.click()

    await expect(otp.buy_now_2).toBeEnabled()
    await otp.buy_now_2.click()

    await expect(otp.checked).toBeEnabled()
    await otp.checked.check()

    await expect(otp.proced).toBeEnabled()
    await otp.proced.click()
    
    await expect(otp.COD).toBeEnabled()
    await otp.COD.check()

    await expect(otp.proced_2).toBeEnabled()
    await otp.proced_2.click()
    
})