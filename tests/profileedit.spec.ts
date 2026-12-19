import { test, expect } from '@playwright/test';
import profile from "../POM/editprofile"
import profile_mng from "../DDT/editprofile.json"

test('profile_mng', async ({page}) => {
    let prf = new profile(page)
    let url = profile_mng.url
    let em = profile_mng.email
    let ps = profile_mng.pass
    let fn = profile_mng.edited_name
    let ln = profile_mng.edited_lastname
    let dd = profile_mng.date_of_birth
     

    await page.goto(url)

    await expect(prf.loginButton).toBeVisible();
    await prf.loginButton.click();

    await expect(prf.email).toBeEditable()
    await prf.email.fill(em)

    await expect(prf.pass).toBeEditable()
    await prf.pass.fill(ps)

    await expect(prf.submit_btn).toBeEnabled()
    await prf.submit_btn.click()

    await expect(prf.profile_icon).toBeEnabled()
    await prf.profile_icon.click()

    await expect(prf.my_profile).toBeEnabled()
    await prf.my_profile.click()

    await expect(prf.edit_btn).toBeEnabled()
    await prf.edit_btn.click()

    await expect(prf.first_tf).toBeEnabled()
    await prf.first_tf.fill(fn)

    await expect(prf.second_tf).toBeEnabled()
    await prf.second_tf.fill(ln)

    await expect(prf.dob).toBeEnabled()
    await prf.calander.click()

    await prf.date.click()
    await prf.calander.click()

    await expect(prf.Country).toBeEnabled
    await page.locator('select[id="Country"]').selectOption({ value: 'India' });

    await expect(prf.Country).toBeEnabled
    await page.locator('select[id="State"]').selectOption({ value: 'Goa' });

    await expect(prf.Country).toBeEnabled
    await page.locator('select[id="City"]').selectOption({ value: 'Panaji' });

    await expect(prf.add_submit_btn).toBeEnabled()
    await prf.add_submit_btn.click()

    await prf.profile_icon.click()

    await expect(prf.logout).toBeEnabled()
    await prf.logout.click()

         


})
