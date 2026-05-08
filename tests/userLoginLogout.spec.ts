import {test, expect} from '../fixtures/base-test'
import { UserRegister } from '../page.objects/create-account'
import { UserLogin } from '../page.objects/login-account-page'


test.describe('Login with invalid & valid credentials', () => {

    test('Login user with invalid credentials', async({page}) => {
        const newAccount = new UserRegister(page)
        await newAccount.signupPage()
        await expect(page).toHaveURL(/login/)

        const input = new UserLogin(page)
        await input.incorrectLoginCredentials()
        await expect(page.locator('[action="/login"] p')).toHaveText('Your email or password is incorrect!')


    })

    test('Login user with valid credentials', async({page}) => {
        const newAccount = new UserRegister(page)
        const input = new UserLogin(page)

        await newAccount.signupPage()
        await expect(page).toHaveURL(/login/)

        await input.correctLoginCredentials()
        await expect(page.locator('.navbar-nav')).toContainText('Logged in as')

    })

    test('Logout user', async({page}) => {
    const newAccount = new UserRegister(page)
    const input = new UserLogin(page)

    await newAccount.signupPage()
    await expect(page).toHaveURL(/login/)
    
    await input.correctLoginCredentials()
    await expect(page.locator('.navbar-nav').getByRole('link', {name: 'Logout'})).toHaveText('Logout')
    
    await page.getByText('Logout').click()
    await expect(page.locator('.navbar-nav').getByRole('link', {name: 'Signup / Login'})).toHaveText('Signup / Login')
})
   

})


 