import { Page } from "@playwright/test"


export class HomepageRecommendedProducts {

    readonly page: Page

    constructor(page: Page){
        this.page = page
    }

async addRecommendedProductsToCart(index: number){
    const recommendedProduct = this.page.locator('#recommended-item-carousel .fa-shopping-cart').nth(index)
    
    await this.page.locator('#recommended-item-carousel').scrollIntoViewIfNeeded()
    await recommendedProduct.click()
    
    }
}