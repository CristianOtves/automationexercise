import { expect, Page } from "@playwright/test"


export class CheckoutPage {

    readonly page: Page

    constructor(page: Page){
        this.page = page
    }

    async orderComment(){
        await this.page.locator('#ordermsg').getByRole('textbox').fill('Lorem ipsum dolor sit amet consectetur adipiscing elit.')
    }

    async placeOrder(){
        await this.page.getByRole('link', {name: 'Place Order'}).click()
    }

    async paymentPage(){
        await this.page.locator('.payment-information [name="name_on_card"]').fill('Jon Doe')
        await this.page.locator('.payment-information [name="card_number"]').fill('4111 1111 1111 1111')
        await this.page.locator('.payment-information [name="cvc"]').fill('737')
        await this.page.locator('.payment-information [name="expiry_month"]').fill('03')
        await this.page.locator('.payment-information [name="expiry_year"]').fill('2030')
        await this.page.getByRole('button', {name: 'Pay and Confirm Order'}).click()

    }

    async downloadInvoice(){
        const downloadInvoiceLink = this.page.getByRole('link' , {name: 'Download Invoice'})
        const invoicePath = await downloadInvoiceLink.getAttribute('href')

        expect(invoicePath).toMatch(/\/download_invoice\/\d+$/)

        const [invoiceResponse] = await Promise.all([
            this.page.waitForResponse(response => response.url().endsWith(invoicePath!)),
            downloadInvoiceLink.click(),
        ])

        expect(invoiceResponse.status()).toBe(200)
        expect(invoiceResponse.ok()).toBeTruthy()
    }

    async deleteAccount(){
        await this.page.getByRole('link' , {name: 'Delete Account'}).click()
    }


}
