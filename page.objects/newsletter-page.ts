import { Page } from "@playwright/test"
import { faker } from "@faker-js/faker"


export class Newsletter {

    readonly page: Page

    constructor(page: Page){
        this.page = page
    }

    async newsletter(){
        const randomName = faker.person.fullName().replace(/\s+/g, '')
        const randomEmail = `${randomName}${faker.number.int(99)}@test.com`

        await this.page.getByPlaceholder('Your email address').fill(randomEmail)
        await this.page.locator('.footer-widget').getByRole('button').click()

    }
}