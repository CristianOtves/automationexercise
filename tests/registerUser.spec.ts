import {test, expect} from '../fixtures/base-test'
import { UserRegister } from '../page.objects/create-account'


test.describe('Register user flows', async() => {

test('Create new user account', async({page}) => {
   const newAccount = new UserRegister(page) 

   await newAccount.signupPage()
   await expect(page).toHaveURL(/login/)

   await newAccount.registerPage()
   await expect(page).toHaveURL(/signup/)

   await newAccount.userDetails()
   await expect(page).toHaveURL(/account_created/)

   await newAccount.userCreation()
   await expect(page).toHaveURL('/')

})

test('Register user with existing email', async({page}) => {
    const newAccount = new UserRegister(page) 

   await newAccount.signupPage()
   await expect(page).toHaveURL(/login/)

   await newAccount.existingUserEmail()
   await expect(page.locator('.signup-form p')).toHaveText('Email Address already exist!')
})

})
