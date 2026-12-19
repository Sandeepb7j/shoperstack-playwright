import {Page, Locator} from "@playwright/test"

class profile_management{
    page :Page
    loginButton: Locator
    email : Locator
    pass : Locator
    submit_btn : Locator
    profile_icon :Locator
    my_profile : Locator
    edit_btn : Locator
    first_tf : Locator
    second_tf : Locator
    dob : Locator
    ph : Locator 
    Country : Locator
    state : Locator
    city : Locator
    add_submit_btn : Locator
    calander : Locator
    date : Locator
    logout :Locator


    constructor(page :Page){

        
        this.page = page
        this.loginButton = page.locator('button[id="loginBtn"]')
        this.email = page.locator('input[id="Email"]')
        this.pass = page.locator(' input[id="Password"]')
        this.submit_btn = page.locator('button[id="Login"]')
        this.profile_icon = page.getByRole('button', { name: 'Account Settings' })
        this.my_profile = page.getByText('My Profile', { exact: true })
        this.edit_btn = page.getByText('Edit Profile', { exact: true })
        this.logout = page.getByRole('menuitem', { name: 'Logout' })
        this.first_tf = page.locator('input[id="First Name"]')
        this.second_tf = page.locator('input[id="Last Name"]')
        this.dob = page.getByPlaceholder('mm/dd/yyyy')
        this.calander = page.getByRole('button', { name: /Choose date/ })
        this.ph = page.locator('input[id="Phone Number"]')
        this.Country = page.locator('select[id="Country"]')
        this.state = page.locator('select[id="State"]')
        this.city = page.locator('select[id="City"]')
        this.add_submit_btn = page.locator('button[id="submit"]')
        this.date = page.getByRole('gridcell', { name: '28', exact: true })
    }
}
export default profile_management