# Phạm Hoàng Quỳnh Anh: portfolio

Personal portfolio and journal. Static site built with Astro and hosted for free on Cloudflare Pages. Every push to `main` on GitHub deploys automatically.

## Stack

| Part | Choice | Why |
|---|---|---|
| Framework | Astro 7 + TypeScript | Outputs plain HTML with almost no JavaScript; fast and simple to host |
| Content | Markdown/MDX in `src/content/journal`, profile data in `src/data/site.ts` | Edit text files, no CMS |
| Styling | Plain CSS with design tokens in `src/styles/global.css` | No extra framework to maintain |
| Fonts | Newsreader (headlines) and Be Vietnam Pro (text), self-hosted through Fontsource | Vietnamese diacritics, no third-party font requests |
| Hosting | Cloudflare Pages, free plan | Free `*.pages.dev` address with HTTPS; 500 builds a month |
| Analytics (optional) | Cloudflare Web Analytics | Free, no cookies |

Nothing in this project needs a paid service, an API key or a database.

## Structure

```
public/                  files served as-is
  cv/Pham-Hoang-Quynh-Anh-CV.pdf
  img/                   case study images
  og.png, og/            social preview images, one per page
  favicon.*, robots.txt, _headers, _redirects
src/
  data/site.ts           profile, outcomes, experience, skills, education, additional projects, BA skills and method
  data/ba.ts             the BA sample documents (user stories, business rules, traceability), used by two pages
  content/journal/       journal entries, one Markdown file each
  components/            Header, Footer, Showcase (screenshots in device frames),
                         Flow (process, BPMN and data-flow diagrams as inline SVG, each with a text version)
  layouts/               Base (every page) and CaseStudy
  pages/                 index (the three main projects are written here), ba-documentation, work/*, journal/*, 404
  styles/global.css      colours, type scale, shared styles
tools/
  og/og.html, build.mjs  template and text of the social preview images
  check-anchors.mjs      fails if an in-page link points to a section that does not exist
.github/workflows/check.yml   astro check, build, link and anchor checks on every pull request
```

## Run locally

Requires Node.js 22 or newer.

```bash
npm install
npm run dev      # http://localhost:4321
npm run check    # type check
npm run build    # production build into dist/
```

## Common updates

All of these work from the GitHub website too: open the file, click the pencil icon, edit, then **Commit changes**. Cloudflare deploys within about a minute.

**Change text about you, a job, a skill or an award.** Edit `src/data/site.ts`. Each job has `org`, `role`, dates, a one-line `summary`, a `key` list that is always visible and an optional `more` list.

**Add a journal entry.** Create `src/content/journal/your-title.md`:

```markdown
---
title: Your title
description: One or two sentences shown in the list.
date: 2027-01-15
tags: [product, fintech]
draft: false
---

Your text in Markdown.
```

Set `draft: true` to keep it off the site while you write.

**Add a case study.** Copy `src/pages/work/shotlist.astro` to a new file such as `src/pages/work/new-project.astro`, edit the content, and add an entry to the `work` list in `src/data/site.ts` with the same `slug`. Put images in `public/img/`.

**Replace the CV.** Upload a new PDF to `public/cv/` with exactly the same name, `Pham-Hoang-Quynh-Anh-CV.pdf`. Keep the CV and `src/data/site.ts` saying the same thing.

**Diagrams.** Each diagram on a case-study page is a `<Flow>` with a list of steps and arrows. Change the steps there; the text version under the diagram is written next to it and must be updated too.

**Social preview images.** Edit the text in `tools/og/build.mjs` and run `node tools/og/build.mjs` (needs Playwright). A new page also needs its own entry and an `ogImage` value.

**Change an image.** Replace the file in `public/img/` with the same name, or upload a new one and update its path.

## Deployment

- Cloudflare Pages project settings: framework preset **Astro**, build command `npm run build`, output directory `dist`, environment variable `NODE_VERSION` = `22`, and `SITE_URL` = your `https://….pages.dev` address.
- Check deployment status: Cloudflare dashboard → **Workers & Pages** → the project → **Deployments**.
- Roll back: in **Deployments**, open an earlier successful deployment and choose **Rollback to this deployment**. Or revert the commit on GitHub, which triggers a new build.

## Contact

The site has no contact form on purpose: a form on a free relay service can fail silently. Visitors use the email link, LinkedIn or the CV.

## Known limitations

- Kip and Floaty are separate apps hosted on Vercel; the case studies link to them and show screenshots stored in `public/img/`.
- The Shotlist live generator is not hosted here, because it needs a server-side API key; the case study shows screenshots.
