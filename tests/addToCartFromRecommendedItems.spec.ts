import {test, expect} from '../fixtures/base-test'
import { HomepageRecommendedProducts } from '../page.objects/homepage-recommeded'
import { ProductDetailsPage } from '../page.objects/pdp-page'

test('Add products to cart from recommended items and verify', async({page}) => {
  
  const hp = new HomepageRecommendedProducts(page)
  const pdp = new ProductDetailsPage(page)

  await hp.addRecommendedProductsToCart(4)

  await pdp.openCart()
  await expect(page.locator('tbody tr')).toHaveCount(1)
  
  
})
