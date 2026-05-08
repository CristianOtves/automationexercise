import { Page } from "@playwright/test"


export class TestCasesPage {

    readonly page: Page

    constructor(page: Page){
        this.page = page
    }

    async testCasesPage(){
       await this.page.getByRole('button', {name: 'Test Cases'}).click()
    }

}