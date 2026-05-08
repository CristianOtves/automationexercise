import {test, expect} from '../fixtures/base-test'
import { ProductsListPage } from '../page.objects/plp-page'
import { ProductDetailsPage } from '../page.objects/pdp-page'


test('Add a product review and submit', async({page}) => {
    const plp = new ProductsListPage(page)
    const pdp = new ProductDetailsPage(page)

    await plp.openPlp()
    await expect(page.locator('.features_items h2').nth(0)).toHaveText('All Products')

    await plp.selectPlpProduct()
    await expect(page.getByRole('button', {name: 'Add to cart'})).toBeVisible()

    await pdp.reviewName()
    await pdp.reviewEmail()
    await pdp.reviewTextbox()

    await page.getByRole('button', {name: 'Submit'}).click()
    await expect(page.locator('#review-form')).toContainText('Thank you for your review.')

})