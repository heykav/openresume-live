# OpenResume Live

<p align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/img/card-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="docs/img/card-light.svg">
  <img src="docs/img/card-dark.svg" width="640" alt="openresume-live card in a terminal window">
</picture>
</p>

<p align="center">
  <a href="https://heykav.github.io/openresume-live/"><img src="https://img.shields.io/badge/Open%20the%20live%20demo-openresume--live-00FF66?style=for-the-badge&labelColor=0d0e0c" alt="Open the live openresume-live demo"></a>
  &nbsp;&nbsp;
  <a href="#run-locally"><img src="https://img.shields.io/badge/Run%20locally-Run%20locally-161715?style=for-the-badge&labelColor=0d0e0c" alt="Run openresume-live locally"></a>
  &nbsp;&nbsp;
  <a href="https://github.com/heykav/openresume-live/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-view-161715?style=for-the-badge&labelColor=0d0e0c" alt="View the license"></a>
  &nbsp;&nbsp;
  <a href="https://github.com/heykav"><img src="https://img.shields.io/badge/More%20by-heykav-161715?style=for-the-badge&labelColor=0d0e0c" alt="More projects by heykav"></a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/img/showreel.svg">
  <source media="(prefers-color-scheme: light)" srcset="docs/img/showreel-light.svg">
  <img src="docs/img/showreel.svg" width="100%" alt="An animated terminal that walks through openresume-live's pipeline stage by stage, beside an animated sketch of what it does. Decorative, not output.">
</picture>



OpenResume Live is a browser-based resume and portfolio editor. Edit your profile, experience, education, and skills beside a portfolio preview that updates as you write. Switch to a clean resume layout to print or save as PDF.

The starter profile is illustrative sample content. Replace it with your own details before sharing or printing. This MVP does not use AI inference.

## Run locally

```sh
npm install
npm run dev
```

## Work with your draft

- Choose a section in the left rail and edit its fields. Add, remove, or reorder experience and education entries to put your strongest work first.
- Switch between the portfolio site and resume layout in the live preview.
- Changes are saved in this browser on this device. No account or server is required.
- **Export draft** downloads a JSON backup; **Import resume** can read PDF and DOCX resumes locally, or restore an OpenResume JSON backup. Review the detected details before replacing your draft. Text extraction is best-effort; scanned-image PDFs are not supported.
- Add a LinkedIn profile URL to show a safe external link in your preview. OpenResume does not sign in to, fetch, or scrape LinkedIn.
- The resume score is a transparent 0–100 completeness checklist: profile basics (20), about (15), experience details (25), measurable outcomes (15), education (10), skills (10), and a portfolio or LinkedIn link (5). It is not an ATS score, job-fit assessment, or prediction of hiring outcomes. Use the criteria and tips to find details you may want to add.
- **Templates:** in the Resume view, pick Classic, Modern, Minimal, Serif, Compact, or Executive. The choice is remembered in this browser and is used by Save as PDF and Download website.
- **JSON Resume:** **Export JSON Resume** downloads `resume.json` in the open [JSON Resume](https://jsonresume.org/schema) format, which works with other tools that use that format. **Import resume** accepts JSON Resume files too. Fields OpenResume cannot show (projects, awards, and so on) are skipped on import.
- **Download website:** saves a single `index.html` of your resume in the chosen template. It has no scripts, no trackers, and no outside requests. To share it, upload that one file to any static host (GitHub Pages, Cloudflare Pages, Netlify Drop, or your own server). Nothing is published until you upload it yourself.
- **Plain-text checks** list eight formatting rules (valid email, job title, dates with years, short bullets, no emoji or decorative symbols, and more) that help software and people read your resume. They are common-sense rules, not a simulation of any hiring system. Click a check to jump to the section.
- **Save as PDF** opens the browser print dialog with the resume layout selected.
- **Restore sample content** replaces the current draft after confirmation.

Clearing this browser's site data will remove the saved draft, so export a JSON backup to keep a copy.

PDF and DOCX files are parsed in your browser and are never uploaded. PDF import supports selectable text and up to 20 pages; each imported file must be smaller than 10 MB.

## Checks

```sh
npm test
npm run test:e2e
npm run lint
npm run typecheck
npm run build
```

## Deploy

The app is a static site with no server, secrets, or environment variables. GitHub Pages is already set up in `.github/workflows/pages.yml`: every pull request is tested and built, and a push to `main` deploys. See [docs/DEPLOY.md](./docs/DEPLOY.md) for the steps and for alternatives.

## Privacy

Resume data stays in browser local storage and is not sent to an OpenResume server. See [PRIVACY.md](./PRIVACY.md) for details.

## More from heykav

Other things I have built, in the same spirit: each README says what the code does not do.

<p align="center">
<a href="https://github.com/heykav/authpilot"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/heykav/heykav/main/assets/cards/authpilot.svg"><source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/heykav/heykav/main/assets/cards/authpilot-light.svg"><img src="https://raw.githubusercontent.com/heykav/heykav/main/assets/cards/authpilot.svg" width="49%" alt="authpilot"></picture></a>
<a href="https://tend.krishnaanubhav.com"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/heykav/heykav/main/assets/cards/tend.svg"><source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/heykav/heykav/main/assets/cards/tend-light.svg"><img src="https://raw.githubusercontent.com/heykav/heykav/main/assets/cards/tend.svg" width="49%" alt="Tend"></picture></a>
<a href="https://github.com/heykav/photoface"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/heykav/heykav/main/assets/cards/photoface.svg"><source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/heykav/heykav/main/assets/cards/photoface-light.svg"><img src="https://raw.githubusercontent.com/heykav/heykav/main/assets/cards/photoface.svg" width="49%" alt="photoface"></picture></a>
<a href="https://github.com/heykav/pe-financial-calculator"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/heykav/heykav/main/assets/cards/pe-financial-calculator.svg"><source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/heykav/heykav/main/assets/cards/pe-financial-calculator-light.svg"><img src="https://raw.githubusercontent.com/heykav/heykav/main/assets/cards/pe-financial-calculator.svg" width="49%" alt="Rivet"></picture></a>
</p>

<p align="center"><a href="https://github.com/heykav">github.com/heykav</a> · <a href="https://krishnaanubhav.com">krishnaanubhav.com</a> · <a href="https://krishnaanubhav.com/newsletter/">Newsletter</a></p>
