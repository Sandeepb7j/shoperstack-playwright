import {Page, Locator} from "@playwright/test"
class order{
     page : Page
    loginButton: Locator
    first_tf :Locator
    second_tf :Locator
    submit_btn :Locator
    electronic : Locator
    laptops :Locator
    add_to_cart :Locator
    buy_now :Locator
    view_cart :Locator
    buy_now_2 :Locator
    checked : Locator
    proced : Locator
    COD :Locator
    proced_2 :Locator

    constructor(page :Page){
        this.page = page
        this.loginButton = page.locator('button[id="loginBtn"]')
        this.first_tf = page.locator('input[id="Email"]')
        this.second_tf = page.locator('input[id="Password"]')
        this.submit_btn = page.locator('button[id="Login"]')
        this.electronic = page.locator('a[id="electronics"]')
        this.laptops = page.locator('li a[href="/sub-category/laptop"]')
        this.add_to_cart = page.locator('img[alt="Dell Inspiron 3525 Laptop"]')
        this.buy_now = page.locator('button[id="Add To Cart"]')
        this.view_cart = page.locator('a[id="cart"]')
        this.buy_now_2 = page.locator('button[id="buynow_fl"]')
        this.checked = page.locator('input[id="194783"]')
        this.proced = page.getByRole('button', { name: 'Proceed' })
        this.COD = page.getByLabel('Cash On Delivery (COD)')
        this.proced_2 = page.getByRole('button', { name: 'Proceed' })
    }
}
export default order