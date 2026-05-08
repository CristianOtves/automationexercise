import { test as setup, expect } from '@playwright/test'

const authFile = '.auth/user.json'

setup('Open homepage and accept cookies', async({page}) => {
    await page.goto('/')
    await page.getByRole('button', {name: 'Consent'}).click()

    await page.context().storageState({path: authFile})
           
})