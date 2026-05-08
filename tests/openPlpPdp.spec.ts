import {test, expect} from '../fixtures/base-test'
import { ProductsListPage } from '../page.objects/plp-page'


test('Open PLP', async({page}) => {
    const plp = new ProductsListPage(page)

    await plp.openPlp()
    await expect(page.locator('.features_items h2').nth(0)).toHaveText('All Products')
    await plp.selectPlpProduct()

    await expect(page.getByText('Blue Top')).toBeVisible()
    await expect(page.getByText('Rs. 500')).toBeVisible()
    await expect(page.getByText('Category: Women > Tops')).toBeVisible()
    await expect(page.getByText('Availability: In Stock')).toBeVisible()
    await expect(page.getByText('Condition: New')).toBeVisible()
    await expect(page.getByText('Brand: Polo')).toBeVisible()

})