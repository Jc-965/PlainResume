# Contributing to PlainResume

Thanks for wanting to help. Small, focused improvements are very welcome.

## Running it locally

There is no build step. Clone the repository and open `index.html` in a browser.

```bash
git clone https://github.com/Jc-965/PlainResume.git
cd PlainResume
open index.html
```

## How the single file is organized

The entire app is in `index.html`, in this order:

1. **Head and SEO tags.** Meta tags, social cards, and the content security policy.
2. **Styles.** App chrome first, then the resume paper and the seven templates, then the light theme overrides, then responsive and print rules.
3. **Markup.** The toolbar, the editor pane, the preview pane, and the help dialog.
4. **Parser.** Turns plain text into a structured resume object. Look for `parse` and the helpers around it.
5. **Renderer.** Turns that object into HTML. Look for `renderHTML`.
6. **Pagination.** Splits the preview into letter-size pages and keeps print output matching the preview. Look for `updatePaperLayout`.
7. **App wiring.** Event handlers, custom selects, theme handling, share links, and autosave.
8. **Samples.** The example resumes offered in the sample picker.

## Running the tests

The tests are in `tests/` and have their own dependencies, so the app itself still has none. You need
[Node.js](https://nodejs.org) 22 or later.

```bash
cd tests
npm install
npx playwright install chromium
npm test
```

The tests cover parsing of unformatted text, content preservation across templates and share links, HTML escaping, and
PDF text extraction in every template and font.

## Guidelines

- **Keep the app one file with zero dependencies.** No frameworks, no bundlers, no external requests. This constraint is the point of the project.
- **Keep parser, rendering, and styling separate.** A change is easiest to review when it stays in one of those layers.
- **Escape everything.** All user text must go through `esc()` before it reaches `innerHTML`. If you add a new render path, escape it.
- **Test with unformatted input.** Load the "Unformatted text" sample and make sure it still parses correctly. Check a one-page and a multi-page resume.
- **Keep PDF text extractable.** Use less than 0.1em of letter spacing in headings, and run the tests after you change a font or a template.
- **Check both themes and print.** Toggle light and dark, and confirm the print preview still matches the on-screen pages.

## Reporting bugs

Open an issue with the text you pasted (redact anything personal), the template you used, your browser, and what you expected to happen. A screenshot of the preview helps a lot.

## Bigger ideas

Open an issue first so we can talk through the design before you write code.
