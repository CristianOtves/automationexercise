import { Page } from "@playwright/test"


export class CartPage {

    readonly page: Page

    constructor(page: Page){
        this.page = page
    }

    async goToCheckout(){
        await this.page.getByText('Proceed To Checkout').click()
    }

    async registerLogin(){
        await this.page.locator('#checkoutModal').getByRole('link', {name: 'Register / Login'}).click()
    }

    async deleteProductFromCart(){
        await this.page.locator('.cart_quantity_delete').nth(0).click()
    }

}