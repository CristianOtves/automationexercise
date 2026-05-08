import {test, expect} from '../fixtures/base-test'
import { ProductsListPage } from '../page.objects/plp-page';
import { SearchProduct } from '../page.objects/search-product';
import { ProductDetailsPage } from '../page.objects/pdp-page'
import { UserRegister } from '../page.objects/create-account';
import { UserLogin } from '../page.objects/login-account-page';

test.describe('Search products, add to cart and verify', async() => {

test('Open PLP and perform a product search', async({page}) => {
    const plp = new ProductsListPage(page)
    const search = new SearchProduct(page)

    await plp.openPlp()
    await expect(page.locator('.features_items h2').nth(0)).toHaveText('All Products')

    await search.searchProduct()
    
    const products = page.locator('.features_items .col-sm-4');
    await expect(products).toHaveCount(6)
})

test('Add products to cart from search results page', async({page}) => {
    const plp = new ProductsListPage(page)
    const search = new SearchProduct(page)
    const pdp = new ProductDetailsPage(page)
    const newAccount = new UserRegister(page)
    const input = new UserLogin(page)

    await plp.openPlp()
    await expect(page.locator('.features_items h2').nth(0)).toHaveText('All Products')

    await search.searchProduct()
    
    const products = page.locator('.features_items .col-sm-4');
    await expect(products).toHaveCount(6)

    await plp.addProductToCartByIndex(0)
    await pdp.continueShopping()

    await plp.addProductToCartByIndex(1)
    await pdp.continueShopping()

    await plp.addProductToCartByIndex(2)
    await pdp.continueShopping()

    await plp.addProductToCartByIndex(3)
    await pdp.continueShopping()

    await plp.addProductToCartByIndex(4)
    await pdp.continueShopping()

    await plp.addProductToCartByIndex(5)
    await pdp.openCart()

    await expect(page.locator('tbody tr')).toHaveCount(6)

    await newAccount.signupPage()
    await expect(page).toHaveURL(/login/)
    
    
    await input.correctLoginCredentials()
    await expect(page.locator('.navbar-nav').getByRole('link', {name: ' Logout'})).toHaveText('Logout')

    await page.locator('.navbar-nav').getByText('Cart').click()
    await expect(page.locator('tbody tr')).toHaveCount(6)

})

})