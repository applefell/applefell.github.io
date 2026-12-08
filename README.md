# applefell.github.io

Static site built with [Astro](https://astro.build). Needs Node 22.23.4 or newer.

```sh
npm install
npm run dev      # local preview at http://localhost:4321
npm run check    # type and content-schema checks
npm run build    # output in dist/
```

## Editing

- **New post:** add `src/content/blog/my-post.md`. The file name becomes the address.

  ```yaml
  ---
  title: "My post"
  description: "One line for the post list and RSS."
  pubDate: 2026-12-08
  tags: ["vrchat"]   # optional; each tag gets its own page
  draft: false       # true hides it everywhere
  ---
  ```

- **New project:** add a file to `src/content/projects/` (`title`, `description`, `year`, and
  optionally `tags`, `repoUrl`, `liveUrl`, `featured`).
- **Social links, nav, site title:** `src/consts.ts`.
- **Colors and layout:** `src/styles/global.css`.

`public/` is copied as-is. It holds the two class-assignment sites and small redirect pages so the
old `.html` addresses still work.

## Deploying

Pushing to `main` runs `.github/workflows/deploy.yml`. The repository needs
**Settings → Pages → Build and deployment → Source** set to **GitHub Actions**.
