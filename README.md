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

PlainResume is a browser-based resume builder with live previews and customizable
templates. Paste or write your resume in plain text, and PlainResume automatically
identifies its structure, including contact details, sections, experience, and dates.

The entire app runs from a single HTML file with no runtime dependencies. There is no
installation, account, or server-side processing, and your resume is stored only in
your browser.

## From text to resume

PlainResume accepts loosely formatted text. In this example, the company, job title, and
dates share one line, and the bullet points have no markers.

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

- **Live preview:** The resume updates as you type and shows every page break.
- **Seven templates:** Switch templates at any time without changing your text, and
  customize the font and accent color.
- **PDF export:** Export a PDF with the same pagination as the preview and selectable,
  searchable text for compatibility with resume-parsing tools.
- **Editor navigation:** Click an element in the preview to jump to its corresponding line
  in the text editor.
- **Autosave:** Your resume is saved automatically in local browser storage and restored
  when you return.
- **Share links:** Copy a link that contains your entire resume.

## Templates

Click an image to view it at full size.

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
Computer Modern is styled after standard LaTeX documents.

## Writing your resume

No special syntax is required. If PlainResume misinterprets part of your resume, use these
conventions to make the structure explicit:

| To add | Write |
| --- | --- |
| Your name | Your name on the first line |
| Contact details | `email \| phone \| website \| city` on the second line |
| A section | A heading such as `EXPERIENCE`, `Projects`, or `Skills:` |
| A job | `Title \| Dates`, then `Company \| Location` on the next line |
| A bullet | A line that starts with `-` |
| A skill category | `Languages: TypeScript, Python, SQL` |

The **Info** button in the app shows a complete example.

## Applicant tracking systems

Applicant tracking systems often extract structured information from resumes. PlainResume's
PDF output was tested with several independent PDF extraction tools and a resume parser. Two
sample resumes were exported in all seven templates, for a total of 14 PDFs:

| Tool | Result |
| --- | --- |
| pdftotext, pypdf, pdfminer.six, PyMuPDF, pdf.js, and Apache Tika | Extracted all resume text in the correct section order |
| [OpenResume](https://github.com/xitanggg/open-resume) parser | Identified the name, email, phone number, school, employers, job titles, and dates in every PDF |

The PDFs were exported from Chrome on macOS in December 2026. Employers use many different
systems, most of which can't be tested externally, so these results don't guarantee how a
particular system will parse your resume. An automated regression test verifies PDF text
extraction with pdf.js after changes.

## How it works

Every edit runs through the same pipeline:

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

1. **Parser:** Processes the text line by line and converts it into structured resume data:
   name, contact details, sections, entries, dates, and bullets.
2. **Renderer:** Renders the structured resume data using the selected HTML template.
   User-supplied text is escaped before rendering to prevent HTML injection.
3. **Page layout:** Divides the resume into letter-size pages. The browser's print dialog
   creates the PDF from the same layout, so its page breaks match the preview.

## Privacy

PlainResume has no backend, analytics, or external requests. Your text is saved only in
your browser's local storage.

A share link contains the full text of your resume, so anyone with the link can read it.
[SECURITY.md](SECURITY.md) describes the security model and how to report a vulnerability.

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
├── index.html         The entire app: markup, styles, parser, and renderer
├── docs/images/       Images for this README and link previews
├── tests/             Browser tests and PDF text extraction tests
├── sitemap.xml        Sitemap for the live site
├── CONTRIBUTING.md    How index.html is organized and how to test a change
├── SECURITY.md        Security model and vulnerability reporting
└── LICENSE
```

## Contributing

Bug reports and small improvements are welcome. If PlainResume parses your resume
incorrectly, remove your personal details and open an issue with the text that caused the
problem. [CONTRIBUTING.md](CONTRIBUTING.md) explains how the code is organized and what to
check before you open a pull request.

## License

PlainResume is available under the [MIT License](LICENSE).
