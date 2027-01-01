<div align="center">

<img src="docs/images/logo.svg" alt="" width="64">

# PlainResume

**Write your resume as plain text and download it as a formatted PDF.**

[Open the app](https://plainresume.vercel.app/) · [Writing guide](#writing-your-resume) · [How it works](#how-it-works) · [Contributing](CONTRIBUTING.md)

<a href="https://plainresume.vercel.app/">
  <picture>
    <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="docs/images/editor-dark.webp">
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/images/editor-light.webp">
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/demo-dark.webp">
    <img src="docs/images/demo-light.webp" alt="Unformatted text is added to the editor on the left, and a formatted resume appears on the right. The template then changes from Jake Sans to Elegant, Minimal, and Modern." width="900">
  </picture>
</a>

</div>

PlainResume is a resume builder that runs in your browser. You type or paste your
resume as text, and it recognizes your name, contact details, sections, jobs, and
dates. The formatted page updates as you type.

The app is a single HTML file with no dependencies. There is nothing to install and
no account to create, and your resume stays in your browser.

## From text to resume

Your text doesn't need to be tidy. In this example, the company, job title, and dates are
on one line, and the bullets have no markers.

**What you paste**

```text
rowan pike
rowan.pike@example.com  (555) 010-9134  Oakland CA
software engineer / platform and product
EXPERIENCE
Acme Cloud, San Francisco   Software Engineer   2022 - Now
rebuilt billing pipeline with Postgres, Redis, Node.
reduced invoice mismatch from 3.8% to 0.9%.
owned React admin console and service runbooks.
PROJECTS
release desk      2024
combined PRs, deploy status, and incidents.
SKILLS
languages TypeScript, Go, Python, SQL
backend Node, FastAPI, Postgres, Redis
```

**What you get**

<table>
<tr>
<td><img src="docs/images/example-output.webp" alt="The same text as a formatted resume in the Jake Sans template, with the dates aligned on the right." width="100%"></td>
</tr>
</table>

## Features

- **Live preview:** The resume updates as you type and shows where each page ends.
- **Seven templates:** Switch between them at any time, and choose a font and an accent
  color. Your text stays the same.
- **PDF export:** The PDF has the same page breaks as the preview. Its text can be
  selected and searched, which applicant tracking systems need to read a resume.
- **Links to the source:** Click something in the preview to jump to that line in the
  editor.
- **Autosave:** Your last resume is saved in the browser and opens again on your next visit.
- **Share links:** You can copy a link that contains the whole resume.

## Templates

Click a picture to see it in full size.

<table>
<tr>
<td align="center" colspan="2"><img src="docs/images/template-modern.webp" alt="Modern template" width="100%"><br><b>Modern</b></td>
</tr>
<tr>
<td align="center" width="50%"><img src="docs/images/template-minimal.webp" alt="Minimal template" width="100%"><br><b>Minimal</b></td>
<td align="center" width="50%"><img src="docs/images/template-compact.webp" alt="Compact template" width="100%"><br><b>Compact</b></td>
</tr>
<tr>
<td align="center" width="50%"><img src="docs/images/template-elegant.webp" alt="Elegant template" width="100%"><br><b>Elegant</b></td>
<td align="center" width="50%"><img src="docs/images/template-computer-modern.webp" alt="Computer Modern template" width="100%"><br><b>Computer Modern</b></td>
</tr>
<tr>
<td align="center" width="50%"><img src="docs/images/template-jakes.webp" alt="Jake's template" width="100%"><br><b>Jake's</b></td>
<td align="center" width="50%"><img src="docs/images/template-jake-sans.webp" alt="Jake Sans template" width="100%"><br><b>Jake Sans</b></td>
</tr>
</table>

Compact fits the most text on a page. Jake's follows the layout of
[Jake's Resume](https://github.com/jakegut/resume), a popular LaTeX template, and
Computer Modern resembles the look of LaTeX documents.

## Writing your resume

PlainResume needs no special syntax. If it reads something differently than you
intended, these conventions make the structure clear:

| To add | Write |
| --- | --- |
| Your name | Your name on the first line |
| Contact details | `email \| phone \| website \| city` on the second line |
| A section | A heading such as `EXPERIENCE`, `Projects`, or `Skills:` |
| A job | `Title \| Dates`, then `Company \| Location` on the next line |
| A bullet | A line that starts with `-` |
| A group of skills | `Languages: TypeScript, Python, SQL` |

The **Info** button in the app shows a complete example.

## Applicant tracking systems

Many employers use software that reads your resume before a person does. To check that
PlainResume's PDFs work with such software, two sample resumes were exported in all seven
templates. These programs then read the 14 PDFs:

| Program | Result |
| --- | --- |
| pdftotext, pypdf, pdfminer.six, PyMuPDF, pdf.js, and Apache Tika | Found all the text, with the sections in the right order |
| [OpenResume](https://github.com/xitanggg/open-resume) parser | Recognized the name, email, phone number, school, employers, job titles, and dates in every PDF |

The PDFs were created with Chrome on a Mac in December 2026. Employers use many different
systems, and most of them can't be tested from outside, so this doesn't guarantee how a
particular one reads your resume. An automatic test repeats the pdf.js check after every
change.

## How it works

Each change to the text runs through the same steps:

```mermaid
flowchart LR
    text["Your text"] --> parser["Parser"]
    parser --> data["Resume data"]
    data --> renderer["Renderer"]
    renderer --> layout["Page layout"]
    layout --> preview["Preview"]
    layout --> pdf["PDF"]
    text -. autosave .-> storage[("Browser storage")]
    text -. copy link .-> link["Share link"]
```

1. **Parser:** Reads the text line by line and finds the name, contact details, sections,
   entries, dates, and bullets.
2. **Renderer:** Turns the result into HTML for the selected template. All text is escaped
   first, so a resume can't insert code into the page.
3. **Page layout:** Divides the resume into letter-size pages. The browser's print dialog
   uses the same page breaks to create the PDF.

## Privacy

PlainResume has no server, analytics, or external requests. Your text is saved only in
your browser's local storage.

A share link contains the full text of your resume, so anyone who has the link can read
it. [SECURITY.md](SECURITY.md) describes the security model and how to report a problem.

## Run it locally

There is no build step. Clone the repository and open the file:

```bash
git clone https://github.com/Jc-965/PlainResume.git
cd PlainResume
open index.html
```

`open` is the macOS command. On other systems, open `index.html` in your browser.

```
PlainResume/
├── index.html         The whole app: markup, styles, parser, and renderer
├── docs/images/       Pictures for this README and link previews
├── tests/             Browser tests, and tests that read the exported PDFs
├── sitemap.xml        Sitemap for the live site
├── CONTRIBUTING.md    How index.html is organized and how to test a change
├── SECURITY.md        Security model and how to report a problem
└── LICENSE
```

## Contributing

Bug reports and small improvements are welcome. If PlainResume misreads your resume,
open an issue with the text that caused it and remove your personal details first.
[CONTRIBUTING.md](CONTRIBUTING.md) explains the code and what to check before you open a
pull request.

## License

PlainResume is available under the [MIT License](LICENSE).
