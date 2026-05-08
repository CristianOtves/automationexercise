import { Page } from "@playwright/test"


export class ProductsListPage {

    readonly page: Page

    constructor(page: Page){
        this.page = page
    }

    async openPlp(){
        await this.page.locator('.navbar-nav').getByRole('link', {name: 'Products'}).click()
    }


    async selectPlpProduct(){
        await this.page.locator('.features_items').getByRole('link', {name: 'View Product'}).nth(0).click()
    }


    async addProductToCartByIndex(index: number){
        const product = this.page.locator('.features_items .single-products').nth(index)

        await product.hover()
        await product.locator('.overlay-content').getByText('Add to cart').click()
    }

    async categoryProducts(index: number){
        const category = this.page.locator('.fa-plus').nth(index)

        await category.click()
    }

    async brandProducts(index: number){
        const category = this.page.locator('.brands-name').getByRole('link').nth(index)

        await category.click()

    }

}
