import { test as base, expect } from '@playwright/test';

export const test = base.extend({
  page: async ({ page, context }, use) => {
    await context.route('**://fonts.googleapis.com/**', route => route.abort());
    await context.route('**://fonts.gstatic.com/**', route => route.abort());
    await context.route('**//pagead2.googlesyndication.com/**', route => route.abort());

    await page.goto('/');

    await use(page);
  },
});

export { expect };