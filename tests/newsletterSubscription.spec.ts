import {test, expect} from '../fixtures/base-test'
import { Newsletter } from '../page.objects/newsletter-page';
import { ProductsListPage } from '../page.objects/plp-page';
import { ProductDetailsPage } from '../page.objects/pdp-page';


test.describe('Newsletter subscription', async() => {
    
    test('Newsletter subscription from homepage', async({page}) => {
        const subscribe = new Newsletter(page)

        await subscribe.newsletter()
        await expect(page.locator('.footer-widget')).toContainText('You have been successfully subscribed!')

    })

    test('Newsletter subscription from cart page', async({page}) => {
        const subscribe = new Newsletter(page)
        const plp = new ProductsListPage(page)
        const pdp = new ProductDetailsPage(page)

        await plp.openPlp()
        await plp.addProductToCartByIndex(0)
        
        await pdp.openCart()

        await subscribe.newsletter()
        await expect(page.locator('.footer-widget')).toContainText('You have been successfully subscribed!')

    })
})
