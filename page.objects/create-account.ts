import { Page } from "@playwright/test"
import { faker } from "@faker-js/faker"


export class UserRegister {

    readonly page: Page

    constructor(page: Page){
        this.page = page
    }

async signupPage(){
    await this.page.locator('.nav').getByRole('link', {name: ' Signup / Login'}).click()
}


async registerPage(){
    const randomName = faker.person.fullName().replace(/\s+/g, '')
    const randomEmail = `${randomName}${faker.number.int(99)}@test.com`

    await this.page.getByPlaceholder('Name').fill(randomName)
    await this.page.locator('.signup-form').getByPlaceholder('Email Address').fill(randomEmail)
    await this.page.getByRole('button', {name: 'Signup'}).click()
}

async userDetails(){
    const userAddress = {
        title: 'Mr.',
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        password: `${faker.internet.password()}!`,
        company: faker.company.name(),
        address: faker.location.streetAddress(),
        country: 'United States',
        state: 'California',
        city: 'Los Angeles',
        zipcode: '90210',
        phone: faker.phone.number({ style: 'international' }),
    }

    await this.page.getByLabel('Mr.').click()
    await this.page.locator('#password').fill(userAddress.password)
    await this.page.locator('#days').selectOption('25')
    await this.page.locator('#months').selectOption('5')
    await this.page.locator('#years').selectOption('1985')
    await this.page.getByLabel('Sign up for our newsletter!').click()
    await this.page.getByLabel('Receive special offers from our partners!').click()
    await this.page.locator('#first_name').fill(userAddress.firstName)
    await this.page.locator('#last_name').fill(userAddress.lastName)
    await this.page.locator('#company').fill(userAddress.company)
    await this.page.locator('#address1').fill(userAddress.address)
    await this.page.locator('#country').selectOption(userAddress.country)
    await this.page.locator('#state').fill(userAddress.state)
    await this.page.locator('#city').fill(userAddress.city)
    await this.page.locator('#zipcode').fill(userAddress.zipcode)
    await this.page.locator('#mobile_number').fill(userAddress.phone)
    await this.page.getByRole('button', {name: 'Create Account'}).click()

    return userAddress
}

async userCreation(){
    await this.page.getByRole('link', {name: 'Continue'}).click()
    
}

async existingUserEmail(){
    const randomName = faker.person.fullName().replace(/\s+/g, '')

    await this.page.getByPlaceholder('Name').fill(randomName)
    await this.page.locator('.signup-form').getByPlaceholder('Email Address').fill('cristithetester@gmail.com')
    await this.page.getByRole('button', {name: 'Signup'}).click()
}


}