import { Page } from "@playwright/test"


export class SearchProduct {

    readonly page: Page

    constructor(page: Page){
        this.page = page
    }

    async searchProduct(){
        await this.page.getByPlaceholder('Search Product').pressSequentially('tshirt', {delay: 150})
        await this.page.getByRole('button').locator('.fa-search').click()

    }

}