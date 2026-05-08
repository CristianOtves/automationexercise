import { test, expect } from '../fixtures/base-test'

test.describe('Homepage scroll', async() => {

test('Scroll down and back up using arrow on homepage', async({page}) => {
    await expect(page).toHaveURL('/')
    await expect(page.locator('#slider')).toBeVisible()

    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    await expect(page.locator('.footer-widget h2')).toHaveText('Subscription')

    await page.locator('#scrollUp').click()

    await expect(page.locator('#slider')).toContainText('Full-Fledged practice website for Automation Engineers')
    await expect.poll(async() => page.evaluate(() => window.scrollY)).toBe(0)
})

test('Scroll down and manually scroll back up on homepage', async({page}) => {
    await expect(page).toHaveURL('/')
    await expect(page.locator('#slider')).toBeVisible()

    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    await expect(page.locator('.footer-widget h2')).toHaveText('Subscription')

    await page.evaluate(() => window.scrollTo(0, 0))

    await expect(page.locator('#slider')).toContainText('Full-Fledged practice website for Automation Engineers')
    await expect.poll(async() => page.evaluate(() => window.scrollY)).toBe(0)
})

})
