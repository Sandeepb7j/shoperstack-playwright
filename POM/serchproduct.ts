import {Page, Locator} from "@playwright/test"
class product_search {
    page : Page
    loginButton: Locator
    first_tf :Locator
    second_tf :Locator
    submit_btn :Locator
    searchbar : Locator
    searchButton : Locator


    constructor(page:Page){
        
        this.page = page
        this.loginButton = page.locator('button[id="loginBtn"]')
        this.first_tf = page.locator('input[id="Email"]')
        this.second_tf = page.locator('input[id="Password"]')
        this.submit_btn = page.locator('button[id="Login"]')
        this.searchbar = page.locator('input[id="search"]')
        this.searchButton = page.locator('[id="searchBtn"]');

    }

}
export default product_search