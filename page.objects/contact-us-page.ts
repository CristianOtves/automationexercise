import { Page } from "@playwright/test"
import { faker } from "@faker-js/faker"


export class ContactUs {

    readonly page: Page

    constructor(page: Page){
        this.page = page
    }

async openContactUsForm(){
    await this.page.getByText('Contact us').click()
    await this.page.getByPlaceholder('Your Message Here').isVisible()

}

async fillContactUsFormAndSubmit(){
    const fullName = faker.person.fullName()
    const emailAddress = `${fullName}${faker.number.int(99)}@domain.com`
    const emailAddressTrim = emailAddress.replace(/\s+/g, '')

    await this.page.getByPlaceholder('Name').fill(fullName)
    await this.page.getByPlaceholder('Email', {exact: true}).fill(emailAddressTrim)
    await this.page.getByPlaceholder('Subject').fill('Hello there!')
    await this.page.getByPlaceholder('Your Message Here').fill('Lorem ipsum dolor sit amet consectetur adipiscing elit.')
    await this.page.waitForTimeout(500)

    this.page.once('dialog', async dialog => {
    console.log('Dialog message:', dialog.message());
    await dialog.accept()
    })

    
    await this.page.locator('#contact-us-form [value="Submit"]').click()
    

}

}