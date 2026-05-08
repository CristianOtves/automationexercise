import { Page } from "@playwright/test"
import { faker } from "@faker-js/faker"


export class ProductDetailsPage {

    readonly page: Page

    constructor(page: Page){
        this.page = page
    }

    async addToCart(){
        await this.page.getByRole('button', {name: 'Add to cart'}).click()
    }


    async openCart(){
        await this.page.locator('#cartModal').getByRole('link', {name: 'View Cart'}).click()
    }

    async continueShopping(){
        await this.page.locator('.modal-content').getByRole('button', {name: 'Continue Shopping'}).click()
    }

    async increaseQty(){
        await this.page.locator('#quantity').clear()
        await this.page.locator('#quantity').fill('4')
    }

    async reviewName(){
        const reviewName = faker.person.fullName()
        
        await this.page.getByPlaceholder('Your Name').fill(reviewName)
    }

    async reviewEmail(){
        const reviewNameEmail = faker.person.fullName().replace(/\s+/g, '')
        const reviewEmail = `${reviewNameEmail}${faker.number.int(99)}@test.com`

        await this.page.locator('#review-form').getByPlaceholder('Email Address').fill(reviewEmail)
    }

    async reviewTextbox(){
        const reviewText = faker.lorem.paragraph()

        await this.page.getByPlaceholder('Add Review Here!').fill(reviewText)
    }



}