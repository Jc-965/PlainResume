export const APP = new URL('../index.html', import.meta.url).href;

export const TEMPLATES = ['modern', 'minimal', 'compact', 'elegant', 'compute', 'jake', 'jakesans'];

/** Collapses whitespace and case, so that line breaks and capitalized headings do not matter. */
export const normalize = (text) => text.normalize('NFKC').replace(/\s+/g, ' ').trim().toLowerCase();

/** Every piece of text in the resume preview, in reading order. */
export const previewText = (page) =>
  page.evaluate(() => {
    const walker = document.createTreeWalker(document.getElementById('paper'), NodeFilter.SHOW_TEXT);
    const found = [];
    while (walker.nextNode()) {
      const text = walker.currentNode.textContent.trim();
      if (text) found.push(text);
    }
    return found;
  });
