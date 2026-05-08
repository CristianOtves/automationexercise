import {test, expect} from '../fixtures/base-test'
import { ProductsListPage } from '../page.objects/plp-page'


test.describe('View products on PLP', async() => {

test('View category products', async({page}) => {
    const plp = new ProductsListPage(page)

    await plp.openPlp()
    await expect(page.locator('.features_items h2').nth(0)).toHaveText('All Products')

    await plp.categoryProducts(0)
    
    await page.getByRole('link', {name: 'Dress'}).click()
    await expect(page.locator('.features_items h2').nth(0)).toHaveText('Women - Dress Products')

    await plp.categoryProducts(1)

    await page.getByRole('link', {name: 'Tshirts'}).click()
    await expect(page.locator('.features_items h2').nth(0)).toHaveText('Men - Tshirts Products')

})

test('View brand products', async({page}) => {
    const plp = new ProductsListPage(page)

    await plp.openPlp()
    await expect(page.locator('.brands_products h2')).toHaveText('Brands')

    await plp.brandProducts(1)
    await expect(page.locator('.features_items h2').nth(0)).toHaveText('Brand - H&M Products')

    await plp.brandProducts(4)
    await expect(page.locator('.features_items h2').nth(0)).toHaveText('Brand - Babyhug Products')

    await plp.brandProducts(7)
    await expect(page.locator('.features_items h2').nth(0)).toHaveText('Brand - Biba Products')
    

})


})