# logancodes.dev

Personal portfolio site built with [Eleventy](https://www.11ty.dev/) and deployed to GitHub Pages.

## Local development

Requires Node.js 18 or newer (Node 22+ recommended).

```bash
npm install
npm run dev
```

The local preview runs at `http://localhost:8080`.

To build the static site into `_site/`:

```bash
npm run build
```

## Project structure

```text
src/
  _data/site.json          # name, email, social links, résumé path
  _includes/base.njk       # shared page shell, nav, footer
  _includes/project.njk    # project detail page template
  projects/
    projects.json          # shared project front matter defaults
    capstone.md            # one file per project
    capstone/paper.pdf     # project PDF assets
  index.njk                # homepage + featured project cards
  projects.njk             # all projects page with category filters
  projects-filter.js       # client-side category filter
  about.njk                # About page
  styles.css               # site styles (copied as-is)
```

## Adding a project

1. Create `src/projects/<slug>.md`.
2. Copy the front matter from `src/projects/capstone.md` and edit it:

   ```yaml
   ---
   title: Full Project Title
   shortTitle: Short Title
   year: 2025
   stack:
     - Language or Tool
     - Another Tag
   context: Course, organization, or context
   category: engineering   # engineering or other
   featured: false         # true to show on the homepage
   summary: One or two sentences shown on the card and project page.
   source: https://github.com/you/repo
   pdf: paper.pdf
   ---

   Overview content in Markdown...
   ```

3. Put any PDF in `src/projects/<slug>/` using the filename from `pdf` (optional — remove the `pdf` line if there isn't one).
4. Commit and push. The `/projects/` listing page and `/projects/<slug>/` detail page are generated automatically. Projects appear on the homepage only when `featured: true`.

## Filling in the About page

- Edit `src/_data/site.json` for your name, email, GitHub, LinkedIn, and résumé link.
- Edit `src/about.njk` to replace the bracketed placeholders in the bio and Education box.
- Drop your résumé at `src/resume.pdf`; it will be published at `/resume.pdf` and linked from the About page.

## Deployment

The workflow in `.github/workflows/deploy.yml` builds the site and deploys it to GitHub Pages on every push to `main`.

One-time setup in the GitHub repository:

1. Go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Keep the custom domain set to `logancodes.dev` (the `CNAME` file is included in the deployed output).

The `CNAME` file stays in the repository root and is copied into `_site/` by Eleventy.
