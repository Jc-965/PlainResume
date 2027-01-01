import { expect, test } from '@playwright/test';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { APP, normalize, previewText, TEMPLATES } from './helpers.js';

/** The pieces of text that a program finds in a PDF. Applicant tracking systems read resumes in this way. */
async function readPdf(page) {
  const data = new Uint8Array(await page.pdf({ preferCSSPageSize: true, printBackground: true }));
  const pdf = await getDocument({ data, verbosity: 0 }).promise;
  const pieces = [];
  for (let number = 1; number <= pdf.numPages; number++) {
    const { items } = await (await pdf.getPage(number)).getTextContent();
    pieces.push(...items.map((item) => item.str + (item.hasEOL ? '\n' : '')));
  }
  // A line can wrap after a hyphen, which adds no space to the text.
  return { pieces: pieces.map(normalize), text: normalize(pieces.join('').replaceAll('-\n', '-')) };
}

async function open(page, sample, template) {
  await page.goto(APP);
  await page.locator('#sample').selectOption(sample, { force: true });
  await page.locator('#tpl').selectOption(template, { force: true });
}

const headings = async (page) => (await page.locator('#paper h2').allTextContents()).map(normalize);

for (const template of TEMPLATES) {
  for (const sample of ['clean', 'messy']) {
    test(`${template}: a program can read the PDF of the ${sample} sample in order`, async ({ page }) => {
      await open(page, sample, template);
      const expected = (await previewText(page)).map(normalize);
      const { pieces, text } = await readPdf(page);

      expect(expected.filter((part) => !text.includes(part)), 'text missing from the PDF').toEqual([]);
      const sections = await headings(page);
      const positions = sections.map((heading) => text.indexOf(heading));
      expect(positions, 'order of the sections').toEqual([...positions].sort((a, b) => a - b));
      expect(text.startsWith(expected[0]), 'name at the top').toBe(true);
      // A heading that is stored letter by letter is hard to recognize, even if its text is complete.
      expect(sections.filter((heading) => !pieces.includes(heading)), 'headings in separate pieces').toEqual([]);
    });
  }
}

test('the text stays readable in every font of the menu', async ({ page }) => {
  await open(page, 'clean', 'modern');
  const expected = (await previewText(page)).map(normalize);
  const missing = {};
  for (const font of await page.locator('#font option').evaluateAll((options) => options.map((option) => option.value))) {
    await page.locator('#font').selectOption(font, { force: true });
    const { text } = await readPdf(page);
    const lost = expected.filter((part) => !text.includes(part));
    if (lost.length > 0) missing[font] = lost;
  }
  expect(missing).toEqual({});
});
