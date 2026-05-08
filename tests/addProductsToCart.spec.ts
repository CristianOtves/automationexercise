import {test, expect} from '../fixtures/base-test'
import { ProductsListPage } from '../page.objects/plp-page'
import { ProductDetailsPage } from '../page.objects/pdp-page'
import { CartPage } from '../page.objects/cart-page'


test.describe('Add products to cart and verify quantity', async() => {

    test('Add products to cart', async({page}) => {
        const plp = new ProductsListPage(page)
        const pdp = new ProductDetailsPage(page)

        await plp.openPlp()
        await expect(page.locator('.features_items h2').nth(0)).toHaveText('All Products')

        await plp.addProductToCartByIndex(0)
        await expect(page.locator('#cartModal .text-center').getByText('Your product has been added to cart.')).toBeVisible()

        await pdp.continueShopping()
        
        await plp.addProductToCartByIndex(1)
        
        await pdp.openCart()
        await expect(page.locator('tbody tr')).toHaveCount(2)
    })


    test('Add product with qty=4 and verify if qty=4 on cart page', async({page}) => {
        const plp = new ProductsListPage(page)
        const pdp = new ProductDetailsPage(page)

        await plp.openPlp()
        await expect(page.locator('.features_items h2').nth(0)).toHaveText('All Products')

        await plp.selectPlpProduct()
        await expect(page.getByRole('button', {name: 'Add to cart'})).toBeVisible()

        await pdp.increaseQty()
        await pdp.addToCart()
        
        await pdp.openCart()
        await expect(page.locator('.cart_quantity')).toHaveText('4')

    })

    test('Add products to cart and remove a product', async({page}) => {
        const plp = new ProductsListPage(page)
        const pdp = new ProductDetailsPage(page)
        const cart = new CartPage(page)

        await plp.openPlp()
        await expect(page.locator('.features_items h2').nth(0)).toHaveText('All Products')

        await plp.addProductToCartByIndex(0)
        await expect(page.locator('#cartModal .text-center').getByText('Your product has been added to cart.')).toBeVisible()

        await pdp.continueShopping()
        
        await plp.addProductToCartByIndex(1)
        
        await pdp.openCart()
        await expect(page.locator('tbody tr')).toHaveCount(2)

        await cart.deleteProductFromCart()
        await expect(page.locator('tbody tr')).toHaveCount(1)

    })
    
})
