import {test, expect} from '../fixtures/base-test'
import { ContactUs } from '../page.objects/contact-us-page'


test('Open contact us form and submit it', async({page}) => {

const contact = new ContactUs(page)

await contact.openContactUsForm()
await contact.fillContactUsFormAndSubmit()
await expect(page.locator('.contact-form .alert-success')).toHaveText('Success! Your details have been submitted successfully.')

await page.locator('#form-section').getByRole('link', {name: 'Home'}).click()
await expect(page).toHaveURL('/')

})