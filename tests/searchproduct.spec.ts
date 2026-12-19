import { test, expect } from '@playwright/test';
import product_search from '../POM/serchproduct';
import ps from '../DDT/serchproduct.json'

test('productsearch', async ({ page }) => {

    // Create POM object
    let product = new product_search(page);
    let url = ps.url
    let email = ps.email
    let pass = ps.pass
    let Find = ps.find
    let jenans = ps.find2
    let another = ps.find3


    await page.goto(url)

    await expect(product.loginButton).toBeVisible();
    await product.loginButton.click();
    
    await expect(product.first_tf).toBeEditable()
    await product.first_tf.fill(email)

    await expect(product.second_tf).toBeEditable()
    await product.second_tf.fill(pass)

    await expect(product.submit_btn).toBeEnabled()
    await product.submit_btn.click()

    await expect(product.searchbar).toBeEnabled()
    await product.searchbar.fill(Find)

    await expect(product.searchButton).toBeEnabled()
    await product.searchButton.click()

    await expect(product.searchbar).toBeEnabled()
    await product.searchbar.fill(jenans)

    await expect(product.searchButton).toBeEnabled()
    await product.searchButton.click()

    await expect(product.searchbar).toBeEnabled()
    await product.searchbar.fill(another)

    await expect(product.searchButton).toBeEnabled()
    await product.searchButton.click()
    
});
