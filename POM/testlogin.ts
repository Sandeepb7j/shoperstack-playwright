import {Page, Locator} from "@playwright/test"
class testlogin{
    page: Page
    username_tf: Locator
    password_tf: Locator
    submit_btn: Locator

    constructor(page: Page){
        this.page = page
        this.username_tf = page.locator('input[id="username"]')
        this.password_tf = page.locator('input[id="password"]')
        this.submit_btn = page.locator('button[id="submit"]')
    }
}
export default testlogin