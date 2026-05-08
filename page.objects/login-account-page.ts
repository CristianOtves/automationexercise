import { Page } from "@playwright/test"
import { faker } from "@faker-js/faker"


export class UserLogin {

    readonly page: Page

    constructor(page: Page){
        this.page = page
    }

    async incorrectLoginCredentials(){
        const randomName = faker.person.fullName().replace(/\s+/g, '')
        const randomEmail = `${randomName}${faker.number.int(99)}@test.com`
        const randomPassword = `${faker.internet.password()}!`

        await this.page.locator('[action="/login"]').getByPlaceholder('Email Address').fill(randomEmail)
        await this.page.getByPlaceholder('Password').fill(randomPassword)

        await this.page.getByRole('button', {name: 'Login'}).click()

    }

    async correctLoginCredentials(){
        await this.page.locator('[action="/login"]').getByPlaceholder('Email Address').fill('cristithetester@gmail.com')
        await this.page.getByPlaceholder('Password').fill('R@ndompass1')

        await this.page.getByRole('button', {name: 'Login'}).click()
    }

}