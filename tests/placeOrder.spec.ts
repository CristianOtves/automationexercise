import {test, expect} from '../fixtures/base-test'
import { ProductsListPage } from '../page.objects/plp-page'
import { ProductDetailsPage } from '../page.objects/pdp-page'
import { CartPage } from '../page.objects/cart-page'
import { UserRegister } from '../page.objects/create-account'
import { CheckoutPage } from '../page.objects/checkout-page'
import { UserLogin } from '../page.objects/login-account-page'


test.describe('Place order flows', async() => {
test.describe.configure({ mode: 'serial' })

test('Place order with product added from PDP - register during checkout', async({page}) => {
    const plp = new ProductsListPage(page)
    const pdp = new ProductDetailsPage(page)
    const cart = new CartPage(page)
    const create = new UserRegister(page)
    const checkout = new CheckoutPage(page)

    await plp.openPlp()
    await expect(page.locator('.features_items h2').nth(0)).toHaveText('All Products')

    await plp.selectPlpProduct()
    await expect(page.getByRole('button', {name: 'Add to cart'})).toBeVisible()

    await pdp.addToCart()
    await expect(page.locator('#cartModal .text-center').getByText('Your product has been added to cart.')).toBeVisible()
    
    await pdp.openCart()
    await expect(page.getByText('Proceed To Checkout')).toBeVisible()

    await cart.goToCheckout()
    await expect(page.locator('#checkoutModal').getByText('Register / Login account to proceed on checkout.')).toBeVisible()

    await cart.registerLogin()
    await expect(page.getByRole('button', {name: 'Signup'})).toBeVisible()

    await create.registerPage()
    await expect(page.getByLabel('Mr.')).toBeVisible()

    await create.userDetails()
    await expect(page.getByRole('link', {name: 'Continue'})).toBeVisible()

    await create.userCreation()
    await expect(page).toHaveURL('/')

    await page.getByText('Cart').nth(0).click()

    await cart.goToCheckout()
    
    await checkout.orderComment()
    await checkout.placeOrder()
    await expect(page.locator('.payment-information [name="name_on_card"]')).toBeVisible()

    await checkout.paymentPage()
    await expect(page.getByText('Congratulations! Your order has been confirmed!')).toBeVisible()

    await checkout.downloadInvoice()

    await page.getByRole('link', {name: 'Continue'}).click()
    await expect(page).toHaveURL('/')

    await checkout.deleteAccount()
    await expect(page.locator('.title')).toHaveText('Account Deleted!')

    await page.getByRole('link', {name: 'Continue'}).click()
    await expect(page).toHaveURL('/')

})

test('Place order with product added from PLP - register during checkout', async({page}) => {
    const plp = new ProductsListPage(page)
    const pdp = new ProductDetailsPage(page)
    const cart = new CartPage(page)
    const create = new UserRegister(page)
    const checkout = new CheckoutPage(page)

    await plp.openPlp()
    await expect(page).toHaveURL(/products/)
    
    await plp.addProductToCartByIndex(0)
    
    await pdp.openCart()
    await expect(page).toHaveURL(/view_cart/)

    await cart.goToCheckout()
    await expect(page.locator('#checkoutModal').getByText('Register / Login account to proceed on checkout.')).toBeVisible()
    await cart.registerLogin()
    await expect(page).toHaveURL(/login/)

    await create.registerPage()
    await expect(page).toHaveURL(/signup/)
    await create.userDetails()
    await expect(page).toHaveURL(/account_created/)
    await create.userCreation()
    await expect(page).toHaveURL('/')

    await page.locator('.navbar-nav').getByText('Cart').click()

    await cart.goToCheckout()
    
    await checkout.orderComment()
    await checkout.placeOrder()
    await expect(page).toHaveURL(/payment/)
    await checkout.paymentPage()
    await expect(page).toHaveURL(/payment_done/)

    await checkout.downloadInvoice()

    await page.getByRole('link', {name: 'Continue'}).click()
    await expect(page).toHaveURL('/')

    await checkout.deleteAccount()
    await expect(page.locator('.title')).toHaveText('Account Deleted!')

    await page.getByRole('link', {name: 'Continue'}).click()
    await expect(page).toHaveURL('/')

    
})

test('Place order with product added from PLP - register before checkout', async({page}) => {
    const plp = new ProductsListPage(page)
    const pdp = new ProductDetailsPage(page)
    const cart = new CartPage(page)
    const create = new UserRegister(page)
    const checkout = new CheckoutPage(page)

    await create.signupPage()
    await create.registerPage()
    await create.userDetails()
    await create.userCreation()
    await expect(page.locator('.navbar-nav')).toContainText('Logged in as')

    await plp.openPlp()
    await plp.addProductToCartByIndex(0)

    await pdp.openCart()

    await cart.goToCheckout()
    
    await checkout.placeOrder()

    await expect(page).toHaveURL(/payment/)
    await checkout.paymentPage()
    await expect(page).toHaveURL(/payment_done/)

    await page.getByRole('link', {name: 'Continue'}).click()
    await expect(page).toHaveURL('/')

    await checkout.deleteAccount()
    await expect(page.locator('.title')).toHaveText('Account Deleted!')

    await page.getByRole('link', {name: 'Continue'}).click()
    await expect(page).toHaveURL('/')

    })

test('Place order with product added from PLP - login before checkout', async({page}) => {
    const plp = new ProductsListPage(page)
    const pdp = new ProductDetailsPage(page)
    const cart = new CartPage(page)
    const create = new UserRegister(page)
    const checkout = new CheckoutPage(page)
    const input = new UserLogin(page)

    
    await create.signupPage()
    await expect(page).toHaveURL(/login/)
    
    await input.correctLoginCredentials()
    await expect(page.locator('.navbar-nav')).toContainText('Logged in as')

    await plp.openPlp()
    await plp.addProductToCartByIndex(0)

    await pdp.openCart()

    await cart.goToCheckout()
    
    await checkout.placeOrder()

    await expect(page).toHaveURL(/payment/)
    await checkout.paymentPage()
    await expect(page).toHaveURL(/payment_done/)

    await page.getByRole('link', {name: 'Continue'}).click()
    await expect(page).toHaveURL('/')

})

test('Verify address details in checkout page', async({page}) => {
    const plp = new ProductsListPage(page)
    const pdp = new ProductDetailsPage(page)
    const cart = new CartPage(page)
    const create = new UserRegister(page)

    await create.signupPage()
    await create.registerPage()
    const addressDetails = await create.userDetails()
    await create.userCreation()
    await expect(page.locator('.navbar-nav')).toContainText('Logged in as')

    await plp.openPlp()
    await plp.addProductToCartByIndex(0)

    await pdp.openCart()

    await cart.goToCheckout()

    const deliveryAddress = page.locator('#address_delivery')

    await expect(deliveryAddress).toContainText(`${addressDetails.title} ${addressDetails.firstName} ${addressDetails.lastName}`)
    await expect(deliveryAddress).toContainText(addressDetails.company)
    await expect(deliveryAddress).toContainText(addressDetails.address)
    await expect(deliveryAddress).toContainText(addressDetails.country)
    await expect(deliveryAddress).toContainText(addressDetails.state)
    await expect(deliveryAddress).toContainText(addressDetails.city)
    await expect(deliveryAddress).toContainText(addressDetails.zipcode)
    await expect(deliveryAddress).toContainText(addressDetails.phone)

    const billingAddress = page.locator('#address_invoice')

    await expect(billingAddress).toContainText(addressDetails.firstName)
    await expect(billingAddress).toContainText(addressDetails.lastName)
    await expect(billingAddress).toContainText(addressDetails.address)
    await expect(billingAddress).toContainText(addressDetails.phone)

})

})
