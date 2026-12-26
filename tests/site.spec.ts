import { test, expect } from '@playwright/test';

test('home page loads without errors or broken images', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('response', (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Alex Wilson');
  for (const img of await page.locator('img').all()) {
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);
  }
  expect(errors).toEqual([]);
});

test('nothing scrolls sideways', async ({ page }) => {
  await page.goto('/');
  const extra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(extra).toBeLessThanOrEqual(0);
});

test('every in-page link has a target', async ({ page }) => {
  await page.goto('/');
  const missing = await page.locator('a[href^="#"]').evaluateAll((links) =>
    links.map((a) => a.getAttribute('href')!).filter((h) => !document.querySelector(h)),
  );
  expect(missing).toEqual([]);
});

test('tapping a shirt shows that skill', async ({ page }) => {
  await page.goto('/#skills');
  const swift = page.getByRole('button', { name: 'Swift' });
  await swift.click();
  await expect(swift).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#lineup [data-name]')).toHaveText('Swift');
  await expect(page.locator('#lineup button[aria-pressed="true"]')).toHaveCount(1);
});

test('contact form needs a message before it sends', async ({ page }) => {
  let sent = false;
  await page.route('**/formspree.io/**', (r) => { sent = true; return r.abort(); });
  await page.goto('/#contact');
  await page.getByLabel('Name').fill('Test');
  await page.getByLabel('Email').fill('test@example.com');
  await page.getByRole('button', { name: 'Send message' }).click();
  expect(sent).toBe(false);
});

test('old about.html address still works', async ({ page }) => {
  await page.goto('/about.html');
  await expect(page).toHaveURL(/\/#about$/);
});

test('section bar appears after the hero and jumps to a section', async ({ page }) => {
  await page.goto('/');
  const bar = page.locator('#bar');
  await expect(bar).not.toBeInViewport();
  await page.mouse.wheel(0, 1500);
  await expect(bar).toBeInViewport();
  await bar.getByRole('link', { name: 'About' }).click();
  await expect(page.getByRole('heading', { name: 'About me' })).toBeInViewport();
  await expect(bar.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'true');
});

for (const [name, status, text] of [
  ['thanks the visitor when a message sends', 200, 'Message sent'],
  ['keeps the message when sending fails', 500, 'didn’t send'],
] as const) {
  test(`contact form ${name}`, async ({ page }) => {
    let body = '';
    await page.route('**/formspree.io/**', (r) => {
      body = r.request().postData() ?? '';
      return r.fulfill({ status, json: {}, headers: { 'Access-Control-Allow-Origin': '*' } });
    });
    await page.goto('/#contact');
    await page.getByLabel('Name').fill('Test');
    await page.getByLabel('Email').fill('test@example.com');
    await page.getByLabel('Message').fill('Hello there');
    await page.getByRole('button', { name: 'Send message' }).click();
    await expect(page.getByRole('status')).toContainText(text);
    await expect(page).toHaveURL(/#contact$/);
    expect(body).toContain('Hello there');
    expect(body).toContain('name="_gotcha"');
    if (status !== 200) await expect(page.getByLabel('Message')).toHaveValue('Hello there');
  });
}
