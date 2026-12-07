# nextblog-natkite

A lightweight Next.js static site replacement for the old fastpages workflow.

## Dev

- `pnpm install`
- `pnpm dev`

## Build

- `pnpm build`

The build outputs a static site to `out/`, ready for GitHub Pages.

## Notebook -> Post Pipeline

Posts can be generated from Jupyter notebooks.

1. Put notebooks in `_notebooks/` (this folder is gitignored).
2. Add notebook metadata under `metadata.blog`:
   - `slug` (required for stable URL)
   - `title`
   - `date` (`YYYY-MM-DD`)
   - `description`
   - `categories` (array of strings)
3. Install notebook tooling:
   - `pip install -r requirements-notebooks.txt`
4. Generate/refresh post files:
   - `pnpm run sync:posts`

What the sync command does:
- Converts each notebook to `content/posts/<slug>.html`
- Adds/updates the matching entry in `content/posts/index.json`

`pnpm build` now runs `sync:posts` before the Next.js build, so CI and local builds stay in sync.
