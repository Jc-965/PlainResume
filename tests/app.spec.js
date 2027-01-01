import { expect, test } from '@playwright/test';
import { APP, previewText, TEMPLATES } from './helpers.js';

const MESSY = `rowan pike
rowan.pike@example.com  (555) 010-9134  Oakland CA
software engineer / platform and product
EXPERIENCE
Acme Cloud, San Francisco   Software Engineer   2022 - Now
rebuilt billing pipeline with Postgres, Redis, Node.
reduced invoice mismatch from 3.8% to 0.9%.
SKILLS
languages TypeScript, Go, Python, SQL`;

test.beforeEach(({ page }) => page.goto(APP));

test('recognizes the parts of a resume without any formatting', async ({ page }) => {
  await page.locator('#src').fill(MESSY);
  const paper = page.locator('#paper');
  await expect(paper.locator('h1')).toHaveText('rowan pike');
  await expect(paper.locator('h2')).toHaveText(['EXPERIENCE', 'SKILLS']);
  await expect(paper.locator('.r-title').first()).toHaveText('Software Engineer');
  await expect(paper.locator('.r-sub').first()).toHaveText('Acme Cloud, San Francisco');
  await expect(paper.locator('.r-meta').first()).toHaveText('2022 - Now');
  await expect(paper.locator('li')).toHaveText(['rebuilt billing pipeline with Postgres, Redis, Node.', 'reduced invoice mismatch from 3.8% to 0.9%.']);
});

test('keeps all text when the template changes', async ({ page }) => {
  await page.locator('#src').fill(MESSY);
  const before = (await previewText(page)).sort();
  for (const template of TEMPLATES) {
    await page.locator('#tpl').selectOption(template, { force: true });
    expect((await previewText(page)).sort(), template).toEqual(before);
  }
});

test('restores the text and template after a reload', async ({ page }) => {
  await page.locator('#src').fill(MESSY);
  await page.locator('#tpl').selectOption('elegant', { force: true });
  await page.reload();
  await expect(page.locator('#src')).toHaveValue(MESSY);
  await expect(page.locator('#paper')).toHaveClass(/elegant/);
});

test('opens a shared resume in another browser', async ({ page, browser }) => {
  await page.locator('#src').fill(MESSY);
  await page.locator('#tpl').selectOption('compact', { force: true });
  await page.locator('#share').click();
  const other = await (await browser.newContext()).newPage();
  await other.goto(page.url());
  await expect(other.locator('#src')).toHaveValue(MESSY);
  await expect(other.locator('#paper')).toHaveClass(/compact/);
});

for (const theme of ['light', 'dark']) {
  test(`shows the placeholder of an empty editor in the ${theme} theme`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme });
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
    await page.locator('#src').fill('');
    // The text of the editor is transparent, because the highlighted copy behind it is visible instead.
    const color = await page.locator('#src').evaluate((src) => getComputedStyle(src, '::placeholder').webkitTextFillColor);
    expect(color).toMatch(/^rgb\(/);
  });
}

test('shows code in a resume as text and never runs it', async ({ page }) => {
  const code = '<img src=x onerror="window.hacked = true">';
  await page.locator('#src').fill(`Mira Vale\n${code}\nEXPERIENCE\n- ${code}`);
  await expect(page.locator('#paper li')).toHaveText(code);
  await expect(page.locator('#paper img')).toHaveCount(0);
  expect(await page.evaluate(() => window.hacked)).toBeUndefined();
});
